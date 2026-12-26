window.__ModuleLoader__.load({id:"dsh-jarvis-hud",factory:(require)=>{let __jarvisThreeMarker;const module={exports:{}};const exports=module.exports;
"use strict";var rd=Object.create;var Zs=Object.defineProperty;var od=Object.getOwnPropertyDescriptor;var ad=Object.getOwnPropertyNames;var ld=Object.getPrototypeOf,cd=Object.prototype.hasOwnProperty;var ud=(n,e)=>{for(var t in e)Zs(n,t,{get:e[t],enumerable:!0})},lc=(n,e,t,i)=>{if(e&&typeof e=="object"||typeof e=="function")for(let s of ad(e))!cd.call(n,s)&&s!==t&&Zs(n,s,{get:()=>e[s],enumerable:!(i=od(e,s))||i.enumerable});return n};var ii=(n,e,t)=>(t=n!=null?rd(ld(n)):{},lc(e||!n||!n.__esModule?Zs(t,"default",{value:n,enumerable:!0}):t,n)),hd=n=>lc(Zs({},"__esModule",{value:!0}),n);var bv={};ud(bv,{apply:()=>_v,inject:()=>yv,name:()=>vv});module.exports=hd(bv);var ut=ii(require("react"),1),$h=require("react-dom");var Tt=ii(require("react"),1);var Js=[60,30,20,12],$s=class{previous;deadline=0;activeAt;step=0;pressure=0;stable=0;ceiling=0;adaptive=!1;idle=!1;get fps(){return this.idle?12:Js[this.step]}get quality(){return!this.adaptive||this.fps===this.ceiling?1:this.fps===30?.8:this.fps===20?.6:.38}pause(){this.previous=void 0,this.deadline=this.pressure=this.stable=0}activity(e){return this.activeAt=e,this.idle?(this.idle=!1,this.pause(),!0):!1}sleep(e){return Math.max(0,Math.floor(this.deadline-e-1e3/60))}tick(e,t,i=!1){(this.ceiling!==t.fps||this.adaptive!==t.adaptive)&&(this.pause(),this.ceiling=t.fps,this.adaptive=t.adaptive,this.step=Js.indexOf(t.fps),this.activeAt=e),this.activeAt??=e;let s=t.adaptive&&e-this.activeAt>=15e3;if(s!==this.idle&&(this.idle=s,this.pressure=this.stable=0),!i&&e+.75<this.deadline)return null;let r=this.previous===void 0?0:Math.max(0,e-this.previous);if(this.previous=e,t.adaptive&&!s&&!i&&r>0){let l=r>1e3/this.fps*1.4;this.pressure=Math.max(0,this.pressure+(l?2:-1)),this.stable=l?0:this.stable+r,(this.pressure>=12||this.stable>=8e3)&&(this.step=this.pressure>=12?Math.min(Js.length-1,this.step+1):Math.max(Js.indexOf(t.fps),this.step-1),this.pressure=this.stable=0)}let o=1e3/this.fps,a=i?0:Math.max(0,e-(this.deadline||e));return this.deadline=e+o-Math.min(a,o/2),Math.min(100,r)/1e3}},Qs=class{time=0;spin=0;pulse=0;drift=0;flow=0;boost=0;quality=1;advance(e,t,i,s=1){e>0&&(this.quality+=(this.quality-s)*Math.expm1(-e*3));let r=e*t.speed;if(r<=0)return;let o=i?t.streamBoost:0,a=o>this.boost?5:2.5,l=(this.boost-o)*Math.expm1(-a*r),c=Math.max(0,o*r-l/a);this.boost+=l,this.time+=r,this.spin+=(r+.18*c)*t.spin,this.pulse+=(r+.25*c)*t.pulse,this.drift+=(r+.38*c)*t.drift,this.flow+=(r+.85*c)*t.flow}density(e){return Math.min(204,Math.round(e*(1+this.boost*.35)*this.quality))}energy(e){return e*(Math.sin(this.pulse*.94)+.17*Math.sin(this.pulse*2.82))*.8}disturbance(e){let t=this.pulse;return e*(.72*Math.sin(1.35*t)+.28*Math.sin(3.1*t))*(1+this.boost*.16)}};var Ri=Math.PI*2;function xt(n,e,t,i=1,s=0,r=Ri){n.strokeStyle=t,n.lineWidth=i,n.beginPath(),n.arc(0,0,e,s,s+r),n.stroke()}function ya(n,e){n.save();let{side:t,light:i,floating:s}=e,r=i?"#00647e":"#b8f2ff",o=i?"#004776":"#36cfff",a=i?"#874b2d":"#ffac59";n.scale(t/500,t/500),s&&(n.globalAlpha=i?.05:.085);for(let l of[41,54,84,95,99,110,146,152,169,191])xt(n,l,o+"92",.8);for(let l=0;l<12;l++){n.rotate(Ri/12);let c=l%3===1?a:r;xt(n,143,r+"b9",1.6,-.17,.34),xt(n,115,o,1.6,-.17,.34),xt(n,106,c+"de",3.2,.2,.12),xt(n,162,o+"a1",.9,-.14,.28),n.beginPath();for(let u=-7;u<=7;u++){let h=u*.023,f=Math.cos(h),p=Math.sin(h);n.moveTo(f*119,p*119),n.lineTo(f*140,p*140)}n.strokeStyle=o+"c8",n.lineWidth=1.15,n.stroke(),n.strokeStyle=r+"66",n.lineWidth=.75,n.beginPath();for(let u=-9;u<=9;u++){let h=u*.026,f=u%5===0?184:179;n.moveTo(Math.cos(h)*175,Math.sin(h)*175),n.lineTo(Math.cos(h)*f,Math.sin(h)*f)}n.stroke(),xt(n,186,c,1.2,-.052,.104)}n.restore()}function cc(n,e,t,i){let{side:s,light:r,floating:o}=e,a=r?"#005275":"#69dfff",l=r?"#005275":"#d8f7ff",c=i.energy(t.ripple);n.save(),o&&(n.globalAlpha=r?.048:.08),n.scale(s/500,s/500),n.rotate(-i.spin*.065);for(let f=0;f<6;f++)n.rotate(Ri/6),xt(n,197,a+"94",1.5,.04,.81),xt(n,197,l+"dd",2.2,.9,.038),xt(n,78,a+"74",1.1,.14,.62);n.rotate(i.spin*.28);for(let f=0;f<6;f++)n.rotate(Ri/6),xt(n,63,l+"d0",2.7,.08,.64),xt(n,68,a+"bf",1,.08,.8),xt(n,63,f%3||o?a:"#ffad5e",2.7,.78,.12);let u=36+1.8*c;xt(n,u,l+"b8",1.5),n.strokeStyle=l+"88",n.lineWidth=.85;let h=i.quality>.65?8:4;for(let f=0;f<h;f++)n.beginPath(),n.ellipse(0,0,u,u*(.42+.06*Math.sin(i.pulse+2*f)),f*Math.PI/h,0,Ri),n.stroke();n.restore()}function er(n,e){return!n.floating&&e.simulatedMeters&&e.reactor&&n.cy<n.h*.45&&n.w-n.cx>n.side*.56+254&&n.cy>108}function uc(n,e,t){let{time:i,boost:s,quality:r}=t,o=.917+.022*Math.sin(i*.48)+.012*s,a=Math.round(2*e.cx-e.w+105);n.save(),n.translate(a,Math.round(e.cy));let l=n.createLinearGradient(-80,-82,80,86);l.addColorStop(0,"#081e30ec"),l.addColorStop(1,"#031124da"),n.beginPath(),n.moveTo(-73,-70),n.lineTo(-61,-82),n.lineTo(73,-82),n.lineTo(73,70),n.lineTo(61,82),n.lineTo(-73,82),n.closePath(),n.fillStyle=l,n.fill(),n.strokeStyle="#3980aa75",n.lineWidth=.75,n.stroke(),n.fillStyle="#82cfe8",n.font="10px ui-monospace, monospace",n.fillText("ARC / SIMULATED",-59,-62),n.fillStyle="#62cded",n.fillRect(46,-68,11,1.4),n.fillStyle="#2b5877",n.fillRect(-59,-53,118,.65),n.translate(0,9);let c=Math.PI*.86,u=Math.PI*1.28;xt(n,46,"#19415d",2.4,c,u),xt(n,46,"#67d5f4",2.4,c,u*o),xt(n,41,"#255b75",.65,c,u);let h=r>.65?40:20;for(let p=0;p<=h;p++){let g=c+u*p/h;n.fillStyle=p/h>.85?"#f29c56":"#64adc8",n.fillRect(Math.cos(g)*52,Math.sin(g)*52,p%5===0?1.8:1,1.2)}let f=c+u*o;n.fillStyle="#ffe3c0",n.beginPath(),n.arc(46*Math.cos(f),46*Math.sin(f),2.6,0,Ri),n.fill(),n.textAlign="center",n.font="18px ui-monospace, monospace",n.fillStyle="#d9f4ff",n.fillText((100*o).toFixed(1)+"%",0,2),n.font="9px ui-monospace, monospace",n.fillStyle="#80c4dc",n.fillText("COIL  "+String(1+Math.floor(i*2)%12).padStart(2,"0"),0,17),n.beginPath(),n.moveTo(-57,45);for(let p=0;p<=56;p++){let g=Math.sin(p*.52-i*2.2)*Math.sin(p*.085+i*.67);n.lineTo(2*p-56,45-g*(8+s))}n.strokeStyle="#4cbce6",n.lineWidth=1.05,n.stroke(),n.font="9px ui-monospace, monospace",n.fillStyle="#83bed4",n.fillText("OUTPUT   "+(3.2+.1*Math.cos(i)).toFixed(2)+" MW",0,65),n.restore()}var _a=2*Math.PI,ba=n=>n?"#006284":"#62d5ff",xa=n=>n?"#ae5200":"#ff9522";function dt(n,e,t,i=1){n.strokeStyle=t,n.lineWidth=i,n.beginPath();for(let[s,r]of e)n.lineTo(s,r);n.stroke()}function hc(n,e){let{w:t,h:i,light:s}=e,r=[],o=ba(s),a=t/2-9,l=i/2-9;if(a<58||l<65)return r;let c=Math.min(29,t*.036);for(let u of[-1,1])for(let h of[-1,1]){n.save(),n.scale(u,h),n.translate(-a,-l);let f=Math.min(a*.67,340),p=Math.min(.28*f,76);dt(n,[[0,42],[0,11],[11,0],[p,0],[p+6,6],[f,6]],o+"4d",.9),dt(n,[[13,5],[p-5,5]],o+"95",1.6),dt(n,[[f-26,6],[f-12,6]],xa(s)+"94",1.6);for(let g=0;g<10;g++)n.fillStyle=o+"52",n.fillRect(4,24+g*5,g%3?3:6,.8);for(let g=0;g<3;g++){let v=l*(.26+.072*g),m=1+g*4,d=[[m,v],[m,l*.57+g*5],[c+m,l*.57+g*5+c],[c+m,l*.79+g*10]];dt(n,d,o+(g?"2c":"52"),.8),g===1&&(r.push(d.map(([y,w])=>[(y-a)*u,(w-l)*h])),n.strokeStyle=o+"62",n.beginPath(),n.arc(c+m,l*.79+g*10,2,0,_a),n.stroke())}n.restore()}for(let u of[-1,1])n.save(),n.scale(u,1),n.translate(-a,0),dt(n,[[1,-46],[1,-19],[6,-14],[6,14],[1,19],[1,46]],o+"66"),dt(n,[[10,-5],[15,0],[10,5]],xa(s)+"bc",1.5),n.restore();return r}function dc(n,e,t,i){let{side:s}=e;if(!t.depth||s<180)return;n.save(),n.globalAlpha=Math.min(1,t.depth*(.68+i.boost*.13))*i.quality,n.scale(s/500,s/500);let r=i.spin,o=t.depth*3.5;n.translate(o*Math.sin(r*.32),o*Math.cos(r*.29)),n.rotate(-r*.025);for(let a=0;a<6;a++){n.rotate(_a/6),n.beginPath(),n.arc(266,0,1,0,_a),n.fillStyle="#93fcffbf",n.fill(),n.strokeStyle="#36cce97a",n.lineWidth=.65,n.beginPath(),n.arc(0,0,266,0,.32),n.stroke(),dt(n,[[266,0],[271,4],[271,11]],"#36cce97a",.75);for(let l=0;l<5;l++){let c=l*.026+.4,u=l===0?272:268,h=Math.cos(c),f=Math.sin(c);dt(n,[[h*263,f*263],[h*u,f*u]],l===0?"#ff9f45b4":"#7bdcee70")}}n.restore()}var tr=Array.from({length:256},(n,e)=>{let t=Math.sin(62.351*e+.42)*3729.65;return t-Math.floor(t)});function dd(n,e,t,i,s,r){let{w:o,light:a,floating:l}=e,{quality:c}=i,u=ba(a),h=s.interference*c*(l?.36:1),f=l?r?.18:.06:r?.75:.22,p=a?u:"#c4edff",g=Math.floor(i.time*s.scanSpeed*12);if(n.save(),s.scanEcho>0){let v=c<.55?1:c<.76?2:3,m=(r?6:3.5)*(.75+.35*s.scanEcho);for(let d=1;d<=v;d++)n.globalAlpha=Math.min(.45,f*s.scanEcho*.64*Math.exp(-.6*d)),n.fillStyle=u,n.fillRect(0,t-d*m,o,.74)}if(n.globalAlpha=f,n.fillStyle=p,!h||c<.46)n.fillRect(0,t,o,r?1.25:.82);else{let v=Math.min(Math.ceil(o/15),Math.ceil(98*c));n.beginPath(),n.moveTo(0,t);for(let m=1;m<=v;m++){let d=o*m/v,y=.45*m-.62*i.time*s.scanSpeed,w=tr[m+g&255]-.5,x=h*(Math.sin(y)*.65+w*1.5);n.lineTo(d,t+x)}n.strokeStyle=p,n.lineWidth=r?1.25:.82,n.stroke(),n.fillStyle=u;for(let m=0;m<v*.82;m++){let d=g*7+3*m&255,y=tr[d],w=tr[d+1&255],x=tr[d+2&255];n.globalAlpha=Math.min(.4,f*h*(1-w)*.57),n.fillRect(o*y,t-3-w*(r?30:16),(1+x**6*30)*h,.85)}}n.restore()}function fc(n,e,t,i,s){let{w:r,h:o,cx:a,cy:l,side:c,light:u,floating:h}=e,f=s>=0&&s<=1;if(!t.scanlines&&!f)return;let p=f?s:i.time*t.scanSpeed/8%1,g=o*(f?.19:.07),v=p*(o+g),m=ba(u),d=n.createLinearGradient(0,v-g,0,v);d.addColorStop(0,m+"00"),d.addColorStop(.78,m+(h?f?"05":"01":f?"16":"04")),d.addColorStop(1,m+(h?f?"0c":"03":f?"33":"0d")),n.fillStyle=d,n.fillRect(0,v-g,r,g),dd(n,e,v,i,t,f);let y=c*.525,w=v-l,x=!h&&t.reactor&&Math.abs(w)<y;if(!t.focusGlow||!x&&!h&&!f)return;let E=x?Math.sqrt(y*y-w*w):r/2-19,R=(!h&&t.reactor?Math.min(1,Math.abs(Math.abs(w)-y)/24):1)*Math.min(1,t.focusGlow*(f?.99:.67));for(let L of[-1,1]){if(n.save(),n.translate((x?a:r/2)+L*E,v),n.scale(L,1),t.glow&&t.intensity&&i.quality>.44){n.save(),n.scale(h?1.45:3.4,.55);let b=n.createRadialGradient(0,0,0,0,0,21);b.addColorStop(0,m+"df"),b.addColorStop(.25,m+"65"),b.addColorStop(1,m+"00"),n.globalAlpha=Math.min(1,R*t.intensity*t.focusGlow),n.fillStyle=b,n.fillRect(-21,-21,42,42),n.restore()}if(t.scanEcho&&!h&&i.quality>.54){n.save(),n.globalAlpha=R*t.scanEcho*.23,n.strokeStyle=m,n.lineWidth=.7,n.beginPath(),n.arc(0,0,15,-Math.PI*.39,Math.PI*.39),n.stroke(),n.fillStyle=m;for(let b=0;b<5;b++)n.fillRect(17+4*b,-.65,b===0?3:1.5,1.3);n.restore()}n.globalAlpha=R,n.fillStyle=u?m:"#f1ffff",n.fillRect(-2.6,-1.1,5.2,2.2),dt(n,[[3,-6],[8,-6],[11,-3],[11,3],[8,6],[3,6]],m,1.15),dt(n,[[-4,-4],[-8,0],[-4,4]],xa(u),1.35),n.restore()}}var vn=2*Math.PI,Sa="#00e8ff",fd="#ff9522";function Jt(n,e,t,i){n.save(),n.globalAlpha=i;let s=n.createRadialGradient(0,0,0,0,0,e);s.addColorStop(0,t),s.addColorStop(1,t+"00"),n.fillStyle=s,n.fillRect(-e,-e,e*2,e*2),n.restore()}function Nn(n){let e=Math.sin(n*733.37+33.76)*13524.91;return e-Math.floor(e)}function pd(n,e){let{w:t,h:i,side:s}=e,r=Math.max(e.cx,t-e.cx),o=Math.max(e.cy,i-e.cy),a=Math.max(34,s/15),l=[];n.save(),n.fillStyle="#54ceff2a";for(let c=0;c<=r;c+=a)for(let u of[-1,1])if(!(c===0&&u===-1)){dt(n,[[c*u,-o],[c*u,o]],"#469cce11",.7);for(let h=-Math.floor(o/a);h<=o/a;h++)n.fillRect(c*u-.65,h*a-.65,1.3,1.3)}for(let c=-Math.floor(o/a);c<=o/a;c++)dt(n,[[-r,c*a],[r,c*a]],"#469cce11",.7);for(let c of[-1,1])for(let u of[-1,1])for(let h=0;h<9;h++){let f=.085+h*.098,p=s*(.515+Nn(h)*.055),g=Math.cos(f)*p,v=Math.sin(f)*p,m=Math.min(t*.13,(r-g)*.39),d=g+m*(.85+Nn(h+13)*.45),y=m*.63,w=[[c*g,u*v],[c*d,u*v],[c*(d+y),u*(v+y)],[c*r,u*(v+y)]];if(dt(n,w,h%3?"#36bde321":"#36bde336",.85),n.fillStyle="#4bd8ff77",n.fillRect(c*g-1,u*v-1,2,2),h%2===0&&l.push(w),m>46&&h%3===1){n.strokeStyle="#56dbff6b",n.beginPath(),n.arc(c*d,u*v,3.25,0,vn),n.stroke(),n.fillStyle=h===4?"#ffa543aa":"#4cdaf390",n.fillRect(c*d-1,u*v-1,2,2);let x=d+y+16;for(let E=0;E<6;E++){let T=x+E*5;dt(n,[[c*T,u*(v+y+3)],[c*(T+3),u*(v+y+7)]],"#22cbff63",.95)}}}return n.restore(),l}function md(n,e,t){n.save();let i=n.createRadialGradient(0,0,0,0,0,e/2);i.addColorStop(0,"#26cbff00"),i.addColorStop(.31,"#26cbff00"),i.addColorStop(.49,"#26cbff24"),i.addColorStop(.6,"#1ca2ee0b"),i.addColorStop(.68,"#26cbff00"),i.addColorStop(.74,"#23d6ff11"),i.addColorStop(.86,"#26cbff00"),n.globalAlpha=Math.min(1,t),n.fillStyle=i,n.fillRect(-e/2,-e/2,e,e),n.scale(1,.095),Jt(n,e*.65,"#0086ff",t*.25),n.scale(1,.18),Jt(n,e*.59,"#44ffff",t*.29),n.restore()}function gd(n,e){n.save(),n.scale(e/500,e/500);let t=(i,s,r=1,o=0,a=vn)=>{n.beginPath(),n.strokeStyle=s,n.lineWidth=r,n.arc(0,0,i,o,o+a),n.stroke()};t(221,"#00daff50",.72),t(244,"#46c8ff35",.7),t(257,"#46c8ff23",.6);for(let i=0;i<360;i++){n.rotate(vn/360);let s=i%15===0?211:i%5===0?215:218;dt(n,[[0,220],[0,s]],i%15===0?"#69efff9e":"#55c8f050",.85)}for(let i=0;i<8;i++)n.rotate(vn/8),t(229,"#00e8ff7e",1,.07,.26),t(229,"#00e8ff2e",1,.36,.34),t(236,i%4?"#36cfff80":"#ff9522c0",2.5,.09,.076),dt(n,[[-4.5,240],[0,233],[4.5,240]],i%2?"#53e0ff9b":"#ff9522bd"),dt(n,[[0,248],[0,264]],"#53e0ff62",.8);if(e>395){n.font="8px ui-monospace, monospace",n.textAlign="center",n.fillStyle="#7cd9fa85";for(let i=0;i<8;i++)n.rotate(vn/16),n.fillText(String(i*45+22.5).padStart(5,"0")+"°",0,-230),n.rotate(vn/16)}n.restore()}function pc(n,e,t,i){let{w:s,h:r,side:o}=e,a=t.effects&&t.reactor,l=t.effects&&t.glow?t.intensity:0;if(n.save(),e.floating){n.clearRect(0,0,s,r),n.translate(e.cx,e.cy);let u=t.grid?hc(n,e):[];return a&&i&&ya(n,e),n.restore(),u}n.fillStyle="#030711",n.fillRect(0,0,s,r),n.translate(e.cx,e.cy),Jt(n,o*1.06,"#003761",.37),l>0&&(t.depth&&a&&(n.save(),n.scale(1.13,.72),n.translate(-o*.26,-o*.32),Jt(n,o*.54,"#0188ca",l*t.depth*.14),n.translate(o*.56,o*.64),Jt(n,o*.33,"#ec8228",l*t.depth*.065),n.restore()),Jt(n,o*.77,"#006498",l*.2),a&&(Jt(n,o*.42,"#00b4ea",l*.18),Jt(n,o*.15,Sa,l*.56),Jt(n,o*.08,"#b6ffff",Math.min(1,l*.88)),md(n,o,l)));let c=t.grid?pd(n,e):[];if(a&&gd(n,o),a&&i&&ya(n,e),t.effects&&t.scanlines){n.fillStyle="#4aaee409";for(let u=-e.cy;u<r-e.cy;u+=4)n.fillRect(-e.cx,u,s,1)}return n.restore(),c}var vd=Array.from({length:204},(n,e)=>({x:Nn(e),y:Nn(e+180),speed:Nn(e+390),size:Nn(e+530),z:Nn(e+810)-.5}));function mc(n,e,t,i,s,r,o){let{boost:a,quality:l}=s,{w:c,h:u,floating:h,light:f}=e;if(n.clearRect(0,0,c,u),n.save(),n.translate(e.cx,e.cy),t.reactor&&o&&cc(n,e,t,s),!h&&t.reactor&&l>.46&&dc(n,e,t,s),!h&&t.glow&&t.reactor&&t.intensity){let p=(.55+.42*Math.sin(s.pulse*1.35)+a*.12)*t.intensity;if(n.globalCompositeOperation="lighter",Jt(n,e.side*(.145+.005*s.disturbance(t.ripple)),"#71ceff",p*.22),l>.58){let g=s.energy(t.ripple);Jt(n,e.side*(.077+.005*g),"#dbf7ff",p*.19)}if(t.ripple&&t.pulse){let g=s.pulse*.35%1;n.beginPath(),n.strokeStyle="#91fbff",n.globalAlpha=.15*t.ripple*Math.sin(Math.PI*g)*t.intensity,n.arc(0,0,(.065+g*.2)*e.side,0,vn),n.stroke(),n.globalAlpha=1}n.globalCompositeOperation="source-over"}if(t.particles){let p=s.density(t.density),g=s.drift;n.fillStyle=f?"#005975":"#92eaff";for(let v=0;v<p;v++){let m=vd[v],d=1+t.depth*m.z*.65,y=(4+11*m.speed)*d,w=Math.sin(g*.2+v)*12*d,x=h?(v%2?1:-1)*(c/2-6-m.x*Math.min(68,c*.085)-w*.18):m.x*c-e.cx+w,E=(1-(m.y+g*y/u)%1)*u-e.cy,T=(.48+m.size*.88)*d,R=(.38+Math.sin(g*m.speed*2+v)*.23)*(h?.52:1);if(n.globalAlpha=R,n.beginPath(),n.arc(x,E,T,0,vn),n.fill(),t.glow&&l>.5&&(n.globalAlpha*=.14*t.intensity,n.beginPath(),n.arc(x,E,T*(2.65+Math.abs(1-d)*2.2),0,vn),n.fill(),l>.75&&t.drift&&m.speed>.65&&d>1)){let L=y*(.27+a*.18);dt(n,[[x,E],[x-.7*Math.cos(g*.2+v),E+L]],f?"#005975":Sa,1.2)}}n.globalAlpha=1}for(let[p,g]of i.entries()){let v=(s.flow*.27+Nn(p)*5)%5;if(v>=3)continue;let m=Math.floor(v),d=g[m],y=g[m+1],w=v%1,x=L=>[d[0]+(y[0]-d[0])*L,d[1]+(y[1]-d[1])*L],E=x(w),T=p%7?f?"#00688c":Sa:f?"#b5570c":fd,R=Math.sin(v*Math.PI/3)*(h?.5:.78);t.glow&&l>.68&&(n.globalAlpha=R*.12*t.intensity,dt(n,[x(Math.max(0,w-.2)),E],T,3.2)),n.globalAlpha=R,dt(n,[x(Math.max(0,w-.12)),E],T,1.1),n.fillStyle=f?T:"#d8ffff",n.fillRect(E[0]-1,E[1]-1,2,2),l>.52&&w>.26&&(n.globalAlpha*=.55,dt(n,[x(w-.26),x(w-.21)],T,.8))}n.restore(),er(e,t)&&uc(n,e,s),fc(n,e,t,s,r)}var Oc=0,Qa=1,Bc=2;var el=1,kc=2,un=3,En=0,Rt=1,hn=2,Cn=0,ci=1,Os=2,tl=3,nl=4,zc=5,Gn=100,Vc=101,Hc=102,Gc=103,Wc=104,Xc=200,qc=201,jc=202,Yc=203,Mr=204,wr=205,Kc=206,Zc=207,Jc=208,$c=209,Qc=210,eu=211,tu=212,nu=213,iu=214,Zr=0,Jr=1,$r=2,ui=3,Qr=4,eo=5,to=6,no=7,il=0,su=1,ru=2,Rn=0,ou=1,au=2,lu=3,cu=4,uu=5,hu=6,du=7;var sl=300,pi=301,mi=302,io=303,so=304,Bs=306,Er=1e3,Hn=1001,Tr=1002,qt=1003,fu=1004;var ks=1005;var nn=1006,ro=1007;var Yn=1008;var dn=1009,rl=1010,ol=1011,Ki=1012,oo=1013,Kn=1014,fn=1015,Zi=1016,ao=1017,lo=1018,Ji=1020,al=35902,ll=35899,cl=1021,ul=1022,Yt=1023,Gi=1026,$i=1027,hl=1028,co=1029,dl=1030,uo=1031;var ho=1033,zs=33776,Vs=33777,Hs=33778,Gs=33779,fo=35840,po=35841,mo=35842,go=35843,vo=36196,yo=37492,_o=37496,xo=37808,bo=37809,So=37810,Mo=37811,wo=37812,Eo=37813,To=37814,Ao=37815,Co=37816,Ro=37817,Io=37818,Po=37819,Lo=37820,Do=37821,No=36492,Uo=36494,Fo=36495,Oo=36283,Bo=36284,ko=36285,zo=36286;var ys=2300,Ar=2301,Sr=2302,ja=2400,Ya=2401,Ka=2402;var pu=3200,mu=3201;var gu=0,vu=1,In="",Bt="srgb",hi="srgb-linear",_s="linear",$e="srgb";var li=7680;var Za=519,yu=512,_u=513,xu=514,fl=515,bu=516,Su=517,Mu=518,wu=519,Ja=35044;var pl="300 es",tn=2e3,xs=2001;var Tn=class{addEventListener(e,t){this._listeners===void 0&&(this._listeners={});let i=this._listeners;i[e]===void 0&&(i[e]=[]),i[e].indexOf(t)===-1&&i[e].push(t)}hasEventListener(e,t){let i=this._listeners;return i===void 0?!1:i[e]!==void 0&&i[e].indexOf(t)!==-1}removeEventListener(e,t){let i=this._listeners;if(i===void 0)return;let s=i[e];if(s!==void 0){let r=s.indexOf(t);r!==-1&&s.splice(r,1)}}dispatchEvent(e){let t=this._listeners;if(t===void 0)return;let i=t[e.type];if(i!==void 0){e.target=this;let s=i.slice(0);for(let r=0,o=s.length;r<o;r++)s[r].call(this,e);e.target=null}}},bt=["00","01","02","03","04","05","06","07","08","09","0a","0b","0c","0d","0e","0f","10","11","12","13","14","15","16","17","18","19","1a","1b","1c","1d","1e","1f","20","21","22","23","24","25","26","27","28","29","2a","2b","2c","2d","2e","2f","30","31","32","33","34","35","36","37","38","39","3a","3b","3c","3d","3e","3f","40","41","42","43","44","45","46","47","48","49","4a","4b","4c","4d","4e","4f","50","51","52","53","54","55","56","57","58","59","5a","5b","5c","5d","5e","5f","60","61","62","63","64","65","66","67","68","69","6a","6b","6c","6d","6e","6f","70","71","72","73","74","75","76","77","78","79","7a","7b","7c","7d","7e","7f","80","81","82","83","84","85","86","87","88","89","8a","8b","8c","8d","8e","8f","90","91","92","93","94","95","96","97","98","99","9a","9b","9c","9d","9e","9f","a0","a1","a2","a3","a4","a5","a6","a7","a8","a9","aa","ab","ac","ad","ae","af","b0","b1","b2","b3","b4","b5","b6","b7","b8","b9","ba","bb","bc","bd","be","bf","c0","c1","c2","c3","c4","c5","c6","c7","c8","c9","ca","cb","cc","cd","ce","cf","d0","d1","d2","d3","d4","d5","d6","d7","d8","d9","da","db","dc","dd","de","df","e0","e1","e2","e3","e4","e5","e6","e7","e8","e9","ea","eb","ec","ed","ee","ef","f0","f1","f2","f3","f4","f5","f6","f7","f8","f9","fa","fb","fc","fd","fe","ff"];var Ma=Math.PI/180,Cr=180/Math.PI;function Ws(){let n=Math.random()*4294967295|0,e=Math.random()*4294967295|0,t=Math.random()*4294967295|0,i=Math.random()*4294967295|0;return(bt[n&255]+bt[n>>8&255]+bt[n>>16&255]+bt[n>>24&255]+"-"+bt[e&255]+bt[e>>8&255]+"-"+bt[e>>16&15|64]+bt[e>>24&255]+"-"+bt[t&63|128]+bt[t>>8&255]+"-"+bt[t>>16&255]+bt[t>>24&255]+bt[i&255]+bt[i>>8&255]+bt[i>>16&255]+bt[i>>24&255]).toLowerCase()}function je(n,e,t){return Math.max(e,Math.min(t,n))}function yd(n,e){return(n%e+e)%e}function wa(n,e,t){return(1-t)*n+t*e}function ds(n,e){switch(e.constructor){case Float32Array:return n;case Uint32Array:return n/4294967295;case Uint16Array:return n/65535;case Uint8Array:return n/255;case Int32Array:return Math.max(n/2147483647,-1);case Int16Array:return Math.max(n/32767,-1);case Int8Array:return Math.max(n/127,-1);default:throw new Error("Invalid component type.")}}function Pt(n,e){switch(e.constructor){case Float32Array:return n;case Uint32Array:return Math.round(n*4294967295);case Uint16Array:return Math.round(n*65535);case Uint8Array:return Math.round(n*255);case Int32Array:return Math.round(n*2147483647);case Int16Array:return Math.round(n*32767);case Int8Array:return Math.round(n*127);default:throw new Error("Invalid component type.")}}var Qe=class n{constructor(e=0,t=0){n.prototype.isVector2=!0,this.x=e,this.y=t}get width(){return this.x}set width(e){this.x=e}get height(){return this.y}set height(e){this.y=e}set(e,t){return this.x=e,this.y=t,this}setScalar(e){return this.x=e,this.y=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setComponent(e,t){switch(e){case 0:this.x=t;break;case 1:this.y=t;break;default:throw new Error("index is out of range: "+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;default:throw new Error("index is out of range: "+e)}}clone(){return new this.constructor(this.x,this.y)}copy(e){return this.x=e.x,this.y=e.y,this}add(e){return this.x+=e.x,this.y+=e.y,this}addScalar(e){return this.x+=e,this.y+=e,this}addVectors(e,t){return this.x=e.x+t.x,this.y=e.y+t.y,this}addScaledVector(e,t){return this.x+=e.x*t,this.y+=e.y*t,this}sub(e){return this.x-=e.x,this.y-=e.y,this}subScalar(e){return this.x-=e,this.y-=e,this}subVectors(e,t){return this.x=e.x-t.x,this.y=e.y-t.y,this}multiply(e){return this.x*=e.x,this.y*=e.y,this}multiplyScalar(e){return this.x*=e,this.y*=e,this}divide(e){return this.x/=e.x,this.y/=e.y,this}divideScalar(e){return this.multiplyScalar(1/e)}applyMatrix3(e){let t=this.x,i=this.y,s=e.elements;return this.x=s[0]*t+s[3]*i+s[6],this.y=s[1]*t+s[4]*i+s[7],this}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this}clamp(e,t){return this.x=je(this.x,e.x,t.x),this.y=je(this.y,e.y,t.y),this}clampScalar(e,t){return this.x=je(this.x,e,t),this.y=je(this.y,e,t),this}clampLength(e,t){let i=this.length();return this.divideScalar(i||1).multiplyScalar(je(i,e,t))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this}negate(){return this.x=-this.x,this.y=-this.y,this}dot(e){return this.x*e.x+this.y*e.y}cross(e){return this.x*e.y-this.y*e.x}lengthSq(){return this.x*this.x+this.y*this.y}length(){return Math.sqrt(this.x*this.x+this.y*this.y)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)}normalize(){return this.divideScalar(this.length()||1)}angle(){return Math.atan2(-this.y,-this.x)+Math.PI}angleTo(e){let t=Math.sqrt(this.lengthSq()*e.lengthSq());if(t===0)return Math.PI/2;let i=this.dot(e)/t;return Math.acos(je(i,-1,1))}distanceTo(e){return Math.sqrt(this.distanceToSquared(e))}distanceToSquared(e){let t=this.x-e.x,i=this.y-e.y;return t*t+i*i}manhattanDistanceTo(e){return Math.abs(this.x-e.x)+Math.abs(this.y-e.y)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,t){return this.x+=(e.x-this.x)*t,this.y+=(e.y-this.y)*t,this}lerpVectors(e,t,i){return this.x=e.x+(t.x-e.x)*i,this.y=e.y+(t.y-e.y)*i,this}equals(e){return e.x===this.x&&e.y===this.y}fromArray(e,t=0){return this.x=e[t],this.y=e[t+1],this}toArray(e=[],t=0){return e[t]=this.x,e[t+1]=this.y,e}fromBufferAttribute(e,t){return this.x=e.getX(t),this.y=e.getY(t),this}rotateAround(e,t){let i=Math.cos(t),s=Math.sin(t),r=this.x-e.x,o=this.y-e.y;return this.x=r*i-o*s+e.x,this.y=r*s+o*i+e.y,this}random(){return this.x=Math.random(),this.y=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y}},An=class{constructor(e=0,t=0,i=0,s=1){this.isQuaternion=!0,this._x=e,this._y=t,this._z=i,this._w=s}static slerpFlat(e,t,i,s,r,o,a){let l=i[s+0],c=i[s+1],u=i[s+2],h=i[s+3],f=r[o+0],p=r[o+1],g=r[o+2],v=r[o+3];if(a===0){e[t+0]=l,e[t+1]=c,e[t+2]=u,e[t+3]=h;return}if(a===1){e[t+0]=f,e[t+1]=p,e[t+2]=g,e[t+3]=v;return}if(h!==v||l!==f||c!==p||u!==g){let m=1-a,d=l*f+c*p+u*g+h*v,y=d>=0?1:-1,w=1-d*d;if(w>Number.EPSILON){let E=Math.sqrt(w),T=Math.atan2(E,d*y);m=Math.sin(m*T)/E,a=Math.sin(a*T)/E}let x=a*y;if(l=l*m+f*x,c=c*m+p*x,u=u*m+g*x,h=h*m+v*x,m===1-a){let E=1/Math.sqrt(l*l+c*c+u*u+h*h);l*=E,c*=E,u*=E,h*=E}}e[t]=l,e[t+1]=c,e[t+2]=u,e[t+3]=h}static multiplyQuaternionsFlat(e,t,i,s,r,o){let a=i[s],l=i[s+1],c=i[s+2],u=i[s+3],h=r[o],f=r[o+1],p=r[o+2],g=r[o+3];return e[t]=a*g+u*h+l*p-c*f,e[t+1]=l*g+u*f+c*h-a*p,e[t+2]=c*g+u*p+a*f-l*h,e[t+3]=u*g-a*h-l*f-c*p,e}get x(){return this._x}set x(e){this._x=e,this._onChangeCallback()}get y(){return this._y}set y(e){this._y=e,this._onChangeCallback()}get z(){return this._z}set z(e){this._z=e,this._onChangeCallback()}get w(){return this._w}set w(e){this._w=e,this._onChangeCallback()}set(e,t,i,s){return this._x=e,this._y=t,this._z=i,this._w=s,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._w)}copy(e){return this._x=e.x,this._y=e.y,this._z=e.z,this._w=e.w,this._onChangeCallback(),this}setFromEuler(e,t=!0){let i=e._x,s=e._y,r=e._z,o=e._order,a=Math.cos,l=Math.sin,c=a(i/2),u=a(s/2),h=a(r/2),f=l(i/2),p=l(s/2),g=l(r/2);switch(o){case"XYZ":this._x=f*u*h+c*p*g,this._y=c*p*h-f*u*g,this._z=c*u*g+f*p*h,this._w=c*u*h-f*p*g;break;case"YXZ":this._x=f*u*h+c*p*g,this._y=c*p*h-f*u*g,this._z=c*u*g-f*p*h,this._w=c*u*h+f*p*g;break;case"ZXY":this._x=f*u*h-c*p*g,this._y=c*p*h+f*u*g,this._z=c*u*g+f*p*h,this._w=c*u*h-f*p*g;break;case"ZYX":this._x=f*u*h-c*p*g,this._y=c*p*h+f*u*g,this._z=c*u*g-f*p*h,this._w=c*u*h+f*p*g;break;case"YZX":this._x=f*u*h+c*p*g,this._y=c*p*h+f*u*g,this._z=c*u*g-f*p*h,this._w=c*u*h-f*p*g;break;case"XZY":this._x=f*u*h-c*p*g,this._y=c*p*h-f*u*g,this._z=c*u*g+f*p*h,this._w=c*u*h+f*p*g;break;default:console.warn("THREE.Quaternion: .setFromEuler() encountered an unknown order: "+o)}return t===!0&&this._onChangeCallback(),this}setFromAxisAngle(e,t){let i=t/2,s=Math.sin(i);return this._x=e.x*s,this._y=e.y*s,this._z=e.z*s,this._w=Math.cos(i),this._onChangeCallback(),this}setFromRotationMatrix(e){let t=e.elements,i=t[0],s=t[4],r=t[8],o=t[1],a=t[5],l=t[9],c=t[2],u=t[6],h=t[10],f=i+a+h;if(f>0){let p=.5/Math.sqrt(f+1);this._w=.25/p,this._x=(u-l)*p,this._y=(r-c)*p,this._z=(o-s)*p}else if(i>a&&i>h){let p=2*Math.sqrt(1+i-a-h);this._w=(u-l)/p,this._x=.25*p,this._y=(s+o)/p,this._z=(r+c)/p}else if(a>h){let p=2*Math.sqrt(1+a-i-h);this._w=(r-c)/p,this._x=(s+o)/p,this._y=.25*p,this._z=(l+u)/p}else{let p=2*Math.sqrt(1+h-i-a);this._w=(o-s)/p,this._x=(r+c)/p,this._y=(l+u)/p,this._z=.25*p}return this._onChangeCallback(),this}setFromUnitVectors(e,t){let i=e.dot(t)+1;return i<1e-8?(i=0,Math.abs(e.x)>Math.abs(e.z)?(this._x=-e.y,this._y=e.x,this._z=0,this._w=i):(this._x=0,this._y=-e.z,this._z=e.y,this._w=i)):(this._x=e.y*t.z-e.z*t.y,this._y=e.z*t.x-e.x*t.z,this._z=e.x*t.y-e.y*t.x,this._w=i),this.normalize()}angleTo(e){return 2*Math.acos(Math.abs(je(this.dot(e),-1,1)))}rotateTowards(e,t){let i=this.angleTo(e);if(i===0)return this;let s=Math.min(1,t/i);return this.slerp(e,s),this}identity(){return this.set(0,0,0,1)}invert(){return this.conjugate()}conjugate(){return this._x*=-1,this._y*=-1,this._z*=-1,this._onChangeCallback(),this}dot(e){return this._x*e._x+this._y*e._y+this._z*e._z+this._w*e._w}lengthSq(){return this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w}length(){return Math.sqrt(this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w)}normalize(){let e=this.length();return e===0?(this._x=0,this._y=0,this._z=0,this._w=1):(e=1/e,this._x=this._x*e,this._y=this._y*e,this._z=this._z*e,this._w=this._w*e),this._onChangeCallback(),this}multiply(e){return this.multiplyQuaternions(this,e)}premultiply(e){return this.multiplyQuaternions(e,this)}multiplyQuaternions(e,t){let i=e._x,s=e._y,r=e._z,o=e._w,a=t._x,l=t._y,c=t._z,u=t._w;return this._x=i*u+o*a+s*c-r*l,this._y=s*u+o*l+r*a-i*c,this._z=r*u+o*c+i*l-s*a,this._w=o*u-i*a-s*l-r*c,this._onChangeCallback(),this}slerp(e,t){if(t===0)return this;if(t===1)return this.copy(e);let i=this._x,s=this._y,r=this._z,o=this._w,a=o*e._w+i*e._x+s*e._y+r*e._z;if(a<0?(this._w=-e._w,this._x=-e._x,this._y=-e._y,this._z=-e._z,a=-a):this.copy(e),a>=1)return this._w=o,this._x=i,this._y=s,this._z=r,this;let l=1-a*a;if(l<=Number.EPSILON){let p=1-t;return this._w=p*o+t*this._w,this._x=p*i+t*this._x,this._y=p*s+t*this._y,this._z=p*r+t*this._z,this.normalize(),this}let c=Math.sqrt(l),u=Math.atan2(c,a),h=Math.sin((1-t)*u)/c,f=Math.sin(t*u)/c;return this._w=o*h+this._w*f,this._x=i*h+this._x*f,this._y=s*h+this._y*f,this._z=r*h+this._z*f,this._onChangeCallback(),this}slerpQuaternions(e,t,i){return this.copy(e).slerp(t,i)}random(){let e=2*Math.PI*Math.random(),t=2*Math.PI*Math.random(),i=Math.random(),s=Math.sqrt(1-i),r=Math.sqrt(i);return this.set(s*Math.sin(e),s*Math.cos(e),r*Math.sin(t),r*Math.cos(t))}equals(e){return e._x===this._x&&e._y===this._y&&e._z===this._z&&e._w===this._w}fromArray(e,t=0){return this._x=e[t],this._y=e[t+1],this._z=e[t+2],this._w=e[t+3],this._onChangeCallback(),this}toArray(e=[],t=0){return e[t]=this._x,e[t+1]=this._y,e[t+2]=this._z,e[t+3]=this._w,e}fromBufferAttribute(e,t){return this._x=e.getX(t),this._y=e.getY(t),this._z=e.getZ(t),this._w=e.getW(t),this._onChangeCallback(),this}toJSON(){return this.toArray()}_onChange(e){return this._onChangeCallback=e,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._w}},k=class n{constructor(e=0,t=0,i=0){n.prototype.isVector3=!0,this.x=e,this.y=t,this.z=i}set(e,t,i){return i===void 0&&(i=this.z),this.x=e,this.y=t,this.z=i,this}setScalar(e){return this.x=e,this.y=e,this.z=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setZ(e){return this.z=e,this}setComponent(e,t){switch(e){case 0:this.x=t;break;case 1:this.y=t;break;case 2:this.z=t;break;default:throw new Error("index is out of range: "+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;case 2:return this.z;default:throw new Error("index is out of range: "+e)}}clone(){return new this.constructor(this.x,this.y,this.z)}copy(e){return this.x=e.x,this.y=e.y,this.z=e.z,this}add(e){return this.x+=e.x,this.y+=e.y,this.z+=e.z,this}addScalar(e){return this.x+=e,this.y+=e,this.z+=e,this}addVectors(e,t){return this.x=e.x+t.x,this.y=e.y+t.y,this.z=e.z+t.z,this}addScaledVector(e,t){return this.x+=e.x*t,this.y+=e.y*t,this.z+=e.z*t,this}sub(e){return this.x-=e.x,this.y-=e.y,this.z-=e.z,this}subScalar(e){return this.x-=e,this.y-=e,this.z-=e,this}subVectors(e,t){return this.x=e.x-t.x,this.y=e.y-t.y,this.z=e.z-t.z,this}multiply(e){return this.x*=e.x,this.y*=e.y,this.z*=e.z,this}multiplyScalar(e){return this.x*=e,this.y*=e,this.z*=e,this}multiplyVectors(e,t){return this.x=e.x*t.x,this.y=e.y*t.y,this.z=e.z*t.z,this}applyEuler(e){return this.applyQuaternion(gc.setFromEuler(e))}applyAxisAngle(e,t){return this.applyQuaternion(gc.setFromAxisAngle(e,t))}applyMatrix3(e){let t=this.x,i=this.y,s=this.z,r=e.elements;return this.x=r[0]*t+r[3]*i+r[6]*s,this.y=r[1]*t+r[4]*i+r[7]*s,this.z=r[2]*t+r[5]*i+r[8]*s,this}applyNormalMatrix(e){return this.applyMatrix3(e).normalize()}applyMatrix4(e){let t=this.x,i=this.y,s=this.z,r=e.elements,o=1/(r[3]*t+r[7]*i+r[11]*s+r[15]);return this.x=(r[0]*t+r[4]*i+r[8]*s+r[12])*o,this.y=(r[1]*t+r[5]*i+r[9]*s+r[13])*o,this.z=(r[2]*t+r[6]*i+r[10]*s+r[14])*o,this}applyQuaternion(e){let t=this.x,i=this.y,s=this.z,r=e.x,o=e.y,a=e.z,l=e.w,c=2*(o*s-a*i),u=2*(a*t-r*s),h=2*(r*i-o*t);return this.x=t+l*c+o*h-a*u,this.y=i+l*u+a*c-r*h,this.z=s+l*h+r*u-o*c,this}project(e){return this.applyMatrix4(e.matrixWorldInverse).applyMatrix4(e.projectionMatrix)}unproject(e){return this.applyMatrix4(e.projectionMatrixInverse).applyMatrix4(e.matrixWorld)}transformDirection(e){let t=this.x,i=this.y,s=this.z,r=e.elements;return this.x=r[0]*t+r[4]*i+r[8]*s,this.y=r[1]*t+r[5]*i+r[9]*s,this.z=r[2]*t+r[6]*i+r[10]*s,this.normalize()}divide(e){return this.x/=e.x,this.y/=e.y,this.z/=e.z,this}divideScalar(e){return this.multiplyScalar(1/e)}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this.z=Math.min(this.z,e.z),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this.z=Math.max(this.z,e.z),this}clamp(e,t){return this.x=je(this.x,e.x,t.x),this.y=je(this.y,e.y,t.y),this.z=je(this.z,e.z,t.z),this}clampScalar(e,t){return this.x=je(this.x,e,t),this.y=je(this.y,e,t),this.z=je(this.z,e,t),this}clampLength(e,t){let i=this.length();return this.divideScalar(i||1).multiplyScalar(je(i,e,t))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this}dot(e){return this.x*e.x+this.y*e.y+this.z*e.z}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)}normalize(){return this.divideScalar(this.length()||1)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,t){return this.x+=(e.x-this.x)*t,this.y+=(e.y-this.y)*t,this.z+=(e.z-this.z)*t,this}lerpVectors(e,t,i){return this.x=e.x+(t.x-e.x)*i,this.y=e.y+(t.y-e.y)*i,this.z=e.z+(t.z-e.z)*i,this}cross(e){return this.crossVectors(this,e)}crossVectors(e,t){let i=e.x,s=e.y,r=e.z,o=t.x,a=t.y,l=t.z;return this.x=s*l-r*a,this.y=r*o-i*l,this.z=i*a-s*o,this}projectOnVector(e){let t=e.lengthSq();if(t===0)return this.set(0,0,0);let i=e.dot(this)/t;return this.copy(e).multiplyScalar(i)}projectOnPlane(e){return Ea.copy(this).projectOnVector(e),this.sub(Ea)}reflect(e){return this.sub(Ea.copy(e).multiplyScalar(2*this.dot(e)))}angleTo(e){let t=Math.sqrt(this.lengthSq()*e.lengthSq());if(t===0)return Math.PI/2;let i=this.dot(e)/t;return Math.acos(je(i,-1,1))}distanceTo(e){return Math.sqrt(this.distanceToSquared(e))}distanceToSquared(e){let t=this.x-e.x,i=this.y-e.y,s=this.z-e.z;return t*t+i*i+s*s}manhattanDistanceTo(e){return Math.abs(this.x-e.x)+Math.abs(this.y-e.y)+Math.abs(this.z-e.z)}setFromSpherical(e){return this.setFromSphericalCoords(e.radius,e.phi,e.theta)}setFromSphericalCoords(e,t,i){let s=Math.sin(t)*e;return this.x=s*Math.sin(i),this.y=Math.cos(t)*e,this.z=s*Math.cos(i),this}setFromCylindrical(e){return this.setFromCylindricalCoords(e.radius,e.theta,e.y)}setFromCylindricalCoords(e,t,i){return this.x=e*Math.sin(t),this.y=i,this.z=e*Math.cos(t),this}setFromMatrixPosition(e){let t=e.elements;return this.x=t[12],this.y=t[13],this.z=t[14],this}setFromMatrixScale(e){let t=this.setFromMatrixColumn(e,0).length(),i=this.setFromMatrixColumn(e,1).length(),s=this.setFromMatrixColumn(e,2).length();return this.x=t,this.y=i,this.z=s,this}setFromMatrixColumn(e,t){return this.fromArray(e.elements,t*4)}setFromMatrix3Column(e,t){return this.fromArray(e.elements,t*3)}setFromEuler(e){return this.x=e._x,this.y=e._y,this.z=e._z,this}setFromColor(e){return this.x=e.r,this.y=e.g,this.z=e.b,this}equals(e){return e.x===this.x&&e.y===this.y&&e.z===this.z}fromArray(e,t=0){return this.x=e[t],this.y=e[t+1],this.z=e[t+2],this}toArray(e=[],t=0){return e[t]=this.x,e[t+1]=this.y,e[t+2]=this.z,e}fromBufferAttribute(e,t){return this.x=e.getX(t),this.y=e.getY(t),this.z=e.getZ(t),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this}randomDirection(){let e=Math.random()*Math.PI*2,t=Math.random()*2-1,i=Math.sqrt(1-t*t);return this.x=i*Math.cos(e),this.y=t,this.z=i*Math.sin(e),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z}},Ea=new k,gc=new An,Ve=class n{constructor(e,t,i,s,r,o,a,l,c){n.prototype.isMatrix3=!0,this.elements=[1,0,0,0,1,0,0,0,1],e!==void 0&&this.set(e,t,i,s,r,o,a,l,c)}set(e,t,i,s,r,o,a,l,c){let u=this.elements;return u[0]=e,u[1]=s,u[2]=a,u[3]=t,u[4]=r,u[5]=l,u[6]=i,u[7]=o,u[8]=c,this}identity(){return this.set(1,0,0,0,1,0,0,0,1),this}copy(e){let t=this.elements,i=e.elements;return t[0]=i[0],t[1]=i[1],t[2]=i[2],t[3]=i[3],t[4]=i[4],t[5]=i[5],t[6]=i[6],t[7]=i[7],t[8]=i[8],this}extractBasis(e,t,i){return e.setFromMatrix3Column(this,0),t.setFromMatrix3Column(this,1),i.setFromMatrix3Column(this,2),this}setFromMatrix4(e){let t=e.elements;return this.set(t[0],t[4],t[8],t[1],t[5],t[9],t[2],t[6],t[10]),this}multiply(e){return this.multiplyMatrices(this,e)}premultiply(e){return this.multiplyMatrices(e,this)}multiplyMatrices(e,t){let i=e.elements,s=t.elements,r=this.elements,o=i[0],a=i[3],l=i[6],c=i[1],u=i[4],h=i[7],f=i[2],p=i[5],g=i[8],v=s[0],m=s[3],d=s[6],y=s[1],w=s[4],x=s[7],E=s[2],T=s[5],R=s[8];return r[0]=o*v+a*y+l*E,r[3]=o*m+a*w+l*T,r[6]=o*d+a*x+l*R,r[1]=c*v+u*y+h*E,r[4]=c*m+u*w+h*T,r[7]=c*d+u*x+h*R,r[2]=f*v+p*y+g*E,r[5]=f*m+p*w+g*T,r[8]=f*d+p*x+g*R,this}multiplyScalar(e){let t=this.elements;return t[0]*=e,t[3]*=e,t[6]*=e,t[1]*=e,t[4]*=e,t[7]*=e,t[2]*=e,t[5]*=e,t[8]*=e,this}determinant(){let e=this.elements,t=e[0],i=e[1],s=e[2],r=e[3],o=e[4],a=e[5],l=e[6],c=e[7],u=e[8];return t*o*u-t*a*c-i*r*u+i*a*l+s*r*c-s*o*l}invert(){let e=this.elements,t=e[0],i=e[1],s=e[2],r=e[3],o=e[4],a=e[5],l=e[6],c=e[7],u=e[8],h=u*o-a*c,f=a*l-u*r,p=c*r-o*l,g=t*h+i*f+s*p;if(g===0)return this.set(0,0,0,0,0,0,0,0,0);let v=1/g;return e[0]=h*v,e[1]=(s*c-u*i)*v,e[2]=(a*i-s*o)*v,e[3]=f*v,e[4]=(u*t-s*l)*v,e[5]=(s*r-a*t)*v,e[6]=p*v,e[7]=(i*l-c*t)*v,e[8]=(o*t-i*r)*v,this}transpose(){let e,t=this.elements;return e=t[1],t[1]=t[3],t[3]=e,e=t[2],t[2]=t[6],t[6]=e,e=t[5],t[5]=t[7],t[7]=e,this}getNormalMatrix(e){return this.setFromMatrix4(e).invert().transpose()}transposeIntoArray(e){let t=this.elements;return e[0]=t[0],e[1]=t[3],e[2]=t[6],e[3]=t[1],e[4]=t[4],e[5]=t[7],e[6]=t[2],e[7]=t[5],e[8]=t[8],this}setUvTransform(e,t,i,s,r,o,a){let l=Math.cos(r),c=Math.sin(r);return this.set(i*l,i*c,-i*(l*o+c*a)+o+e,-s*c,s*l,-s*(-c*o+l*a)+a+t,0,0,1),this}scale(e,t){return this.premultiply(Ta.makeScale(e,t)),this}rotate(e){return this.premultiply(Ta.makeRotation(-e)),this}translate(e,t){return this.premultiply(Ta.makeTranslation(e,t)),this}makeTranslation(e,t){return e.isVector2?this.set(1,0,e.x,0,1,e.y,0,0,1):this.set(1,0,e,0,1,t,0,0,1),this}makeRotation(e){let t=Math.cos(e),i=Math.sin(e);return this.set(t,-i,0,i,t,0,0,0,1),this}makeScale(e,t){return this.set(e,0,0,0,t,0,0,0,1),this}equals(e){let t=this.elements,i=e.elements;for(let s=0;s<9;s++)if(t[s]!==i[s])return!1;return!0}fromArray(e,t=0){for(let i=0;i<9;i++)this.elements[i]=e[i+t];return this}toArray(e=[],t=0){let i=this.elements;return e[t]=i[0],e[t+1]=i[1],e[t+2]=i[2],e[t+3]=i[3],e[t+4]=i[4],e[t+5]=i[5],e[t+6]=i[6],e[t+7]=i[7],e[t+8]=i[8],e}clone(){return new this.constructor().fromArray(this.elements)}},Ta=new Ve;function ml(n){for(let e=n.length-1;e>=0;--e)if(n[e]>=65535)return!0;return!1}function bs(n){return document.createElementNS("http://www.w3.org/1999/xhtml",n)}function Eu(){let n=bs("canvas");return n.style.display="block",n}var vc={};function Wi(n){n in vc||(vc[n]=!0,console.warn(n))}function Tu(n,e,t){return new Promise(function(i,s){function r(){switch(n.clientWaitSync(e,n.SYNC_FLUSH_COMMANDS_BIT,0)){case n.WAIT_FAILED:s();break;case n.TIMEOUT_EXPIRED:setTimeout(r,t);break;default:i()}}setTimeout(r,t)})}var yc=new Ve().set(.4123908,.3575843,.1804808,.212639,.7151687,.0721923,.0193308,.1191948,.9505322),_c=new Ve().set(3.2409699,-1.5373832,-.4986108,-.9692436,1.8759675,.0415551,.0556301,-.203977,1.0569715);function _d(){let n={enabled:!0,workingColorSpace:hi,spaces:{},convert:function(s,r,o){return this.enabled===!1||r===o||!r||!o||(this.spaces[r].transfer===$e&&(s.r=wn(s.r),s.g=wn(s.g),s.b=wn(s.b)),this.spaces[r].primaries!==this.spaces[o].primaries&&(s.applyMatrix3(this.spaces[r].toXYZ),s.applyMatrix3(this.spaces[o].fromXYZ)),this.spaces[o].transfer===$e&&(s.r=Hi(s.r),s.g=Hi(s.g),s.b=Hi(s.b))),s},workingToColorSpace:function(s,r){return this.convert(s,this.workingColorSpace,r)},colorSpaceToWorking:function(s,r){return this.convert(s,r,this.workingColorSpace)},getPrimaries:function(s){return this.spaces[s].primaries},getTransfer:function(s){return s===In?_s:this.spaces[s].transfer},getToneMappingMode:function(s){return this.spaces[s].outputColorSpaceConfig.toneMappingMode||"standard"},getLuminanceCoefficients:function(s,r=this.workingColorSpace){return s.fromArray(this.spaces[r].luminanceCoefficients)},define:function(s){Object.assign(this.spaces,s)},_getMatrix:function(s,r,o){return s.copy(this.spaces[r].toXYZ).multiply(this.spaces[o].fromXYZ)},_getDrawingBufferColorSpace:function(s){return this.spaces[s].outputColorSpaceConfig.drawingBufferColorSpace},_getUnpackColorSpace:function(s=this.workingColorSpace){return this.spaces[s].workingColorSpaceConfig.unpackColorSpace},fromWorkingColorSpace:function(s,r){return Wi("THREE.ColorManagement: .fromWorkingColorSpace() has been renamed to .workingToColorSpace()."),n.workingToColorSpace(s,r)},toWorkingColorSpace:function(s,r){return Wi("THREE.ColorManagement: .toWorkingColorSpace() has been renamed to .colorSpaceToWorking()."),n.colorSpaceToWorking(s,r)}},e=[.64,.33,.3,.6,.15,.06],t=[.2126,.7152,.0722],i=[.3127,.329];return n.define({[hi]:{primaries:e,whitePoint:i,transfer:_s,toXYZ:yc,fromXYZ:_c,luminanceCoefficients:t,workingColorSpaceConfig:{unpackColorSpace:Bt},outputColorSpaceConfig:{drawingBufferColorSpace:Bt}},[Bt]:{primaries:e,whitePoint:i,transfer:$e,toXYZ:yc,fromXYZ:_c,luminanceCoefficients:t,outputColorSpaceConfig:{drawingBufferColorSpace:Bt}}}),n}var Ke=_d();function wn(n){return n<.04045?n*.0773993808:Math.pow(n*.9478672986+.0521327014,2.4)}function Hi(n){return n<.0031308?n*12.92:1.055*Math.pow(n,.41666)-.055}var Ii,Rr=class{static getDataURL(e,t="image/png"){if(/^data:/i.test(e.src)||typeof HTMLCanvasElement>"u")return e.src;let i;if(e instanceof HTMLCanvasElement)i=e;else{Ii===void 0&&(Ii=bs("canvas")),Ii.width=e.width,Ii.height=e.height;let s=Ii.getContext("2d");e instanceof ImageData?s.putImageData(e,0,0):s.drawImage(e,0,0,e.width,e.height),i=Ii}return i.toDataURL(t)}static sRGBToLinear(e){if(typeof HTMLImageElement<"u"&&e instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&e instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&e instanceof ImageBitmap){let t=bs("canvas");t.width=e.width,t.height=e.height;let i=t.getContext("2d");i.drawImage(e,0,0,e.width,e.height);let s=i.getImageData(0,0,e.width,e.height),r=s.data;for(let o=0;o<r.length;o++)r[o]=wn(r[o]/255)*255;return i.putImageData(s,0,0),t}else if(e.data){let t=e.data.slice(0);for(let i=0;i<t.length;i++)t instanceof Uint8Array||t instanceof Uint8ClampedArray?t[i]=Math.floor(wn(t[i]/255)*255):t[i]=wn(t[i]);return{data:t,width:e.width,height:e.height}}else return console.warn("THREE.ImageUtils.sRGBToLinear(): Unsupported image type. No color space conversion applied."),e}},xd=0,Xi=class{constructor(e=null){this.isSource=!0,Object.defineProperty(this,"id",{value:xd++}),this.uuid=Ws(),this.data=e,this.dataReady=!0,this.version=0}getSize(e){let t=this.data;return typeof HTMLVideoElement<"u"&&t instanceof HTMLVideoElement?e.set(t.videoWidth,t.videoHeight,0):t instanceof VideoFrame?e.set(t.displayHeight,t.displayWidth,0):t!==null?e.set(t.width,t.height,t.depth||0):e.set(0,0,0),e}set needsUpdate(e){e===!0&&this.version++}toJSON(e){let t=e===void 0||typeof e=="string";if(!t&&e.images[this.uuid]!==void 0)return e.images[this.uuid];let i={uuid:this.uuid,url:""},s=this.data;if(s!==null){let r;if(Array.isArray(s)){r=[];for(let o=0,a=s.length;o<a;o++)s[o].isDataTexture?r.push(Aa(s[o].image)):r.push(Aa(s[o]))}else r=Aa(s);i.url=r}return t||(e.images[this.uuid]=i),i}};function Aa(n){return typeof HTMLImageElement<"u"&&n instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&n instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&n instanceof ImageBitmap?Rr.getDataURL(n):n.data?{data:Array.from(n.data),width:n.width,height:n.height,type:n.data.constructor.name}:(console.warn("THREE.Texture: Unable to serialize Texture."),{})}var bd=0,Ca=new k,zt=class n extends Tn{constructor(e=n.DEFAULT_IMAGE,t=n.DEFAULT_MAPPING,i=Hn,s=Hn,r=nn,o=Yn,a=Yt,l=dn,c=n.DEFAULT_ANISOTROPY,u=In){super(),this.isTexture=!0,Object.defineProperty(this,"id",{value:bd++}),this.uuid=Ws(),this.name="",this.source=new Xi(e),this.mipmaps=[],this.mapping=t,this.channel=0,this.wrapS=i,this.wrapT=s,this.magFilter=r,this.minFilter=o,this.anisotropy=c,this.format=a,this.internalFormat=null,this.type=l,this.offset=new Qe(0,0),this.repeat=new Qe(1,1),this.center=new Qe(0,0),this.rotation=0,this.matrixAutoUpdate=!0,this.matrix=new Ve,this.generateMipmaps=!0,this.premultiplyAlpha=!1,this.flipY=!0,this.unpackAlignment=4,this.colorSpace=u,this.userData={},this.updateRanges=[],this.version=0,this.onUpdate=null,this.renderTarget=null,this.isRenderTargetTexture=!1,this.isArrayTexture=!!(e&&e.depth&&e.depth>1),this.pmremVersion=0}get width(){return this.source.getSize(Ca).x}get height(){return this.source.getSize(Ca).y}get depth(){return this.source.getSize(Ca).z}get image(){return this.source.data}set image(e=null){this.source.data=e}updateMatrix(){this.matrix.setUvTransform(this.offset.x,this.offset.y,this.repeat.x,this.repeat.y,this.rotation,this.center.x,this.center.y)}addUpdateRange(e,t){this.updateRanges.push({start:e,count:t})}clearUpdateRanges(){this.updateRanges.length=0}clone(){return new this.constructor().copy(this)}copy(e){return this.name=e.name,this.source=e.source,this.mipmaps=e.mipmaps.slice(0),this.mapping=e.mapping,this.channel=e.channel,this.wrapS=e.wrapS,this.wrapT=e.wrapT,this.magFilter=e.magFilter,this.minFilter=e.minFilter,this.anisotropy=e.anisotropy,this.format=e.format,this.internalFormat=e.internalFormat,this.type=e.type,this.offset.copy(e.offset),this.repeat.copy(e.repeat),this.center.copy(e.center),this.rotation=e.rotation,this.matrixAutoUpdate=e.matrixAutoUpdate,this.matrix.copy(e.matrix),this.generateMipmaps=e.generateMipmaps,this.premultiplyAlpha=e.premultiplyAlpha,this.flipY=e.flipY,this.unpackAlignment=e.unpackAlignment,this.colorSpace=e.colorSpace,this.renderTarget=e.renderTarget,this.isRenderTargetTexture=e.isRenderTargetTexture,this.isArrayTexture=e.isArrayTexture,this.userData=JSON.parse(JSON.stringify(e.userData)),this.needsUpdate=!0,this}setValues(e){for(let t in e){let i=e[t];if(i===void 0){console.warn(`THREE.Texture.setValues(): parameter '${t}' has value of undefined.`);continue}let s=this[t];if(s===void 0){console.warn(`THREE.Texture.setValues(): property '${t}' does not exist.`);continue}s&&i&&s.isVector2&&i.isVector2||s&&i&&s.isVector3&&i.isVector3||s&&i&&s.isMatrix3&&i.isMatrix3?s.copy(i):this[t]=i}}toJSON(e){let t=e===void 0||typeof e=="string";if(!t&&e.textures[this.uuid]!==void 0)return e.textures[this.uuid];let i={metadata:{version:4.7,type:"Texture",generator:"Texture.toJSON"},uuid:this.uuid,name:this.name,image:this.source.toJSON(e).uuid,mapping:this.mapping,channel:this.channel,repeat:[this.repeat.x,this.repeat.y],offset:[this.offset.x,this.offset.y],center:[this.center.x,this.center.y],rotation:this.rotation,wrap:[this.wrapS,this.wrapT],format:this.format,internalFormat:this.internalFormat,type:this.type,colorSpace:this.colorSpace,minFilter:this.minFilter,magFilter:this.magFilter,anisotropy:this.anisotropy,flipY:this.flipY,generateMipmaps:this.generateMipmaps,premultiplyAlpha:this.premultiplyAlpha,unpackAlignment:this.unpackAlignment};return Object.keys(this.userData).length>0&&(i.userData=this.userData),t||(e.textures[this.uuid]=i),i}dispose(){this.dispatchEvent({type:"dispose"})}transformUv(e){if(this.mapping!==sl)return e;if(e.applyMatrix3(this.matrix),e.x<0||e.x>1)switch(this.wrapS){case Er:e.x=e.x-Math.floor(e.x);break;case Hn:e.x=e.x<0?0:1;break;case Tr:Math.abs(Math.floor(e.x)%2)===1?e.x=Math.ceil(e.x)-e.x:e.x=e.x-Math.floor(e.x);break}if(e.y<0||e.y>1)switch(this.wrapT){case Er:e.y=e.y-Math.floor(e.y);break;case Hn:e.y=e.y<0?0:1;break;case Tr:Math.abs(Math.floor(e.y)%2)===1?e.y=Math.ceil(e.y)-e.y:e.y=e.y-Math.floor(e.y);break}return this.flipY&&(e.y=1-e.y),e}set needsUpdate(e){e===!0&&(this.version++,this.source.needsUpdate=!0)}set needsPMREMUpdate(e){e===!0&&this.pmremVersion++}};zt.DEFAULT_IMAGE=null;zt.DEFAULT_MAPPING=sl;zt.DEFAULT_ANISOTROPY=1;var ft=class n{constructor(e=0,t=0,i=0,s=1){n.prototype.isVector4=!0,this.x=e,this.y=t,this.z=i,this.w=s}get width(){return this.z}set width(e){this.z=e}get height(){return this.w}set height(e){this.w=e}set(e,t,i,s){return this.x=e,this.y=t,this.z=i,this.w=s,this}setScalar(e){return this.x=e,this.y=e,this.z=e,this.w=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setZ(e){return this.z=e,this}setW(e){return this.w=e,this}setComponent(e,t){switch(e){case 0:this.x=t;break;case 1:this.y=t;break;case 2:this.z=t;break;case 3:this.w=t;break;default:throw new Error("index is out of range: "+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;case 2:return this.z;case 3:return this.w;default:throw new Error("index is out of range: "+e)}}clone(){return new this.constructor(this.x,this.y,this.z,this.w)}copy(e){return this.x=e.x,this.y=e.y,this.z=e.z,this.w=e.w!==void 0?e.w:1,this}add(e){return this.x+=e.x,this.y+=e.y,this.z+=e.z,this.w+=e.w,this}addScalar(e){return this.x+=e,this.y+=e,this.z+=e,this.w+=e,this}addVectors(e,t){return this.x=e.x+t.x,this.y=e.y+t.y,this.z=e.z+t.z,this.w=e.w+t.w,this}addScaledVector(e,t){return this.x+=e.x*t,this.y+=e.y*t,this.z+=e.z*t,this.w+=e.w*t,this}sub(e){return this.x-=e.x,this.y-=e.y,this.z-=e.z,this.w-=e.w,this}subScalar(e){return this.x-=e,this.y-=e,this.z-=e,this.w-=e,this}subVectors(e,t){return this.x=e.x-t.x,this.y=e.y-t.y,this.z=e.z-t.z,this.w=e.w-t.w,this}multiply(e){return this.x*=e.x,this.y*=e.y,this.z*=e.z,this.w*=e.w,this}multiplyScalar(e){return this.x*=e,this.y*=e,this.z*=e,this.w*=e,this}applyMatrix4(e){let t=this.x,i=this.y,s=this.z,r=this.w,o=e.elements;return this.x=o[0]*t+o[4]*i+o[8]*s+o[12]*r,this.y=o[1]*t+o[5]*i+o[9]*s+o[13]*r,this.z=o[2]*t+o[6]*i+o[10]*s+o[14]*r,this.w=o[3]*t+o[7]*i+o[11]*s+o[15]*r,this}divide(e){return this.x/=e.x,this.y/=e.y,this.z/=e.z,this.w/=e.w,this}divideScalar(e){return this.multiplyScalar(1/e)}setAxisAngleFromQuaternion(e){this.w=2*Math.acos(e.w);let t=Math.sqrt(1-e.w*e.w);return t<1e-4?(this.x=1,this.y=0,this.z=0):(this.x=e.x/t,this.y=e.y/t,this.z=e.z/t),this}setAxisAngleFromRotationMatrix(e){let t,i,s,r,l=e.elements,c=l[0],u=l[4],h=l[8],f=l[1],p=l[5],g=l[9],v=l[2],m=l[6],d=l[10];if(Math.abs(u-f)<.01&&Math.abs(h-v)<.01&&Math.abs(g-m)<.01){if(Math.abs(u+f)<.1&&Math.abs(h+v)<.1&&Math.abs(g+m)<.1&&Math.abs(c+p+d-3)<.1)return this.set(1,0,0,0),this;t=Math.PI;let w=(c+1)/2,x=(p+1)/2,E=(d+1)/2,T=(u+f)/4,R=(h+v)/4,L=(g+m)/4;return w>x&&w>E?w<.01?(i=0,s=.707106781,r=.707106781):(i=Math.sqrt(w),s=T/i,r=R/i):x>E?x<.01?(i=.707106781,s=0,r=.707106781):(s=Math.sqrt(x),i=T/s,r=L/s):E<.01?(i=.707106781,s=.707106781,r=0):(r=Math.sqrt(E),i=R/r,s=L/r),this.set(i,s,r,t),this}let y=Math.sqrt((m-g)*(m-g)+(h-v)*(h-v)+(f-u)*(f-u));return Math.abs(y)<.001&&(y=1),this.x=(m-g)/y,this.y=(h-v)/y,this.z=(f-u)/y,this.w=Math.acos((c+p+d-1)/2),this}setFromMatrixPosition(e){let t=e.elements;return this.x=t[12],this.y=t[13],this.z=t[14],this.w=t[15],this}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this.z=Math.min(this.z,e.z),this.w=Math.min(this.w,e.w),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this.z=Math.max(this.z,e.z),this.w=Math.max(this.w,e.w),this}clamp(e,t){return this.x=je(this.x,e.x,t.x),this.y=je(this.y,e.y,t.y),this.z=je(this.z,e.z,t.z),this.w=je(this.w,e.w,t.w),this}clampScalar(e,t){return this.x=je(this.x,e,t),this.y=je(this.y,e,t),this.z=je(this.z,e,t),this.w=je(this.w,e,t),this}clampLength(e,t){let i=this.length();return this.divideScalar(i||1).multiplyScalar(je(i,e,t))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this.w=Math.floor(this.w),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this.w=Math.ceil(this.w),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this.w=Math.round(this.w),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this.w=Math.trunc(this.w),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this.w=-this.w,this}dot(e){return this.x*e.x+this.y*e.y+this.z*e.z+this.w*e.w}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)+Math.abs(this.w)}normalize(){return this.divideScalar(this.length()||1)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,t){return this.x+=(e.x-this.x)*t,this.y+=(e.y-this.y)*t,this.z+=(e.z-this.z)*t,this.w+=(e.w-this.w)*t,this}lerpVectors(e,t,i){return this.x=e.x+(t.x-e.x)*i,this.y=e.y+(t.y-e.y)*i,this.z=e.z+(t.z-e.z)*i,this.w=e.w+(t.w-e.w)*i,this}equals(e){return e.x===this.x&&e.y===this.y&&e.z===this.z&&e.w===this.w}fromArray(e,t=0){return this.x=e[t],this.y=e[t+1],this.z=e[t+2],this.w=e[t+3],this}toArray(e=[],t=0){return e[t]=this.x,e[t+1]=this.y,e[t+2]=this.z,e[t+3]=this.w,e}fromBufferAttribute(e,t){return this.x=e.getX(t),this.y=e.getY(t),this.z=e.getZ(t),this.w=e.getW(t),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this.w=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z,yield this.w}},Ir=class extends Tn{constructor(e=1,t=1,i={}){super(),i=Object.assign({generateMipmaps:!1,internalFormat:null,minFilter:nn,depthBuffer:!0,stencilBuffer:!1,resolveDepthBuffer:!0,resolveStencilBuffer:!0,depthTexture:null,samples:0,count:1,depth:1,multiview:!1},i),this.isRenderTarget=!0,this.width=e,this.height=t,this.depth=i.depth,this.scissor=new ft(0,0,e,t),this.scissorTest=!1,this.viewport=new ft(0,0,e,t);let s={width:e,height:t,depth:i.depth},r=new zt(s);this.textures=[];let o=i.count;for(let a=0;a<o;a++)this.textures[a]=r.clone(),this.textures[a].isRenderTargetTexture=!0,this.textures[a].renderTarget=this;this._setTextureOptions(i),this.depthBuffer=i.depthBuffer,this.stencilBuffer=i.stencilBuffer,this.resolveDepthBuffer=i.resolveDepthBuffer,this.resolveStencilBuffer=i.resolveStencilBuffer,this._depthTexture=null,this.depthTexture=i.depthTexture,this.samples=i.samples,this.multiview=i.multiview}_setTextureOptions(e={}){let t={minFilter:nn,generateMipmaps:!1,flipY:!1,internalFormat:null};e.mapping!==void 0&&(t.mapping=e.mapping),e.wrapS!==void 0&&(t.wrapS=e.wrapS),e.wrapT!==void 0&&(t.wrapT=e.wrapT),e.wrapR!==void 0&&(t.wrapR=e.wrapR),e.magFilter!==void 0&&(t.magFilter=e.magFilter),e.minFilter!==void 0&&(t.minFilter=e.minFilter),e.format!==void 0&&(t.format=e.format),e.type!==void 0&&(t.type=e.type),e.anisotropy!==void 0&&(t.anisotropy=e.anisotropy),e.colorSpace!==void 0&&(t.colorSpace=e.colorSpace),e.flipY!==void 0&&(t.flipY=e.flipY),e.generateMipmaps!==void 0&&(t.generateMipmaps=e.generateMipmaps),e.internalFormat!==void 0&&(t.internalFormat=e.internalFormat);for(let i=0;i<this.textures.length;i++)this.textures[i].setValues(t)}get texture(){return this.textures[0]}set texture(e){this.textures[0]=e}set depthTexture(e){this._depthTexture!==null&&(this._depthTexture.renderTarget=null),e!==null&&(e.renderTarget=this),this._depthTexture=e}get depthTexture(){return this._depthTexture}setSize(e,t,i=1){if(this.width!==e||this.height!==t||this.depth!==i){this.width=e,this.height=t,this.depth=i;for(let s=0,r=this.textures.length;s<r;s++)this.textures[s].image.width=e,this.textures[s].image.height=t,this.textures[s].image.depth=i,this.textures[s].isArrayTexture=this.textures[s].image.depth>1;this.dispose()}this.viewport.set(0,0,e,t),this.scissor.set(0,0,e,t)}clone(){return new this.constructor().copy(this)}copy(e){this.width=e.width,this.height=e.height,this.depth=e.depth,this.scissor.copy(e.scissor),this.scissorTest=e.scissorTest,this.viewport.copy(e.viewport),this.textures.length=0;for(let t=0,i=e.textures.length;t<i;t++){this.textures[t]=e.textures[t].clone(),this.textures[t].isRenderTargetTexture=!0,this.textures[t].renderTarget=this;let s=Object.assign({},e.textures[t].image);this.textures[t].source=new Xi(s)}return this.depthBuffer=e.depthBuffer,this.stencilBuffer=e.stencilBuffer,this.resolveDepthBuffer=e.resolveDepthBuffer,this.resolveStencilBuffer=e.resolveStencilBuffer,e.depthTexture!==null&&(this.depthTexture=e.depthTexture.clone()),this.samples=e.samples,this}dispose(){this.dispatchEvent({type:"dispose"})}},ln=class extends Ir{constructor(e=1,t=1,i={}){super(e,t,i),this.isWebGLRenderTarget=!0}},Ss=class extends zt{constructor(e=null,t=1,i=1,s=1){super(null),this.isDataArrayTexture=!0,this.image={data:e,width:t,height:i,depth:s},this.magFilter=qt,this.minFilter=qt,this.wrapR=Hn,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1,this.layerUpdates=new Set}addLayerUpdate(e){this.layerUpdates.add(e)}clearLayerUpdates(){this.layerUpdates.clear()}};var Pr=class extends zt{constructor(e=null,t=1,i=1,s=1){super(null),this.isData3DTexture=!0,this.image={data:e,width:t,height:i,depth:s},this.magFilter=qt,this.minFilter=qt,this.wrapR=Hn,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}};var Wn=class{constructor(e=new k(1/0,1/0,1/0),t=new k(-1/0,-1/0,-1/0)){this.isBox3=!0,this.min=e,this.max=t}set(e,t){return this.min.copy(e),this.max.copy(t),this}setFromArray(e){this.makeEmpty();for(let t=0,i=e.length;t<i;t+=3)this.expandByPoint($t.fromArray(e,t));return this}setFromBufferAttribute(e){this.makeEmpty();for(let t=0,i=e.count;t<i;t++)this.expandByPoint($t.fromBufferAttribute(e,t));return this}setFromPoints(e){this.makeEmpty();for(let t=0,i=e.length;t<i;t++)this.expandByPoint(e[t]);return this}setFromCenterAndSize(e,t){let i=$t.copy(t).multiplyScalar(.5);return this.min.copy(e).sub(i),this.max.copy(e).add(i),this}setFromObject(e,t=!1){return this.makeEmpty(),this.expandByObject(e,t)}clone(){return new this.constructor().copy(this)}copy(e){return this.min.copy(e.min),this.max.copy(e.max),this}makeEmpty(){return this.min.x=this.min.y=this.min.z=1/0,this.max.x=this.max.y=this.max.z=-1/0,this}isEmpty(){return this.max.x<this.min.x||this.max.y<this.min.y||this.max.z<this.min.z}getCenter(e){return this.isEmpty()?e.set(0,0,0):e.addVectors(this.min,this.max).multiplyScalar(.5)}getSize(e){return this.isEmpty()?e.set(0,0,0):e.subVectors(this.max,this.min)}expandByPoint(e){return this.min.min(e),this.max.max(e),this}expandByVector(e){return this.min.sub(e),this.max.add(e),this}expandByScalar(e){return this.min.addScalar(-e),this.max.addScalar(e),this}expandByObject(e,t=!1){e.updateWorldMatrix(!1,!1);let i=e.geometry;if(i!==void 0){let r=i.getAttribute("position");if(t===!0&&r!==void 0&&e.isInstancedMesh!==!0)for(let o=0,a=r.count;o<a;o++)e.isMesh===!0?e.getVertexPosition(o,$t):$t.fromBufferAttribute(r,o),$t.applyMatrix4(e.matrixWorld),this.expandByPoint($t);else e.boundingBox!==void 0?(e.boundingBox===null&&e.computeBoundingBox(),nr.copy(e.boundingBox)):(i.boundingBox===null&&i.computeBoundingBox(),nr.copy(i.boundingBox)),nr.applyMatrix4(e.matrixWorld),this.union(nr)}let s=e.children;for(let r=0,o=s.length;r<o;r++)this.expandByObject(s[r],t);return this}containsPoint(e){return e.x>=this.min.x&&e.x<=this.max.x&&e.y>=this.min.y&&e.y<=this.max.y&&e.z>=this.min.z&&e.z<=this.max.z}containsBox(e){return this.min.x<=e.min.x&&e.max.x<=this.max.x&&this.min.y<=e.min.y&&e.max.y<=this.max.y&&this.min.z<=e.min.z&&e.max.z<=this.max.z}getParameter(e,t){return t.set((e.x-this.min.x)/(this.max.x-this.min.x),(e.y-this.min.y)/(this.max.y-this.min.y),(e.z-this.min.z)/(this.max.z-this.min.z))}intersectsBox(e){return e.max.x>=this.min.x&&e.min.x<=this.max.x&&e.max.y>=this.min.y&&e.min.y<=this.max.y&&e.max.z>=this.min.z&&e.min.z<=this.max.z}intersectsSphere(e){return this.clampPoint(e.center,$t),$t.distanceToSquared(e.center)<=e.radius*e.radius}intersectsPlane(e){let t,i;return e.normal.x>0?(t=e.normal.x*this.min.x,i=e.normal.x*this.max.x):(t=e.normal.x*this.max.x,i=e.normal.x*this.min.x),e.normal.y>0?(t+=e.normal.y*this.min.y,i+=e.normal.y*this.max.y):(t+=e.normal.y*this.max.y,i+=e.normal.y*this.min.y),e.normal.z>0?(t+=e.normal.z*this.min.z,i+=e.normal.z*this.max.z):(t+=e.normal.z*this.max.z,i+=e.normal.z*this.min.z),t<=-e.constant&&i>=-e.constant}intersectsTriangle(e){if(this.isEmpty())return!1;this.getCenter(fs),ir.subVectors(this.max,fs),Pi.subVectors(e.a,fs),Li.subVectors(e.b,fs),Di.subVectors(e.c,fs),Un.subVectors(Li,Pi),Fn.subVectors(Di,Li),si.subVectors(Pi,Di);let t=[0,-Un.z,Un.y,0,-Fn.z,Fn.y,0,-si.z,si.y,Un.z,0,-Un.x,Fn.z,0,-Fn.x,si.z,0,-si.x,-Un.y,Un.x,0,-Fn.y,Fn.x,0,-si.y,si.x,0];return!Ra(t,Pi,Li,Di,ir)||(t=[1,0,0,0,1,0,0,0,1],!Ra(t,Pi,Li,Di,ir))?!1:(sr.crossVectors(Un,Fn),t=[sr.x,sr.y,sr.z],Ra(t,Pi,Li,Di,ir))}clampPoint(e,t){return t.copy(e).clamp(this.min,this.max)}distanceToPoint(e){return this.clampPoint(e,$t).distanceTo(e)}getBoundingSphere(e){return this.isEmpty()?e.makeEmpty():(this.getCenter(e.center),e.radius=this.getSize($t).length()*.5),e}intersect(e){return this.min.max(e.min),this.max.min(e.max),this.isEmpty()&&this.makeEmpty(),this}union(e){return this.min.min(e.min),this.max.max(e.max),this}applyMatrix4(e){return this.isEmpty()?this:(yn[0].set(this.min.x,this.min.y,this.min.z).applyMatrix4(e),yn[1].set(this.min.x,this.min.y,this.max.z).applyMatrix4(e),yn[2].set(this.min.x,this.max.y,this.min.z).applyMatrix4(e),yn[3].set(this.min.x,this.max.y,this.max.z).applyMatrix4(e),yn[4].set(this.max.x,this.min.y,this.min.z).applyMatrix4(e),yn[5].set(this.max.x,this.min.y,this.max.z).applyMatrix4(e),yn[6].set(this.max.x,this.max.y,this.min.z).applyMatrix4(e),yn[7].set(this.max.x,this.max.y,this.max.z).applyMatrix4(e),this.setFromPoints(yn),this)}translate(e){return this.min.add(e),this.max.add(e),this}equals(e){return e.min.equals(this.min)&&e.max.equals(this.max)}toJSON(){return{min:this.min.toArray(),max:this.max.toArray()}}fromJSON(e){return this.min.fromArray(e.min),this.max.fromArray(e.max),this}},yn=[new k,new k,new k,new k,new k,new k,new k,new k],$t=new k,nr=new Wn,Pi=new k,Li=new k,Di=new k,Un=new k,Fn=new k,si=new k,fs=new k,ir=new k,sr=new k,ri=new k;function Ra(n,e,t,i,s){for(let r=0,o=n.length-3;r<=o;r+=3){ri.fromArray(n,r);let a=s.x*Math.abs(ri.x)+s.y*Math.abs(ri.y)+s.z*Math.abs(ri.z),l=e.dot(ri),c=t.dot(ri),u=i.dot(ri);if(Math.max(-Math.max(l,c,u),Math.min(l,c,u))>a)return!1}return!0}var Sd=new Wn,ps=new k,Ia=new k,di=class{constructor(e=new k,t=-1){this.isSphere=!0,this.center=e,this.radius=t}set(e,t){return this.center.copy(e),this.radius=t,this}setFromPoints(e,t){let i=this.center;t!==void 0?i.copy(t):Sd.setFromPoints(e).getCenter(i);let s=0;for(let r=0,o=e.length;r<o;r++)s=Math.max(s,i.distanceToSquared(e[r]));return this.radius=Math.sqrt(s),this}copy(e){return this.center.copy(e.center),this.radius=e.radius,this}isEmpty(){return this.radius<0}makeEmpty(){return this.center.set(0,0,0),this.radius=-1,this}containsPoint(e){return e.distanceToSquared(this.center)<=this.radius*this.radius}distanceToPoint(e){return e.distanceTo(this.center)-this.radius}intersectsSphere(e){let t=this.radius+e.radius;return e.center.distanceToSquared(this.center)<=t*t}intersectsBox(e){return e.intersectsSphere(this)}intersectsPlane(e){return Math.abs(e.distanceToPoint(this.center))<=this.radius}clampPoint(e,t){let i=this.center.distanceToSquared(e);return t.copy(e),i>this.radius*this.radius&&(t.sub(this.center).normalize(),t.multiplyScalar(this.radius).add(this.center)),t}getBoundingBox(e){return this.isEmpty()?(e.makeEmpty(),e):(e.set(this.center,this.center),e.expandByScalar(this.radius),e)}applyMatrix4(e){return this.center.applyMatrix4(e),this.radius=this.radius*e.getMaxScaleOnAxis(),this}translate(e){return this.center.add(e),this}expandByPoint(e){if(this.isEmpty())return this.center.copy(e),this.radius=0,this;ps.subVectors(e,this.center);let t=ps.lengthSq();if(t>this.radius*this.radius){let i=Math.sqrt(t),s=(i-this.radius)*.5;this.center.addScaledVector(ps,s/i),this.radius+=s}return this}union(e){return e.isEmpty()?this:this.isEmpty()?(this.copy(e),this):(this.center.equals(e.center)===!0?this.radius=Math.max(this.radius,e.radius):(Ia.subVectors(e.center,this.center).setLength(e.radius),this.expandByPoint(ps.copy(e.center).add(Ia)),this.expandByPoint(ps.copy(e.center).sub(Ia))),this)}equals(e){return e.center.equals(this.center)&&e.radius===this.radius}clone(){return new this.constructor().copy(this)}toJSON(){return{radius:this.radius,center:this.center.toArray()}}fromJSON(e){return this.radius=e.radius,this.center.fromArray(e.center),this}},_n=new k,Pa=new k,rr=new k,On=new k,La=new k,or=new k,Da=new k,Ms=class{constructor(e=new k,t=new k(0,0,-1)){this.origin=e,this.direction=t}set(e,t){return this.origin.copy(e),this.direction.copy(t),this}copy(e){return this.origin.copy(e.origin),this.direction.copy(e.direction),this}at(e,t){return t.copy(this.origin).addScaledVector(this.direction,e)}lookAt(e){return this.direction.copy(e).sub(this.origin).normalize(),this}recast(e){return this.origin.copy(this.at(e,_n)),this}closestPointToPoint(e,t){t.subVectors(e,this.origin);let i=t.dot(this.direction);return i<0?t.copy(this.origin):t.copy(this.origin).addScaledVector(this.direction,i)}distanceToPoint(e){return Math.sqrt(this.distanceSqToPoint(e))}distanceSqToPoint(e){let t=_n.subVectors(e,this.origin).dot(this.direction);return t<0?this.origin.distanceToSquared(e):(_n.copy(this.origin).addScaledVector(this.direction,t),_n.distanceToSquared(e))}distanceSqToSegment(e,t,i,s){Pa.copy(e).add(t).multiplyScalar(.5),rr.copy(t).sub(e).normalize(),On.copy(this.origin).sub(Pa);let r=e.distanceTo(t)*.5,o=-this.direction.dot(rr),a=On.dot(this.direction),l=-On.dot(rr),c=On.lengthSq(),u=Math.abs(1-o*o),h,f,p,g;if(u>0)if(h=o*l-a,f=o*a-l,g=r*u,h>=0)if(f>=-g)if(f<=g){let v=1/u;h*=v,f*=v,p=h*(h+o*f+2*a)+f*(o*h+f+2*l)+c}else f=r,h=Math.max(0,-(o*f+a)),p=-h*h+f*(f+2*l)+c;else f=-r,h=Math.max(0,-(o*f+a)),p=-h*h+f*(f+2*l)+c;else f<=-g?(h=Math.max(0,-(-o*r+a)),f=h>0?-r:Math.min(Math.max(-r,-l),r),p=-h*h+f*(f+2*l)+c):f<=g?(h=0,f=Math.min(Math.max(-r,-l),r),p=f*(f+2*l)+c):(h=Math.max(0,-(o*r+a)),f=h>0?r:Math.min(Math.max(-r,-l),r),p=-h*h+f*(f+2*l)+c);else f=o>0?-r:r,h=Math.max(0,-(o*f+a)),p=-h*h+f*(f+2*l)+c;return i&&i.copy(this.origin).addScaledVector(this.direction,h),s&&s.copy(Pa).addScaledVector(rr,f),p}intersectSphere(e,t){_n.subVectors(e.center,this.origin);let i=_n.dot(this.direction),s=_n.dot(_n)-i*i,r=e.radius*e.radius;if(s>r)return null;let o=Math.sqrt(r-s),a=i-o,l=i+o;return l<0?null:a<0?this.at(l,t):this.at(a,t)}intersectsSphere(e){return e.radius<0?!1:this.distanceSqToPoint(e.center)<=e.radius*e.radius}distanceToPlane(e){let t=e.normal.dot(this.direction);if(t===0)return e.distanceToPoint(this.origin)===0?0:null;let i=-(this.origin.dot(e.normal)+e.constant)/t;return i>=0?i:null}intersectPlane(e,t){let i=this.distanceToPlane(e);return i===null?null:this.at(i,t)}intersectsPlane(e){let t=e.distanceToPoint(this.origin);return t===0||e.normal.dot(this.direction)*t<0}intersectBox(e,t){let i,s,r,o,a,l,c=1/this.direction.x,u=1/this.direction.y,h=1/this.direction.z,f=this.origin;return c>=0?(i=(e.min.x-f.x)*c,s=(e.max.x-f.x)*c):(i=(e.max.x-f.x)*c,s=(e.min.x-f.x)*c),u>=0?(r=(e.min.y-f.y)*u,o=(e.max.y-f.y)*u):(r=(e.max.y-f.y)*u,o=(e.min.y-f.y)*u),i>o||r>s||((r>i||isNaN(i))&&(i=r),(o<s||isNaN(s))&&(s=o),h>=0?(a=(e.min.z-f.z)*h,l=(e.max.z-f.z)*h):(a=(e.max.z-f.z)*h,l=(e.min.z-f.z)*h),i>l||a>s)||((a>i||i!==i)&&(i=a),(l<s||s!==s)&&(s=l),s<0)?null:this.at(i>=0?i:s,t)}intersectsBox(e){return this.intersectBox(e,_n)!==null}intersectTriangle(e,t,i,s,r){La.subVectors(t,e),or.subVectors(i,e),Da.crossVectors(La,or);let o=this.direction.dot(Da),a;if(o>0){if(s)return null;a=1}else if(o<0)a=-1,o=-o;else return null;On.subVectors(this.origin,e);let l=a*this.direction.dot(or.crossVectors(On,or));if(l<0)return null;let c=a*this.direction.dot(La.cross(On));if(c<0||l+c>o)return null;let u=-a*On.dot(Da);return u<0?null:this.at(u/o,r)}applyMatrix4(e){return this.origin.applyMatrix4(e),this.direction.transformDirection(e),this}equals(e){return e.origin.equals(this.origin)&&e.direction.equals(this.direction)}clone(){return new this.constructor().copy(this)}},mt=class n{constructor(e,t,i,s,r,o,a,l,c,u,h,f,p,g,v,m){n.prototype.isMatrix4=!0,this.elements=[1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1],e!==void 0&&this.set(e,t,i,s,r,o,a,l,c,u,h,f,p,g,v,m)}set(e,t,i,s,r,o,a,l,c,u,h,f,p,g,v,m){let d=this.elements;return d[0]=e,d[4]=t,d[8]=i,d[12]=s,d[1]=r,d[5]=o,d[9]=a,d[13]=l,d[2]=c,d[6]=u,d[10]=h,d[14]=f,d[3]=p,d[7]=g,d[11]=v,d[15]=m,this}identity(){return this.set(1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1),this}clone(){return new n().fromArray(this.elements)}copy(e){let t=this.elements,i=e.elements;return t[0]=i[0],t[1]=i[1],t[2]=i[2],t[3]=i[3],t[4]=i[4],t[5]=i[5],t[6]=i[6],t[7]=i[7],t[8]=i[8],t[9]=i[9],t[10]=i[10],t[11]=i[11],t[12]=i[12],t[13]=i[13],t[14]=i[14],t[15]=i[15],this}copyPosition(e){let t=this.elements,i=e.elements;return t[12]=i[12],t[13]=i[13],t[14]=i[14],this}setFromMatrix3(e){let t=e.elements;return this.set(t[0],t[3],t[6],0,t[1],t[4],t[7],0,t[2],t[5],t[8],0,0,0,0,1),this}extractBasis(e,t,i){return e.setFromMatrixColumn(this,0),t.setFromMatrixColumn(this,1),i.setFromMatrixColumn(this,2),this}makeBasis(e,t,i){return this.set(e.x,t.x,i.x,0,e.y,t.y,i.y,0,e.z,t.z,i.z,0,0,0,0,1),this}extractRotation(e){let t=this.elements,i=e.elements,s=1/Ni.setFromMatrixColumn(e,0).length(),r=1/Ni.setFromMatrixColumn(e,1).length(),o=1/Ni.setFromMatrixColumn(e,2).length();return t[0]=i[0]*s,t[1]=i[1]*s,t[2]=i[2]*s,t[3]=0,t[4]=i[4]*r,t[5]=i[5]*r,t[6]=i[6]*r,t[7]=0,t[8]=i[8]*o,t[9]=i[9]*o,t[10]=i[10]*o,t[11]=0,t[12]=0,t[13]=0,t[14]=0,t[15]=1,this}makeRotationFromEuler(e){let t=this.elements,i=e.x,s=e.y,r=e.z,o=Math.cos(i),a=Math.sin(i),l=Math.cos(s),c=Math.sin(s),u=Math.cos(r),h=Math.sin(r);if(e.order==="XYZ"){let f=o*u,p=o*h,g=a*u,v=a*h;t[0]=l*u,t[4]=-l*h,t[8]=c,t[1]=p+g*c,t[5]=f-v*c,t[9]=-a*l,t[2]=v-f*c,t[6]=g+p*c,t[10]=o*l}else if(e.order==="YXZ"){let f=l*u,p=l*h,g=c*u,v=c*h;t[0]=f+v*a,t[4]=g*a-p,t[8]=o*c,t[1]=o*h,t[5]=o*u,t[9]=-a,t[2]=p*a-g,t[6]=v+f*a,t[10]=o*l}else if(e.order==="ZXY"){let f=l*u,p=l*h,g=c*u,v=c*h;t[0]=f-v*a,t[4]=-o*h,t[8]=g+p*a,t[1]=p+g*a,t[5]=o*u,t[9]=v-f*a,t[2]=-o*c,t[6]=a,t[10]=o*l}else if(e.order==="ZYX"){let f=o*u,p=o*h,g=a*u,v=a*h;t[0]=l*u,t[4]=g*c-p,t[8]=f*c+v,t[1]=l*h,t[5]=v*c+f,t[9]=p*c-g,t[2]=-c,t[6]=a*l,t[10]=o*l}else if(e.order==="YZX"){let f=o*l,p=o*c,g=a*l,v=a*c;t[0]=l*u,t[4]=v-f*h,t[8]=g*h+p,t[1]=h,t[5]=o*u,t[9]=-a*u,t[2]=-c*u,t[6]=p*h+g,t[10]=f-v*h}else if(e.order==="XZY"){let f=o*l,p=o*c,g=a*l,v=a*c;t[0]=l*u,t[4]=-h,t[8]=c*u,t[1]=f*h+v,t[5]=o*u,t[9]=p*h-g,t[2]=g*h-p,t[6]=a*u,t[10]=v*h+f}return t[3]=0,t[7]=0,t[11]=0,t[12]=0,t[13]=0,t[14]=0,t[15]=1,this}makeRotationFromQuaternion(e){return this.compose(Md,e,wd)}lookAt(e,t,i){let s=this.elements;return Ft.subVectors(e,t),Ft.lengthSq()===0&&(Ft.z=1),Ft.normalize(),Bn.crossVectors(i,Ft),Bn.lengthSq()===0&&(Math.abs(i.z)===1?Ft.x+=1e-4:Ft.z+=1e-4,Ft.normalize(),Bn.crossVectors(i,Ft)),Bn.normalize(),ar.crossVectors(Ft,Bn),s[0]=Bn.x,s[4]=ar.x,s[8]=Ft.x,s[1]=Bn.y,s[5]=ar.y,s[9]=Ft.y,s[2]=Bn.z,s[6]=ar.z,s[10]=Ft.z,this}multiply(e){return this.multiplyMatrices(this,e)}premultiply(e){return this.multiplyMatrices(e,this)}multiplyMatrices(e,t){let i=e.elements,s=t.elements,r=this.elements,o=i[0],a=i[4],l=i[8],c=i[12],u=i[1],h=i[5],f=i[9],p=i[13],g=i[2],v=i[6],m=i[10],d=i[14],y=i[3],w=i[7],x=i[11],E=i[15],T=s[0],R=s[4],L=s[8],b=s[12],M=s[1],I=s[5],U=s[9],B=s[13],W=s[2],V=s[6],q=s[10],Q=s[14],H=s[3],re=s[7],he=s[11],j=s[15];return r[0]=o*T+a*M+l*W+c*H,r[4]=o*R+a*I+l*V+c*re,r[8]=o*L+a*U+l*q+c*he,r[12]=o*b+a*B+l*Q+c*j,r[1]=u*T+h*M+f*W+p*H,r[5]=u*R+h*I+f*V+p*re,r[9]=u*L+h*U+f*q+p*he,r[13]=u*b+h*B+f*Q+p*j,r[2]=g*T+v*M+m*W+d*H,r[6]=g*R+v*I+m*V+d*re,r[10]=g*L+v*U+m*q+d*he,r[14]=g*b+v*B+m*Q+d*j,r[3]=y*T+w*M+x*W+E*H,r[7]=y*R+w*I+x*V+E*re,r[11]=y*L+w*U+x*q+E*he,r[15]=y*b+w*B+x*Q+E*j,this}multiplyScalar(e){let t=this.elements;return t[0]*=e,t[4]*=e,t[8]*=e,t[12]*=e,t[1]*=e,t[5]*=e,t[9]*=e,t[13]*=e,t[2]*=e,t[6]*=e,t[10]*=e,t[14]*=e,t[3]*=e,t[7]*=e,t[11]*=e,t[15]*=e,this}determinant(){let e=this.elements,t=e[0],i=e[4],s=e[8],r=e[12],o=e[1],a=e[5],l=e[9],c=e[13],u=e[2],h=e[6],f=e[10],p=e[14],g=e[3],v=e[7],m=e[11],d=e[15];return g*(+r*l*h-s*c*h-r*a*f+i*c*f+s*a*p-i*l*p)+v*(+t*l*p-t*c*f+r*o*f-s*o*p+s*c*u-r*l*u)+m*(+t*c*h-t*a*p-r*o*h+i*o*p+r*a*u-i*c*u)+d*(-s*a*u-t*l*h+t*a*f+s*o*h-i*o*f+i*l*u)}transpose(){let e=this.elements,t;return t=e[1],e[1]=e[4],e[4]=t,t=e[2],e[2]=e[8],e[8]=t,t=e[6],e[6]=e[9],e[9]=t,t=e[3],e[3]=e[12],e[12]=t,t=e[7],e[7]=e[13],e[13]=t,t=e[11],e[11]=e[14],e[14]=t,this}setPosition(e,t,i){let s=this.elements;return e.isVector3?(s[12]=e.x,s[13]=e.y,s[14]=e.z):(s[12]=e,s[13]=t,s[14]=i),this}invert(){let e=this.elements,t=e[0],i=e[1],s=e[2],r=e[3],o=e[4],a=e[5],l=e[6],c=e[7],u=e[8],h=e[9],f=e[10],p=e[11],g=e[12],v=e[13],m=e[14],d=e[15],y=h*m*c-v*f*c+v*l*p-a*m*p-h*l*d+a*f*d,w=g*f*c-u*m*c-g*l*p+o*m*p+u*l*d-o*f*d,x=u*v*c-g*h*c+g*a*p-o*v*p-u*a*d+o*h*d,E=g*h*l-u*v*l-g*a*f+o*v*f+u*a*m-o*h*m,T=t*y+i*w+s*x+r*E;if(T===0)return this.set(0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0);let R=1/T;return e[0]=y*R,e[1]=(v*f*r-h*m*r-v*s*p+i*m*p+h*s*d-i*f*d)*R,e[2]=(a*m*r-v*l*r+v*s*c-i*m*c-a*s*d+i*l*d)*R,e[3]=(h*l*r-a*f*r-h*s*c+i*f*c+a*s*p-i*l*p)*R,e[4]=w*R,e[5]=(u*m*r-g*f*r+g*s*p-t*m*p-u*s*d+t*f*d)*R,e[6]=(g*l*r-o*m*r-g*s*c+t*m*c+o*s*d-t*l*d)*R,e[7]=(o*f*r-u*l*r+u*s*c-t*f*c-o*s*p+t*l*p)*R,e[8]=x*R,e[9]=(g*h*r-u*v*r-g*i*p+t*v*p+u*i*d-t*h*d)*R,e[10]=(o*v*r-g*a*r+g*i*c-t*v*c-o*i*d+t*a*d)*R,e[11]=(u*a*r-o*h*r-u*i*c+t*h*c+o*i*p-t*a*p)*R,e[12]=E*R,e[13]=(u*v*s-g*h*s+g*i*f-t*v*f-u*i*m+t*h*m)*R,e[14]=(g*a*s-o*v*s-g*i*l+t*v*l+o*i*m-t*a*m)*R,e[15]=(o*h*s-u*a*s+u*i*l-t*h*l-o*i*f+t*a*f)*R,this}scale(e){let t=this.elements,i=e.x,s=e.y,r=e.z;return t[0]*=i,t[4]*=s,t[8]*=r,t[1]*=i,t[5]*=s,t[9]*=r,t[2]*=i,t[6]*=s,t[10]*=r,t[3]*=i,t[7]*=s,t[11]*=r,this}getMaxScaleOnAxis(){let e=this.elements,t=e[0]*e[0]+e[1]*e[1]+e[2]*e[2],i=e[4]*e[4]+e[5]*e[5]+e[6]*e[6],s=e[8]*e[8]+e[9]*e[9]+e[10]*e[10];return Math.sqrt(Math.max(t,i,s))}makeTranslation(e,t,i){return e.isVector3?this.set(1,0,0,e.x,0,1,0,e.y,0,0,1,e.z,0,0,0,1):this.set(1,0,0,e,0,1,0,t,0,0,1,i,0,0,0,1),this}makeRotationX(e){let t=Math.cos(e),i=Math.sin(e);return this.set(1,0,0,0,0,t,-i,0,0,i,t,0,0,0,0,1),this}makeRotationY(e){let t=Math.cos(e),i=Math.sin(e);return this.set(t,0,i,0,0,1,0,0,-i,0,t,0,0,0,0,1),this}makeRotationZ(e){let t=Math.cos(e),i=Math.sin(e);return this.set(t,-i,0,0,i,t,0,0,0,0,1,0,0,0,0,1),this}makeRotationAxis(e,t){let i=Math.cos(t),s=Math.sin(t),r=1-i,o=e.x,a=e.y,l=e.z,c=r*o,u=r*a;return this.set(c*o+i,c*a-s*l,c*l+s*a,0,c*a+s*l,u*a+i,u*l-s*o,0,c*l-s*a,u*l+s*o,r*l*l+i,0,0,0,0,1),this}makeScale(e,t,i){return this.set(e,0,0,0,0,t,0,0,0,0,i,0,0,0,0,1),this}makeShear(e,t,i,s,r,o){return this.set(1,i,r,0,e,1,o,0,t,s,1,0,0,0,0,1),this}compose(e,t,i){let s=this.elements,r=t._x,o=t._y,a=t._z,l=t._w,c=r+r,u=o+o,h=a+a,f=r*c,p=r*u,g=r*h,v=o*u,m=o*h,d=a*h,y=l*c,w=l*u,x=l*h,E=i.x,T=i.y,R=i.z;return s[0]=(1-(v+d))*E,s[1]=(p+x)*E,s[2]=(g-w)*E,s[3]=0,s[4]=(p-x)*T,s[5]=(1-(f+d))*T,s[6]=(m+y)*T,s[7]=0,s[8]=(g+w)*R,s[9]=(m-y)*R,s[10]=(1-(f+v))*R,s[11]=0,s[12]=e.x,s[13]=e.y,s[14]=e.z,s[15]=1,this}decompose(e,t,i){let s=this.elements,r=Ni.set(s[0],s[1],s[2]).length(),o=Ni.set(s[4],s[5],s[6]).length(),a=Ni.set(s[8],s[9],s[10]).length();this.determinant()<0&&(r=-r),e.x=s[12],e.y=s[13],e.z=s[14],Qt.copy(this);let c=1/r,u=1/o,h=1/a;return Qt.elements[0]*=c,Qt.elements[1]*=c,Qt.elements[2]*=c,Qt.elements[4]*=u,Qt.elements[5]*=u,Qt.elements[6]*=u,Qt.elements[8]*=h,Qt.elements[9]*=h,Qt.elements[10]*=h,t.setFromRotationMatrix(Qt),i.x=r,i.y=o,i.z=a,this}makePerspective(e,t,i,s,r,o,a=tn,l=!1){let c=this.elements,u=2*r/(t-e),h=2*r/(i-s),f=(t+e)/(t-e),p=(i+s)/(i-s),g,v;if(l)g=r/(o-r),v=o*r/(o-r);else if(a===tn)g=-(o+r)/(o-r),v=-2*o*r/(o-r);else if(a===xs)g=-o/(o-r),v=-o*r/(o-r);else throw new Error("THREE.Matrix4.makePerspective(): Invalid coordinate system: "+a);return c[0]=u,c[4]=0,c[8]=f,c[12]=0,c[1]=0,c[5]=h,c[9]=p,c[13]=0,c[2]=0,c[6]=0,c[10]=g,c[14]=v,c[3]=0,c[7]=0,c[11]=-1,c[15]=0,this}makeOrthographic(e,t,i,s,r,o,a=tn,l=!1){let c=this.elements,u=2/(t-e),h=2/(i-s),f=-(t+e)/(t-e),p=-(i+s)/(i-s),g,v;if(l)g=1/(o-r),v=o/(o-r);else if(a===tn)g=-2/(o-r),v=-(o+r)/(o-r);else if(a===xs)g=-1/(o-r),v=-r/(o-r);else throw new Error("THREE.Matrix4.makeOrthographic(): Invalid coordinate system: "+a);return c[0]=u,c[4]=0,c[8]=0,c[12]=f,c[1]=0,c[5]=h,c[9]=0,c[13]=p,c[2]=0,c[6]=0,c[10]=g,c[14]=v,c[3]=0,c[7]=0,c[11]=0,c[15]=1,this}equals(e){let t=this.elements,i=e.elements;for(let s=0;s<16;s++)if(t[s]!==i[s])return!1;return!0}fromArray(e,t=0){for(let i=0;i<16;i++)this.elements[i]=e[i+t];return this}toArray(e=[],t=0){let i=this.elements;return e[t]=i[0],e[t+1]=i[1],e[t+2]=i[2],e[t+3]=i[3],e[t+4]=i[4],e[t+5]=i[5],e[t+6]=i[6],e[t+7]=i[7],e[t+8]=i[8],e[t+9]=i[9],e[t+10]=i[10],e[t+11]=i[11],e[t+12]=i[12],e[t+13]=i[13],e[t+14]=i[14],e[t+15]=i[15],e}},Ni=new k,Qt=new mt,Md=new k(0,0,0),wd=new k(1,1,1),Bn=new k,ar=new k,Ft=new k,xc=new mt,bc=new An,cn=class n{constructor(e=0,t=0,i=0,s=n.DEFAULT_ORDER){this.isEuler=!0,this._x=e,this._y=t,this._z=i,this._order=s}get x(){return this._x}set x(e){this._x=e,this._onChangeCallback()}get y(){return this._y}set y(e){this._y=e,this._onChangeCallback()}get z(){return this._z}set z(e){this._z=e,this._onChangeCallback()}get order(){return this._order}set order(e){this._order=e,this._onChangeCallback()}set(e,t,i,s=this._order){return this._x=e,this._y=t,this._z=i,this._order=s,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._order)}copy(e){return this._x=e._x,this._y=e._y,this._z=e._z,this._order=e._order,this._onChangeCallback(),this}setFromRotationMatrix(e,t=this._order,i=!0){let s=e.elements,r=s[0],o=s[4],a=s[8],l=s[1],c=s[5],u=s[9],h=s[2],f=s[6],p=s[10];switch(t){case"XYZ":this._y=Math.asin(je(a,-1,1)),Math.abs(a)<.9999999?(this._x=Math.atan2(-u,p),this._z=Math.atan2(-o,r)):(this._x=Math.atan2(f,c),this._z=0);break;case"YXZ":this._x=Math.asin(-je(u,-1,1)),Math.abs(u)<.9999999?(this._y=Math.atan2(a,p),this._z=Math.atan2(l,c)):(this._y=Math.atan2(-h,r),this._z=0);break;case"ZXY":this._x=Math.asin(je(f,-1,1)),Math.abs(f)<.9999999?(this._y=Math.atan2(-h,p),this._z=Math.atan2(-o,c)):(this._y=0,this._z=Math.atan2(l,r));break;case"ZYX":this._y=Math.asin(-je(h,-1,1)),Math.abs(h)<.9999999?(this._x=Math.atan2(f,p),this._z=Math.atan2(l,r)):(this._x=0,this._z=Math.atan2(-o,c));break;case"YZX":this._z=Math.asin(je(l,-1,1)),Math.abs(l)<.9999999?(this._x=Math.atan2(-u,c),this._y=Math.atan2(-h,r)):(this._x=0,this._y=Math.atan2(a,p));break;case"XZY":this._z=Math.asin(-je(o,-1,1)),Math.abs(o)<.9999999?(this._x=Math.atan2(f,c),this._y=Math.atan2(a,r)):(this._x=Math.atan2(-u,p),this._y=0);break;default:console.warn("THREE.Euler: .setFromRotationMatrix() encountered an unknown order: "+t)}return this._order=t,i===!0&&this._onChangeCallback(),this}setFromQuaternion(e,t,i){return xc.makeRotationFromQuaternion(e),this.setFromRotationMatrix(xc,t,i)}setFromVector3(e,t=this._order){return this.set(e.x,e.y,e.z,t)}reorder(e){return bc.setFromEuler(this),this.setFromQuaternion(bc,e)}equals(e){return e._x===this._x&&e._y===this._y&&e._z===this._z&&e._order===this._order}fromArray(e){return this._x=e[0],this._y=e[1],this._z=e[2],e[3]!==void 0&&(this._order=e[3]),this._onChangeCallback(),this}toArray(e=[],t=0){return e[t]=this._x,e[t+1]=this._y,e[t+2]=this._z,e[t+3]=this._order,e}_onChange(e){return this._onChangeCallback=e,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._order}};cn.DEFAULT_ORDER="XYZ";var ws=class{constructor(){this.mask=1}set(e){this.mask=(1<<e|0)>>>0}enable(e){this.mask|=1<<e|0}enableAll(){this.mask=-1}toggle(e){this.mask^=1<<e|0}disable(e){this.mask&=~(1<<e|0)}disableAll(){this.mask=0}test(e){return(this.mask&e.mask)!==0}isEnabled(e){return(this.mask&(1<<e|0))!==0}},Ed=0,Sc=new k,Ui=new An,xn=new mt,lr=new k,ms=new k,Td=new k,Ad=new An,Mc=new k(1,0,0),wc=new k(0,1,0),Ec=new k(0,0,1),Tc={type:"added"},Cd={type:"removed"},Fi={type:"childadded",child:null},Na={type:"childremoved",child:null},Vt=class n extends Tn{constructor(){super(),this.isObject3D=!0,Object.defineProperty(this,"id",{value:Ed++}),this.uuid=Ws(),this.name="",this.type="Object3D",this.parent=null,this.children=[],this.up=n.DEFAULT_UP.clone();let e=new k,t=new cn,i=new An,s=new k(1,1,1);function r(){i.setFromEuler(t,!1)}function o(){t.setFromQuaternion(i,void 0,!1)}t._onChange(r),i._onChange(o),Object.defineProperties(this,{position:{configurable:!0,enumerable:!0,value:e},rotation:{configurable:!0,enumerable:!0,value:t},quaternion:{configurable:!0,enumerable:!0,value:i},scale:{configurable:!0,enumerable:!0,value:s},modelViewMatrix:{value:new mt},normalMatrix:{value:new Ve}}),this.matrix=new mt,this.matrixWorld=new mt,this.matrixAutoUpdate=n.DEFAULT_MATRIX_AUTO_UPDATE,this.matrixWorldAutoUpdate=n.DEFAULT_MATRIX_WORLD_AUTO_UPDATE,this.matrixWorldNeedsUpdate=!1,this.layers=new ws,this.visible=!0,this.castShadow=!1,this.receiveShadow=!1,this.frustumCulled=!0,this.renderOrder=0,this.animations=[],this.customDepthMaterial=void 0,this.customDistanceMaterial=void 0,this.userData={}}onBeforeShadow(){}onAfterShadow(){}onBeforeRender(){}onAfterRender(){}applyMatrix4(e){this.matrixAutoUpdate&&this.updateMatrix(),this.matrix.premultiply(e),this.matrix.decompose(this.position,this.quaternion,this.scale)}applyQuaternion(e){return this.quaternion.premultiply(e),this}setRotationFromAxisAngle(e,t){this.quaternion.setFromAxisAngle(e,t)}setRotationFromEuler(e){this.quaternion.setFromEuler(e,!0)}setRotationFromMatrix(e){this.quaternion.setFromRotationMatrix(e)}setRotationFromQuaternion(e){this.quaternion.copy(e)}rotateOnAxis(e,t){return Ui.setFromAxisAngle(e,t),this.quaternion.multiply(Ui),this}rotateOnWorldAxis(e,t){return Ui.setFromAxisAngle(e,t),this.quaternion.premultiply(Ui),this}rotateX(e){return this.rotateOnAxis(Mc,e)}rotateY(e){return this.rotateOnAxis(wc,e)}rotateZ(e){return this.rotateOnAxis(Ec,e)}translateOnAxis(e,t){return Sc.copy(e).applyQuaternion(this.quaternion),this.position.add(Sc.multiplyScalar(t)),this}translateX(e){return this.translateOnAxis(Mc,e)}translateY(e){return this.translateOnAxis(wc,e)}translateZ(e){return this.translateOnAxis(Ec,e)}localToWorld(e){return this.updateWorldMatrix(!0,!1),e.applyMatrix4(this.matrixWorld)}worldToLocal(e){return this.updateWorldMatrix(!0,!1),e.applyMatrix4(xn.copy(this.matrixWorld).invert())}lookAt(e,t,i){e.isVector3?lr.copy(e):lr.set(e,t,i);let s=this.parent;this.updateWorldMatrix(!0,!1),ms.setFromMatrixPosition(this.matrixWorld),this.isCamera||this.isLight?xn.lookAt(ms,lr,this.up):xn.lookAt(lr,ms,this.up),this.quaternion.setFromRotationMatrix(xn),s&&(xn.extractRotation(s.matrixWorld),Ui.setFromRotationMatrix(xn),this.quaternion.premultiply(Ui.invert()))}add(e){if(arguments.length>1){for(let t=0;t<arguments.length;t++)this.add(arguments[t]);return this}return e===this?(console.error("THREE.Object3D.add: object can't be added as a child of itself.",e),this):(e&&e.isObject3D?(e.removeFromParent(),e.parent=this,this.children.push(e),e.dispatchEvent(Tc),Fi.child=e,this.dispatchEvent(Fi),Fi.child=null):console.error("THREE.Object3D.add: object not an instance of THREE.Object3D.",e),this)}remove(e){if(arguments.length>1){for(let i=0;i<arguments.length;i++)this.remove(arguments[i]);return this}let t=this.children.indexOf(e);return t!==-1&&(e.parent=null,this.children.splice(t,1),e.dispatchEvent(Cd),Na.child=e,this.dispatchEvent(Na),Na.child=null),this}removeFromParent(){let e=this.parent;return e!==null&&e.remove(this),this}clear(){return this.remove(...this.children)}attach(e){return this.updateWorldMatrix(!0,!1),xn.copy(this.matrixWorld).invert(),e.parent!==null&&(e.parent.updateWorldMatrix(!0,!1),xn.multiply(e.parent.matrixWorld)),e.applyMatrix4(xn),e.removeFromParent(),e.parent=this,this.children.push(e),e.updateWorldMatrix(!1,!0),e.dispatchEvent(Tc),Fi.child=e,this.dispatchEvent(Fi),Fi.child=null,this}getObjectById(e){return this.getObjectByProperty("id",e)}getObjectByName(e){return this.getObjectByProperty("name",e)}getObjectByProperty(e,t){if(this[e]===t)return this;for(let i=0,s=this.children.length;i<s;i++){let o=this.children[i].getObjectByProperty(e,t);if(o!==void 0)return o}}getObjectsByProperty(e,t,i=[]){this[e]===t&&i.push(this);let s=this.children;for(let r=0,o=s.length;r<o;r++)s[r].getObjectsByProperty(e,t,i);return i}getWorldPosition(e){return this.updateWorldMatrix(!0,!1),e.setFromMatrixPosition(this.matrixWorld)}getWorldQuaternion(e){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(ms,e,Td),e}getWorldScale(e){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(ms,Ad,e),e}getWorldDirection(e){this.updateWorldMatrix(!0,!1);let t=this.matrixWorld.elements;return e.set(t[8],t[9],t[10]).normalize()}raycast(){}traverse(e){e(this);let t=this.children;for(let i=0,s=t.length;i<s;i++)t[i].traverse(e)}traverseVisible(e){if(this.visible===!1)return;e(this);let t=this.children;for(let i=0,s=t.length;i<s;i++)t[i].traverseVisible(e)}traverseAncestors(e){let t=this.parent;t!==null&&(e(t),t.traverseAncestors(e))}updateMatrix(){this.matrix.compose(this.position,this.quaternion,this.scale),this.matrixWorldNeedsUpdate=!0}updateMatrixWorld(e){this.matrixAutoUpdate&&this.updateMatrix(),(this.matrixWorldNeedsUpdate||e)&&(this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),this.matrixWorldNeedsUpdate=!1,e=!0);let t=this.children;for(let i=0,s=t.length;i<s;i++)t[i].updateMatrixWorld(e)}updateWorldMatrix(e,t){let i=this.parent;if(e===!0&&i!==null&&i.updateWorldMatrix(!0,!1),this.matrixAutoUpdate&&this.updateMatrix(),this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),t===!0){let s=this.children;for(let r=0,o=s.length;r<o;r++)s[r].updateWorldMatrix(!1,!0)}}toJSON(e){let t=e===void 0||typeof e=="string",i={};t&&(e={geometries:{},materials:{},textures:{},images:{},shapes:{},skeletons:{},animations:{},nodes:{}},i.metadata={version:4.7,type:"Object",generator:"Object3D.toJSON"});let s={};s.uuid=this.uuid,s.type=this.type,this.name!==""&&(s.name=this.name),this.castShadow===!0&&(s.castShadow=!0),this.receiveShadow===!0&&(s.receiveShadow=!0),this.visible===!1&&(s.visible=!1),this.frustumCulled===!1&&(s.frustumCulled=!1),this.renderOrder!==0&&(s.renderOrder=this.renderOrder),Object.keys(this.userData).length>0&&(s.userData=this.userData),s.layers=this.layers.mask,s.matrix=this.matrix.toArray(),s.up=this.up.toArray(),this.matrixAutoUpdate===!1&&(s.matrixAutoUpdate=!1),this.isInstancedMesh&&(s.type="InstancedMesh",s.count=this.count,s.instanceMatrix=this.instanceMatrix.toJSON(),this.instanceColor!==null&&(s.instanceColor=this.instanceColor.toJSON())),this.isBatchedMesh&&(s.type="BatchedMesh",s.perObjectFrustumCulled=this.perObjectFrustumCulled,s.sortObjects=this.sortObjects,s.drawRanges=this._drawRanges,s.reservedRanges=this._reservedRanges,s.geometryInfo=this._geometryInfo.map(a=>({...a,boundingBox:a.boundingBox?a.boundingBox.toJSON():void 0,boundingSphere:a.boundingSphere?a.boundingSphere.toJSON():void 0})),s.instanceInfo=this._instanceInfo.map(a=>({...a})),s.availableInstanceIds=this._availableInstanceIds.slice(),s.availableGeometryIds=this._availableGeometryIds.slice(),s.nextIndexStart=this._nextIndexStart,s.nextVertexStart=this._nextVertexStart,s.geometryCount=this._geometryCount,s.maxInstanceCount=this._maxInstanceCount,s.maxVertexCount=this._maxVertexCount,s.maxIndexCount=this._maxIndexCount,s.geometryInitialized=this._geometryInitialized,s.matricesTexture=this._matricesTexture.toJSON(e),s.indirectTexture=this._indirectTexture.toJSON(e),this._colorsTexture!==null&&(s.colorsTexture=this._colorsTexture.toJSON(e)),this.boundingSphere!==null&&(s.boundingSphere=this.boundingSphere.toJSON()),this.boundingBox!==null&&(s.boundingBox=this.boundingBox.toJSON()));function r(a,l){return a[l.uuid]===void 0&&(a[l.uuid]=l.toJSON(e)),l.uuid}if(this.isScene)this.background&&(this.background.isColor?s.background=this.background.toJSON():this.background.isTexture&&(s.background=this.background.toJSON(e).uuid)),this.environment&&this.environment.isTexture&&this.environment.isRenderTargetTexture!==!0&&(s.environment=this.environment.toJSON(e).uuid);else if(this.isMesh||this.isLine||this.isPoints){s.geometry=r(e.geometries,this.geometry);let a=this.geometry.parameters;if(a!==void 0&&a.shapes!==void 0){let l=a.shapes;if(Array.isArray(l))for(let c=0,u=l.length;c<u;c++){let h=l[c];r(e.shapes,h)}else r(e.shapes,l)}}if(this.isSkinnedMesh&&(s.bindMode=this.bindMode,s.bindMatrix=this.bindMatrix.toArray(),this.skeleton!==void 0&&(r(e.skeletons,this.skeleton),s.skeleton=this.skeleton.uuid)),this.material!==void 0)if(Array.isArray(this.material)){let a=[];for(let l=0,c=this.material.length;l<c;l++)a.push(r(e.materials,this.material[l]));s.material=a}else s.material=r(e.materials,this.material);if(this.children.length>0){s.children=[];for(let a=0;a<this.children.length;a++)s.children.push(this.children[a].toJSON(e).object)}if(this.animations.length>0){s.animations=[];for(let a=0;a<this.animations.length;a++){let l=this.animations[a];s.animations.push(r(e.animations,l))}}if(t){let a=o(e.geometries),l=o(e.materials),c=o(e.textures),u=o(e.images),h=o(e.shapes),f=o(e.skeletons),p=o(e.animations),g=o(e.nodes);a.length>0&&(i.geometries=a),l.length>0&&(i.materials=l),c.length>0&&(i.textures=c),u.length>0&&(i.images=u),h.length>0&&(i.shapes=h),f.length>0&&(i.skeletons=f),p.length>0&&(i.animations=p),g.length>0&&(i.nodes=g)}return i.object=s,i;function o(a){let l=[];for(let c in a){let u=a[c];delete u.metadata,l.push(u)}return l}}clone(e){return new this.constructor().copy(this,e)}copy(e,t=!0){if(this.name=e.name,this.up.copy(e.up),this.position.copy(e.position),this.rotation.order=e.rotation.order,this.quaternion.copy(e.quaternion),this.scale.copy(e.scale),this.matrix.copy(e.matrix),this.matrixWorld.copy(e.matrixWorld),this.matrixAutoUpdate=e.matrixAutoUpdate,this.matrixWorldAutoUpdate=e.matrixWorldAutoUpdate,this.matrixWorldNeedsUpdate=e.matrixWorldNeedsUpdate,this.layers.mask=e.layers.mask,this.visible=e.visible,this.castShadow=e.castShadow,this.receiveShadow=e.receiveShadow,this.frustumCulled=e.frustumCulled,this.renderOrder=e.renderOrder,this.animations=e.animations.slice(),this.userData=JSON.parse(JSON.stringify(e.userData)),t===!0)for(let i=0;i<e.children.length;i++){let s=e.children[i];this.add(s.clone())}return this}};Vt.DEFAULT_UP=new k(0,1,0);Vt.DEFAULT_MATRIX_AUTO_UPDATE=!0;Vt.DEFAULT_MATRIX_WORLD_AUTO_UPDATE=!0;var en=new k,bn=new k,Ua=new k,Sn=new k,Oi=new k,Bi=new k,Ac=new k,Fa=new k,Oa=new k,Ba=new k,ka=new ft,za=new ft,Va=new ft,Vn=class n{constructor(e=new k,t=new k,i=new k){this.a=e,this.b=t,this.c=i}static getNormal(e,t,i,s){s.subVectors(i,t),en.subVectors(e,t),s.cross(en);let r=s.lengthSq();return r>0?s.multiplyScalar(1/Math.sqrt(r)):s.set(0,0,0)}static getBarycoord(e,t,i,s,r){en.subVectors(s,t),bn.subVectors(i,t),Ua.subVectors(e,t);let o=en.dot(en),a=en.dot(bn),l=en.dot(Ua),c=bn.dot(bn),u=bn.dot(Ua),h=o*c-a*a;if(h===0)return r.set(0,0,0),null;let f=1/h,p=(c*l-a*u)*f,g=(o*u-a*l)*f;return r.set(1-p-g,g,p)}static containsPoint(e,t,i,s){return this.getBarycoord(e,t,i,s,Sn)===null?!1:Sn.x>=0&&Sn.y>=0&&Sn.x+Sn.y<=1}static getInterpolation(e,t,i,s,r,o,a,l){return this.getBarycoord(e,t,i,s,Sn)===null?(l.x=0,l.y=0,"z"in l&&(l.z=0),"w"in l&&(l.w=0),null):(l.setScalar(0),l.addScaledVector(r,Sn.x),l.addScaledVector(o,Sn.y),l.addScaledVector(a,Sn.z),l)}static getInterpolatedAttribute(e,t,i,s,r,o){return ka.setScalar(0),za.setScalar(0),Va.setScalar(0),ka.fromBufferAttribute(e,t),za.fromBufferAttribute(e,i),Va.fromBufferAttribute(e,s),o.setScalar(0),o.addScaledVector(ka,r.x),o.addScaledVector(za,r.y),o.addScaledVector(Va,r.z),o}static isFrontFacing(e,t,i,s){return en.subVectors(i,t),bn.subVectors(e,t),en.cross(bn).dot(s)<0}set(e,t,i){return this.a.copy(e),this.b.copy(t),this.c.copy(i),this}setFromPointsAndIndices(e,t,i,s){return this.a.copy(e[t]),this.b.copy(e[i]),this.c.copy(e[s]),this}setFromAttributeAndIndices(e,t,i,s){return this.a.fromBufferAttribute(e,t),this.b.fromBufferAttribute(e,i),this.c.fromBufferAttribute(e,s),this}clone(){return new this.constructor().copy(this)}copy(e){return this.a.copy(e.a),this.b.copy(e.b),this.c.copy(e.c),this}getArea(){return en.subVectors(this.c,this.b),bn.subVectors(this.a,this.b),en.cross(bn).length()*.5}getMidpoint(e){return e.addVectors(this.a,this.b).add(this.c).multiplyScalar(1/3)}getNormal(e){return n.getNormal(this.a,this.b,this.c,e)}getPlane(e){return e.setFromCoplanarPoints(this.a,this.b,this.c)}getBarycoord(e,t){return n.getBarycoord(e,this.a,this.b,this.c,t)}getInterpolation(e,t,i,s,r){return n.getInterpolation(e,this.a,this.b,this.c,t,i,s,r)}containsPoint(e){return n.containsPoint(e,this.a,this.b,this.c)}isFrontFacing(e){return n.isFrontFacing(this.a,this.b,this.c,e)}intersectsBox(e){return e.intersectsTriangle(this)}closestPointToPoint(e,t){let i=this.a,s=this.b,r=this.c,o,a;Oi.subVectors(s,i),Bi.subVectors(r,i),Fa.subVectors(e,i);let l=Oi.dot(Fa),c=Bi.dot(Fa);if(l<=0&&c<=0)return t.copy(i);Oa.subVectors(e,s);let u=Oi.dot(Oa),h=Bi.dot(Oa);if(u>=0&&h<=u)return t.copy(s);let f=l*h-u*c;if(f<=0&&l>=0&&u<=0)return o=l/(l-u),t.copy(i).addScaledVector(Oi,o);Ba.subVectors(e,r);let p=Oi.dot(Ba),g=Bi.dot(Ba);if(g>=0&&p<=g)return t.copy(r);let v=p*c-l*g;if(v<=0&&c>=0&&g<=0)return a=c/(c-g),t.copy(i).addScaledVector(Bi,a);let m=u*g-p*h;if(m<=0&&h-u>=0&&p-g>=0)return Ac.subVectors(r,s),a=(h-u)/(h-u+(p-g)),t.copy(s).addScaledVector(Ac,a);let d=1/(m+v+f);return o=v*d,a=f*d,t.copy(i).addScaledVector(Oi,o).addScaledVector(Bi,a)}equals(e){return e.a.equals(this.a)&&e.b.equals(this.b)&&e.c.equals(this.c)}},Au={aliceblue:15792383,antiquewhite:16444375,aqua:65535,aquamarine:8388564,azure:15794175,beige:16119260,bisque:16770244,black:0,blanchedalmond:16772045,blue:255,blueviolet:9055202,brown:10824234,burlywood:14596231,cadetblue:6266528,chartreuse:8388352,chocolate:13789470,coral:16744272,cornflowerblue:6591981,cornsilk:16775388,crimson:14423100,cyan:65535,darkblue:139,darkcyan:35723,darkgoldenrod:12092939,darkgray:11119017,darkgreen:25600,darkgrey:11119017,darkkhaki:12433259,darkmagenta:9109643,darkolivegreen:5597999,darkorange:16747520,darkorchid:10040012,darkred:9109504,darksalmon:15308410,darkseagreen:9419919,darkslateblue:4734347,darkslategray:3100495,darkslategrey:3100495,darkturquoise:52945,darkviolet:9699539,deeppink:16716947,deepskyblue:49151,dimgray:6908265,dimgrey:6908265,dodgerblue:2003199,firebrick:11674146,floralwhite:16775920,forestgreen:2263842,fuchsia:16711935,gainsboro:14474460,ghostwhite:16316671,gold:16766720,goldenrod:14329120,gray:8421504,green:32768,greenyellow:11403055,grey:8421504,honeydew:15794160,hotpink:16738740,indianred:13458524,indigo:4915330,ivory:16777200,khaki:15787660,lavender:15132410,lavenderblush:16773365,lawngreen:8190976,lemonchiffon:16775885,lightblue:11393254,lightcoral:15761536,lightcyan:14745599,lightgoldenrodyellow:16448210,lightgray:13882323,lightgreen:9498256,lightgrey:13882323,lightpink:16758465,lightsalmon:16752762,lightseagreen:2142890,lightskyblue:8900346,lightslategray:7833753,lightslategrey:7833753,lightsteelblue:11584734,lightyellow:16777184,lime:65280,limegreen:3329330,linen:16445670,magenta:16711935,maroon:8388608,mediumaquamarine:6737322,mediumblue:205,mediumorchid:12211667,mediumpurple:9662683,mediumseagreen:3978097,mediumslateblue:8087790,mediumspringgreen:64154,mediumturquoise:4772300,mediumvioletred:13047173,midnightblue:1644912,mintcream:16121850,mistyrose:16770273,moccasin:16770229,navajowhite:16768685,navy:128,oldlace:16643558,olive:8421376,olivedrab:7048739,orange:16753920,orangered:16729344,orchid:14315734,palegoldenrod:15657130,palegreen:10025880,paleturquoise:11529966,palevioletred:14381203,papayawhip:16773077,peachpuff:16767673,peru:13468991,pink:16761035,plum:14524637,powderblue:11591910,purple:8388736,rebeccapurple:6697881,red:16711680,rosybrown:12357519,royalblue:4286945,saddlebrown:9127187,salmon:16416882,sandybrown:16032864,seagreen:3050327,seashell:16774638,sienna:10506797,silver:12632256,skyblue:8900331,slateblue:6970061,slategray:7372944,slategrey:7372944,snow:16775930,springgreen:65407,steelblue:4620980,tan:13808780,teal:32896,thistle:14204888,tomato:16737095,turquoise:4251856,violet:15631086,wheat:16113331,white:16777215,whitesmoke:16119285,yellow:16776960,yellowgreen:10145074},kn={h:0,s:0,l:0},cr={h:0,s:0,l:0};function Ha(n,e,t){return t<0&&(t+=1),t>1&&(t-=1),t<1/6?n+(e-n)*6*t:t<1/2?e:t<2/3?n+(e-n)*6*(2/3-t):n}var We=class{constructor(e,t,i){return this.isColor=!0,this.r=1,this.g=1,this.b=1,this.set(e,t,i)}set(e,t,i){if(t===void 0&&i===void 0){let s=e;s&&s.isColor?this.copy(s):typeof s=="number"?this.setHex(s):typeof s=="string"&&this.setStyle(s)}else this.setRGB(e,t,i);return this}setScalar(e){return this.r=e,this.g=e,this.b=e,this}setHex(e,t=Bt){return e=Math.floor(e),this.r=(e>>16&255)/255,this.g=(e>>8&255)/255,this.b=(e&255)/255,Ke.colorSpaceToWorking(this,t),this}setRGB(e,t,i,s=Ke.workingColorSpace){return this.r=e,this.g=t,this.b=i,Ke.colorSpaceToWorking(this,s),this}setHSL(e,t,i,s=Ke.workingColorSpace){if(e=yd(e,1),t=je(t,0,1),i=je(i,0,1),t===0)this.r=this.g=this.b=i;else{let r=i<=.5?i*(1+t):i+t-i*t,o=2*i-r;this.r=Ha(o,r,e+1/3),this.g=Ha(o,r,e),this.b=Ha(o,r,e-1/3)}return Ke.colorSpaceToWorking(this,s),this}setStyle(e,t=Bt){function i(r){r!==void 0&&parseFloat(r)<1&&console.warn("THREE.Color: Alpha component of "+e+" will be ignored.")}let s;if(s=/^(\w+)\(([^\)]*)\)/.exec(e)){let r,o=s[1],a=s[2];switch(o){case"rgb":case"rgba":if(r=/^\s*(\d+)\s*,\s*(\d+)\s*,\s*(\d+)\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(a))return i(r[4]),this.setRGB(Math.min(255,parseInt(r[1],10))/255,Math.min(255,parseInt(r[2],10))/255,Math.min(255,parseInt(r[3],10))/255,t);if(r=/^\s*(\d+)\%\s*,\s*(\d+)\%\s*,\s*(\d+)\%\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(a))return i(r[4]),this.setRGB(Math.min(100,parseInt(r[1],10))/100,Math.min(100,parseInt(r[2],10))/100,Math.min(100,parseInt(r[3],10))/100,t);break;case"hsl":case"hsla":if(r=/^\s*(\d*\.?\d+)\s*,\s*(\d*\.?\d+)\%\s*,\s*(\d*\.?\d+)\%\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(a))return i(r[4]),this.setHSL(parseFloat(r[1])/360,parseFloat(r[2])/100,parseFloat(r[3])/100,t);break;default:console.warn("THREE.Color: Unknown color model "+e)}}else if(s=/^\#([A-Fa-f\d]+)$/.exec(e)){let r=s[1],o=r.length;if(o===3)return this.setRGB(parseInt(r.charAt(0),16)/15,parseInt(r.charAt(1),16)/15,parseInt(r.charAt(2),16)/15,t);if(o===6)return this.setHex(parseInt(r,16),t);console.warn("THREE.Color: Invalid hex color "+e)}else if(e&&e.length>0)return this.setColorName(e,t);return this}setColorName(e,t=Bt){let i=Au[e.toLowerCase()];return i!==void 0?this.setHex(i,t):console.warn("THREE.Color: Unknown color "+e),this}clone(){return new this.constructor(this.r,this.g,this.b)}copy(e){return this.r=e.r,this.g=e.g,this.b=e.b,this}copySRGBToLinear(e){return this.r=wn(e.r),this.g=wn(e.g),this.b=wn(e.b),this}copyLinearToSRGB(e){return this.r=Hi(e.r),this.g=Hi(e.g),this.b=Hi(e.b),this}convertSRGBToLinear(){return this.copySRGBToLinear(this),this}convertLinearToSRGB(){return this.copyLinearToSRGB(this),this}getHex(e=Bt){return Ke.workingToColorSpace(St.copy(this),e),Math.round(je(St.r*255,0,255))*65536+Math.round(je(St.g*255,0,255))*256+Math.round(je(St.b*255,0,255))}getHexString(e=Bt){return("000000"+this.getHex(e).toString(16)).slice(-6)}getHSL(e,t=Ke.workingColorSpace){Ke.workingToColorSpace(St.copy(this),t);let i=St.r,s=St.g,r=St.b,o=Math.max(i,s,r),a=Math.min(i,s,r),l,c,u=(a+o)/2;if(a===o)l=0,c=0;else{let h=o-a;switch(c=u<=.5?h/(o+a):h/(2-o-a),o){case i:l=(s-r)/h+(s<r?6:0);break;case s:l=(r-i)/h+2;break;case r:l=(i-s)/h+4;break}l/=6}return e.h=l,e.s=c,e.l=u,e}getRGB(e,t=Ke.workingColorSpace){return Ke.workingToColorSpace(St.copy(this),t),e.r=St.r,e.g=St.g,e.b=St.b,e}getStyle(e=Bt){Ke.workingToColorSpace(St.copy(this),e);let t=St.r,i=St.g,s=St.b;return e!==Bt?`color(${e} ${t.toFixed(3)} ${i.toFixed(3)} ${s.toFixed(3)})`:`rgb(${Math.round(t*255)},${Math.round(i*255)},${Math.round(s*255)})`}offsetHSL(e,t,i){return this.getHSL(kn),this.setHSL(kn.h+e,kn.s+t,kn.l+i)}add(e){return this.r+=e.r,this.g+=e.g,this.b+=e.b,this}addColors(e,t){return this.r=e.r+t.r,this.g=e.g+t.g,this.b=e.b+t.b,this}addScalar(e){return this.r+=e,this.g+=e,this.b+=e,this}sub(e){return this.r=Math.max(0,this.r-e.r),this.g=Math.max(0,this.g-e.g),this.b=Math.max(0,this.b-e.b),this}multiply(e){return this.r*=e.r,this.g*=e.g,this.b*=e.b,this}multiplyScalar(e){return this.r*=e,this.g*=e,this.b*=e,this}lerp(e,t){return this.r+=(e.r-this.r)*t,this.g+=(e.g-this.g)*t,this.b+=(e.b-this.b)*t,this}lerpColors(e,t,i){return this.r=e.r+(t.r-e.r)*i,this.g=e.g+(t.g-e.g)*i,this.b=e.b+(t.b-e.b)*i,this}lerpHSL(e,t){this.getHSL(kn),e.getHSL(cr);let i=wa(kn.h,cr.h,t),s=wa(kn.s,cr.s,t),r=wa(kn.l,cr.l,t);return this.setHSL(i,s,r),this}setFromVector3(e){return this.r=e.x,this.g=e.y,this.b=e.z,this}applyMatrix3(e){let t=this.r,i=this.g,s=this.b,r=e.elements;return this.r=r[0]*t+r[3]*i+r[6]*s,this.g=r[1]*t+r[4]*i+r[7]*s,this.b=r[2]*t+r[5]*i+r[8]*s,this}equals(e){return e.r===this.r&&e.g===this.g&&e.b===this.b}fromArray(e,t=0){return this.r=e[t],this.g=e[t+1],this.b=e[t+2],this}toArray(e=[],t=0){return e[t]=this.r,e[t+1]=this.g,e[t+2]=this.b,e}fromBufferAttribute(e,t){return this.r=e.getX(t),this.g=e.getY(t),this.b=e.getZ(t),this}toJSON(){return this.getHex()}*[Symbol.iterator](){yield this.r,yield this.g,yield this.b}},St=new We;We.NAMES=Au;var Rd=0,Xn=class extends Tn{constructor(){super(),this.isMaterial=!0,Object.defineProperty(this,"id",{value:Rd++}),this.uuid=Ws(),this.name="",this.type="Material",this.blending=ci,this.side=En,this.vertexColors=!1,this.opacity=1,this.transparent=!1,this.alphaHash=!1,this.blendSrc=Mr,this.blendDst=wr,this.blendEquation=Gn,this.blendSrcAlpha=null,this.blendDstAlpha=null,this.blendEquationAlpha=null,this.blendColor=new We(0,0,0),this.blendAlpha=0,this.depthFunc=ui,this.depthTest=!0,this.depthWrite=!0,this.stencilWriteMask=255,this.stencilFunc=Za,this.stencilRef=0,this.stencilFuncMask=255,this.stencilFail=li,this.stencilZFail=li,this.stencilZPass=li,this.stencilWrite=!1,this.clippingPlanes=null,this.clipIntersection=!1,this.clipShadows=!1,this.shadowSide=null,this.colorWrite=!0,this.precision=null,this.polygonOffset=!1,this.polygonOffsetFactor=0,this.polygonOffsetUnits=0,this.dithering=!1,this.alphaToCoverage=!1,this.premultipliedAlpha=!1,this.forceSinglePass=!1,this.allowOverride=!0,this.visible=!0,this.toneMapped=!0,this.userData={},this.version=0,this._alphaTest=0}get alphaTest(){return this._alphaTest}set alphaTest(e){this._alphaTest>0!=e>0&&this.version++,this._alphaTest=e}onBeforeRender(){}onBeforeCompile(){}customProgramCacheKey(){return this.onBeforeCompile.toString()}setValues(e){if(e!==void 0)for(let t in e){let i=e[t];if(i===void 0){console.warn(`THREE.Material: parameter '${t}' has value of undefined.`);continue}let s=this[t];if(s===void 0){console.warn(`THREE.Material: '${t}' is not a property of THREE.${this.type}.`);continue}s&&s.isColor?s.set(i):s&&s.isVector3&&i&&i.isVector3?s.copy(i):this[t]=i}}toJSON(e){let t=e===void 0||typeof e=="string";t&&(e={textures:{},images:{}});let i={metadata:{version:4.7,type:"Material",generator:"Material.toJSON"}};i.uuid=this.uuid,i.type=this.type,this.name!==""&&(i.name=this.name),this.color&&this.color.isColor&&(i.color=this.color.getHex()),this.roughness!==void 0&&(i.roughness=this.roughness),this.metalness!==void 0&&(i.metalness=this.metalness),this.sheen!==void 0&&(i.sheen=this.sheen),this.sheenColor&&this.sheenColor.isColor&&(i.sheenColor=this.sheenColor.getHex()),this.sheenRoughness!==void 0&&(i.sheenRoughness=this.sheenRoughness),this.emissive&&this.emissive.isColor&&(i.emissive=this.emissive.getHex()),this.emissiveIntensity!==void 0&&this.emissiveIntensity!==1&&(i.emissiveIntensity=this.emissiveIntensity),this.specular&&this.specular.isColor&&(i.specular=this.specular.getHex()),this.specularIntensity!==void 0&&(i.specularIntensity=this.specularIntensity),this.specularColor&&this.specularColor.isColor&&(i.specularColor=this.specularColor.getHex()),this.shininess!==void 0&&(i.shininess=this.shininess),this.clearcoat!==void 0&&(i.clearcoat=this.clearcoat),this.clearcoatRoughness!==void 0&&(i.clearcoatRoughness=this.clearcoatRoughness),this.clearcoatMap&&this.clearcoatMap.isTexture&&(i.clearcoatMap=this.clearcoatMap.toJSON(e).uuid),this.clearcoatRoughnessMap&&this.clearcoatRoughnessMap.isTexture&&(i.clearcoatRoughnessMap=this.clearcoatRoughnessMap.toJSON(e).uuid),this.clearcoatNormalMap&&this.clearcoatNormalMap.isTexture&&(i.clearcoatNormalMap=this.clearcoatNormalMap.toJSON(e).uuid,i.clearcoatNormalScale=this.clearcoatNormalScale.toArray()),this.sheenColorMap&&this.sheenColorMap.isTexture&&(i.sheenColorMap=this.sheenColorMap.toJSON(e).uuid),this.sheenRoughnessMap&&this.sheenRoughnessMap.isTexture&&(i.sheenRoughnessMap=this.sheenRoughnessMap.toJSON(e).uuid),this.dispersion!==void 0&&(i.dispersion=this.dispersion),this.iridescence!==void 0&&(i.iridescence=this.iridescence),this.iridescenceIOR!==void 0&&(i.iridescenceIOR=this.iridescenceIOR),this.iridescenceThicknessRange!==void 0&&(i.iridescenceThicknessRange=this.iridescenceThicknessRange),this.iridescenceMap&&this.iridescenceMap.isTexture&&(i.iridescenceMap=this.iridescenceMap.toJSON(e).uuid),this.iridescenceThicknessMap&&this.iridescenceThicknessMap.isTexture&&(i.iridescenceThicknessMap=this.iridescenceThicknessMap.toJSON(e).uuid),this.anisotropy!==void 0&&(i.anisotropy=this.anisotropy),this.anisotropyRotation!==void 0&&(i.anisotropyRotation=this.anisotropyRotation),this.anisotropyMap&&this.anisotropyMap.isTexture&&(i.anisotropyMap=this.anisotropyMap.toJSON(e).uuid),this.map&&this.map.isTexture&&(i.map=this.map.toJSON(e).uuid),this.matcap&&this.matcap.isTexture&&(i.matcap=this.matcap.toJSON(e).uuid),this.alphaMap&&this.alphaMap.isTexture&&(i.alphaMap=this.alphaMap.toJSON(e).uuid),this.lightMap&&this.lightMap.isTexture&&(i.lightMap=this.lightMap.toJSON(e).uuid,i.lightMapIntensity=this.lightMapIntensity),this.aoMap&&this.aoMap.isTexture&&(i.aoMap=this.aoMap.toJSON(e).uuid,i.aoMapIntensity=this.aoMapIntensity),this.bumpMap&&this.bumpMap.isTexture&&(i.bumpMap=this.bumpMap.toJSON(e).uuid,i.bumpScale=this.bumpScale),this.normalMap&&this.normalMap.isTexture&&(i.normalMap=this.normalMap.toJSON(e).uuid,i.normalMapType=this.normalMapType,i.normalScale=this.normalScale.toArray()),this.displacementMap&&this.displacementMap.isTexture&&(i.displacementMap=this.displacementMap.toJSON(e).uuid,i.displacementScale=this.displacementScale,i.displacementBias=this.displacementBias),this.roughnessMap&&this.roughnessMap.isTexture&&(i.roughnessMap=this.roughnessMap.toJSON(e).uuid),this.metalnessMap&&this.metalnessMap.isTexture&&(i.metalnessMap=this.metalnessMap.toJSON(e).uuid),this.emissiveMap&&this.emissiveMap.isTexture&&(i.emissiveMap=this.emissiveMap.toJSON(e).uuid),this.specularMap&&this.specularMap.isTexture&&(i.specularMap=this.specularMap.toJSON(e).uuid),this.specularIntensityMap&&this.specularIntensityMap.isTexture&&(i.specularIntensityMap=this.specularIntensityMap.toJSON(e).uuid),this.specularColorMap&&this.specularColorMap.isTexture&&(i.specularColorMap=this.specularColorMap.toJSON(e).uuid),this.envMap&&this.envMap.isTexture&&(i.envMap=this.envMap.toJSON(e).uuid,this.combine!==void 0&&(i.combine=this.combine)),this.envMapRotation!==void 0&&(i.envMapRotation=this.envMapRotation.toArray()),this.envMapIntensity!==void 0&&(i.envMapIntensity=this.envMapIntensity),this.reflectivity!==void 0&&(i.reflectivity=this.reflectivity),this.refractionRatio!==void 0&&(i.refractionRatio=this.refractionRatio),this.gradientMap&&this.gradientMap.isTexture&&(i.gradientMap=this.gradientMap.toJSON(e).uuid),this.transmission!==void 0&&(i.transmission=this.transmission),this.transmissionMap&&this.transmissionMap.isTexture&&(i.transmissionMap=this.transmissionMap.toJSON(e).uuid),this.thickness!==void 0&&(i.thickness=this.thickness),this.thicknessMap&&this.thicknessMap.isTexture&&(i.thicknessMap=this.thicknessMap.toJSON(e).uuid),this.attenuationDistance!==void 0&&this.attenuationDistance!==1/0&&(i.attenuationDistance=this.attenuationDistance),this.attenuationColor!==void 0&&(i.attenuationColor=this.attenuationColor.getHex()),this.size!==void 0&&(i.size=this.size),this.shadowSide!==null&&(i.shadowSide=this.shadowSide),this.sizeAttenuation!==void 0&&(i.sizeAttenuation=this.sizeAttenuation),this.blending!==ci&&(i.blending=this.blending),this.side!==En&&(i.side=this.side),this.vertexColors===!0&&(i.vertexColors=!0),this.opacity<1&&(i.opacity=this.opacity),this.transparent===!0&&(i.transparent=!0),this.blendSrc!==Mr&&(i.blendSrc=this.blendSrc),this.blendDst!==wr&&(i.blendDst=this.blendDst),this.blendEquation!==Gn&&(i.blendEquation=this.blendEquation),this.blendSrcAlpha!==null&&(i.blendSrcAlpha=this.blendSrcAlpha),this.blendDstAlpha!==null&&(i.blendDstAlpha=this.blendDstAlpha),this.blendEquationAlpha!==null&&(i.blendEquationAlpha=this.blendEquationAlpha),this.blendColor&&this.blendColor.isColor&&(i.blendColor=this.blendColor.getHex()),this.blendAlpha!==0&&(i.blendAlpha=this.blendAlpha),this.depthFunc!==ui&&(i.depthFunc=this.depthFunc),this.depthTest===!1&&(i.depthTest=this.depthTest),this.depthWrite===!1&&(i.depthWrite=this.depthWrite),this.colorWrite===!1&&(i.colorWrite=this.colorWrite),this.stencilWriteMask!==255&&(i.stencilWriteMask=this.stencilWriteMask),this.stencilFunc!==Za&&(i.stencilFunc=this.stencilFunc),this.stencilRef!==0&&(i.stencilRef=this.stencilRef),this.stencilFuncMask!==255&&(i.stencilFuncMask=this.stencilFuncMask),this.stencilFail!==li&&(i.stencilFail=this.stencilFail),this.stencilZFail!==li&&(i.stencilZFail=this.stencilZFail),this.stencilZPass!==li&&(i.stencilZPass=this.stencilZPass),this.stencilWrite===!0&&(i.stencilWrite=this.stencilWrite),this.rotation!==void 0&&this.rotation!==0&&(i.rotation=this.rotation),this.polygonOffset===!0&&(i.polygonOffset=!0),this.polygonOffsetFactor!==0&&(i.polygonOffsetFactor=this.polygonOffsetFactor),this.polygonOffsetUnits!==0&&(i.polygonOffsetUnits=this.polygonOffsetUnits),this.linewidth!==void 0&&this.linewidth!==1&&(i.linewidth=this.linewidth),this.dashSize!==void 0&&(i.dashSize=this.dashSize),this.gapSize!==void 0&&(i.gapSize=this.gapSize),this.scale!==void 0&&(i.scale=this.scale),this.dithering===!0&&(i.dithering=!0),this.alphaTest>0&&(i.alphaTest=this.alphaTest),this.alphaHash===!0&&(i.alphaHash=!0),this.alphaToCoverage===!0&&(i.alphaToCoverage=!0),this.premultipliedAlpha===!0&&(i.premultipliedAlpha=!0),this.forceSinglePass===!0&&(i.forceSinglePass=!0),this.wireframe===!0&&(i.wireframe=!0),this.wireframeLinewidth>1&&(i.wireframeLinewidth=this.wireframeLinewidth),this.wireframeLinecap!=="round"&&(i.wireframeLinecap=this.wireframeLinecap),this.wireframeLinejoin!=="round"&&(i.wireframeLinejoin=this.wireframeLinejoin),this.flatShading===!0&&(i.flatShading=!0),this.visible===!1&&(i.visible=!1),this.toneMapped===!1&&(i.toneMapped=!1),this.fog===!1&&(i.fog=!1),Object.keys(this.userData).length>0&&(i.userData=this.userData);function s(r){let o=[];for(let a in r){let l=r[a];delete l.metadata,o.push(l)}return o}if(t){let r=s(e.textures),o=s(e.images);r.length>0&&(i.textures=r),o.length>0&&(i.images=o)}return i}clone(){return new this.constructor().copy(this)}copy(e){this.name=e.name,this.blending=e.blending,this.side=e.side,this.vertexColors=e.vertexColors,this.opacity=e.opacity,this.transparent=e.transparent,this.blendSrc=e.blendSrc,this.blendDst=e.blendDst,this.blendEquation=e.blendEquation,this.blendSrcAlpha=e.blendSrcAlpha,this.blendDstAlpha=e.blendDstAlpha,this.blendEquationAlpha=e.blendEquationAlpha,this.blendColor.copy(e.blendColor),this.blendAlpha=e.blendAlpha,this.depthFunc=e.depthFunc,this.depthTest=e.depthTest,this.depthWrite=e.depthWrite,this.stencilWriteMask=e.stencilWriteMask,this.stencilFunc=e.stencilFunc,this.stencilRef=e.stencilRef,this.stencilFuncMask=e.stencilFuncMask,this.stencilFail=e.stencilFail,this.stencilZFail=e.stencilZFail,this.stencilZPass=e.stencilZPass,this.stencilWrite=e.stencilWrite;let t=e.clippingPlanes,i=null;if(t!==null){let s=t.length;i=new Array(s);for(let r=0;r!==s;++r)i[r]=t[r].clone()}return this.clippingPlanes=i,this.clipIntersection=e.clipIntersection,this.clipShadows=e.clipShadows,this.shadowSide=e.shadowSide,this.colorWrite=e.colorWrite,this.precision=e.precision,this.polygonOffset=e.polygonOffset,this.polygonOffsetFactor=e.polygonOffsetFactor,this.polygonOffsetUnits=e.polygonOffsetUnits,this.dithering=e.dithering,this.alphaTest=e.alphaTest,this.alphaHash=e.alphaHash,this.alphaToCoverage=e.alphaToCoverage,this.premultipliedAlpha=e.premultipliedAlpha,this.forceSinglePass=e.forceSinglePass,this.visible=e.visible,this.toneMapped=e.toneMapped,this.userData=JSON.parse(JSON.stringify(e.userData)),this}dispose(){this.dispatchEvent({type:"dispose"})}set needsUpdate(e){e===!0&&this.version++}},Es=class extends Xn{constructor(e){super(),this.isMeshBasicMaterial=!0,this.type="MeshBasicMaterial",this.color=new We(16777215),this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.specularMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new cn,this.combine=il,this.reflectivity=1,this.refractionRatio=.98,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.map=e.map,this.lightMap=e.lightMap,this.lightMapIntensity=e.lightMapIntensity,this.aoMap=e.aoMap,this.aoMapIntensity=e.aoMapIntensity,this.specularMap=e.specularMap,this.alphaMap=e.alphaMap,this.envMap=e.envMap,this.envMapRotation.copy(e.envMapRotation),this.combine=e.combine,this.reflectivity=e.reflectivity,this.refractionRatio=e.refractionRatio,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.wireframeLinecap=e.wireframeLinecap,this.wireframeLinejoin=e.wireframeLinejoin,this.fog=e.fog,this}};var pt=new k,ur=new Qe,Id=0,kt=class{constructor(e,t,i=!1){if(Array.isArray(e))throw new TypeError("THREE.BufferAttribute: array should be a Typed Array.");this.isBufferAttribute=!0,Object.defineProperty(this,"id",{value:Id++}),this.name="",this.array=e,this.itemSize=t,this.count=e!==void 0?e.length/t:0,this.normalized=i,this.usage=Ja,this.updateRanges=[],this.gpuType=fn,this.version=0}onUploadCallback(){}set needsUpdate(e){e===!0&&this.version++}setUsage(e){return this.usage=e,this}addUpdateRange(e,t){this.updateRanges.push({start:e,count:t})}clearUpdateRanges(){this.updateRanges.length=0}copy(e){return this.name=e.name,this.array=new e.array.constructor(e.array),this.itemSize=e.itemSize,this.count=e.count,this.normalized=e.normalized,this.usage=e.usage,this.gpuType=e.gpuType,this}copyAt(e,t,i){e*=this.itemSize,i*=t.itemSize;for(let s=0,r=this.itemSize;s<r;s++)this.array[e+s]=t.array[i+s];return this}copyArray(e){return this.array.set(e),this}applyMatrix3(e){if(this.itemSize===2)for(let t=0,i=this.count;t<i;t++)ur.fromBufferAttribute(this,t),ur.applyMatrix3(e),this.setXY(t,ur.x,ur.y);else if(this.itemSize===3)for(let t=0,i=this.count;t<i;t++)pt.fromBufferAttribute(this,t),pt.applyMatrix3(e),this.setXYZ(t,pt.x,pt.y,pt.z);return this}applyMatrix4(e){for(let t=0,i=this.count;t<i;t++)pt.fromBufferAttribute(this,t),pt.applyMatrix4(e),this.setXYZ(t,pt.x,pt.y,pt.z);return this}applyNormalMatrix(e){for(let t=0,i=this.count;t<i;t++)pt.fromBufferAttribute(this,t),pt.applyNormalMatrix(e),this.setXYZ(t,pt.x,pt.y,pt.z);return this}transformDirection(e){for(let t=0,i=this.count;t<i;t++)pt.fromBufferAttribute(this,t),pt.transformDirection(e),this.setXYZ(t,pt.x,pt.y,pt.z);return this}set(e,t=0){return this.array.set(e,t),this}getComponent(e,t){let i=this.array[e*this.itemSize+t];return this.normalized&&(i=ds(i,this.array)),i}setComponent(e,t,i){return this.normalized&&(i=Pt(i,this.array)),this.array[e*this.itemSize+t]=i,this}getX(e){let t=this.array[e*this.itemSize];return this.normalized&&(t=ds(t,this.array)),t}setX(e,t){return this.normalized&&(t=Pt(t,this.array)),this.array[e*this.itemSize]=t,this}getY(e){let t=this.array[e*this.itemSize+1];return this.normalized&&(t=ds(t,this.array)),t}setY(e,t){return this.normalized&&(t=Pt(t,this.array)),this.array[e*this.itemSize+1]=t,this}getZ(e){let t=this.array[e*this.itemSize+2];return this.normalized&&(t=ds(t,this.array)),t}setZ(e,t){return this.normalized&&(t=Pt(t,this.array)),this.array[e*this.itemSize+2]=t,this}getW(e){let t=this.array[e*this.itemSize+3];return this.normalized&&(t=ds(t,this.array)),t}setW(e,t){return this.normalized&&(t=Pt(t,this.array)),this.array[e*this.itemSize+3]=t,this}setXY(e,t,i){return e*=this.itemSize,this.normalized&&(t=Pt(t,this.array),i=Pt(i,this.array)),this.array[e+0]=t,this.array[e+1]=i,this}setXYZ(e,t,i,s){return e*=this.itemSize,this.normalized&&(t=Pt(t,this.array),i=Pt(i,this.array),s=Pt(s,this.array)),this.array[e+0]=t,this.array[e+1]=i,this.array[e+2]=s,this}setXYZW(e,t,i,s,r){return e*=this.itemSize,this.normalized&&(t=Pt(t,this.array),i=Pt(i,this.array),s=Pt(s,this.array),r=Pt(r,this.array)),this.array[e+0]=t,this.array[e+1]=i,this.array[e+2]=s,this.array[e+3]=r,this}onUpload(e){return this.onUploadCallback=e,this}clone(){return new this.constructor(this.array,this.itemSize).copy(this)}toJSON(){let e={itemSize:this.itemSize,type:this.array.constructor.name,array:Array.from(this.array),normalized:this.normalized};return this.name!==""&&(e.name=this.name),this.usage!==Ja&&(e.usage=this.usage),e}};var Ts=class extends kt{constructor(e,t,i){super(new Uint16Array(e),t,i)}};var As=class extends kt{constructor(e,t,i){super(new Uint32Array(e),t,i)}};var Ct=class extends kt{constructor(e,t,i){super(new Float32Array(e),t,i)}},Pd=0,Xt=new mt,Ga=new Vt,ki=new k,Ot=new Wn,gs=new Wn,yt=new k,sn=class n extends Tn{constructor(){super(),this.isBufferGeometry=!0,Object.defineProperty(this,"id",{value:Pd++}),this.uuid=Ws(),this.name="",this.type="BufferGeometry",this.index=null,this.indirect=null,this.attributes={},this.morphAttributes={},this.morphTargetsRelative=!1,this.groups=[],this.boundingBox=null,this.boundingSphere=null,this.drawRange={start:0,count:1/0},this.userData={}}getIndex(){return this.index}setIndex(e){return Array.isArray(e)?this.index=new(ml(e)?As:Ts)(e,1):this.index=e,this}setIndirect(e){return this.indirect=e,this}getIndirect(){return this.indirect}getAttribute(e){return this.attributes[e]}setAttribute(e,t){return this.attributes[e]=t,this}deleteAttribute(e){return delete this.attributes[e],this}hasAttribute(e){return this.attributes[e]!==void 0}addGroup(e,t,i=0){this.groups.push({start:e,count:t,materialIndex:i})}clearGroups(){this.groups=[]}setDrawRange(e,t){this.drawRange.start=e,this.drawRange.count=t}applyMatrix4(e){let t=this.attributes.position;t!==void 0&&(t.applyMatrix4(e),t.needsUpdate=!0);let i=this.attributes.normal;if(i!==void 0){let r=new Ve().getNormalMatrix(e);i.applyNormalMatrix(r),i.needsUpdate=!0}let s=this.attributes.tangent;return s!==void 0&&(s.transformDirection(e),s.needsUpdate=!0),this.boundingBox!==null&&this.computeBoundingBox(),this.boundingSphere!==null&&this.computeBoundingSphere(),this}applyQuaternion(e){return Xt.makeRotationFromQuaternion(e),this.applyMatrix4(Xt),this}rotateX(e){return Xt.makeRotationX(e),this.applyMatrix4(Xt),this}rotateY(e){return Xt.makeRotationY(e),this.applyMatrix4(Xt),this}rotateZ(e){return Xt.makeRotationZ(e),this.applyMatrix4(Xt),this}translate(e,t,i){return Xt.makeTranslation(e,t,i),this.applyMatrix4(Xt),this}scale(e,t,i){return Xt.makeScale(e,t,i),this.applyMatrix4(Xt),this}lookAt(e){return Ga.lookAt(e),Ga.updateMatrix(),this.applyMatrix4(Ga.matrix),this}center(){return this.computeBoundingBox(),this.boundingBox.getCenter(ki).negate(),this.translate(ki.x,ki.y,ki.z),this}setFromPoints(e){let t=this.getAttribute("position");if(t===void 0){let i=[];for(let s=0,r=e.length;s<r;s++){let o=e[s];i.push(o.x,o.y,o.z||0)}this.setAttribute("position",new Ct(i,3))}else{let i=Math.min(e.length,t.count);for(let s=0;s<i;s++){let r=e[s];t.setXYZ(s,r.x,r.y,r.z||0)}e.length>t.count&&console.warn("THREE.BufferGeometry: Buffer size too small for points data. Use .dispose() and create a new geometry."),t.needsUpdate=!0}return this}computeBoundingBox(){this.boundingBox===null&&(this.boundingBox=new Wn);let e=this.attributes.position,t=this.morphAttributes.position;if(e&&e.isGLBufferAttribute){console.error("THREE.BufferGeometry.computeBoundingBox(): GLBufferAttribute requires a manual bounding box.",this),this.boundingBox.set(new k(-1/0,-1/0,-1/0),new k(1/0,1/0,1/0));return}if(e!==void 0){if(this.boundingBox.setFromBufferAttribute(e),t)for(let i=0,s=t.length;i<s;i++){let r=t[i];Ot.setFromBufferAttribute(r),this.morphTargetsRelative?(yt.addVectors(this.boundingBox.min,Ot.min),this.boundingBox.expandByPoint(yt),yt.addVectors(this.boundingBox.max,Ot.max),this.boundingBox.expandByPoint(yt)):(this.boundingBox.expandByPoint(Ot.min),this.boundingBox.expandByPoint(Ot.max))}}else this.boundingBox.makeEmpty();(isNaN(this.boundingBox.min.x)||isNaN(this.boundingBox.min.y)||isNaN(this.boundingBox.min.z))&&console.error('THREE.BufferGeometry.computeBoundingBox(): Computed min/max have NaN values. The "position" attribute is likely to have NaN values.',this)}computeBoundingSphere(){this.boundingSphere===null&&(this.boundingSphere=new di);let e=this.attributes.position,t=this.morphAttributes.position;if(e&&e.isGLBufferAttribute){console.error("THREE.BufferGeometry.computeBoundingSphere(): GLBufferAttribute requires a manual bounding sphere.",this),this.boundingSphere.set(new k,1/0);return}if(e){let i=this.boundingSphere.center;if(Ot.setFromBufferAttribute(e),t)for(let r=0,o=t.length;r<o;r++){let a=t[r];gs.setFromBufferAttribute(a),this.morphTargetsRelative?(yt.addVectors(Ot.min,gs.min),Ot.expandByPoint(yt),yt.addVectors(Ot.max,gs.max),Ot.expandByPoint(yt)):(Ot.expandByPoint(gs.min),Ot.expandByPoint(gs.max))}Ot.getCenter(i);let s=0;for(let r=0,o=e.count;r<o;r++)yt.fromBufferAttribute(e,r),s=Math.max(s,i.distanceToSquared(yt));if(t)for(let r=0,o=t.length;r<o;r++){let a=t[r],l=this.morphTargetsRelative;for(let c=0,u=a.count;c<u;c++)yt.fromBufferAttribute(a,c),l&&(ki.fromBufferAttribute(e,c),yt.add(ki)),s=Math.max(s,i.distanceToSquared(yt))}this.boundingSphere.radius=Math.sqrt(s),isNaN(this.boundingSphere.radius)&&console.error('THREE.BufferGeometry.computeBoundingSphere(): Computed radius is NaN. The "position" attribute is likely to have NaN values.',this)}}computeTangents(){let e=this.index,t=this.attributes;if(e===null||t.position===void 0||t.normal===void 0||t.uv===void 0){console.error("THREE.BufferGeometry: .computeTangents() failed. Missing required attributes (index, position, normal or uv)");return}let i=t.position,s=t.normal,r=t.uv;this.hasAttribute("tangent")===!1&&this.setAttribute("tangent",new kt(new Float32Array(4*i.count),4));let o=this.getAttribute("tangent"),a=[],l=[];for(let L=0;L<i.count;L++)a[L]=new k,l[L]=new k;let c=new k,u=new k,h=new k,f=new Qe,p=new Qe,g=new Qe,v=new k,m=new k;function d(L,b,M){c.fromBufferAttribute(i,L),u.fromBufferAttribute(i,b),h.fromBufferAttribute(i,M),f.fromBufferAttribute(r,L),p.fromBufferAttribute(r,b),g.fromBufferAttribute(r,M),u.sub(c),h.sub(c),p.sub(f),g.sub(f);let I=1/(p.x*g.y-g.x*p.y);isFinite(I)&&(v.copy(u).multiplyScalar(g.y).addScaledVector(h,-p.y).multiplyScalar(I),m.copy(h).multiplyScalar(p.x).addScaledVector(u,-g.x).multiplyScalar(I),a[L].add(v),a[b].add(v),a[M].add(v),l[L].add(m),l[b].add(m),l[M].add(m))}let y=this.groups;y.length===0&&(y=[{start:0,count:e.count}]);for(let L=0,b=y.length;L<b;++L){let M=y[L],I=M.start,U=M.count;for(let B=I,W=I+U;B<W;B+=3)d(e.getX(B+0),e.getX(B+1),e.getX(B+2))}let w=new k,x=new k,E=new k,T=new k;function R(L){E.fromBufferAttribute(s,L),T.copy(E);let b=a[L];w.copy(b),w.sub(E.multiplyScalar(E.dot(b))).normalize(),x.crossVectors(T,b);let I=x.dot(l[L])<0?-1:1;o.setXYZW(L,w.x,w.y,w.z,I)}for(let L=0,b=y.length;L<b;++L){let M=y[L],I=M.start,U=M.count;for(let B=I,W=I+U;B<W;B+=3)R(e.getX(B+0)),R(e.getX(B+1)),R(e.getX(B+2))}}computeVertexNormals(){let e=this.index,t=this.getAttribute("position");if(t!==void 0){let i=this.getAttribute("normal");if(i===void 0)i=new kt(new Float32Array(t.count*3),3),this.setAttribute("normal",i);else for(let f=0,p=i.count;f<p;f++)i.setXYZ(f,0,0,0);let s=new k,r=new k,o=new k,a=new k,l=new k,c=new k,u=new k,h=new k;if(e)for(let f=0,p=e.count;f<p;f+=3){let g=e.getX(f+0),v=e.getX(f+1),m=e.getX(f+2);s.fromBufferAttribute(t,g),r.fromBufferAttribute(t,v),o.fromBufferAttribute(t,m),u.subVectors(o,r),h.subVectors(s,r),u.cross(h),a.fromBufferAttribute(i,g),l.fromBufferAttribute(i,v),c.fromBufferAttribute(i,m),a.add(u),l.add(u),c.add(u),i.setXYZ(g,a.x,a.y,a.z),i.setXYZ(v,l.x,l.y,l.z),i.setXYZ(m,c.x,c.y,c.z)}else for(let f=0,p=t.count;f<p;f+=3)s.fromBufferAttribute(t,f+0),r.fromBufferAttribute(t,f+1),o.fromBufferAttribute(t,f+2),u.subVectors(o,r),h.subVectors(s,r),u.cross(h),i.setXYZ(f+0,u.x,u.y,u.z),i.setXYZ(f+1,u.x,u.y,u.z),i.setXYZ(f+2,u.x,u.y,u.z);this.normalizeNormals(),i.needsUpdate=!0}}normalizeNormals(){let e=this.attributes.normal;for(let t=0,i=e.count;t<i;t++)yt.fromBufferAttribute(e,t),yt.normalize(),e.setXYZ(t,yt.x,yt.y,yt.z)}toNonIndexed(){function e(a,l){let c=a.array,u=a.itemSize,h=a.normalized,f=new c.constructor(l.length*u),p=0,g=0;for(let v=0,m=l.length;v<m;v++){a.isInterleavedBufferAttribute?p=l[v]*a.data.stride+a.offset:p=l[v]*u;for(let d=0;d<u;d++)f[g++]=c[p++]}return new kt(f,u,h)}if(this.index===null)return console.warn("THREE.BufferGeometry.toNonIndexed(): BufferGeometry is already non-indexed."),this;let t=new n,i=this.index.array,s=this.attributes;for(let a in s){let l=s[a],c=e(l,i);t.setAttribute(a,c)}let r=this.morphAttributes;for(let a in r){let l=[],c=r[a];for(let u=0,h=c.length;u<h;u++){let f=c[u],p=e(f,i);l.push(p)}t.morphAttributes[a]=l}t.morphTargetsRelative=this.morphTargetsRelative;let o=this.groups;for(let a=0,l=o.length;a<l;a++){let c=o[a];t.addGroup(c.start,c.count,c.materialIndex)}return t}toJSON(){let e={metadata:{version:4.7,type:"BufferGeometry",generator:"BufferGeometry.toJSON"}};if(e.uuid=this.uuid,e.type=this.type,this.name!==""&&(e.name=this.name),Object.keys(this.userData).length>0&&(e.userData=this.userData),this.parameters!==void 0){let l=this.parameters;for(let c in l)l[c]!==void 0&&(e[c]=l[c]);return e}e.data={attributes:{}};let t=this.index;t!==null&&(e.data.index={type:t.array.constructor.name,array:Array.prototype.slice.call(t.array)});let i=this.attributes;for(let l in i){let c=i[l];e.data.attributes[l]=c.toJSON(e.data)}let s={},r=!1;for(let l in this.morphAttributes){let c=this.morphAttributes[l],u=[];for(let h=0,f=c.length;h<f;h++){let p=c[h];u.push(p.toJSON(e.data))}u.length>0&&(s[l]=u,r=!0)}r&&(e.data.morphAttributes=s,e.data.morphTargetsRelative=this.morphTargetsRelative);let o=this.groups;o.length>0&&(e.data.groups=JSON.parse(JSON.stringify(o)));let a=this.boundingSphere;return a!==null&&(e.data.boundingSphere=a.toJSON()),e}clone(){return new this.constructor().copy(this)}copy(e){this.index=null,this.attributes={},this.morphAttributes={},this.groups=[],this.boundingBox=null,this.boundingSphere=null;let t={};this.name=e.name;let i=e.index;i!==null&&this.setIndex(i.clone());let s=e.attributes;for(let c in s){let u=s[c];this.setAttribute(c,u.clone(t))}let r=e.morphAttributes;for(let c in r){let u=[],h=r[c];for(let f=0,p=h.length;f<p;f++)u.push(h[f].clone(t));this.morphAttributes[c]=u}this.morphTargetsRelative=e.morphTargetsRelative;let o=e.groups;for(let c=0,u=o.length;c<u;c++){let h=o[c];this.addGroup(h.start,h.count,h.materialIndex)}let a=e.boundingBox;a!==null&&(this.boundingBox=a.clone());let l=e.boundingSphere;return l!==null&&(this.boundingSphere=l.clone()),this.drawRange.start=e.drawRange.start,this.drawRange.count=e.drawRange.count,this.userData=e.userData,this}dispose(){this.dispatchEvent({type:"dispose"})}},Cc=new mt,oi=new Ms,hr=new di,Rc=new k,dr=new k,fr=new k,pr=new k,Wa=new k,mr=new k,Ic=new k,gr=new k,jt=class extends Vt{constructor(e=new sn,t=new Es){super(),this.isMesh=!0,this.type="Mesh",this.geometry=e,this.material=t,this.morphTargetDictionary=void 0,this.morphTargetInfluences=void 0,this.count=1,this.updateMorphTargets()}copy(e,t){return super.copy(e,t),e.morphTargetInfluences!==void 0&&(this.morphTargetInfluences=e.morphTargetInfluences.slice()),e.morphTargetDictionary!==void 0&&(this.morphTargetDictionary=Object.assign({},e.morphTargetDictionary)),this.material=Array.isArray(e.material)?e.material.slice():e.material,this.geometry=e.geometry,this}updateMorphTargets(){let t=this.geometry.morphAttributes,i=Object.keys(t);if(i.length>0){let s=t[i[0]];if(s!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let r=0,o=s.length;r<o;r++){let a=s[r].name||String(r);this.morphTargetInfluences.push(0),this.morphTargetDictionary[a]=r}}}}getVertexPosition(e,t){let i=this.geometry,s=i.attributes.position,r=i.morphAttributes.position,o=i.morphTargetsRelative;t.fromBufferAttribute(s,e);let a=this.morphTargetInfluences;if(r&&a){mr.set(0,0,0);for(let l=0,c=r.length;l<c;l++){let u=a[l],h=r[l];u!==0&&(Wa.fromBufferAttribute(h,e),o?mr.addScaledVector(Wa,u):mr.addScaledVector(Wa.sub(t),u))}t.add(mr)}return t}raycast(e,t){let i=this.geometry,s=this.material,r=this.matrixWorld;s!==void 0&&(i.boundingSphere===null&&i.computeBoundingSphere(),hr.copy(i.boundingSphere),hr.applyMatrix4(r),oi.copy(e.ray).recast(e.near),!(hr.containsPoint(oi.origin)===!1&&(oi.intersectSphere(hr,Rc)===null||oi.origin.distanceToSquared(Rc)>(e.far-e.near)**2))&&(Cc.copy(r).invert(),oi.copy(e.ray).applyMatrix4(Cc),!(i.boundingBox!==null&&oi.intersectsBox(i.boundingBox)===!1)&&this._computeIntersections(e,t,oi)))}_computeIntersections(e,t,i){let s,r=this.geometry,o=this.material,a=r.index,l=r.attributes.position,c=r.attributes.uv,u=r.attributes.uv1,h=r.attributes.normal,f=r.groups,p=r.drawRange;if(a!==null)if(Array.isArray(o))for(let g=0,v=f.length;g<v;g++){let m=f[g],d=o[m.materialIndex],y=Math.max(m.start,p.start),w=Math.min(a.count,Math.min(m.start+m.count,p.start+p.count));for(let x=y,E=w;x<E;x+=3){let T=a.getX(x),R=a.getX(x+1),L=a.getX(x+2);s=vr(this,d,e,i,c,u,h,T,R,L),s&&(s.faceIndex=Math.floor(x/3),s.face.materialIndex=m.materialIndex,t.push(s))}}else{let g=Math.max(0,p.start),v=Math.min(a.count,p.start+p.count);for(let m=g,d=v;m<d;m+=3){let y=a.getX(m),w=a.getX(m+1),x=a.getX(m+2);s=vr(this,o,e,i,c,u,h,y,w,x),s&&(s.faceIndex=Math.floor(m/3),t.push(s))}}else if(l!==void 0)if(Array.isArray(o))for(let g=0,v=f.length;g<v;g++){let m=f[g],d=o[m.materialIndex],y=Math.max(m.start,p.start),w=Math.min(l.count,Math.min(m.start+m.count,p.start+p.count));for(let x=y,E=w;x<E;x+=3){let T=x,R=x+1,L=x+2;s=vr(this,d,e,i,c,u,h,T,R,L),s&&(s.faceIndex=Math.floor(x/3),s.face.materialIndex=m.materialIndex,t.push(s))}}else{let g=Math.max(0,p.start),v=Math.min(l.count,p.start+p.count);for(let m=g,d=v;m<d;m+=3){let y=m,w=m+1,x=m+2;s=vr(this,o,e,i,c,u,h,y,w,x),s&&(s.faceIndex=Math.floor(m/3),t.push(s))}}}};function Ld(n,e,t,i,s,r,o,a){let l;if(e.side===Rt?l=i.intersectTriangle(o,r,s,!0,a):l=i.intersectTriangle(s,r,o,e.side===En,a),l===null)return null;gr.copy(a),gr.applyMatrix4(n.matrixWorld);let c=t.ray.origin.distanceTo(gr);return c<t.near||c>t.far?null:{distance:c,point:gr.clone(),object:n}}function vr(n,e,t,i,s,r,o,a,l,c){n.getVertexPosition(a,dr),n.getVertexPosition(l,fr),n.getVertexPosition(c,pr);let u=Ld(n,e,t,i,dr,fr,pr,Ic);if(u){let h=new k;Vn.getBarycoord(Ic,dr,fr,pr,h),s&&(u.uv=Vn.getInterpolatedAttribute(s,a,l,c,h,new Qe)),r&&(u.uv1=Vn.getInterpolatedAttribute(r,a,l,c,h,new Qe)),o&&(u.normal=Vn.getInterpolatedAttribute(o,a,l,c,h,new k),u.normal.dot(i.direction)>0&&u.normal.multiplyScalar(-1));let f={a,b:l,c,normal:new k,materialIndex:0};Vn.getNormal(dr,fr,pr,f.normal),u.face=f,u.barycoord=h}return u}var qi=class n extends sn{constructor(e=1,t=1,i=1,s=1,r=1,o=1){super(),this.type="BoxGeometry",this.parameters={width:e,height:t,depth:i,widthSegments:s,heightSegments:r,depthSegments:o};let a=this;s=Math.floor(s),r=Math.floor(r),o=Math.floor(o);let l=[],c=[],u=[],h=[],f=0,p=0;g("z","y","x",-1,-1,i,t,e,o,r,0),g("z","y","x",1,-1,i,t,-e,o,r,1),g("x","z","y",1,1,e,i,t,s,o,2),g("x","z","y",1,-1,e,i,-t,s,o,3),g("x","y","z",1,-1,e,t,i,s,r,4),g("x","y","z",-1,-1,e,t,-i,s,r,5),this.setIndex(l),this.setAttribute("position",new Ct(c,3)),this.setAttribute("normal",new Ct(u,3)),this.setAttribute("uv",new Ct(h,2));function g(v,m,d,y,w,x,E,T,R,L,b){let M=x/R,I=E/L,U=x/2,B=E/2,W=T/2,V=R+1,q=L+1,Q=0,H=0,re=new k;for(let he=0;he<q;he++){let j=he*I-B;for(let ne=0;ne<V;ne++){let pe=ne*M-U;re[v]=pe*y,re[m]=j*w,re[d]=W,c.push(re.x,re.y,re.z),re[v]=0,re[m]=0,re[d]=T>0?1:-1,u.push(re.x,re.y,re.z),h.push(ne/R),h.push(1-he/L),Q+=1}}for(let he=0;he<L;he++)for(let j=0;j<R;j++){let ne=f+j+V*he,pe=f+j+V*(he+1),ce=f+(j+1)+V*(he+1),ie=f+(j+1)+V*he;l.push(ne,pe,ie),l.push(pe,ce,ie),H+=6}a.addGroup(p,H,b),p+=H,f+=Q}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new n(e.width,e.height,e.depth,e.widthSegments,e.heightSegments,e.depthSegments)}};function gi(n){let e={};for(let t in n){e[t]={};for(let i in n[t]){let s=n[t][i];s&&(s.isColor||s.isMatrix3||s.isMatrix4||s.isVector2||s.isVector3||s.isVector4||s.isTexture||s.isQuaternion)?s.isRenderTargetTexture?(console.warn("UniformsUtils: Textures of render targets cannot be cloned via cloneUniforms() or mergeUniforms()."),e[t][i]=null):e[t][i]=s.clone():Array.isArray(s)?e[t][i]=s.slice():e[t][i]=s}}return e}function wt(n){let e={};for(let t=0;t<n.length;t++){let i=gi(n[t]);for(let s in i)e[s]=i[s]}return e}function Dd(n){let e=[];for(let t=0;t<n.length;t++)e.push(n[t].clone());return e}function gl(n){let e=n.getRenderTarget();return e===null?n.outputColorSpace:e.isXRRenderTarget===!0?e.texture.colorSpace:Ke.workingColorSpace}var Cu={clone:gi,merge:wt},Nd=`void main() {
	gl_Position = projectionMatrix * modelViewMatrix * vec4( position, 1.0 );
}`,Ud=`void main() {
	gl_FragColor = vec4( 1.0, 0.0, 0.0, 1.0 );
}`,rn=class extends Xn{constructor(e){super(),this.isShaderMaterial=!0,this.type="ShaderMaterial",this.defines={},this.uniforms={},this.uniformsGroups=[],this.vertexShader=Nd,this.fragmentShader=Ud,this.linewidth=1,this.wireframe=!1,this.wireframeLinewidth=1,this.fog=!1,this.lights=!1,this.clipping=!1,this.forceSinglePass=!0,this.extensions={clipCullDistance:!1,multiDraw:!1},this.defaultAttributeValues={color:[1,1,1],uv:[0,0],uv1:[0,0]},this.index0AttributeName=void 0,this.uniformsNeedUpdate=!1,this.glslVersion=null,e!==void 0&&this.setValues(e)}copy(e){return super.copy(e),this.fragmentShader=e.fragmentShader,this.vertexShader=e.vertexShader,this.uniforms=gi(e.uniforms),this.uniformsGroups=Dd(e.uniformsGroups),this.defines=Object.assign({},e.defines),this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.fog=e.fog,this.lights=e.lights,this.clipping=e.clipping,this.extensions=Object.assign({},e.extensions),this.glslVersion=e.glslVersion,this}toJSON(e){let t=super.toJSON(e);t.glslVersion=this.glslVersion,t.uniforms={};for(let s in this.uniforms){let o=this.uniforms[s].value;o&&o.isTexture?t.uniforms[s]={type:"t",value:o.toJSON(e).uuid}:o&&o.isColor?t.uniforms[s]={type:"c",value:o.getHex()}:o&&o.isVector2?t.uniforms[s]={type:"v2",value:o.toArray()}:o&&o.isVector3?t.uniforms[s]={type:"v3",value:o.toArray()}:o&&o.isVector4?t.uniforms[s]={type:"v4",value:o.toArray()}:o&&o.isMatrix3?t.uniforms[s]={type:"m3",value:o.toArray()}:o&&o.isMatrix4?t.uniforms[s]={type:"m4",value:o.toArray()}:t.uniforms[s]={value:o}}Object.keys(this.defines).length>0&&(t.defines=this.defines),t.vertexShader=this.vertexShader,t.fragmentShader=this.fragmentShader,t.lights=this.lights,t.clipping=this.clipping;let i={};for(let s in this.extensions)this.extensions[s]===!0&&(i[s]=!0);return Object.keys(i).length>0&&(t.extensions=i),t}},Cs=class extends Vt{constructor(){super(),this.isCamera=!0,this.type="Camera",this.matrixWorldInverse=new mt,this.projectionMatrix=new mt,this.projectionMatrixInverse=new mt,this.coordinateSystem=tn,this._reversedDepth=!1}get reversedDepth(){return this._reversedDepth}copy(e,t){return super.copy(e,t),this.matrixWorldInverse.copy(e.matrixWorldInverse),this.projectionMatrix.copy(e.projectionMatrix),this.projectionMatrixInverse.copy(e.projectionMatrixInverse),this.coordinateSystem=e.coordinateSystem,this}getWorldDirection(e){return super.getWorldDirection(e).negate()}updateMatrixWorld(e){super.updateMatrixWorld(e),this.matrixWorldInverse.copy(this.matrixWorld).invert()}updateWorldMatrix(e,t){super.updateWorldMatrix(e,t),this.matrixWorldInverse.copy(this.matrixWorld).invert()}clone(){return new this.constructor().copy(this)}},zn=new k,Pc=new Qe,Lc=new Qe,Mt=class extends Cs{constructor(e=50,t=1,i=.1,s=2e3){super(),this.isPerspectiveCamera=!0,this.type="PerspectiveCamera",this.fov=e,this.zoom=1,this.near=i,this.far=s,this.focus=10,this.aspect=t,this.view=null,this.filmGauge=35,this.filmOffset=0,this.updateProjectionMatrix()}copy(e,t){return super.copy(e,t),this.fov=e.fov,this.zoom=e.zoom,this.near=e.near,this.far=e.far,this.focus=e.focus,this.aspect=e.aspect,this.view=e.view===null?null:Object.assign({},e.view),this.filmGauge=e.filmGauge,this.filmOffset=e.filmOffset,this}setFocalLength(e){let t=.5*this.getFilmHeight()/e;this.fov=Cr*2*Math.atan(t),this.updateProjectionMatrix()}getFocalLength(){let e=Math.tan(Ma*.5*this.fov);return .5*this.getFilmHeight()/e}getEffectiveFOV(){return Cr*2*Math.atan(Math.tan(Ma*.5*this.fov)/this.zoom)}getFilmWidth(){return this.filmGauge*Math.min(this.aspect,1)}getFilmHeight(){return this.filmGauge/Math.max(this.aspect,1)}getViewBounds(e,t,i){zn.set(-1,-1,.5).applyMatrix4(this.projectionMatrixInverse),t.set(zn.x,zn.y).multiplyScalar(-e/zn.z),zn.set(1,1,.5).applyMatrix4(this.projectionMatrixInverse),i.set(zn.x,zn.y).multiplyScalar(-e/zn.z)}getViewSize(e,t){return this.getViewBounds(e,Pc,Lc),t.subVectors(Lc,Pc)}setViewOffset(e,t,i,s,r,o){this.aspect=e/t,this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=e,this.view.fullHeight=t,this.view.offsetX=i,this.view.offsetY=s,this.view.width=r,this.view.height=o,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){let e=this.near,t=e*Math.tan(Ma*.5*this.fov)/this.zoom,i=2*t,s=this.aspect*i,r=-.5*s,o=this.view;if(this.view!==null&&this.view.enabled){let l=o.fullWidth,c=o.fullHeight;r+=o.offsetX*s/l,t-=o.offsetY*i/c,s*=o.width/l,i*=o.height/c}let a=this.filmOffset;a!==0&&(r+=e*a/this.getFilmWidth()),this.projectionMatrix.makePerspective(r,r+s,t,t-i,e,this.far,this.coordinateSystem,this.reversedDepth),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(e){let t=super.toJSON(e);return t.object.fov=this.fov,t.object.zoom=this.zoom,t.object.near=this.near,t.object.far=this.far,t.object.focus=this.focus,t.object.aspect=this.aspect,this.view!==null&&(t.object.view=Object.assign({},this.view)),t.object.filmGauge=this.filmGauge,t.object.filmOffset=this.filmOffset,t}},zi=-90,Vi=1,Lr=class extends Vt{constructor(e,t,i){super(),this.type="CubeCamera",this.renderTarget=i,this.coordinateSystem=null,this.activeMipmapLevel=0;let s=new Mt(zi,Vi,e,t);s.layers=this.layers,this.add(s);let r=new Mt(zi,Vi,e,t);r.layers=this.layers,this.add(r);let o=new Mt(zi,Vi,e,t);o.layers=this.layers,this.add(o);let a=new Mt(zi,Vi,e,t);a.layers=this.layers,this.add(a);let l=new Mt(zi,Vi,e,t);l.layers=this.layers,this.add(l);let c=new Mt(zi,Vi,e,t);c.layers=this.layers,this.add(c)}updateCoordinateSystem(){let e=this.coordinateSystem,t=this.children.concat(),[i,s,r,o,a,l]=t;for(let c of t)this.remove(c);if(e===tn)i.up.set(0,1,0),i.lookAt(1,0,0),s.up.set(0,1,0),s.lookAt(-1,0,0),r.up.set(0,0,-1),r.lookAt(0,1,0),o.up.set(0,0,1),o.lookAt(0,-1,0),a.up.set(0,1,0),a.lookAt(0,0,1),l.up.set(0,1,0),l.lookAt(0,0,-1);else if(e===xs)i.up.set(0,-1,0),i.lookAt(-1,0,0),s.up.set(0,-1,0),s.lookAt(1,0,0),r.up.set(0,0,1),r.lookAt(0,1,0),o.up.set(0,0,-1),o.lookAt(0,-1,0),a.up.set(0,-1,0),a.lookAt(0,0,1),l.up.set(0,-1,0),l.lookAt(0,0,-1);else throw new Error("THREE.CubeCamera.updateCoordinateSystem(): Invalid coordinate system: "+e);for(let c of t)this.add(c),c.updateMatrixWorld()}update(e,t){this.parent===null&&this.updateMatrixWorld();let{renderTarget:i,activeMipmapLevel:s}=this;this.coordinateSystem!==e.coordinateSystem&&(this.coordinateSystem=e.coordinateSystem,this.updateCoordinateSystem());let[r,o,a,l,c,u]=this.children,h=e.getRenderTarget(),f=e.getActiveCubeFace(),p=e.getActiveMipmapLevel(),g=e.xr.enabled;e.xr.enabled=!1;let v=i.texture.generateMipmaps;i.texture.generateMipmaps=!1,e.setRenderTarget(i,0,s),e.render(t,r),e.setRenderTarget(i,1,s),e.render(t,o),e.setRenderTarget(i,2,s),e.render(t,a),e.setRenderTarget(i,3,s),e.render(t,l),e.setRenderTarget(i,4,s),e.render(t,c),i.texture.generateMipmaps=v,e.setRenderTarget(i,5,s),e.render(t,u),e.setRenderTarget(h,f,p),e.xr.enabled=g,i.texture.needsPMREMUpdate=!0}},Rs=class extends zt{constructor(e=[],t=pi,i,s,r,o,a,l,c,u){super(e,t,i,s,r,o,a,l,c,u),this.isCubeTexture=!0,this.flipY=!1}get images(){return this.image}set images(e){this.image=e}},Dr=class extends ln{constructor(e=1,t={}){super(e,e,t),this.isWebGLCubeRenderTarget=!0;let i={width:e,height:e,depth:1},s=[i,i,i,i,i,i];this.texture=new Rs(s),this._setTextureOptions(t),this.texture.isRenderTargetTexture=!0}fromEquirectangularTexture(e,t){this.texture.type=t.type,this.texture.colorSpace=t.colorSpace,this.texture.generateMipmaps=t.generateMipmaps,this.texture.minFilter=t.minFilter,this.texture.magFilter=t.magFilter;let i={uniforms:{tEquirect:{value:null}},vertexShader:`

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
			`},s=new qi(5,5,5),r=new rn({name:"CubemapFromEquirect",uniforms:gi(i.uniforms),vertexShader:i.vertexShader,fragmentShader:i.fragmentShader,side:Rt,blending:Cn});r.uniforms.tEquirect.value=t;let o=new jt(s,r),a=t.minFilter;return t.minFilter===Yn&&(t.minFilter=nn),new Lr(1,10,this).update(e,o),t.minFilter=a,o.geometry.dispose(),o.material.dispose(),this}clear(e,t=!0,i=!0,s=!0){let r=e.getRenderTarget();for(let o=0;o<6;o++)e.setRenderTarget(this,o),e.clear(t,i,s);e.setRenderTarget(r)}},Mn=class extends Vt{constructor(){super(),this.isGroup=!0,this.type="Group"}},Fd={type:"move"},ji=class{constructor(){this._targetRay=null,this._grip=null,this._hand=null}getHandSpace(){return this._hand===null&&(this._hand=new Mn,this._hand.matrixAutoUpdate=!1,this._hand.visible=!1,this._hand.joints={},this._hand.inputState={pinching:!1}),this._hand}getTargetRaySpace(){return this._targetRay===null&&(this._targetRay=new Mn,this._targetRay.matrixAutoUpdate=!1,this._targetRay.visible=!1,this._targetRay.hasLinearVelocity=!1,this._targetRay.linearVelocity=new k,this._targetRay.hasAngularVelocity=!1,this._targetRay.angularVelocity=new k),this._targetRay}getGripSpace(){return this._grip===null&&(this._grip=new Mn,this._grip.matrixAutoUpdate=!1,this._grip.visible=!1,this._grip.hasLinearVelocity=!1,this._grip.linearVelocity=new k,this._grip.hasAngularVelocity=!1,this._grip.angularVelocity=new k),this._grip}dispatchEvent(e){return this._targetRay!==null&&this._targetRay.dispatchEvent(e),this._grip!==null&&this._grip.dispatchEvent(e),this._hand!==null&&this._hand.dispatchEvent(e),this}connect(e){if(e&&e.hand){let t=this._hand;if(t)for(let i of e.hand.values())this._getHandJoint(t,i)}return this.dispatchEvent({type:"connected",data:e}),this}disconnect(e){return this.dispatchEvent({type:"disconnected",data:e}),this._targetRay!==null&&(this._targetRay.visible=!1),this._grip!==null&&(this._grip.visible=!1),this._hand!==null&&(this._hand.visible=!1),this}update(e,t,i){let s=null,r=null,o=null,a=this._targetRay,l=this._grip,c=this._hand;if(e&&t.session.visibilityState!=="visible-blurred"){if(c&&e.hand){o=!0;for(let v of e.hand.values()){let m=t.getJointPose(v,i),d=this._getHandJoint(c,v);m!==null&&(d.matrix.fromArray(m.transform.matrix),d.matrix.decompose(d.position,d.rotation,d.scale),d.matrixWorldNeedsUpdate=!0,d.jointRadius=m.radius),d.visible=m!==null}let u=c.joints["index-finger-tip"],h=c.joints["thumb-tip"],f=u.position.distanceTo(h.position),p=.02,g=.005;c.inputState.pinching&&f>p+g?(c.inputState.pinching=!1,this.dispatchEvent({type:"pinchend",handedness:e.handedness,target:this})):!c.inputState.pinching&&f<=p-g&&(c.inputState.pinching=!0,this.dispatchEvent({type:"pinchstart",handedness:e.handedness,target:this}))}else l!==null&&e.gripSpace&&(r=t.getPose(e.gripSpace,i),r!==null&&(l.matrix.fromArray(r.transform.matrix),l.matrix.decompose(l.position,l.rotation,l.scale),l.matrixWorldNeedsUpdate=!0,r.linearVelocity?(l.hasLinearVelocity=!0,l.linearVelocity.copy(r.linearVelocity)):l.hasLinearVelocity=!1,r.angularVelocity?(l.hasAngularVelocity=!0,l.angularVelocity.copy(r.angularVelocity)):l.hasAngularVelocity=!1));a!==null&&(s=t.getPose(e.targetRaySpace,i),s===null&&r!==null&&(s=r),s!==null&&(a.matrix.fromArray(s.transform.matrix),a.matrix.decompose(a.position,a.rotation,a.scale),a.matrixWorldNeedsUpdate=!0,s.linearVelocity?(a.hasLinearVelocity=!0,a.linearVelocity.copy(s.linearVelocity)):a.hasLinearVelocity=!1,s.angularVelocity?(a.hasAngularVelocity=!0,a.angularVelocity.copy(s.angularVelocity)):a.hasAngularVelocity=!1,this.dispatchEvent(Fd)))}return a!==null&&(a.visible=s!==null),l!==null&&(l.visible=r!==null),c!==null&&(c.visible=o!==null),this}_getHandJoint(e,t){if(e.joints[t.jointName]===void 0){let i=new Mn;i.matrixAutoUpdate=!1,i.visible=!1,e.joints[t.jointName]=i,e.add(i)}return e.joints[t.jointName]}};var Is=class extends Vt{constructor(){super(),this.isScene=!0,this.type="Scene",this.background=null,this.environment=null,this.fog=null,this.backgroundBlurriness=0,this.backgroundIntensity=1,this.backgroundRotation=new cn,this.environmentIntensity=1,this.environmentRotation=new cn,this.overrideMaterial=null}copy(e,t){return super.copy(e,t),e.background!==null&&(this.background=e.background.clone()),e.environment!==null&&(this.environment=e.environment.clone()),e.fog!==null&&(this.fog=e.fog.clone()),this.backgroundBlurriness=e.backgroundBlurriness,this.backgroundIntensity=e.backgroundIntensity,this.backgroundRotation.copy(e.backgroundRotation),this.environmentIntensity=e.environmentIntensity,this.environmentRotation.copy(e.environmentRotation),e.overrideMaterial!==null&&(this.overrideMaterial=e.overrideMaterial.clone()),this.matrixAutoUpdate=e.matrixAutoUpdate,this}toJSON(e){let t=super.toJSON(e);return this.fog!==null&&(t.object.fog=this.fog.toJSON()),this.backgroundBlurriness>0&&(t.object.backgroundBlurriness=this.backgroundBlurriness),this.backgroundIntensity!==1&&(t.object.backgroundIntensity=this.backgroundIntensity),t.object.backgroundRotation=this.backgroundRotation.toArray(),this.environmentIntensity!==1&&(t.object.environmentIntensity=this.environmentIntensity),t.object.environmentRotation=this.environmentRotation.toArray(),t}};var Xa=new k,Od=new k,Bd=new Ve,an=class{constructor(e=new k(1,0,0),t=0){this.isPlane=!0,this.normal=e,this.constant=t}set(e,t){return this.normal.copy(e),this.constant=t,this}setComponents(e,t,i,s){return this.normal.set(e,t,i),this.constant=s,this}setFromNormalAndCoplanarPoint(e,t){return this.normal.copy(e),this.constant=-t.dot(this.normal),this}setFromCoplanarPoints(e,t,i){let s=Xa.subVectors(i,t).cross(Od.subVectors(e,t)).normalize();return this.setFromNormalAndCoplanarPoint(s,e),this}copy(e){return this.normal.copy(e.normal),this.constant=e.constant,this}normalize(){let e=1/this.normal.length();return this.normal.multiplyScalar(e),this.constant*=e,this}negate(){return this.constant*=-1,this.normal.negate(),this}distanceToPoint(e){return this.normal.dot(e)+this.constant}distanceToSphere(e){return this.distanceToPoint(e.center)-e.radius}projectPoint(e,t){return t.copy(e).addScaledVector(this.normal,-this.distanceToPoint(e))}intersectLine(e,t){let i=e.delta(Xa),s=this.normal.dot(i);if(s===0)return this.distanceToPoint(e.start)===0?t.copy(e.start):null;let r=-(e.start.dot(this.normal)+this.constant)/s;return r<0||r>1?null:t.copy(e.start).addScaledVector(i,r)}intersectsLine(e){let t=this.distanceToPoint(e.start),i=this.distanceToPoint(e.end);return t<0&&i>0||i<0&&t>0}intersectsBox(e){return e.intersectsPlane(this)}intersectsSphere(e){return e.intersectsPlane(this)}coplanarPoint(e){return e.copy(this.normal).multiplyScalar(-this.constant)}applyMatrix4(e,t){let i=t||Bd.getNormalMatrix(e),s=this.coplanarPoint(Xa).applyMatrix4(e),r=this.normal.applyMatrix3(i).normalize();return this.constant=-s.dot(r),this}translate(e){return this.constant-=e.dot(this.normal),this}equals(e){return e.normal.equals(this.normal)&&e.constant===this.constant}clone(){return new this.constructor().copy(this)}},ai=new di,kd=new Qe(.5,.5),yr=new k,Ps=class{constructor(e=new an,t=new an,i=new an,s=new an,r=new an,o=new an){this.planes=[e,t,i,s,r,o]}set(e,t,i,s,r,o){let a=this.planes;return a[0].copy(e),a[1].copy(t),a[2].copy(i),a[3].copy(s),a[4].copy(r),a[5].copy(o),this}copy(e){let t=this.planes;for(let i=0;i<6;i++)t[i].copy(e.planes[i]);return this}setFromProjectionMatrix(e,t=tn,i=!1){let s=this.planes,r=e.elements,o=r[0],a=r[1],l=r[2],c=r[3],u=r[4],h=r[5],f=r[6],p=r[7],g=r[8],v=r[9],m=r[10],d=r[11],y=r[12],w=r[13],x=r[14],E=r[15];if(s[0].setComponents(c-o,p-u,d-g,E-y).normalize(),s[1].setComponents(c+o,p+u,d+g,E+y).normalize(),s[2].setComponents(c+a,p+h,d+v,E+w).normalize(),s[3].setComponents(c-a,p-h,d-v,E-w).normalize(),i)s[4].setComponents(l,f,m,x).normalize(),s[5].setComponents(c-l,p-f,d-m,E-x).normalize();else if(s[4].setComponents(c-l,p-f,d-m,E-x).normalize(),t===tn)s[5].setComponents(c+l,p+f,d+m,E+x).normalize();else if(t===xs)s[5].setComponents(l,f,m,x).normalize();else throw new Error("THREE.Frustum.setFromProjectionMatrix(): Invalid coordinate system: "+t);return this}intersectsObject(e){if(e.boundingSphere!==void 0)e.boundingSphere===null&&e.computeBoundingSphere(),ai.copy(e.boundingSphere).applyMatrix4(e.matrixWorld);else{let t=e.geometry;t.boundingSphere===null&&t.computeBoundingSphere(),ai.copy(t.boundingSphere).applyMatrix4(e.matrixWorld)}return this.intersectsSphere(ai)}intersectsSprite(e){ai.center.set(0,0,0);let t=kd.distanceTo(e.center);return ai.radius=.7071067811865476+t,ai.applyMatrix4(e.matrixWorld),this.intersectsSphere(ai)}intersectsSphere(e){let t=this.planes,i=e.center,s=-e.radius;for(let r=0;r<6;r++)if(t[r].distanceToPoint(i)<s)return!1;return!0}intersectsBox(e){let t=this.planes;for(let i=0;i<6;i++){let s=t[i];if(yr.x=s.normal.x>0?e.max.x:e.min.x,yr.y=s.normal.y>0?e.max.y:e.min.y,yr.z=s.normal.z>0?e.max.z:e.min.z,s.distanceToPoint(yr)<0)return!1}return!0}containsPoint(e){let t=this.planes;for(let i=0;i<6;i++)if(t[i].distanceToPoint(e)<0)return!1;return!0}clone(){return new this.constructor().copy(this)}};var Yi=class extends Xn{constructor(e){super(),this.isLineBasicMaterial=!0,this.type="LineBasicMaterial",this.color=new We(16777215),this.map=null,this.linewidth=1,this.linecap="round",this.linejoin="round",this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.map=e.map,this.linewidth=e.linewidth,this.linecap=e.linecap,this.linejoin=e.linejoin,this.fog=e.fog,this}},Nr=new k,Ur=new k,Dc=new mt,vs=new Ms,_r=new di,qa=new k,Nc=new k,Fr=class extends Vt{constructor(e=new sn,t=new Yi){super(),this.isLine=!0,this.type="Line",this.geometry=e,this.material=t,this.morphTargetDictionary=void 0,this.morphTargetInfluences=void 0,this.updateMorphTargets()}copy(e,t){return super.copy(e,t),this.material=Array.isArray(e.material)?e.material.slice():e.material,this.geometry=e.geometry,this}computeLineDistances(){let e=this.geometry;if(e.index===null){let t=e.attributes.position,i=[0];for(let s=1,r=t.count;s<r;s++)Nr.fromBufferAttribute(t,s-1),Ur.fromBufferAttribute(t,s),i[s]=i[s-1],i[s]+=Nr.distanceTo(Ur);e.setAttribute("lineDistance",new Ct(i,1))}else console.warn("THREE.Line.computeLineDistances(): Computation only possible with non-indexed BufferGeometry.");return this}raycast(e,t){let i=this.geometry,s=this.matrixWorld,r=e.params.Line.threshold,o=i.drawRange;if(i.boundingSphere===null&&i.computeBoundingSphere(),_r.copy(i.boundingSphere),_r.applyMatrix4(s),_r.radius+=r,e.ray.intersectsSphere(_r)===!1)return;Dc.copy(s).invert(),vs.copy(e.ray).applyMatrix4(Dc);let a=r/((this.scale.x+this.scale.y+this.scale.z)/3),l=a*a,c=this.isLineSegments?2:1,u=i.index,f=i.attributes.position;if(u!==null){let p=Math.max(0,o.start),g=Math.min(u.count,o.start+o.count);for(let v=p,m=g-1;v<m;v+=c){let d=u.getX(v),y=u.getX(v+1),w=xr(this,e,vs,l,d,y,v);w&&t.push(w)}if(this.isLineLoop){let v=u.getX(g-1),m=u.getX(p),d=xr(this,e,vs,l,v,m,g-1);d&&t.push(d)}}else{let p=Math.max(0,o.start),g=Math.min(f.count,o.start+o.count);for(let v=p,m=g-1;v<m;v+=c){let d=xr(this,e,vs,l,v,v+1,v);d&&t.push(d)}if(this.isLineLoop){let v=xr(this,e,vs,l,g-1,p,g-1);v&&t.push(v)}}}updateMorphTargets(){let t=this.geometry.morphAttributes,i=Object.keys(t);if(i.length>0){let s=t[i[0]];if(s!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let r=0,o=s.length;r<o;r++){let a=s[r].name||String(r);this.morphTargetInfluences.push(0),this.morphTargetDictionary[a]=r}}}}};function xr(n,e,t,i,s,r,o){let a=n.geometry.attributes.position;if(Nr.fromBufferAttribute(a,s),Ur.fromBufferAttribute(a,r),t.distanceSqToSegment(Nr,Ur,qa,Nc)>i)return;qa.applyMatrix4(n.matrixWorld);let c=e.ray.origin.distanceTo(qa);if(!(c<e.near||c>e.far))return{distance:c,point:Nc.clone().applyMatrix4(n.matrixWorld),index:o,face:null,faceIndex:null,barycoord:null,object:n}}var Uc=new k,Fc=new k,Ls=class extends Fr{constructor(e,t){super(e,t),this.isLineSegments=!0,this.type="LineSegments"}computeLineDistances(){let e=this.geometry;if(e.index===null){let t=e.attributes.position,i=[];for(let s=0,r=t.count;s<r;s+=2)Uc.fromBufferAttribute(t,s),Fc.fromBufferAttribute(t,s+1),i[s]=s===0?0:i[s-1],i[s+1]=i[s]+Uc.distanceTo(Fc);e.setAttribute("lineDistance",new Ct(i,1))}else console.warn("THREE.LineSegments.computeLineDistances(): Computation only possible with non-indexed BufferGeometry.");return this}};var Ds=class extends zt{constructor(e,t,i=Kn,s,r,o,a=qt,l=qt,c,u=Gi,h=1){if(u!==Gi&&u!==$i)throw new Error("DepthTexture format must be either THREE.DepthFormat or THREE.DepthStencilFormat");let f={width:e,height:t,depth:h};super(f,s,r,o,a,l,u,i,c),this.isDepthTexture=!0,this.flipY=!1,this.generateMipmaps=!1,this.compareFunction=null}copy(e){return super.copy(e),this.source=new Xi(Object.assign({},e.image)),this.compareFunction=e.compareFunction,this}toJSON(e){let t=super.toJSON(e);return this.compareFunction!==null&&(t.compareFunction=this.compareFunction),t}},Ns=class extends zt{constructor(e=null){super(),this.sourceTexture=e,this.isExternalTexture=!0}copy(e){return super.copy(e),this.sourceTexture=e.sourceTexture,this}};var Us=class n extends sn{constructor(e=1,t=1,i=1,s=1){super(),this.type="PlaneGeometry",this.parameters={width:e,height:t,widthSegments:i,heightSegments:s};let r=e/2,o=t/2,a=Math.floor(i),l=Math.floor(s),c=a+1,u=l+1,h=e/a,f=t/l,p=[],g=[],v=[],m=[];for(let d=0;d<u;d++){let y=d*f-o;for(let w=0;w<c;w++){let x=w*h-r;g.push(x,-y,0),v.push(0,0,1),m.push(w/a),m.push(1-d/l)}}for(let d=0;d<l;d++)for(let y=0;y<a;y++){let w=y+c*d,x=y+c*(d+1),E=y+1+c*(d+1),T=y+1+c*d;p.push(w,x,T),p.push(x,E,T)}this.setIndex(p),this.setAttribute("position",new Ct(g,3)),this.setAttribute("normal",new Ct(v,3)),this.setAttribute("uv",new Ct(m,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new n(e.width,e.height,e.widthSegments,e.heightSegments)}};var Or=class extends Xn{constructor(e){super(),this.isMeshDepthMaterial=!0,this.type="MeshDepthMaterial",this.depthPacking=pu,this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.wireframe=!1,this.wireframeLinewidth=1,this.setValues(e)}copy(e){return super.copy(e),this.depthPacking=e.depthPacking,this.map=e.map,this.alphaMap=e.alphaMap,this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this}},Br=class extends Xn{constructor(e){super(),this.isMeshDistanceMaterial=!0,this.type="MeshDistanceMaterial",this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.setValues(e)}copy(e){return super.copy(e),this.map=e.map,this.alphaMap=e.alphaMap,this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this}};function br(n,e){return!n||n.constructor===e?n:typeof e.BYTES_PER_ELEMENT=="number"?new e(n):Array.prototype.slice.call(n)}function zd(n){return ArrayBuffer.isView(n)&&!(n instanceof DataView)}var fi=class{constructor(e,t,i,s){this.parameterPositions=e,this._cachedIndex=0,this.resultBuffer=s!==void 0?s:new t.constructor(i),this.sampleValues=t,this.valueSize=i,this.settings=null,this.DefaultSettings_={}}evaluate(e){let t=this.parameterPositions,i=this._cachedIndex,s=t[i],r=t[i-1];n:{e:{let o;t:{i:if(!(e<s)){for(let a=i+2;;){if(s===void 0){if(e<r)break i;return i=t.length,this._cachedIndex=i,this.copySampleValue_(i-1)}if(i===a)break;if(r=s,s=t[++i],e<s)break e}o=t.length;break t}if(!(e>=r)){let a=t[1];e<a&&(i=2,r=a);for(let l=i-2;;){if(r===void 0)return this._cachedIndex=0,this.copySampleValue_(0);if(i===l)break;if(s=r,r=t[--i-1],e>=r)break e}o=i,i=0;break t}break n}for(;i<o;){let a=i+o>>>1;e<t[a]?o=a:i=a+1}if(s=t[i],r=t[i-1],r===void 0)return this._cachedIndex=0,this.copySampleValue_(0);if(s===void 0)return i=t.length,this._cachedIndex=i,this.copySampleValue_(i-1)}this._cachedIndex=i,this.intervalChanged_(i,r,s)}return this.interpolate_(i,r,e,s)}getSettings_(){return this.settings||this.DefaultSettings_}copySampleValue_(e){let t=this.resultBuffer,i=this.sampleValues,s=this.valueSize,r=e*s;for(let o=0;o!==s;++o)t[o]=i[r+o];return t}interpolate_(){throw new Error("call to abstract method")}intervalChanged_(){}},kr=class extends fi{constructor(e,t,i,s){super(e,t,i,s),this._weightPrev=-0,this._offsetPrev=-0,this._weightNext=-0,this._offsetNext=-0,this.DefaultSettings_={endingStart:ja,endingEnd:ja}}intervalChanged_(e,t,i){let s=this.parameterPositions,r=e-2,o=e+1,a=s[r],l=s[o];if(a===void 0)switch(this.getSettings_().endingStart){case Ya:r=e,a=2*t-i;break;case Ka:r=s.length-2,a=t+s[r]-s[r+1];break;default:r=e,a=i}if(l===void 0)switch(this.getSettings_().endingEnd){case Ya:o=e,l=2*i-t;break;case Ka:o=1,l=i+s[1]-s[0];break;default:o=e-1,l=t}let c=(i-t)*.5,u=this.valueSize;this._weightPrev=c/(t-a),this._weightNext=c/(l-i),this._offsetPrev=r*u,this._offsetNext=o*u}interpolate_(e,t,i,s){let r=this.resultBuffer,o=this.sampleValues,a=this.valueSize,l=e*a,c=l-a,u=this._offsetPrev,h=this._offsetNext,f=this._weightPrev,p=this._weightNext,g=(i-t)/(s-t),v=g*g,m=v*g,d=-f*m+2*f*v-f*g,y=(1+f)*m+(-1.5-2*f)*v+(-.5+f)*g+1,w=(-1-p)*m+(1.5+p)*v+.5*g,x=p*m-p*v;for(let E=0;E!==a;++E)r[E]=d*o[u+E]+y*o[c+E]+w*o[l+E]+x*o[h+E];return r}},zr=class extends fi{constructor(e,t,i,s){super(e,t,i,s)}interpolate_(e,t,i,s){let r=this.resultBuffer,o=this.sampleValues,a=this.valueSize,l=e*a,c=l-a,u=(i-t)/(s-t),h=1-u;for(let f=0;f!==a;++f)r[f]=o[c+f]*h+o[l+f]*u;return r}},Vr=class extends fi{constructor(e,t,i,s){super(e,t,i,s)}interpolate_(e){return this.copySampleValue_(e-1)}},Ht=class{constructor(e,t,i,s){if(e===void 0)throw new Error("THREE.KeyframeTrack: track name is undefined");if(t===void 0||t.length===0)throw new Error("THREE.KeyframeTrack: no keyframes in track named "+e);this.name=e,this.times=br(t,this.TimeBufferType),this.values=br(i,this.ValueBufferType),this.setInterpolation(s||this.DefaultInterpolation)}static toJSON(e){let t=e.constructor,i;if(t.toJSON!==this.toJSON)i=t.toJSON(e);else{i={name:e.name,times:br(e.times,Array),values:br(e.values,Array)};let s=e.getInterpolation();s!==e.DefaultInterpolation&&(i.interpolation=s)}return i.type=e.ValueTypeName,i}InterpolantFactoryMethodDiscrete(e){return new Vr(this.times,this.values,this.getValueSize(),e)}InterpolantFactoryMethodLinear(e){return new zr(this.times,this.values,this.getValueSize(),e)}InterpolantFactoryMethodSmooth(e){return new kr(this.times,this.values,this.getValueSize(),e)}setInterpolation(e){let t;switch(e){case ys:t=this.InterpolantFactoryMethodDiscrete;break;case Ar:t=this.InterpolantFactoryMethodLinear;break;case Sr:t=this.InterpolantFactoryMethodSmooth;break}if(t===void 0){let i="unsupported interpolation for "+this.ValueTypeName+" keyframe track named "+this.name;if(this.createInterpolant===void 0)if(e!==this.DefaultInterpolation)this.setInterpolation(this.DefaultInterpolation);else throw new Error(i);return console.warn("THREE.KeyframeTrack:",i),this}return this.createInterpolant=t,this}getInterpolation(){switch(this.createInterpolant){case this.InterpolantFactoryMethodDiscrete:return ys;case this.InterpolantFactoryMethodLinear:return Ar;case this.InterpolantFactoryMethodSmooth:return Sr}}getValueSize(){return this.values.length/this.times.length}shift(e){if(e!==0){let t=this.times;for(let i=0,s=t.length;i!==s;++i)t[i]+=e}return this}scale(e){if(e!==1){let t=this.times;for(let i=0,s=t.length;i!==s;++i)t[i]*=e}return this}trim(e,t){let i=this.times,s=i.length,r=0,o=s-1;for(;r!==s&&i[r]<e;)++r;for(;o!==-1&&i[o]>t;)--o;if(++o,r!==0||o!==s){r>=o&&(o=Math.max(o,1),r=o-1);let a=this.getValueSize();this.times=i.slice(r,o),this.values=this.values.slice(r*a,o*a)}return this}validate(){let e=!0,t=this.getValueSize();t-Math.floor(t)!==0&&(console.error("THREE.KeyframeTrack: Invalid value size in track.",this),e=!1);let i=this.times,s=this.values,r=i.length;r===0&&(console.error("THREE.KeyframeTrack: Track is empty.",this),e=!1);let o=null;for(let a=0;a!==r;a++){let l=i[a];if(typeof l=="number"&&isNaN(l)){console.error("THREE.KeyframeTrack: Time is not a valid number.",this,a,l),e=!1;break}if(o!==null&&o>l){console.error("THREE.KeyframeTrack: Out of order keys.",this,a,l,o),e=!1;break}o=l}if(s!==void 0&&zd(s))for(let a=0,l=s.length;a!==l;++a){let c=s[a];if(isNaN(c)){console.error("THREE.KeyframeTrack: Value is not a valid number.",this,a,c),e=!1;break}}return e}optimize(){let e=this.times.slice(),t=this.values.slice(),i=this.getValueSize(),s=this.getInterpolation()===Sr,r=e.length-1,o=1;for(let a=1;a<r;++a){let l=!1,c=e[a],u=e[a+1];if(c!==u&&(a!==1||c!==e[0]))if(s)l=!0;else{let h=a*i,f=h-i,p=h+i;for(let g=0;g!==i;++g){let v=t[h+g];if(v!==t[f+g]||v!==t[p+g]){l=!0;break}}}if(l){if(a!==o){e[o]=e[a];let h=a*i,f=o*i;for(let p=0;p!==i;++p)t[f+p]=t[h+p]}++o}}if(r>0){e[o]=e[r];for(let a=r*i,l=o*i,c=0;c!==i;++c)t[l+c]=t[a+c];++o}return o!==e.length?(this.times=e.slice(0,o),this.values=t.slice(0,o*i)):(this.times=e,this.values=t),this}clone(){let e=this.times.slice(),t=this.values.slice(),i=this.constructor,s=new i(this.name,e,t);return s.createInterpolant=this.createInterpolant,s}};Ht.prototype.ValueTypeName="";Ht.prototype.TimeBufferType=Float32Array;Ht.prototype.ValueBufferType=Float32Array;Ht.prototype.DefaultInterpolation=Ar;var qn=class extends Ht{constructor(e,t,i){super(e,t,i)}};qn.prototype.ValueTypeName="bool";qn.prototype.ValueBufferType=Array;qn.prototype.DefaultInterpolation=ys;qn.prototype.InterpolantFactoryMethodLinear=void 0;qn.prototype.InterpolantFactoryMethodSmooth=void 0;var Hr=class extends Ht{constructor(e,t,i,s){super(e,t,i,s)}};Hr.prototype.ValueTypeName="color";var Gr=class extends Ht{constructor(e,t,i,s){super(e,t,i,s)}};Gr.prototype.ValueTypeName="number";var Wr=class extends fi{constructor(e,t,i,s){super(e,t,i,s)}interpolate_(e,t,i,s){let r=this.resultBuffer,o=this.sampleValues,a=this.valueSize,l=(i-t)/(s-t),c=e*a;for(let u=c+a;c!==u;c+=4)An.slerpFlat(r,0,o,c-a,o,c,l);return r}},Fs=class extends Ht{constructor(e,t,i,s){super(e,t,i,s)}InterpolantFactoryMethodLinear(e){return new Wr(this.times,this.values,this.getValueSize(),e)}};Fs.prototype.ValueTypeName="quaternion";Fs.prototype.InterpolantFactoryMethodSmooth=void 0;var jn=class extends Ht{constructor(e,t,i){super(e,t,i)}};jn.prototype.ValueTypeName="string";jn.prototype.ValueBufferType=Array;jn.prototype.DefaultInterpolation=ys;jn.prototype.InterpolantFactoryMethodLinear=void 0;jn.prototype.InterpolantFactoryMethodSmooth=void 0;var Xr=class extends Ht{constructor(e,t,i,s){super(e,t,i,s)}};Xr.prototype.ValueTypeName="vector";var qr=class{constructor(e,t,i){let s=this,r=!1,o=0,a=0,l,c=[];this.onStart=void 0,this.onLoad=e,this.onProgress=t,this.onError=i,this.abortController=new AbortController,this.itemStart=function(u){a++,r===!1&&s.onStart!==void 0&&s.onStart(u,o,a),r=!0},this.itemEnd=function(u){o++,s.onProgress!==void 0&&s.onProgress(u,o,a),o===a&&(r=!1,s.onLoad!==void 0&&s.onLoad())},this.itemError=function(u){s.onError!==void 0&&s.onError(u)},this.resolveURL=function(u){return l?l(u):u},this.setURLModifier=function(u){return l=u,this},this.addHandler=function(u,h){return c.push(u,h),this},this.removeHandler=function(u){let h=c.indexOf(u);return h!==-1&&c.splice(h,2),this},this.getHandler=function(u){for(let h=0,f=c.length;h<f;h+=2){let p=c[h],g=c[h+1];if(p.global&&(p.lastIndex=0),p.test(u))return g}return null},this.abort=function(){return this.abortController.abort(),this.abortController=new AbortController,this}}},Ru=new qr,jr=class{constructor(e){this.manager=e!==void 0?e:Ru,this.crossOrigin="anonymous",this.withCredentials=!1,this.path="",this.resourcePath="",this.requestHeader={}}load(){}loadAsync(e,t){let i=this;return new Promise(function(s,r){i.load(e,s,t,r)})}parse(){}setCrossOrigin(e){return this.crossOrigin=e,this}setWithCredentials(e){return this.withCredentials=e,this}setPath(e){return this.path=e,this}setResourcePath(e){return this.resourcePath=e,this}setRequestHeader(e){return this.requestHeader=e,this}abort(){return this}};jr.DEFAULT_MATERIAL_NAME="__DEFAULT";var Yr=class extends Cs{constructor(e=-1,t=1,i=1,s=-1,r=.1,o=2e3){super(),this.isOrthographicCamera=!0,this.type="OrthographicCamera",this.zoom=1,this.view=null,this.left=e,this.right=t,this.top=i,this.bottom=s,this.near=r,this.far=o,this.updateProjectionMatrix()}copy(e,t){return super.copy(e,t),this.left=e.left,this.right=e.right,this.top=e.top,this.bottom=e.bottom,this.near=e.near,this.far=e.far,this.zoom=e.zoom,this.view=e.view===null?null:Object.assign({},e.view),this}setViewOffset(e,t,i,s,r,o){this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=e,this.view.fullHeight=t,this.view.offsetX=i,this.view.offsetY=s,this.view.width=r,this.view.height=o,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){let e=(this.right-this.left)/(2*this.zoom),t=(this.top-this.bottom)/(2*this.zoom),i=(this.right+this.left)/2,s=(this.top+this.bottom)/2,r=i-e,o=i+e,a=s+t,l=s-t;if(this.view!==null&&this.view.enabled){let c=(this.right-this.left)/this.view.fullWidth/this.zoom,u=(this.top-this.bottom)/this.view.fullHeight/this.zoom;r+=c*this.view.offsetX,o=r+c*this.view.width,a-=u*this.view.offsetY,l=a-u*this.view.height}this.projectionMatrix.makeOrthographic(r,o,a,l,this.near,this.far,this.coordinateSystem,this.reversedDepth),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(e){let t=super.toJSON(e);return t.object.zoom=this.zoom,t.object.left=this.left,t.object.right=this.right,t.object.top=this.top,t.object.bottom=this.bottom,t.object.near=this.near,t.object.far=this.far,this.view!==null&&(t.object.view=Object.assign({},this.view)),t}};var Kr=class extends Mt{constructor(e=[]){super(),this.isArrayCamera=!0,this.isMultiViewCamera=!1,this.cameras=e}};var vl="\\[\\]\\.:\\/",Vd=new RegExp("["+vl+"]","g"),yl="[^"+vl+"]",Hd="[^"+vl.replace("\\.","")+"]",Gd=/((?:WC+[\/:])*)/.source.replace("WC",yl),Wd=/(WCOD+)?/.source.replace("WCOD",Hd),Xd=/(?:\.(WC+)(?:\[(.+)\])?)?/.source.replace("WC",yl),qd=/\.(WC+)(?:\[(.+)\])?/.source.replace("WC",yl),jd=new RegExp("^"+Gd+Wd+Xd+qd+"$"),Yd=["material","materials","bones","map"],$a=class{constructor(e,t,i){let s=i||ot.parseTrackName(t);this._targetGroup=e,this._bindings=e.subscribe_(t,s)}getValue(e,t){this.bind();let i=this._targetGroup.nCachedObjects_,s=this._bindings[i];s!==void 0&&s.getValue(e,t)}setValue(e,t){let i=this._bindings;for(let s=this._targetGroup.nCachedObjects_,r=i.length;s!==r;++s)i[s].setValue(e,t)}bind(){let e=this._bindings;for(let t=this._targetGroup.nCachedObjects_,i=e.length;t!==i;++t)e[t].bind()}unbind(){let e=this._bindings;for(let t=this._targetGroup.nCachedObjects_,i=e.length;t!==i;++t)e[t].unbind()}},ot=class n{constructor(e,t,i){this.path=t,this.parsedPath=i||n.parseTrackName(t),this.node=n.findNode(e,this.parsedPath.nodeName),this.rootNode=e,this.getValue=this._getValue_unbound,this.setValue=this._setValue_unbound}static create(e,t,i){return e&&e.isAnimationObjectGroup?new n.Composite(e,t,i):new n(e,t,i)}static sanitizeNodeName(e){return e.replace(/\s/g,"_").replace(Vd,"")}static parseTrackName(e){let t=jd.exec(e);if(t===null)throw new Error("PropertyBinding: Cannot parse trackName: "+e);let i={nodeName:t[2],objectName:t[3],objectIndex:t[4],propertyName:t[5],propertyIndex:t[6]},s=i.nodeName&&i.nodeName.lastIndexOf(".");if(s!==void 0&&s!==-1){let r=i.nodeName.substring(s+1);Yd.indexOf(r)!==-1&&(i.nodeName=i.nodeName.substring(0,s),i.objectName=r)}if(i.propertyName===null||i.propertyName.length===0)throw new Error("PropertyBinding: can not parse propertyName from trackName: "+e);return i}static findNode(e,t){if(t===void 0||t===""||t==="."||t===-1||t===e.name||t===e.uuid)return e;if(e.skeleton){let i=e.skeleton.getBoneByName(t);if(i!==void 0)return i}if(e.children){let i=function(r){for(let o=0;o<r.length;o++){let a=r[o];if(a.name===t||a.uuid===t)return a;let l=i(a.children);if(l)return l}return null},s=i(e.children);if(s)return s}return null}_getValue_unavailable(){}_setValue_unavailable(){}_getValue_direct(e,t){e[t]=this.targetObject[this.propertyName]}_getValue_array(e,t){let i=this.resolvedProperty;for(let s=0,r=i.length;s!==r;++s)e[t++]=i[s]}_getValue_arrayElement(e,t){e[t]=this.resolvedProperty[this.propertyIndex]}_getValue_toArray(e,t){this.resolvedProperty.toArray(e,t)}_setValue_direct(e,t){this.targetObject[this.propertyName]=e[t]}_setValue_direct_setNeedsUpdate(e,t){this.targetObject[this.propertyName]=e[t],this.targetObject.needsUpdate=!0}_setValue_direct_setMatrixWorldNeedsUpdate(e,t){this.targetObject[this.propertyName]=e[t],this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_array(e,t){let i=this.resolvedProperty;for(let s=0,r=i.length;s!==r;++s)i[s]=e[t++]}_setValue_array_setNeedsUpdate(e,t){let i=this.resolvedProperty;for(let s=0,r=i.length;s!==r;++s)i[s]=e[t++];this.targetObject.needsUpdate=!0}_setValue_array_setMatrixWorldNeedsUpdate(e,t){let i=this.resolvedProperty;for(let s=0,r=i.length;s!==r;++s)i[s]=e[t++];this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_arrayElement(e,t){this.resolvedProperty[this.propertyIndex]=e[t]}_setValue_arrayElement_setNeedsUpdate(e,t){this.resolvedProperty[this.propertyIndex]=e[t],this.targetObject.needsUpdate=!0}_setValue_arrayElement_setMatrixWorldNeedsUpdate(e,t){this.resolvedProperty[this.propertyIndex]=e[t],this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_fromArray(e,t){this.resolvedProperty.fromArray(e,t)}_setValue_fromArray_setNeedsUpdate(e,t){this.resolvedProperty.fromArray(e,t),this.targetObject.needsUpdate=!0}_setValue_fromArray_setMatrixWorldNeedsUpdate(e,t){this.resolvedProperty.fromArray(e,t),this.targetObject.matrixWorldNeedsUpdate=!0}_getValue_unbound(e,t){this.bind(),this.getValue(e,t)}_setValue_unbound(e,t){this.bind(),this.setValue(e,t)}bind(){let e=this.node,t=this.parsedPath,i=t.objectName,s=t.propertyName,r=t.propertyIndex;if(e||(e=n.findNode(this.rootNode,t.nodeName),this.node=e),this.getValue=this._getValue_unavailable,this.setValue=this._setValue_unavailable,!e){console.warn("THREE.PropertyBinding: No target node found for track: "+this.path+".");return}if(i){let c=t.objectIndex;switch(i){case"materials":if(!e.material){console.error("THREE.PropertyBinding: Can not bind to material as node does not have a material.",this);return}if(!e.material.materials){console.error("THREE.PropertyBinding: Can not bind to material.materials as node.material does not have a materials array.",this);return}e=e.material.materials;break;case"bones":if(!e.skeleton){console.error("THREE.PropertyBinding: Can not bind to bones as node does not have a skeleton.",this);return}e=e.skeleton.bones;for(let u=0;u<e.length;u++)if(e[u].name===c){c=u;break}break;case"map":if("map"in e){e=e.map;break}if(!e.material){console.error("THREE.PropertyBinding: Can not bind to material as node does not have a material.",this);return}if(!e.material.map){console.error("THREE.PropertyBinding: Can not bind to material.map as node.material does not have a map.",this);return}e=e.material.map;break;default:if(e[i]===void 0){console.error("THREE.PropertyBinding: Can not bind to objectName of node undefined.",this);return}e=e[i]}if(c!==void 0){if(e[c]===void 0){console.error("THREE.PropertyBinding: Trying to bind to objectIndex of objectName, but is undefined.",this,e);return}e=e[c]}}let o=e[s];if(o===void 0){let c=t.nodeName;console.error("THREE.PropertyBinding: Trying to update property for track: "+c+"."+s+" but it wasn't found.",e);return}let a=this.Versioning.None;this.targetObject=e,e.isMaterial===!0?a=this.Versioning.NeedsUpdate:e.isObject3D===!0&&(a=this.Versioning.MatrixWorldNeedsUpdate);let l=this.BindingType.Direct;if(r!==void 0){if(s==="morphTargetInfluences"){if(!e.geometry){console.error("THREE.PropertyBinding: Can not bind to morphTargetInfluences because node does not have a geometry.",this);return}if(!e.geometry.morphAttributes){console.error("THREE.PropertyBinding: Can not bind to morphTargetInfluences because node does not have a geometry.morphAttributes.",this);return}e.morphTargetDictionary[r]!==void 0&&(r=e.morphTargetDictionary[r])}l=this.BindingType.ArrayElement,this.resolvedProperty=o,this.propertyIndex=r}else o.fromArray!==void 0&&o.toArray!==void 0?(l=this.BindingType.HasFromToArray,this.resolvedProperty=o):Array.isArray(o)?(l=this.BindingType.EntireArray,this.resolvedProperty=o):this.propertyName=s;this.getValue=this.GetterByBindingType[l],this.setValue=this.SetterByBindingTypeAndVersioning[l][a]}unbind(){this.node=null,this.getValue=this._getValue_unbound,this.setValue=this._setValue_unbound}};ot.Composite=$a;ot.prototype.BindingType={Direct:0,EntireArray:1,ArrayElement:2,HasFromToArray:3};ot.prototype.Versioning={None:0,NeedsUpdate:1,MatrixWorldNeedsUpdate:2};ot.prototype.GetterByBindingType=[ot.prototype._getValue_direct,ot.prototype._getValue_array,ot.prototype._getValue_arrayElement,ot.prototype._getValue_toArray];ot.prototype.SetterByBindingTypeAndVersioning=[[ot.prototype._setValue_direct,ot.prototype._setValue_direct_setNeedsUpdate,ot.prototype._setValue_direct_setMatrixWorldNeedsUpdate],[ot.prototype._setValue_array,ot.prototype._setValue_array_setNeedsUpdate,ot.prototype._setValue_array_setMatrixWorldNeedsUpdate],[ot.prototype._setValue_arrayElement,ot.prototype._setValue_arrayElement_setNeedsUpdate,ot.prototype._setValue_arrayElement_setMatrixWorldNeedsUpdate],[ot.prototype._setValue_fromArray,ot.prototype._setValue_fromArray_setNeedsUpdate,ot.prototype._setValue_fromArray_setMatrixWorldNeedsUpdate]];var Rv=new Float32Array(1);function _l(n,e,t,i){let s=Kd(i);switch(t){case cl:return n*e;case hl:return n*e/s.components*s.byteLength;case co:return n*e/s.components*s.byteLength;case dl:return n*e*2/s.components*s.byteLength;case uo:return n*e*2/s.components*s.byteLength;case ul:return n*e*3/s.components*s.byteLength;case Yt:return n*e*4/s.components*s.byteLength;case ho:return n*e*4/s.components*s.byteLength;case zs:case Vs:return Math.floor((n+3)/4)*Math.floor((e+3)/4)*8;case Hs:case Gs:return Math.floor((n+3)/4)*Math.floor((e+3)/4)*16;case po:case go:return Math.max(n,16)*Math.max(e,8)/4;case fo:case mo:return Math.max(n,8)*Math.max(e,8)/2;case vo:case yo:return Math.floor((n+3)/4)*Math.floor((e+3)/4)*8;case _o:return Math.floor((n+3)/4)*Math.floor((e+3)/4)*16;case xo:return Math.floor((n+3)/4)*Math.floor((e+3)/4)*16;case bo:return Math.floor((n+4)/5)*Math.floor((e+3)/4)*16;case So:return Math.floor((n+4)/5)*Math.floor((e+4)/5)*16;case Mo:return Math.floor((n+5)/6)*Math.floor((e+4)/5)*16;case wo:return Math.floor((n+5)/6)*Math.floor((e+5)/6)*16;case Eo:return Math.floor((n+7)/8)*Math.floor((e+4)/5)*16;case To:return Math.floor((n+7)/8)*Math.floor((e+5)/6)*16;case Ao:return Math.floor((n+7)/8)*Math.floor((e+7)/8)*16;case Co:return Math.floor((n+9)/10)*Math.floor((e+4)/5)*16;case Ro:return Math.floor((n+9)/10)*Math.floor((e+5)/6)*16;case Io:return Math.floor((n+9)/10)*Math.floor((e+7)/8)*16;case Po:return Math.floor((n+9)/10)*Math.floor((e+9)/10)*16;case Lo:return Math.floor((n+11)/12)*Math.floor((e+9)/10)*16;case Do:return Math.floor((n+11)/12)*Math.floor((e+11)/12)*16;case No:case Uo:case Fo:return Math.ceil(n/4)*Math.ceil(e/4)*16;case Oo:case Bo:return Math.ceil(n/4)*Math.ceil(e/4)*8;case ko:case zo:return Math.ceil(n/4)*Math.ceil(e/4)*16}throw new Error(`Unable to determine texture byte length for ${t} format.`)}function Kd(n){switch(n){case dn:case rl:return{byteLength:1,components:1};case Ki:case ol:case Zi:return{byteLength:2,components:1};case ao:case lo:return{byteLength:2,components:4};case Kn:case oo:case fn:return{byteLength:4,components:1};case al:case ll:return{byteLength:4,components:3}}throw new Error(`Unknown texture type ${n}.`)}typeof window<"u"&&(__jarvisThreeMarker?console.warn("WARNING: Multiple instances of Three.js being imported."):__jarvisThreeMarker="180");function Qu(){let n=null,e=!1,t=null,i=null;function s(r,o){t(r,o),i=n.requestAnimationFrame(s)}return{start:function(){e!==!0&&t!==null&&(i=n.requestAnimationFrame(s),e=!0)},stop:function(){n.cancelAnimationFrame(i),e=!1},setAnimationLoop:function(r){t=r},setContext:function(r){n=r}}}function Jd(n){let e=new WeakMap;function t(a,l){let c=a.array,u=a.usage,h=c.byteLength,f=n.createBuffer();n.bindBuffer(l,f),n.bufferData(l,c,u),a.onUploadCallback();let p;if(c instanceof Float32Array)p=n.FLOAT;else if(typeof Float16Array<"u"&&c instanceof Float16Array)p=n.HALF_FLOAT;else if(c instanceof Uint16Array)a.isFloat16BufferAttribute?p=n.HALF_FLOAT:p=n.UNSIGNED_SHORT;else if(c instanceof Int16Array)p=n.SHORT;else if(c instanceof Uint32Array)p=n.UNSIGNED_INT;else if(c instanceof Int32Array)p=n.INT;else if(c instanceof Int8Array)p=n.BYTE;else if(c instanceof Uint8Array)p=n.UNSIGNED_BYTE;else if(c instanceof Uint8ClampedArray)p=n.UNSIGNED_BYTE;else throw new Error("THREE.WebGLAttributes: Unsupported buffer data format: "+c);return{buffer:f,type:p,bytesPerElement:c.BYTES_PER_ELEMENT,version:a.version,size:h}}function i(a,l,c){let u=l.array,h=l.updateRanges;if(n.bindBuffer(c,a),h.length===0)n.bufferSubData(c,0,u);else{h.sort((p,g)=>p.start-g.start);let f=0;for(let p=1;p<h.length;p++){let g=h[f],v=h[p];v.start<=g.start+g.count+1?g.count=Math.max(g.count,v.start+v.count-g.start):(++f,h[f]=v)}h.length=f+1;for(let p=0,g=h.length;p<g;p++){let v=h[p];n.bufferSubData(c,v.start*u.BYTES_PER_ELEMENT,u,v.start,v.count)}l.clearUpdateRanges()}l.onUploadCallback()}function s(a){return a.isInterleavedBufferAttribute&&(a=a.data),e.get(a)}function r(a){a.isInterleavedBufferAttribute&&(a=a.data);let l=e.get(a);l&&(n.deleteBuffer(l.buffer),e.delete(a))}function o(a,l){if(a.isInterleavedBufferAttribute&&(a=a.data),a.isGLBufferAttribute){let u=e.get(a);(!u||u.version<a.version)&&e.set(a,{buffer:a.buffer,type:a.type,bytesPerElement:a.elementSize,version:a.version});return}let c=e.get(a);if(c===void 0)e.set(a,t(a,l));else if(c.version<a.version){if(c.size!==a.array.byteLength)throw new Error("THREE.WebGLAttributes: The size of the buffer attribute's array buffer does not match the original size. Resizing buffer attributes is not supported.");i(c.buffer,a,l),c.version=a.version}}return{get:s,remove:r,update:o}}var $d=`#ifdef USE_ALPHAHASH
	if ( diffuseColor.a < getAlphaHashThreshold( vPosition ) ) discard;
#endif`,Qd=`#ifdef USE_ALPHAHASH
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
#endif`,ef=`#ifdef USE_ALPHAMAP
	diffuseColor.a *= texture2D( alphaMap, vAlphaMapUv ).g;
#endif`,tf=`#ifdef USE_ALPHAMAP
	uniform sampler2D alphaMap;
#endif`,nf=`#ifdef USE_ALPHATEST
	#ifdef ALPHA_TO_COVERAGE
	diffuseColor.a = smoothstep( alphaTest, alphaTest + fwidth( diffuseColor.a ), diffuseColor.a );
	if ( diffuseColor.a == 0.0 ) discard;
	#else
	if ( diffuseColor.a < alphaTest ) discard;
	#endif
#endif`,sf=`#ifdef USE_ALPHATEST
	uniform float alphaTest;
#endif`,rf=`#ifdef USE_AOMAP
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
#endif`,of=`#ifdef USE_AOMAP
	uniform sampler2D aoMap;
	uniform float aoMapIntensity;
#endif`,af=`#ifdef USE_BATCHING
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
#endif`,lf=`#ifdef USE_BATCHING
	mat4 batchingMatrix = getBatchingMatrix( getIndirectIndex( gl_DrawID ) );
#endif`,cf=`vec3 transformed = vec3( position );
#ifdef USE_ALPHAHASH
	vPosition = vec3( position );
#endif`,uf=`vec3 objectNormal = vec3( normal );
#ifdef USE_TANGENT
	vec3 objectTangent = vec3( tangent.xyz );
#endif`,hf=`float G_BlinnPhong_Implicit( ) {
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
} // validated`,df=`#ifdef USE_IRIDESCENCE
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
#endif`,ff=`#ifdef USE_BUMPMAP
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
#endif`,pf=`#if NUM_CLIPPING_PLANES > 0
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
#endif`,mf=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
	uniform vec4 clippingPlanes[ NUM_CLIPPING_PLANES ];
#endif`,gf=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
#endif`,vf=`#if NUM_CLIPPING_PLANES > 0
	vClipPosition = - mvPosition.xyz;
#endif`,yf=`#if defined( USE_COLOR_ALPHA )
	diffuseColor *= vColor;
#elif defined( USE_COLOR )
	diffuseColor.rgb *= vColor;
#endif`,_f=`#if defined( USE_COLOR_ALPHA )
	varying vec4 vColor;
#elif defined( USE_COLOR )
	varying vec3 vColor;
#endif`,xf=`#if defined( USE_COLOR_ALPHA )
	varying vec4 vColor;
#elif defined( USE_COLOR ) || defined( USE_INSTANCING_COLOR ) || defined( USE_BATCHING_COLOR )
	varying vec3 vColor;
#endif`,bf=`#if defined( USE_COLOR_ALPHA )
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
#endif`,Sf=`#define PI 3.141592653589793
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
} // validated`,Mf=`#ifdef ENVMAP_TYPE_CUBE_UV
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
#endif`,wf=`vec3 transformedNormal = objectNormal;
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
#endif`,Ef=`#ifdef USE_DISPLACEMENTMAP
	uniform sampler2D displacementMap;
	uniform float displacementScale;
	uniform float displacementBias;
#endif`,Tf=`#ifdef USE_DISPLACEMENTMAP
	transformed += normalize( objectNormal ) * ( texture2D( displacementMap, vDisplacementMapUv ).x * displacementScale + displacementBias );
#endif`,Af=`#ifdef USE_EMISSIVEMAP
	vec4 emissiveColor = texture2D( emissiveMap, vEmissiveMapUv );
	#ifdef DECODE_VIDEO_TEXTURE_EMISSIVE
		emissiveColor = sRGBTransferEOTF( emissiveColor );
	#endif
	totalEmissiveRadiance *= emissiveColor.rgb;
#endif`,Cf=`#ifdef USE_EMISSIVEMAP
	uniform sampler2D emissiveMap;
#endif`,Rf="gl_FragColor = linearToOutputTexel( gl_FragColor );",If=`vec4 LinearTransferOETF( in vec4 value ) {
	return value;
}
vec4 sRGBTransferEOTF( in vec4 value ) {
	return vec4( mix( pow( value.rgb * 0.9478672986 + vec3( 0.0521327014 ), vec3( 2.4 ) ), value.rgb * 0.0773993808, vec3( lessThanEqual( value.rgb, vec3( 0.04045 ) ) ) ), value.a );
}
vec4 sRGBTransferOETF( in vec4 value ) {
	return vec4( mix( pow( value.rgb, vec3( 0.41666 ) ) * 1.055 - vec3( 0.055 ), value.rgb * 12.92, vec3( lessThanEqual( value.rgb, vec3( 0.0031308 ) ) ) ), value.a );
}`,Pf=`#ifdef USE_ENVMAP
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
#endif`,Lf=`#ifdef USE_ENVMAP
	uniform float envMapIntensity;
	uniform float flipEnvMap;
	uniform mat3 envMapRotation;
	#ifdef ENVMAP_TYPE_CUBE
		uniform samplerCube envMap;
	#else
		uniform sampler2D envMap;
	#endif
	
#endif`,Df=`#ifdef USE_ENVMAP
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
#endif`,Nf=`#ifdef USE_ENVMAP
	#if defined( USE_BUMPMAP ) || defined( USE_NORMALMAP ) || defined( PHONG ) || defined( LAMBERT )
		#define ENV_WORLDPOS
	#endif
	#ifdef ENV_WORLDPOS
		
		varying vec3 vWorldPosition;
	#else
		varying vec3 vReflect;
		uniform float refractionRatio;
	#endif
#endif`,Uf=`#ifdef USE_ENVMAP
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
#endif`,Ff=`#ifdef USE_FOG
	vFogDepth = - mvPosition.z;
#endif`,Of=`#ifdef USE_FOG
	varying float vFogDepth;
#endif`,Bf=`#ifdef USE_FOG
	#ifdef FOG_EXP2
		float fogFactor = 1.0 - exp( - fogDensity * fogDensity * vFogDepth * vFogDepth );
	#else
		float fogFactor = smoothstep( fogNear, fogFar, vFogDepth );
	#endif
	gl_FragColor.rgb = mix( gl_FragColor.rgb, fogColor, fogFactor );
#endif`,kf=`#ifdef USE_FOG
	uniform vec3 fogColor;
	varying float vFogDepth;
	#ifdef FOG_EXP2
		uniform float fogDensity;
	#else
		uniform float fogNear;
		uniform float fogFar;
	#endif
#endif`,zf=`#ifdef USE_GRADIENTMAP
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
}`,Vf=`#ifdef USE_LIGHTMAP
	uniform sampler2D lightMap;
	uniform float lightMapIntensity;
#endif`,Hf=`LambertMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularStrength = specularStrength;`,Gf=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Lambert`,Wf=`uniform bool receiveShadow;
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
#endif`,Xf=`#ifdef USE_ENVMAP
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
#endif`,qf=`ToonMaterial material;
material.diffuseColor = diffuseColor.rgb;`,jf=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Toon`,Yf=`BlinnPhongMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularColor = specular;
material.specularShininess = shininess;
material.specularStrength = specularStrength;`,Kf=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_BlinnPhong`,Zf=`PhysicalMaterial material;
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
#endif`,Jf=`struct PhysicalMaterial {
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
}`,$f=`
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
#endif`,Qf=`#if defined( RE_IndirectDiffuse )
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
#endif`,ep=`#if defined( RE_IndirectDiffuse )
	RE_IndirectDiffuse( irradiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif
#if defined( RE_IndirectSpecular )
	RE_IndirectSpecular( radiance, iblIrradiance, clearcoatRadiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif`,tp=`#if defined( USE_LOGARITHMIC_DEPTH_BUFFER )
	gl_FragDepth = vIsPerspective == 0.0 ? gl_FragCoord.z : log2( vFragDepth ) * logDepthBufFC * 0.5;
#endif`,np=`#if defined( USE_LOGARITHMIC_DEPTH_BUFFER )
	uniform float logDepthBufFC;
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,ip=`#ifdef USE_LOGARITHMIC_DEPTH_BUFFER
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,sp=`#ifdef USE_LOGARITHMIC_DEPTH_BUFFER
	vFragDepth = 1.0 + gl_Position.w;
	vIsPerspective = float( isPerspectiveMatrix( projectionMatrix ) );
#endif`,rp=`#ifdef USE_MAP
	vec4 sampledDiffuseColor = texture2D( map, vMapUv );
	#ifdef DECODE_VIDEO_TEXTURE
		sampledDiffuseColor = sRGBTransferEOTF( sampledDiffuseColor );
	#endif
	diffuseColor *= sampledDiffuseColor;
#endif`,op=`#ifdef USE_MAP
	uniform sampler2D map;
#endif`,ap=`#if defined( USE_MAP ) || defined( USE_ALPHAMAP )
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
#endif`,lp=`#if defined( USE_POINTS_UV )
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
#endif`,cp=`float metalnessFactor = metalness;
#ifdef USE_METALNESSMAP
	vec4 texelMetalness = texture2D( metalnessMap, vMetalnessMapUv );
	metalnessFactor *= texelMetalness.b;
#endif`,up=`#ifdef USE_METALNESSMAP
	uniform sampler2D metalnessMap;
#endif`,hp=`#ifdef USE_INSTANCING_MORPH
	float morphTargetInfluences[ MORPHTARGETS_COUNT ];
	float morphTargetBaseInfluence = texelFetch( morphTexture, ivec2( 0, gl_InstanceID ), 0 ).r;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		morphTargetInfluences[i] =  texelFetch( morphTexture, ivec2( i + 1, gl_InstanceID ), 0 ).r;
	}
#endif`,dp=`#if defined( USE_MORPHCOLORS )
	vColor *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		#if defined( USE_COLOR_ALPHA )
			if ( morphTargetInfluences[ i ] != 0.0 ) vColor += getMorph( gl_VertexID, i, 2 ) * morphTargetInfluences[ i ];
		#elif defined( USE_COLOR )
			if ( morphTargetInfluences[ i ] != 0.0 ) vColor += getMorph( gl_VertexID, i, 2 ).rgb * morphTargetInfluences[ i ];
		#endif
	}
#endif`,fp=`#ifdef USE_MORPHNORMALS
	objectNormal *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) objectNormal += getMorph( gl_VertexID, i, 1 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,pp=`#ifdef USE_MORPHTARGETS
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
#endif`,mp=`#ifdef USE_MORPHTARGETS
	transformed *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) transformed += getMorph( gl_VertexID, i, 0 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,gp=`float faceDirection = gl_FrontFacing ? 1.0 : - 1.0;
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
vec3 nonPerturbedNormal = normal;`,vp=`#ifdef USE_NORMALMAP_OBJECTSPACE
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
#endif`,yp=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,_p=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,xp=`#ifndef FLAT_SHADED
	vNormal = normalize( transformedNormal );
	#ifdef USE_TANGENT
		vTangent = normalize( transformedTangent );
		vBitangent = normalize( cross( vNormal, vTangent ) * tangent.w );
	#endif
#endif`,bp=`#ifdef USE_NORMALMAP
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
#endif`,Sp=`#ifdef USE_CLEARCOAT
	vec3 clearcoatNormal = nonPerturbedNormal;
#endif`,Mp=`#ifdef USE_CLEARCOAT_NORMALMAP
	vec3 clearcoatMapN = texture2D( clearcoatNormalMap, vClearcoatNormalMapUv ).xyz * 2.0 - 1.0;
	clearcoatMapN.xy *= clearcoatNormalScale;
	clearcoatNormal = normalize( tbn2 * clearcoatMapN );
#endif`,wp=`#ifdef USE_CLEARCOATMAP
	uniform sampler2D clearcoatMap;
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	uniform sampler2D clearcoatNormalMap;
	uniform vec2 clearcoatNormalScale;
#endif
#ifdef USE_CLEARCOAT_ROUGHNESSMAP
	uniform sampler2D clearcoatRoughnessMap;
#endif`,Ep=`#ifdef USE_IRIDESCENCEMAP
	uniform sampler2D iridescenceMap;
#endif
#ifdef USE_IRIDESCENCE_THICKNESSMAP
	uniform sampler2D iridescenceThicknessMap;
#endif`,Tp=`#ifdef OPAQUE
diffuseColor.a = 1.0;
#endif
#ifdef USE_TRANSMISSION
diffuseColor.a *= material.transmissionAlpha;
#endif
gl_FragColor = vec4( outgoingLight, diffuseColor.a );`,Ap=`vec3 packNormalToRGB( const in vec3 normal ) {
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
}`,Cp=`#ifdef PREMULTIPLIED_ALPHA
	gl_FragColor.rgb *= gl_FragColor.a;
#endif`,Rp=`vec4 mvPosition = vec4( transformed, 1.0 );
#ifdef USE_BATCHING
	mvPosition = batchingMatrix * mvPosition;
#endif
#ifdef USE_INSTANCING
	mvPosition = instanceMatrix * mvPosition;
#endif
mvPosition = modelViewMatrix * mvPosition;
gl_Position = projectionMatrix * mvPosition;`,Ip=`#ifdef DITHERING
	gl_FragColor.rgb = dithering( gl_FragColor.rgb );
#endif`,Pp=`#ifdef DITHERING
	vec3 dithering( vec3 color ) {
		float grid_position = rand( gl_FragCoord.xy );
		vec3 dither_shift_RGB = vec3( 0.25 / 255.0, -0.25 / 255.0, 0.25 / 255.0 );
		dither_shift_RGB = mix( 2.0 * dither_shift_RGB, -2.0 * dither_shift_RGB, grid_position );
		return color + dither_shift_RGB;
	}
#endif`,Lp=`float roughnessFactor = roughness;
#ifdef USE_ROUGHNESSMAP
	vec4 texelRoughness = texture2D( roughnessMap, vRoughnessMapUv );
	roughnessFactor *= texelRoughness.g;
#endif`,Dp=`#ifdef USE_ROUGHNESSMAP
	uniform sampler2D roughnessMap;
#endif`,Np=`#if NUM_SPOT_LIGHT_COORDS > 0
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
		float depth = unpackRGBAToDepth( texture2D( depths, uv ) );
		#ifdef USE_REVERSED_DEPTH_BUFFER
			return step( depth, compare );
		#else
			return step( compare, depth );
		#endif
	}
	vec2 texture2DDistribution( sampler2D shadow, vec2 uv ) {
		return unpackRGBATo2Half( texture2D( shadow, uv ) );
	}
	float VSMShadow( sampler2D shadow, vec2 uv, float compare ) {
		float occlusion = 1.0;
		vec2 distribution = texture2DDistribution( shadow, uv );
		#ifdef USE_REVERSED_DEPTH_BUFFER
			float hard_shadow = step( distribution.x, compare );
		#else
			float hard_shadow = step( compare, distribution.x );
		#endif
		if ( hard_shadow != 1.0 ) {
			float distance = compare - distribution.x;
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
#endif`,Up=`#if NUM_SPOT_LIGHT_COORDS > 0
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
#endif`,Fp=`#if ( defined( USE_SHADOWMAP ) && ( NUM_DIR_LIGHT_SHADOWS > 0 || NUM_POINT_LIGHT_SHADOWS > 0 ) ) || ( NUM_SPOT_LIGHT_COORDS > 0 )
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
#endif`,Op=`float getShadowMask() {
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
}`,Bp=`#ifdef USE_SKINNING
	mat4 boneMatX = getBoneMatrix( skinIndex.x );
	mat4 boneMatY = getBoneMatrix( skinIndex.y );
	mat4 boneMatZ = getBoneMatrix( skinIndex.z );
	mat4 boneMatW = getBoneMatrix( skinIndex.w );
#endif`,kp=`#ifdef USE_SKINNING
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
#endif`,zp=`#ifdef USE_SKINNING
	vec4 skinVertex = bindMatrix * vec4( transformed, 1.0 );
	vec4 skinned = vec4( 0.0 );
	skinned += boneMatX * skinVertex * skinWeight.x;
	skinned += boneMatY * skinVertex * skinWeight.y;
	skinned += boneMatZ * skinVertex * skinWeight.z;
	skinned += boneMatW * skinVertex * skinWeight.w;
	transformed = ( bindMatrixInverse * skinned ).xyz;
#endif`,Vp=`#ifdef USE_SKINNING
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
#endif`,Hp=`float specularStrength;
#ifdef USE_SPECULARMAP
	vec4 texelSpecular = texture2D( specularMap, vSpecularMapUv );
	specularStrength = texelSpecular.r;
#else
	specularStrength = 1.0;
#endif`,Gp=`#ifdef USE_SPECULARMAP
	uniform sampler2D specularMap;
#endif`,Wp=`#if defined( TONE_MAPPING )
	gl_FragColor.rgb = toneMapping( gl_FragColor.rgb );
#endif`,Xp=`#ifndef saturate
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
vec3 CustomToneMapping( vec3 color ) { return color; }`,qp=`#ifdef USE_TRANSMISSION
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
#endif`,jp=`#ifdef USE_TRANSMISSION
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
#endif`,Yp=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,Kp=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,Zp=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,Jp=`#if defined( USE_ENVMAP ) || defined( DISTANCE ) || defined ( USE_SHADOWMAP ) || defined ( USE_TRANSMISSION ) || NUM_SPOT_LIGHT_COORDS > 0
	vec4 worldPosition = vec4( transformed, 1.0 );
	#ifdef USE_BATCHING
		worldPosition = batchingMatrix * worldPosition;
	#endif
	#ifdef USE_INSTANCING
		worldPosition = instanceMatrix * worldPosition;
	#endif
	worldPosition = modelMatrix * worldPosition;
#endif`,$p=`varying vec2 vUv;
uniform mat3 uvTransform;
void main() {
	vUv = ( uvTransform * vec3( uv, 1 ) ).xy;
	gl_Position = vec4( position.xy, 1.0, 1.0 );
}`,Qp=`uniform sampler2D t2D;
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
}`,em=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,tm=`#ifdef ENVMAP_TYPE_CUBE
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
}`,nm=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,im=`uniform samplerCube tCube;
uniform float tFlip;
uniform float opacity;
varying vec3 vWorldDirection;
void main() {
	vec4 texColor = textureCube( tCube, vec3( tFlip * vWorldDirection.x, vWorldDirection.yz ) );
	gl_FragColor = texColor;
	gl_FragColor.a *= opacity;
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,sm=`#include <common>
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
}`,rm=`#if DEPTH_PACKING == 3200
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
}`,om=`#define DISTANCE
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
}`,am=`#define DISTANCE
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
}`,lm=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
}`,cm=`uniform sampler2D tEquirect;
varying vec3 vWorldDirection;
#include <common>
void main() {
	vec3 direction = normalize( vWorldDirection );
	vec2 sampleUV = equirectUv( direction );
	gl_FragColor = texture2D( tEquirect, sampleUV );
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,um=`uniform float scale;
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
}`,hm=`uniform vec3 diffuse;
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
}`,dm=`#include <common>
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
}`,fm=`uniform vec3 diffuse;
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
}`,pm=`#define LAMBERT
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
}`,mm=`#define LAMBERT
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
}`,gm=`#define MATCAP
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
}`,vm=`#define MATCAP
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
}`,ym=`#define NORMAL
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
}`,_m=`#define NORMAL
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
}`,xm=`#define PHONG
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
}`,bm=`#define PHONG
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
}`,Sm=`#define STANDARD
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
}`,Mm=`#define STANDARD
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
}`,wm=`#define TOON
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
}`,Em=`#define TOON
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
}`,Tm=`uniform float size;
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
}`,Am=`uniform vec3 diffuse;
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
}`,Cm=`#include <common>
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
}`,Rm=`uniform vec3 color;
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
}`,Im=`uniform float rotation;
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
}`,Pm=`uniform vec3 diffuse;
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
}`,Ge={alphahash_fragment:$d,alphahash_pars_fragment:Qd,alphamap_fragment:ef,alphamap_pars_fragment:tf,alphatest_fragment:nf,alphatest_pars_fragment:sf,aomap_fragment:rf,aomap_pars_fragment:of,batching_pars_vertex:af,batching_vertex:lf,begin_vertex:cf,beginnormal_vertex:uf,bsdfs:hf,iridescence_fragment:df,bumpmap_pars_fragment:ff,clipping_planes_fragment:pf,clipping_planes_pars_fragment:mf,clipping_planes_pars_vertex:gf,clipping_planes_vertex:vf,color_fragment:yf,color_pars_fragment:_f,color_pars_vertex:xf,color_vertex:bf,common:Sf,cube_uv_reflection_fragment:Mf,defaultnormal_vertex:wf,displacementmap_pars_vertex:Ef,displacementmap_vertex:Tf,emissivemap_fragment:Af,emissivemap_pars_fragment:Cf,colorspace_fragment:Rf,colorspace_pars_fragment:If,envmap_fragment:Pf,envmap_common_pars_fragment:Lf,envmap_pars_fragment:Df,envmap_pars_vertex:Nf,envmap_physical_pars_fragment:Xf,envmap_vertex:Uf,fog_vertex:Ff,fog_pars_vertex:Of,fog_fragment:Bf,fog_pars_fragment:kf,gradientmap_pars_fragment:zf,lightmap_pars_fragment:Vf,lights_lambert_fragment:Hf,lights_lambert_pars_fragment:Gf,lights_pars_begin:Wf,lights_toon_fragment:qf,lights_toon_pars_fragment:jf,lights_phong_fragment:Yf,lights_phong_pars_fragment:Kf,lights_physical_fragment:Zf,lights_physical_pars_fragment:Jf,lights_fragment_begin:$f,lights_fragment_maps:Qf,lights_fragment_end:ep,logdepthbuf_fragment:tp,logdepthbuf_pars_fragment:np,logdepthbuf_pars_vertex:ip,logdepthbuf_vertex:sp,map_fragment:rp,map_pars_fragment:op,map_particle_fragment:ap,map_particle_pars_fragment:lp,metalnessmap_fragment:cp,metalnessmap_pars_fragment:up,morphinstance_vertex:hp,morphcolor_vertex:dp,morphnormal_vertex:fp,morphtarget_pars_vertex:pp,morphtarget_vertex:mp,normal_fragment_begin:gp,normal_fragment_maps:vp,normal_pars_fragment:yp,normal_pars_vertex:_p,normal_vertex:xp,normalmap_pars_fragment:bp,clearcoat_normal_fragment_begin:Sp,clearcoat_normal_fragment_maps:Mp,clearcoat_pars_fragment:wp,iridescence_pars_fragment:Ep,opaque_fragment:Tp,packing:Ap,premultiplied_alpha_fragment:Cp,project_vertex:Rp,dithering_fragment:Ip,dithering_pars_fragment:Pp,roughnessmap_fragment:Lp,roughnessmap_pars_fragment:Dp,shadowmap_pars_fragment:Np,shadowmap_pars_vertex:Up,shadowmap_vertex:Fp,shadowmask_pars_fragment:Op,skinbase_vertex:Bp,skinning_pars_vertex:kp,skinning_vertex:zp,skinnormal_vertex:Vp,specularmap_fragment:Hp,specularmap_pars_fragment:Gp,tonemapping_fragment:Wp,tonemapping_pars_fragment:Xp,transmission_fragment:qp,transmission_pars_fragment:jp,uv_pars_fragment:Yp,uv_pars_vertex:Kp,uv_vertex:Zp,worldpos_vertex:Jp,background_vert:$p,background_frag:Qp,backgroundCube_vert:em,backgroundCube_frag:tm,cube_vert:nm,cube_frag:im,depth_vert:sm,depth_frag:rm,distanceRGBA_vert:om,distanceRGBA_frag:am,equirect_vert:lm,equirect_frag:cm,linedashed_vert:um,linedashed_frag:hm,meshbasic_vert:dm,meshbasic_frag:fm,meshlambert_vert:pm,meshlambert_frag:mm,meshmatcap_vert:gm,meshmatcap_frag:vm,meshnormal_vert:ym,meshnormal_frag:_m,meshphong_vert:xm,meshphong_frag:bm,meshphysical_vert:Sm,meshphysical_frag:Mm,meshtoon_vert:wm,meshtoon_frag:Em,points_vert:Tm,points_frag:Am,shadow_vert:Cm,shadow_frag:Rm,sprite_vert:Im,sprite_frag:Pm},_e={common:{diffuse:{value:new We(16777215)},opacity:{value:1},map:{value:null},mapTransform:{value:new Ve},alphaMap:{value:null},alphaMapTransform:{value:new Ve},alphaTest:{value:0}},specularmap:{specularMap:{value:null},specularMapTransform:{value:new Ve}},envmap:{envMap:{value:null},envMapRotation:{value:new Ve},flipEnvMap:{value:-1},reflectivity:{value:1},ior:{value:1.5},refractionRatio:{value:.98}},aomap:{aoMap:{value:null},aoMapIntensity:{value:1},aoMapTransform:{value:new Ve}},lightmap:{lightMap:{value:null},lightMapIntensity:{value:1},lightMapTransform:{value:new Ve}},bumpmap:{bumpMap:{value:null},bumpMapTransform:{value:new Ve},bumpScale:{value:1}},normalmap:{normalMap:{value:null},normalMapTransform:{value:new Ve},normalScale:{value:new Qe(1,1)}},displacementmap:{displacementMap:{value:null},displacementMapTransform:{value:new Ve},displacementScale:{value:1},displacementBias:{value:0}},emissivemap:{emissiveMap:{value:null},emissiveMapTransform:{value:new Ve}},metalnessmap:{metalnessMap:{value:null},metalnessMapTransform:{value:new Ve}},roughnessmap:{roughnessMap:{value:null},roughnessMapTransform:{value:new Ve}},gradientmap:{gradientMap:{value:null}},fog:{fogDensity:{value:25e-5},fogNear:{value:1},fogFar:{value:2e3},fogColor:{value:new We(16777215)}},lights:{ambientLightColor:{value:[]},lightProbe:{value:[]},directionalLights:{value:[],properties:{direction:{},color:{}}},directionalLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},directionalShadowMap:{value:[]},directionalShadowMatrix:{value:[]},spotLights:{value:[],properties:{color:{},position:{},direction:{},distance:{},coneCos:{},penumbraCos:{},decay:{}}},spotLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},spotLightMap:{value:[]},spotShadowMap:{value:[]},spotLightMatrix:{value:[]},pointLights:{value:[],properties:{color:{},position:{},decay:{},distance:{}}},pointLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{},shadowCameraNear:{},shadowCameraFar:{}}},pointShadowMap:{value:[]},pointShadowMatrix:{value:[]},hemisphereLights:{value:[],properties:{direction:{},skyColor:{},groundColor:{}}},rectAreaLights:{value:[],properties:{color:{},position:{},width:{},height:{}}},ltc_1:{value:null},ltc_2:{value:null}},points:{diffuse:{value:new We(16777215)},opacity:{value:1},size:{value:1},scale:{value:1},map:{value:null},alphaMap:{value:null},alphaMapTransform:{value:new Ve},alphaTest:{value:0},uvTransform:{value:new Ve}},sprite:{diffuse:{value:new We(16777215)},opacity:{value:1},center:{value:new Qe(.5,.5)},rotation:{value:0},map:{value:null},mapTransform:{value:new Ve},alphaMap:{value:null},alphaMapTransform:{value:new Ve},alphaTest:{value:0}}},pn={basic:{uniforms:wt([_e.common,_e.specularmap,_e.envmap,_e.aomap,_e.lightmap,_e.fog]),vertexShader:Ge.meshbasic_vert,fragmentShader:Ge.meshbasic_frag},lambert:{uniforms:wt([_e.common,_e.specularmap,_e.envmap,_e.aomap,_e.lightmap,_e.emissivemap,_e.bumpmap,_e.normalmap,_e.displacementmap,_e.fog,_e.lights,{emissive:{value:new We(0)}}]),vertexShader:Ge.meshlambert_vert,fragmentShader:Ge.meshlambert_frag},phong:{uniforms:wt([_e.common,_e.specularmap,_e.envmap,_e.aomap,_e.lightmap,_e.emissivemap,_e.bumpmap,_e.normalmap,_e.displacementmap,_e.fog,_e.lights,{emissive:{value:new We(0)},specular:{value:new We(1118481)},shininess:{value:30}}]),vertexShader:Ge.meshphong_vert,fragmentShader:Ge.meshphong_frag},standard:{uniforms:wt([_e.common,_e.envmap,_e.aomap,_e.lightmap,_e.emissivemap,_e.bumpmap,_e.normalmap,_e.displacementmap,_e.roughnessmap,_e.metalnessmap,_e.fog,_e.lights,{emissive:{value:new We(0)},roughness:{value:1},metalness:{value:0},envMapIntensity:{value:1}}]),vertexShader:Ge.meshphysical_vert,fragmentShader:Ge.meshphysical_frag},toon:{uniforms:wt([_e.common,_e.aomap,_e.lightmap,_e.emissivemap,_e.bumpmap,_e.normalmap,_e.displacementmap,_e.gradientmap,_e.fog,_e.lights,{emissive:{value:new We(0)}}]),vertexShader:Ge.meshtoon_vert,fragmentShader:Ge.meshtoon_frag},matcap:{uniforms:wt([_e.common,_e.bumpmap,_e.normalmap,_e.displacementmap,_e.fog,{matcap:{value:null}}]),vertexShader:Ge.meshmatcap_vert,fragmentShader:Ge.meshmatcap_frag},points:{uniforms:wt([_e.points,_e.fog]),vertexShader:Ge.points_vert,fragmentShader:Ge.points_frag},dashed:{uniforms:wt([_e.common,_e.fog,{scale:{value:1},dashSize:{value:1},totalSize:{value:2}}]),vertexShader:Ge.linedashed_vert,fragmentShader:Ge.linedashed_frag},depth:{uniforms:wt([_e.common,_e.displacementmap]),vertexShader:Ge.depth_vert,fragmentShader:Ge.depth_frag},normal:{uniforms:wt([_e.common,_e.bumpmap,_e.normalmap,_e.displacementmap,{opacity:{value:1}}]),vertexShader:Ge.meshnormal_vert,fragmentShader:Ge.meshnormal_frag},sprite:{uniforms:wt([_e.sprite,_e.fog]),vertexShader:Ge.sprite_vert,fragmentShader:Ge.sprite_frag},background:{uniforms:{uvTransform:{value:new Ve},t2D:{value:null},backgroundIntensity:{value:1}},vertexShader:Ge.background_vert,fragmentShader:Ge.background_frag},backgroundCube:{uniforms:{envMap:{value:null},flipEnvMap:{value:-1},backgroundBlurriness:{value:0},backgroundIntensity:{value:1},backgroundRotation:{value:new Ve}},vertexShader:Ge.backgroundCube_vert,fragmentShader:Ge.backgroundCube_frag},cube:{uniforms:{tCube:{value:null},tFlip:{value:-1},opacity:{value:1}},vertexShader:Ge.cube_vert,fragmentShader:Ge.cube_frag},equirect:{uniforms:{tEquirect:{value:null}},vertexShader:Ge.equirect_vert,fragmentShader:Ge.equirect_frag},distanceRGBA:{uniforms:wt([_e.common,_e.displacementmap,{referencePosition:{value:new k},nearDistance:{value:1},farDistance:{value:1e3}}]),vertexShader:Ge.distanceRGBA_vert,fragmentShader:Ge.distanceRGBA_frag},shadow:{uniforms:wt([_e.lights,_e.fog,{color:{value:new We(0)},opacity:{value:1}}]),vertexShader:Ge.shadow_vert,fragmentShader:Ge.shadow_frag}};pn.physical={uniforms:wt([pn.standard.uniforms,{clearcoat:{value:0},clearcoatMap:{value:null},clearcoatMapTransform:{value:new Ve},clearcoatNormalMap:{value:null},clearcoatNormalMapTransform:{value:new Ve},clearcoatNormalScale:{value:new Qe(1,1)},clearcoatRoughness:{value:0},clearcoatRoughnessMap:{value:null},clearcoatRoughnessMapTransform:{value:new Ve},dispersion:{value:0},iridescence:{value:0},iridescenceMap:{value:null},iridescenceMapTransform:{value:new Ve},iridescenceIOR:{value:1.3},iridescenceThicknessMinimum:{value:100},iridescenceThicknessMaximum:{value:400},iridescenceThicknessMap:{value:null},iridescenceThicknessMapTransform:{value:new Ve},sheen:{value:0},sheenColor:{value:new We(0)},sheenColorMap:{value:null},sheenColorMapTransform:{value:new Ve},sheenRoughness:{value:1},sheenRoughnessMap:{value:null},sheenRoughnessMapTransform:{value:new Ve},transmission:{value:0},transmissionMap:{value:null},transmissionMapTransform:{value:new Ve},transmissionSamplerSize:{value:new Qe},transmissionSamplerMap:{value:null},thickness:{value:0},thicknessMap:{value:null},thicknessMapTransform:{value:new Ve},attenuationDistance:{value:0},attenuationColor:{value:new We(0)},specularColor:{value:new We(1,1,1)},specularColorMap:{value:null},specularColorMapTransform:{value:new Ve},specularIntensity:{value:1},specularIntensityMap:{value:null},specularIntensityMapTransform:{value:new Ve},anisotropyVector:{value:new Qe},anisotropyMap:{value:null},anisotropyMapTransform:{value:new Ve}}]),vertexShader:Ge.meshphysical_vert,fragmentShader:Ge.meshphysical_frag};var Vo={r:0,b:0,g:0},vi=new cn,Lm=new mt;function Dm(n,e,t,i,s,r,o){let a=new We(0),l=r===!0?0:1,c,u,h=null,f=0,p=null;function g(w){let x=w.isScene===!0?w.background:null;return x&&x.isTexture&&(x=(w.backgroundBlurriness>0?t:e).get(x)),x}function v(w){let x=!1,E=g(w);E===null?d(a,l):E&&E.isColor&&(d(E,1),x=!0);let T=n.xr.getEnvironmentBlendMode();T==="additive"?i.buffers.color.setClear(0,0,0,1,o):T==="alpha-blend"&&i.buffers.color.setClear(0,0,0,0,o),(n.autoClear||x)&&(i.buffers.depth.setTest(!0),i.buffers.depth.setMask(!0),i.buffers.color.setMask(!0),n.clear(n.autoClearColor,n.autoClearDepth,n.autoClearStencil))}function m(w,x){let E=g(x);E&&(E.isCubeTexture||E.mapping===Bs)?(u===void 0&&(u=new jt(new qi(1,1,1),new rn({name:"BackgroundCubeMaterial",uniforms:gi(pn.backgroundCube.uniforms),vertexShader:pn.backgroundCube.vertexShader,fragmentShader:pn.backgroundCube.fragmentShader,side:Rt,depthTest:!1,depthWrite:!1,fog:!1,allowOverride:!1})),u.geometry.deleteAttribute("normal"),u.geometry.deleteAttribute("uv"),u.onBeforeRender=function(T,R,L){this.matrixWorld.copyPosition(L.matrixWorld)},Object.defineProperty(u.material,"envMap",{get:function(){return this.uniforms.envMap.value}}),s.update(u)),vi.copy(x.backgroundRotation),vi.x*=-1,vi.y*=-1,vi.z*=-1,E.isCubeTexture&&E.isRenderTargetTexture===!1&&(vi.y*=-1,vi.z*=-1),u.material.uniforms.envMap.value=E,u.material.uniforms.flipEnvMap.value=E.isCubeTexture&&E.isRenderTargetTexture===!1?-1:1,u.material.uniforms.backgroundBlurriness.value=x.backgroundBlurriness,u.material.uniforms.backgroundIntensity.value=x.backgroundIntensity,u.material.uniforms.backgroundRotation.value.setFromMatrix4(Lm.makeRotationFromEuler(vi)),u.material.toneMapped=Ke.getTransfer(E.colorSpace)!==$e,(h!==E||f!==E.version||p!==n.toneMapping)&&(u.material.needsUpdate=!0,h=E,f=E.version,p=n.toneMapping),u.layers.enableAll(),w.unshift(u,u.geometry,u.material,0,0,null)):E&&E.isTexture&&(c===void 0&&(c=new jt(new Us(2,2),new rn({name:"BackgroundMaterial",uniforms:gi(pn.background.uniforms),vertexShader:pn.background.vertexShader,fragmentShader:pn.background.fragmentShader,side:En,depthTest:!1,depthWrite:!1,fog:!1,allowOverride:!1})),c.geometry.deleteAttribute("normal"),Object.defineProperty(c.material,"map",{get:function(){return this.uniforms.t2D.value}}),s.update(c)),c.material.uniforms.t2D.value=E,c.material.uniforms.backgroundIntensity.value=x.backgroundIntensity,c.material.toneMapped=Ke.getTransfer(E.colorSpace)!==$e,E.matrixAutoUpdate===!0&&E.updateMatrix(),c.material.uniforms.uvTransform.value.copy(E.matrix),(h!==E||f!==E.version||p!==n.toneMapping)&&(c.material.needsUpdate=!0,h=E,f=E.version,p=n.toneMapping),c.layers.enableAll(),w.unshift(c,c.geometry,c.material,0,0,null))}function d(w,x){w.getRGB(Vo,gl(n)),i.buffers.color.setClear(Vo.r,Vo.g,Vo.b,x,o)}function y(){u!==void 0&&(u.geometry.dispose(),u.material.dispose(),u=void 0),c!==void 0&&(c.geometry.dispose(),c.material.dispose(),c=void 0)}return{getClearColor:function(){return a},setClearColor:function(w,x=1){a.set(w),l=x,d(a,l)},getClearAlpha:function(){return l},setClearAlpha:function(w){l=w,d(a,l)},render:v,addToRenderList:m,dispose:y}}function Nm(n,e){let t=n.getParameter(n.MAX_VERTEX_ATTRIBS),i={},s=f(null),r=s,o=!1;function a(M,I,U,B,W){let V=!1,q=h(B,U,I);r!==q&&(r=q,c(r.object)),V=p(M,B,U,W),V&&g(M,B,U,W),W!==null&&e.update(W,n.ELEMENT_ARRAY_BUFFER),(V||o)&&(o=!1,x(M,I,U,B),W!==null&&n.bindBuffer(n.ELEMENT_ARRAY_BUFFER,e.get(W).buffer))}function l(){return n.createVertexArray()}function c(M){return n.bindVertexArray(M)}function u(M){return n.deleteVertexArray(M)}function h(M,I,U){let B=U.wireframe===!0,W=i[M.id];W===void 0&&(W={},i[M.id]=W);let V=W[I.id];V===void 0&&(V={},W[I.id]=V);let q=V[B];return q===void 0&&(q=f(l()),V[B]=q),q}function f(M){let I=[],U=[],B=[];for(let W=0;W<t;W++)I[W]=0,U[W]=0,B[W]=0;return{geometry:null,program:null,wireframe:!1,newAttributes:I,enabledAttributes:U,attributeDivisors:B,object:M,attributes:{},index:null}}function p(M,I,U,B){let W=r.attributes,V=I.attributes,q=0,Q=U.getAttributes();for(let H in Q)if(Q[H].location>=0){let he=W[H],j=V[H];if(j===void 0&&(H==="instanceMatrix"&&M.instanceMatrix&&(j=M.instanceMatrix),H==="instanceColor"&&M.instanceColor&&(j=M.instanceColor)),he===void 0||he.attribute!==j||j&&he.data!==j.data)return!0;q++}return r.attributesNum!==q||r.index!==B}function g(M,I,U,B){let W={},V=I.attributes,q=0,Q=U.getAttributes();for(let H in Q)if(Q[H].location>=0){let he=V[H];he===void 0&&(H==="instanceMatrix"&&M.instanceMatrix&&(he=M.instanceMatrix),H==="instanceColor"&&M.instanceColor&&(he=M.instanceColor));let j={};j.attribute=he,he&&he.data&&(j.data=he.data),W[H]=j,q++}r.attributes=W,r.attributesNum=q,r.index=B}function v(){let M=r.newAttributes;for(let I=0,U=M.length;I<U;I++)M[I]=0}function m(M){d(M,0)}function d(M,I){let U=r.newAttributes,B=r.enabledAttributes,W=r.attributeDivisors;U[M]=1,B[M]===0&&(n.enableVertexAttribArray(M),B[M]=1),W[M]!==I&&(n.vertexAttribDivisor(M,I),W[M]=I)}function y(){let M=r.newAttributes,I=r.enabledAttributes;for(let U=0,B=I.length;U<B;U++)I[U]!==M[U]&&(n.disableVertexAttribArray(U),I[U]=0)}function w(M,I,U,B,W,V,q){q===!0?n.vertexAttribIPointer(M,I,U,W,V):n.vertexAttribPointer(M,I,U,B,W,V)}function x(M,I,U,B){v();let W=B.attributes,V=U.getAttributes(),q=I.defaultAttributeValues;for(let Q in V){let H=V[Q];if(H.location>=0){let re=W[Q];if(re===void 0&&(Q==="instanceMatrix"&&M.instanceMatrix&&(re=M.instanceMatrix),Q==="instanceColor"&&M.instanceColor&&(re=M.instanceColor)),re!==void 0){let he=re.normalized,j=re.itemSize,ne=e.get(re);if(ne===void 0)continue;let pe=ne.buffer,ce=ne.type,ie=ne.bytesPerElement,z=ce===n.INT||ce===n.UNSIGNED_INT||re.gpuType===oo;if(re.isInterleavedBufferAttribute){let Y=re.data,O=Y.stride,ue=re.offset;if(Y.isInstancedInterleavedBuffer){for(let ye=0;ye<H.locationSize;ye++)d(H.location+ye,Y.meshPerAttribute);M.isInstancedMesh!==!0&&B._maxInstanceCount===void 0&&(B._maxInstanceCount=Y.meshPerAttribute*Y.count)}else for(let ye=0;ye<H.locationSize;ye++)m(H.location+ye);n.bindBuffer(n.ARRAY_BUFFER,pe);for(let ye=0;ye<H.locationSize;ye++)w(H.location+ye,j/H.locationSize,ce,he,O*ie,(ue+j/H.locationSize*ye)*ie,z)}else{if(re.isInstancedBufferAttribute){for(let Y=0;Y<H.locationSize;Y++)d(H.location+Y,re.meshPerAttribute);M.isInstancedMesh!==!0&&B._maxInstanceCount===void 0&&(B._maxInstanceCount=re.meshPerAttribute*re.count)}else for(let Y=0;Y<H.locationSize;Y++)m(H.location+Y);n.bindBuffer(n.ARRAY_BUFFER,pe);for(let Y=0;Y<H.locationSize;Y++)w(H.location+Y,j/H.locationSize,ce,he,j*ie,j/H.locationSize*Y*ie,z)}}else if(q!==void 0){let he=q[Q];if(he!==void 0)switch(he.length){case 2:n.vertexAttrib2fv(H.location,he);break;case 3:n.vertexAttrib3fv(H.location,he);break;case 4:n.vertexAttrib4fv(H.location,he);break;default:n.vertexAttrib1fv(H.location,he)}}}}y()}function E(){L();for(let M in i){let I=i[M];for(let U in I){let B=I[U];for(let W in B)u(B[W].object),delete B[W];delete I[U]}delete i[M]}}function T(M){if(i[M.id]===void 0)return;let I=i[M.id];for(let U in I){let B=I[U];for(let W in B)u(B[W].object),delete B[W];delete I[U]}delete i[M.id]}function R(M){for(let I in i){let U=i[I];if(U[M.id]===void 0)continue;let B=U[M.id];for(let W in B)u(B[W].object),delete B[W];delete U[M.id]}}function L(){b(),o=!0,r!==s&&(r=s,c(r.object))}function b(){s.geometry=null,s.program=null,s.wireframe=!1}return{setup:a,reset:L,resetDefaultState:b,dispose:E,releaseStatesOfGeometry:T,releaseStatesOfProgram:R,initAttributes:v,enableAttribute:m,disableUnusedAttributes:y}}function Um(n,e,t){let i;function s(c){i=c}function r(c,u){n.drawArrays(i,c,u),t.update(u,i,1)}function o(c,u,h){h!==0&&(n.drawArraysInstanced(i,c,u,h),t.update(u,i,h))}function a(c,u,h){if(h===0)return;e.get("WEBGL_multi_draw").multiDrawArraysWEBGL(i,c,0,u,0,h);let p=0;for(let g=0;g<h;g++)p+=u[g];t.update(p,i,1)}function l(c,u,h,f){if(h===0)return;let p=e.get("WEBGL_multi_draw");if(p===null)for(let g=0;g<c.length;g++)o(c[g],u[g],f[g]);else{p.multiDrawArraysInstancedWEBGL(i,c,0,u,0,f,0,h);let g=0;for(let v=0;v<h;v++)g+=u[v]*f[v];t.update(g,i,1)}}this.setMode=s,this.render=r,this.renderInstances=o,this.renderMultiDraw=a,this.renderMultiDrawInstances=l}function Fm(n,e,t,i){let s;function r(){if(s!==void 0)return s;if(e.has("EXT_texture_filter_anisotropic")===!0){let R=e.get("EXT_texture_filter_anisotropic");s=n.getParameter(R.MAX_TEXTURE_MAX_ANISOTROPY_EXT)}else s=0;return s}function o(R){return!(R!==Yt&&i.convert(R)!==n.getParameter(n.IMPLEMENTATION_COLOR_READ_FORMAT))}function a(R){let L=R===Zi&&(e.has("EXT_color_buffer_half_float")||e.has("EXT_color_buffer_float"));return!(R!==dn&&i.convert(R)!==n.getParameter(n.IMPLEMENTATION_COLOR_READ_TYPE)&&R!==fn&&!L)}function l(R){if(R==="highp"){if(n.getShaderPrecisionFormat(n.VERTEX_SHADER,n.HIGH_FLOAT).precision>0&&n.getShaderPrecisionFormat(n.FRAGMENT_SHADER,n.HIGH_FLOAT).precision>0)return"highp";R="mediump"}return R==="mediump"&&n.getShaderPrecisionFormat(n.VERTEX_SHADER,n.MEDIUM_FLOAT).precision>0&&n.getShaderPrecisionFormat(n.FRAGMENT_SHADER,n.MEDIUM_FLOAT).precision>0?"mediump":"lowp"}let c=t.precision!==void 0?t.precision:"highp",u=l(c);u!==c&&(console.warn("THREE.WebGLRenderer:",c,"not supported, using",u,"instead."),c=u);let h=t.logarithmicDepthBuffer===!0,f=t.reversedDepthBuffer===!0&&e.has("EXT_clip_control"),p=n.getParameter(n.MAX_TEXTURE_IMAGE_UNITS),g=n.getParameter(n.MAX_VERTEX_TEXTURE_IMAGE_UNITS),v=n.getParameter(n.MAX_TEXTURE_SIZE),m=n.getParameter(n.MAX_CUBE_MAP_TEXTURE_SIZE),d=n.getParameter(n.MAX_VERTEX_ATTRIBS),y=n.getParameter(n.MAX_VERTEX_UNIFORM_VECTORS),w=n.getParameter(n.MAX_VARYING_VECTORS),x=n.getParameter(n.MAX_FRAGMENT_UNIFORM_VECTORS),E=g>0,T=n.getParameter(n.MAX_SAMPLES);return{isWebGL2:!0,getMaxAnisotropy:r,getMaxPrecision:l,textureFormatReadable:o,textureTypeReadable:a,precision:c,logarithmicDepthBuffer:h,reversedDepthBuffer:f,maxTextures:p,maxVertexTextures:g,maxTextureSize:v,maxCubemapSize:m,maxAttributes:d,maxVertexUniforms:y,maxVaryings:w,maxFragmentUniforms:x,vertexTextures:E,maxSamples:T}}function Om(n){let e=this,t=null,i=0,s=!1,r=!1,o=new an,a=new Ve,l={value:null,needsUpdate:!1};this.uniform=l,this.numPlanes=0,this.numIntersection=0,this.init=function(h,f){let p=h.length!==0||f||i!==0||s;return s=f,i=h.length,p},this.beginShadows=function(){r=!0,u(null)},this.endShadows=function(){r=!1},this.setGlobalState=function(h,f){t=u(h,f,0)},this.setState=function(h,f,p){let g=h.clippingPlanes,v=h.clipIntersection,m=h.clipShadows,d=n.get(h);if(!s||g===null||g.length===0||r&&!m)r?u(null):c();else{let y=r?0:i,w=y*4,x=d.clippingState||null;l.value=x,x=u(g,f,w,p);for(let E=0;E!==w;++E)x[E]=t[E];d.clippingState=x,this.numIntersection=v?this.numPlanes:0,this.numPlanes+=y}};function c(){l.value!==t&&(l.value=t,l.needsUpdate=i>0),e.numPlanes=i,e.numIntersection=0}function u(h,f,p,g){let v=h!==null?h.length:0,m=null;if(v!==0){if(m=l.value,g!==!0||m===null){let d=p+v*4,y=f.matrixWorldInverse;a.getNormalMatrix(y),(m===null||m.length<d)&&(m=new Float32Array(d));for(let w=0,x=p;w!==v;++w,x+=4)o.copy(h[w]).applyMatrix4(y,a),o.normal.toArray(m,x),m[x+3]=o.constant}l.value=m,l.needsUpdate=!0}return e.numPlanes=v,e.numIntersection=0,m}}function Bm(n){let e=new WeakMap;function t(o,a){return a===io?o.mapping=pi:a===so&&(o.mapping=mi),o}function i(o){if(o&&o.isTexture){let a=o.mapping;if(a===io||a===so)if(e.has(o)){let l=e.get(o).texture;return t(l,o.mapping)}else{let l=o.image;if(l&&l.height>0){let c=new Dr(l.height);return c.fromEquirectangularTexture(n,o),e.set(o,c),o.addEventListener("dispose",s),t(c.texture,o.mapping)}else return null}}return o}function s(o){let a=o.target;a.removeEventListener("dispose",s);let l=e.get(a);l!==void 0&&(e.delete(a),l.dispose())}function r(){e=new WeakMap}return{get:i,dispose:r}}var es=4,Iu=[.125,.215,.35,.446,.526,.582],xi=20,xl=new Yr,Pu=new We,bl=null,Sl=0,Ml=0,wl=!1,_i=(1+Math.sqrt(5))/2,Qi=1/_i,Lu=[new k(-_i,Qi,0),new k(_i,Qi,0),new k(-Qi,0,_i),new k(Qi,0,_i),new k(0,_i,-Qi),new k(0,_i,Qi),new k(-1,1,-1),new k(1,1,-1),new k(-1,1,1),new k(1,1,1)],km=new k,Wo=class{constructor(e){this._renderer=e,this._pingPongRenderTarget=null,this._lodMax=0,this._cubeSize=0,this._lodPlanes=[],this._sizeLods=[],this._sigmas=[],this._blurMaterial=null,this._cubemapMaterial=null,this._equirectMaterial=null,this._compileMaterial(this._blurMaterial)}fromScene(e,t=0,i=.1,s=100,r={}){let{size:o=256,position:a=km}=r;bl=this._renderer.getRenderTarget(),Sl=this._renderer.getActiveCubeFace(),Ml=this._renderer.getActiveMipmapLevel(),wl=this._renderer.xr.enabled,this._renderer.xr.enabled=!1,this._setSize(o);let l=this._allocateTargets();return l.depthBuffer=!0,this._sceneToCubeUV(e,i,s,l,a),t>0&&this._blur(l,0,0,t),this._applyPMREM(l),this._cleanup(l),l}fromEquirectangular(e,t=null){return this._fromTexture(e,t)}fromCubemap(e,t=null){return this._fromTexture(e,t)}compileCubemapShader(){this._cubemapMaterial===null&&(this._cubemapMaterial=Uu(),this._compileMaterial(this._cubemapMaterial))}compileEquirectangularShader(){this._equirectMaterial===null&&(this._equirectMaterial=Nu(),this._compileMaterial(this._equirectMaterial))}dispose(){this._dispose(),this._cubemapMaterial!==null&&this._cubemapMaterial.dispose(),this._equirectMaterial!==null&&this._equirectMaterial.dispose()}_setSize(e){this._lodMax=Math.floor(Math.log2(e)),this._cubeSize=Math.pow(2,this._lodMax)}_dispose(){this._blurMaterial!==null&&this._blurMaterial.dispose(),this._pingPongRenderTarget!==null&&this._pingPongRenderTarget.dispose();for(let e=0;e<this._lodPlanes.length;e++)this._lodPlanes[e].dispose()}_cleanup(e){this._renderer.setRenderTarget(bl,Sl,Ml),this._renderer.xr.enabled=wl,e.scissorTest=!1,Ho(e,0,0,e.width,e.height)}_fromTexture(e,t){e.mapping===pi||e.mapping===mi?this._setSize(e.image.length===0?16:e.image[0].width||e.image[0].image.width):this._setSize(e.image.width/4),bl=this._renderer.getRenderTarget(),Sl=this._renderer.getActiveCubeFace(),Ml=this._renderer.getActiveMipmapLevel(),wl=this._renderer.xr.enabled,this._renderer.xr.enabled=!1;let i=t||this._allocateTargets();return this._textureToCubeUV(e,i),this._applyPMREM(i),this._cleanup(i),i}_allocateTargets(){let e=3*Math.max(this._cubeSize,112),t=4*this._cubeSize,i={magFilter:nn,minFilter:nn,generateMipmaps:!1,type:Zi,format:Yt,colorSpace:hi,depthBuffer:!1},s=Du(e,t,i);if(this._pingPongRenderTarget===null||this._pingPongRenderTarget.width!==e||this._pingPongRenderTarget.height!==t){this._pingPongRenderTarget!==null&&this._dispose(),this._pingPongRenderTarget=Du(e,t,i);let{_lodMax:r}=this;({sizeLods:this._sizeLods,lodPlanes:this._lodPlanes,sigmas:this._sigmas}=zm(r)),this._blurMaterial=Vm(r,e,t)}return s}_compileMaterial(e){let t=new jt(this._lodPlanes[0],e);this._renderer.compile(t,xl)}_sceneToCubeUV(e,t,i,s,r){let l=new Mt(90,1,t,i),c=[1,-1,1,1,1,1],u=[1,1,1,-1,-1,-1],h=this._renderer,f=h.autoClear,p=h.toneMapping;h.getClearColor(Pu),h.toneMapping=Rn,h.autoClear=!1,h.state.buffers.depth.getReversed()&&(h.setRenderTarget(s),h.clearDepth(),h.setRenderTarget(null));let v=new Es({name:"PMREM.Background",side:Rt,depthWrite:!1,depthTest:!1}),m=new jt(new qi,v),d=!1,y=e.background;y?y.isColor&&(v.color.copy(y),e.background=null,d=!0):(v.color.copy(Pu),d=!0);for(let w=0;w<6;w++){let x=w%3;x===0?(l.up.set(0,c[w],0),l.position.set(r.x,r.y,r.z),l.lookAt(r.x+u[w],r.y,r.z)):x===1?(l.up.set(0,0,c[w]),l.position.set(r.x,r.y,r.z),l.lookAt(r.x,r.y+u[w],r.z)):(l.up.set(0,c[w],0),l.position.set(r.x,r.y,r.z),l.lookAt(r.x,r.y,r.z+u[w]));let E=this._cubeSize;Ho(s,x*E,w>2?E:0,E,E),h.setRenderTarget(s),d&&h.render(m,l),h.render(e,l)}m.geometry.dispose(),m.material.dispose(),h.toneMapping=p,h.autoClear=f,e.background=y}_textureToCubeUV(e,t){let i=this._renderer,s=e.mapping===pi||e.mapping===mi;s?(this._cubemapMaterial===null&&(this._cubemapMaterial=Uu()),this._cubemapMaterial.uniforms.flipEnvMap.value=e.isRenderTargetTexture===!1?-1:1):this._equirectMaterial===null&&(this._equirectMaterial=Nu());let r=s?this._cubemapMaterial:this._equirectMaterial,o=new jt(this._lodPlanes[0],r),a=r.uniforms;a.envMap.value=e;let l=this._cubeSize;Ho(t,0,0,3*l,2*l),i.setRenderTarget(t),i.render(o,xl)}_applyPMREM(e){let t=this._renderer,i=t.autoClear;t.autoClear=!1;let s=this._lodPlanes.length;for(let r=1;r<s;r++){let o=Math.sqrt(this._sigmas[r]*this._sigmas[r]-this._sigmas[r-1]*this._sigmas[r-1]),a=Lu[(s-r-1)%Lu.length];this._blur(e,r-1,r,o,a)}t.autoClear=i}_blur(e,t,i,s,r){let o=this._pingPongRenderTarget;this._halfBlur(e,o,t,i,s,"latitudinal",r),this._halfBlur(o,e,i,i,s,"longitudinal",r)}_halfBlur(e,t,i,s,r,o,a){let l=this._renderer,c=this._blurMaterial;o!=="latitudinal"&&o!=="longitudinal"&&console.error("blur direction must be either latitudinal or longitudinal!");let u=3,h=new jt(this._lodPlanes[s],c),f=c.uniforms,p=this._sizeLods[i]-1,g=isFinite(r)?Math.PI/(2*p):2*Math.PI/(2*xi-1),v=r/g,m=isFinite(r)?1+Math.floor(u*v):xi;m>xi&&console.warn(`sigmaRadians, ${r}, is too large and will clip, as it requested ${m} samples when the maximum is set to ${xi}`);let d=[],y=0;for(let R=0;R<xi;++R){let L=R/v,b=Math.exp(-L*L/2);d.push(b),R===0?y+=b:R<m&&(y+=2*b)}for(let R=0;R<d.length;R++)d[R]=d[R]/y;f.envMap.value=e.texture,f.samples.value=m,f.weights.value=d,f.latitudinal.value=o==="latitudinal",a&&(f.poleAxis.value=a);let{_lodMax:w}=this;f.dTheta.value=g,f.mipInt.value=w-i;let x=this._sizeLods[s],E=3*x*(s>w-es?s-w+es:0),T=4*(this._cubeSize-x);Ho(t,E,T,3*x,2*x),l.setRenderTarget(t),l.render(h,xl)}};function zm(n){let e=[],t=[],i=[],s=n,r=n-es+1+Iu.length;for(let o=0;o<r;o++){let a=Math.pow(2,s);t.push(a);let l=1/a;o>n-es?l=Iu[o-n+es-1]:o===0&&(l=0),i.push(l);let c=1/(a-2),u=-c,h=1+c,f=[u,u,h,u,h,h,u,u,h,h,u,h],p=6,g=6,v=3,m=2,d=1,y=new Float32Array(v*g*p),w=new Float32Array(m*g*p),x=new Float32Array(d*g*p);for(let T=0;T<p;T++){let R=T%3*2/3-1,L=T>2?0:-1,b=[R,L,0,R+2/3,L,0,R+2/3,L+1,0,R,L,0,R+2/3,L+1,0,R,L+1,0];y.set(b,v*g*T),w.set(f,m*g*T);let M=[T,T,T,T,T,T];x.set(M,d*g*T)}let E=new sn;E.setAttribute("position",new kt(y,v)),E.setAttribute("uv",new kt(w,m)),E.setAttribute("faceIndex",new kt(x,d)),e.push(E),s>es&&s--}return{lodPlanes:e,sizeLods:t,sigmas:i}}function Du(n,e,t){let i=new ln(n,e,t);return i.texture.mapping=Bs,i.texture.name="PMREM.cubeUv",i.scissorTest=!0,i}function Ho(n,e,t,i,s){n.viewport.set(e,t,i,s),n.scissor.set(e,t,i,s)}function Vm(n,e,t){let i=new Float32Array(xi),s=new k(0,1,0);return new rn({name:"SphericalGaussianBlur",defines:{n:xi,CUBEUV_TEXEL_WIDTH:1/e,CUBEUV_TEXEL_HEIGHT:1/t,CUBEUV_MAX_MIP:`${n}.0`},uniforms:{envMap:{value:null},samples:{value:1},weights:{value:i},latitudinal:{value:!1},dTheta:{value:0},mipInt:{value:0},poleAxis:{value:s}},vertexShader:Nl(),fragmentShader:`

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
		`,blending:Cn,depthTest:!1,depthWrite:!1})}function Nu(){return new rn({name:"EquirectangularToCubeUV",uniforms:{envMap:{value:null}},vertexShader:Nl(),fragmentShader:`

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
		`,blending:Cn,depthTest:!1,depthWrite:!1})}function Uu(){return new rn({name:"CubemapToCubeUV",uniforms:{envMap:{value:null},flipEnvMap:{value:-1}},vertexShader:Nl(),fragmentShader:`

			precision mediump float;
			precision mediump int;

			uniform float flipEnvMap;

			varying vec3 vOutputDirection;

			uniform samplerCube envMap;

			void main() {

				gl_FragColor = textureCube( envMap, vec3( flipEnvMap * vOutputDirection.x, vOutputDirection.yz ) );

			}
		`,blending:Cn,depthTest:!1,depthWrite:!1})}function Nl(){return`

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
	`}function Hm(n){let e=new WeakMap,t=null;function i(a){if(a&&a.isTexture){let l=a.mapping,c=l===io||l===so,u=l===pi||l===mi;if(c||u){let h=e.get(a),f=h!==void 0?h.texture.pmremVersion:0;if(a.isRenderTargetTexture&&a.pmremVersion!==f)return t===null&&(t=new Wo(n)),h=c?t.fromEquirectangular(a,h):t.fromCubemap(a,h),h.texture.pmremVersion=a.pmremVersion,e.set(a,h),h.texture;if(h!==void 0)return h.texture;{let p=a.image;return c&&p&&p.height>0||u&&p&&s(p)?(t===null&&(t=new Wo(n)),h=c?t.fromEquirectangular(a):t.fromCubemap(a),h.texture.pmremVersion=a.pmremVersion,e.set(a,h),a.addEventListener("dispose",r),h.texture):null}}}return a}function s(a){let l=0,c=6;for(let u=0;u<c;u++)a[u]!==void 0&&l++;return l===c}function r(a){let l=a.target;l.removeEventListener("dispose",r);let c=e.get(l);c!==void 0&&(e.delete(l),c.dispose())}function o(){e=new WeakMap,t!==null&&(t.dispose(),t=null)}return{get:i,dispose:o}}function Gm(n){let e={};function t(i){if(e[i]!==void 0)return e[i];let s;switch(i){case"WEBGL_depth_texture":s=n.getExtension("WEBGL_depth_texture")||n.getExtension("MOZ_WEBGL_depth_texture")||n.getExtension("WEBKIT_WEBGL_depth_texture");break;case"EXT_texture_filter_anisotropic":s=n.getExtension("EXT_texture_filter_anisotropic")||n.getExtension("MOZ_EXT_texture_filter_anisotropic")||n.getExtension("WEBKIT_EXT_texture_filter_anisotropic");break;case"WEBGL_compressed_texture_s3tc":s=n.getExtension("WEBGL_compressed_texture_s3tc")||n.getExtension("MOZ_WEBGL_compressed_texture_s3tc")||n.getExtension("WEBKIT_WEBGL_compressed_texture_s3tc");break;case"WEBGL_compressed_texture_pvrtc":s=n.getExtension("WEBGL_compressed_texture_pvrtc")||n.getExtension("WEBKIT_WEBGL_compressed_texture_pvrtc");break;default:s=n.getExtension(i)}return e[i]=s,s}return{has:function(i){return t(i)!==null},init:function(){t("EXT_color_buffer_float"),t("WEBGL_clip_cull_distance"),t("OES_texture_float_linear"),t("EXT_color_buffer_half_float"),t("WEBGL_multisampled_render_to_texture"),t("WEBGL_render_shared_exponent")},get:function(i){let s=t(i);return s===null&&Wi("THREE.WebGLRenderer: "+i+" extension not supported."),s}}}function Wm(n,e,t,i){let s={},r=new WeakMap;function o(h){let f=h.target;f.index!==null&&e.remove(f.index);for(let g in f.attributes)e.remove(f.attributes[g]);f.removeEventListener("dispose",o),delete s[f.id];let p=r.get(f);p&&(e.remove(p),r.delete(f)),i.releaseStatesOfGeometry(f),f.isInstancedBufferGeometry===!0&&delete f._maxInstanceCount,t.memory.geometries--}function a(h,f){return s[f.id]===!0||(f.addEventListener("dispose",o),s[f.id]=!0,t.memory.geometries++),f}function l(h){let f=h.attributes;for(let p in f)e.update(f[p],n.ARRAY_BUFFER)}function c(h){let f=[],p=h.index,g=h.attributes.position,v=0;if(p!==null){let y=p.array;v=p.version;for(let w=0,x=y.length;w<x;w+=3){let E=y[w+0],T=y[w+1],R=y[w+2];f.push(E,T,T,R,R,E)}}else if(g!==void 0){let y=g.array;v=g.version;for(let w=0,x=y.length/3-1;w<x;w+=3){let E=w+0,T=w+1,R=w+2;f.push(E,T,T,R,R,E)}}else return;let m=new(ml(f)?As:Ts)(f,1);m.version=v;let d=r.get(h);d&&e.remove(d),r.set(h,m)}function u(h){let f=r.get(h);if(f){let p=h.index;p!==null&&f.version<p.version&&c(h)}else c(h);return r.get(h)}return{get:a,update:l,getWireframeAttribute:u}}function Xm(n,e,t){let i;function s(f){i=f}let r,o;function a(f){r=f.type,o=f.bytesPerElement}function l(f,p){n.drawElements(i,p,r,f*o),t.update(p,i,1)}function c(f,p,g){g!==0&&(n.drawElementsInstanced(i,p,r,f*o,g),t.update(p,i,g))}function u(f,p,g){if(g===0)return;e.get("WEBGL_multi_draw").multiDrawElementsWEBGL(i,p,0,r,f,0,g);let m=0;for(let d=0;d<g;d++)m+=p[d];t.update(m,i,1)}function h(f,p,g,v){if(g===0)return;let m=e.get("WEBGL_multi_draw");if(m===null)for(let d=0;d<f.length;d++)c(f[d]/o,p[d],v[d]);else{m.multiDrawElementsInstancedWEBGL(i,p,0,r,f,0,v,0,g);let d=0;for(let y=0;y<g;y++)d+=p[y]*v[y];t.update(d,i,1)}}this.setMode=s,this.setIndex=a,this.render=l,this.renderInstances=c,this.renderMultiDraw=u,this.renderMultiDrawInstances=h}function qm(n){let e={geometries:0,textures:0},t={frame:0,calls:0,triangles:0,points:0,lines:0};function i(r,o,a){switch(t.calls++,o){case n.TRIANGLES:t.triangles+=a*(r/3);break;case n.LINES:t.lines+=a*(r/2);break;case n.LINE_STRIP:t.lines+=a*(r-1);break;case n.LINE_LOOP:t.lines+=a*r;break;case n.POINTS:t.points+=a*r;break;default:console.error("THREE.WebGLInfo: Unknown draw mode:",o);break}}function s(){t.calls=0,t.triangles=0,t.points=0,t.lines=0}return{memory:e,render:t,programs:null,autoReset:!0,reset:s,update:i}}function jm(n,e,t){let i=new WeakMap,s=new ft;function r(o,a,l){let c=o.morphTargetInfluences,u=a.morphAttributes.position||a.morphAttributes.normal||a.morphAttributes.color,h=u!==void 0?u.length:0,f=i.get(a);if(f===void 0||f.count!==h){let b=function(){R.dispose(),i.delete(a),a.removeEventListener("dispose",b)};f!==void 0&&f.texture.dispose();let p=a.morphAttributes.position!==void 0,g=a.morphAttributes.normal!==void 0,v=a.morphAttributes.color!==void 0,m=a.morphAttributes.position||[],d=a.morphAttributes.normal||[],y=a.morphAttributes.color||[],w=0;p===!0&&(w=1),g===!0&&(w=2),v===!0&&(w=3);let x=a.attributes.position.count*w,E=1;x>e.maxTextureSize&&(E=Math.ceil(x/e.maxTextureSize),x=e.maxTextureSize);let T=new Float32Array(x*E*4*h),R=new Ss(T,x,E,h);R.type=fn,R.needsUpdate=!0;let L=w*4;for(let M=0;M<h;M++){let I=m[M],U=d[M],B=y[M],W=x*E*4*M;for(let V=0;V<I.count;V++){let q=V*L;p===!0&&(s.fromBufferAttribute(I,V),T[W+q+0]=s.x,T[W+q+1]=s.y,T[W+q+2]=s.z,T[W+q+3]=0),g===!0&&(s.fromBufferAttribute(U,V),T[W+q+4]=s.x,T[W+q+5]=s.y,T[W+q+6]=s.z,T[W+q+7]=0),v===!0&&(s.fromBufferAttribute(B,V),T[W+q+8]=s.x,T[W+q+9]=s.y,T[W+q+10]=s.z,T[W+q+11]=B.itemSize===4?s.w:1)}}f={count:h,texture:R,size:new Qe(x,E)},i.set(a,f),a.addEventListener("dispose",b)}if(o.isInstancedMesh===!0&&o.morphTexture!==null)l.getUniforms().setValue(n,"morphTexture",o.morphTexture,t);else{let p=0;for(let v=0;v<c.length;v++)p+=c[v];let g=a.morphTargetsRelative?1:1-p;l.getUniforms().setValue(n,"morphTargetBaseInfluence",g),l.getUniforms().setValue(n,"morphTargetInfluences",c)}l.getUniforms().setValue(n,"morphTargetsTexture",f.texture,t),l.getUniforms().setValue(n,"morphTargetsTextureSize",f.size)}return{update:r}}function Ym(n,e,t,i){let s=new WeakMap;function r(l){let c=i.render.frame,u=l.geometry,h=e.get(l,u);if(s.get(h)!==c&&(e.update(h),s.set(h,c)),l.isInstancedMesh&&(l.hasEventListener("dispose",a)===!1&&l.addEventListener("dispose",a),s.get(l)!==c&&(t.update(l.instanceMatrix,n.ARRAY_BUFFER),l.instanceColor!==null&&t.update(l.instanceColor,n.ARRAY_BUFFER),s.set(l,c))),l.isSkinnedMesh){let f=l.skeleton;s.get(f)!==c&&(f.update(),s.set(f,c))}return h}function o(){s=new WeakMap}function a(l){let c=l.target;c.removeEventListener("dispose",a),t.remove(c.instanceMatrix),c.instanceColor!==null&&t.remove(c.instanceColor)}return{update:r,dispose:o}}var eh=new zt,Fu=new Ds(1,1),th=new Ss,nh=new Pr,ih=new Rs,Ou=[],Bu=[],ku=new Float32Array(16),zu=new Float32Array(9),Vu=new Float32Array(4);function ns(n,e,t){let i=n[0];if(i<=0||i>0)return n;let s=e*t,r=Ou[s];if(r===void 0&&(r=new Float32Array(s),Ou[s]=r),e!==0){i.toArray(r,0);for(let o=1,a=0;o!==e;++o)a+=t,n[o].toArray(r,a)}return r}function gt(n,e){if(n.length!==e.length)return!1;for(let t=0,i=n.length;t<i;t++)if(n[t]!==e[t])return!1;return!0}function vt(n,e){for(let t=0,i=e.length;t<i;t++)n[t]=e[t]}function qo(n,e){let t=Bu[e];t===void 0&&(t=new Int32Array(e),Bu[e]=t);for(let i=0;i!==e;++i)t[i]=n.allocateTextureUnit();return t}function Km(n,e){let t=this.cache;t[0]!==e&&(n.uniform1f(this.addr,e),t[0]=e)}function Zm(n,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y)&&(n.uniform2f(this.addr,e.x,e.y),t[0]=e.x,t[1]=e.y);else{if(gt(t,e))return;n.uniform2fv(this.addr,e),vt(t,e)}}function Jm(n,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z)&&(n.uniform3f(this.addr,e.x,e.y,e.z),t[0]=e.x,t[1]=e.y,t[2]=e.z);else if(e.r!==void 0)(t[0]!==e.r||t[1]!==e.g||t[2]!==e.b)&&(n.uniform3f(this.addr,e.r,e.g,e.b),t[0]=e.r,t[1]=e.g,t[2]=e.b);else{if(gt(t,e))return;n.uniform3fv(this.addr,e),vt(t,e)}}function $m(n,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z||t[3]!==e.w)&&(n.uniform4f(this.addr,e.x,e.y,e.z,e.w),t[0]=e.x,t[1]=e.y,t[2]=e.z,t[3]=e.w);else{if(gt(t,e))return;n.uniform4fv(this.addr,e),vt(t,e)}}function Qm(n,e){let t=this.cache,i=e.elements;if(i===void 0){if(gt(t,e))return;n.uniformMatrix2fv(this.addr,!1,e),vt(t,e)}else{if(gt(t,i))return;Vu.set(i),n.uniformMatrix2fv(this.addr,!1,Vu),vt(t,i)}}function eg(n,e){let t=this.cache,i=e.elements;if(i===void 0){if(gt(t,e))return;n.uniformMatrix3fv(this.addr,!1,e),vt(t,e)}else{if(gt(t,i))return;zu.set(i),n.uniformMatrix3fv(this.addr,!1,zu),vt(t,i)}}function tg(n,e){let t=this.cache,i=e.elements;if(i===void 0){if(gt(t,e))return;n.uniformMatrix4fv(this.addr,!1,e),vt(t,e)}else{if(gt(t,i))return;ku.set(i),n.uniformMatrix4fv(this.addr,!1,ku),vt(t,i)}}function ng(n,e){let t=this.cache;t[0]!==e&&(n.uniform1i(this.addr,e),t[0]=e)}function ig(n,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y)&&(n.uniform2i(this.addr,e.x,e.y),t[0]=e.x,t[1]=e.y);else{if(gt(t,e))return;n.uniform2iv(this.addr,e),vt(t,e)}}function sg(n,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z)&&(n.uniform3i(this.addr,e.x,e.y,e.z),t[0]=e.x,t[1]=e.y,t[2]=e.z);else{if(gt(t,e))return;n.uniform3iv(this.addr,e),vt(t,e)}}function rg(n,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z||t[3]!==e.w)&&(n.uniform4i(this.addr,e.x,e.y,e.z,e.w),t[0]=e.x,t[1]=e.y,t[2]=e.z,t[3]=e.w);else{if(gt(t,e))return;n.uniform4iv(this.addr,e),vt(t,e)}}function og(n,e){let t=this.cache;t[0]!==e&&(n.uniform1ui(this.addr,e),t[0]=e)}function ag(n,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y)&&(n.uniform2ui(this.addr,e.x,e.y),t[0]=e.x,t[1]=e.y);else{if(gt(t,e))return;n.uniform2uiv(this.addr,e),vt(t,e)}}function lg(n,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z)&&(n.uniform3ui(this.addr,e.x,e.y,e.z),t[0]=e.x,t[1]=e.y,t[2]=e.z);else{if(gt(t,e))return;n.uniform3uiv(this.addr,e),vt(t,e)}}function cg(n,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z||t[3]!==e.w)&&(n.uniform4ui(this.addr,e.x,e.y,e.z,e.w),t[0]=e.x,t[1]=e.y,t[2]=e.z,t[3]=e.w);else{if(gt(t,e))return;n.uniform4uiv(this.addr,e),vt(t,e)}}function ug(n,e,t){let i=this.cache,s=t.allocateTextureUnit();i[0]!==s&&(n.uniform1i(this.addr,s),i[0]=s);let r;this.type===n.SAMPLER_2D_SHADOW?(Fu.compareFunction=fl,r=Fu):r=eh,t.setTexture2D(e||r,s)}function hg(n,e,t){let i=this.cache,s=t.allocateTextureUnit();i[0]!==s&&(n.uniform1i(this.addr,s),i[0]=s),t.setTexture3D(e||nh,s)}function dg(n,e,t){let i=this.cache,s=t.allocateTextureUnit();i[0]!==s&&(n.uniform1i(this.addr,s),i[0]=s),t.setTextureCube(e||ih,s)}function fg(n,e,t){let i=this.cache,s=t.allocateTextureUnit();i[0]!==s&&(n.uniform1i(this.addr,s),i[0]=s),t.setTexture2DArray(e||th,s)}function pg(n){switch(n){case 5126:return Km;case 35664:return Zm;case 35665:return Jm;case 35666:return $m;case 35674:return Qm;case 35675:return eg;case 35676:return tg;case 5124:case 35670:return ng;case 35667:case 35671:return ig;case 35668:case 35672:return sg;case 35669:case 35673:return rg;case 5125:return og;case 36294:return ag;case 36295:return lg;case 36296:return cg;case 35678:case 36198:case 36298:case 36306:case 35682:return ug;case 35679:case 36299:case 36307:return hg;case 35680:case 36300:case 36308:case 36293:return dg;case 36289:case 36303:case 36311:case 36292:return fg}}function mg(n,e){n.uniform1fv(this.addr,e)}function gg(n,e){let t=ns(e,this.size,2);n.uniform2fv(this.addr,t)}function vg(n,e){let t=ns(e,this.size,3);n.uniform3fv(this.addr,t)}function yg(n,e){let t=ns(e,this.size,4);n.uniform4fv(this.addr,t)}function _g(n,e){let t=ns(e,this.size,4);n.uniformMatrix2fv(this.addr,!1,t)}function xg(n,e){let t=ns(e,this.size,9);n.uniformMatrix3fv(this.addr,!1,t)}function bg(n,e){let t=ns(e,this.size,16);n.uniformMatrix4fv(this.addr,!1,t)}function Sg(n,e){n.uniform1iv(this.addr,e)}function Mg(n,e){n.uniform2iv(this.addr,e)}function wg(n,e){n.uniform3iv(this.addr,e)}function Eg(n,e){n.uniform4iv(this.addr,e)}function Tg(n,e){n.uniform1uiv(this.addr,e)}function Ag(n,e){n.uniform2uiv(this.addr,e)}function Cg(n,e){n.uniform3uiv(this.addr,e)}function Rg(n,e){n.uniform4uiv(this.addr,e)}function Ig(n,e,t){let i=this.cache,s=e.length,r=qo(t,s);gt(i,r)||(n.uniform1iv(this.addr,r),vt(i,r));for(let o=0;o!==s;++o)t.setTexture2D(e[o]||eh,r[o])}function Pg(n,e,t){let i=this.cache,s=e.length,r=qo(t,s);gt(i,r)||(n.uniform1iv(this.addr,r),vt(i,r));for(let o=0;o!==s;++o)t.setTexture3D(e[o]||nh,r[o])}function Lg(n,e,t){let i=this.cache,s=e.length,r=qo(t,s);gt(i,r)||(n.uniform1iv(this.addr,r),vt(i,r));for(let o=0;o!==s;++o)t.setTextureCube(e[o]||ih,r[o])}function Dg(n,e,t){let i=this.cache,s=e.length,r=qo(t,s);gt(i,r)||(n.uniform1iv(this.addr,r),vt(i,r));for(let o=0;o!==s;++o)t.setTexture2DArray(e[o]||th,r[o])}function Ng(n){switch(n){case 5126:return mg;case 35664:return gg;case 35665:return vg;case 35666:return yg;case 35674:return _g;case 35675:return xg;case 35676:return bg;case 5124:case 35670:return Sg;case 35667:case 35671:return Mg;case 35668:case 35672:return wg;case 35669:case 35673:return Eg;case 5125:return Tg;case 36294:return Ag;case 36295:return Cg;case 36296:return Rg;case 35678:case 36198:case 36298:case 36306:case 35682:return Ig;case 35679:case 36299:case 36307:return Pg;case 35680:case 36300:case 36308:case 36293:return Lg;case 36289:case 36303:case 36311:case 36292:return Dg}}var Tl=class{constructor(e,t,i){this.id=e,this.addr=i,this.cache=[],this.type=t.type,this.setValue=pg(t.type)}},Al=class{constructor(e,t,i){this.id=e,this.addr=i,this.cache=[],this.type=t.type,this.size=t.size,this.setValue=Ng(t.type)}},Cl=class{constructor(e){this.id=e,this.seq=[],this.map={}}setValue(e,t,i){let s=this.seq;for(let r=0,o=s.length;r!==o;++r){let a=s[r];a.setValue(e,t[a.id],i)}}},El=/(\w+)(\])?(\[|\.)?/g;function Hu(n,e){n.seq.push(e),n.map[e.id]=e}function Ug(n,e,t){let i=n.name,s=i.length;for(El.lastIndex=0;;){let r=El.exec(i),o=El.lastIndex,a=r[1],l=r[2]==="]",c=r[3];if(l&&(a=a|0),c===void 0||c==="["&&o+2===s){Hu(t,c===void 0?new Tl(a,n,e):new Al(a,n,e));break}else{let h=t.map[a];h===void 0&&(h=new Cl(a),Hu(t,h)),t=h}}}var ts=class{constructor(e,t){this.seq=[],this.map={};let i=e.getProgramParameter(t,e.ACTIVE_UNIFORMS);for(let s=0;s<i;++s){let r=e.getActiveUniform(t,s),o=e.getUniformLocation(t,r.name);Ug(r,o,this)}}setValue(e,t,i,s){let r=this.map[t];r!==void 0&&r.setValue(e,i,s)}setOptional(e,t,i){let s=t[i];s!==void 0&&this.setValue(e,i,s)}static upload(e,t,i,s){for(let r=0,o=t.length;r!==o;++r){let a=t[r],l=i[a.id];l.needsUpdate!==!1&&a.setValue(e,l.value,s)}}static seqWithValue(e,t){let i=[];for(let s=0,r=e.length;s!==r;++s){let o=e[s];o.id in t&&i.push(o)}return i}};function Gu(n,e,t){let i=n.createShader(e);return n.shaderSource(i,t),n.compileShader(i),i}var Fg=37297,Og=0;function Bg(n,e){let t=n.split(`
`),i=[],s=Math.max(e-6,0),r=Math.min(e+6,t.length);for(let o=s;o<r;o++){let a=o+1;i.push(`${a===e?">":" "} ${a}: ${t[o]}`)}return i.join(`
`)}var Wu=new Ve;function kg(n){Ke._getMatrix(Wu,Ke.workingColorSpace,n);let e=`mat3( ${Wu.elements.map(t=>t.toFixed(4))} )`;switch(Ke.getTransfer(n)){case _s:return[e,"LinearTransferOETF"];case $e:return[e,"sRGBTransferOETF"];default:return console.warn("THREE.WebGLProgram: Unsupported color space: ",n),[e,"LinearTransferOETF"]}}function Xu(n,e,t){let i=n.getShaderParameter(e,n.COMPILE_STATUS),r=(n.getShaderInfoLog(e)||"").trim();if(i&&r==="")return"";let o=/ERROR: 0:(\d+)/.exec(r);if(o){let a=parseInt(o[1]);return t.toUpperCase()+`

`+r+`

`+Bg(n.getShaderSource(e),a)}else return r}function zg(n,e){let t=kg(e);return[`vec4 ${n}( vec4 value ) {`,`	return ${t[1]}( vec4( value.rgb * ${t[0]}, value.a ) );`,"}"].join(`
`)}function Vg(n,e){let t;switch(e){case ou:t="Linear";break;case au:t="Reinhard";break;case lu:t="Cineon";break;case cu:t="ACESFilmic";break;case hu:t="AgX";break;case du:t="Neutral";break;case uu:t="Custom";break;default:console.warn("THREE.WebGLProgram: Unsupported toneMapping:",e),t="Linear"}return"vec3 "+n+"( vec3 color ) { return "+t+"ToneMapping( color ); }"}var Go=new k;function Hg(){Ke.getLuminanceCoefficients(Go);let n=Go.x.toFixed(4),e=Go.y.toFixed(4),t=Go.z.toFixed(4);return["float luminance( const in vec3 rgb ) {",`	const vec3 weights = vec3( ${n}, ${e}, ${t} );`,"	return dot( weights, rgb );","}"].join(`
`)}function Gg(n){return[n.extensionClipCullDistance?"#extension GL_ANGLE_clip_cull_distance : require":"",n.extensionMultiDraw?"#extension GL_ANGLE_multi_draw : require":""].filter(Xs).join(`
`)}function Wg(n){let e=[];for(let t in n){let i=n[t];i!==!1&&e.push("#define "+t+" "+i)}return e.join(`
`)}function Xg(n,e){let t={},i=n.getProgramParameter(e,n.ACTIVE_ATTRIBUTES);for(let s=0;s<i;s++){let r=n.getActiveAttrib(e,s),o=r.name,a=1;r.type===n.FLOAT_MAT2&&(a=2),r.type===n.FLOAT_MAT3&&(a=3),r.type===n.FLOAT_MAT4&&(a=4),t[o]={type:r.type,location:n.getAttribLocation(e,o),locationSize:a}}return t}function Xs(n){return n!==""}function qu(n,e){let t=e.numSpotLightShadows+e.numSpotLightMaps-e.numSpotLightShadowsWithMaps;return n.replace(/NUM_DIR_LIGHTS/g,e.numDirLights).replace(/NUM_SPOT_LIGHTS/g,e.numSpotLights).replace(/NUM_SPOT_LIGHT_MAPS/g,e.numSpotLightMaps).replace(/NUM_SPOT_LIGHT_COORDS/g,t).replace(/NUM_RECT_AREA_LIGHTS/g,e.numRectAreaLights).replace(/NUM_POINT_LIGHTS/g,e.numPointLights).replace(/NUM_HEMI_LIGHTS/g,e.numHemiLights).replace(/NUM_DIR_LIGHT_SHADOWS/g,e.numDirLightShadows).replace(/NUM_SPOT_LIGHT_SHADOWS_WITH_MAPS/g,e.numSpotLightShadowsWithMaps).replace(/NUM_SPOT_LIGHT_SHADOWS/g,e.numSpotLightShadows).replace(/NUM_POINT_LIGHT_SHADOWS/g,e.numPointLightShadows)}function ju(n,e){return n.replace(/NUM_CLIPPING_PLANES/g,e.numClippingPlanes).replace(/UNION_CLIPPING_PLANES/g,e.numClippingPlanes-e.numClipIntersection)}var qg=/^[ \t]*#include +<([\w\d./]+)>/gm;function Rl(n){return n.replace(qg,Yg)}var jg=new Map;function Yg(n,e){let t=Ge[e];if(t===void 0){let i=jg.get(e);if(i!==void 0)t=Ge[i],console.warn('THREE.WebGLRenderer: Shader chunk "%s" has been deprecated. Use "%s" instead.',e,i);else throw new Error("Can not resolve #include <"+e+">")}return Rl(t)}var Kg=/#pragma unroll_loop_start\s+for\s*\(\s*int\s+i\s*=\s*(\d+)\s*;\s*i\s*<\s*(\d+)\s*;\s*i\s*\+\+\s*\)\s*{([\s\S]+?)}\s+#pragma unroll_loop_end/g;function Yu(n){return n.replace(Kg,Zg)}function Zg(n,e,t,i){let s="";for(let r=parseInt(e);r<parseInt(t);r++)s+=i.replace(/\[\s*i\s*\]/g,"[ "+r+" ]").replace(/UNROLLED_LOOP_INDEX/g,r);return s}function Ku(n){let e=`precision ${n.precision} float;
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
#define LOW_PRECISION`),e}function Jg(n){let e="SHADOWMAP_TYPE_BASIC";return n.shadowMapType===el?e="SHADOWMAP_TYPE_PCF":n.shadowMapType===kc?e="SHADOWMAP_TYPE_PCF_SOFT":n.shadowMapType===un&&(e="SHADOWMAP_TYPE_VSM"),e}function $g(n){let e="ENVMAP_TYPE_CUBE";if(n.envMap)switch(n.envMapMode){case pi:case mi:e="ENVMAP_TYPE_CUBE";break;case Bs:e="ENVMAP_TYPE_CUBE_UV";break}return e}function Qg(n){let e="ENVMAP_MODE_REFLECTION";if(n.envMap)switch(n.envMapMode){case mi:e="ENVMAP_MODE_REFRACTION";break}return e}function e0(n){let e="ENVMAP_BLENDING_NONE";if(n.envMap)switch(n.combine){case il:e="ENVMAP_BLENDING_MULTIPLY";break;case su:e="ENVMAP_BLENDING_MIX";break;case ru:e="ENVMAP_BLENDING_ADD";break}return e}function t0(n){let e=n.envMapCubeUVHeight;if(e===null)return null;let t=Math.log2(e)-2,i=1/e;return{texelWidth:1/(3*Math.max(Math.pow(2,t),112)),texelHeight:i,maxMip:t}}function n0(n,e,t,i){let s=n.getContext(),r=t.defines,o=t.vertexShader,a=t.fragmentShader,l=Jg(t),c=$g(t),u=Qg(t),h=e0(t),f=t0(t),p=Gg(t),g=Wg(r),v=s.createProgram(),m,d,y=t.glslVersion?"#version "+t.glslVersion+`
`:"";t.isRawShaderMaterial?(m=["#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,g].filter(Xs).join(`
`),m.length>0&&(m+=`
`),d=["#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,g].filter(Xs).join(`
`),d.length>0&&(d+=`
`)):(m=[Ku(t),"#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,g,t.extensionClipCullDistance?"#define USE_CLIP_DISTANCE":"",t.batching?"#define USE_BATCHING":"",t.batchingColor?"#define USE_BATCHING_COLOR":"",t.instancing?"#define USE_INSTANCING":"",t.instancingColor?"#define USE_INSTANCING_COLOR":"",t.instancingMorph?"#define USE_INSTANCING_MORPH":"",t.useFog&&t.fog?"#define USE_FOG":"",t.useFog&&t.fogExp2?"#define FOG_EXP2":"",t.map?"#define USE_MAP":"",t.envMap?"#define USE_ENVMAP":"",t.envMap?"#define "+u:"",t.lightMap?"#define USE_LIGHTMAP":"",t.aoMap?"#define USE_AOMAP":"",t.bumpMap?"#define USE_BUMPMAP":"",t.normalMap?"#define USE_NORMALMAP":"",t.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",t.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",t.displacementMap?"#define USE_DISPLACEMENTMAP":"",t.emissiveMap?"#define USE_EMISSIVEMAP":"",t.anisotropy?"#define USE_ANISOTROPY":"",t.anisotropyMap?"#define USE_ANISOTROPYMAP":"",t.clearcoatMap?"#define USE_CLEARCOATMAP":"",t.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",t.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",t.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",t.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",t.specularMap?"#define USE_SPECULARMAP":"",t.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",t.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",t.roughnessMap?"#define USE_ROUGHNESSMAP":"",t.metalnessMap?"#define USE_METALNESSMAP":"",t.alphaMap?"#define USE_ALPHAMAP":"",t.alphaHash?"#define USE_ALPHAHASH":"",t.transmission?"#define USE_TRANSMISSION":"",t.transmissionMap?"#define USE_TRANSMISSIONMAP":"",t.thicknessMap?"#define USE_THICKNESSMAP":"",t.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",t.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",t.mapUv?"#define MAP_UV "+t.mapUv:"",t.alphaMapUv?"#define ALPHAMAP_UV "+t.alphaMapUv:"",t.lightMapUv?"#define LIGHTMAP_UV "+t.lightMapUv:"",t.aoMapUv?"#define AOMAP_UV "+t.aoMapUv:"",t.emissiveMapUv?"#define EMISSIVEMAP_UV "+t.emissiveMapUv:"",t.bumpMapUv?"#define BUMPMAP_UV "+t.bumpMapUv:"",t.normalMapUv?"#define NORMALMAP_UV "+t.normalMapUv:"",t.displacementMapUv?"#define DISPLACEMENTMAP_UV "+t.displacementMapUv:"",t.metalnessMapUv?"#define METALNESSMAP_UV "+t.metalnessMapUv:"",t.roughnessMapUv?"#define ROUGHNESSMAP_UV "+t.roughnessMapUv:"",t.anisotropyMapUv?"#define ANISOTROPYMAP_UV "+t.anisotropyMapUv:"",t.clearcoatMapUv?"#define CLEARCOATMAP_UV "+t.clearcoatMapUv:"",t.clearcoatNormalMapUv?"#define CLEARCOAT_NORMALMAP_UV "+t.clearcoatNormalMapUv:"",t.clearcoatRoughnessMapUv?"#define CLEARCOAT_ROUGHNESSMAP_UV "+t.clearcoatRoughnessMapUv:"",t.iridescenceMapUv?"#define IRIDESCENCEMAP_UV "+t.iridescenceMapUv:"",t.iridescenceThicknessMapUv?"#define IRIDESCENCE_THICKNESSMAP_UV "+t.iridescenceThicknessMapUv:"",t.sheenColorMapUv?"#define SHEEN_COLORMAP_UV "+t.sheenColorMapUv:"",t.sheenRoughnessMapUv?"#define SHEEN_ROUGHNESSMAP_UV "+t.sheenRoughnessMapUv:"",t.specularMapUv?"#define SPECULARMAP_UV "+t.specularMapUv:"",t.specularColorMapUv?"#define SPECULAR_COLORMAP_UV "+t.specularColorMapUv:"",t.specularIntensityMapUv?"#define SPECULAR_INTENSITYMAP_UV "+t.specularIntensityMapUv:"",t.transmissionMapUv?"#define TRANSMISSIONMAP_UV "+t.transmissionMapUv:"",t.thicknessMapUv?"#define THICKNESSMAP_UV "+t.thicknessMapUv:"",t.vertexTangents&&t.flatShading===!1?"#define USE_TANGENT":"",t.vertexColors?"#define USE_COLOR":"",t.vertexAlphas?"#define USE_COLOR_ALPHA":"",t.vertexUv1s?"#define USE_UV1":"",t.vertexUv2s?"#define USE_UV2":"",t.vertexUv3s?"#define USE_UV3":"",t.pointsUvs?"#define USE_POINTS_UV":"",t.flatShading?"#define FLAT_SHADED":"",t.skinning?"#define USE_SKINNING":"",t.morphTargets?"#define USE_MORPHTARGETS":"",t.morphNormals&&t.flatShading===!1?"#define USE_MORPHNORMALS":"",t.morphColors?"#define USE_MORPHCOLORS":"",t.morphTargetsCount>0?"#define MORPHTARGETS_TEXTURE_STRIDE "+t.morphTextureStride:"",t.morphTargetsCount>0?"#define MORPHTARGETS_COUNT "+t.morphTargetsCount:"",t.doubleSided?"#define DOUBLE_SIDED":"",t.flipSided?"#define FLIP_SIDED":"",t.shadowMapEnabled?"#define USE_SHADOWMAP":"",t.shadowMapEnabled?"#define "+l:"",t.sizeAttenuation?"#define USE_SIZEATTENUATION":"",t.numLightProbes>0?"#define USE_LIGHT_PROBES":"",t.logarithmicDepthBuffer?"#define USE_LOGARITHMIC_DEPTH_BUFFER":"",t.reversedDepthBuffer?"#define USE_REVERSED_DEPTH_BUFFER":"","uniform mat4 modelMatrix;","uniform mat4 modelViewMatrix;","uniform mat4 projectionMatrix;","uniform mat4 viewMatrix;","uniform mat3 normalMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;","#ifdef USE_INSTANCING","	attribute mat4 instanceMatrix;","#endif","#ifdef USE_INSTANCING_COLOR","	attribute vec3 instanceColor;","#endif","#ifdef USE_INSTANCING_MORPH","	uniform sampler2D morphTexture;","#endif","attribute vec3 position;","attribute vec3 normal;","attribute vec2 uv;","#ifdef USE_UV1","	attribute vec2 uv1;","#endif","#ifdef USE_UV2","	attribute vec2 uv2;","#endif","#ifdef USE_UV3","	attribute vec2 uv3;","#endif","#ifdef USE_TANGENT","	attribute vec4 tangent;","#endif","#if defined( USE_COLOR_ALPHA )","	attribute vec4 color;","#elif defined( USE_COLOR )","	attribute vec3 color;","#endif","#ifdef USE_SKINNING","	attribute vec4 skinIndex;","	attribute vec4 skinWeight;","#endif",`
`].filter(Xs).join(`
`),d=[Ku(t),"#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,g,t.useFog&&t.fog?"#define USE_FOG":"",t.useFog&&t.fogExp2?"#define FOG_EXP2":"",t.alphaToCoverage?"#define ALPHA_TO_COVERAGE":"",t.map?"#define USE_MAP":"",t.matcap?"#define USE_MATCAP":"",t.envMap?"#define USE_ENVMAP":"",t.envMap?"#define "+c:"",t.envMap?"#define "+u:"",t.envMap?"#define "+h:"",f?"#define CUBEUV_TEXEL_WIDTH "+f.texelWidth:"",f?"#define CUBEUV_TEXEL_HEIGHT "+f.texelHeight:"",f?"#define CUBEUV_MAX_MIP "+f.maxMip+".0":"",t.lightMap?"#define USE_LIGHTMAP":"",t.aoMap?"#define USE_AOMAP":"",t.bumpMap?"#define USE_BUMPMAP":"",t.normalMap?"#define USE_NORMALMAP":"",t.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",t.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",t.emissiveMap?"#define USE_EMISSIVEMAP":"",t.anisotropy?"#define USE_ANISOTROPY":"",t.anisotropyMap?"#define USE_ANISOTROPYMAP":"",t.clearcoat?"#define USE_CLEARCOAT":"",t.clearcoatMap?"#define USE_CLEARCOATMAP":"",t.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",t.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",t.dispersion?"#define USE_DISPERSION":"",t.iridescence?"#define USE_IRIDESCENCE":"",t.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",t.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",t.specularMap?"#define USE_SPECULARMAP":"",t.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",t.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",t.roughnessMap?"#define USE_ROUGHNESSMAP":"",t.metalnessMap?"#define USE_METALNESSMAP":"",t.alphaMap?"#define USE_ALPHAMAP":"",t.alphaTest?"#define USE_ALPHATEST":"",t.alphaHash?"#define USE_ALPHAHASH":"",t.sheen?"#define USE_SHEEN":"",t.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",t.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",t.transmission?"#define USE_TRANSMISSION":"",t.transmissionMap?"#define USE_TRANSMISSIONMAP":"",t.thicknessMap?"#define USE_THICKNESSMAP":"",t.vertexTangents&&t.flatShading===!1?"#define USE_TANGENT":"",t.vertexColors||t.instancingColor||t.batchingColor?"#define USE_COLOR":"",t.vertexAlphas?"#define USE_COLOR_ALPHA":"",t.vertexUv1s?"#define USE_UV1":"",t.vertexUv2s?"#define USE_UV2":"",t.vertexUv3s?"#define USE_UV3":"",t.pointsUvs?"#define USE_POINTS_UV":"",t.gradientMap?"#define USE_GRADIENTMAP":"",t.flatShading?"#define FLAT_SHADED":"",t.doubleSided?"#define DOUBLE_SIDED":"",t.flipSided?"#define FLIP_SIDED":"",t.shadowMapEnabled?"#define USE_SHADOWMAP":"",t.shadowMapEnabled?"#define "+l:"",t.premultipliedAlpha?"#define PREMULTIPLIED_ALPHA":"",t.numLightProbes>0?"#define USE_LIGHT_PROBES":"",t.decodeVideoTexture?"#define DECODE_VIDEO_TEXTURE":"",t.decodeVideoTextureEmissive?"#define DECODE_VIDEO_TEXTURE_EMISSIVE":"",t.logarithmicDepthBuffer?"#define USE_LOGARITHMIC_DEPTH_BUFFER":"",t.reversedDepthBuffer?"#define USE_REVERSED_DEPTH_BUFFER":"","uniform mat4 viewMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;",t.toneMapping!==Rn?"#define TONE_MAPPING":"",t.toneMapping!==Rn?Ge.tonemapping_pars_fragment:"",t.toneMapping!==Rn?Vg("toneMapping",t.toneMapping):"",t.dithering?"#define DITHERING":"",t.opaque?"#define OPAQUE":"",Ge.colorspace_pars_fragment,zg("linearToOutputTexel",t.outputColorSpace),Hg(),t.useDepthPacking?"#define DEPTH_PACKING "+t.depthPacking:"",`
`].filter(Xs).join(`
`)),o=Rl(o),o=qu(o,t),o=ju(o,t),a=Rl(a),a=qu(a,t),a=ju(a,t),o=Yu(o),a=Yu(a),t.isRawShaderMaterial!==!0&&(y=`#version 300 es
`,m=[p,"#define attribute in","#define varying out","#define texture2D texture"].join(`
`)+`
`+m,d=["#define varying in",t.glslVersion===pl?"":"layout(location = 0) out highp vec4 pc_fragColor;",t.glslVersion===pl?"":"#define gl_FragColor pc_fragColor","#define gl_FragDepthEXT gl_FragDepth","#define texture2D texture","#define textureCube texture","#define texture2DProj textureProj","#define texture2DLodEXT textureLod","#define texture2DProjLodEXT textureProjLod","#define textureCubeLodEXT textureLod","#define texture2DGradEXT textureGrad","#define texture2DProjGradEXT textureProjGrad","#define textureCubeGradEXT textureGrad"].join(`
`)+`
`+d);let w=y+m+o,x=y+d+a,E=Gu(s,s.VERTEX_SHADER,w),T=Gu(s,s.FRAGMENT_SHADER,x);s.attachShader(v,E),s.attachShader(v,T),t.index0AttributeName!==void 0?s.bindAttribLocation(v,0,t.index0AttributeName):t.morphTargets===!0&&s.bindAttribLocation(v,0,"position"),s.linkProgram(v);function R(I){if(n.debug.checkShaderErrors){let U=s.getProgramInfoLog(v)||"",B=s.getShaderInfoLog(E)||"",W=s.getShaderInfoLog(T)||"",V=U.trim(),q=B.trim(),Q=W.trim(),H=!0,re=!0;if(s.getProgramParameter(v,s.LINK_STATUS)===!1)if(H=!1,typeof n.debug.onShaderError=="function")n.debug.onShaderError(s,v,E,T);else{let he=Xu(s,E,"vertex"),j=Xu(s,T,"fragment");console.error("THREE.WebGLProgram: Shader Error "+s.getError()+" - VALIDATE_STATUS "+s.getProgramParameter(v,s.VALIDATE_STATUS)+`

Material Name: `+I.name+`
Material Type: `+I.type+`

Program Info Log: `+V+`
`+he+`
`+j)}else V!==""?console.warn("THREE.WebGLProgram: Program Info Log:",V):(q===""||Q==="")&&(re=!1);re&&(I.diagnostics={runnable:H,programLog:V,vertexShader:{log:q,prefix:m},fragmentShader:{log:Q,prefix:d}})}s.deleteShader(E),s.deleteShader(T),L=new ts(s,v),b=Xg(s,v)}let L;this.getUniforms=function(){return L===void 0&&R(this),L};let b;this.getAttributes=function(){return b===void 0&&R(this),b};let M=t.rendererExtensionParallelShaderCompile===!1;return this.isReady=function(){return M===!1&&(M=s.getProgramParameter(v,Fg)),M},this.destroy=function(){i.releaseStatesOfProgram(this),s.deleteProgram(v),this.program=void 0},this.type=t.shaderType,this.name=t.shaderName,this.id=Og++,this.cacheKey=e,this.usedTimes=1,this.program=v,this.vertexShader=E,this.fragmentShader=T,this}var i0=0,Il=class{constructor(){this.shaderCache=new Map,this.materialCache=new Map}update(e){let t=e.vertexShader,i=e.fragmentShader,s=this._getShaderStage(t),r=this._getShaderStage(i),o=this._getShaderCacheForMaterial(e);return o.has(s)===!1&&(o.add(s),s.usedTimes++),o.has(r)===!1&&(o.add(r),r.usedTimes++),this}remove(e){let t=this.materialCache.get(e);for(let i of t)i.usedTimes--,i.usedTimes===0&&this.shaderCache.delete(i.code);return this.materialCache.delete(e),this}getVertexShaderID(e){return this._getShaderStage(e.vertexShader).id}getFragmentShaderID(e){return this._getShaderStage(e.fragmentShader).id}dispose(){this.shaderCache.clear(),this.materialCache.clear()}_getShaderCacheForMaterial(e){let t=this.materialCache,i=t.get(e);return i===void 0&&(i=new Set,t.set(e,i)),i}_getShaderStage(e){let t=this.shaderCache,i=t.get(e);return i===void 0&&(i=new Pl(e),t.set(e,i)),i}},Pl=class{constructor(e){this.id=i0++,this.code=e,this.usedTimes=0}};function s0(n,e,t,i,s,r,o){let a=new ws,l=new Il,c=new Set,u=[],h=s.logarithmicDepthBuffer,f=s.vertexTextures,p=s.precision,g={MeshDepthMaterial:"depth",MeshDistanceMaterial:"distanceRGBA",MeshNormalMaterial:"normal",MeshBasicMaterial:"basic",MeshLambertMaterial:"lambert",MeshPhongMaterial:"phong",MeshToonMaterial:"toon",MeshStandardMaterial:"physical",MeshPhysicalMaterial:"physical",MeshMatcapMaterial:"matcap",LineBasicMaterial:"basic",LineDashedMaterial:"dashed",PointsMaterial:"points",ShadowMaterial:"shadow",SpriteMaterial:"sprite"};function v(b){return c.add(b),b===0?"uv":`uv${b}`}function m(b,M,I,U,B){let W=U.fog,V=B.geometry,q=b.isMeshStandardMaterial?U.environment:null,Q=(b.isMeshStandardMaterial?t:e).get(b.envMap||q),H=Q&&Q.mapping===Bs?Q.image.height:null,re=g[b.type];b.precision!==null&&(p=s.getMaxPrecision(b.precision),p!==b.precision&&console.warn("THREE.WebGLProgram.getParameters:",b.precision,"not supported, using",p,"instead."));let he=V.morphAttributes.position||V.morphAttributes.normal||V.morphAttributes.color,j=he!==void 0?he.length:0,ne=0;V.morphAttributes.position!==void 0&&(ne=1),V.morphAttributes.normal!==void 0&&(ne=2),V.morphAttributes.color!==void 0&&(ne=3);let pe,ce,ie,z;if(re){let Je=pn[re];pe=Je.vertexShader,ce=Je.fragmentShader}else pe=b.vertexShader,ce=b.fragmentShader,l.update(b),ie=l.getVertexShaderID(b),z=l.getFragmentShaderID(b);let Y=n.getRenderTarget(),O=n.state.buffers.depth.getReversed(),ue=B.isInstancedMesh===!0,ye=B.isBatchedMesh===!0,ke=!!b.map,at=!!b.matcap,C=!!Q,Be=!!b.aoMap,de=!!b.lightMap,Me=!!b.bumpMap,me=!!b.normalMap,Xe=!!b.displacementMap,ve=!!b.emissiveMap,Fe=!!b.metalnessMap,it=!!b.roughnessMap,Ye=b.anisotropy>0,A=b.clearcoat>0,_=b.dispersion>0,F=b.iridescence>0,Z=b.sheen>0,te=b.transmission>0,K=Ye&&!!b.anisotropyMap,Pe=A&&!!b.clearcoatMap,fe=A&&!!b.clearcoatNormalMap,Ce=A&&!!b.clearcoatRoughnessMap,Re=F&&!!b.iridescenceMap,ae=F&&!!b.iridescenceThicknessMap,Se=Z&&!!b.sheenColorMap,Ue=Z&&!!b.sheenRoughnessMap,Ie=!!b.specularMap,xe=!!b.specularColorMap,He=!!b.specularIntensityMap,P=te&&!!b.transmissionMap,le=te&&!!b.thicknessMap,ge=!!b.gradientMap,Ee=!!b.alphaMap,se=b.alphaTest>0,$=!!b.alphaHash,Ae=!!b.extensions,ze=Rn;b.toneMapped&&(Y===null||Y.isXRRenderTarget===!0)&&(ze=n.toneMapping);let st={shaderID:re,shaderType:b.type,shaderName:b.name,vertexShader:pe,fragmentShader:ce,defines:b.defines,customVertexShaderID:ie,customFragmentShaderID:z,isRawShaderMaterial:b.isRawShaderMaterial===!0,glslVersion:b.glslVersion,precision:p,batching:ye,batchingColor:ye&&B._colorsTexture!==null,instancing:ue,instancingColor:ue&&B.instanceColor!==null,instancingMorph:ue&&B.morphTexture!==null,supportsVertexTextures:f,outputColorSpace:Y===null?n.outputColorSpace:Y.isXRRenderTarget===!0?Y.texture.colorSpace:hi,alphaToCoverage:!!b.alphaToCoverage,map:ke,matcap:at,envMap:C,envMapMode:C&&Q.mapping,envMapCubeUVHeight:H,aoMap:Be,lightMap:de,bumpMap:Me,normalMap:me,displacementMap:f&&Xe,emissiveMap:ve,normalMapObjectSpace:me&&b.normalMapType===vu,normalMapTangentSpace:me&&b.normalMapType===gu,metalnessMap:Fe,roughnessMap:it,anisotropy:Ye,anisotropyMap:K,clearcoat:A,clearcoatMap:Pe,clearcoatNormalMap:fe,clearcoatRoughnessMap:Ce,dispersion:_,iridescence:F,iridescenceMap:Re,iridescenceThicknessMap:ae,sheen:Z,sheenColorMap:Se,sheenRoughnessMap:Ue,specularMap:Ie,specularColorMap:xe,specularIntensityMap:He,transmission:te,transmissionMap:P,thicknessMap:le,gradientMap:ge,opaque:b.transparent===!1&&b.blending===ci&&b.alphaToCoverage===!1,alphaMap:Ee,alphaTest:se,alphaHash:$,combine:b.combine,mapUv:ke&&v(b.map.channel),aoMapUv:Be&&v(b.aoMap.channel),lightMapUv:de&&v(b.lightMap.channel),bumpMapUv:Me&&v(b.bumpMap.channel),normalMapUv:me&&v(b.normalMap.channel),displacementMapUv:Xe&&v(b.displacementMap.channel),emissiveMapUv:ve&&v(b.emissiveMap.channel),metalnessMapUv:Fe&&v(b.metalnessMap.channel),roughnessMapUv:it&&v(b.roughnessMap.channel),anisotropyMapUv:K&&v(b.anisotropyMap.channel),clearcoatMapUv:Pe&&v(b.clearcoatMap.channel),clearcoatNormalMapUv:fe&&v(b.clearcoatNormalMap.channel),clearcoatRoughnessMapUv:Ce&&v(b.clearcoatRoughnessMap.channel),iridescenceMapUv:Re&&v(b.iridescenceMap.channel),iridescenceThicknessMapUv:ae&&v(b.iridescenceThicknessMap.channel),sheenColorMapUv:Se&&v(b.sheenColorMap.channel),sheenRoughnessMapUv:Ue&&v(b.sheenRoughnessMap.channel),specularMapUv:Ie&&v(b.specularMap.channel),specularColorMapUv:xe&&v(b.specularColorMap.channel),specularIntensityMapUv:He&&v(b.specularIntensityMap.channel),transmissionMapUv:P&&v(b.transmissionMap.channel),thicknessMapUv:le&&v(b.thicknessMap.channel),alphaMapUv:Ee&&v(b.alphaMap.channel),vertexTangents:!!V.attributes.tangent&&(me||Ye),vertexColors:b.vertexColors,vertexAlphas:b.vertexColors===!0&&!!V.attributes.color&&V.attributes.color.itemSize===4,pointsUvs:B.isPoints===!0&&!!V.attributes.uv&&(ke||Ee),fog:!!W,useFog:b.fog===!0,fogExp2:!!W&&W.isFogExp2,flatShading:b.flatShading===!0&&b.wireframe===!1,sizeAttenuation:b.sizeAttenuation===!0,logarithmicDepthBuffer:h,reversedDepthBuffer:O,skinning:B.isSkinnedMesh===!0,morphTargets:V.morphAttributes.position!==void 0,morphNormals:V.morphAttributes.normal!==void 0,morphColors:V.morphAttributes.color!==void 0,morphTargetsCount:j,morphTextureStride:ne,numDirLights:M.directional.length,numPointLights:M.point.length,numSpotLights:M.spot.length,numSpotLightMaps:M.spotLightMap.length,numRectAreaLights:M.rectArea.length,numHemiLights:M.hemi.length,numDirLightShadows:M.directionalShadowMap.length,numPointLightShadows:M.pointShadowMap.length,numSpotLightShadows:M.spotShadowMap.length,numSpotLightShadowsWithMaps:M.numSpotLightShadowsWithMaps,numLightProbes:M.numLightProbes,numClippingPlanes:o.numPlanes,numClipIntersection:o.numIntersection,dithering:b.dithering,shadowMapEnabled:n.shadowMap.enabled&&I.length>0,shadowMapType:n.shadowMap.type,toneMapping:ze,decodeVideoTexture:ke&&b.map.isVideoTexture===!0&&Ke.getTransfer(b.map.colorSpace)===$e,decodeVideoTextureEmissive:ve&&b.emissiveMap.isVideoTexture===!0&&Ke.getTransfer(b.emissiveMap.colorSpace)===$e,premultipliedAlpha:b.premultipliedAlpha,doubleSided:b.side===hn,flipSided:b.side===Rt,useDepthPacking:b.depthPacking>=0,depthPacking:b.depthPacking||0,index0AttributeName:b.index0AttributeName,extensionClipCullDistance:Ae&&b.extensions.clipCullDistance===!0&&i.has("WEBGL_clip_cull_distance"),extensionMultiDraw:(Ae&&b.extensions.multiDraw===!0||ye)&&i.has("WEBGL_multi_draw"),rendererExtensionParallelShaderCompile:i.has("KHR_parallel_shader_compile"),customProgramCacheKey:b.customProgramCacheKey()};return st.vertexUv1s=c.has(1),st.vertexUv2s=c.has(2),st.vertexUv3s=c.has(3),c.clear(),st}function d(b){let M=[];if(b.shaderID?M.push(b.shaderID):(M.push(b.customVertexShaderID),M.push(b.customFragmentShaderID)),b.defines!==void 0)for(let I in b.defines)M.push(I),M.push(b.defines[I]);return b.isRawShaderMaterial===!1&&(y(M,b),w(M,b),M.push(n.outputColorSpace)),M.push(b.customProgramCacheKey),M.join()}function y(b,M){b.push(M.precision),b.push(M.outputColorSpace),b.push(M.envMapMode),b.push(M.envMapCubeUVHeight),b.push(M.mapUv),b.push(M.alphaMapUv),b.push(M.lightMapUv),b.push(M.aoMapUv),b.push(M.bumpMapUv),b.push(M.normalMapUv),b.push(M.displacementMapUv),b.push(M.emissiveMapUv),b.push(M.metalnessMapUv),b.push(M.roughnessMapUv),b.push(M.anisotropyMapUv),b.push(M.clearcoatMapUv),b.push(M.clearcoatNormalMapUv),b.push(M.clearcoatRoughnessMapUv),b.push(M.iridescenceMapUv),b.push(M.iridescenceThicknessMapUv),b.push(M.sheenColorMapUv),b.push(M.sheenRoughnessMapUv),b.push(M.specularMapUv),b.push(M.specularColorMapUv),b.push(M.specularIntensityMapUv),b.push(M.transmissionMapUv),b.push(M.thicknessMapUv),b.push(M.combine),b.push(M.fogExp2),b.push(M.sizeAttenuation),b.push(M.morphTargetsCount),b.push(M.morphAttributeCount),b.push(M.numDirLights),b.push(M.numPointLights),b.push(M.numSpotLights),b.push(M.numSpotLightMaps),b.push(M.numHemiLights),b.push(M.numRectAreaLights),b.push(M.numDirLightShadows),b.push(M.numPointLightShadows),b.push(M.numSpotLightShadows),b.push(M.numSpotLightShadowsWithMaps),b.push(M.numLightProbes),b.push(M.shadowMapType),b.push(M.toneMapping),b.push(M.numClippingPlanes),b.push(M.numClipIntersection),b.push(M.depthPacking)}function w(b,M){a.disableAll(),M.supportsVertexTextures&&a.enable(0),M.instancing&&a.enable(1),M.instancingColor&&a.enable(2),M.instancingMorph&&a.enable(3),M.matcap&&a.enable(4),M.envMap&&a.enable(5),M.normalMapObjectSpace&&a.enable(6),M.normalMapTangentSpace&&a.enable(7),M.clearcoat&&a.enable(8),M.iridescence&&a.enable(9),M.alphaTest&&a.enable(10),M.vertexColors&&a.enable(11),M.vertexAlphas&&a.enable(12),M.vertexUv1s&&a.enable(13),M.vertexUv2s&&a.enable(14),M.vertexUv3s&&a.enable(15),M.vertexTangents&&a.enable(16),M.anisotropy&&a.enable(17),M.alphaHash&&a.enable(18),M.batching&&a.enable(19),M.dispersion&&a.enable(20),M.batchingColor&&a.enable(21),M.gradientMap&&a.enable(22),b.push(a.mask),a.disableAll(),M.fog&&a.enable(0),M.useFog&&a.enable(1),M.flatShading&&a.enable(2),M.logarithmicDepthBuffer&&a.enable(3),M.reversedDepthBuffer&&a.enable(4),M.skinning&&a.enable(5),M.morphTargets&&a.enable(6),M.morphNormals&&a.enable(7),M.morphColors&&a.enable(8),M.premultipliedAlpha&&a.enable(9),M.shadowMapEnabled&&a.enable(10),M.doubleSided&&a.enable(11),M.flipSided&&a.enable(12),M.useDepthPacking&&a.enable(13),M.dithering&&a.enable(14),M.transmission&&a.enable(15),M.sheen&&a.enable(16),M.opaque&&a.enable(17),M.pointsUvs&&a.enable(18),M.decodeVideoTexture&&a.enable(19),M.decodeVideoTextureEmissive&&a.enable(20),M.alphaToCoverage&&a.enable(21),b.push(a.mask)}function x(b){let M=g[b.type],I;if(M){let U=pn[M];I=Cu.clone(U.uniforms)}else I=b.uniforms;return I}function E(b,M){let I;for(let U=0,B=u.length;U<B;U++){let W=u[U];if(W.cacheKey===M){I=W,++I.usedTimes;break}}return I===void 0&&(I=new n0(n,M,b,r),u.push(I)),I}function T(b){if(--b.usedTimes===0){let M=u.indexOf(b);u[M]=u[u.length-1],u.pop(),b.destroy()}}function R(b){l.remove(b)}function L(){l.dispose()}return{getParameters:m,getProgramCacheKey:d,getUniforms:x,acquireProgram:E,releaseProgram:T,releaseShaderCache:R,programs:u,dispose:L}}function r0(){let n=new WeakMap;function e(o){return n.has(o)}function t(o){let a=n.get(o);return a===void 0&&(a={},n.set(o,a)),a}function i(o){n.delete(o)}function s(o,a,l){n.get(o)[a]=l}function r(){n=new WeakMap}return{has:e,get:t,remove:i,update:s,dispose:r}}function o0(n,e){return n.groupOrder!==e.groupOrder?n.groupOrder-e.groupOrder:n.renderOrder!==e.renderOrder?n.renderOrder-e.renderOrder:n.material.id!==e.material.id?n.material.id-e.material.id:n.z!==e.z?n.z-e.z:n.id-e.id}function Zu(n,e){return n.groupOrder!==e.groupOrder?n.groupOrder-e.groupOrder:n.renderOrder!==e.renderOrder?n.renderOrder-e.renderOrder:n.z!==e.z?e.z-n.z:n.id-e.id}function Ju(){let n=[],e=0,t=[],i=[],s=[];function r(){e=0,t.length=0,i.length=0,s.length=0}function o(h,f,p,g,v,m){let d=n[e];return d===void 0?(d={id:h.id,object:h,geometry:f,material:p,groupOrder:g,renderOrder:h.renderOrder,z:v,group:m},n[e]=d):(d.id=h.id,d.object=h,d.geometry=f,d.material=p,d.groupOrder=g,d.renderOrder=h.renderOrder,d.z=v,d.group=m),e++,d}function a(h,f,p,g,v,m){let d=o(h,f,p,g,v,m);p.transmission>0?i.push(d):p.transparent===!0?s.push(d):t.push(d)}function l(h,f,p,g,v,m){let d=o(h,f,p,g,v,m);p.transmission>0?i.unshift(d):p.transparent===!0?s.unshift(d):t.unshift(d)}function c(h,f){t.length>1&&t.sort(h||o0),i.length>1&&i.sort(f||Zu),s.length>1&&s.sort(f||Zu)}function u(){for(let h=e,f=n.length;h<f;h++){let p=n[h];if(p.id===null)break;p.id=null,p.object=null,p.geometry=null,p.material=null,p.group=null}}return{opaque:t,transmissive:i,transparent:s,init:r,push:a,unshift:l,finish:u,sort:c}}function a0(){let n=new WeakMap;function e(i,s){let r=n.get(i),o;return r===void 0?(o=new Ju,n.set(i,[o])):s>=r.length?(o=new Ju,r.push(o)):o=r[s],o}function t(){n=new WeakMap}return{get:e,dispose:t}}function l0(){let n={};return{get:function(e){if(n[e.id]!==void 0)return n[e.id];let t;switch(e.type){case"DirectionalLight":t={direction:new k,color:new We};break;case"SpotLight":t={position:new k,direction:new k,color:new We,distance:0,coneCos:0,penumbraCos:0,decay:0};break;case"PointLight":t={position:new k,color:new We,distance:0,decay:0};break;case"HemisphereLight":t={direction:new k,skyColor:new We,groundColor:new We};break;case"RectAreaLight":t={color:new We,position:new k,halfWidth:new k,halfHeight:new k};break}return n[e.id]=t,t}}}function c0(){let n={};return{get:function(e){if(n[e.id]!==void 0)return n[e.id];let t;switch(e.type){case"DirectionalLight":t={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new Qe};break;case"SpotLight":t={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new Qe};break;case"PointLight":t={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new Qe,shadowCameraNear:1,shadowCameraFar:1e3};break}return n[e.id]=t,t}}}var u0=0;function h0(n,e){return(e.castShadow?2:0)-(n.castShadow?2:0)+(e.map?1:0)-(n.map?1:0)}function d0(n){let e=new l0,t=c0(),i={version:0,hash:{directionalLength:-1,pointLength:-1,spotLength:-1,rectAreaLength:-1,hemiLength:-1,numDirectionalShadows:-1,numPointShadows:-1,numSpotShadows:-1,numSpotMaps:-1,numLightProbes:-1},ambient:[0,0,0],probe:[],directional:[],directionalShadow:[],directionalShadowMap:[],directionalShadowMatrix:[],spot:[],spotLightMap:[],spotShadow:[],spotShadowMap:[],spotLightMatrix:[],rectArea:[],rectAreaLTC1:null,rectAreaLTC2:null,point:[],pointShadow:[],pointShadowMap:[],pointShadowMatrix:[],hemi:[],numSpotLightShadowsWithMaps:0,numLightProbes:0};for(let c=0;c<9;c++)i.probe.push(new k);let s=new k,r=new mt,o=new mt;function a(c){let u=0,h=0,f=0;for(let b=0;b<9;b++)i.probe[b].set(0,0,0);let p=0,g=0,v=0,m=0,d=0,y=0,w=0,x=0,E=0,T=0,R=0;c.sort(h0);for(let b=0,M=c.length;b<M;b++){let I=c[b],U=I.color,B=I.intensity,W=I.distance,V=I.shadow&&I.shadow.map?I.shadow.map.texture:null;if(I.isAmbientLight)u+=U.r*B,h+=U.g*B,f+=U.b*B;else if(I.isLightProbe){for(let q=0;q<9;q++)i.probe[q].addScaledVector(I.sh.coefficients[q],B);R++}else if(I.isDirectionalLight){let q=e.get(I);if(q.color.copy(I.color).multiplyScalar(I.intensity),I.castShadow){let Q=I.shadow,H=t.get(I);H.shadowIntensity=Q.intensity,H.shadowBias=Q.bias,H.shadowNormalBias=Q.normalBias,H.shadowRadius=Q.radius,H.shadowMapSize=Q.mapSize,i.directionalShadow[p]=H,i.directionalShadowMap[p]=V,i.directionalShadowMatrix[p]=I.shadow.matrix,y++}i.directional[p]=q,p++}else if(I.isSpotLight){let q=e.get(I);q.position.setFromMatrixPosition(I.matrixWorld),q.color.copy(U).multiplyScalar(B),q.distance=W,q.coneCos=Math.cos(I.angle),q.penumbraCos=Math.cos(I.angle*(1-I.penumbra)),q.decay=I.decay,i.spot[v]=q;let Q=I.shadow;if(I.map&&(i.spotLightMap[E]=I.map,E++,Q.updateMatrices(I),I.castShadow&&T++),i.spotLightMatrix[v]=Q.matrix,I.castShadow){let H=t.get(I);H.shadowIntensity=Q.intensity,H.shadowBias=Q.bias,H.shadowNormalBias=Q.normalBias,H.shadowRadius=Q.radius,H.shadowMapSize=Q.mapSize,i.spotShadow[v]=H,i.spotShadowMap[v]=V,x++}v++}else if(I.isRectAreaLight){let q=e.get(I);q.color.copy(U).multiplyScalar(B),q.halfWidth.set(I.width*.5,0,0),q.halfHeight.set(0,I.height*.5,0),i.rectArea[m]=q,m++}else if(I.isPointLight){let q=e.get(I);if(q.color.copy(I.color).multiplyScalar(I.intensity),q.distance=I.distance,q.decay=I.decay,I.castShadow){let Q=I.shadow,H=t.get(I);H.shadowIntensity=Q.intensity,H.shadowBias=Q.bias,H.shadowNormalBias=Q.normalBias,H.shadowRadius=Q.radius,H.shadowMapSize=Q.mapSize,H.shadowCameraNear=Q.camera.near,H.shadowCameraFar=Q.camera.far,i.pointShadow[g]=H,i.pointShadowMap[g]=V,i.pointShadowMatrix[g]=I.shadow.matrix,w++}i.point[g]=q,g++}else if(I.isHemisphereLight){let q=e.get(I);q.skyColor.copy(I.color).multiplyScalar(B),q.groundColor.copy(I.groundColor).multiplyScalar(B),i.hemi[d]=q,d++}}m>0&&(n.has("OES_texture_float_linear")===!0?(i.rectAreaLTC1=_e.LTC_FLOAT_1,i.rectAreaLTC2=_e.LTC_FLOAT_2):(i.rectAreaLTC1=_e.LTC_HALF_1,i.rectAreaLTC2=_e.LTC_HALF_2)),i.ambient[0]=u,i.ambient[1]=h,i.ambient[2]=f;let L=i.hash;(L.directionalLength!==p||L.pointLength!==g||L.spotLength!==v||L.rectAreaLength!==m||L.hemiLength!==d||L.numDirectionalShadows!==y||L.numPointShadows!==w||L.numSpotShadows!==x||L.numSpotMaps!==E||L.numLightProbes!==R)&&(i.directional.length=p,i.spot.length=v,i.rectArea.length=m,i.point.length=g,i.hemi.length=d,i.directionalShadow.length=y,i.directionalShadowMap.length=y,i.pointShadow.length=w,i.pointShadowMap.length=w,i.spotShadow.length=x,i.spotShadowMap.length=x,i.directionalShadowMatrix.length=y,i.pointShadowMatrix.length=w,i.spotLightMatrix.length=x+E-T,i.spotLightMap.length=E,i.numSpotLightShadowsWithMaps=T,i.numLightProbes=R,L.directionalLength=p,L.pointLength=g,L.spotLength=v,L.rectAreaLength=m,L.hemiLength=d,L.numDirectionalShadows=y,L.numPointShadows=w,L.numSpotShadows=x,L.numSpotMaps=E,L.numLightProbes=R,i.version=u0++)}function l(c,u){let h=0,f=0,p=0,g=0,v=0,m=u.matrixWorldInverse;for(let d=0,y=c.length;d<y;d++){let w=c[d];if(w.isDirectionalLight){let x=i.directional[h];x.direction.setFromMatrixPosition(w.matrixWorld),s.setFromMatrixPosition(w.target.matrixWorld),x.direction.sub(s),x.direction.transformDirection(m),h++}else if(w.isSpotLight){let x=i.spot[p];x.position.setFromMatrixPosition(w.matrixWorld),x.position.applyMatrix4(m),x.direction.setFromMatrixPosition(w.matrixWorld),s.setFromMatrixPosition(w.target.matrixWorld),x.direction.sub(s),x.direction.transformDirection(m),p++}else if(w.isRectAreaLight){let x=i.rectArea[g];x.position.setFromMatrixPosition(w.matrixWorld),x.position.applyMatrix4(m),o.identity(),r.copy(w.matrixWorld),r.premultiply(m),o.extractRotation(r),x.halfWidth.set(w.width*.5,0,0),x.halfHeight.set(0,w.height*.5,0),x.halfWidth.applyMatrix4(o),x.halfHeight.applyMatrix4(o),g++}else if(w.isPointLight){let x=i.point[f];x.position.setFromMatrixPosition(w.matrixWorld),x.position.applyMatrix4(m),f++}else if(w.isHemisphereLight){let x=i.hemi[v];x.direction.setFromMatrixPosition(w.matrixWorld),x.direction.transformDirection(m),v++}}}return{setup:a,setupView:l,state:i}}function $u(n){let e=new d0(n),t=[],i=[];function s(u){c.camera=u,t.length=0,i.length=0}function r(u){t.push(u)}function o(u){i.push(u)}function a(){e.setup(t)}function l(u){e.setupView(t,u)}let c={lightsArray:t,shadowsArray:i,camera:null,lights:e,transmissionRenderTarget:{}};return{init:s,state:c,setupLights:a,setupLightsView:l,pushLight:r,pushShadow:o}}function f0(n){let e=new WeakMap;function t(s,r=0){let o=e.get(s),a;return o===void 0?(a=new $u(n),e.set(s,[a])):r>=o.length?(a=new $u(n),o.push(a)):a=o[r],a}function i(){e=new WeakMap}return{get:t,dispose:i}}var p0=`void main() {
	gl_Position = vec4( position, 1.0 );
}`,m0=`uniform sampler2D shadow_pass;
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
}`;function g0(n,e,t){let i=new Ps,s=new Qe,r=new Qe,o=new ft,a=new Or({depthPacking:mu}),l=new Br,c={},u=t.maxTextureSize,h={[En]:Rt,[Rt]:En,[hn]:hn},f=new rn({defines:{VSM_SAMPLES:8},uniforms:{shadow_pass:{value:null},resolution:{value:new Qe},radius:{value:4}},vertexShader:p0,fragmentShader:m0}),p=f.clone();p.defines.HORIZONTAL_PASS=1;let g=new sn;g.setAttribute("position",new kt(new Float32Array([-1,-1,.5,3,-1,.5,-1,3,.5]),3));let v=new jt(g,f),m=this;this.enabled=!1,this.autoUpdate=!0,this.needsUpdate=!1,this.type=el;let d=this.type;this.render=function(T,R,L){if(m.enabled===!1||m.autoUpdate===!1&&m.needsUpdate===!1||T.length===0)return;let b=n.getRenderTarget(),M=n.getActiveCubeFace(),I=n.getActiveMipmapLevel(),U=n.state;U.setBlending(Cn),U.buffers.depth.getReversed()===!0?U.buffers.color.setClear(0,0,0,0):U.buffers.color.setClear(1,1,1,1),U.buffers.depth.setTest(!0),U.setScissorTest(!1);let B=d!==un&&this.type===un,W=d===un&&this.type!==un;for(let V=0,q=T.length;V<q;V++){let Q=T[V],H=Q.shadow;if(H===void 0){console.warn("THREE.WebGLShadowMap:",Q,"has no shadow.");continue}if(H.autoUpdate===!1&&H.needsUpdate===!1)continue;s.copy(H.mapSize);let re=H.getFrameExtents();if(s.multiply(re),r.copy(H.mapSize),(s.x>u||s.y>u)&&(s.x>u&&(r.x=Math.floor(u/re.x),s.x=r.x*re.x,H.mapSize.x=r.x),s.y>u&&(r.y=Math.floor(u/re.y),s.y=r.y*re.y,H.mapSize.y=r.y)),H.map===null||B===!0||W===!0){let j=this.type!==un?{minFilter:qt,magFilter:qt}:{};H.map!==null&&H.map.dispose(),H.map=new ln(s.x,s.y,j),H.map.texture.name=Q.name+".shadowMap",H.camera.updateProjectionMatrix()}n.setRenderTarget(H.map),n.clear();let he=H.getViewportCount();for(let j=0;j<he;j++){let ne=H.getViewport(j);o.set(r.x*ne.x,r.y*ne.y,r.x*ne.z,r.y*ne.w),U.viewport(o),H.updateMatrices(Q,j),i=H.getFrustum(),x(R,L,H.camera,Q,this.type)}H.isPointLightShadow!==!0&&this.type===un&&y(H,L),H.needsUpdate=!1}d=this.type,m.needsUpdate=!1,n.setRenderTarget(b,M,I)};function y(T,R){let L=e.update(v);f.defines.VSM_SAMPLES!==T.blurSamples&&(f.defines.VSM_SAMPLES=T.blurSamples,p.defines.VSM_SAMPLES=T.blurSamples,f.needsUpdate=!0,p.needsUpdate=!0),T.mapPass===null&&(T.mapPass=new ln(s.x,s.y)),f.uniforms.shadow_pass.value=T.map.texture,f.uniforms.resolution.value=T.mapSize,f.uniforms.radius.value=T.radius,n.setRenderTarget(T.mapPass),n.clear(),n.renderBufferDirect(R,null,L,f,v,null),p.uniforms.shadow_pass.value=T.mapPass.texture,p.uniforms.resolution.value=T.mapSize,p.uniforms.radius.value=T.radius,n.setRenderTarget(T.map),n.clear(),n.renderBufferDirect(R,null,L,p,v,null)}function w(T,R,L,b){let M=null,I=L.isPointLight===!0?T.customDistanceMaterial:T.customDepthMaterial;if(I!==void 0)M=I;else if(M=L.isPointLight===!0?l:a,n.localClippingEnabled&&R.clipShadows===!0&&Array.isArray(R.clippingPlanes)&&R.clippingPlanes.length!==0||R.displacementMap&&R.displacementScale!==0||R.alphaMap&&R.alphaTest>0||R.map&&R.alphaTest>0||R.alphaToCoverage===!0){let U=M.uuid,B=R.uuid,W=c[U];W===void 0&&(W={},c[U]=W);let V=W[B];V===void 0&&(V=M.clone(),W[B]=V,R.addEventListener("dispose",E)),M=V}if(M.visible=R.visible,M.wireframe=R.wireframe,b===un?M.side=R.shadowSide!==null?R.shadowSide:R.side:M.side=R.shadowSide!==null?R.shadowSide:h[R.side],M.alphaMap=R.alphaMap,M.alphaTest=R.alphaToCoverage===!0?.5:R.alphaTest,M.map=R.map,M.clipShadows=R.clipShadows,M.clippingPlanes=R.clippingPlanes,M.clipIntersection=R.clipIntersection,M.displacementMap=R.displacementMap,M.displacementScale=R.displacementScale,M.displacementBias=R.displacementBias,M.wireframeLinewidth=R.wireframeLinewidth,M.linewidth=R.linewidth,L.isPointLight===!0&&M.isMeshDistanceMaterial===!0){let U=n.properties.get(M);U.light=L}return M}function x(T,R,L,b,M){if(T.visible===!1)return;if(T.layers.test(R.layers)&&(T.isMesh||T.isLine||T.isPoints)&&(T.castShadow||T.receiveShadow&&M===un)&&(!T.frustumCulled||i.intersectsObject(T))){T.modelViewMatrix.multiplyMatrices(L.matrixWorldInverse,T.matrixWorld);let B=e.update(T),W=T.material;if(Array.isArray(W)){let V=B.groups;for(let q=0,Q=V.length;q<Q;q++){let H=V[q],re=W[H.materialIndex];if(re&&re.visible){let he=w(T,re,b,M);T.onBeforeShadow(n,T,R,L,B,he,H),n.renderBufferDirect(L,null,B,he,T,H),T.onAfterShadow(n,T,R,L,B,he,H)}}}else if(W.visible){let V=w(T,W,b,M);T.onBeforeShadow(n,T,R,L,B,V,null),n.renderBufferDirect(L,null,B,V,T,null),T.onAfterShadow(n,T,R,L,B,V,null)}}let U=T.children;for(let B=0,W=U.length;B<W;B++)x(U[B],R,L,b,M)}function E(T){T.target.removeEventListener("dispose",E);for(let L in c){let b=c[L],M=T.target.uuid;M in b&&(b[M].dispose(),delete b[M])}}}var v0={[Zr]:Jr,[$r]:to,[Qr]:no,[ui]:eo,[Jr]:Zr,[to]:$r,[no]:Qr,[eo]:ui};function y0(n,e){function t(){let P=!1,le=new ft,ge=null,Ee=new ft(0,0,0,0);return{setMask:function(se){ge!==se&&!P&&(n.colorMask(se,se,se,se),ge=se)},setLocked:function(se){P=se},setClear:function(se,$,Ae,ze,st){st===!0&&(se*=ze,$*=ze,Ae*=ze),le.set(se,$,Ae,ze),Ee.equals(le)===!1&&(n.clearColor(se,$,Ae,ze),Ee.copy(le))},reset:function(){P=!1,ge=null,Ee.set(-1,0,0,0)}}}function i(){let P=!1,le=!1,ge=null,Ee=null,se=null;return{setReversed:function($){if(le!==$){let Ae=e.get("EXT_clip_control");$?Ae.clipControlEXT(Ae.LOWER_LEFT_EXT,Ae.ZERO_TO_ONE_EXT):Ae.clipControlEXT(Ae.LOWER_LEFT_EXT,Ae.NEGATIVE_ONE_TO_ONE_EXT),le=$;let ze=se;se=null,this.setClear(ze)}},getReversed:function(){return le},setTest:function($){$?Y(n.DEPTH_TEST):O(n.DEPTH_TEST)},setMask:function($){ge!==$&&!P&&(n.depthMask($),ge=$)},setFunc:function($){if(le&&($=v0[$]),Ee!==$){switch($){case Zr:n.depthFunc(n.NEVER);break;case Jr:n.depthFunc(n.ALWAYS);break;case $r:n.depthFunc(n.LESS);break;case ui:n.depthFunc(n.LEQUAL);break;case Qr:n.depthFunc(n.EQUAL);break;case eo:n.depthFunc(n.GEQUAL);break;case to:n.depthFunc(n.GREATER);break;case no:n.depthFunc(n.NOTEQUAL);break;default:n.depthFunc(n.LEQUAL)}Ee=$}},setLocked:function($){P=$},setClear:function($){se!==$&&(le&&($=1-$),n.clearDepth($),se=$)},reset:function(){P=!1,ge=null,Ee=null,se=null,le=!1}}}function s(){let P=!1,le=null,ge=null,Ee=null,se=null,$=null,Ae=null,ze=null,st=null;return{setTest:function(Je){P||(Je?Y(n.STENCIL_TEST):O(n.STENCIL_TEST))},setMask:function(Je){le!==Je&&!P&&(n.stencilMask(Je),le=Je)},setFunc:function(Je,gn,on){(ge!==Je||Ee!==gn||se!==on)&&(n.stencilFunc(Je,gn,on),ge=Je,Ee=gn,se=on)},setOp:function(Je,gn,on){($!==Je||Ae!==gn||ze!==on)&&(n.stencilOp(Je,gn,on),$=Je,Ae=gn,ze=on)},setLocked:function(Je){P=Je},setClear:function(Je){st!==Je&&(n.clearStencil(Je),st=Je)},reset:function(){P=!1,le=null,ge=null,Ee=null,se=null,$=null,Ae=null,ze=null,st=null}}}let r=new t,o=new i,a=new s,l=new WeakMap,c=new WeakMap,u={},h={},f=new WeakMap,p=[],g=null,v=!1,m=null,d=null,y=null,w=null,x=null,E=null,T=null,R=new We(0,0,0),L=0,b=!1,M=null,I=null,U=null,B=null,W=null,V=n.getParameter(n.MAX_COMBINED_TEXTURE_IMAGE_UNITS),q=!1,Q=0,H=n.getParameter(n.VERSION);H.indexOf("WebGL")!==-1?(Q=parseFloat(/^WebGL (\d)/.exec(H)[1]),q=Q>=1):H.indexOf("OpenGL ES")!==-1&&(Q=parseFloat(/^OpenGL ES (\d)/.exec(H)[1]),q=Q>=2);let re=null,he={},j=n.getParameter(n.SCISSOR_BOX),ne=n.getParameter(n.VIEWPORT),pe=new ft().fromArray(j),ce=new ft().fromArray(ne);function ie(P,le,ge,Ee){let se=new Uint8Array(4),$=n.createTexture();n.bindTexture(P,$),n.texParameteri(P,n.TEXTURE_MIN_FILTER,n.NEAREST),n.texParameteri(P,n.TEXTURE_MAG_FILTER,n.NEAREST);for(let Ae=0;Ae<ge;Ae++)P===n.TEXTURE_3D||P===n.TEXTURE_2D_ARRAY?n.texImage3D(le,0,n.RGBA,1,1,Ee,0,n.RGBA,n.UNSIGNED_BYTE,se):n.texImage2D(le+Ae,0,n.RGBA,1,1,0,n.RGBA,n.UNSIGNED_BYTE,se);return $}let z={};z[n.TEXTURE_2D]=ie(n.TEXTURE_2D,n.TEXTURE_2D,1),z[n.TEXTURE_CUBE_MAP]=ie(n.TEXTURE_CUBE_MAP,n.TEXTURE_CUBE_MAP_POSITIVE_X,6),z[n.TEXTURE_2D_ARRAY]=ie(n.TEXTURE_2D_ARRAY,n.TEXTURE_2D_ARRAY,1,1),z[n.TEXTURE_3D]=ie(n.TEXTURE_3D,n.TEXTURE_3D,1,1),r.setClear(0,0,0,1),o.setClear(1),a.setClear(0),Y(n.DEPTH_TEST),o.setFunc(ui),Me(!1),me(Qa),Y(n.CULL_FACE),Be(Cn);function Y(P){u[P]!==!0&&(n.enable(P),u[P]=!0)}function O(P){u[P]!==!1&&(n.disable(P),u[P]=!1)}function ue(P,le){return h[P]!==le?(n.bindFramebuffer(P,le),h[P]=le,P===n.DRAW_FRAMEBUFFER&&(h[n.FRAMEBUFFER]=le),P===n.FRAMEBUFFER&&(h[n.DRAW_FRAMEBUFFER]=le),!0):!1}function ye(P,le){let ge=p,Ee=!1;if(P){ge=f.get(le),ge===void 0&&(ge=[],f.set(le,ge));let se=P.textures;if(ge.length!==se.length||ge[0]!==n.COLOR_ATTACHMENT0){for(let $=0,Ae=se.length;$<Ae;$++)ge[$]=n.COLOR_ATTACHMENT0+$;ge.length=se.length,Ee=!0}}else ge[0]!==n.BACK&&(ge[0]=n.BACK,Ee=!0);Ee&&n.drawBuffers(ge)}function ke(P){return g!==P?(n.useProgram(P),g=P,!0):!1}let at={[Gn]:n.FUNC_ADD,[Vc]:n.FUNC_SUBTRACT,[Hc]:n.FUNC_REVERSE_SUBTRACT};at[Gc]=n.MIN,at[Wc]=n.MAX;let C={[Xc]:n.ZERO,[qc]:n.ONE,[jc]:n.SRC_COLOR,[Mr]:n.SRC_ALPHA,[Qc]:n.SRC_ALPHA_SATURATE,[Jc]:n.DST_COLOR,[Kc]:n.DST_ALPHA,[Yc]:n.ONE_MINUS_SRC_COLOR,[wr]:n.ONE_MINUS_SRC_ALPHA,[$c]:n.ONE_MINUS_DST_COLOR,[Zc]:n.ONE_MINUS_DST_ALPHA,[eu]:n.CONSTANT_COLOR,[tu]:n.ONE_MINUS_CONSTANT_COLOR,[nu]:n.CONSTANT_ALPHA,[iu]:n.ONE_MINUS_CONSTANT_ALPHA};function Be(P,le,ge,Ee,se,$,Ae,ze,st,Je){if(P===Cn){v===!0&&(O(n.BLEND),v=!1);return}if(v===!1&&(Y(n.BLEND),v=!0),P!==zc){if(P!==m||Je!==b){if((d!==Gn||x!==Gn)&&(n.blendEquation(n.FUNC_ADD),d=Gn,x=Gn),Je)switch(P){case ci:n.blendFuncSeparate(n.ONE,n.ONE_MINUS_SRC_ALPHA,n.ONE,n.ONE_MINUS_SRC_ALPHA);break;case Os:n.blendFunc(n.ONE,n.ONE);break;case tl:n.blendFuncSeparate(n.ZERO,n.ONE_MINUS_SRC_COLOR,n.ZERO,n.ONE);break;case nl:n.blendFuncSeparate(n.DST_COLOR,n.ONE_MINUS_SRC_ALPHA,n.ZERO,n.ONE);break;default:console.error("THREE.WebGLState: Invalid blending: ",P);break}else switch(P){case ci:n.blendFuncSeparate(n.SRC_ALPHA,n.ONE_MINUS_SRC_ALPHA,n.ONE,n.ONE_MINUS_SRC_ALPHA);break;case Os:n.blendFuncSeparate(n.SRC_ALPHA,n.ONE,n.ONE,n.ONE);break;case tl:console.error("THREE.WebGLState: SubtractiveBlending requires material.premultipliedAlpha = true");break;case nl:console.error("THREE.WebGLState: MultiplyBlending requires material.premultipliedAlpha = true");break;default:console.error("THREE.WebGLState: Invalid blending: ",P);break}y=null,w=null,E=null,T=null,R.set(0,0,0),L=0,m=P,b=Je}return}se=se||le,$=$||ge,Ae=Ae||Ee,(le!==d||se!==x)&&(n.blendEquationSeparate(at[le],at[se]),d=le,x=se),(ge!==y||Ee!==w||$!==E||Ae!==T)&&(n.blendFuncSeparate(C[ge],C[Ee],C[$],C[Ae]),y=ge,w=Ee,E=$,T=Ae),(ze.equals(R)===!1||st!==L)&&(n.blendColor(ze.r,ze.g,ze.b,st),R.copy(ze),L=st),m=P,b=!1}function de(P,le){P.side===hn?O(n.CULL_FACE):Y(n.CULL_FACE);let ge=P.side===Rt;le&&(ge=!ge),Me(ge),P.blending===ci&&P.transparent===!1?Be(Cn):Be(P.blending,P.blendEquation,P.blendSrc,P.blendDst,P.blendEquationAlpha,P.blendSrcAlpha,P.blendDstAlpha,P.blendColor,P.blendAlpha,P.premultipliedAlpha),o.setFunc(P.depthFunc),o.setTest(P.depthTest),o.setMask(P.depthWrite),r.setMask(P.colorWrite);let Ee=P.stencilWrite;a.setTest(Ee),Ee&&(a.setMask(P.stencilWriteMask),a.setFunc(P.stencilFunc,P.stencilRef,P.stencilFuncMask),a.setOp(P.stencilFail,P.stencilZFail,P.stencilZPass)),ve(P.polygonOffset,P.polygonOffsetFactor,P.polygonOffsetUnits),P.alphaToCoverage===!0?Y(n.SAMPLE_ALPHA_TO_COVERAGE):O(n.SAMPLE_ALPHA_TO_COVERAGE)}function Me(P){M!==P&&(P?n.frontFace(n.CW):n.frontFace(n.CCW),M=P)}function me(P){P!==Oc?(Y(n.CULL_FACE),P!==I&&(P===Qa?n.cullFace(n.BACK):P===Bc?n.cullFace(n.FRONT):n.cullFace(n.FRONT_AND_BACK))):O(n.CULL_FACE),I=P}function Xe(P){P!==U&&(q&&n.lineWidth(P),U=P)}function ve(P,le,ge){P?(Y(n.POLYGON_OFFSET_FILL),(B!==le||W!==ge)&&(n.polygonOffset(le,ge),B=le,W=ge)):O(n.POLYGON_OFFSET_FILL)}function Fe(P){P?Y(n.SCISSOR_TEST):O(n.SCISSOR_TEST)}function it(P){P===void 0&&(P=n.TEXTURE0+V-1),re!==P&&(n.activeTexture(P),re=P)}function Ye(P,le,ge){ge===void 0&&(re===null?ge=n.TEXTURE0+V-1:ge=re);let Ee=he[ge];Ee===void 0&&(Ee={type:void 0,texture:void 0},he[ge]=Ee),(Ee.type!==P||Ee.texture!==le)&&(re!==ge&&(n.activeTexture(ge),re=ge),n.bindTexture(P,le||z[P]),Ee.type=P,Ee.texture=le)}function A(){let P=he[re];P!==void 0&&P.type!==void 0&&(n.bindTexture(P.type,null),P.type=void 0,P.texture=void 0)}function _(){try{n.compressedTexImage2D(...arguments)}catch(P){console.error("THREE.WebGLState:",P)}}function F(){try{n.compressedTexImage3D(...arguments)}catch(P){console.error("THREE.WebGLState:",P)}}function Z(){try{n.texSubImage2D(...arguments)}catch(P){console.error("THREE.WebGLState:",P)}}function te(){try{n.texSubImage3D(...arguments)}catch(P){console.error("THREE.WebGLState:",P)}}function K(){try{n.compressedTexSubImage2D(...arguments)}catch(P){console.error("THREE.WebGLState:",P)}}function Pe(){try{n.compressedTexSubImage3D(...arguments)}catch(P){console.error("THREE.WebGLState:",P)}}function fe(){try{n.texStorage2D(...arguments)}catch(P){console.error("THREE.WebGLState:",P)}}function Ce(){try{n.texStorage3D(...arguments)}catch(P){console.error("THREE.WebGLState:",P)}}function Re(){try{n.texImage2D(...arguments)}catch(P){console.error("THREE.WebGLState:",P)}}function ae(){try{n.texImage3D(...arguments)}catch(P){console.error("THREE.WebGLState:",P)}}function Se(P){pe.equals(P)===!1&&(n.scissor(P.x,P.y,P.z,P.w),pe.copy(P))}function Ue(P){ce.equals(P)===!1&&(n.viewport(P.x,P.y,P.z,P.w),ce.copy(P))}function Ie(P,le){let ge=c.get(le);ge===void 0&&(ge=new WeakMap,c.set(le,ge));let Ee=ge.get(P);Ee===void 0&&(Ee=n.getUniformBlockIndex(le,P.name),ge.set(P,Ee))}function xe(P,le){let Ee=c.get(le).get(P);l.get(le)!==Ee&&(n.uniformBlockBinding(le,Ee,P.__bindingPointIndex),l.set(le,Ee))}function He(){n.disable(n.BLEND),n.disable(n.CULL_FACE),n.disable(n.DEPTH_TEST),n.disable(n.POLYGON_OFFSET_FILL),n.disable(n.SCISSOR_TEST),n.disable(n.STENCIL_TEST),n.disable(n.SAMPLE_ALPHA_TO_COVERAGE),n.blendEquation(n.FUNC_ADD),n.blendFunc(n.ONE,n.ZERO),n.blendFuncSeparate(n.ONE,n.ZERO,n.ONE,n.ZERO),n.blendColor(0,0,0,0),n.colorMask(!0,!0,!0,!0),n.clearColor(0,0,0,0),n.depthMask(!0),n.depthFunc(n.LESS),o.setReversed(!1),n.clearDepth(1),n.stencilMask(4294967295),n.stencilFunc(n.ALWAYS,0,4294967295),n.stencilOp(n.KEEP,n.KEEP,n.KEEP),n.clearStencil(0),n.cullFace(n.BACK),n.frontFace(n.CCW),n.polygonOffset(0,0),n.activeTexture(n.TEXTURE0),n.bindFramebuffer(n.FRAMEBUFFER,null),n.bindFramebuffer(n.DRAW_FRAMEBUFFER,null),n.bindFramebuffer(n.READ_FRAMEBUFFER,null),n.useProgram(null),n.lineWidth(1),n.scissor(0,0,n.canvas.width,n.canvas.height),n.viewport(0,0,n.canvas.width,n.canvas.height),u={},re=null,he={},h={},f=new WeakMap,p=[],g=null,v=!1,m=null,d=null,y=null,w=null,x=null,E=null,T=null,R=new We(0,0,0),L=0,b=!1,M=null,I=null,U=null,B=null,W=null,pe.set(0,0,n.canvas.width,n.canvas.height),ce.set(0,0,n.canvas.width,n.canvas.height),r.reset(),o.reset(),a.reset()}return{buffers:{color:r,depth:o,stencil:a},enable:Y,disable:O,bindFramebuffer:ue,drawBuffers:ye,useProgram:ke,setBlending:Be,setMaterial:de,setFlipSided:Me,setCullFace:me,setLineWidth:Xe,setPolygonOffset:ve,setScissorTest:Fe,activeTexture:it,bindTexture:Ye,unbindTexture:A,compressedTexImage2D:_,compressedTexImage3D:F,texImage2D:Re,texImage3D:ae,updateUBOMapping:Ie,uniformBlockBinding:xe,texStorage2D:fe,texStorage3D:Ce,texSubImage2D:Z,texSubImage3D:te,compressedTexSubImage2D:K,compressedTexSubImage3D:Pe,scissor:Se,viewport:Ue,reset:He}}function _0(n,e,t,i,s,r,o){let a=e.has("WEBGL_multisampled_render_to_texture")?e.get("WEBGL_multisampled_render_to_texture"):null,l=typeof navigator>"u"?!1:/OculusBrowser/g.test(navigator.userAgent),c=new Qe,u=new WeakMap,h,f=new WeakMap,p=!1;try{p=typeof OffscreenCanvas<"u"&&new OffscreenCanvas(1,1).getContext("2d")!==null}catch{}function g(A,_){return p?new OffscreenCanvas(A,_):bs("canvas")}function v(A,_,F){let Z=1,te=Ye(A);if((te.width>F||te.height>F)&&(Z=F/Math.max(te.width,te.height)),Z<1)if(typeof HTMLImageElement<"u"&&A instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&A instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&A instanceof ImageBitmap||typeof VideoFrame<"u"&&A instanceof VideoFrame){let K=Math.floor(Z*te.width),Pe=Math.floor(Z*te.height);h===void 0&&(h=g(K,Pe));let fe=_?g(K,Pe):h;return fe.width=K,fe.height=Pe,fe.getContext("2d").drawImage(A,0,0,K,Pe),console.warn("THREE.WebGLRenderer: Texture has been resized from ("+te.width+"x"+te.height+") to ("+K+"x"+Pe+")."),fe}else return"data"in A&&console.warn("THREE.WebGLRenderer: Image in DataTexture is too big ("+te.width+"x"+te.height+")."),A;return A}function m(A){return A.generateMipmaps}function d(A){n.generateMipmap(A)}function y(A){return A.isWebGLCubeRenderTarget?n.TEXTURE_CUBE_MAP:A.isWebGL3DRenderTarget?n.TEXTURE_3D:A.isWebGLArrayRenderTarget||A.isCompressedArrayTexture?n.TEXTURE_2D_ARRAY:n.TEXTURE_2D}function w(A,_,F,Z,te=!1){if(A!==null){if(n[A]!==void 0)return n[A];console.warn("THREE.WebGLRenderer: Attempt to use non-existing WebGL internal format '"+A+"'")}let K=_;if(_===n.RED&&(F===n.FLOAT&&(K=n.R32F),F===n.HALF_FLOAT&&(K=n.R16F),F===n.UNSIGNED_BYTE&&(K=n.R8)),_===n.RED_INTEGER&&(F===n.UNSIGNED_BYTE&&(K=n.R8UI),F===n.UNSIGNED_SHORT&&(K=n.R16UI),F===n.UNSIGNED_INT&&(K=n.R32UI),F===n.BYTE&&(K=n.R8I),F===n.SHORT&&(K=n.R16I),F===n.INT&&(K=n.R32I)),_===n.RG&&(F===n.FLOAT&&(K=n.RG32F),F===n.HALF_FLOAT&&(K=n.RG16F),F===n.UNSIGNED_BYTE&&(K=n.RG8)),_===n.RG_INTEGER&&(F===n.UNSIGNED_BYTE&&(K=n.RG8UI),F===n.UNSIGNED_SHORT&&(K=n.RG16UI),F===n.UNSIGNED_INT&&(K=n.RG32UI),F===n.BYTE&&(K=n.RG8I),F===n.SHORT&&(K=n.RG16I),F===n.INT&&(K=n.RG32I)),_===n.RGB_INTEGER&&(F===n.UNSIGNED_BYTE&&(K=n.RGB8UI),F===n.UNSIGNED_SHORT&&(K=n.RGB16UI),F===n.UNSIGNED_INT&&(K=n.RGB32UI),F===n.BYTE&&(K=n.RGB8I),F===n.SHORT&&(K=n.RGB16I),F===n.INT&&(K=n.RGB32I)),_===n.RGBA_INTEGER&&(F===n.UNSIGNED_BYTE&&(K=n.RGBA8UI),F===n.UNSIGNED_SHORT&&(K=n.RGBA16UI),F===n.UNSIGNED_INT&&(K=n.RGBA32UI),F===n.BYTE&&(K=n.RGBA8I),F===n.SHORT&&(K=n.RGBA16I),F===n.INT&&(K=n.RGBA32I)),_===n.RGB&&(F===n.UNSIGNED_INT_5_9_9_9_REV&&(K=n.RGB9_E5),F===n.UNSIGNED_INT_10F_11F_11F_REV&&(K=n.R11F_G11F_B10F)),_===n.RGBA){let Pe=te?_s:Ke.getTransfer(Z);F===n.FLOAT&&(K=n.RGBA32F),F===n.HALF_FLOAT&&(K=n.RGBA16F),F===n.UNSIGNED_BYTE&&(K=Pe===$e?n.SRGB8_ALPHA8:n.RGBA8),F===n.UNSIGNED_SHORT_4_4_4_4&&(K=n.RGBA4),F===n.UNSIGNED_SHORT_5_5_5_1&&(K=n.RGB5_A1)}return(K===n.R16F||K===n.R32F||K===n.RG16F||K===n.RG32F||K===n.RGBA16F||K===n.RGBA32F)&&e.get("EXT_color_buffer_float"),K}function x(A,_){let F;return A?_===null||_===Kn||_===Ji?F=n.DEPTH24_STENCIL8:_===fn?F=n.DEPTH32F_STENCIL8:_===Ki&&(F=n.DEPTH24_STENCIL8,console.warn("DepthTexture: 16 bit depth attachment is not supported with stencil. Using 24-bit attachment.")):_===null||_===Kn||_===Ji?F=n.DEPTH_COMPONENT24:_===fn?F=n.DEPTH_COMPONENT32F:_===Ki&&(F=n.DEPTH_COMPONENT16),F}function E(A,_){return m(A)===!0||A.isFramebufferTexture&&A.minFilter!==qt&&A.minFilter!==nn?Math.log2(Math.max(_.width,_.height))+1:A.mipmaps!==void 0&&A.mipmaps.length>0?A.mipmaps.length:A.isCompressedTexture&&Array.isArray(A.image)?_.mipmaps.length:1}function T(A){let _=A.target;_.removeEventListener("dispose",T),L(_),_.isVideoTexture&&u.delete(_)}function R(A){let _=A.target;_.removeEventListener("dispose",R),M(_)}function L(A){let _=i.get(A);if(_.__webglInit===void 0)return;let F=A.source,Z=f.get(F);if(Z){let te=Z[_.__cacheKey];te.usedTimes--,te.usedTimes===0&&b(A),Object.keys(Z).length===0&&f.delete(F)}i.remove(A)}function b(A){let _=i.get(A);n.deleteTexture(_.__webglTexture);let F=A.source,Z=f.get(F);delete Z[_.__cacheKey],o.memory.textures--}function M(A){let _=i.get(A);if(A.depthTexture&&(A.depthTexture.dispose(),i.remove(A.depthTexture)),A.isWebGLCubeRenderTarget)for(let Z=0;Z<6;Z++){if(Array.isArray(_.__webglFramebuffer[Z]))for(let te=0;te<_.__webglFramebuffer[Z].length;te++)n.deleteFramebuffer(_.__webglFramebuffer[Z][te]);else n.deleteFramebuffer(_.__webglFramebuffer[Z]);_.__webglDepthbuffer&&n.deleteRenderbuffer(_.__webglDepthbuffer[Z])}else{if(Array.isArray(_.__webglFramebuffer))for(let Z=0;Z<_.__webglFramebuffer.length;Z++)n.deleteFramebuffer(_.__webglFramebuffer[Z]);else n.deleteFramebuffer(_.__webglFramebuffer);if(_.__webglDepthbuffer&&n.deleteRenderbuffer(_.__webglDepthbuffer),_.__webglMultisampledFramebuffer&&n.deleteFramebuffer(_.__webglMultisampledFramebuffer),_.__webglColorRenderbuffer)for(let Z=0;Z<_.__webglColorRenderbuffer.length;Z++)_.__webglColorRenderbuffer[Z]&&n.deleteRenderbuffer(_.__webglColorRenderbuffer[Z]);_.__webglDepthRenderbuffer&&n.deleteRenderbuffer(_.__webglDepthRenderbuffer)}let F=A.textures;for(let Z=0,te=F.length;Z<te;Z++){let K=i.get(F[Z]);K.__webglTexture&&(n.deleteTexture(K.__webglTexture),o.memory.textures--),i.remove(F[Z])}i.remove(A)}let I=0;function U(){I=0}function B(){let A=I;return A>=s.maxTextures&&console.warn("THREE.WebGLTextures: Trying to use "+A+" texture units while this GPU supports only "+s.maxTextures),I+=1,A}function W(A){let _=[];return _.push(A.wrapS),_.push(A.wrapT),_.push(A.wrapR||0),_.push(A.magFilter),_.push(A.minFilter),_.push(A.anisotropy),_.push(A.internalFormat),_.push(A.format),_.push(A.type),_.push(A.generateMipmaps),_.push(A.premultiplyAlpha),_.push(A.flipY),_.push(A.unpackAlignment),_.push(A.colorSpace),_.join()}function V(A,_){let F=i.get(A);if(A.isVideoTexture&&Fe(A),A.isRenderTargetTexture===!1&&A.isExternalTexture!==!0&&A.version>0&&F.__version!==A.version){let Z=A.image;if(Z===null)console.warn("THREE.WebGLRenderer: Texture marked for update but no image data found.");else if(Z.complete===!1)console.warn("THREE.WebGLRenderer: Texture marked for update but image is incomplete");else{z(F,A,_);return}}else A.isExternalTexture&&(F.__webglTexture=A.sourceTexture?A.sourceTexture:null);t.bindTexture(n.TEXTURE_2D,F.__webglTexture,n.TEXTURE0+_)}function q(A,_){let F=i.get(A);if(A.isRenderTargetTexture===!1&&A.version>0&&F.__version!==A.version){z(F,A,_);return}t.bindTexture(n.TEXTURE_2D_ARRAY,F.__webglTexture,n.TEXTURE0+_)}function Q(A,_){let F=i.get(A);if(A.isRenderTargetTexture===!1&&A.version>0&&F.__version!==A.version){z(F,A,_);return}t.bindTexture(n.TEXTURE_3D,F.__webglTexture,n.TEXTURE0+_)}function H(A,_){let F=i.get(A);if(A.version>0&&F.__version!==A.version){Y(F,A,_);return}t.bindTexture(n.TEXTURE_CUBE_MAP,F.__webglTexture,n.TEXTURE0+_)}let re={[Er]:n.REPEAT,[Hn]:n.CLAMP_TO_EDGE,[Tr]:n.MIRRORED_REPEAT},he={[qt]:n.NEAREST,[fu]:n.NEAREST_MIPMAP_NEAREST,[ks]:n.NEAREST_MIPMAP_LINEAR,[nn]:n.LINEAR,[ro]:n.LINEAR_MIPMAP_NEAREST,[Yn]:n.LINEAR_MIPMAP_LINEAR},j={[yu]:n.NEVER,[wu]:n.ALWAYS,[_u]:n.LESS,[fl]:n.LEQUAL,[xu]:n.EQUAL,[Mu]:n.GEQUAL,[bu]:n.GREATER,[Su]:n.NOTEQUAL};function ne(A,_){if(_.type===fn&&e.has("OES_texture_float_linear")===!1&&(_.magFilter===nn||_.magFilter===ro||_.magFilter===ks||_.magFilter===Yn||_.minFilter===nn||_.minFilter===ro||_.minFilter===ks||_.minFilter===Yn)&&console.warn("THREE.WebGLRenderer: Unable to use linear filtering with floating point textures. OES_texture_float_linear not supported on this device."),n.texParameteri(A,n.TEXTURE_WRAP_S,re[_.wrapS]),n.texParameteri(A,n.TEXTURE_WRAP_T,re[_.wrapT]),(A===n.TEXTURE_3D||A===n.TEXTURE_2D_ARRAY)&&n.texParameteri(A,n.TEXTURE_WRAP_R,re[_.wrapR]),n.texParameteri(A,n.TEXTURE_MAG_FILTER,he[_.magFilter]),n.texParameteri(A,n.TEXTURE_MIN_FILTER,he[_.minFilter]),_.compareFunction&&(n.texParameteri(A,n.TEXTURE_COMPARE_MODE,n.COMPARE_REF_TO_TEXTURE),n.texParameteri(A,n.TEXTURE_COMPARE_FUNC,j[_.compareFunction])),e.has("EXT_texture_filter_anisotropic")===!0){if(_.magFilter===qt||_.minFilter!==ks&&_.minFilter!==Yn||_.type===fn&&e.has("OES_texture_float_linear")===!1)return;if(_.anisotropy>1||i.get(_).__currentAnisotropy){let F=e.get("EXT_texture_filter_anisotropic");n.texParameterf(A,F.TEXTURE_MAX_ANISOTROPY_EXT,Math.min(_.anisotropy,s.getMaxAnisotropy())),i.get(_).__currentAnisotropy=_.anisotropy}}}function pe(A,_){let F=!1;A.__webglInit===void 0&&(A.__webglInit=!0,_.addEventListener("dispose",T));let Z=_.source,te=f.get(Z);te===void 0&&(te={},f.set(Z,te));let K=W(_);if(K!==A.__cacheKey){te[K]===void 0&&(te[K]={texture:n.createTexture(),usedTimes:0},o.memory.textures++,F=!0),te[K].usedTimes++;let Pe=te[A.__cacheKey];Pe!==void 0&&(te[A.__cacheKey].usedTimes--,Pe.usedTimes===0&&b(_)),A.__cacheKey=K,A.__webglTexture=te[K].texture}return F}function ce(A,_,F){return Math.floor(Math.floor(A/F)/_)}function ie(A,_,F,Z){let K=A.updateRanges;if(K.length===0)t.texSubImage2D(n.TEXTURE_2D,0,0,0,_.width,_.height,F,Z,_.data);else{K.sort((ae,Se)=>ae.start-Se.start);let Pe=0;for(let ae=1;ae<K.length;ae++){let Se=K[Pe],Ue=K[ae],Ie=Se.start+Se.count,xe=ce(Ue.start,_.width,4),He=ce(Se.start,_.width,4);Ue.start<=Ie+1&&xe===He&&ce(Ue.start+Ue.count-1,_.width,4)===xe?Se.count=Math.max(Se.count,Ue.start+Ue.count-Se.start):(++Pe,K[Pe]=Ue)}K.length=Pe+1;let fe=n.getParameter(n.UNPACK_ROW_LENGTH),Ce=n.getParameter(n.UNPACK_SKIP_PIXELS),Re=n.getParameter(n.UNPACK_SKIP_ROWS);n.pixelStorei(n.UNPACK_ROW_LENGTH,_.width);for(let ae=0,Se=K.length;ae<Se;ae++){let Ue=K[ae],Ie=Math.floor(Ue.start/4),xe=Math.ceil(Ue.count/4),He=Ie%_.width,P=Math.floor(Ie/_.width),le=xe,ge=1;n.pixelStorei(n.UNPACK_SKIP_PIXELS,He),n.pixelStorei(n.UNPACK_SKIP_ROWS,P),t.texSubImage2D(n.TEXTURE_2D,0,He,P,le,ge,F,Z,_.data)}A.clearUpdateRanges(),n.pixelStorei(n.UNPACK_ROW_LENGTH,fe),n.pixelStorei(n.UNPACK_SKIP_PIXELS,Ce),n.pixelStorei(n.UNPACK_SKIP_ROWS,Re)}}function z(A,_,F){let Z=n.TEXTURE_2D;(_.isDataArrayTexture||_.isCompressedArrayTexture)&&(Z=n.TEXTURE_2D_ARRAY),_.isData3DTexture&&(Z=n.TEXTURE_3D);let te=pe(A,_),K=_.source;t.bindTexture(Z,A.__webglTexture,n.TEXTURE0+F);let Pe=i.get(K);if(K.version!==Pe.__version||te===!0){t.activeTexture(n.TEXTURE0+F);let fe=Ke.getPrimaries(Ke.workingColorSpace),Ce=_.colorSpace===In?null:Ke.getPrimaries(_.colorSpace),Re=_.colorSpace===In||fe===Ce?n.NONE:n.BROWSER_DEFAULT_WEBGL;n.pixelStorei(n.UNPACK_FLIP_Y_WEBGL,_.flipY),n.pixelStorei(n.UNPACK_PREMULTIPLY_ALPHA_WEBGL,_.premultiplyAlpha),n.pixelStorei(n.UNPACK_ALIGNMENT,_.unpackAlignment),n.pixelStorei(n.UNPACK_COLORSPACE_CONVERSION_WEBGL,Re);let ae=v(_.image,!1,s.maxTextureSize);ae=it(_,ae);let Se=r.convert(_.format,_.colorSpace),Ue=r.convert(_.type),Ie=w(_.internalFormat,Se,Ue,_.colorSpace,_.isVideoTexture);ne(Z,_);let xe,He=_.mipmaps,P=_.isVideoTexture!==!0,le=Pe.__version===void 0||te===!0,ge=K.dataReady,Ee=E(_,ae);if(_.isDepthTexture)Ie=x(_.format===$i,_.type),le&&(P?t.texStorage2D(n.TEXTURE_2D,1,Ie,ae.width,ae.height):t.texImage2D(n.TEXTURE_2D,0,Ie,ae.width,ae.height,0,Se,Ue,null));else if(_.isDataTexture)if(He.length>0){P&&le&&t.texStorage2D(n.TEXTURE_2D,Ee,Ie,He[0].width,He[0].height);for(let se=0,$=He.length;se<$;se++)xe=He[se],P?ge&&t.texSubImage2D(n.TEXTURE_2D,se,0,0,xe.width,xe.height,Se,Ue,xe.data):t.texImage2D(n.TEXTURE_2D,se,Ie,xe.width,xe.height,0,Se,Ue,xe.data);_.generateMipmaps=!1}else P?(le&&t.texStorage2D(n.TEXTURE_2D,Ee,Ie,ae.width,ae.height),ge&&ie(_,ae,Se,Ue)):t.texImage2D(n.TEXTURE_2D,0,Ie,ae.width,ae.height,0,Se,Ue,ae.data);else if(_.isCompressedTexture)if(_.isCompressedArrayTexture){P&&le&&t.texStorage3D(n.TEXTURE_2D_ARRAY,Ee,Ie,He[0].width,He[0].height,ae.depth);for(let se=0,$=He.length;se<$;se++)if(xe=He[se],_.format!==Yt)if(Se!==null)if(P){if(ge)if(_.layerUpdates.size>0){let Ae=_l(xe.width,xe.height,_.format,_.type);for(let ze of _.layerUpdates){let st=xe.data.subarray(ze*Ae/xe.data.BYTES_PER_ELEMENT,(ze+1)*Ae/xe.data.BYTES_PER_ELEMENT);t.compressedTexSubImage3D(n.TEXTURE_2D_ARRAY,se,0,0,ze,xe.width,xe.height,1,Se,st)}_.clearLayerUpdates()}else t.compressedTexSubImage3D(n.TEXTURE_2D_ARRAY,se,0,0,0,xe.width,xe.height,ae.depth,Se,xe.data)}else t.compressedTexImage3D(n.TEXTURE_2D_ARRAY,se,Ie,xe.width,xe.height,ae.depth,0,xe.data,0,0);else console.warn("THREE.WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()");else P?ge&&t.texSubImage3D(n.TEXTURE_2D_ARRAY,se,0,0,0,xe.width,xe.height,ae.depth,Se,Ue,xe.data):t.texImage3D(n.TEXTURE_2D_ARRAY,se,Ie,xe.width,xe.height,ae.depth,0,Se,Ue,xe.data)}else{P&&le&&t.texStorage2D(n.TEXTURE_2D,Ee,Ie,He[0].width,He[0].height);for(let se=0,$=He.length;se<$;se++)xe=He[se],_.format!==Yt?Se!==null?P?ge&&t.compressedTexSubImage2D(n.TEXTURE_2D,se,0,0,xe.width,xe.height,Se,xe.data):t.compressedTexImage2D(n.TEXTURE_2D,se,Ie,xe.width,xe.height,0,xe.data):console.warn("THREE.WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()"):P?ge&&t.texSubImage2D(n.TEXTURE_2D,se,0,0,xe.width,xe.height,Se,Ue,xe.data):t.texImage2D(n.TEXTURE_2D,se,Ie,xe.width,xe.height,0,Se,Ue,xe.data)}else if(_.isDataArrayTexture)if(P){if(le&&t.texStorage3D(n.TEXTURE_2D_ARRAY,Ee,Ie,ae.width,ae.height,ae.depth),ge)if(_.layerUpdates.size>0){let se=_l(ae.width,ae.height,_.format,_.type);for(let $ of _.layerUpdates){let Ae=ae.data.subarray($*se/ae.data.BYTES_PER_ELEMENT,($+1)*se/ae.data.BYTES_PER_ELEMENT);t.texSubImage3D(n.TEXTURE_2D_ARRAY,0,0,0,$,ae.width,ae.height,1,Se,Ue,Ae)}_.clearLayerUpdates()}else t.texSubImage3D(n.TEXTURE_2D_ARRAY,0,0,0,0,ae.width,ae.height,ae.depth,Se,Ue,ae.data)}else t.texImage3D(n.TEXTURE_2D_ARRAY,0,Ie,ae.width,ae.height,ae.depth,0,Se,Ue,ae.data);else if(_.isData3DTexture)P?(le&&t.texStorage3D(n.TEXTURE_3D,Ee,Ie,ae.width,ae.height,ae.depth),ge&&t.texSubImage3D(n.TEXTURE_3D,0,0,0,0,ae.width,ae.height,ae.depth,Se,Ue,ae.data)):t.texImage3D(n.TEXTURE_3D,0,Ie,ae.width,ae.height,ae.depth,0,Se,Ue,ae.data);else if(_.isFramebufferTexture){if(le)if(P)t.texStorage2D(n.TEXTURE_2D,Ee,Ie,ae.width,ae.height);else{let se=ae.width,$=ae.height;for(let Ae=0;Ae<Ee;Ae++)t.texImage2D(n.TEXTURE_2D,Ae,Ie,se,$,0,Se,Ue,null),se>>=1,$>>=1}}else if(He.length>0){if(P&&le){let se=Ye(He[0]);t.texStorage2D(n.TEXTURE_2D,Ee,Ie,se.width,se.height)}for(let se=0,$=He.length;se<$;se++)xe=He[se],P?ge&&t.texSubImage2D(n.TEXTURE_2D,se,0,0,Se,Ue,xe):t.texImage2D(n.TEXTURE_2D,se,Ie,Se,Ue,xe);_.generateMipmaps=!1}else if(P){if(le){let se=Ye(ae);t.texStorage2D(n.TEXTURE_2D,Ee,Ie,se.width,se.height)}ge&&t.texSubImage2D(n.TEXTURE_2D,0,0,0,Se,Ue,ae)}else t.texImage2D(n.TEXTURE_2D,0,Ie,Se,Ue,ae);m(_)&&d(Z),Pe.__version=K.version,_.onUpdate&&_.onUpdate(_)}A.__version=_.version}function Y(A,_,F){if(_.image.length!==6)return;let Z=pe(A,_),te=_.source;t.bindTexture(n.TEXTURE_CUBE_MAP,A.__webglTexture,n.TEXTURE0+F);let K=i.get(te);if(te.version!==K.__version||Z===!0){t.activeTexture(n.TEXTURE0+F);let Pe=Ke.getPrimaries(Ke.workingColorSpace),fe=_.colorSpace===In?null:Ke.getPrimaries(_.colorSpace),Ce=_.colorSpace===In||Pe===fe?n.NONE:n.BROWSER_DEFAULT_WEBGL;n.pixelStorei(n.UNPACK_FLIP_Y_WEBGL,_.flipY),n.pixelStorei(n.UNPACK_PREMULTIPLY_ALPHA_WEBGL,_.premultiplyAlpha),n.pixelStorei(n.UNPACK_ALIGNMENT,_.unpackAlignment),n.pixelStorei(n.UNPACK_COLORSPACE_CONVERSION_WEBGL,Ce);let Re=_.isCompressedTexture||_.image[0].isCompressedTexture,ae=_.image[0]&&_.image[0].isDataTexture,Se=[];for(let $=0;$<6;$++)!Re&&!ae?Se[$]=v(_.image[$],!0,s.maxCubemapSize):Se[$]=ae?_.image[$].image:_.image[$],Se[$]=it(_,Se[$]);let Ue=Se[0],Ie=r.convert(_.format,_.colorSpace),xe=r.convert(_.type),He=w(_.internalFormat,Ie,xe,_.colorSpace),P=_.isVideoTexture!==!0,le=K.__version===void 0||Z===!0,ge=te.dataReady,Ee=E(_,Ue);ne(n.TEXTURE_CUBE_MAP,_);let se;if(Re){P&&le&&t.texStorage2D(n.TEXTURE_CUBE_MAP,Ee,He,Ue.width,Ue.height);for(let $=0;$<6;$++){se=Se[$].mipmaps;for(let Ae=0;Ae<se.length;Ae++){let ze=se[Ae];_.format!==Yt?Ie!==null?P?ge&&t.compressedTexSubImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+$,Ae,0,0,ze.width,ze.height,Ie,ze.data):t.compressedTexImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+$,Ae,He,ze.width,ze.height,0,ze.data):console.warn("THREE.WebGLRenderer: Attempt to load unsupported compressed texture format in .setTextureCube()"):P?ge&&t.texSubImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+$,Ae,0,0,ze.width,ze.height,Ie,xe,ze.data):t.texImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+$,Ae,He,ze.width,ze.height,0,Ie,xe,ze.data)}}}else{if(se=_.mipmaps,P&&le){se.length>0&&Ee++;let $=Ye(Se[0]);t.texStorage2D(n.TEXTURE_CUBE_MAP,Ee,He,$.width,$.height)}for(let $=0;$<6;$++)if(ae){P?ge&&t.texSubImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+$,0,0,0,Se[$].width,Se[$].height,Ie,xe,Se[$].data):t.texImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+$,0,He,Se[$].width,Se[$].height,0,Ie,xe,Se[$].data);for(let Ae=0;Ae<se.length;Ae++){let st=se[Ae].image[$].image;P?ge&&t.texSubImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+$,Ae+1,0,0,st.width,st.height,Ie,xe,st.data):t.texImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+$,Ae+1,He,st.width,st.height,0,Ie,xe,st.data)}}else{P?ge&&t.texSubImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+$,0,0,0,Ie,xe,Se[$]):t.texImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+$,0,He,Ie,xe,Se[$]);for(let Ae=0;Ae<se.length;Ae++){let ze=se[Ae];P?ge&&t.texSubImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+$,Ae+1,0,0,Ie,xe,ze.image[$]):t.texImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+$,Ae+1,He,Ie,xe,ze.image[$])}}}m(_)&&d(n.TEXTURE_CUBE_MAP),K.__version=te.version,_.onUpdate&&_.onUpdate(_)}A.__version=_.version}function O(A,_,F,Z,te,K){let Pe=r.convert(F.format,F.colorSpace),fe=r.convert(F.type),Ce=w(F.internalFormat,Pe,fe,F.colorSpace),Re=i.get(_),ae=i.get(F);if(ae.__renderTarget=_,!Re.__hasExternalTextures){let Se=Math.max(1,_.width>>K),Ue=Math.max(1,_.height>>K);te===n.TEXTURE_3D||te===n.TEXTURE_2D_ARRAY?t.texImage3D(te,K,Ce,Se,Ue,_.depth,0,Pe,fe,null):t.texImage2D(te,K,Ce,Se,Ue,0,Pe,fe,null)}t.bindFramebuffer(n.FRAMEBUFFER,A),ve(_)?a.framebufferTexture2DMultisampleEXT(n.FRAMEBUFFER,Z,te,ae.__webglTexture,0,Xe(_)):(te===n.TEXTURE_2D||te>=n.TEXTURE_CUBE_MAP_POSITIVE_X&&te<=n.TEXTURE_CUBE_MAP_NEGATIVE_Z)&&n.framebufferTexture2D(n.FRAMEBUFFER,Z,te,ae.__webglTexture,K),t.bindFramebuffer(n.FRAMEBUFFER,null)}function ue(A,_,F){if(n.bindRenderbuffer(n.RENDERBUFFER,A),_.depthBuffer){let Z=_.depthTexture,te=Z&&Z.isDepthTexture?Z.type:null,K=x(_.stencilBuffer,te),Pe=_.stencilBuffer?n.DEPTH_STENCIL_ATTACHMENT:n.DEPTH_ATTACHMENT,fe=Xe(_);ve(_)?a.renderbufferStorageMultisampleEXT(n.RENDERBUFFER,fe,K,_.width,_.height):F?n.renderbufferStorageMultisample(n.RENDERBUFFER,fe,K,_.width,_.height):n.renderbufferStorage(n.RENDERBUFFER,K,_.width,_.height),n.framebufferRenderbuffer(n.FRAMEBUFFER,Pe,n.RENDERBUFFER,A)}else{let Z=_.textures;for(let te=0;te<Z.length;te++){let K=Z[te],Pe=r.convert(K.format,K.colorSpace),fe=r.convert(K.type),Ce=w(K.internalFormat,Pe,fe,K.colorSpace),Re=Xe(_);F&&ve(_)===!1?n.renderbufferStorageMultisample(n.RENDERBUFFER,Re,Ce,_.width,_.height):ve(_)?a.renderbufferStorageMultisampleEXT(n.RENDERBUFFER,Re,Ce,_.width,_.height):n.renderbufferStorage(n.RENDERBUFFER,Ce,_.width,_.height)}}n.bindRenderbuffer(n.RENDERBUFFER,null)}function ye(A,_){if(_&&_.isWebGLCubeRenderTarget)throw new Error("Depth Texture with cube render targets is not supported");if(t.bindFramebuffer(n.FRAMEBUFFER,A),!(_.depthTexture&&_.depthTexture.isDepthTexture))throw new Error("renderTarget.depthTexture must be an instance of THREE.DepthTexture");let Z=i.get(_.depthTexture);Z.__renderTarget=_,(!Z.__webglTexture||_.depthTexture.image.width!==_.width||_.depthTexture.image.height!==_.height)&&(_.depthTexture.image.width=_.width,_.depthTexture.image.height=_.height,_.depthTexture.needsUpdate=!0),V(_.depthTexture,0);let te=Z.__webglTexture,K=Xe(_);if(_.depthTexture.format===Gi)ve(_)?a.framebufferTexture2DMultisampleEXT(n.FRAMEBUFFER,n.DEPTH_ATTACHMENT,n.TEXTURE_2D,te,0,K):n.framebufferTexture2D(n.FRAMEBUFFER,n.DEPTH_ATTACHMENT,n.TEXTURE_2D,te,0);else if(_.depthTexture.format===$i)ve(_)?a.framebufferTexture2DMultisampleEXT(n.FRAMEBUFFER,n.DEPTH_STENCIL_ATTACHMENT,n.TEXTURE_2D,te,0,K):n.framebufferTexture2D(n.FRAMEBUFFER,n.DEPTH_STENCIL_ATTACHMENT,n.TEXTURE_2D,te,0);else throw new Error("Unknown depthTexture format")}function ke(A){let _=i.get(A),F=A.isWebGLCubeRenderTarget===!0;if(_.__boundDepthTexture!==A.depthTexture){let Z=A.depthTexture;if(_.__depthDisposeCallback&&_.__depthDisposeCallback(),Z){let te=()=>{delete _.__boundDepthTexture,delete _.__depthDisposeCallback,Z.removeEventListener("dispose",te)};Z.addEventListener("dispose",te),_.__depthDisposeCallback=te}_.__boundDepthTexture=Z}if(A.depthTexture&&!_.__autoAllocateDepthBuffer){if(F)throw new Error("target.depthTexture not supported in Cube render targets");let Z=A.texture.mipmaps;Z&&Z.length>0?ye(_.__webglFramebuffer[0],A):ye(_.__webglFramebuffer,A)}else if(F){_.__webglDepthbuffer=[];for(let Z=0;Z<6;Z++)if(t.bindFramebuffer(n.FRAMEBUFFER,_.__webglFramebuffer[Z]),_.__webglDepthbuffer[Z]===void 0)_.__webglDepthbuffer[Z]=n.createRenderbuffer(),ue(_.__webglDepthbuffer[Z],A,!1);else{let te=A.stencilBuffer?n.DEPTH_STENCIL_ATTACHMENT:n.DEPTH_ATTACHMENT,K=_.__webglDepthbuffer[Z];n.bindRenderbuffer(n.RENDERBUFFER,K),n.framebufferRenderbuffer(n.FRAMEBUFFER,te,n.RENDERBUFFER,K)}}else{let Z=A.texture.mipmaps;if(Z&&Z.length>0?t.bindFramebuffer(n.FRAMEBUFFER,_.__webglFramebuffer[0]):t.bindFramebuffer(n.FRAMEBUFFER,_.__webglFramebuffer),_.__webglDepthbuffer===void 0)_.__webglDepthbuffer=n.createRenderbuffer(),ue(_.__webglDepthbuffer,A,!1);else{let te=A.stencilBuffer?n.DEPTH_STENCIL_ATTACHMENT:n.DEPTH_ATTACHMENT,K=_.__webglDepthbuffer;n.bindRenderbuffer(n.RENDERBUFFER,K),n.framebufferRenderbuffer(n.FRAMEBUFFER,te,n.RENDERBUFFER,K)}}t.bindFramebuffer(n.FRAMEBUFFER,null)}function at(A,_,F){let Z=i.get(A);_!==void 0&&O(Z.__webglFramebuffer,A,A.texture,n.COLOR_ATTACHMENT0,n.TEXTURE_2D,0),F!==void 0&&ke(A)}function C(A){let _=A.texture,F=i.get(A),Z=i.get(_);A.addEventListener("dispose",R);let te=A.textures,K=A.isWebGLCubeRenderTarget===!0,Pe=te.length>1;if(Pe||(Z.__webglTexture===void 0&&(Z.__webglTexture=n.createTexture()),Z.__version=_.version,o.memory.textures++),K){F.__webglFramebuffer=[];for(let fe=0;fe<6;fe++)if(_.mipmaps&&_.mipmaps.length>0){F.__webglFramebuffer[fe]=[];for(let Ce=0;Ce<_.mipmaps.length;Ce++)F.__webglFramebuffer[fe][Ce]=n.createFramebuffer()}else F.__webglFramebuffer[fe]=n.createFramebuffer()}else{if(_.mipmaps&&_.mipmaps.length>0){F.__webglFramebuffer=[];for(let fe=0;fe<_.mipmaps.length;fe++)F.__webglFramebuffer[fe]=n.createFramebuffer()}else F.__webglFramebuffer=n.createFramebuffer();if(Pe)for(let fe=0,Ce=te.length;fe<Ce;fe++){let Re=i.get(te[fe]);Re.__webglTexture===void 0&&(Re.__webglTexture=n.createTexture(),o.memory.textures++)}if(A.samples>0&&ve(A)===!1){F.__webglMultisampledFramebuffer=n.createFramebuffer(),F.__webglColorRenderbuffer=[],t.bindFramebuffer(n.FRAMEBUFFER,F.__webglMultisampledFramebuffer);for(let fe=0;fe<te.length;fe++){let Ce=te[fe];F.__webglColorRenderbuffer[fe]=n.createRenderbuffer(),n.bindRenderbuffer(n.RENDERBUFFER,F.__webglColorRenderbuffer[fe]);let Re=r.convert(Ce.format,Ce.colorSpace),ae=r.convert(Ce.type),Se=w(Ce.internalFormat,Re,ae,Ce.colorSpace,A.isXRRenderTarget===!0),Ue=Xe(A);n.renderbufferStorageMultisample(n.RENDERBUFFER,Ue,Se,A.width,A.height),n.framebufferRenderbuffer(n.FRAMEBUFFER,n.COLOR_ATTACHMENT0+fe,n.RENDERBUFFER,F.__webglColorRenderbuffer[fe])}n.bindRenderbuffer(n.RENDERBUFFER,null),A.depthBuffer&&(F.__webglDepthRenderbuffer=n.createRenderbuffer(),ue(F.__webglDepthRenderbuffer,A,!0)),t.bindFramebuffer(n.FRAMEBUFFER,null)}}if(K){t.bindTexture(n.TEXTURE_CUBE_MAP,Z.__webglTexture),ne(n.TEXTURE_CUBE_MAP,_);for(let fe=0;fe<6;fe++)if(_.mipmaps&&_.mipmaps.length>0)for(let Ce=0;Ce<_.mipmaps.length;Ce++)O(F.__webglFramebuffer[fe][Ce],A,_,n.COLOR_ATTACHMENT0,n.TEXTURE_CUBE_MAP_POSITIVE_X+fe,Ce);else O(F.__webglFramebuffer[fe],A,_,n.COLOR_ATTACHMENT0,n.TEXTURE_CUBE_MAP_POSITIVE_X+fe,0);m(_)&&d(n.TEXTURE_CUBE_MAP),t.unbindTexture()}else if(Pe){for(let fe=0,Ce=te.length;fe<Ce;fe++){let Re=te[fe],ae=i.get(Re),Se=n.TEXTURE_2D;(A.isWebGL3DRenderTarget||A.isWebGLArrayRenderTarget)&&(Se=A.isWebGL3DRenderTarget?n.TEXTURE_3D:n.TEXTURE_2D_ARRAY),t.bindTexture(Se,ae.__webglTexture),ne(Se,Re),O(F.__webglFramebuffer,A,Re,n.COLOR_ATTACHMENT0+fe,Se,0),m(Re)&&d(Se)}t.unbindTexture()}else{let fe=n.TEXTURE_2D;if((A.isWebGL3DRenderTarget||A.isWebGLArrayRenderTarget)&&(fe=A.isWebGL3DRenderTarget?n.TEXTURE_3D:n.TEXTURE_2D_ARRAY),t.bindTexture(fe,Z.__webglTexture),ne(fe,_),_.mipmaps&&_.mipmaps.length>0)for(let Ce=0;Ce<_.mipmaps.length;Ce++)O(F.__webglFramebuffer[Ce],A,_,n.COLOR_ATTACHMENT0,fe,Ce);else O(F.__webglFramebuffer,A,_,n.COLOR_ATTACHMENT0,fe,0);m(_)&&d(fe),t.unbindTexture()}A.depthBuffer&&ke(A)}function Be(A){let _=A.textures;for(let F=0,Z=_.length;F<Z;F++){let te=_[F];if(m(te)){let K=y(A),Pe=i.get(te).__webglTexture;t.bindTexture(K,Pe),d(K),t.unbindTexture()}}}let de=[],Me=[];function me(A){if(A.samples>0){if(ve(A)===!1){let _=A.textures,F=A.width,Z=A.height,te=n.COLOR_BUFFER_BIT,K=A.stencilBuffer?n.DEPTH_STENCIL_ATTACHMENT:n.DEPTH_ATTACHMENT,Pe=i.get(A),fe=_.length>1;if(fe)for(let Re=0;Re<_.length;Re++)t.bindFramebuffer(n.FRAMEBUFFER,Pe.__webglMultisampledFramebuffer),n.framebufferRenderbuffer(n.FRAMEBUFFER,n.COLOR_ATTACHMENT0+Re,n.RENDERBUFFER,null),t.bindFramebuffer(n.FRAMEBUFFER,Pe.__webglFramebuffer),n.framebufferTexture2D(n.DRAW_FRAMEBUFFER,n.COLOR_ATTACHMENT0+Re,n.TEXTURE_2D,null,0);t.bindFramebuffer(n.READ_FRAMEBUFFER,Pe.__webglMultisampledFramebuffer);let Ce=A.texture.mipmaps;Ce&&Ce.length>0?t.bindFramebuffer(n.DRAW_FRAMEBUFFER,Pe.__webglFramebuffer[0]):t.bindFramebuffer(n.DRAW_FRAMEBUFFER,Pe.__webglFramebuffer);for(let Re=0;Re<_.length;Re++){if(A.resolveDepthBuffer&&(A.depthBuffer&&(te|=n.DEPTH_BUFFER_BIT),A.stencilBuffer&&A.resolveStencilBuffer&&(te|=n.STENCIL_BUFFER_BIT)),fe){n.framebufferRenderbuffer(n.READ_FRAMEBUFFER,n.COLOR_ATTACHMENT0,n.RENDERBUFFER,Pe.__webglColorRenderbuffer[Re]);let ae=i.get(_[Re]).__webglTexture;n.framebufferTexture2D(n.DRAW_FRAMEBUFFER,n.COLOR_ATTACHMENT0,n.TEXTURE_2D,ae,0)}n.blitFramebuffer(0,0,F,Z,0,0,F,Z,te,n.NEAREST),l===!0&&(de.length=0,Me.length=0,de.push(n.COLOR_ATTACHMENT0+Re),A.depthBuffer&&A.resolveDepthBuffer===!1&&(de.push(K),Me.push(K),n.invalidateFramebuffer(n.DRAW_FRAMEBUFFER,Me)),n.invalidateFramebuffer(n.READ_FRAMEBUFFER,de))}if(t.bindFramebuffer(n.READ_FRAMEBUFFER,null),t.bindFramebuffer(n.DRAW_FRAMEBUFFER,null),fe)for(let Re=0;Re<_.length;Re++){t.bindFramebuffer(n.FRAMEBUFFER,Pe.__webglMultisampledFramebuffer),n.framebufferRenderbuffer(n.FRAMEBUFFER,n.COLOR_ATTACHMENT0+Re,n.RENDERBUFFER,Pe.__webglColorRenderbuffer[Re]);let ae=i.get(_[Re]).__webglTexture;t.bindFramebuffer(n.FRAMEBUFFER,Pe.__webglFramebuffer),n.framebufferTexture2D(n.DRAW_FRAMEBUFFER,n.COLOR_ATTACHMENT0+Re,n.TEXTURE_2D,ae,0)}t.bindFramebuffer(n.DRAW_FRAMEBUFFER,Pe.__webglMultisampledFramebuffer)}else if(A.depthBuffer&&A.resolveDepthBuffer===!1&&l){let _=A.stencilBuffer?n.DEPTH_STENCIL_ATTACHMENT:n.DEPTH_ATTACHMENT;n.invalidateFramebuffer(n.DRAW_FRAMEBUFFER,[_])}}}function Xe(A){return Math.min(s.maxSamples,A.samples)}function ve(A){let _=i.get(A);return A.samples>0&&e.has("WEBGL_multisampled_render_to_texture")===!0&&_.__useRenderToTexture!==!1}function Fe(A){let _=o.render.frame;u.get(A)!==_&&(u.set(A,_),A.update())}function it(A,_){let F=A.colorSpace,Z=A.format,te=A.type;return A.isCompressedTexture===!0||A.isVideoTexture===!0||F!==hi&&F!==In&&(Ke.getTransfer(F)===$e?(Z!==Yt||te!==dn)&&console.warn("THREE.WebGLTextures: sRGB encoded textures have to use RGBAFormat and UnsignedByteType."):console.error("THREE.WebGLTextures: Unsupported texture color space:",F)),_}function Ye(A){return typeof HTMLImageElement<"u"&&A instanceof HTMLImageElement?(c.width=A.naturalWidth||A.width,c.height=A.naturalHeight||A.height):typeof VideoFrame<"u"&&A instanceof VideoFrame?(c.width=A.displayWidth,c.height=A.displayHeight):(c.width=A.width,c.height=A.height),c}this.allocateTextureUnit=B,this.resetTextureUnits=U,this.setTexture2D=V,this.setTexture2DArray=q,this.setTexture3D=Q,this.setTextureCube=H,this.rebindTextures=at,this.setupRenderTarget=C,this.updateRenderTargetMipmap=Be,this.updateMultisampleRenderTarget=me,this.setupDepthRenderbuffer=ke,this.setupFrameBufferTexture=O,this.useMultisampledRTT=ve}function x0(n,e){function t(i,s=In){let r,o=Ke.getTransfer(s);if(i===dn)return n.UNSIGNED_BYTE;if(i===ao)return n.UNSIGNED_SHORT_4_4_4_4;if(i===lo)return n.UNSIGNED_SHORT_5_5_5_1;if(i===al)return n.UNSIGNED_INT_5_9_9_9_REV;if(i===ll)return n.UNSIGNED_INT_10F_11F_11F_REV;if(i===rl)return n.BYTE;if(i===ol)return n.SHORT;if(i===Ki)return n.UNSIGNED_SHORT;if(i===oo)return n.INT;if(i===Kn)return n.UNSIGNED_INT;if(i===fn)return n.FLOAT;if(i===Zi)return n.HALF_FLOAT;if(i===cl)return n.ALPHA;if(i===ul)return n.RGB;if(i===Yt)return n.RGBA;if(i===Gi)return n.DEPTH_COMPONENT;if(i===$i)return n.DEPTH_STENCIL;if(i===hl)return n.RED;if(i===co)return n.RED_INTEGER;if(i===dl)return n.RG;if(i===uo)return n.RG_INTEGER;if(i===ho)return n.RGBA_INTEGER;if(i===zs||i===Vs||i===Hs||i===Gs)if(o===$e)if(r=e.get("WEBGL_compressed_texture_s3tc_srgb"),r!==null){if(i===zs)return r.COMPRESSED_SRGB_S3TC_DXT1_EXT;if(i===Vs)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT1_EXT;if(i===Hs)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT3_EXT;if(i===Gs)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT5_EXT}else return null;else if(r=e.get("WEBGL_compressed_texture_s3tc"),r!==null){if(i===zs)return r.COMPRESSED_RGB_S3TC_DXT1_EXT;if(i===Vs)return r.COMPRESSED_RGBA_S3TC_DXT1_EXT;if(i===Hs)return r.COMPRESSED_RGBA_S3TC_DXT3_EXT;if(i===Gs)return r.COMPRESSED_RGBA_S3TC_DXT5_EXT}else return null;if(i===fo||i===po||i===mo||i===go)if(r=e.get("WEBGL_compressed_texture_pvrtc"),r!==null){if(i===fo)return r.COMPRESSED_RGB_PVRTC_4BPPV1_IMG;if(i===po)return r.COMPRESSED_RGB_PVRTC_2BPPV1_IMG;if(i===mo)return r.COMPRESSED_RGBA_PVRTC_4BPPV1_IMG;if(i===go)return r.COMPRESSED_RGBA_PVRTC_2BPPV1_IMG}else return null;if(i===vo||i===yo||i===_o)if(r=e.get("WEBGL_compressed_texture_etc"),r!==null){if(i===vo||i===yo)return o===$e?r.COMPRESSED_SRGB8_ETC2:r.COMPRESSED_RGB8_ETC2;if(i===_o)return o===$e?r.COMPRESSED_SRGB8_ALPHA8_ETC2_EAC:r.COMPRESSED_RGBA8_ETC2_EAC}else return null;if(i===xo||i===bo||i===So||i===Mo||i===wo||i===Eo||i===To||i===Ao||i===Co||i===Ro||i===Io||i===Po||i===Lo||i===Do)if(r=e.get("WEBGL_compressed_texture_astc"),r!==null){if(i===xo)return o===$e?r.COMPRESSED_SRGB8_ALPHA8_ASTC_4x4_KHR:r.COMPRESSED_RGBA_ASTC_4x4_KHR;if(i===bo)return o===$e?r.COMPRESSED_SRGB8_ALPHA8_ASTC_5x4_KHR:r.COMPRESSED_RGBA_ASTC_5x4_KHR;if(i===So)return o===$e?r.COMPRESSED_SRGB8_ALPHA8_ASTC_5x5_KHR:r.COMPRESSED_RGBA_ASTC_5x5_KHR;if(i===Mo)return o===$e?r.COMPRESSED_SRGB8_ALPHA8_ASTC_6x5_KHR:r.COMPRESSED_RGBA_ASTC_6x5_KHR;if(i===wo)return o===$e?r.COMPRESSED_SRGB8_ALPHA8_ASTC_6x6_KHR:r.COMPRESSED_RGBA_ASTC_6x6_KHR;if(i===Eo)return o===$e?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x5_KHR:r.COMPRESSED_RGBA_ASTC_8x5_KHR;if(i===To)return o===$e?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x6_KHR:r.COMPRESSED_RGBA_ASTC_8x6_KHR;if(i===Ao)return o===$e?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x8_KHR:r.COMPRESSED_RGBA_ASTC_8x8_KHR;if(i===Co)return o===$e?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x5_KHR:r.COMPRESSED_RGBA_ASTC_10x5_KHR;if(i===Ro)return o===$e?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x6_KHR:r.COMPRESSED_RGBA_ASTC_10x6_KHR;if(i===Io)return o===$e?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x8_KHR:r.COMPRESSED_RGBA_ASTC_10x8_KHR;if(i===Po)return o===$e?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x10_KHR:r.COMPRESSED_RGBA_ASTC_10x10_KHR;if(i===Lo)return o===$e?r.COMPRESSED_SRGB8_ALPHA8_ASTC_12x10_KHR:r.COMPRESSED_RGBA_ASTC_12x10_KHR;if(i===Do)return o===$e?r.COMPRESSED_SRGB8_ALPHA8_ASTC_12x12_KHR:r.COMPRESSED_RGBA_ASTC_12x12_KHR}else return null;if(i===No||i===Uo||i===Fo)if(r=e.get("EXT_texture_compression_bptc"),r!==null){if(i===No)return o===$e?r.COMPRESSED_SRGB_ALPHA_BPTC_UNORM_EXT:r.COMPRESSED_RGBA_BPTC_UNORM_EXT;if(i===Uo)return r.COMPRESSED_RGB_BPTC_SIGNED_FLOAT_EXT;if(i===Fo)return r.COMPRESSED_RGB_BPTC_UNSIGNED_FLOAT_EXT}else return null;if(i===Oo||i===Bo||i===ko||i===zo)if(r=e.get("EXT_texture_compression_rgtc"),r!==null){if(i===Oo)return r.COMPRESSED_RED_RGTC1_EXT;if(i===Bo)return r.COMPRESSED_SIGNED_RED_RGTC1_EXT;if(i===ko)return r.COMPRESSED_RED_GREEN_RGTC2_EXT;if(i===zo)return r.COMPRESSED_SIGNED_RED_GREEN_RGTC2_EXT}else return null;return i===Ji?n.UNSIGNED_INT_24_8:n[i]!==void 0?n[i]:null}return{convert:t}}var b0=`
void main() {

	gl_Position = vec4( position, 1.0 );

}`,S0=`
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

}`,Ll=class{constructor(){this.texture=null,this.mesh=null,this.depthNear=0,this.depthFar=0}init(e,t){if(this.texture===null){let i=new Ns(e.texture);(e.depthNear!==t.depthNear||e.depthFar!==t.depthFar)&&(this.depthNear=e.depthNear,this.depthFar=e.depthFar),this.texture=i}}getMesh(e){if(this.texture!==null&&this.mesh===null){let t=e.cameras[0].viewport,i=new rn({vertexShader:b0,fragmentShader:S0,uniforms:{depthColor:{value:this.texture},depthWidth:{value:t.z},depthHeight:{value:t.w}}});this.mesh=new jt(new Us(20,20),i)}return this.mesh}reset(){this.texture=null,this.mesh=null}getDepthTexture(){return this.texture}},Dl=class extends Tn{constructor(e,t){super();let i=this,s=null,r=1,o=null,a="local-floor",l=1,c=null,u=null,h=null,f=null,p=null,g=null,v=typeof XRWebGLBinding<"u",m=new Ll,d={},y=t.getContextAttributes(),w=null,x=null,E=[],T=[],R=new Qe,L=null,b=new Mt;b.viewport=new ft;let M=new Mt;M.viewport=new ft;let I=[b,M],U=new Kr,B=null,W=null;this.cameraAutoUpdate=!0,this.enabled=!1,this.isPresenting=!1,this.getController=function(z){let Y=E[z];return Y===void 0&&(Y=new ji,E[z]=Y),Y.getTargetRaySpace()},this.getControllerGrip=function(z){let Y=E[z];return Y===void 0&&(Y=new ji,E[z]=Y),Y.getGripSpace()},this.getHand=function(z){let Y=E[z];return Y===void 0&&(Y=new ji,E[z]=Y),Y.getHandSpace()};function V(z){let Y=T.indexOf(z.inputSource);if(Y===-1)return;let O=E[Y];O!==void 0&&(O.update(z.inputSource,z.frame,c||o),O.dispatchEvent({type:z.type,data:z.inputSource}))}function q(){s.removeEventListener("select",V),s.removeEventListener("selectstart",V),s.removeEventListener("selectend",V),s.removeEventListener("squeeze",V),s.removeEventListener("squeezestart",V),s.removeEventListener("squeezeend",V),s.removeEventListener("end",q),s.removeEventListener("inputsourceschange",Q);for(let z=0;z<E.length;z++){let Y=T[z];Y!==null&&(T[z]=null,E[z].disconnect(Y))}B=null,W=null,m.reset();for(let z in d)delete d[z];e.setRenderTarget(w),p=null,f=null,h=null,s=null,x=null,ie.stop(),i.isPresenting=!1,e.setPixelRatio(L),e.setSize(R.width,R.height,!1),i.dispatchEvent({type:"sessionend"})}this.setFramebufferScaleFactor=function(z){r=z,i.isPresenting===!0&&console.warn("THREE.WebXRManager: Cannot change framebuffer scale while presenting.")},this.setReferenceSpaceType=function(z){a=z,i.isPresenting===!0&&console.warn("THREE.WebXRManager: Cannot change reference space type while presenting.")},this.getReferenceSpace=function(){return c||o},this.setReferenceSpace=function(z){c=z},this.getBaseLayer=function(){return f!==null?f:p},this.getBinding=function(){return h===null&&v&&(h=new XRWebGLBinding(s,t)),h},this.getFrame=function(){return g},this.getSession=function(){return s},this.setSession=async function(z){if(s=z,s!==null){if(w=e.getRenderTarget(),s.addEventListener("select",V),s.addEventListener("selectstart",V),s.addEventListener("selectend",V),s.addEventListener("squeeze",V),s.addEventListener("squeezestart",V),s.addEventListener("squeezeend",V),s.addEventListener("end",q),s.addEventListener("inputsourceschange",Q),y.xrCompatible!==!0&&await t.makeXRCompatible(),L=e.getPixelRatio(),e.getSize(R),v&&"createProjectionLayer"in XRWebGLBinding.prototype){let O=null,ue=null,ye=null;y.depth&&(ye=y.stencil?t.DEPTH24_STENCIL8:t.DEPTH_COMPONENT24,O=y.stencil?$i:Gi,ue=y.stencil?Ji:Kn);let ke={colorFormat:t.RGBA8,depthFormat:ye,scaleFactor:r};h=this.getBinding(),f=h.createProjectionLayer(ke),s.updateRenderState({layers:[f]}),e.setPixelRatio(1),e.setSize(f.textureWidth,f.textureHeight,!1),x=new ln(f.textureWidth,f.textureHeight,{format:Yt,type:dn,depthTexture:new Ds(f.textureWidth,f.textureHeight,ue,void 0,void 0,void 0,void 0,void 0,void 0,O),stencilBuffer:y.stencil,colorSpace:e.outputColorSpace,samples:y.antialias?4:0,resolveDepthBuffer:f.ignoreDepthValues===!1,resolveStencilBuffer:f.ignoreDepthValues===!1})}else{let O={antialias:y.antialias,alpha:!0,depth:y.depth,stencil:y.stencil,framebufferScaleFactor:r};p=new XRWebGLLayer(s,t,O),s.updateRenderState({baseLayer:p}),e.setPixelRatio(1),e.setSize(p.framebufferWidth,p.framebufferHeight,!1),x=new ln(p.framebufferWidth,p.framebufferHeight,{format:Yt,type:dn,colorSpace:e.outputColorSpace,stencilBuffer:y.stencil,resolveDepthBuffer:p.ignoreDepthValues===!1,resolveStencilBuffer:p.ignoreDepthValues===!1})}x.isXRRenderTarget=!0,this.setFoveation(l),c=null,o=await s.requestReferenceSpace(a),ie.setContext(s),ie.start(),i.isPresenting=!0,i.dispatchEvent({type:"sessionstart"})}},this.getEnvironmentBlendMode=function(){if(s!==null)return s.environmentBlendMode},this.getDepthTexture=function(){return m.getDepthTexture()};function Q(z){for(let Y=0;Y<z.removed.length;Y++){let O=z.removed[Y],ue=T.indexOf(O);ue>=0&&(T[ue]=null,E[ue].disconnect(O))}for(let Y=0;Y<z.added.length;Y++){let O=z.added[Y],ue=T.indexOf(O);if(ue===-1){for(let ke=0;ke<E.length;ke++)if(ke>=T.length){T.push(O),ue=ke;break}else if(T[ke]===null){T[ke]=O,ue=ke;break}if(ue===-1)break}let ye=E[ue];ye&&ye.connect(O)}}let H=new k,re=new k;function he(z,Y,O){H.setFromMatrixPosition(Y.matrixWorld),re.setFromMatrixPosition(O.matrixWorld);let ue=H.distanceTo(re),ye=Y.projectionMatrix.elements,ke=O.projectionMatrix.elements,at=ye[14]/(ye[10]-1),C=ye[14]/(ye[10]+1),Be=(ye[9]+1)/ye[5],de=(ye[9]-1)/ye[5],Me=(ye[8]-1)/ye[0],me=(ke[8]+1)/ke[0],Xe=at*Me,ve=at*me,Fe=ue/(-Me+me),it=Fe*-Me;if(Y.matrixWorld.decompose(z.position,z.quaternion,z.scale),z.translateX(it),z.translateZ(Fe),z.matrixWorld.compose(z.position,z.quaternion,z.scale),z.matrixWorldInverse.copy(z.matrixWorld).invert(),ye[10]===-1)z.projectionMatrix.copy(Y.projectionMatrix),z.projectionMatrixInverse.copy(Y.projectionMatrixInverse);else{let Ye=at+Fe,A=C+Fe,_=Xe-it,F=ve+(ue-it),Z=Be*C/A*Ye,te=de*C/A*Ye;z.projectionMatrix.makePerspective(_,F,Z,te,Ye,A),z.projectionMatrixInverse.copy(z.projectionMatrix).invert()}}function j(z,Y){Y===null?z.matrixWorld.copy(z.matrix):z.matrixWorld.multiplyMatrices(Y.matrixWorld,z.matrix),z.matrixWorldInverse.copy(z.matrixWorld).invert()}this.updateCamera=function(z){if(s===null)return;let Y=z.near,O=z.far;m.texture!==null&&(m.depthNear>0&&(Y=m.depthNear),m.depthFar>0&&(O=m.depthFar)),U.near=M.near=b.near=Y,U.far=M.far=b.far=O,(B!==U.near||W!==U.far)&&(s.updateRenderState({depthNear:U.near,depthFar:U.far}),B=U.near,W=U.far),U.layers.mask=z.layers.mask|6,b.layers.mask=U.layers.mask&3,M.layers.mask=U.layers.mask&5;let ue=z.parent,ye=U.cameras;j(U,ue);for(let ke=0;ke<ye.length;ke++)j(ye[ke],ue);ye.length===2?he(U,b,M):U.projectionMatrix.copy(b.projectionMatrix),ne(z,U,ue)};function ne(z,Y,O){O===null?z.matrix.copy(Y.matrixWorld):(z.matrix.copy(O.matrixWorld),z.matrix.invert(),z.matrix.multiply(Y.matrixWorld)),z.matrix.decompose(z.position,z.quaternion,z.scale),z.updateMatrixWorld(!0),z.projectionMatrix.copy(Y.projectionMatrix),z.projectionMatrixInverse.copy(Y.projectionMatrixInverse),z.isPerspectiveCamera&&(z.fov=Cr*2*Math.atan(1/z.projectionMatrix.elements[5]),z.zoom=1)}this.getCamera=function(){return U},this.getFoveation=function(){if(!(f===null&&p===null))return l},this.setFoveation=function(z){l=z,f!==null&&(f.fixedFoveation=z),p!==null&&p.fixedFoveation!==void 0&&(p.fixedFoveation=z)},this.hasDepthSensing=function(){return m.texture!==null},this.getDepthSensingMesh=function(){return m.getMesh(U)},this.getCameraTexture=function(z){return d[z]};let pe=null;function ce(z,Y){if(u=Y.getViewerPose(c||o),g=Y,u!==null){let O=u.views;p!==null&&(e.setRenderTargetFramebuffer(x,p.framebuffer),e.setRenderTarget(x));let ue=!1;O.length!==U.cameras.length&&(U.cameras.length=0,ue=!0);for(let C=0;C<O.length;C++){let Be=O[C],de=null;if(p!==null)de=p.getViewport(Be);else{let me=h.getViewSubImage(f,Be);de=me.viewport,C===0&&(e.setRenderTargetTextures(x,me.colorTexture,me.depthStencilTexture),e.setRenderTarget(x))}let Me=I[C];Me===void 0&&(Me=new Mt,Me.layers.enable(C),Me.viewport=new ft,I[C]=Me),Me.matrix.fromArray(Be.transform.matrix),Me.matrix.decompose(Me.position,Me.quaternion,Me.scale),Me.projectionMatrix.fromArray(Be.projectionMatrix),Me.projectionMatrixInverse.copy(Me.projectionMatrix).invert(),Me.viewport.set(de.x,de.y,de.width,de.height),C===0&&(U.matrix.copy(Me.matrix),U.matrix.decompose(U.position,U.quaternion,U.scale)),ue===!0&&U.cameras.push(Me)}let ye=s.enabledFeatures;if(ye&&ye.includes("depth-sensing")&&s.depthUsage=="gpu-optimized"&&v){h=i.getBinding();let C=h.getDepthInformation(O[0]);C&&C.isValid&&C.texture&&m.init(C,s.renderState)}if(ye&&ye.includes("camera-access")&&v){e.state.unbindTexture(),h=i.getBinding();for(let C=0;C<O.length;C++){let Be=O[C].camera;if(Be){let de=d[Be];de||(de=new Ns,d[Be]=de);let Me=h.getCameraImage(Be);de.sourceTexture=Me}}}}for(let O=0;O<E.length;O++){let ue=T[O],ye=E[O];ue!==null&&ye!==void 0&&ye.update(ue,Y,c||o)}pe&&pe(z,Y),Y.detectedPlanes&&i.dispatchEvent({type:"planesdetected",data:Y}),g=null}let ie=new Qu;ie.setAnimationLoop(ce),this.setAnimationLoop=function(z){pe=z},this.dispose=function(){}}},yi=new cn,M0=new mt;function w0(n,e){function t(m,d){m.matrixAutoUpdate===!0&&m.updateMatrix(),d.value.copy(m.matrix)}function i(m,d){d.color.getRGB(m.fogColor.value,gl(n)),d.isFog?(m.fogNear.value=d.near,m.fogFar.value=d.far):d.isFogExp2&&(m.fogDensity.value=d.density)}function s(m,d,y,w,x){d.isMeshBasicMaterial||d.isMeshLambertMaterial?r(m,d):d.isMeshToonMaterial?(r(m,d),h(m,d)):d.isMeshPhongMaterial?(r(m,d),u(m,d)):d.isMeshStandardMaterial?(r(m,d),f(m,d),d.isMeshPhysicalMaterial&&p(m,d,x)):d.isMeshMatcapMaterial?(r(m,d),g(m,d)):d.isMeshDepthMaterial?r(m,d):d.isMeshDistanceMaterial?(r(m,d),v(m,d)):d.isMeshNormalMaterial?r(m,d):d.isLineBasicMaterial?(o(m,d),d.isLineDashedMaterial&&a(m,d)):d.isPointsMaterial?l(m,d,y,w):d.isSpriteMaterial?c(m,d):d.isShadowMaterial?(m.color.value.copy(d.color),m.opacity.value=d.opacity):d.isShaderMaterial&&(d.uniformsNeedUpdate=!1)}function r(m,d){m.opacity.value=d.opacity,d.color&&m.diffuse.value.copy(d.color),d.emissive&&m.emissive.value.copy(d.emissive).multiplyScalar(d.emissiveIntensity),d.map&&(m.map.value=d.map,t(d.map,m.mapTransform)),d.alphaMap&&(m.alphaMap.value=d.alphaMap,t(d.alphaMap,m.alphaMapTransform)),d.bumpMap&&(m.bumpMap.value=d.bumpMap,t(d.bumpMap,m.bumpMapTransform),m.bumpScale.value=d.bumpScale,d.side===Rt&&(m.bumpScale.value*=-1)),d.normalMap&&(m.normalMap.value=d.normalMap,t(d.normalMap,m.normalMapTransform),m.normalScale.value.copy(d.normalScale),d.side===Rt&&m.normalScale.value.negate()),d.displacementMap&&(m.displacementMap.value=d.displacementMap,t(d.displacementMap,m.displacementMapTransform),m.displacementScale.value=d.displacementScale,m.displacementBias.value=d.displacementBias),d.emissiveMap&&(m.emissiveMap.value=d.emissiveMap,t(d.emissiveMap,m.emissiveMapTransform)),d.specularMap&&(m.specularMap.value=d.specularMap,t(d.specularMap,m.specularMapTransform)),d.alphaTest>0&&(m.alphaTest.value=d.alphaTest);let y=e.get(d),w=y.envMap,x=y.envMapRotation;w&&(m.envMap.value=w,yi.copy(x),yi.x*=-1,yi.y*=-1,yi.z*=-1,w.isCubeTexture&&w.isRenderTargetTexture===!1&&(yi.y*=-1,yi.z*=-1),m.envMapRotation.value.setFromMatrix4(M0.makeRotationFromEuler(yi)),m.flipEnvMap.value=w.isCubeTexture&&w.isRenderTargetTexture===!1?-1:1,m.reflectivity.value=d.reflectivity,m.ior.value=d.ior,m.refractionRatio.value=d.refractionRatio),d.lightMap&&(m.lightMap.value=d.lightMap,m.lightMapIntensity.value=d.lightMapIntensity,t(d.lightMap,m.lightMapTransform)),d.aoMap&&(m.aoMap.value=d.aoMap,m.aoMapIntensity.value=d.aoMapIntensity,t(d.aoMap,m.aoMapTransform))}function o(m,d){m.diffuse.value.copy(d.color),m.opacity.value=d.opacity,d.map&&(m.map.value=d.map,t(d.map,m.mapTransform))}function a(m,d){m.dashSize.value=d.dashSize,m.totalSize.value=d.dashSize+d.gapSize,m.scale.value=d.scale}function l(m,d,y,w){m.diffuse.value.copy(d.color),m.opacity.value=d.opacity,m.size.value=d.size*y,m.scale.value=w*.5,d.map&&(m.map.value=d.map,t(d.map,m.uvTransform)),d.alphaMap&&(m.alphaMap.value=d.alphaMap,t(d.alphaMap,m.alphaMapTransform)),d.alphaTest>0&&(m.alphaTest.value=d.alphaTest)}function c(m,d){m.diffuse.value.copy(d.color),m.opacity.value=d.opacity,m.rotation.value=d.rotation,d.map&&(m.map.value=d.map,t(d.map,m.mapTransform)),d.alphaMap&&(m.alphaMap.value=d.alphaMap,t(d.alphaMap,m.alphaMapTransform)),d.alphaTest>0&&(m.alphaTest.value=d.alphaTest)}function u(m,d){m.specular.value.copy(d.specular),m.shininess.value=Math.max(d.shininess,1e-4)}function h(m,d){d.gradientMap&&(m.gradientMap.value=d.gradientMap)}function f(m,d){m.metalness.value=d.metalness,d.metalnessMap&&(m.metalnessMap.value=d.metalnessMap,t(d.metalnessMap,m.metalnessMapTransform)),m.roughness.value=d.roughness,d.roughnessMap&&(m.roughnessMap.value=d.roughnessMap,t(d.roughnessMap,m.roughnessMapTransform)),d.envMap&&(m.envMapIntensity.value=d.envMapIntensity)}function p(m,d,y){m.ior.value=d.ior,d.sheen>0&&(m.sheenColor.value.copy(d.sheenColor).multiplyScalar(d.sheen),m.sheenRoughness.value=d.sheenRoughness,d.sheenColorMap&&(m.sheenColorMap.value=d.sheenColorMap,t(d.sheenColorMap,m.sheenColorMapTransform)),d.sheenRoughnessMap&&(m.sheenRoughnessMap.value=d.sheenRoughnessMap,t(d.sheenRoughnessMap,m.sheenRoughnessMapTransform))),d.clearcoat>0&&(m.clearcoat.value=d.clearcoat,m.clearcoatRoughness.value=d.clearcoatRoughness,d.clearcoatMap&&(m.clearcoatMap.value=d.clearcoatMap,t(d.clearcoatMap,m.clearcoatMapTransform)),d.clearcoatRoughnessMap&&(m.clearcoatRoughnessMap.value=d.clearcoatRoughnessMap,t(d.clearcoatRoughnessMap,m.clearcoatRoughnessMapTransform)),d.clearcoatNormalMap&&(m.clearcoatNormalMap.value=d.clearcoatNormalMap,t(d.clearcoatNormalMap,m.clearcoatNormalMapTransform),m.clearcoatNormalScale.value.copy(d.clearcoatNormalScale),d.side===Rt&&m.clearcoatNormalScale.value.negate())),d.dispersion>0&&(m.dispersion.value=d.dispersion),d.iridescence>0&&(m.iridescence.value=d.iridescence,m.iridescenceIOR.value=d.iridescenceIOR,m.iridescenceThicknessMinimum.value=d.iridescenceThicknessRange[0],m.iridescenceThicknessMaximum.value=d.iridescenceThicknessRange[1],d.iridescenceMap&&(m.iridescenceMap.value=d.iridescenceMap,t(d.iridescenceMap,m.iridescenceMapTransform)),d.iridescenceThicknessMap&&(m.iridescenceThicknessMap.value=d.iridescenceThicknessMap,t(d.iridescenceThicknessMap,m.iridescenceThicknessMapTransform))),d.transmission>0&&(m.transmission.value=d.transmission,m.transmissionSamplerMap.value=y.texture,m.transmissionSamplerSize.value.set(y.width,y.height),d.transmissionMap&&(m.transmissionMap.value=d.transmissionMap,t(d.transmissionMap,m.transmissionMapTransform)),m.thickness.value=d.thickness,d.thicknessMap&&(m.thicknessMap.value=d.thicknessMap,t(d.thicknessMap,m.thicknessMapTransform)),m.attenuationDistance.value=d.attenuationDistance,m.attenuationColor.value.copy(d.attenuationColor)),d.anisotropy>0&&(m.anisotropyVector.value.set(d.anisotropy*Math.cos(d.anisotropyRotation),d.anisotropy*Math.sin(d.anisotropyRotation)),d.anisotropyMap&&(m.anisotropyMap.value=d.anisotropyMap,t(d.anisotropyMap,m.anisotropyMapTransform))),m.specularIntensity.value=d.specularIntensity,m.specularColor.value.copy(d.specularColor),d.specularColorMap&&(m.specularColorMap.value=d.specularColorMap,t(d.specularColorMap,m.specularColorMapTransform)),d.specularIntensityMap&&(m.specularIntensityMap.value=d.specularIntensityMap,t(d.specularIntensityMap,m.specularIntensityMapTransform))}function g(m,d){d.matcap&&(m.matcap.value=d.matcap)}function v(m,d){let y=e.get(d).light;m.referencePosition.value.setFromMatrixPosition(y.matrixWorld),m.nearDistance.value=y.shadow.camera.near,m.farDistance.value=y.shadow.camera.far}return{refreshFogUniforms:i,refreshMaterialUniforms:s}}function E0(n,e,t,i){let s={},r={},o=[],a=n.getParameter(n.MAX_UNIFORM_BUFFER_BINDINGS);function l(y,w){let x=w.program;i.uniformBlockBinding(y,x)}function c(y,w){let x=s[y.id];x===void 0&&(g(y),x=u(y),s[y.id]=x,y.addEventListener("dispose",m));let E=w.program;i.updateUBOMapping(y,E);let T=e.render.frame;r[y.id]!==T&&(f(y),r[y.id]=T)}function u(y){let w=h();y.__bindingPointIndex=w;let x=n.createBuffer(),E=y.__size,T=y.usage;return n.bindBuffer(n.UNIFORM_BUFFER,x),n.bufferData(n.UNIFORM_BUFFER,E,T),n.bindBuffer(n.UNIFORM_BUFFER,null),n.bindBufferBase(n.UNIFORM_BUFFER,w,x),x}function h(){for(let y=0;y<a;y++)if(o.indexOf(y)===-1)return o.push(y),y;return console.error("THREE.WebGLRenderer: Maximum number of simultaneously usable uniforms groups reached."),0}function f(y){let w=s[y.id],x=y.uniforms,E=y.__cache;n.bindBuffer(n.UNIFORM_BUFFER,w);for(let T=0,R=x.length;T<R;T++){let L=Array.isArray(x[T])?x[T]:[x[T]];for(let b=0,M=L.length;b<M;b++){let I=L[b];if(p(I,T,b,E)===!0){let U=I.__offset,B=Array.isArray(I.value)?I.value:[I.value],W=0;for(let V=0;V<B.length;V++){let q=B[V],Q=v(q);typeof q=="number"||typeof q=="boolean"?(I.__data[0]=q,n.bufferSubData(n.UNIFORM_BUFFER,U+W,I.__data)):q.isMatrix3?(I.__data[0]=q.elements[0],I.__data[1]=q.elements[1],I.__data[2]=q.elements[2],I.__data[3]=0,I.__data[4]=q.elements[3],I.__data[5]=q.elements[4],I.__data[6]=q.elements[5],I.__data[7]=0,I.__data[8]=q.elements[6],I.__data[9]=q.elements[7],I.__data[10]=q.elements[8],I.__data[11]=0):(q.toArray(I.__data,W),W+=Q.storage/Float32Array.BYTES_PER_ELEMENT)}n.bufferSubData(n.UNIFORM_BUFFER,U,I.__data)}}}n.bindBuffer(n.UNIFORM_BUFFER,null)}function p(y,w,x,E){let T=y.value,R=w+"_"+x;if(E[R]===void 0)return typeof T=="number"||typeof T=="boolean"?E[R]=T:E[R]=T.clone(),!0;{let L=E[R];if(typeof T=="number"||typeof T=="boolean"){if(L!==T)return E[R]=T,!0}else if(L.equals(T)===!1)return L.copy(T),!0}return!1}function g(y){let w=y.uniforms,x=0,E=16;for(let R=0,L=w.length;R<L;R++){let b=Array.isArray(w[R])?w[R]:[w[R]];for(let M=0,I=b.length;M<I;M++){let U=b[M],B=Array.isArray(U.value)?U.value:[U.value];for(let W=0,V=B.length;W<V;W++){let q=B[W],Q=v(q),H=x%E,re=H%Q.boundary,he=H+re;x+=re,he!==0&&E-he<Q.storage&&(x+=E-he),U.__data=new Float32Array(Q.storage/Float32Array.BYTES_PER_ELEMENT),U.__offset=x,x+=Q.storage}}}let T=x%E;return T>0&&(x+=E-T),y.__size=x,y.__cache={},this}function v(y){let w={boundary:0,storage:0};return typeof y=="number"||typeof y=="boolean"?(w.boundary=4,w.storage=4):y.isVector2?(w.boundary=8,w.storage=8):y.isVector3||y.isColor?(w.boundary=16,w.storage=12):y.isVector4?(w.boundary=16,w.storage=16):y.isMatrix3?(w.boundary=48,w.storage=48):y.isMatrix4?(w.boundary=64,w.storage=64):y.isTexture?console.warn("THREE.WebGLRenderer: Texture samplers can not be part of an uniforms group."):console.warn("THREE.WebGLRenderer: Unsupported uniform value type.",y),w}function m(y){let w=y.target;w.removeEventListener("dispose",m);let x=o.indexOf(w.__bindingPointIndex);o.splice(x,1),n.deleteBuffer(s[w.id]),delete s[w.id],delete r[w.id]}function d(){for(let y in s)n.deleteBuffer(s[y]);o=[],s={},r={}}return{bind:l,update:c,dispose:d}}var Xo=class{constructor(e={}){let{canvas:t=Eu(),context:i=null,depth:s=!0,stencil:r=!1,alpha:o=!1,antialias:a=!1,premultipliedAlpha:l=!0,preserveDrawingBuffer:c=!1,powerPreference:u="default",failIfMajorPerformanceCaveat:h=!1,reversedDepthBuffer:f=!1}=e;this.isWebGLRenderer=!0;let p;if(i!==null){if(typeof WebGLRenderingContext<"u"&&i instanceof WebGLRenderingContext)throw new Error("THREE.WebGLRenderer: WebGL 1 is not supported since r163.");p=i.getContextAttributes().alpha}else p=o;let g=new Uint32Array(4),v=new Int32Array(4),m=null,d=null,y=[],w=[];this.domElement=t,this.debug={checkShaderErrors:!0,onShaderError:null},this.autoClear=!0,this.autoClearColor=!0,this.autoClearDepth=!0,this.autoClearStencil=!0,this.sortObjects=!0,this.clippingPlanes=[],this.localClippingEnabled=!1,this.toneMapping=Rn,this.toneMappingExposure=1,this.transmissionResolutionScale=1;let x=this,E=!1;this._outputColorSpace=Bt;let T=0,R=0,L=null,b=-1,M=null,I=new ft,U=new ft,B=null,W=new We(0),V=0,q=t.width,Q=t.height,H=1,re=null,he=null,j=new ft(0,0,q,Q),ne=new ft(0,0,q,Q),pe=!1,ce=new Ps,ie=!1,z=!1,Y=new mt,O=new k,ue=new ft,ye={background:null,fog:null,environment:null,overrideMaterial:null,isScene:!0},ke=!1;function at(){return L===null?H:1}let C=i;function Be(S,D){return t.getContext(S,D)}try{let S={alpha:!0,depth:s,stencil:r,antialias:a,premultipliedAlpha:l,preserveDrawingBuffer:c,powerPreference:u,failIfMajorPerformanceCaveat:h};if("setAttribute"in t&&t.setAttribute("data-engine",`three.js r${"180"}`),t.addEventListener("webglcontextlost",ge,!1),t.addEventListener("webglcontextrestored",Ee,!1),t.addEventListener("webglcontextcreationerror",se,!1),C===null){let D="webgl2";if(C=Be(D,S),C===null)throw Be(D)?new Error("Error creating WebGL context with your selected attributes."):new Error("Error creating WebGL context.")}}catch(S){throw console.error("THREE.WebGLRenderer: "+S.message),S}let de,Me,me,Xe,ve,Fe,it,Ye,A,_,F,Z,te,K,Pe,fe,Ce,Re,ae,Se,Ue,Ie,xe,He;function P(){de=new Gm(C),de.init(),Ie=new x0(C,de),Me=new Fm(C,de,e,Ie),me=new y0(C,de),Me.reversedDepthBuffer&&f&&me.buffers.depth.setReversed(!0),Xe=new qm(C),ve=new r0,Fe=new _0(C,de,me,ve,Me,Ie,Xe),it=new Bm(x),Ye=new Hm(x),A=new Jd(C),xe=new Nm(C,A),_=new Wm(C,A,Xe,xe),F=new Ym(C,_,A,Xe),ae=new jm(C,Me,Fe),fe=new Om(ve),Z=new s0(x,it,Ye,de,Me,xe,fe),te=new w0(x,ve),K=new a0,Pe=new f0(de),Re=new Dm(x,it,Ye,me,F,p,l),Ce=new g0(x,F,Me),He=new E0(C,Xe,Me,me),Se=new Um(C,de,Xe),Ue=new Xm(C,de,Xe),Xe.programs=Z.programs,x.capabilities=Me,x.extensions=de,x.properties=ve,x.renderLists=K,x.shadowMap=Ce,x.state=me,x.info=Xe}P();let le=new Dl(x,C);this.xr=le,this.getContext=function(){return C},this.getContextAttributes=function(){return C.getContextAttributes()},this.forceContextLoss=function(){let S=de.get("WEBGL_lose_context");S&&S.loseContext()},this.forceContextRestore=function(){let S=de.get("WEBGL_lose_context");S&&S.restoreContext()},this.getPixelRatio=function(){return H},this.setPixelRatio=function(S){S!==void 0&&(H=S,this.setSize(q,Q,!1))},this.getSize=function(S){return S.set(q,Q)},this.setSize=function(S,D,G=!0){if(le.isPresenting){console.warn("THREE.WebGLRenderer: Can't change size while VR device is presenting.");return}q=S,Q=D,t.width=Math.floor(S*H),t.height=Math.floor(D*H),G===!0&&(t.style.width=S+"px",t.style.height=D+"px"),this.setViewport(0,0,S,D)},this.getDrawingBufferSize=function(S){return S.set(q*H,Q*H).floor()},this.setDrawingBufferSize=function(S,D,G){q=S,Q=D,H=G,t.width=Math.floor(S*G),t.height=Math.floor(D*G),this.setViewport(0,0,S,D)},this.getCurrentViewport=function(S){return S.copy(I)},this.getViewport=function(S){return S.copy(j)},this.setViewport=function(S,D,G,X){S.isVector4?j.set(S.x,S.y,S.z,S.w):j.set(S,D,G,X),me.viewport(I.copy(j).multiplyScalar(H).round())},this.getScissor=function(S){return S.copy(ne)},this.setScissor=function(S,D,G,X){S.isVector4?ne.set(S.x,S.y,S.z,S.w):ne.set(S,D,G,X),me.scissor(U.copy(ne).multiplyScalar(H).round())},this.getScissorTest=function(){return pe},this.setScissorTest=function(S){me.setScissorTest(pe=S)},this.setOpaqueSort=function(S){re=S},this.setTransparentSort=function(S){he=S},this.getClearColor=function(S){return S.copy(Re.getClearColor())},this.setClearColor=function(){Re.setClearColor(...arguments)},this.getClearAlpha=function(){return Re.getClearAlpha()},this.setClearAlpha=function(){Re.setClearAlpha(...arguments)},this.clear=function(S=!0,D=!0,G=!0){let X=0;if(S){let N=!1;if(L!==null){let oe=L.texture.format;N=oe===ho||oe===uo||oe===co}if(N){let oe=L.texture.type,be=oe===dn||oe===Kn||oe===Ki||oe===Ji||oe===ao||oe===lo,Te=Re.getClearColor(),we=Re.getClearAlpha(),Ne=Te.r,Oe=Te.g,Le=Te.b;be?(g[0]=Ne,g[1]=Oe,g[2]=Le,g[3]=we,C.clearBufferuiv(C.COLOR,0,g)):(v[0]=Ne,v[1]=Oe,v[2]=Le,v[3]=we,C.clearBufferiv(C.COLOR,0,v))}else X|=C.COLOR_BUFFER_BIT}D&&(X|=C.DEPTH_BUFFER_BIT),G&&(X|=C.STENCIL_BUFFER_BIT,this.state.buffers.stencil.setMask(4294967295)),C.clear(X)},this.clearColor=function(){this.clear(!0,!1,!1)},this.clearDepth=function(){this.clear(!1,!0,!1)},this.clearStencil=function(){this.clear(!1,!1,!0)},this.dispose=function(){t.removeEventListener("webglcontextlost",ge,!1),t.removeEventListener("webglcontextrestored",Ee,!1),t.removeEventListener("webglcontextcreationerror",se,!1),Re.dispose(),K.dispose(),Pe.dispose(),ve.dispose(),it.dispose(),Ye.dispose(),F.dispose(),xe.dispose(),He.dispose(),Z.dispose(),le.dispose(),le.removeEventListener("sessionstart",on),le.removeEventListener("sessionend",nc),ti.stop()};function ge(S){S.preventDefault(),console.log("THREE.WebGLRenderer: Context Lost."),E=!0}function Ee(){console.log("THREE.WebGLRenderer: Context Restored."),E=!1;let S=Xe.autoReset,D=Ce.enabled,G=Ce.autoUpdate,X=Ce.needsUpdate,N=Ce.type;P(),Xe.autoReset=S,Ce.enabled=D,Ce.autoUpdate=G,Ce.needsUpdate=X,Ce.type=N}function se(S){console.error("THREE.WebGLRenderer: A WebGL context could not be created. Reason: ",S.statusMessage)}function $(S){let D=S.target;D.removeEventListener("dispose",$),Ae(D)}function Ae(S){ze(S),ve.remove(S)}function ze(S){let D=ve.get(S).programs;D!==void 0&&(D.forEach(function(G){Z.releaseProgram(G)}),S.isShaderMaterial&&Z.releaseShaderCache(S))}this.renderBufferDirect=function(S,D,G,X,N,oe){D===null&&(D=ye);let be=N.isMesh&&N.matrixWorld.determinant()<0,Te=Qh(S,D,G,X,N);me.setMaterial(X,be);let we=G.index,Ne=1;if(X.wireframe===!0){if(we=_.getWireframeAttribute(G),we===void 0)return;Ne=2}let Oe=G.drawRange,Le=G.attributes.position,qe=Oe.start*Ne,et=(Oe.start+Oe.count)*Ne;oe!==null&&(qe=Math.max(qe,oe.start*Ne),et=Math.min(et,(oe.start+oe.count)*Ne)),we!==null?(qe=Math.max(qe,0),et=Math.min(et,we.count)):Le!=null&&(qe=Math.max(qe,0),et=Math.min(et,Le.count));let ht=et-qe;if(ht<0||ht===1/0)return;xe.setup(N,X,Te,G,we);let rt,tt=Se;if(we!==null&&(rt=A.get(we),tt=Ue,tt.setIndex(rt)),N.isMesh)X.wireframe===!0?(me.setLineWidth(X.wireframeLinewidth*at()),tt.setMode(C.LINES)):tt.setMode(C.TRIANGLES);else if(N.isLine){let De=X.linewidth;De===void 0&&(De=1),me.setLineWidth(De*at()),N.isLineSegments?tt.setMode(C.LINES):N.isLineLoop?tt.setMode(C.LINE_LOOP):tt.setMode(C.LINE_STRIP)}else N.isPoints?tt.setMode(C.POINTS):N.isSprite&&tt.setMode(C.TRIANGLES);if(N.isBatchedMesh)if(N._multiDrawInstances!==null)Wi("THREE.WebGLRenderer: renderMultiDrawInstances has been deprecated and will be removed in r184. Append to renderMultiDraw arguments and use indirection."),tt.renderMultiDrawInstances(N._multiDrawStarts,N._multiDrawCounts,N._multiDrawCount,N._multiDrawInstances);else if(de.get("WEBGL_multi_draw"))tt.renderMultiDraw(N._multiDrawStarts,N._multiDrawCounts,N._multiDrawCount);else{let De=N._multiDrawStarts,lt=N._multiDrawCounts,Ze=N._multiDrawCount,Nt=we?A.get(we).bytesPerElement:1,Ci=ve.get(X).currentProgram.getUniforms();for(let Ut=0;Ut<Ze;Ut++)Ci.setValue(C,"_gl_DrawID",Ut),tt.render(De[Ut]/Nt,lt[Ut])}else if(N.isInstancedMesh)tt.renderInstances(qe,ht,N.count);else if(G.isInstancedBufferGeometry){let De=G._maxInstanceCount!==void 0?G._maxInstanceCount:1/0,lt=Math.min(G.instanceCount,De);tt.renderInstances(qe,ht,lt)}else tt.render(qe,ht)};function st(S,D,G){S.transparent===!0&&S.side===hn&&S.forceSinglePass===!1?(S.side=Rt,S.needsUpdate=!0,Ks(S,D,G),S.side=En,S.needsUpdate=!0,Ks(S,D,G),S.side=hn):Ks(S,D,G)}this.compile=function(S,D,G=null){G===null&&(G=S),d=Pe.get(G),d.init(D),w.push(d),G.traverseVisible(function(N){N.isLight&&N.layers.test(D.layers)&&(d.pushLight(N),N.castShadow&&d.pushShadow(N))}),S!==G&&S.traverseVisible(function(N){N.isLight&&N.layers.test(D.layers)&&(d.pushLight(N),N.castShadow&&d.pushShadow(N))}),d.setupLights();let X=new Set;return S.traverse(function(N){if(!(N.isMesh||N.isPoints||N.isLine||N.isSprite))return;let oe=N.material;if(oe)if(Array.isArray(oe))for(let be=0;be<oe.length;be++){let Te=oe[be];st(Te,G,N),X.add(Te)}else st(oe,G,N),X.add(oe)}),d=w.pop(),X},this.compileAsync=function(S,D,G=null){let X=this.compile(S,D,G);return new Promise(N=>{function oe(){if(X.forEach(function(be){ve.get(be).currentProgram.isReady()&&X.delete(be)}),X.size===0){N(S);return}setTimeout(oe,10)}de.get("KHR_parallel_shader_compile")!==null?oe():setTimeout(oe,10)})};let Je=null;function gn(S){Je&&Je(S)}function on(){ti.stop()}function nc(){ti.start()}let ti=new Qu;ti.setAnimationLoop(gn),typeof self<"u"&&ti.setContext(self),this.setAnimationLoop=function(S){Je=S,le.setAnimationLoop(S),S===null?ti.stop():ti.start()},le.addEventListener("sessionstart",on),le.addEventListener("sessionend",nc),this.render=function(S,D){if(D!==void 0&&D.isCamera!==!0){console.error("THREE.WebGLRenderer.render: camera is not an instance of THREE.Camera.");return}if(E===!0)return;if(S.matrixWorldAutoUpdate===!0&&S.updateMatrixWorld(),D.parent===null&&D.matrixWorldAutoUpdate===!0&&D.updateMatrixWorld(),le.enabled===!0&&le.isPresenting===!0&&(le.cameraAutoUpdate===!0&&le.updateCamera(D),D=le.getCamera()),S.isScene===!0&&S.onBeforeRender(x,S,D,L),d=Pe.get(S,w.length),d.init(D),w.push(d),Y.multiplyMatrices(D.projectionMatrix,D.matrixWorldInverse),ce.setFromProjectionMatrix(Y,tn,D.reversedDepth),z=this.localClippingEnabled,ie=fe.init(this.clippingPlanes,z),m=K.get(S,y.length),m.init(),y.push(m),le.enabled===!0&&le.isPresenting===!0){let oe=x.xr.getDepthSensingMesh();oe!==null&&ga(oe,D,-1/0,x.sortObjects)}ga(S,D,0,x.sortObjects),m.finish(),x.sortObjects===!0&&m.sort(re,he),ke=le.enabled===!1||le.isPresenting===!1||le.hasDepthSensing()===!1,ke&&Re.addToRenderList(m,S),this.info.render.frame++,ie===!0&&fe.beginShadows();let G=d.state.shadowsArray;Ce.render(G,S,D),ie===!0&&fe.endShadows(),this.info.autoReset===!0&&this.info.reset();let X=m.opaque,N=m.transmissive;if(d.setupLights(),D.isArrayCamera){let oe=D.cameras;if(N.length>0)for(let be=0,Te=oe.length;be<Te;be++){let we=oe[be];sc(X,N,S,we)}ke&&Re.render(S);for(let be=0,Te=oe.length;be<Te;be++){let we=oe[be];ic(m,S,we,we.viewport)}}else N.length>0&&sc(X,N,S,D),ke&&Re.render(S),ic(m,S,D);L!==null&&R===0&&(Fe.updateMultisampleRenderTarget(L),Fe.updateRenderTargetMipmap(L)),S.isScene===!0&&S.onAfterRender(x,S,D),xe.resetDefaultState(),b=-1,M=null,w.pop(),w.length>0?(d=w[w.length-1],ie===!0&&fe.setGlobalState(x.clippingPlanes,d.state.camera)):d=null,y.pop(),y.length>0?m=y[y.length-1]:m=null};function ga(S,D,G,X){if(S.visible===!1)return;if(S.layers.test(D.layers)){if(S.isGroup)G=S.renderOrder;else if(S.isLOD)S.autoUpdate===!0&&S.update(D);else if(S.isLight)d.pushLight(S),S.castShadow&&d.pushShadow(S);else if(S.isSprite){if(!S.frustumCulled||ce.intersectsSprite(S)){X&&ue.setFromMatrixPosition(S.matrixWorld).applyMatrix4(Y);let be=F.update(S),Te=S.material;Te.visible&&m.push(S,be,Te,G,ue.z,null)}}else if((S.isMesh||S.isLine||S.isPoints)&&(!S.frustumCulled||ce.intersectsObject(S))){let be=F.update(S),Te=S.material;if(X&&(S.boundingSphere!==void 0?(S.boundingSphere===null&&S.computeBoundingSphere(),ue.copy(S.boundingSphere.center)):(be.boundingSphere===null&&be.computeBoundingSphere(),ue.copy(be.boundingSphere.center)),ue.applyMatrix4(S.matrixWorld).applyMatrix4(Y)),Array.isArray(Te)){let we=be.groups;for(let Ne=0,Oe=we.length;Ne<Oe;Ne++){let Le=we[Ne],qe=Te[Le.materialIndex];qe&&qe.visible&&m.push(S,be,qe,G,ue.z,Le)}}else Te.visible&&m.push(S,be,Te,G,ue.z,null)}}let oe=S.children;for(let be=0,Te=oe.length;be<Te;be++)ga(oe[be],D,G,X)}function ic(S,D,G,X){let N=S.opaque,oe=S.transmissive,be=S.transparent;d.setupLightsView(G),ie===!0&&fe.setGlobalState(x.clippingPlanes,G),X&&me.viewport(I.copy(X)),N.length>0&&Ys(N,D,G),oe.length>0&&Ys(oe,D,G),be.length>0&&Ys(be,D,G),me.buffers.depth.setTest(!0),me.buffers.depth.setMask(!0),me.buffers.color.setMask(!0),me.setPolygonOffset(!1)}function sc(S,D,G,X){if((G.isScene===!0?G.overrideMaterial:null)!==null)return;d.state.transmissionRenderTarget[X.id]===void 0&&(d.state.transmissionRenderTarget[X.id]=new ln(1,1,{generateMipmaps:!0,type:de.has("EXT_color_buffer_half_float")||de.has("EXT_color_buffer_float")?Zi:dn,minFilter:Yn,samples:4,stencilBuffer:r,resolveDepthBuffer:!1,resolveStencilBuffer:!1,colorSpace:Ke.workingColorSpace}));let oe=d.state.transmissionRenderTarget[X.id],be=X.viewport||I;oe.setSize(be.z*x.transmissionResolutionScale,be.w*x.transmissionResolutionScale);let Te=x.getRenderTarget(),we=x.getActiveCubeFace(),Ne=x.getActiveMipmapLevel();x.setRenderTarget(oe),x.getClearColor(W),V=x.getClearAlpha(),V<1&&x.setClearColor(16777215,.5),x.clear(),ke&&Re.render(G);let Oe=x.toneMapping;x.toneMapping=Rn;let Le=X.viewport;if(X.viewport!==void 0&&(X.viewport=void 0),d.setupLightsView(X),ie===!0&&fe.setGlobalState(x.clippingPlanes,X),Ys(S,G,X),Fe.updateMultisampleRenderTarget(oe),Fe.updateRenderTargetMipmap(oe),de.has("WEBGL_multisampled_render_to_texture")===!1){let qe=!1;for(let et=0,ht=D.length;et<ht;et++){let rt=D[et],tt=rt.object,De=rt.geometry,lt=rt.material,Ze=rt.group;if(lt.side===hn&&tt.layers.test(X.layers)){let Nt=lt.side;lt.side=Rt,lt.needsUpdate=!0,rc(tt,G,X,De,lt,Ze),lt.side=Nt,lt.needsUpdate=!0,qe=!0}}qe===!0&&(Fe.updateMultisampleRenderTarget(oe),Fe.updateRenderTargetMipmap(oe))}x.setRenderTarget(Te,we,Ne),x.setClearColor(W,V),Le!==void 0&&(X.viewport=Le),x.toneMapping=Oe}function Ys(S,D,G){let X=D.isScene===!0?D.overrideMaterial:null;for(let N=0,oe=S.length;N<oe;N++){let be=S[N],Te=be.object,we=be.geometry,Ne=be.group,Oe=be.material;Oe.allowOverride===!0&&X!==null&&(Oe=X),Te.layers.test(G.layers)&&rc(Te,D,G,we,Oe,Ne)}}function rc(S,D,G,X,N,oe){S.onBeforeRender(x,D,G,X,N,oe),S.modelViewMatrix.multiplyMatrices(G.matrixWorldInverse,S.matrixWorld),S.normalMatrix.getNormalMatrix(S.modelViewMatrix),N.onBeforeRender(x,D,G,X,S,oe),N.transparent===!0&&N.side===hn&&N.forceSinglePass===!1?(N.side=Rt,N.needsUpdate=!0,x.renderBufferDirect(G,D,X,N,S,oe),N.side=En,N.needsUpdate=!0,x.renderBufferDirect(G,D,X,N,S,oe),N.side=hn):x.renderBufferDirect(G,D,X,N,S,oe),S.onAfterRender(x,D,G,X,N,oe)}function Ks(S,D,G){D.isScene!==!0&&(D=ye);let X=ve.get(S),N=d.state.lights,oe=d.state.shadowsArray,be=N.state.version,Te=Z.getParameters(S,N.state,oe,D,G),we=Z.getProgramCacheKey(Te),Ne=X.programs;X.environment=S.isMeshStandardMaterial?D.environment:null,X.fog=D.fog,X.envMap=(S.isMeshStandardMaterial?Ye:it).get(S.envMap||X.environment),X.envMapRotation=X.environment!==null&&S.envMap===null?D.environmentRotation:S.envMapRotation,Ne===void 0&&(S.addEventListener("dispose",$),Ne=new Map,X.programs=Ne);let Oe=Ne.get(we);if(Oe!==void 0){if(X.currentProgram===Oe&&X.lightsStateVersion===be)return ac(S,Te),Oe}else Te.uniforms=Z.getUniforms(S),S.onBeforeCompile(Te,x),Oe=Z.acquireProgram(Te,we),Ne.set(we,Oe),X.uniforms=Te.uniforms;let Le=X.uniforms;return(!S.isShaderMaterial&&!S.isRawShaderMaterial||S.clipping===!0)&&(Le.clippingPlanes=fe.uniform),ac(S,Te),X.needsLights=td(S),X.lightsStateVersion=be,X.needsLights&&(Le.ambientLightColor.value=N.state.ambient,Le.lightProbe.value=N.state.probe,Le.directionalLights.value=N.state.directional,Le.directionalLightShadows.value=N.state.directionalShadow,Le.spotLights.value=N.state.spot,Le.spotLightShadows.value=N.state.spotShadow,Le.rectAreaLights.value=N.state.rectArea,Le.ltc_1.value=N.state.rectAreaLTC1,Le.ltc_2.value=N.state.rectAreaLTC2,Le.pointLights.value=N.state.point,Le.pointLightShadows.value=N.state.pointShadow,Le.hemisphereLights.value=N.state.hemi,Le.directionalShadowMap.value=N.state.directionalShadowMap,Le.directionalShadowMatrix.value=N.state.directionalShadowMatrix,Le.spotShadowMap.value=N.state.spotShadowMap,Le.spotLightMatrix.value=N.state.spotLightMatrix,Le.spotLightMap.value=N.state.spotLightMap,Le.pointShadowMap.value=N.state.pointShadowMap,Le.pointShadowMatrix.value=N.state.pointShadowMatrix),X.currentProgram=Oe,X.uniformsList=null,Oe}function oc(S){if(S.uniformsList===null){let D=S.currentProgram.getUniforms();S.uniformsList=ts.seqWithValue(D.seq,S.uniforms)}return S.uniformsList}function ac(S,D){let G=ve.get(S);G.outputColorSpace=D.outputColorSpace,G.batching=D.batching,G.batchingColor=D.batchingColor,G.instancing=D.instancing,G.instancingColor=D.instancingColor,G.instancingMorph=D.instancingMorph,G.skinning=D.skinning,G.morphTargets=D.morphTargets,G.morphNormals=D.morphNormals,G.morphColors=D.morphColors,G.morphTargetsCount=D.morphTargetsCount,G.numClippingPlanes=D.numClippingPlanes,G.numIntersection=D.numClipIntersection,G.vertexAlphas=D.vertexAlphas,G.vertexTangents=D.vertexTangents,G.toneMapping=D.toneMapping}function Qh(S,D,G,X,N){D.isScene!==!0&&(D=ye),Fe.resetTextureUnits();let oe=D.fog,be=X.isMeshStandardMaterial?D.environment:null,Te=L===null?x.outputColorSpace:L.isXRRenderTarget===!0?L.texture.colorSpace:hi,we=(X.isMeshStandardMaterial?Ye:it).get(X.envMap||be),Ne=X.vertexColors===!0&&!!G.attributes.color&&G.attributes.color.itemSize===4,Oe=!!G.attributes.tangent&&(!!X.normalMap||X.anisotropy>0),Le=!!G.morphAttributes.position,qe=!!G.morphAttributes.normal,et=!!G.morphAttributes.color,ht=Rn;X.toneMapped&&(L===null||L.isXRRenderTarget===!0)&&(ht=x.toneMapping);let rt=G.morphAttributes.position||G.morphAttributes.normal||G.morphAttributes.color,tt=rt!==void 0?rt.length:0,De=ve.get(X),lt=d.state.lights;if(ie===!0&&(z===!0||S!==M)){let At=S===M&&X.id===b;fe.setState(X,S,At)}let Ze=!1;X.version===De.__version?(De.needsLights&&De.lightsStateVersion!==lt.state.version||De.outputColorSpace!==Te||N.isBatchedMesh&&De.batching===!1||!N.isBatchedMesh&&De.batching===!0||N.isBatchedMesh&&De.batchingColor===!0&&N.colorTexture===null||N.isBatchedMesh&&De.batchingColor===!1&&N.colorTexture!==null||N.isInstancedMesh&&De.instancing===!1||!N.isInstancedMesh&&De.instancing===!0||N.isSkinnedMesh&&De.skinning===!1||!N.isSkinnedMesh&&De.skinning===!0||N.isInstancedMesh&&De.instancingColor===!0&&N.instanceColor===null||N.isInstancedMesh&&De.instancingColor===!1&&N.instanceColor!==null||N.isInstancedMesh&&De.instancingMorph===!0&&N.morphTexture===null||N.isInstancedMesh&&De.instancingMorph===!1&&N.morphTexture!==null||De.envMap!==we||X.fog===!0&&De.fog!==oe||De.numClippingPlanes!==void 0&&(De.numClippingPlanes!==fe.numPlanes||De.numIntersection!==fe.numIntersection)||De.vertexAlphas!==Ne||De.vertexTangents!==Oe||De.morphTargets!==Le||De.morphNormals!==qe||De.morphColors!==et||De.toneMapping!==ht||De.morphTargetsCount!==tt)&&(Ze=!0):(Ze=!0,De.__version=X.version);let Nt=De.currentProgram;Ze===!0&&(Nt=Ks(X,D,N));let Ci=!1,Ut=!1,hs=!1,ct=Nt.getUniforms(),Gt=De.uniforms;if(me.useProgram(Nt.program)&&(Ci=!0,Ut=!0,hs=!0),X.id!==b&&(b=X.id,Ut=!0),Ci||M!==S){me.buffers.depth.getReversed()&&S.reversedDepth!==!0&&(S._reversedDepth=!0,S.updateProjectionMatrix()),ct.setValue(C,"projectionMatrix",S.projectionMatrix),ct.setValue(C,"viewMatrix",S.matrixWorldInverse);let It=ct.map.cameraPosition;It!==void 0&&It.setValue(C,O.setFromMatrixPosition(S.matrixWorld)),Me.logarithmicDepthBuffer&&ct.setValue(C,"logDepthBufFC",2/(Math.log(S.far+1)/Math.LN2)),(X.isMeshPhongMaterial||X.isMeshToonMaterial||X.isMeshLambertMaterial||X.isMeshBasicMaterial||X.isMeshStandardMaterial||X.isShaderMaterial)&&ct.setValue(C,"isOrthographic",S.isOrthographicCamera===!0),M!==S&&(M=S,Ut=!0,hs=!0)}if(N.isSkinnedMesh){ct.setOptional(C,N,"bindMatrix"),ct.setOptional(C,N,"bindMatrixInverse");let At=N.skeleton;At&&(At.boneTexture===null&&At.computeBoneTexture(),ct.setValue(C,"boneTexture",At.boneTexture,Fe))}N.isBatchedMesh&&(ct.setOptional(C,N,"batchingTexture"),ct.setValue(C,"batchingTexture",N._matricesTexture,Fe),ct.setOptional(C,N,"batchingIdTexture"),ct.setValue(C,"batchingIdTexture",N._indirectTexture,Fe),ct.setOptional(C,N,"batchingColorTexture"),N._colorsTexture!==null&&ct.setValue(C,"batchingColorTexture",N._colorsTexture,Fe));let Wt=G.morphAttributes;if((Wt.position!==void 0||Wt.normal!==void 0||Wt.color!==void 0)&&ae.update(N,G,Nt),(Ut||De.receiveShadow!==N.receiveShadow)&&(De.receiveShadow=N.receiveShadow,ct.setValue(C,"receiveShadow",N.receiveShadow)),X.isMeshGouraudMaterial&&X.envMap!==null&&(Gt.envMap.value=we,Gt.flipEnvMap.value=we.isCubeTexture&&we.isRenderTargetTexture===!1?-1:1),X.isMeshStandardMaterial&&X.envMap===null&&D.environment!==null&&(Gt.envMapIntensity.value=D.environmentIntensity),Ut&&(ct.setValue(C,"toneMappingExposure",x.toneMappingExposure),De.needsLights&&ed(Gt,hs),oe&&X.fog===!0&&te.refreshFogUniforms(Gt,oe),te.refreshMaterialUniforms(Gt,X,H,Q,d.state.transmissionRenderTarget[S.id]),ts.upload(C,oc(De),Gt,Fe)),X.isShaderMaterial&&X.uniformsNeedUpdate===!0&&(ts.upload(C,oc(De),Gt,Fe),X.uniformsNeedUpdate=!1),X.isSpriteMaterial&&ct.setValue(C,"center",N.center),ct.setValue(C,"modelViewMatrix",N.modelViewMatrix),ct.setValue(C,"normalMatrix",N.normalMatrix),ct.setValue(C,"modelMatrix",N.matrixWorld),X.isShaderMaterial||X.isRawShaderMaterial){let At=X.uniformsGroups;for(let It=0,va=At.length;It<va;It++){let ni=At[It];He.update(ni,Nt),He.bind(ni,Nt)}}return Nt}function ed(S,D){S.ambientLightColor.needsUpdate=D,S.lightProbe.needsUpdate=D,S.directionalLights.needsUpdate=D,S.directionalLightShadows.needsUpdate=D,S.pointLights.needsUpdate=D,S.pointLightShadows.needsUpdate=D,S.spotLights.needsUpdate=D,S.spotLightShadows.needsUpdate=D,S.rectAreaLights.needsUpdate=D,S.hemisphereLights.needsUpdate=D}function td(S){return S.isMeshLambertMaterial||S.isMeshToonMaterial||S.isMeshPhongMaterial||S.isMeshStandardMaterial||S.isShadowMaterial||S.isShaderMaterial&&S.lights===!0}this.getActiveCubeFace=function(){return T},this.getActiveMipmapLevel=function(){return R},this.getRenderTarget=function(){return L},this.setRenderTargetTextures=function(S,D,G){let X=ve.get(S);X.__autoAllocateDepthBuffer=S.resolveDepthBuffer===!1,X.__autoAllocateDepthBuffer===!1&&(X.__useRenderToTexture=!1),ve.get(S.texture).__webglTexture=D,ve.get(S.depthTexture).__webglTexture=X.__autoAllocateDepthBuffer?void 0:G,X.__hasExternalTextures=!0},this.setRenderTargetFramebuffer=function(S,D){let G=ve.get(S);G.__webglFramebuffer=D,G.__useDefaultFramebuffer=D===void 0};let nd=C.createFramebuffer();this.setRenderTarget=function(S,D=0,G=0){L=S,T=D,R=G;let X=!0,N=null,oe=!1,be=!1;if(S){let we=ve.get(S);if(we.__useDefaultFramebuffer!==void 0)me.bindFramebuffer(C.FRAMEBUFFER,null),X=!1;else if(we.__webglFramebuffer===void 0)Fe.setupRenderTarget(S);else if(we.__hasExternalTextures)Fe.rebindTextures(S,ve.get(S.texture).__webglTexture,ve.get(S.depthTexture).__webglTexture);else if(S.depthBuffer){let Le=S.depthTexture;if(we.__boundDepthTexture!==Le){if(Le!==null&&ve.has(Le)&&(S.width!==Le.image.width||S.height!==Le.image.height))throw new Error("WebGLRenderTarget: Attached DepthTexture is initialized to the incorrect size.");Fe.setupDepthRenderbuffer(S)}}let Ne=S.texture;(Ne.isData3DTexture||Ne.isDataArrayTexture||Ne.isCompressedArrayTexture)&&(be=!0);let Oe=ve.get(S).__webglFramebuffer;S.isWebGLCubeRenderTarget?(Array.isArray(Oe[D])?N=Oe[D][G]:N=Oe[D],oe=!0):S.samples>0&&Fe.useMultisampledRTT(S)===!1?N=ve.get(S).__webglMultisampledFramebuffer:Array.isArray(Oe)?N=Oe[G]:N=Oe,I.copy(S.viewport),U.copy(S.scissor),B=S.scissorTest}else I.copy(j).multiplyScalar(H).floor(),U.copy(ne).multiplyScalar(H).floor(),B=pe;if(G!==0&&(N=nd),me.bindFramebuffer(C.FRAMEBUFFER,N)&&X&&me.drawBuffers(S,N),me.viewport(I),me.scissor(U),me.setScissorTest(B),oe){let we=ve.get(S.texture);C.framebufferTexture2D(C.FRAMEBUFFER,C.COLOR_ATTACHMENT0,C.TEXTURE_CUBE_MAP_POSITIVE_X+D,we.__webglTexture,G)}else if(be){let we=D;for(let Ne=0;Ne<S.textures.length;Ne++){let Oe=ve.get(S.textures[Ne]);C.framebufferTextureLayer(C.FRAMEBUFFER,C.COLOR_ATTACHMENT0+Ne,Oe.__webglTexture,G,we)}}else if(S!==null&&G!==0){let we=ve.get(S.texture);C.framebufferTexture2D(C.FRAMEBUFFER,C.COLOR_ATTACHMENT0,C.TEXTURE_2D,we.__webglTexture,G)}b=-1},this.readRenderTargetPixels=function(S,D,G,X,N,oe,be,Te=0){if(!(S&&S.isWebGLRenderTarget)){console.error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");return}let we=ve.get(S).__webglFramebuffer;if(S.isWebGLCubeRenderTarget&&be!==void 0&&(we=we[be]),we){me.bindFramebuffer(C.FRAMEBUFFER,we);try{let Ne=S.textures[Te],Oe=Ne.format,Le=Ne.type;if(!Me.textureFormatReadable(Oe)){console.error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not in RGBA or implementation defined format.");return}if(!Me.textureTypeReadable(Le)){console.error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not in UnsignedByteType or implementation defined type.");return}D>=0&&D<=S.width-X&&G>=0&&G<=S.height-N&&(S.textures.length>1&&C.readBuffer(C.COLOR_ATTACHMENT0+Te),C.readPixels(D,G,X,N,Ie.convert(Oe),Ie.convert(Le),oe))}finally{let Ne=L!==null?ve.get(L).__webglFramebuffer:null;me.bindFramebuffer(C.FRAMEBUFFER,Ne)}}},this.readRenderTargetPixelsAsync=async function(S,D,G,X,N,oe,be,Te=0){if(!(S&&S.isWebGLRenderTarget))throw new Error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");let we=ve.get(S).__webglFramebuffer;if(S.isWebGLCubeRenderTarget&&be!==void 0&&(we=we[be]),we)if(D>=0&&D<=S.width-X&&G>=0&&G<=S.height-N){me.bindFramebuffer(C.FRAMEBUFFER,we);let Ne=S.textures[Te],Oe=Ne.format,Le=Ne.type;if(!Me.textureFormatReadable(Oe))throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in RGBA or implementation defined format.");if(!Me.textureTypeReadable(Le))throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in UnsignedByteType or implementation defined type.");let qe=C.createBuffer();C.bindBuffer(C.PIXEL_PACK_BUFFER,qe),C.bufferData(C.PIXEL_PACK_BUFFER,oe.byteLength,C.STREAM_READ),S.textures.length>1&&C.readBuffer(C.COLOR_ATTACHMENT0+Te),C.readPixels(D,G,X,N,Ie.convert(Oe),Ie.convert(Le),0);let et=L!==null?ve.get(L).__webglFramebuffer:null;me.bindFramebuffer(C.FRAMEBUFFER,et);let ht=C.fenceSync(C.SYNC_GPU_COMMANDS_COMPLETE,0);return C.flush(),await Tu(C,ht,4),C.bindBuffer(C.PIXEL_PACK_BUFFER,qe),C.getBufferSubData(C.PIXEL_PACK_BUFFER,0,oe),C.deleteBuffer(qe),C.deleteSync(ht),oe}else throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: requested read bounds are out of range.")},this.copyFramebufferToTexture=function(S,D=null,G=0){let X=Math.pow(2,-G),N=Math.floor(S.image.width*X),oe=Math.floor(S.image.height*X),be=D!==null?D.x:0,Te=D!==null?D.y:0;Fe.setTexture2D(S,0),C.copyTexSubImage2D(C.TEXTURE_2D,G,0,0,be,Te,N,oe),me.unbindTexture()};let id=C.createFramebuffer(),sd=C.createFramebuffer();this.copyTextureToTexture=function(S,D,G=null,X=null,N=0,oe=null){oe===null&&(N!==0?(Wi("WebGLRenderer: copyTextureToTexture function signature has changed to support src and dst mipmap levels."),oe=N,N=0):oe=0);let be,Te,we,Ne,Oe,Le,qe,et,ht,rt=S.isCompressedTexture?S.mipmaps[oe]:S.image;if(G!==null)be=G.max.x-G.min.x,Te=G.max.y-G.min.y,we=G.isBox3?G.max.z-G.min.z:1,Ne=G.min.x,Oe=G.min.y,Le=G.isBox3?G.min.z:0;else{let Wt=Math.pow(2,-N);be=Math.floor(rt.width*Wt),Te=Math.floor(rt.height*Wt),S.isDataArrayTexture?we=rt.depth:S.isData3DTexture?we=Math.floor(rt.depth*Wt):we=1,Ne=0,Oe=0,Le=0}X!==null?(qe=X.x,et=X.y,ht=X.z):(qe=0,et=0,ht=0);let tt=Ie.convert(D.format),De=Ie.convert(D.type),lt;D.isData3DTexture?(Fe.setTexture3D(D,0),lt=C.TEXTURE_3D):D.isDataArrayTexture||D.isCompressedArrayTexture?(Fe.setTexture2DArray(D,0),lt=C.TEXTURE_2D_ARRAY):(Fe.setTexture2D(D,0),lt=C.TEXTURE_2D),C.pixelStorei(C.UNPACK_FLIP_Y_WEBGL,D.flipY),C.pixelStorei(C.UNPACK_PREMULTIPLY_ALPHA_WEBGL,D.premultiplyAlpha),C.pixelStorei(C.UNPACK_ALIGNMENT,D.unpackAlignment);let Ze=C.getParameter(C.UNPACK_ROW_LENGTH),Nt=C.getParameter(C.UNPACK_IMAGE_HEIGHT),Ci=C.getParameter(C.UNPACK_SKIP_PIXELS),Ut=C.getParameter(C.UNPACK_SKIP_ROWS),hs=C.getParameter(C.UNPACK_SKIP_IMAGES);C.pixelStorei(C.UNPACK_ROW_LENGTH,rt.width),C.pixelStorei(C.UNPACK_IMAGE_HEIGHT,rt.height),C.pixelStorei(C.UNPACK_SKIP_PIXELS,Ne),C.pixelStorei(C.UNPACK_SKIP_ROWS,Oe),C.pixelStorei(C.UNPACK_SKIP_IMAGES,Le);let ct=S.isDataArrayTexture||S.isData3DTexture,Gt=D.isDataArrayTexture||D.isData3DTexture;if(S.isDepthTexture){let Wt=ve.get(S),At=ve.get(D),It=ve.get(Wt.__renderTarget),va=ve.get(At.__renderTarget);me.bindFramebuffer(C.READ_FRAMEBUFFER,It.__webglFramebuffer),me.bindFramebuffer(C.DRAW_FRAMEBUFFER,va.__webglFramebuffer);for(let ni=0;ni<we;ni++)ct&&(C.framebufferTextureLayer(C.READ_FRAMEBUFFER,C.COLOR_ATTACHMENT0,ve.get(S).__webglTexture,N,Le+ni),C.framebufferTextureLayer(C.DRAW_FRAMEBUFFER,C.COLOR_ATTACHMENT0,ve.get(D).__webglTexture,oe,ht+ni)),C.blitFramebuffer(Ne,Oe,be,Te,qe,et,be,Te,C.DEPTH_BUFFER_BIT,C.NEAREST);me.bindFramebuffer(C.READ_FRAMEBUFFER,null),me.bindFramebuffer(C.DRAW_FRAMEBUFFER,null)}else if(N!==0||S.isRenderTargetTexture||ve.has(S)){let Wt=ve.get(S),At=ve.get(D);me.bindFramebuffer(C.READ_FRAMEBUFFER,id),me.bindFramebuffer(C.DRAW_FRAMEBUFFER,sd);for(let It=0;It<we;It++)ct?C.framebufferTextureLayer(C.READ_FRAMEBUFFER,C.COLOR_ATTACHMENT0,Wt.__webglTexture,N,Le+It):C.framebufferTexture2D(C.READ_FRAMEBUFFER,C.COLOR_ATTACHMENT0,C.TEXTURE_2D,Wt.__webglTexture,N),Gt?C.framebufferTextureLayer(C.DRAW_FRAMEBUFFER,C.COLOR_ATTACHMENT0,At.__webglTexture,oe,ht+It):C.framebufferTexture2D(C.DRAW_FRAMEBUFFER,C.COLOR_ATTACHMENT0,C.TEXTURE_2D,At.__webglTexture,oe),N!==0?C.blitFramebuffer(Ne,Oe,be,Te,qe,et,be,Te,C.COLOR_BUFFER_BIT,C.NEAREST):Gt?C.copyTexSubImage3D(lt,oe,qe,et,ht+It,Ne,Oe,be,Te):C.copyTexSubImage2D(lt,oe,qe,et,Ne,Oe,be,Te);me.bindFramebuffer(C.READ_FRAMEBUFFER,null),me.bindFramebuffer(C.DRAW_FRAMEBUFFER,null)}else Gt?S.isDataTexture||S.isData3DTexture?C.texSubImage3D(lt,oe,qe,et,ht,be,Te,we,tt,De,rt.data):D.isCompressedArrayTexture?C.compressedTexSubImage3D(lt,oe,qe,et,ht,be,Te,we,tt,rt.data):C.texSubImage3D(lt,oe,qe,et,ht,be,Te,we,tt,De,rt):S.isDataTexture?C.texSubImage2D(C.TEXTURE_2D,oe,qe,et,be,Te,tt,De,rt.data):S.isCompressedTexture?C.compressedTexSubImage2D(C.TEXTURE_2D,oe,qe,et,rt.width,rt.height,tt,rt.data):C.texSubImage2D(C.TEXTURE_2D,oe,qe,et,be,Te,tt,De,rt);C.pixelStorei(C.UNPACK_ROW_LENGTH,Ze),C.pixelStorei(C.UNPACK_IMAGE_HEIGHT,Nt),C.pixelStorei(C.UNPACK_SKIP_PIXELS,Ci),C.pixelStorei(C.UNPACK_SKIP_ROWS,Ut),C.pixelStorei(C.UNPACK_SKIP_IMAGES,hs),oe===0&&D.generateMipmaps&&C.generateMipmap(lt),me.unbindTexture()},this.initRenderTarget=function(S){ve.get(S).__webglFramebuffer===void 0&&Fe.setupRenderTarget(S)},this.initTexture=function(S){S.isCubeTexture?Fe.setTextureCube(S,0):S.isData3DTexture?Fe.setTexture3D(S,0):S.isDataArrayTexture||S.isCompressedArrayTexture?Fe.setTexture2DArray(S,0):Fe.setTexture2D(S,0),me.unbindTexture()},this.resetState=function(){T=0,R=0,L=null,me.reset(),xe.reset()}}get coordinateSystem(){return tn}get outputColorSpace(){return this._outputColorSpace}set outputColorSpace(e){this._outputColorSpace=e;let t=this.getContext();t.drawingBufferColorSpace=Ke._getDrawingBufferColorSpace(e),t.unpackColorSpace=Ke._getUnpackColorSpace()}};var Kt=Math.PI*2,Lt=new We("#31dfff"),bi=new We("#bcefff"),Ul=new We("#ff9522"),Zn=new We("#338cef"),Et=(n,e,t)=>[n*Math.cos(e),n*Math.sin(e),t],Si=class{positions=[];colours=[];line(e,t,i,s=1){this.positions.push(...e,...t);for(let r=0;r<2;r++)this.colours.push(i.r*s,i.g*s,i.b*s)}arc(e,t,i,s,r=0,o=Kt){let a=Math.max(2,Math.ceil(o*Math.sqrt(e)*3.2)),l=Et(e,r,t);for(let c=1;c<=a;c++){let u=Et(e,r+o*c/a,t);this.line(l,u,i,s),l=u}}band(e,t,i,s,r,o,a){for(let l=0;l<i;l+=.26)this.arc(e+l,t,s,r,o,a)}mesh(e){let t=new sn;return t.setAttribute("position",new Ct(this.positions,3)),t.setAttribute("color",new Ct(this.colours,3)),new Ls(t,e)}};function T0(){let n=new Si,e=[[48,5],[48,12],[52,16],[67,16],[70,13],[70,-4],[65,-9],[53,-9],[48,-4],[48,5]];for(let t=0;t<12;t++){let i=Kt*t/12,s=.153;for(let o=-7;o<=7;o++){let a=i+s*o/7;for(let l=1;l<e.length;l++){let[c,u]=e[l-1],[h,f]=e[l],p=u+f>20;n.line(Et(c,a,u),Et(h,a+.006,f),p?Math.abs(o)===7?bi:Lt:Zn,p?.46:.095)}}for(let[o,a]of e)n.arc(o,a,Lt,a>0?.2:.04,i-s,s*2);n.band(51,16,1.3,bi,.6,i-s,s*2),n.band(64,16,.9,Lt,.38,i-s,s*2);let r=i+Kt/24;n.band(56,1,2,t%3===1?Ul:Zn,.52,r-.052,.104);for(let o of[-.066,.066])n.line(Et(45,r+o,6),Et(76,r+o,1),Lt,.28)}for(let t=0;t<3;t++)n.arc(47,-6+t*5,Lt,.34),n.arc(72,-8+t*6,Zn,.34);return n}function A0(){let n=new Si;for(let e of[74,77,83,90,91])n.arc(e,-2,Lt,.25);for(let e=0;e<240;e++){let t=Kt*e/240,i=e%10===0;n.line(Et(78,t,0),Et(i?85:80,t,0),i?bi:Lt,i?.62:.26),i&&n.line(Et(88,t,1),Et(87,t-.04,-13),Zn,.4)}for(let e=0;e<8;e++){let t=Kt*e/8;n.band(86,1,1,Lt,.45,t+.05,.55),n.arc(87,-13,Zn,.45,t,.6),n.arc(94,1,Lt,.19,t+.08,.68),n.band(86,1,2,e%2?Lt:Ul,.72,t+.625,.072)}return n}function C0(){let n=new Si;for(let e of[23,26,32,35,39,43])n.arc(e,9,Lt,.7);n.arc(37,-7,Zn,.5);for(let e=0;e<120;e++){let t=Kt*e/120;n.line(Et(38,t,9),Et(44,t+.035,5),Lt,e%10===0?1:.46),n.line(Et(37,t,-7),Et(31,t+.18,10),Zn,.12)}for(let e=0;e<6;e++){let t=Kt*e/6;n.band(28,11,2.1,bi,.6,t,.75),n.band(28,11,2.1,e%3===0?Ul:Lt,.57,t+.8,.115)}return n}function R0(){let n=new Si,e=(t,i)=>Et(17*Math.cos(t),i,17*Math.sin(t));for(let t=-6;t<=6;t++){let i=t*Math.PI/14;n.arc(17*Math.cos(i),17*Math.sin(i),Lt,.5);for(let s=0;s<24;s++){let r=Kt*(s+t*.5)/24;for(let o of[-1,1])n.line(e(i,r),e(i+Math.PI/14,r+o*Kt/48),bi,.36)}}return n.band(19,0,1.3,bi,.68,0,Kt),n}function I0(){let n=new Si;for(let e=0;e<3;e++){let t=Kt*e/3;for(let i of[0,.8]){let s=o=>Et(20.8+i+1.65*Math.cos(3*o+t),o,6.7*Math.sin(3*o+t)),r=s(0);for(let o=1;o<=144;o++){let a=Kt*o/144,l=s(a);n.line(r,l,i?Zn:bi,(i?.16:.38)*(1+.7*Math.sin(2*a+t))),r=l}}}return n}function sh(n){let e=n.getContext("webgl2",{alpha:!0,antialias:!0,powerPreference:"low-power"});if(!e)throw new Error("WebGL2 unavailable");let t;try{return t=new Xo({canvas:n,context:e,alpha:!0,antialias:!0}),t.debug.onShaderError=()=>{throw new Error("Shader compilation failed")},P0(t)}catch(i){throw t?.dispose(),e.isContextLost()||e.getExtension("WEBGL_lose_context")?.loseContext(),i}}function P0(n){let e=new Is,t=new Mt(36,1,180,530);t.position.z=360;let i=new Yi({transparent:!0,vertexColors:!0,depthWrite:!1,blending:Os,toneMapped:!1}),s=new Mn,r=T0().mesh(i),o=A0().mesh(i),a=C0().mesh(i),l=R0().mesh(i),c=i.clone(),u=I0().mesh(c),h=[r,o,a,l,u];return s.add(...h),e.add(s),{resize(f,p){let g=Math.min(1280,Math.max(1,Math.round(f*p)));n.setSize(g,g,!1)},draw(f,p,g){let v=f.spin,m=p.depth,d=p.glow?p.intensity:0,y=f.disturbance(p.ripple),w=f.energy(p.ripple);u.visible=d>0&&f.quality>.53,u.visible&&(u.rotation.set(-.15+w*.054,.16+y*.054,-.34*v),u.scale.setScalar(1+.025*w),u.position.z=9*m+2*y,c.color.setHex(g?26246:15334143),c.opacity=Math.min(1,d*(.58+.11*w)*f.quality)),o.position.z=-7*m+w,r.position.z=.75*w,r.scale.setScalar(1+.002*y),a.position.z=4*m-1.8*y,l.position.z=10*m+3.2*y,l.scale.set(1+.022*y,1+.024*y,1+.036*w),a.scale.setScalar(1-.004*y),o.rotation.y=.025*m*Math.cos(v*.6),a.rotation.x=.018*y,i.color.setHex(g?22898:16777215),s.rotation.x=.21+.09*Math.sin(v*.32),s.rotation.y=-.17+.11*Math.sin(v*.25),r.rotation.z=v*.028,o.rotation.z=-v*.084,a.rotation.z=v*.17,l.rotation.set(.7+.02*y,v*.29,.16-.035*w),i.opacity=Math.min(1,.46+(.38+.028*y)*d),n.render(e,t)},dispose(){for(let f of h)f.geometry.dispose();i.dispose(),c.dispose(),n.dispose(),n.getContext().isContextLost()||n.forceContextLoss()}}}var Fl={position:"absolute",inset:0,width:"100%",height:"100%",pointerEvents:"none"},Ol="全息画布不可用，请检查浏览器或桌面端的图形设置。",L0="三维反应堆不可用，已切换到二维仪表。关闭再开启三维可重试。",rh=["pointerdown","pointermove","wheel","keydown"];function D0(n,e,t,i){let{settings:s,scan:r,onFailure:o,onDegrade:a}=i,l=!!i.streaming,c=!!i.overlay,u=c&&!!i.light,h=null,f=null,p=[],g={w:0,h:0,side:0,cx:0,cy:0,floating:c,light:u},v=c?null:n.parentElement?.querySelector("[data-jv-zone]"),m=null,d=null,y=!1,w=1,x=1,E,T,R=new Qs,L=-1/0,b=!0,M=!0,I=!1,U=!1,B=document.hasFocus(),W=new $s,V=window.matchMedia("(prefers-reduced-motion: reduce)"),q=new ResizeObserver(Y);function Q(){if(!d)return;d.removeEventListener("webglcontextlost",ne),d.remove(),d=null;let de=m;m=null;try{de?.dispose()}catch{}}function H(){E!==void 0&&cancelAnimationFrame(E),T!==void 0&&window.clearTimeout(T),E=T=void 0}function re(){if(!U){U=!0,H(),q.disconnect(),window.removeEventListener("resize",Y),window.removeEventListener("blur",ye),window.removeEventListener("focus",ke);for(let de of rh)window.removeEventListener(de,O,!0);document.removeEventListener("visibilitychange",at),V.removeEventListener("change",C),e.removeEventListener("contextlost",ne),t.removeEventListener("contextlost",ne),Q(),e.width=t.width=1,h=f=null}}function he(de){U||(re(),o(de))}function j(){if(!(U||y)){y=!0,Q(),b=!0,n.dataset.jvRenderer="2d";try{a?.(L0)}catch{}}}function ne(de){if(de.type!=="webglcontextlost")return he(Ol);j(),z()}function pe(){d=document.createElement("canvas"),d.style.cssText="position:absolute;left:50%;top:50%;transform:translate(-50%,-50%);pointer-events:none",d.addEventListener("webglcontextlost",ne),m=sh(d),n.insertBefore(d,t),n.dataset.jvRenderer="webgl"}function ce(){let de=n.clientWidth,Me=n.clientHeight,me=c?void 0:v?.getBoundingClientRect(),Xe=de/2,ve=Me/2,Fe=Math.min(Me*.68,de*.65);if(me?.width&&me.height){let Ye=n.getBoundingClientRect();if(Ye.width&&Ye.height&&me.height<Ye.height){let A=de/Ye.width,_=Me/Ye.height;Xe=(me.left-Ye.left+me.width/2)*A,ve=(me.top-Ye.top+me.height/2)*_,Fe=Math.min(me.height*_*.87,me.width*A*.65)}}if(g={w:de,h:Me,side:Fe,cx:Xe,cy:ve,floating:c,light:u},!de||!Me)return;let it=Math.min(1.5,Math.sqrt(33e5/(de*Me)),4096/Math.max(de,Me));if(e.style.opacity=t.style.opacity=c&&de<660?"0.38":"1",h??=e.getContext("2d",{alpha:!0}),f??=t.getContext("2d"),!h||!f)return he(Ol);for(let[Ye,A]of[[e,h],[t,f]]){let _=Ye===e?it:Math.min(1,it),F=Ye===t&&!s.effects;Ye.width=F?1:Math.max(1,Math.round(de*_)),Ye.height=F?1:Math.max(1,Math.round(Me*_)),A.setTransform(_,0,0,_,0,0)}if(s.effects&&s.reactor&&!y)try{m||pe(),m&&d&&(d.style.left=Xe+"px",d.style.top=ve+"px",d.style.width=d.style.height=Fe+"px",d.style.opacity=c?u?"0.055":"0.085":"1",w=c?Math.min(1,it):it,x=W.quality,m.resize(Fe,w*Math.sqrt(x)))}catch{j()}M=!1,b=!0}function ie(){T=void 0,!(U||document.hidden||!B&&I||E!==void 0)&&(E=requestAnimationFrame(Be))}function z(){b=!0,H(),ie()}function Y(){M=!0,z()}function O(){B&&s.adaptive&&W.activity(performance.now())&&(H(),ie())}function ue(){H(),W.pause(),L=-1/0}function ye(){B=!1,ue(),I||ie()}function ke(){B=!0,ue(),W.activity(performance.now()),z()}function at(){document.hidden?ue():document.hasFocus()?ke():ye()}function C(){ue(),z()}function Be(de){if(E=void 0,!(U||document.hidden||!B&&I))try{if(M&&ce(),U||!g.w||!g.h||!h||!f)return;let Me=B&&s.effects&&s.motion&&!V.matches,me=W.tick(de,s,b);if(me!==null){if(Me?R.advance(me,s,l,W.quality):L=-1/0,m&&(b||s.spin>0||s.pulse&&s.ripple))try{x!==W.quality&&(x=W.quality,m.resize(g.side,w*Math.sqrt(x))),m.draw(R,s,u)}catch{j()}b&&(p=pc(h,g,s,y),b=!1),s.effects&&mc(f,g,s,p,R,(R.time-L)*s.scanSpeed/.95,y),I=!0}let Xe=(m||y)&&(s.spin||er(g,s)||(!c&&s.glow||s.ripple)&&s.pulse)||s.scanlines||s.particles&&s.density&&s.drift||s.grid&&s.flow||(R.time-L)*s.scanSpeed<=.95;if(!Me||!Xe){W.pause();return}let ve=W.sleep(performance.now());ve>=8?T=window.setTimeout(ie,ve):ie()}catch{he(Ol)}}q.observe(n),v&&q.observe(v),window.addEventListener("resize",Y),window.addEventListener("blur",ye),window.addEventListener("focus",ke);for(let de of rh)window.addEventListener(de,O,{capture:!0,passive:!0});return document.addEventListener("visibilitychange",at),V.addEventListener("change",C),e.addEventListener("contextlost",ne),t.addEventListener("contextlost",ne),ie(),{update(de){if(U)return;let Me=s;s=de.settings,o=de.onFailure,a=de.onDegrade;let me=Me.effects&&Me.reactor,Xe=s.effects&&s.reactor;me&&!Xe&&(Q(),y=!1,delete n.dataset.jvRenderer);let ve=c!==!!de.overlay||u!==(!!de.overlay&&!!de.light);c=!!de.overlay,u=c&&!!de.light;let Fe=l!==!!de.streaming;l=!!de.streaming;let it=r!==de.scan;(it||Fe)&&B&&!document.hidden&&s.effects&&(it&&(L=R.time),O(),H(),ie()),r=de.scan,ve||Xe!==me||s.effects!==Me.effects?Y():Me!==s&&z()},dispose:re}}function N0(n){let e=(0,Tt.useRef)(null),t=(0,Tt.useRef)(null),i=(0,Tt.useRef)(null),s=(0,Tt.useRef)(void 0);return(0,Tt.useLayoutEffect)(()=>{let r=D0(e.current,t.current,i.current,n);return s.current=r,()=>{r.dispose(),s.current=void 0}},[]),(0,Tt.useLayoutEffect)(()=>s.current?.update(n),[n.settings,n.scan,n.onFailure,n.onDegrade,n.overlay,n.light,n.streaming]),Tt.default.createElement("div",{"aria-hidden":"true","data-jarvis-hud":"",ref:e,style:{...Fl,position:n.overlay?"fixed":"absolute",overflow:"hidden",background:n.overlay?"transparent":"#030711",contain:"strict"}},Tt.default.createElement("canvas",{ref:t,style:Fl}),Tt.default.createElement("canvas",{ref:i,style:Fl}))}function oh(n){let[e,t]=(0,Tt.useState)(()=>window.matchMedia("(forced-colors: active)").matches);return(0,Tt.useLayoutEffect)(()=>{let i=window.matchMedia("(forced-colors: active)"),s=()=>t(i.matches);return s(),i.addEventListener("change",s),()=>i.removeEventListener("change",s)},[]),!e&&n.settings.enabled&&n.settings.hud?Tt.default.createElement(N0,{...n}):null}var Zt=["hudKey","speakKey","wakeKey","muteKey","optionsKey"],Mi={hudKey:"切换 HUD 背景",speakKey:"语音输入 / 停止",wakeKey:"唤醒 Jarvis",muteKey:"静音 / 恢复朗读",optionsKey:"打开设置"},jo={windows:"Windows",mac:"macOS",classic:"通用"};function ah(n){return/^(?:darwin|mac)/i.test(n??"")?"mac":/^win/i.test(n??"")?"windows":"classic"}function lh(n){if(n)return ah(n);try{let e=navigator;return ah(e.userAgentData?.platform||e.platform)}catch{return"classic"}}var mn=(n,e)=>n==="auto"?e:n;function Jn(n){let e=n==="mac"?"Ctrl+Meta+":n==="windows"?"Ctrl+Alt+":"Alt+Shift+";return{hudKey:e+"H",speakKey:e+"J",wakeKey:e+(n==="classic"?"W":"U"),muteKey:e+"M",optionsKey:e+"L"}}function qs(n){return!(n.ctrlKey||n.metaKey||n.altKey)||!/^(Key[A-Z]|Digit[0-9])$/.test(n.code)?"":[n.ctrlKey&&"Ctrl",n.metaKey&&"Meta",n.altKey&&"Alt",n.shiftKey&&"Shift",n.code.slice(-1)].filter(Boolean).join("+")}var Bl=n=>typeof n=="string"&&(n===""||/^(?=Ctrl|Meta|Alt)(Ctrl\+)?(Meta\+)?(Alt\+)?(Shift\+)?[A-Z0-9]$/.test(n));function ch(n){let e=Zt.map(t=>n[t]).filter(Boolean);return new Set(e).size!==e.length}function is(n,e,t=!1){if(!n)return"未设置";if(e!=="mac")return n.replace("Meta+",e==="windows"?"Win+":"Meta+");let i=n.split("+"),s=t?["Control","Option","Shift","Command"]:["⌃","⌥","⇧","⌘"];return[...["Ctrl","Alt","Shift","Meta"].flatMap((r,o)=>i.includes(r)?[s[o]]:[]),i.at(-1)].join(t?" + ":"")}function uh(n,e){if(!n?.describeBinding||!e)return!1;let t=e.split("+"),i=t.pop();try{return!!n.describeBinding({code:(/[0-9]/.test(i)?"Digit":"Key")+i,modifiers:t.map(s=>s==="Ctrl"?"control":s.toLowerCase())}).conflicts.length}catch{return!0}}function wi(n,e,t){if(n==="")return"";if(!Bl(n))return"请选择组合键。";let i=n.split("+");return i.length<3?"请按两个修饰键，加一个字母或数字。":e==="windows"&&i.includes("Meta")?"请避开 Windows 徽标键。":/^(?:Ctrl|Meta)\+Shift\+[ABCDGHJLMNOPQRTUVWYZ]$/.test(n)||/^Meta\+Alt\+[HIJLMNUW]$/.test(n)||/^Ctrl\+Meta\+[FQ]$/.test(n)||/^Ctrl\+Alt\+[WR]$/.test(n)?"此组合可能被系统或浏览器占用。":t?.(n)?"此组合已分配给 DSH。":""}function Yo(n){return n.isComposing||n.keyCode===229||n.key==="Process"||n.key==="Dead"||n.getModifierState?.("AltGraph")}function hh(n){return n.some(e=>e instanceof Element&&(e instanceof HTMLElement&&e.isContentEditable||e.matches("input,textarea,select,[contenteditable]:not([contenteditable=false]),[role=textbox],[role=searchbox],[role=combobox],[role=dialog],[role=menu],[role=listbox],dialog,.xterm,[data-menu-popup],[data-jv-capture],.jv-settings,.cm-editor,.monaco-editor")))}var ee=ii(require("react"),1);var Ko={wake:["A01","唤醒已确认"],command:["C01","指令已接收"],speak:["V01","开始播报"],interrupt:["V02","播报已中断"],report:["R01","模拟状态已更新"],fault:["F01","语音暂不可用"],scan:["S01","模拟扫描已启动"],flat:["G01","切换二维显示"],mute:["V03","已静音"],unmute:["V04","播报已恢复"]};function dh(n,e,t=new Date){if(!Object.hasOwn(Ko,e))return n;let i=t.toTimeString().slice(0,8);return n[0]?.time===i&&n[0].kind===e?n:[{kind:e,time:i,id:1+(n[0]?.id??0)},...n.slice(0,31)]}function Zo(n,e=Date.now()){let t=typeof matchMedia=="function"&&matchMedia("(prefers-reduced-motion: reduce)").matches;return!n.effects||!n.motion||t?64:Math.floor(e/1e3*n.speed*n.scanSpeed%100)}var na=require("react");var zl=["console","instruments","journal"];function fh(n,e){let t=Math.max(0,e?.offsetLeft??0),i=Math.max(0,e?.offsetTop??0);return{x:t,y:i,width:Math.max(0,Math.min(n.width-t,e?.width??n.width)),height:Math.max(0,Math.min(n.height-i,e?.height??n.height))}}function Qo(n){return Math.max(n.height<420?8:62,n.clearance??0)}var kl="dsh.jarvis.layout.v1",Jo=n=>Math.max(0,Math.min(1,n));function U0(n){let e={};try{let t=JSON.parse(n||"{}");for(let i of zl){let s=t?.[i];Number.isFinite(s?.x)&&Number.isFinite(s?.y)&&(e[i]={x:Jo(s.x),y:Jo(s.y)})}}catch{}return e}function ph(n){try{return U0((n??localStorage).getItem(kl))}catch{return{}}}function ss(n,e){try{Object.keys(n).length?(e??localStorage).setItem(kl,JSON.stringify(n)):(e??localStorage).removeItem(kl)}catch{}}function Vl(n,e,t){return{x:Jo(n.x/Math.max(1,t.width-e.width)),y:Jo(n.y/Math.max(1,t.height-e.height))}}function F0(n,e,t=8){return n.x<e.x+e.width+t&&n.x+n.width+t>e.x&&n.y<e.y+e.height+t&&n.y+n.height+t>e.y}function $o(n,e,t,i,s){let r=t.width-e.width,o=t.height-e.height,a=Qo(t);if(![r,o,a].every(Number.isFinite)||r<16||o<a+8||e.width<1||e.height<1)return;let l=Math.min(r-8,Math.max(8,s?s.x*r:r-22)),c=Math.min(o-8,Math.max(a,s?s.y*o:n==="console"?78:n==="instruments"?355:570)),u=(x,E)=>({x,y:E,...e}),h=x=>!i.some(E=>F0(x,E)),f=u(l,c);if(h(f))return f;let p=new Set([l,8,r-8]),g=new Set([c,a,o-8]);for(let x of i.slice(0,64)){for(let E of[x.x-e.width-8,x.x+x.width+8])E>=8&&E<=r-8&&p.add(E);for(let E of[x.y-e.height-8,x.y+x.height+8])E>=a&&E<=o-8&&g.add(E)}let v=x=>(E,T)=>Math.abs(E-x)-Math.abs(T-x),m=[...p].sort(v(l)).slice(0,32),d=[...g].sort(v(c)).slice(0,32),y,w=1/0;for(let x of m)for(let E of d){let T=(x-l)**2+(E-c)**2;if(T>=w)break;let R=u(x,E);h(R)&&(y=R,w=T)}return y}function mh(n,e,t,i,s){if(!i)return n;let r=[8,t.width-e.width-8],o=[Qo(t),t.height-e.height-8];s&&(r.push(s.x,s.x+s.width-e.width,s.x-e.width-8,s.x+s.width+8),o.push(s.y,s.y+s.height-e.height,s.y-e.height-8,s.y+s.height+8));function a(l,c){let u=c.reduce((h,f)=>Math.abs(f-l)<Math.abs(h-l)?f:h);return Math.abs(l-u)<=i?u:l}return{x:a(n.x,r),y:a(n.y,o)}}function gh(n,e,t,i,s,r=!0){let o=$o(n,e,t,i,s);if(o||!r||n!=="console")return o;for(let a of[210,168,122]){if(a>=e.height)continue;let l=$o(n,{width:e.width,height:a},t,i,s);if(l)return l}}function Hl(n){let e=[],t=0,i=0;for(let s of n)e.push(t),t+=s.height+8,i=Math.max(i,s.width);return{size:{width:i,height:Math.max(0,t-8)},offsets:e}}var Ei='[role="dialog"],[role="alertdialog"],[aria-modal="true"],dialog[open],[role="menu"],[role="listbox"],[data-menu-popup]'+(typeof CSS<"u"&&CSS.supports("selector(:popover-open)")?",[popover]:popover-open":"");function vh(n){let e=document.documentElement,t=fh({width:Math.min(innerWidth,e.clientWidth||innerWidth),height:document.compatMode==="CSS1Compat"?Math.min(innerHeight,e.clientHeight||innerHeight):innerHeight},window.visualViewport),i=n&&getComputedStyle(n).getPropertyValue("--dsh-frame-top-clearance").trim();return{...t,clearance:i?.endsWith("px")&&Number.isFinite(parseFloat(i))?parseFloat(i)*(n?.currentCSSZoom||1)+8:void 0}}function Pn(n){let e={x:0,y:0,width:innerWidth,height:innerHeight};return[...document.querySelectorAll(Ei)].some(t=>!n?.contains(t)&&!!_h(t,e))}var ea="[contenteditable]:not([contenteditable=false]),[data-composer-card],textarea,[role=textbox],[role=searchbox],[role=combobox]",yh=ea+",iframe,input:not([type=hidden]),select,button,a[href],summary,[role=button],[role=menuitem],[role=switch],[role=slider],[aria-haspopup],[data-approval]";function ta(n,e){let{x:t,y:i,width:s,height:r}=n.getBoundingClientRect();return{x:t-e.x,y:i-e.y,width:s,height:r}}function _h(n,e){let t=ta(n,e),{x:i,y:s,width:r,height:o}=t;if(!(!r||!o||i+r<=0||s+o<=0||i>=e.width||s>=e.height)&&getComputedStyle(n).visibility==="visible")return t}function xh(n,e,t,i){let s=(0,na.useRef)(null);return(0,na.useLayoutEffect)(()=>{if(!s.current||!e)return;let r=s.current,o=ph(n.storage),a=0,l=0,c=0,u=!1,h,f=!1,p=new ResizeObserver(()=>d(!0)),g=new Set;function v(){try{m()}catch{n.fallback("窗口布局不可用，已恢复原生界面。")}}function m(){if(a=0,c=performance.now(),!r.isConnected)return;let j=r.querySelectorAll("[data-jv-panel]"),ne=vh(n.web?void 0:r),pe=Pn(r)||n.web&&n.snapshot().quick;h&&(pe||!r.contains(h.grip))&&b();let ce=new Set([document.documentElement,...j]),ie=j[0]?.currentCSSZoom||1;function z(C,Be){let de=Math.max(0,Be/ie)+"px";r.style.getPropertyValue(C)!==de&&r.style.setProperty(C,de)}z("--jv-max-width",ne.width-20),z("--jv-max-height",ne.height-Qo(ne)-10);for(let C of r.querySelectorAll(".jv-body"))ce.add(C);let Y=[];if(!pe)for(let C of document.querySelectorAll(yh)){if(!n.web&&C.closest(".jv"))continue;let Be=_h(C,ne);Be&&(Y.push(Be),C.matches(ea)&&ce.add(C))}for(let C of g)ce.has(C)||(p.unobserve(C),g.delete(C));for(let C of ce)g.has(C)||(p.observe(C),g.add(C));let O=Array.from(j,C=>{let{width:Be,height:de}=C.getBoundingClientRect(),Me=C.dataset.jvPanel==="console"?C.scrollHeight-C.clientHeight:0;return{width:Be,height:de+Math.max(0,Me)*ie}}),{size:ue,offsets:ye}=Hl(O),ke=j[0]?.dataset.jvPanel,at=!pe&&i&&j.length>1?$o(ke,ue,ne,Y,o[ke]):void 0;u=!!at;for(let[C,Be]of j.entries()){let de=Be.dataset.jvPanel,{width:Me,height:me}=O[C],Xe={width:Me,height:me},ve=pe?void 0:at?{...Xe,x:at.x,y:at.y+ye[C]}:gh(de,Xe,ne,Y,o[de],!Be.hasAttribute("data-live"));if(Be.style.visibility=ve?"visible":"hidden",Be.toggleAttribute("inert",!ve),!ve){de==="console"&&["starting","listening","wake","confirm","speaking"].includes(n.snapshot().voice.phase)&&(!n.scope.querySelector(".jv-settings")||!["starting","speaking"].includes(n.snapshot().voice.phase))&&n.stop();continue}Be.toggleAttribute("data-compact",ve.height<me),ve.height<me?Be.style.setProperty("--jv-fit-height",ve.height/ie+"px"):Be.style.removeProperty("--jv-fit-height"),Be.style.left=(ve.x+ne.x)/ie+"px",Be.style.top=(ve.y+ne.y)/ie+"px",Be.style.right="auto",Y.push(ve)}}function d(j=!1){if(a||document.hidden)return;let ne=j?0:110-(performance.now()-c);ne<=0?(clearTimeout(l),l=0,a=requestAnimationFrame(v)):l||(l=window.setTimeout(()=>{l=0,d(!0)},ne))}let y=new MutationObserver(j=>{let ne=!1;for(let pe of j){let ce=pe.target;if(ce instanceof Element){if(ce===r){if(pe.type==="childList")return d(!0);continue}if(pe.attributeName==="data-live"&&r.contains(ce))return d(!0);if(!ce.closest(".jv,[data-jv-back]")){if(pe.type==="attributes"){if(ce===document.body||ce===document.documentElement||ce.matches(Ei)||ce.matches(ea)||pe.attributeName==="aria-expanded")return d(!0);if((pe.attributeName==="class"||pe.attributeName==="style")&&!ce.matches(yh)&&!ce.querySelector(Ei))continue;ne=!0}else for(let ie of[...pe.addedNodes,...pe.removedNodes])if(ie instanceof Element){if(ie.matches(Ei)||ie.matches(ea)||ie.querySelector(Ei))return d(!0);ne=!0}}}}ne&&d()});y.observe(document.body,{subtree:!0,childList:!0,attributes:!0,attributeFilter:["style","class","data-live","open","hidden","aria-expanded","aria-hidden","role"]}),y.observe(document.documentElement,{attributes:!0,attributeFilter:["style","class"]}),n.web&&y.observe(r,{subtree:!0,childList:!0,attributes:!0,attributeFilter:["data-live"]});function w(j){let ne=j.target instanceof Element?j.target.closest(".jv-grip"):null,pe=ne?.closest("[data-jv-panel]");if(ne&&pe)return{g:ne,panel:pe,id:pe.dataset.jvPanel}}function x(j){let ne=vh(n.web?void 0:r),pe=[...r.querySelectorAll("[data-jv-panel]:not([inert])")],ce=u?pe[0]:j;if(!ce||!pe.includes(j))return;let ie=ta(ce,ne),z=pe.find(Y=>Y!==ce);return{id:ce.dataset.jvPanel,area:ne,box:ie,peer:!u&&z?ta(z,ne):void 0,size:u?Hl(pe.map(Y=>ta(Y,ne))).size:ie}}function E(j){let ne=w(j);if(!ne||!j.isPrimary||j.button!==0||j.ctrlKey||h)return;let pe=x(ne.panel);if(pe){try{ne.g.setPointerCapture(j.pointerId)}catch{return}r.dataset.dragging="true",h={id:pe.id,grip:ne.g,previous:o[pe.id],pointer:j.pointerId,dx:j.clientX-pe.area.x-pe.box.x,dy:j.clientY-pe.area.y-pe.box.y,startX:j.clientX,startY:j.clientY}}}function T(j){if(!h||h.pointer!==j.pointerId||!f&&Math.hypot(j.clientX-h.startX,j.clientY-h.startY)<3)return;let ne=w(j),pe=ne&&x(ne.panel);if(!pe||pe.id!==h.id)return b();let{area:ce,size:ie,peer:z}=pe,Y=mh({x:j.clientX-ce.x-h.dx,y:j.clientY-ce.y-h.dy},ie,ce,n.snapshot().settings.snap,z);o[h.id]=Vl(Y,ie,ce),f=!0,d(!0)}function R(j){if(!h)return;let{id:ne,previous:pe,grip:ce,pointer:ie}=h;h=void 0,delete r.dataset.dragging,ce.hasPointerCapture(ie)&&ce.releasePointerCapture(ie),f&&(f=!1,j?ss(o,n.storage):(pe?o[ne]=pe:delete o[ne],d(!0)))}function L(j){h&&h.pointer===j.pointerId&&R(j.type==="pointerup")}function b(){R(!1)}function M(j){let ne=w(j);if(ne){if(delete o[ne.id],u)for(let pe of zl)delete o[pe];ss(o,n.storage),d(!0)}}function I(j){let ne=w(j);if(!ne||j.target!==ne.g||j.isComposing||j.metaKey||j.ctrlKey||j.altKey||h)return;let pe=x(ne.panel);if(!pe)return;let{id:ce,box:ie,size:z,area:Y}=pe,O=j.shiftKey?32:8,ue=j.key==="ArrowLeft"?-O:j.key==="ArrowRight"?O:0,ye=j.key==="ArrowUp"?-O:j.key==="ArrowDown"?O:0;if(!(!ue&&!ye&&j.key!=="Home")){if(j.preventDefault(),j.stopPropagation(),j.key==="Home")return M(j);o[ce]=Vl({x:ie.x+ue,y:ie.y+ye},z,Y),ss(o,n.storage),d(!0)}}function U(){d(!0)}function B(){b(),U()}let W=new AbortController,V={signal:W.signal};r.addEventListener("pointerdown",E,V),r.addEventListener("pointermove",T,V),r.addEventListener("pointerup",L,V),r.addEventListener("pointercancel",L,V),r.addEventListener("lostpointercapture",L,V),r.addEventListener("keydown",I,V),r.addEventListener("dblclick",M,V);let q=n.subscribe(()=>{n.web&&n.snapshot().quick!==Q&&(Q=n.snapshot().quick,d(!0))}),Q=n.snapshot().quick;window.addEventListener("resize",B,V),window.visualViewport?.addEventListener("resize",B,V),window.visualViewport?.addEventListener("scroll",B,V),window.addEventListener("blur",b,V),window.addEventListener("pageshow",U,V),window.addEventListener("scroll",U,{...V,capture:!0,passive:!0}),window.addEventListener("focus",U,V),document.addEventListener("visibilitychange",B,V),document.addEventListener("toggle",U,{...V,capture:!0});function H(j){j.target instanceof Element&&!j.target.closest(".jv")&&(j.target.closest(Ei)||j.target.querySelector(Ei)||r.querySelector("[inert]"))&&d(!0)}for(let j of["transitionend","transitioncancel","animationend","animationcancel"])document.addEventListener(j,H,{...V,capture:!0});let re=()=>{clearTimeout(he),he=window.setTimeout(U,460)},he=0;return window.addEventListener("resize",re,V),re(),v(),()=>{clearTimeout(he),b(),q(),W.abort(),p.disconnect(),y.disconnect(),cancelAnimationFrame(a),clearTimeout(l)}},[n,e,t,i]),s}var _t=ii(require("react"),1),O0={localReply:["启用本地简短应答？","唤醒、指令和模拟报告可使用本机音色或已授权的本地适配器播报。旁人可能听到。单独说唤醒词后，播完短答会再打开一次本地麦克风接收指令。不会为应答自动改用云端音色。"],cloudAsr:["允许云端识别？","本地识别不可用时，普通听写的音频可能传给浏览器的识别服务商，服务商可能留存录音。唤醒始终限本地。"],cloudTts:["允许云端播报？","授权后还需手选远程音色，自动优选始终只用本地音色。使用远程系统音色时，试听文本或助手回复正文可能传给语音服务商。若同时启用自动朗读，新回复或尚未完成的分句也可能被发送。"],bargeIn:["允许说话打断？","每次朗读时会短暂使用麦克风检测音量，包括自动朗读。检测在本机完成，可能被环境声触发。结束后停止采集。打断后继续听写需另行授权。"],pageAccess:["允许适配当前聊天页面？","仅在这个页面观察新消息的角色和状态。只有开启朗读才提取新助手正文。可在核对后填入草稿或操作原生按钮。网站能看到填入的内容，可能自动保存或联网。关闭适配、切换地址或卸载后失效。"],streamRead:["边生成边朗读？","分句可能不完整，后续修订无法撤回已经发出的声音。若另行授权云端音色，生成中的正文片段也可能发给服务商。"],listenAfterBreak:["打断后开始本地听写？","检测到足够大的声音会中止播报，随即新开一次限时本地识别。请在提示后说出指令。环境噪音也可能误触发。听写不使用云端且需核对后再提交。"],fill:["填入当前网页？","确认后会将核对过的文字放入当前网页的空输入框。网页可能立即保存、处理或上传草稿。扩展不会自动按发送。"],sendDraft:["发送页面上现有的草稿？","请先在原页面核对文字、附件和当前会话。确认后将点击宿主的发送按钮，可能调用在线模型、工具或其他服务。"],clear:["打开空白对话？","只尝试操作当前网站或 DSH 的新建会话控件。会离开当前页面，旧记录会保留。如有未保存内容请取消。"],autoRead:["自动朗读新回复？","插件会处理新回复的助手正文，周围的人可能听到内容。若另行允许云端音色，正文可能传给语音服务商。"],autoSend:["跳过发送确认？","普通识别结果将直接交给 DSH，可能发送到远程模型并触发工具。误识别的旁人说话也可能被提交。"],bridge:["使用外部合成适配器？","适配器会收到朗读文本。插件无法核实它是否在本机推理或记录数据。仅在你已确认该提供方可信时继续。"],install:["下载语言包？","浏览器可能连接语言包服务并传出语言选择、IP 地址等请求信息。拒绝下载不会开启云端识别。"],send:["交给当前 DSH 会话？","核对过的语音文本将由 DSH 处理。若使用远程主机或在线模型，文本可能离开本机，也可能触发工具。"]};function Gl({item:n,close:e}){let t=(0,_t.useRef)(null),i=(0,_t.useRef)(location.href),[s,r]=O0[n.risk];return(0,_t.useLayoutEffect)(()=>{let o=t.current;if(typeof o.showModal!="function"){e();return}return o.showModal(),window.addEventListener("blur",e),()=>{window.removeEventListener("blur",e),o.close()}},[n.risk]),_t.default.createElement("dialog",{className:"jv jv-notice","aria-label":s,ref:t,onCancel:e},_t.default.createElement("small",null,"J.A.R.V.I.S.　/　隐私确认"),_t.default.createElement("h3",null,s),_t.default.createElement("p",null,r),_t.default.createElement("p",null,["install","send","sendDraft","clear","fill"].includes(n.risk)?"仅执行这一次。":n.risk==="pageAccess"?"仅授权当前页面。":"仅对当前窗口的本次启用生效，关闭语音或刷新后失效。"),_t.default.createElement("footer",null,_t.default.createElement("button",{type:"button",autoFocus:!0,onClick:e},"取消"),_t.default.createElement("button",{type:"button",onClick:o=>{!o.isTrusted||document.hidden||!document.hasFocus()||(t.current?.close(),i.current===location.href&&n.accept(),e())}},"我已了解，继续")))}function ia(n=!0){let[e,t]=(0,_t.useState)();return(0,_t.useLayoutEffect)(()=>{n||t(void 0)},[n]),{ask:(s,r)=>t({risk:s,accept:r}),dialog:e?_t.default.createElement(Gl,{item:e,close:()=>t(void 0)}):null}}var $n={systemVoice:"",localReply:!1,streamRead:!1,listenAfterBreak:!1,voice:!1,bargeIn:!1,cloudAsr:!1,cloudTts:!1,autoSend:!1,autoRead:!1},Ti={scanEcho:.8,interference:.35,panelDuration:230,depth:1,ripple:1,focusGlow:1,streamBoost:1,effects:!0,grid:!0,particles:!0,scanlines:!0,glow:!0,reactor:!0,motion:!0,hover:!0,click:!0,replyScan:!0,stream:!0,simulatedMeters:!0,spin:.74,drift:1,flow:1,pulse:.78,interactionSpeed:1,intensity:.74,density:42,scanSpeed:.85,opacity:.82,speed:1,fps:60},ra={...Ti,scanEcho:1.25,interference:.65,panelDuration:280,depth:1.65,ripple:1.45,focusGlow:1.32,streamBoost:1.65,spin:1.24,drift:1.25,flow:1.55,pulse:1.14,intensity:1.18,density:95,scanSpeed:1.1},oa={...Ti,scanEcho:0,interference:0,panelDuration:0,effects:!1,reactor:!1,particles:!1,glow:!1,scanlines:!1,hover:!1,click:!1,replyScan:!1,stream:!1,motion:!1,fps:30},Wl={rate:.95,pitch:.9,pause:120,rateEn:.9,pitchEn:.85,pauseEn:150,adaptiveVolume:!0,volume:.8},bh={...Ti,...$n,journal:!1,journalFolded:!1,muted:!1,cueStyle:"soft",pageAccess:!1,snap:14,grouped:!1,ghost:!1,vad:!0,vadThreshold:.055,vadSilence:950,enabled:!0,hud:!0,panel:!0,adaptive:!0,diagnostics:!1,instrumentsFolded:!1,sound:!0,wakeSensitivity:.5,noiseSuppression:!0,collapsed:!1,language:"zh-CN",...Wl,tts:"system",keyProfile:"auto",...Jn("classic")},sa={panelDuration:[0,600,10],scanEcho:[0,2,.05],interference:[0,2,.05],rateEn:[.5,2,.05],pitch:[.5,1.5,.05],pitchEn:[.5,1.5,.05],pause:[0,800,10],pauseEn:[0,800,10],depth:[0,2,.05],ripple:[0,2,.05],focusGlow:[0,2,.05],streamBoost:[0,2,.05],snap:[0,40,1],vadThreshold:[.01,.2,.005],vadSilence:[400,2500,50],wakeSensitivity:[0,1,.01],spin:[0,2,.05],drift:[0,2,.05],flow:[0,2,.05],pulse:[0,2,.05],interactionSpeed:[.25,2,.05],intensity:[0,1.5,.01],density:[0,120,1],scanSpeed:[.2,3,.05],opacity:[.4,1,.01],speed:[.2,2,.05],rate:[.5,2,.05],volume:[0,1,.01]},js="dsh.jarvis.visual.v1",Sh=["keyProfile","panelDuration","journal","journalFolded","scanEcho","interference","cueStyle","muted","rateEn","pitch","pitchEn","pause","pauseEn","adaptiveVolume","snap","grouped","ghost","depth","ripple","focusGlow","streamBoost","vad","vadThreshold","vadSilence","enabled","hud","adaptive","diagnostics","instrumentsFolded","sound","wakeSensitivity","noiseSuppression","panel","collapsed","effects","grid","particles","scanlines","glow","reactor","motion","hover","click","replyScan","stream","intensity","density","scanSpeed","opacity","speed","fps","simulatedMeters","spin","drift","flow","pulse","interactionSpeed","language","rate","volume"];function rs(n,e="classic"){let t=Jn(mn(n.keyProfile,e));return JSON.stringify(Object.fromEntries([...Sh,...Zt.filter(i=>n[i]!==t[i])].map(i=>[i,n[i]])))}function os(n,e="classic"){let t={...bh,...Jn(e)};try{let i=JSON.parse(n??"{}");if(!i||typeof i!="object")return t;!Object.hasOwn(i,"simulatedMeters")&&typeof i.telemetry=="boolean"&&(i.simulatedMeters=i.telemetry);for(let l of Sh){let c=i[l];if(typeof c=="boolean"&&typeof t[l]=="boolean"&&Object.assign(t,{[l]:c}),l==="language"&&(c==="zh-CN"||c==="en-GB")&&(t.language=c),l==="cueStyle"&&(c==="soft"||c==="clear")&&(t.cueStyle=c),l==="fps"&&(c===30||c===60)&&(t.fps=c),l in sa&&typeof c=="number"&&Number.isFinite(c)){let[u,h]=sa[l];Object.assign(t,{[l]:Math.min(h,Math.max(u,l==="density"?Math.round(c):c))})}}(i.keyProfile==="windows"||i.keyProfile==="mac"||i.keyProfile==="classic")&&(t.keyProfile=i.keyProfile);let s=Jn(mn(t.keyProfile,e));Object.assign(t,s);let r=new Set;for(let l of Zt){let c=i[l];!Object.hasOwn(i,"keyProfile")&&c===bh[l]||Bl(c)&&(t[l]=c,r.add(l))}let o=[...r].filter(l=>t[l]&&[...r].some(c=>c!==l&&t[c]===t[l]));for(let l of o)t[l]=s[l],r.delete(l);let a=new Set;for(let l of[...r,...Zt.filter(c=>!r.has(c))]){let c=t[l];c&&(a.has(c)?t[l]="":a.add(c))}}catch{}return t}var B0={offline:"未连接会话",idle:"等待输入",busy:"处理中",streaming:"正在回复"},k0={muted:"M3 9h4l5-4v14l-5-4H3zM16 9l6 6M22 9l-6 6",speaker:"M3 9h4l5-4v14l-5-4H3zM16 9q3 3 0 6M19 6q6 6 0 12",journal:"M3 5h18v14H3zM7 9h2m3 0h5M7 13h2m3 0h5",menu:"M3 6h12m4 0h2M3 18h2m4 0h12M3 12h4m4 0h10M15 4v4M7 16v4M9 10v4",fold:"M5 12h14",close:"M5 5l14 14M5 19L19 5",mic:"M9 5a3 3 0 0 1 6 0v6a3 3 0 1 1-6 0zM5 10a7 7 0 1 0 14 0M12 17v4M9 21h6",stop:"M6 6h12v12H6z",listen:"M12 4v16M8 8v8M4 10v4M16 7v10M20 10v4",core:"M4 12a8 8 0 1 0 16 0 8 8 0 1 0-16 0M8 10h8l-4 6zM12 1v3M12 20v3M1 12h3M20 12h3",ok:"M4 12l5 5L20 6"};function Ln({name:n}){return ee.default.createElement("svg",{viewBox:"0 0 24 24",width:"16",height:"16",fill:"none",stroke:"currentColor",strokeWidth:"1.6",strokeLinecap:"round",strokeLinejoin:"round","aria-hidden":"true"},ee.default.createElement("path",{d:k0[n]}))}function z0({runtime:n,state:{settings:e,voice:t}}){let i=(0,ee.useRef)(null);return(0,ee.useEffect)(()=>{let s=i.current?.getContext("2d");if(!s)return;let r=new Uint8Array(128),o=0;function a(){if(s){s.clearRect(0,0,456,52),n.voice.samples(r);for(let l=0;l<76;l++){let c=Math.abs(r[Math.floor(l*128/76)]-128),u=Math.min(48,Math.max(2,c*1.4));s.fillStyle=t.wave==="none"?l%8?"#23617b":"#63a3ba":"#44eeff";let h=t.wave==="none"&&l%8===0?6:u;s.fillRect(l*6,26-h/2,3,h)}}}return a(),t.wave!=="none"&&e.effects&&e.motion&&!matchMedia("(prefers-reduced-motion: reduce)").matches&&(o=window.setInterval(a,1e3/30)),()=>clearInterval(o)},[n,t.wave,e.effects,e.motion]),ee.default.createElement("canvas",{"aria-hidden":"true",ref:i,width:"456",height:"52"})}function V0(n){let{runtime:e,state:{settings:t,voice:i,status:s,quick:r}}=n,o=ia(i.phase==="confirm"),[a,l]=(0,ee.useState)(()=>new Date),[c,u]=(0,ee.useState)(()=>window.innerWidth<1120),[h,f]=(0,ee.useState)(!1),p=!["idle","error"].includes(i.phase),g=!(r&&!e.web)&&!p&&i.phase!=="error"&&(t.collapsed||c&&!h),v=Zo(t,a.getTime());(0,ee.useEffect)(()=>{let T=()=>u(innerWidth<1120);return window.addEventListener("resize",T),()=>window.removeEventListener("resize",T)},[]),(0,ee.useEffect)(()=>{if(g)return;let T=window.setInterval(()=>{!document.hidden&&document.hasFocus()&&l(new Date)},1e3);return()=>clearInterval(T)},[g]);let m=a.toTimeString().slice(0,8),d={menu:"optionsKey",mic:"speakKey",listen:"wakeKey",muted:"muteKey",speaker:"muteKey",stop:"speakKey"},y=mn(t.keyProfile,e.device),w=(T,R,L,b=!1)=>{let M=d[T],I=M?t[M]:"",U=I&&!b&&!wi(I,y,e.claimed);return ee.default.createElement("button",{type:"button",title:U?R+" · "+is(I,y):R,"aria-label":R,"aria-keyshortcuts":U?I.replace("Ctrl","Control"):void 0,onClick:L,disabled:b},ee.default.createElement(Ln,{name:T}))},x=i.phase==="confirm"?i.reviewAction?"核对后执行界面操作":e.web?"核对后填入网页":"核对后发送到当前会话":t.voice?!p&&n.state.notice||i.message:"语音未启用",E=n.state.pending;return ee.default.createElement(ee.default.Fragment,null,E&&ee.default.createElement(Gl,{item:{risk:E.kind,accept:()=>e.resolveCommand(E,!0)},close:()=>e.resolveCommand(E,!1)}),i.phase==="confirm"&&o.dialog,ee.default.createElement("aside",{"data-jv-os":e.device,"data-jv-panel":"console","data-live":p||void 0,"data-ghost":t.ghost&&!p||void 0,className:"jv jv-panel"+(g?" jv-mini":""),"aria-label":"J.A.R.V.I.S. 状态"},g?w("core","展开全息面板",()=>{f(!0),e.patch({collapsed:!1})}):ee.default.createElement(ee.default.Fragment,null,ee.default.createElement("header",null,ee.default.createElement("div",{className:"jv-grip",tabIndex:0,role:"group","aria-label":"移动面板，方向键微调，按住 Shift 加快，Home 复位",title:"拖动面板，双击复位"},ee.default.createElement(Ln,{name:"core"})," J.A.R.V.I.S."),t.voice&&w(t.muted?"muted":"speaker",t.muted?"恢复朗读":"静音朗读",()=>e.patch({muted:!t.muted})),w("menu","界面设置",e.toggleQuick),w("fold","折叠并停止语音",()=>{f(!1),e.patch({collapsed:!0})}),w("close","隐藏面板并关闭语音",()=>e.patch({panel:!1}))),ee.default.createElement("div",{className:"jv-body"},ee.default.createElement("div",{className:"jv-line"},ee.default.createElement("time",null,m),ee.default.createElement("span",{className:"jv-status"},e.web&&s==="offline"?t.pageAccess?"等候新消息":"仅叠加显示":B0[s])),ee.default.createElement("div",{className:"jv-line jv-micro"},ee.default.createElement("span",null,"SCAN　/　模拟"),ee.default.createElement("b",null,String(v).padStart(2,"0")," %")),ee.default.createElement("div",{className:"jv-meter"},ee.default.createElement("div",{style:{width:v+"%"}})),ee.default.createElement(z0,{...n}),ee.default.createElement("div",{className:"jv-line jv-micro"},ee.default.createElement("span",null,i.wave==="live"?"LIVE / 实时波形":i.wave==="simulated"?"SYNTH / 模拟波形":"AUDIO / 待机"),ee.default.createElement("span",null,t.cloudAsr||t.cloudTts?"CLOUD ALLOWED":t.tts==="bridge"?"VOICE BRIDGE":"LOCAL ONLY")),n.state.alert&&ee.default.createElement("div",{role:"status",className:"jv-advice"},n.state.alert,ee.default.createElement("button",{onClick:e.dismiss,"aria-label":"收起提示"},ee.default.createElement(Ln,{name:"close"}))),ee.default.createElement("div",{className:"jv-line jv-command"},ee.default.createElement("span",{role:"status"},x),p?ee.default.createElement(ee.default.Fragment,null,i.phase==="confirm"&&i.reviewAction&&w("ok","确认操作",()=>{e.snapshot().voice===i&&e.voice.confirm()}),i.phase==="confirm"&&!i.reviewAction&&w("ok",e.web?"核对并填入":"确认发送",()=>o.ask(e.web?"fill":"send",()=>{e.snapshot().voice===i&&e.voice.confirm()})),w("stop","停止或取消",e.stop)):t.voice?ee.default.createElement(ee.default.Fragment,null,w("listen","监听唤醒词 Jarvis",()=>e.start(!0)),w("mic","单次语音输入",()=>e.start())):ee.default.createElement("button",{type:"button",onClick:()=>e.patch({voice:!0})},"启用语音")),i.phase==="confirm"&&ee.default.createElement("div",{className:"jv-draft"},i.draft),r&&!e.web&&ee.default.createElement("div",{className:"jv-quick"},ee.default.createElement("div",{className:"jv-line"},ee.default.createElement("button",{onClick:()=>e.patch(Ti)},"电影"),ee.default.createElement("button",{onClick:()=>e.patch(ra)},"超感"),ee.default.createElement("button",{onClick:()=>e.patch(oa)},"性能"),ee.default.createElement("button",{onClick:()=>e.patch({hud:!t.hud})},t.hud?"关":"开","背景")),t.voice&&ee.default.createElement("button",{onClick:()=>e.patch({voice:!1})},"关闭语音"),ee.default.createElement("span",null,"完整选项在设置 → J.A.R.V.I.S."))))))}function H0({runtime:n,state:{settings:e}}){let[t,i]=(0,ee.useState)(0);(0,ee.useEffect)(()=>{if(e.instrumentsFolded||!e.motion||!e.effects||matchMedia("(prefers-reduced-motion: reduce)").matches)return;let r=window.setInterval(()=>{!document.hidden&&document.hasFocus()&&i(o=>(o+1)%120)},1e3);return()=>clearInterval(r)},[e.instrumentsFolded,e.effects,e.motion]);let s=Array.from({length:56},(r,o)=>{let a=(o+t)*Math.PI/12;return o*4+","+(21+10*Math.sin(a)+3*Math.cos(3*a)).toFixed(1)}).join(" ");return ee.default.createElement("aside",{"data-jv-os":n.device,"data-ghost":e.ghost||void 0,className:"jv jv-panel jv-instruments","data-jv-panel":"instruments","aria-label":"反应堆模拟仪表"},ee.default.createElement("header",null,ee.default.createElement("div",{className:"jv-grip",tabIndex:0,role:"group","aria-label":"移动面板，方向键微调，按住 Shift 加快，Home 复位",title:"拖动面板，双击复位"},ee.default.createElement(Ln,{name:"core"}),"ARC　/　模拟"),ee.default.createElement("button",{"aria-label":e.instrumentsFolded?"展开仪表":"折叠仪表",onClick:()=>n.patch({instrumentsFolded:!e.instrumentsFolded})},ee.default.createElement(Ln,{name:e.instrumentsFolded?"listen":"fold"})),ee.default.createElement("button",{"aria-label":"隐藏仪表",onClick:()=>n.patch({diagnostics:!1})},ee.default.createElement(Ln,{name:"close"}))),!e.instrumentsFolded&&ee.default.createElement("div",{className:"jv-body"},ee.default.createElement("div",{className:"jv-line"},ee.default.createElement("span",{className:"jv-micro"},"COIL　/　07"),ee.default.createElement("b",null,(97+1.6*Math.sin(t*Math.PI/12)).toFixed(1)," %")),ee.default.createElement("svg",{"aria-hidden":"true",width:"100%",viewBox:"0 0 220 42",fill:"none"},ee.default.createElement("path",{stroke:"#20607a",strokeDasharray:"2 4",d:"M0 21H220M0 6H220M0 36H220"}),ee.default.createElement("polyline",{points:s,stroke:"#00e8ff",strokeWidth:"1.4"})),ee.default.createElement("div",{className:"jv-line jv-micro"},ee.default.createElement("span",null,"模拟信号"),ee.default.createElement("button",{disabled:!e.hud||!e.effects||!e.motion,onClick:n.scan},"扫描"))))}function G0({runtime:n,state:{settings:e,journal:t}}){return ee.default.createElement("aside",{"data-jv-os":n.device,className:"jv jv-panel jv-journal","data-jv-panel":"journal","data-ghost":e.ghost||void 0,"aria-label":"状态日志"},ee.default.createElement("header",null,ee.default.createElement("div",{className:"jv-grip",tabIndex:0,role:"group","aria-label":"移动面板，方向键微调，按住 Shift 加快，Home 复位",title:"拖动面板，双击复位"},ee.default.createElement(Ln,{name:"journal"}),"LOG　/　事件"),ee.default.createElement("button",{"aria-label":e.journalFolded?"展开日志":"折叠日志",onClick:()=>n.patch({journalFolded:!e.journalFolded})},ee.default.createElement(Ln,{name:e.journalFolded?"listen":"fold"})),ee.default.createElement("button",{"aria-label":"关闭并清空日志",onClick:()=>n.patch({journal:!1})},ee.default.createElement(Ln,{name:"close"}))),!e.journalFolded&&ee.default.createElement("div",{className:"jv-body"},t.length===0?ee.default.createElement("p",null,"待命。尚无事件。"):ee.default.createElement("ol",{"aria-label":"最近事件"},t.map(i=>ee.default.createElement("li",{key:i.id},ee.default.createElement("time",null,i.time),ee.default.createElement("b",null,Ko[i.kind][0]),ee.default.createElement("span",null,Ko[i.kind][1])))),ee.default.createElement("div",{className:"jv-line jv-micro"},ee.default.createElement("span",null,"仅本次　/　",t.length," · 32"),ee.default.createElement("button",{onClick:n.clearJournal,disabled:!t.length},"清空日志"))))}function Mh(n){let{settings:e,layoutRevision:t}=n.state,i=xh(n.runtime,e.enabled,t,e.grouped);return ee.default.createElement("div",{ref:i,"data-jv-panels":"","data-motion":e.motion&&e.effects&&e.panelDuration>0||void 0,style:{"--jv-panel-ms":e.panelDuration/(e.speed*e.interactionSpeed)+"ms"}},e.panel&&ee.default.createElement(V0,{...n}),e.diagnostics&&ee.default.createElement(H0,{...n}),e.journal&&ee.default.createElement(G0,{...n}))}var nt=ii(require("react"),1);function wh({runtime:n,state:{settings:e}}){let[t,i]=(0,nt.useState)(),[s,r]=(0,nt.useState)(""),o=mn(e.keyProfile,n.device),[a,l]=(0,nt.useState)(!1),c=Jn(o);function u(p=""){i(void 0),l(!1),r(p)}(0,nt.useEffect)(()=>{let p=()=>u();return window.addEventListener("blur",p),()=>window.removeEventListener("blur",p)},[]);function h(p,g){if(g&&Zt.some(m=>m!==p&&e[m]===g))return r("此组合已用于另一项操作。");let v=wi(g,o,n.claimed);if(v)return r(v);n.patch({[p]:g}),u(g?"已设置 · "+Mi[p]+"　"+is(g,o):"已取消绑定 · "+Mi[p])}function f(p){let g=Jn(mn(p,n.device));for(let v of Zt)e[v]!==c[v]&&(g[v]=e[v]);if(ch(g))return r("自定义按键和新方案冲突。请先取消冲突绑定，或恢复本组默认值。");n.patch({keyProfile:p,...g}),u("已切换方案。保留已修改或取消的绑定。")}return nt.default.createElement("section",{"aria-label":"桌面快捷键"},nt.default.createElement("div",{className:"jv-line"},nt.default.createElement("h3",{tabIndex:-1,className:"jv-hotkeys"},"快捷键"),nt.default.createElement("label",{className:"jv-line"},"按键方案",nt.default.createElement("select",{value:e.keyProfile,onChange:p=>f(p.currentTarget.value)},nt.default.createElement("option",{value:"auto"},"跟随系统 · ",jo[n.device]),nt.default.createElement("option",{value:"windows"},"Windows"),nt.default.createElement("option",{value:"mac"},"macOS"),nt.default.createElement("option",{value:"classic"},"通用 · 旧版")))),nt.default.createElement("p",null,o==="mac"?"⌃ Control　⌥ Option　⇧ Shift　⌘ Command。":o==="windows"?"请使用左 Alt，右 Alt 可能用于输入特殊字符。":"默认使用 Alt + Shift。","仅在前台非编辑区响应。语音输入与唤醒需先启用语音。"),nt.default.createElement("div",{className:"jv-keys"},Zt.map(p=>{let g=e[p],v=t===p,m=wi(g,o,n.claimed);return nt.default.createElement("div",{className:"jv-key-row",key:p},nt.default.createElement("span",null,Mi[p]),nt.default.createElement("button",{type:"button","data-jv-capture":p,className:"jv-shortcut","aria-label":"设置"+Mi[p]+"快捷键",title:is(g,o,!0),"aria-pressed":v,onClick:d=>{d.isTrusted&&(d.currentTarget.focus(),v?u():(i(p),r("按组合键，Esc 取消。")))},onBlur:()=>{v&&u()},onKeyUp:d=>{d.code==="AltRight"&&l(!1)},onKeyDown:d=>{if(!v||!d.isTrusted)return;if(d.key==="Tab"){u();return}if(d.code==="AltRight"&&l(!0),Yo(d.nativeEvent)||d.repeat)return;if(d.stopPropagation(),d.key==="Escape"){d.preventDefault(),u("已取消录制。");return}if(["Meta","Control","Alt","Shift"].includes(d.key))return;if(a&&o==="windows"){r("请使用左 Alt。");return}let y=qs(d);if(!y){d.preventDefault(),r("请同时按两个修饰键和字母或数字。");return}d.preventDefault(),h(p,y)}},nt.default.createElement("kbd",{className:"jv-keycap"},v?"等待按键…":is(g,o))),nt.default.createElement("button",{type:"button",disabled:!g,"aria-label":"取消绑定"+Mi[p],onClick:()=>h(p,"")},"清除"),nt.default.createElement("button",{type:"button",disabled:g===c[p],"aria-label":"还原"+Mi[p],onClick:()=>h(p,c[p])},"还原"),m&&nt.default.createElement("small",{role:"status"},m," 已暂停该项，请重新设置。"))})),nt.default.createElement("p",{role:"status"},s||"点按键位开始录制。系统或网页拦截的组合键可能无法送达，请换一组。"),nt.default.createElement("button",{type:"button",onClick:()=>{n.patch(c),u("已恢复当前方案的默认按键。")}},"恢复本组默认值"))}var W0=/^[。！？!?…；;."'”’）)」』】\]]+/u,X0=/(?:^|\s)(?:(?:mr|mrs|ms|dr|prof|st|sr|jr|vs|etc|e\.g|i\.e)|(?:[A-Za-z]\.)*[A-Za-z])\.$/i;function q0(n,e,t){let i=n[e+1];if(i&&/[\da-z_]/i.test(i))return!1;let s=n.slice(0,e+1);return!i&&!t&&/\d\.$/.test(s)?!1:!X0.test(s)}function j0(n,e){let t=0,i=0,s=0,r=!1;for(let o of n){if(++i>140)break;if(o==="."&&!q0(n,t,e)){t++;continue}if(/[。？！!?…；;\n.]/u.test(o)){let a=t+o.length,l=W0.exec(n.slice(a,a+8))?.[0]??"";return a+l.length}if(t+=o.length,/\p{Script=Han}/u.test(o)&&(r=!0),/[\s，,、:：]/u.test(o)&&!(/[, :]/.test(o)&&/\d/.test(n[t-2]??"")&&(!n[t]||/\d/.test(n[t])))&&(s=t,/[，,、:：]/u.test(o)&&i>=(r?18:45)))return t}return e&&t===n.length?t:i<140?0:s>=t/2?s:(/[\uD800-\uDBFF]/.test(n[t-1])&&t--,t)}var Qn=class{constructor(e="stream",t){this.purpose=e;this.completion=t}text="";cursor=0;sealed=!1;monitorUntil;announced=!1;lastVolume;voicePins=new Map;get localOnly(){return this.purpose==="local"||this.purpose==="wake"}get pending(){return this.cursor<this.text.length}append(e){return this.sealed||this.text.length+e.length>65536?!1:(this.text+=this.text?e:e.trimStart(),!0)}finish(e){if(this.sealed||e.length>65536||!e.trim())return!1;let t=e.trimStart(),i=this.text.slice(0,this.cursor).trimEnd();return t.startsWith(i)?(this.text=t.slice(i.length),this.cursor=0,this.sealed=!0,!0):!1}shift(){for(;this.cursor<this.text.length;){let e=this.text.slice(this.cursor),t=j0(e,this.sealed);if(!t)return;let i=e.slice(0,t).trim();if(this.cursor+=t,i&&!/^[\s\p{P}]+$/u.test(i))return i}}clear(){this.text="",this.cursor=0,this.sealed=!0,this.lastVolume=void 0,this.voicePins.clear()}};function Y0(n,e){return/\p{Script=Han}/u.test(n)?"zh-CN":/[a-z]{2,}/i.test(n)?"en-GB":e}function aa(n,e,t,i){return Number.isFinite(n)?Math.min(t,Math.max(e,n)):i}function Eh(n,e,t){let i=Y0(n,e.language),s=i==="en-GB",r=aa(s?e.rateEn:e.rate,.5,2,.95),o=aa(s?e.pitchEn:e.pitch,.5,1.5,.9),a=aa(s?e.pauseEn:e.pause,0,800,0),l=n.trimEnd().replace(/["'”’）)」』】\]]+$/u,""),c=/[。.!！？?…]$/u.test(l)?1:/[；;:：]$/u.test(l)?.65:/[,，、]$/u.test(l)?.4:0,u=aa(e.volume,0,1,0),h=u;if(e.adaptiveVolume){let f=/[！!]{2}|\b[A-Z]{5,}\b/u.test(n),p=n.length>=(s?90:40),g=u*(1-(f?.12:0)-(p?.05:0));h=t===void 0?g:Math.min(u,t*.4+g*.6)}return{language:i,rate:r,pitch:o,volume:h,pause:Math.round(a*c)}}var K0={wake:[540,1290,1715,.105,.066],scan:[1490,930,260,.165,.038],confirm:[780,1325,1165,.088,.05],break:[950,360,165,.07,.057]},Z0=.012,ei=class{constructor(e){this.signal=e;e.addEventListener("abort",()=>{this.analyser=void 0,this.samples.fill(128),this.stopPlayback?this.stopPlayback():this.close()},{once:!0}),this.ready=this.context.state==="suspended"?this.context.resume().catch(()=>{}):Promise.resolve()}context=new AudioContext;analyser;stopPlayback;ready;samples=new Uint8Array(1024);close(){try{this.context.close().catch(()=>{})}catch{}}get running(){return!this.signal.aborted&&this.context.state==="running"}microphone(e){let t=this.context.createAnalyser();t.fftSize=this.samples.length;let i=this.context.createMediaStreamSource(e);i.connect(t),this.signal.addEventListener("abort",()=>{i.disconnect(),t.disconnect()},{once:!0}),this.analyser=t}sample(){return!this.analyser||!this.running?!1:(this.analyser.getByteTimeDomainData(this.samples),!0)}rms(){if(!this.sample())return 0;let e=0;for(let t of this.samples)e+=((t-128)/128)**2;return Math.sqrt(e/this.samples.length)}read(e){if(!this.sample()){e.fill(128);return}let t=this.samples.length/e.length;for(let i=0;i<e.length;i++)e[i]=this.samples[Math.floor(i*t)]}chirp(e,t="wake",i="soft"){if(!(e>0)||!this.running)return!1;let[s,r,o,a,l]=K0[t],c=i==="clear",u=c?1.08:.82,h=this.context,f=h.createOscillator(),p=h.createGain(),g=h.currentTime;f.type=c?"triangle":"sine",f.frequency.setValueAtTime(s*u,g),f.frequency.exponentialRampToValueAtTime(r*u,g+a*.32),f.frequency.exponentialRampToValueAtTime(o*u,g+a*.9),p.gain.setValueAtTime(0,g),p.gain.linearRampToValueAtTime(l*Math.min(1,e)*(c?1:.65),g+.006),p.gain.exponentialRampToValueAtTime(1e-5,g+a),f.connect(p).connect(h.destination);let v=()=>{f.onended=null,f.disconnect(),p.disconnect(),this.signal.removeEventListener("abort",v)};return f.onended=v,this.signal.addEventListener("abort",v,{once:!0}),f.start(g),f.stop(g+a+.005),!0}async play(e,t,i){if(e.size===0||e.size>16*1024*1024)throw new Error("Invalid audio length");this.signal.throwIfAborted();let s=await this.context.decodeAudioData(await e.arrayBuffer());if(this.signal.throwIfAborted(),this.context.state!=="running")throw new Error("Audio suspended");let r=this.context.createBufferSource(),o=this.context.createGain();r.buffer=s,o.gain.value=t,r.connect(o).connect(this.context.destination);let a=()=>{this.stopPlayback=void 0,r.onended=null,r.disconnect(),o.disconnect()};r.onended=()=>{this.signal.aborted||(a(),i())},this.stopPlayback=()=>{r.onended=null;let l=window,c,u=!1,h=()=>{if(!u){u=!0,clearTimeout(c),l.removeEventListener("pagehide",h),r.removeEventListener?.("ended",h);try{a()}finally{this.close()}}};if(this.context.state!=="running"||document.hidden)return h();try{let f=this.context.currentTime,p=f+Z0;o.gain.setValueAtTime(o.gain.value,f),o.gain.linearRampToValueAtTime(0,p),r.addEventListener("ended",h,{once:!0}),l.addEventListener("pagehide",h,{once:!0}),c=setTimeout(h,40),r.stop(p)}catch{h()}};try{r.start()}catch(l){throw a(),l}}};function ql(n){return!n||typeof n!="object"||!("name"in n)?!1:["NotAllowedError","PermissionDeniedError","SecurityError"].includes(String(n.name))}function jl(n){switch(n&&typeof n=="object"&&"name"in n?n.name:""){case"DevicesNotFoundError":case"NotFoundError":return"未找到麦克风，请连接设备并手动重试";case"TrackStartError":case"NotReadableError":return"麦克风可能被占用或不可用，请检查设备后重试";case"OverconstrainedError":case"ConstraintNotSatisfiedError":return"设备不支持当前采音设置，请检查降噪选项";case"NotSupportedError":return"当前宿主不支持采音，请改用键盘输入";case"InvalidStateError":return"当前页面未激活，请回到前台重试";case"AbortError":return"采音启动中断，请检查设备后重试";case"PendingMicrophone":return"仍在等待上次麦克风授权，请处理后手动重试";default:return"无法启动麦克风，请检查默认输入设备后重试"}}var la=class{pending=!1;async acquire(e,t,i){if(e.aborted)return;if(this.pending)throw new DOMException("Microphone permission pending","PendingMicrophone");let s=navigator.mediaDevices;this.pending=!0;let r;try{r=await s.getUserMedia({audio:{echoCancellation:!0,autoGainControl:!1,noiseSuppression:t},video:!1})}finally{this.pending=!1}let o=r.getAudioTracks()[0],a=!1,l=()=>{a||(a=!0,e.removeEventListener("abort",l),s.removeEventListener?.("devicechange",u),o&&(o.onended=o.onmute=null),r.getTracks().forEach(h=>h.stop()))},c=h=>{a||e.aborted||(l(),i(h))},u=()=>c("媒体设备已变化，请检查默认麦克风并手动重试");if(e.aborted)return l();if(!o||o.readyState!=="live")throw l(),new DOMException("No live microphone track","NotFoundError");return e.addEventListener("abort",l,{once:!0}),o.onended=()=>c("麦克风音轨已断开，请检查设备和权限后重试"),o.onmute=()=>c("麦克风信号已中断，请检查静音和输入设备后重试"),s.addEventListener?.("devicechange",u),{stream:r,track:o,stop:l}}},Xl=class{threshold;constructor(e=.055){this.threshold=Ah(e)}floor=.001;consecutive=0;bridged=!1;push(e){if(!Number.isFinite(e)||e<0||e>1)return this.consecutive=0,this.bridged=!1,!1;let t=Math.max(this.threshold,Math.min(this.floor*2.8,this.threshold*1.6));return e>=t?this.consecutive++:!this.bridged&&this.consecutive>=2&&e>=t*.68?this.bridged=!0:(this.floor=Math.min(.06,this.floor*.94+e*.06),this.consecutive=0,this.bridged=!1),this.consecutive>=5}};async function Th(n,e,t,i,s,r){let{mic:o,noiseSuppression:a,threshold:l,limitMs:c}=e;if(n.aborted||!(c>0))return;let u=new AbortController,h=u.signal,f=()=>u.abort();n.addEventListener("abort",f,{once:!0});let p=setTimeout(f,Math.min(c,9e4)),g;h.addEventListener("abort",()=>{clearTimeout(p),clearInterval(g),n.removeEventListener("abort",f),n.aborted||i()},{once:!0});let v=!1;try{let m=new ei(h);if(m.running||await m.ready,!m.running){f(),n.aborted||r("音频上下文不可用，未开启打断");return}v=!0;let d=await o.acquire(h,a,w=>{f(),n.aborted||r(w)});if(v=!1,h.aborted||!d)return;m.microphone(d.stream);let y=new Xl(l);g=setInterval(()=>{if(!m.running)return f();y.push(m.rms())&&(f(),t())},40),i(m)}catch(m){if(h.aborted)return;f(),v&&ql(m)?s():r(v?jl(m):"未能启动打断检测，请手动重试")}}function Ah(n){return Number.isFinite(n)?Math.min(.2,Math.max(.01,n)):.055}var ca=class{threshold;silence;frames=0;lastSound;constructor(e,t){this.threshold=Ah(e),this.silence=Number.isFinite(t)?Math.min(2500,Math.max(400,t)):950}push(e,t){if(!Number.isFinite(t)||!Number.isFinite(e)||e<0||e>1)return this.frames=0,!1;let i=this.lastSound===void 0?this.threshold:this.threshold*.82;return e>=i?(++this.frames>=3||this.lastSound!==void 0)&&(this.lastSound=t):this.frames=0,this.lastSound!==void 0&&t-this.lastSound>=this.silence}};function ua(n){let[e,...t]=n.trim().toLowerCase().replace(/_/g,"-").split("-"),i=t.find(s=>/^[a-z]{2}$/.test(s));return{code:e==="cmn"?"zh":e,region:i==="uk"?"gb":i,simplified:t.includes("hans")}}function Ch(n,e,t){if(typeof n?.lang!="string"||!n.lang.trim()||n.localService!==!0&&!(t===!0&&n.localService===!1))return-1;let i=ua(n.lang),s=ua(e);if(i.code!==s.code)return-1;let r=i.region===s.region||s.region==="cn"&&i.simplified&&!i.region,o=/\b(daniel|george|oliver|ryan|arthur|male|kangkang|yunxi|yunyang)\b|康康|云希|云扬/i.test(n.name);return(n.localService?100:0)+(r?20:0)+(o?2:0)}function as(n,e,t){let i,s=-1;for(let r of n){let o=Ch(r,e,t);o>s&&(i=r,s=o)}return i}function Yl(n,e,t){try{let i=(n?.getVoices()??[]).map(r=>({voice:r,weight:Ch(r,e,t)})).filter(({voice:r,weight:o})=>o>=0&&typeof r.voiceURI=="string"&&r.voiceURI.trim()).sort((r,o)=>o.weight-r.weight),s=new Set;return i.filter(({voice:r})=>s.has(r.voiceURI)?!1:(s.add(r.voiceURI),!0)).map(({voice:r})=>r)}catch{return[]}}function ls(n){return JSON.stringify([n.voiceURI,n.name,n.lang,n.localService])}function J0(n,e){let{language:t,primary:i,chosen:s,alternate:r,localOnly:o,allowCloud:a}=e,l=s?n.filter(u=>u.voiceURI===s):n;if(t===i)return s&&!l.length?void 0:as(l,t,!!s&&!o&&a===!0)??(o?as(n,t,!1):void 0);let c=r?n.filter(u=>u.voiceURI===r):n;if(!(r&&!c.length))return as(c,t,!1)??as(n,t,!1)??as(l,i,!1)}function Rh(n){switch(n){case"voice-unavailable":case"language-unavailable":return"音色或语言已不可用，请刷新音色后重选";case"audio-busy":return"音频输出已被占用，请稍后手动试听";case"audio-hardware":return"音频输出不可用，请检查扬声器后重试";case"not-allowed":return"播放被宿主限制，请回到前台手动试听";case"network":return"语音服务连接失败，未切换服务";case"interrupted":case"canceled":return"朗读被中断，请手动重试";default:return"系统语音播放失败，请重新选择音色"}}function Ih(n,e,t,i,s,r,o){let{chosen:a,language:l,primary:c,localOnly:u}=e,h=!1,f=[],p=()=>{h=!0,f.forEach(clearTimeout),n.removeEventListener?.("voiceschanged",v),i.removeEventListener("abort",p)},g=m=>{p(),i.aborted||o(m)};function v(){if(!(h||i.aborted))try{let m=n.getVoices(),d=t?m.find(y=>ls(y)===t):J0(m,e);if(d){p(),s(d);return}if(t)return g("当前音色已变化，已停止朗读，请刷新音色后重试");if(l===c&&a&&m.some(y=>y.voiceURI===a))return g("所选音色不符合当前语言或隐私设置，请重新选择");if(u&&!a&&m.some(y=>typeof y.lang=="string"&&ua(y.lang).code===ua(l).code))return g("没有可用的本地应答音色")}catch{g("无法读取系统音色，请手动刷新")}}if(v(),!(h||i.aborted)&&(r(),!i.aborted)){i.addEventListener("abort",p,{once:!0}),n.addEventListener?.("voiceschanged",v);for(let m of[160,480,1100,2300,3500])f.push(setTimeout(v,m));f.push(setTimeout(()=>g(a?"所选音色不可用，请刷新音色或重新选择":"未找到可用的本地音色，请检查系统音色后手动重试"),4e3))}}async function ha(n,e,t=!1,i=!1){try{let s=n.SpeechRecognition??n.webkitSpeechRecognition;if(!s)return{status:"unsupported"};let r=new s;r.lang=e,r.continuous=t,r.interimResults=!1;let o="unsupported";if(typeof r.processLocally=="boolean"&&s.available){let a=await s.available({langs:[e],processLocally:!0});if(a==="available")return r.processLocally=!0,r.processLocally===!0?{status:"available",route:{recognizer:r,local:!0}}:{status:"unknown"};if(a!=="downloadable"&&a!=="downloading"&&a!=="unavailable")return{status:"unknown"};o=a}return!t&&i===!0?{status:o,route:{recognizer:r,local:!1}}:{status:o}}catch(s){let r=s&&typeof s=="object"&&"name"in s?s.name:"";return{status:r==="NotAllowedError"||r==="SecurityError"?"blocked":"unknown"}}}function da(n,e=!1){let t=e?"可用键盘输入":"可用 DSH 原生输入";return{available:"本地识别可用，尚未开启麦克风",downloadable:"语言包尚未就绪，请手动准备后重试",downloading:"语言包正在准备，完成后请重新检查",unavailable:`当前语言不支持离线识别，${t}`,unsupported:`当前环境不支持可验证的离线识别，${t}`,blocked:`本地识别被宿主策略限制，${t}`,unknown:"无法确认本地识别能力，请手动重试"}[n]}function Dh(n){switch(n){case"audio-capture":return"采音中断，请检查默认输入设备后重试";case"no-speech":return"没有听到语音，请检查麦克风后重试";case"language-not-supported":return"当前语言不可用，请重新检查语言包";case"service-not-allowed":return"识别服务被宿主限制，请改用键盘输入";case"network":return"识别服务连接失败，已停止，请手动重试";case"aborted":return"识别已中断，请手动重试";default:return"识别服务不可用，请手动重试"}}function Nh(n,e){if(typeof n!="number"||!Number.isFinite(n)||n>1)return!1;let t=Number.isFinite(e)?Math.max(0,Math.min(1,e)):.5;return n>=(95-60*t)/100}function fa(n){let e=/^(?:jarvis(?![a-z0-9_])|贾维斯|賈維斯)[，,：:。.!！?？\s-]*/i.exec(n.trim());return e?n.trim().slice(e[0].length).trim():void 0}var Ph={hud:"hud",界面:"hud",全息界面:"hud",平视显示器:"hud",reactor:"reactor","3dreactor":"reactor","3d":"reactor",反应堆:"reactor","3d反应堆":"reactor",电弧反应堆:"reactor",glow:"glow",发光:"glow",光晕:"glow",发光效果:"glow"};function Kl(n){let e=n.toLowerCase().replace(/[\s，,。.!！?？-]/g,""),t=/^(?:请)?(开启|打开|显示|关闭|隐藏|turnon|turnoff|enable|disable|show|hide)(?:the)?(.+)$/.exec(e);if(!t)return;let[,i,s]=t;if(!s||!i||!Object.hasOwn(Ph,s))return;let r=Ph[s],o=/^(开启|打开|显示|turnon|enable|show)$/.test(i);return{[r]:o}}var Lh={status:/^(?:报告(?:系统)?状态|(?:系统)?状态报告|系统状态|report(?:system)?status|(?:system)?status(?:report)?)$/,progress:/^(?:报告)?扫描进度$|^(?:report)?scanprogress$/,scan:/^(?:开始|启动|执行|模拟|运行)(?:模拟)?扫描$|^(?:start|run|begin)(?:a)?(?:simulated)?scan$/,hello:/^(?:你好|您好|hello|hi)$/,louder:/^(?:调高|提高|增大)音量$|^volumeup$/,quieter:/^(?:调低|降低|减小)音量$|^volumedown$/,mute:/^(?:静音|关闭播报声音|mute)$/,unmute:/^(?:取消静音|解除静音|恢复播报声音|unmute)$/};function Zl(n,e){let t=n.toLowerCase().replace(/[\s，,。.!！?？-]/g,"").replace(/^(请|please)/,"");return Object.keys(Lh).find(i=>(i!=="hello"||e)&&Lh[i].test(t))}function Jl(n){let e=n.toLowerCase().replace(/[\s，,。.!！?？-]/g,"").replace(/^(请|please)/,"");if(/^(?:向|往)?上(?:滚动?|翻页?)$|^scrollup$/.test(e))return"scrollUp";if(/^(?:向|往)?下(?:滚动?|翻页?)$|^scrolldown$/.test(e))return"scrollDown";if(/^(?:滚动到|滚到|回到|跳到|返回)(?:顶部|最上面|开头)$|^(?:scrollto|goto)(?:the)?top$/.test(e))return"top";if(/^(?:滚动到|滚到|回到|跳到|返回)(?:底部|最下面|末尾)$|^(?:scrollto|goto)(?:the)?bottom$/.test(e))return"bottom";if(/^发送(?:当前|上屏|输入框中的?)?(?:草稿|输入框内容|内容)$|^send(?:the|current)?draft$/.test(e))return"sendDraft";if(/^清空(?:当前)?(?:会话|对话|聊天|聊天记录)$|^clear(?:the|current)?(?:conversation|chat|session)$/.test(e))return"clear"}var Dn={phase:"idle",message:"待机",draft:"",wave:"none"};function pa(n){return[n.enabled,n.voice,n.language,n.autoSend,n.autoRead,n.streamRead,n.vad,n.vadSilence,n.vadThreshold,n.listenAfterBreak,n.cloudAsr,n.cloudTts,n.tts,n.rate,n.rateEn,n.pitch,n.pitchEn,n.pause,n.pauseEn,n.adaptiveVolume,n.localReply,n.cueStyle,n.volume,n.systemVoice,n.wakeSensitivity,n.noiseSuppression,n.bargeIn,n.sound].join("|")}function Uh(){return!document.hidden&&document.hasFocus()}var ma=class{constructor(e){this.io=e;this.preferences=pa(e.settings()),window.addEventListener("blur",this.stop),window.addEventListener("pagehide",this.stop),document.addEventListener("visibilitychange",this.visibility)}state=Dn;operation;graph;timer;preferences;selectedServices=new Map;disposed=!1;tone;voiceScan=!1;mic=new la;meter;queue;queueTimer;reading=!1;streamBlocked=!1;gapUntil=0;pauseTimer;finished=!1;explicitStream=!1;visibility=()=>{document.hidden&&this.stop()};sync(){let e=this.io.settings();!e.enabled||!e.voice||e.tts!=="system"?this.selectedServices.clear():this.selectedServices.get(e.language)?.uri!==e.systemVoice&&this.selectedServices.delete(e.language);let t=pa(e);(t!==this.preferences||this.io.settings().muted&&this.queue)&&(this.preferences=t,this.stop())}set(e,t,i="none",s="",r=!1){this.disposed||(this.state={phase:e,message:t,wave:i,draft:s,...r?{reviewAction:!0}:{}},this.io.update(this.state))}scanTone(){this.effectTone("scan")}confirmTone(){this.effectTone("confirm")}effectTone(e){let t=this.io.settings();if(this.disposed||!t.enabled||t.sound!==!0||!t.volume||!Uh()||this.voiceScan||this.tone||["wake","listening","speaking","starting"].includes(this.state.phase))return;let i=this.tone=new AbortController,s=setTimeout(()=>i.abort(),250);i.signal.addEventListener("abort",()=>{clearTimeout(s),this.tone=void 0},{once:!0});try{let r=new ei(i.signal);r.running?r.chirp(t.volume,e,t.cueStyle):r.ready.then(()=>{r.chirp(t.volume,e,t.cueStyle)||i.abort()}).catch(()=>i.abort())}catch{i.abort()}}wakeCue(e,t){this.io.event?.("wake"),this.voiceScan=!0;try{this.io.scan()}finally{this.voiceScan=!1}if(t.sound!==!0)return!1;try{return e.chirp(t.volume,"wake",t.cueStyle)}catch{return!1}}release(){clearTimeout(this.timer),this.timer=void 0,this.tone?.abort(),this.operation?.abort(),this.operation=void 0,this.graph=void 0,this.meter=void 0}stop=()=>{this.queue&&this.dropQueue(!0),this.release(),(this.state.phase!=="idle"||this.state.message!==Dn.message)&&this.set("idle",Dn.message)};fail(e){this.queue&&this.dropQueue(!0),this.release(),this.set("error",e),this.io.event?.("fault")}denied(){let e="麦克风未授权，已停止语音";this.fail(e),this.io.fallback?.(e)}timeout(e,t="操作超时，语音已停止"){clearTimeout(this.timer),this.timer=setTimeout(()=>this.fail(t),e)}allowed(){let e=this.io.settings();return!this.disposed&&e.enabled&&e.voice&&Uh()}begin(e=!1){return!e&&this.queue&&this.dropQueue(!0),this.release(),this.preferences=pa(this.io.settings()),this.operation=new AbortController,this.operation.signal}current(e){return!e.aborted&&this.allowed()&&this.preferences===pa(this.io.settings())}async checkLocal(){if(!this.allowed())return this.fail("请在前台启用语音交互");if(!["idle","error"].includes(this.state.phase)||this.queue)return;if(!window.isSecureContext)return this.fail("本地语音需要可信的安全上下文");let e=this.begin();this.set("starting","检查离线识别能力"),this.timeout(6e3,"能力检查超时，请手动重试");let t=await ha(window,this.io.settings().language);this.current(e)&&(this.release(),this.set(t.route?.local?"idle":"error",da(t.status,this.io.web)))}async installLanguage(){if(!this.allowed())return this.fail("请在前台启用语音交互");let e=window,t=e.SpeechRecognition??e.webkitSpeechRecognition;if(!t?.install||!t.available)return this.fail("浏览器不支持安装本地语言包");let i=this.begin();this.set("starting","浏览器正在准备语言包"),this.timeout(12e4);try{let s=await t.install({langs:[this.io.settings().language],processLocally:!0});if(!this.current(i))return;if(!s)return this.fail("未能安装语言包，请检查浏览器和语言支持");let r=await ha(e,this.io.settings().language);if(!this.current(i))return;this.release(),r.route?.local?this.set("idle","本地语言包已就绪，请手动开始听写"):this.fail(da(r.status,this.io.web))}catch{i.aborted||this.fail("无法安装语言包，请检查浏览器权限和网络")}}start(e=!1){return this.listen(e,!1)}async listen(e,t,i=!1){if(this.disposed)return;if(!this.allowed())return this.fail("请在前台启用语音交互");if(!window.isSecureContext||!navigator.mediaDevices?.getUserMedia)return this.fail("麦克风需要可信的安全上下文");let s=this.io.settings();if(i&&(!s.localReply||s.muted||!s.panel||s.collapsed))return this.stop();if(t&&(!s.bargeIn||!s.listenAfterBreak||!s.panel||s.collapsed))return this.stop();let r=this.begin();this.set("starting",t?"已打断 · 检查本地语音":"检查本地语音支持"),this.timeout(3e4,"启动超时，请检查麦克风授权并手动重试");let o=!1;try{let a=this.graph=new ei(r),{route:l,status:c}=await ha(window,s.language,e,!t&&!i&&s.cloudAsr);if(!this.current(r))return;if(!l)return this.fail((t?"已打断 · ":"")+da(c,this.io.web));let{recognizer:u,local:h}=l;this.set("starting",h?"本地识别 · 等待麦克风授权":"浏览器识别 · 可能上传录音"),o=!0;let f=await this.mic.acquire(r,s.noiseSuppression===!0,y=>{r.aborted||this.fail(y)});if(o=!1,!f)return;if(!this.current(r))return f.stop();let p=!1,g,v=()=>{if(!p){p=!0,clearInterval(g),u.onresult=u.onend=u.onerror=null;try{u.abort()}catch{}f.stop()}};r.addEventListener("abort",v,{once:!0}),a.microphone(f.stream);let m=e,d=y=>{if(!s.vad||!u.stop||p||r.aborted)return;let w=new ca(s.vadThreshold,s.vadSilence),x=performance.now()+(y?180:0);g=setInterval(()=>{let E=performance.now();if(!(p||r.aborted||E<x||!a.running)&&w.push(a.rms(),E)){clearInterval(g),this.set("listening","已检测到停顿 · 等待转写"),this.timeout(3e3);try{u.stop?.(),f.stop()}catch{p||this.fail("识别未完成，请重试")}}},40)};if(u.onresult=y=>{if(p||!this.current(r))return;let w=!1,x=!1;for(let E=y.resultIndex;E<y.results.length;E++){let T=y.results[E];if(!T?.isFinal)continue;let R=T[0]?.transcript.trim();if(!R)continue;if(m){if(!Nh(T[0]?.confidence,s.wakeSensitivity)||(R=fa(R),R===void 0))continue;if(m=!1,x=this.wakeCue(a,s),this.set("listening","已唤醒 · 请说指令","live"),this.timeout(15e3),!R){w=s.localReply===!0&&!s.muted&&s.volume>0,w||d(x);continue}}v();let L=R;clearTimeout(this.timer),x?this.timer=setTimeout(()=>{this.current(r)&&this.accept(L,t)},125):this.accept(L,t);return}if(w){v(),clearTimeout(this.timer),this.set("starting","已唤醒 · 准备本地应答");let E=()=>{this.current(r)&&this.playCompleted(s.language==="en-GB"?"Ready.":"我在。","wake")};x?this.timer=setTimeout(E,125):E()}},u.onerror=y=>{if(!(r.aborted||p)){if(y.error==="not-allowed")return this.denied();this.fail(Dh(y.error))}},u.onend=()=>{!p&&!r.aborted&&this.stop()},h?u.processLocally!==!0:e||t||i||s.cloudAsr!==!0)return this.fail("识别模式不可用，已停止");if(u.start(f.track),p||!this.current(r))return;e||d(!t&&!i&&this.wakeCue(a,s)),this.set(e?"wake":"listening",t?"已打断 · 请说一条指令（仅本地）":e?"本地监听 · 请说 Jarvis":h?"本地识别 · 请说指令":"浏览器识别 · 可能上传录音","live"),this.timeout(e?12e4:15e3)}catch(a){if(r.aborted)return;if(o&&ql(a))return this.denied();if(o)return this.fail(jl(a));this.fail(t?"已打断朗读，本地识别不可用":"无法启动识别，请检查音轨支持与麦克风权限")}}acknowledge(e,t=!0){if(!this.allowed())return;this.set("idle",e);let i=this.io.settings();i.localReply&&!i.muted&&i.volume>0?this.playCompleted(e,"local",e):t&&this.confirmTone()}report(e=!1){if(!this.allowed()||["starting","listening","wake","confirm","sending"].includes(this.state.phase))return;this.stop();let t=this.io.settings(),i=Zo(t),s=t.language==="en-GB",r=s?t.hud?"Display on, ":"Display off, ":t.hud?"界面已开启，":"界面已关闭，",o=s?`simulated scan at ${i} percent.`:`模拟扫描进度百分之${i}。`;this.io.event?.("report"),this.acknowledge((e?"":r)+o)}localAction(e){let t=this.io.settings(),i=t.language==="en-GB";if(e==="hello")return this.acknowledge(i?"Hello, I am ready.":"你好，随时可以开始。");if(e==="status"||e==="progress")return this.set("idle",Dn.message),this.report(e==="progress");if(e==="scan"){this.set("idle",Dn.message),this.io.scan();let o=t.hud&&t.effects&&t.motion;return this.acknowledge(i?o?"Simulated scan started.":"Scan effects are off.":o?"已启动模拟扫描。":"扫描特效已关闭。",!1)}if(e==="mute"||e==="unmute"){let o=e==="mute";return this.io.patch({muted:o}),this.acknowledge(i?o?"Speech muted.":"Speech restored.":o?"播报已静音。":"播报声音已恢复。")}let s=e==="louder"?10:-10,r=Math.min(100,Math.max(0,Math.round(t.volume*100)+s));this.io.patch({volume:r/100}),this.acknowledge(i?`Volume at ${r} percent.`:`音量百分之${r}。`)}applyAction(e,t,i){if(i)return this.localAction(i);if(e){if(!this.io.command)return this.fail("此版本未提供该语音操作");this.set("idle","已请求界面操作"),this.io.command(e)}else t?(this.io.patch(t),this.acknowledge(this.io.settings().language==="en-GB"?"Display updated.":"已调整显示设置。")):this.fail("无法确认该界面操作")}accept(e,t){this.queue&&this.dropQueue(!0),this.release(),this.io.event?.("command");let i=fa(e)??e,s=Jl(i),r=Kl(i),o=Zl(i,this.io.settings().localReply);s||r||o?t?(this.set("confirm","核对后执行界面操作","none",e,!0),this.timeout(6e4)):this.applyAction(s,r,o):!this.io.web&&!t&&this.io.settings().autoSend===!0?this.dispatch(e):(this.set("confirm",this.io.web?"核对后填入网页输入框，不自动发送":"确认后发送给当前会话","none",e),this.timeout(6e4))}async confirm(){if(this.state.phase==="confirm"){if(!this.allowed())return this.stop();if(this.state.reviewAction){let e=fa(this.state.draft)??this.state.draft;this.release(),this.applyAction(Jl(e),Kl(e),Zl(e,this.io.settings().localReply));return}await this.dispatch(this.state.draft)}}async dispatch(e){if(!this.allowed())return this.stop();let t=this.begin();this.set("sending",this.io.web?"正在填入网页输入框":"正在提交给 DSH"),this.timeout(6e4);let i=!1;try{i=await this.io.send(e)}catch{}this.current(t)&&(this.release(),i?(this.set("idle",this.io.web?"已填入网页输入框，尚未发送":"已交给 DSH"),this.confirmTone()):this.fail(this.io.web?"无法填入，请检查网页输入框":"DSH 未确认发送，请检查当前会话"))}dropQueue(e){clearTimeout(this.queueTimer),clearTimeout(this.pauseTimer),this.queueTimer=this.pauseTimer=void 0,this.gapUntil=0,this.queue?.clear(),this.queue=void 0,this.reading=!1,this.streamBlocked=e}beginStream(){this.disposed||(this.queue?.purpose==="reply"&&this.stop(),this.cancelStream(),this.explicitStream=!0,this.finished=!1,this.canStream()&&(this.streamBlocked=!1,this.queue=new Qn,this.boundQueue()))}cancelStream(){if(this.streamBlocked=!0,this.queue?.purpose!=="stream")return;let e=this.reading;this.dropQueue(!0),e&&this.stop()}canStream(){let e=this.io.settings();return this.allowed()&&!e.muted&&(!this.queue||this.queue.purpose==="stream")&&e.autoRead===!0&&e.streamRead===!0&&!["confirm","listening"].includes(this.state.phase)&&(this.state.phase!=="starting"||this.reading)}boundQueue(){clearTimeout(this.queueTimer),this.queueTimer=setTimeout(()=>this.cancelStream(),12e4)}stream(e){if(!(!e||this.disposed||this.streamBlocked||this.finished&&(this.explicitStream||this.queue))){if(!this.canStream())return this.cancelStream();if(this.finished=!1,this.queue??=new Qn,!this.queue.append(e))return this.cancelStream();this.boundQueue(),this.pump()}}finish(e){if(!(this.disposed||this.finished)){if(this.finished=!0,this.streamBlocked||!this.canStream()||!e.trim()){this.cancelStream(),this.explicitStream||(this.streamBlocked=!1);return}if(this.queue??=new Qn,clearTimeout(this.queueTimer),!this.queue.finish(e))return this.cancelStream();this.pump()}}pump(){let e=this.queue;if(!e||this.pauseTimer||this.reading&&this.operation)return;let t=this.io.settings();if(!this.allowed()||t.muted||e.purpose==="reply"&&!t.autoRead||e.localOnly&&!t.localReply||e.purpose==="stream"&&!this.canStream())return this.stop();let i=this.gapUntil-performance.now();if(i>0&&e.pending){this.set("speaking","句间停顿"),this.pauseTimer=setTimeout(()=>{this.pauseTimer=void 0,this.queue===e&&this.pump()},Math.ceil(i));return}let s=e.shift();if(s){this.reading=!0;let r=Eh(s,t,e.lastVolume);e.lastVolume=r.volume,this.speak(s,r)}else if(e.sealed){let r=this.reading;this.dropQueue(e.purpose!=="stream"&&this.streamBlocked),r&&(this.release(),e.purpose==="wake"?this.listen(!1,!1,!0):this.set("idle",e.completion??Dn.message))}else this.reading&&this.set("speaking","等待下一句")}spoken(e,t){if(!e.aborted){if(!this.reading||!this.current(e))return this.stop();this.release(),this.gapUntil=performance.now()+t,this.pump()}}playCompleted(e,t,i){if(this.stop(),!this.allowed()||this.io.settings().muted)return;let s=new Qn(t,i);if(!s.finish(e))return this.fail("内容过长或为空，未朗读");this.queue=s,this.pump()}reply(e){let t=this.io.settings();!this.allowed()||t.muted||!t.autoRead||!e.trim()||this.queue?.purpose==="wake"||["confirm","listening","starting"].includes(this.state.phase)||this.playCompleted(e,"reply")}preview(){if(!this.allowed())return this.fail("请先启用语音交互");let e=this.io.settings();if(e.muted)return this.fail("播报已静音");this.playCompleted(e.language==="en-GB"?"Voice ready, how may I help?":"系统已就绪，有什么可以帮你？","preview")}speak(e,t){let i=this.io.settings(),s=this.begin(!0);if(i.muted||!this.queue)return this.stop();let r;try{this.queue.localOnly&&(r=this.io.localClip?.(e))}catch{return this.fail("无法读取本地短答")}if(r||i.tts==="bridge"){if(!r&&this.io.web)return this.fail("网页模式未提供外部合成适配器");this.speakLocal(e,s,i,t,r);return}let o=window.speechSynthesis;if(!o||typeof o.getVoices!="function"||!window.SpeechSynthesisUtterance)return this.fail("当前环境不支持系统语音");if(o.speaking||o.pending||o.paused)return this.fail("系统语音正在被占用");let a=t.language,l=this.queue;try{Ih(o,{language:a,primary:i.language,chosen:i.systemVoice,alternate:a===i.language?void 0:this.io.voiceFor?.(a),localOnly:l.localOnly,allowCloud:i.cloudTts},l.voicePins.get(a),s,c=>{if(!(!this.current(s)||l!==this.queue)){if(a===i.language&&i.systemVoice&&c.voiceURI===i.systemVoice){let u=this.selectedServices.get(a);if(u?.uri===i.systemVoice&&u.local!==c.localService){this.fail("所选音色的服务类型已变化，请切回自动后重新选择");return}this.selectedServices.set(a,{uri:i.systemVoice,local:c.localService})}l.voicePins.set(a,ls(c)),this.speakSystem(o,c,e,i,s,t)}},()=>this.set("starting","等待系统载入音色"),c=>this.fail(c))}catch{s.aborted||this.fail("无法获取系统音色，请手动刷新")}}onPlayback(e,t){!this.current(e)||!this.queue||(this.queue.announced||(this.queue.announced=!0,this.io.event?.("speak")),this.queue.localOnly||this.watchInterruption(e,t))}watchInterruption(e,t){if(t.bargeIn!==!0||!t.panel||t.collapsed||!this.current(e)||!window.isSecureContext||!navigator.mediaDevices?.getUserMedia)return;let i=performance.now();this.queue&&this.reading&&(this.queue.monitorUntil??=i+9e4);let s=this.queue?.monitorUntil===void 0?9e4:this.queue.monitorUntil-i,r=this.state.message;Th(e,{mic:this.mic,noiseSuppression:t.noiseSuppression===!0,threshold:t.vadThreshold,limitMs:s},()=>{if(this.current(e)&&(this.stop(),this.io.event?.("interrupt"),this.io.interrupted?.(),this.effectTone("break"),!(!t.listenAfterBreak||!t.bargeIn||!t.panel||t.collapsed))){if(!this.tone){this.listen(!1,!0);return}this.set("starting","已打断 · 准备本地听写"),this.timer=setTimeout(()=>{this.allowed()?this.listen(!1,!0):this.stop()},90)}},o=>{this.current(e)&&(this.meter=o,this.set("speaking",o?r+" · 麦克风开启":r,o?"live":"simulated"))},()=>{e.aborted||this.denied()},o=>{e.aborted||this.fail(o)})}speakSystem(e,t,i,s,r,o){if(!this.current(r)||this.io.settings().muted)return this.stop();let a=!this.queue?.localOnly&&o.language===s.language&&s.cloudTts===!0&&!!s.systemVoice&&t.voiceURI===s.systemVoice;try{let l=t.localService,c=ls(t),u=()=>{try{return e.getVoices().some(v=>ls(v)===c)}catch{return!1}};if(e.speaking||e.pending||e.paused)return this.fail("系统语音正在被占用");let h=new SpeechSynthesisUtterance(i);h.voice=t,h.lang=t.lang,h.pitch=o.pitch,h.rate=o.rate,h.volume=o.volume;let f=!1,p=!1,g=()=>{p&&!r.aborted&&!u()&&this.fail("当前音色已移除或发生变化，请刷新音色后重试")};if(r.addEventListener("abort",()=>{if(e.removeEventListener?.("voiceschanged",g),h.onstart=h.onpause=h.onend=h.onerror=null,p)try{e.cancel()}catch{}},{once:!0}),h.onstart=()=>{f||!p||!this.current(r)||(f=!0,this.onPlayback(r,s))},h.onpause=()=>{p&&s.bargeIn&&this.stop()},h.onend=()=>{p&&(p=!1,queueMicrotask(()=>this.spoken(r,o.pause)))},h.onerror=v=>{p&&(p=!1,r.aborted||this.fail(Rh(v?.error)))},this.set("speaking",l?"本地系统音色":"远程系统音色 · 可能上传文字","simulated"),this.timeout(this.queue?.purpose==="wake"?8e3:9e4),!this.current(r)||this.io.settings().muted)return this.stop();if(!h.voice||ls(h.voice)!==c||h.voice.localService!==l||l!==!0&&!(l===!1&&a&&this.io.settings().cloudTts===!0))return this.fail("系统音色未通过隐私检查");if(!u())return this.fail("系统音色已变化，请手动刷新");e.addEventListener?.("voiceschanged",g),p=!0,e.speak(h)}catch{r.aborted||this.fail("系统语音播放失败，请检查音色")}}async speakLocal(e,t,i,s,r){this.set("starting",r?"准备本地短答":"本地语音合成中"),this.timeout(this.queue?.purpose==="wake"?8e3:9e4);try{let o=this.graph=new ei(t);if(!this.current(t)||this.io.settings().muted)return this.stop();let a=r;if(!a){if(!this.io.bridge||this.io.web||this.io.settings().tts!=="bridge")return this.fail("尚未接入本地语音合成服务");a=await this.io.bridge(e,{language:s.language,rate:s.rate,pitch:s.pitch,volume:s.volume,signal:t})}if(!this.current(t)||(await o.play(a,s.volume,()=>this.spoken(t,s.pause)),!this.current(t)))return;this.set("speaking",r?"本地短答":"本地合成","simulated"),this.onPlayback(t,i)}catch{t.aborted||this.fail(r?"本地短答播放失败":"本地语音合成或播放失败")}}samples(e){if(this.state.wave==="live"&&this.meter)return this.meter.read(e);if(this.state.wave==="live"&&this.graph)return this.graph.read(e);if(this.state.wave!=="simulated"){e.fill(128);return}let t=performance.now()*this.io.settings().speed/1e3;for(let i=0;i<e.length;i++){let s=i/e.length;e[i]=128+46*Math.sin(Math.PI*s)*(1+.6*Math.cos(t*13))*Math.sin(39*s-t*15)}}dispose(){this.disposed||(window.removeEventListener("blur",this.stop),window.removeEventListener("pagehide",this.stop),document.removeEventListener("visibilitychange",this.visibility),this.stop(),this.selectedServices.clear(),this.disposed=!0)}};var J=ii(require("react"),1);var Dt=ii(require("react"),1);var Fh={"zh-CN":["我在。","你好，随时可以开始。","已调整显示设置。","已启动模拟扫描。","扫描特效已关闭。","播报声音已恢复。"],"en-GB":["Ready.","Hello, I am ready.","Display updated.","Simulated scan started.","Scan effects are off.","Speech restored."]};var Q0=new Set(Object.values(Fh).flat()),$l=12*1024*1024,Oh=1024*1024;function ev(n){if(typeof n!="string"||n.length>Math.ceil(Oh/3)*4||n.length%4||!/^[A-Za-z0-9+/]+={0,2}$/.test(n))throw Error();let e=atob(n);if(e.length<=44||e.length>Oh||e.length%2||e.slice(0,4)!=="RIFF"||e.slice(8,16)!=="WAVEfmt "||e.slice(36,40)!=="data")throw Error();let t=Uint8Array.from(e,a=>a.charCodeAt(0)),i=new DataView(t.buffer),s=a=>i.getUint16(a,!0),r=a=>i.getUint32(a,!0),o=r(24);if(r(4)!==t.length-8||r(16)!==16||s(20)!==1||s(22)!==1||o<8e3||o>48e3||r(28)!==o*2||s(32)!==2||s(34)!==16||r(40)!==t.length-44||r(40)>o*16)throw Error();return new Blob([t],{type:"audio/wav"})}function Bh(n){if(n.length>$l)throw Error();let e=JSON.parse(n);if(e?.version!==1||Object.keys(e).length!==2||typeof e.clips!="object"||!e.clips||Array.isArray(e.clips))throw Error();let t=new Map;for(let[i,s]of Object.entries(e.clips)){if(!Q0.has(i))throw Error();t.set(i,ev(s))}if(!t.size)throw Error();return t}function kh({runtime:n,state:e}){let[t,i]=(0,Dt.useState)(""),s=(0,Dt.useRef)(null);return Dt.default.createElement("div",{className:"jv-pack"},Dt.default.createElement("p",null,"Piper / Coqui · 本地短应答包"),Dt.default.createElement("p",null,"仅处理你手动选择的 .jvpack。限 12 MiB，仅留在内存。固定短答优先用本地录制的成品，动态文字仍交给所选语音引擎。"),Dt.default.createElement("input",{hidden:!0,type:"file",accept:".jvpack",ref:s,onChange:async r=>{let o=r.currentTarget,a=o.files?.[0];if(o.value="",!(!r.nativeEvent.isTrusted||!a||!e.settings.localReply))try{if(a.size>$l||!a.name.endsWith(".jvpack"))throw Error();let l=Bh(await a.text());if(s.current!==o||!o.isConnected||!n.snapshot().settings.localReply)return;n.loadClips(l),i("")}catch{i("无法读取。请检查应答包格式和大小。")}}}),Dt.default.createElement("div",{className:"jv-line"},Dt.default.createElement("button",{type:"button",onClick:r=>{r.isTrusted&&s.current?.click()}},"选择本地应答包"),Dt.default.createElement("span",null,e.clipCount," 条"),Dt.default.createElement("button",{disabled:!e.clipCount,onClick:()=>{n.loadClips(new Map),i("")}},"移除应答包")),t&&Dt.default.createElement("p",{role:"status"},t))}var tv=[["hud","HUD 背景"],["panel","悬浮面板"],["diagnostics","独立仪表面板"],["journal","状态日志面板"],["grouped","组合拖动面板"],["ghost","闲置面板半隐"],["adaptive","空闲自动降帧"],["sound","本地提示与扫描音"],["effects","特效总开关"],["motion","动态效果"],["reactor","三维反应堆"],["grid","电路网格"],["scanlines","周期扫描线"],["particles","粒子"],["glow","光晕"],["click","点击脉冲"],["hover","悬浮流光"],["stream","流式入场"],["replyScan","回复扫描"],["simulatedMeters","模拟仪表"]],nv={scanEcho:"扫描残影",interference:"微弱干扰",panelDuration:"面板过渡 · ms",pitch:"中文音高",pitchEn:"英文音高",rateEn:"英文语速",pause:"中文句间停顿 · ms",pauseEn:"英文句间停顿 · ms",depth:"动态景深",ripple:"三维扰动",focusGlow:"扫描焦点",streamBoost:"回复联动",snap:"吸附距离 · px",vadThreshold:"发声阈值 · RMS",vadSilence:"静音端点 · ms",wakeSensitivity:"唤醒灵敏度",spin:"反应堆转速",drift:"粒子速度",flow:"电路流速",pulse:"光晕频率",interactionSpeed:"交互动效速度",intensity:"光晕强度",density:"粒子数量",scanSpeed:"扫描速度",opacity:"面板不透明度",speed:"动画速度",rate:"中文语速",volume:"音量"};function zh({runtime:n,state:e}){let{settings:t,voice:i,failure:s,alert:r}=e,o=ia(),[a,l]=(0,J.useState)(""),[c,u]=(0,J.useState)(""),[h,f]=(0,J.useState)([]),[p,g]=(0,J.useState)(0);(0,J.useEffect)(()=>{let y;try{t.voice&&t.tts==="system"&&(y=window.speechSynthesis)}catch{}let w=()=>f(Yl(y,t.language,t.cloudTts));return w(),y?.addEventListener?.("voiceschanged",w),()=>y?.removeEventListener?.("voiceschanged",w)},[t.voice,t.language,t.cloudTts,t.tts,p]);let v=(y,w)=>{let x=y.currentTarget.closest(".jv-settings")?.querySelector(w);x?.focus({preventScroll:!0}),x?.scrollIntoView({block:"start"})},m=(y,w,x=!1)=>J.default.createElement("label",{className:"jv-toggle",key:y},w,J.default.createElement("input",{type:"checkbox",checked:t[y],disabled:x,onChange:E=>{let T=E.currentTarget.checked;T&&(y==="cloudTts"||y==="cloudAsr"||y==="autoRead"||y==="autoSend"||y==="bargeIn"||y==="streamRead"||y==="listenAfterBreak"||y==="localReply"||y==="pageAccess")?o.ask(y,()=>{(n.snapshot().settings.voice||y==="pageAccess"&&n.web&&n.snapshot().settings.enabled)&&n.patch({[y]:!0})}):n.patch({[y]:T})}})),d=y=>{let[w,x,E]=sa[y];return J.default.createElement("label",{key:y,className:"jv-slide"},nv[y],J.default.createElement("output",null,t[y].toFixed(["snap","density","vadSilence","panelDuration","pause","pauseEn"].includes(y)?0:y==="vadThreshold"?3:2)),J.default.createElement("input",{type:"range",value:t[y],min:w,max:x,step:E,onChange:T=>n.patch({[y]:T.currentTarget.valueAsNumber})}))};return J.default.createElement("section",{className:"jv jv-settings","data-jv-os":n.device,"aria-label":"J.A.R.V.I.S. 设置"},o.dialog,r&&J.default.createElement("p",{role:"alert"},r," ",J.default.createElement("button",{onClick:n.dismiss},"收起提示")),s&&J.default.createElement("p",{role:"alert"},s," 已停用皮肤。可先选性能模式，再重新启用。"),J.default.createElement("header",null,J.default.createElement("div",null,J.default.createElement("small",null,"J.A.R.V.I.S.   /   HUD · 1.4 · ",jo[n.device]),J.default.createElement("h2",null,n.web?"网页全息叠加":"全息界面")),m("enabled","启用皮肤")),J.default.createElement("nav",{className:"jv-line","aria-label":"设置导航"},J.default.createElement("button",{type:"button",onClick:y=>v(y,"[data-jv-style]")},"外观"),J.default.createElement("button",{type:"button",onClick:y=>v(y,"[data-jv-speech]")},"语音与权限"),J.default.createElement("button",{type:"button",onClick:y=>v(y,".jv-hotkeys")},"快捷键"),J.default.createElement("button",{type:"button",onClick:y=>v(y,"summary")},"配置备份")),n.web&&J.default.createElement("section",null,J.default.createElement("div",{className:"jv-line"},J.default.createElement("h3",null,"页面适配"),m("pageAccess","允许当前页面适配",!t.enabled)),J.default.createElement("p",null,["chatgpt.com","chat.openai.com"].includes(location.hostname)?"ChatGPT":"通用语义标签"," · 默认仅叠加。授权后只跟踪接下来新一轮的助手消息，朗读还需单独开启。切换页面地址后请重新授权。网页结构不匹配时请手动操作。")),J.default.createElement("section",null,J.default.createElement("div",{className:"jv-line"},J.default.createElement("h3",{tabIndex:-1,"data-jv-style":""},"外观与动效"),J.default.createElement("button",{onClick:()=>n.patch(Ti)},"电影模式"),J.default.createElement("button",{onClick:()=>n.patch(ra)},"超感模式"),J.default.createElement("button",{onClick:()=>n.patch(oa)},"性能模式")),J.default.createElement("p",null,"电影模式降低转速与光晕，侧重阅读。超感模式增强景深和扫描残影。性能模式保留静态网格。视觉预设不会开启语音或联网。"),J.default.createElement("div",{className:"jv-grid"},tv.map(([y,w])=>m(y,w))),J.default.createElement("div",{className:"jv-grid jv-ranges"},["scanEcho","interference","panelDuration","depth","ripple","focusGlow","streamBoost","snap","intensity","density","scanSpeed","opacity","speed","spin","drift","flow","pulse","interactionSpeed"].map(d),J.default.createElement("label",{className:"jv-line"},"目标帧率",J.default.createElement("select",{value:t.fps,onChange:y=>n.patch({fps:y.target.value==="30"?30:60})},J.default.createElement("option",null,"30"),J.default.createElement("option",null,"60")))),J.default.createElement("p",null,"窗口失焦时暂停动效。开启自适应后，空闲时降至 12 帧。双击标题可复位单块面板，位置只保存在此浏览器。"),t.journal&&J.default.createElement("p",null,"状态日志仅在当前窗口内存中保留最近 32 条时间与事件类型。关闭日志或切换会话会清空内容。"),J.default.createElement("button",{onClick:n.resetLayout},"复位全部面板"),J.default.createElement("button",{onClick:n.scan},"预览全屏扫描"),J.default.createElement("button",{onClick:()=>n.patch({panel:!0,collapsed:!1})},"展开面板")),J.default.createElement("section",null,J.default.createElement("div",{className:"jv-line"},J.default.createElement("h3",null,"本地提示音"),J.default.createElement("label",{className:"jv-line"},"音效风格",J.default.createElement("select",{value:t.cueStyle,onChange:y=>n.patch({cueStyle:y.target.value==="clear"?"clear":"soft"})},J.default.createElement("option",{value:"soft"},"柔和 · Soft"),J.default.createElement("option",{value:"clear"},"清晰 · Clear"))),J.default.createElement("button",{disabled:!t.enabled||!t.sound,onClick:()=>n.voice.confirmTone()},"试听确认音")),J.default.createElement("p",null,"唤醒、扫描、执行和打断音均在本机合成。关闭「本地提示与扫描音」可单独关闭提示音。"),J.default.createElement("div",{className:"jv-grid"},d("volume"),m("muted","静音朗读"))),J.default.createElement("section",null,J.default.createElement("div",{className:"jv-line"},J.default.createElement("h3",{tabIndex:-1,"data-jv-speech":""},"语音交互"),m("voice","本次启用",!t.enabled)),J.default.createElement("p",null,n.device==="mac"?"系统设置 → 隐私与安全性 → 麦克风。":n.device==="windows"?"设置 → 隐私和安全性 → 麦克风，允许桌面应用访问。":"请在系统隐私设置中允许麦克风访问。",n.web?"允许浏览器及当前站点访问。":"桌面版检查 DSH 的权限，WebUI 检查浏览器与站点权限。","更换音频设备后请重新开始听写。"),n.web?J.default.createElement("p",null,"网页输入须逐条确认。请只在信任的页面使用麦克风。扩展不会请求自动发送，也不会访问网站内部接口。"):J.default.createElement(J.default.Fragment,null,J.default.createElement("p",null,"DSH 原生输入由宿主管理。请先指定 SenseVoice 本地模型，自动模式可能使用云端。皮肤不会替你开始录音。"),J.default.createElement("button",{onClick:()=>{n.openNative()||u("请在 DSH 插件管理中查找「语音输入」。")}},"前往 DSH 原生语音")),t.voice&&J.default.createElement(J.default.Fragment,null,J.default.createElement("div",{className:"jv-grid"},J.default.createElement("label",{className:"jv-line"},"语言",J.default.createElement("select",{value:t.language,onChange:y=>n.patch({language:y.target.value==="zh-CN"?"zh-CN":"en-GB"})},J.default.createElement("option",{value:"zh-CN"},"中文"),J.default.createElement("option",{value:"en-GB"},"English · UK"))),J.default.createElement("label",{className:"jv-line"},"音源",J.default.createElement("select",{value:t.tts,onChange:y=>{y.target.value==="bridge"?o.ask("bridge",()=>{n.hasBridge()&&n.patch({tts:"bridge"})}):n.patch({tts:"system"})}},J.default.createElement("option",{value:"system"},"系统优选"),!n.web&&J.default.createElement("option",{value:"bridge",disabled:!n.hasBridge()},"Piper / Coqui 桥接",n.hasBridge()?"":"（未接入）"))),d("wakeSensitivity"),m("noiseSuppression","麦克风降噪"),m("vad","语音端点检测"),d("vadThreshold"),d("vadSilence"),m("bargeIn","说话打断朗读"),m("listenAfterBreak","打断后本地听写",!t.bargeIn),m("localReply","本地简短应答"),m("adaptiveVolume","自动平衡语句音量"),m("autoRead","自动朗读新回复",n.web&&!t.pageAccess),m("streamRead","边生成边朗读",!t.autoRead),!n.web&&m("autoSend","跳过确认并自动发送")),t.localReply&&J.default.createElement(kh,{runtime:n,state:e}),J.default.createElement("div",{className:"jv-tuning"},J.default.createElement("div",{className:"jv-line"},J.default.createElement("h3",null,t.language==="zh-CN"?"中文 · 沉静":"English · UK"),J.default.createElement("button",{onClick:()=>n.patch(Wl)},"恢复双语预设")),J.default.createElement("div",{className:"jv-grid jv-ranges"},t.language==="zh-CN"?["rate","pitch","pause"].map(d):["rateEn","pitchEn","pauseEn"].map(d)),J.default.createElement("p",null,"语言切换时各自保留调校值。声音名称仅在本次启用中保留，音高与语速受所选引擎支持程度限制。自动平衡只会轻微降低较强语句的音量。"),t.tts==="system"&&J.default.createElement("label",{className:"jv-line"},"本次系统音色",J.default.createElement("select",{value:t.systemVoice,onChange:y=>n.patch({systemVoice:y.target.value}),style:{maxWidth:"100%"}},J.default.createElement("option",{value:""},"自动优选本地音色"),t.systemVoice&&!h.some(y=>y.voiceURI===t.systemVoice)&&J.default.createElement("option",{disabled:!0,value:t.systemVoice},"此前音色不可用，请刷新或重选"),h.map((y,w)=>J.default.createElement("option",{key:w,value:y.voiceURI},y.localService?"本地":"云端"," · ",y.name," (",y.lang,")"))))),J.default.createElement("p",null,"灵敏度越高，唤醒所需置信度越低。发声阈值越高，越不易被噪音触发。端点检测在说话后持续静音时提前收音。打断后请等提示再说下一句。只在前台按次启动，失焦即停止。",n.web?"页面适配关闭时仍可控制皮肤。":"自动发送可能触发 DSH 工具操作。"),t.tts==="system"&&J.default.createElement("div",{className:"jv-line"},J.default.createElement("button",{type:"button",onClick:()=>g(y=>y+1)},"刷新音色"),J.default.createElement("span",null,h.some(y=>y.localService)?"本地音色可用":"暂无匹配的本地音色，请检查系统语音包。")),J.default.createElement("button",{type:"button",onClick:()=>void n.voice.checkLocal()},"检查本地识别"),J.default.createElement("button",{disabled:t.muted,onClick:()=>n.voice.preview()},"试听"),J.default.createElement("button",{onClick:()=>n.voice.report()},"模拟状态汇报"),J.default.createElement("button",{onClick:n.stop},"停止"),J.default.createElement("button",{onClick:()=>o.ask("install",()=>void n.voice.installLanguage())},"准备本地语言包（可能联网）"),J.default.createElement("p",{role:"status"},i.message),J.default.createElement("div",{className:"jv-risk"},J.default.createElement("b",null,"云端权限 · 仅本次"),J.default.createElement("p",null,"默认只使用本地语音。授权后浏览器可能传出音频或文本。自动优选只使用本地音色，授权后还需手选云端音色。唤醒始终限本地。刷新后授权失效。"),J.default.createElement("div",{className:"jv-grid"},m("cloudAsr","允许云端识别"),m("cloudTts","允许云端播报",t.tts==="bridge"))))),J.default.createElement(wh,{runtime:n,state:e}),J.default.createElement("section",null,J.default.createElement("details",null,J.default.createElement("summary",null,"本机配置备份与恢复"),J.default.createElement("p",null,"可把下方偏好 JSON 保存到 private/preferences.local.json。恢复时仅粘贴普通偏好。不要填写密钥、路径或音色。权限不会导出或导入。"),J.default.createElement("textarea",{"aria-label":"本机偏好 JSON",rows:4,maxLength:8192,spellCheck:!1,autoComplete:"off",value:a,onChange:y=>l(y.currentTarget.value)}),J.default.createElement("button",{onClick:()=>l(rs(t,n.device))},"显示当前配置"),J.default.createElement("button",{onClick:()=>{try{let y=JSON.parse(a);if(!y||typeof y!="object"||Array.isArray(y)||!Object.keys(JSON.parse(rs(t,n.device))).some(w=>Object.hasOwn(y,w)))throw Error();n.patch(os(a,n.device)),l(""),u("已导入本机偏好，语音授权已关闭。")}catch{u("配置格式无效，未进行更改。")}}},"应用并关闭语音")),J.default.createElement("p",{role:"status"},c),J.default.createElement("button",{onClick:()=>{l(""),n.reset(),u("已清除本地偏好并关闭语音。")}},"清除偏好并恢复默认值")))}var iv='[data-conversation-content][data-conversation-variant="main"]',sv='[data-chat-flow] [data-chat-flow-kind="assistant-step"] div[data-streaming="true"]',Vh="p,li,h1,h2,h3,h4,h5,h6",Ql='[hidden],[inert],[aria-hidden="true"],[contenteditable="true"],[role="button"],button,form,details,pre,[data-conversation-variant="embedded"],[data-chat-group-part="reasoning"],[data-turn-process-hidden],[data-turn-process-inline],[data-variant="think"],[data-markdown-variant="compact"],[data-reasoning],[data-tool],[data-message-author-role="tool"],[data-role="tool"],[data-message-role="tool"],[data-message-author-role="user"],[data-message-role="user"],[data-role="user"]';function rv(n,e,t,i,s,r,o){let a=Math.min(2,e.streamBoost),l="linear-gradient(90deg, transparent, rgba(0,232,255,"+.13*a+") 55%, rgba(156,247,255,"+.46*a+") 90%, transparent)",u="radial-gradient(ellipse at 72% 50%, rgba(0,220,255,"+(e.glow?Math.min(.18,.078*a*e.intensity):0)+"), transparent 75%)",h=Math.min(t,Math.max(70,t*.52)),f=Math.max(.15,e.interactionSpeed*e.speed),p=[];for(let g=0;g<r;g++){let v=s+(g+.64)*i;for(let m of[0,1]){let d=m?t:-h*1.5;p.push({offset:(g+m)/r,backgroundImage:l+", "+u,backgroundRepeat:"no-repeat",backgroundOrigin:"border-box",backgroundSize:h+"px 1px, "+h*1.5+"px "+i+"px",backgroundPosition:d+"px "+Math.round(v)+"px, "+(d-h*.45)+"px "+(v-i/2)+"px"})}}return n.animate(p,{id:"jarvis-line-entrance",duration:Math.min(1900,Math.max(180,Math.min(1350,480*r)/f)),delay:Math.min(240,o*78/f),easing:"linear"})}function ov(n,e){let t=matchMedia("(prefers-reduced-motion: reduce), (forced-colors: active)"),i=new Map,s=new Set,r=new WeakMap,o,a,l,c=0,u=!1,h=!1;function f(x){return!u&&!document.hidden&&document.hasFocus()&&!t.matches&&x.enabled&&x.effects&&x.motion&&x.stream&&x.hud&&x.streamBoost>0}function p(x){let E=i.get(x);E&&(E.onfinish=null,i.delete(x),E.cancel())}function g(){a?.disconnect(),l?.disconnect(),a=l=o=void 0,window.removeEventListener("blur",g),document.removeEventListener("visibilitychange",g),t.removeEventListener("change",g),c&&cancelAnimationFrame(c),c=0,h=!1;for(let x of i.keys())p(x);s.clear(),r=new WeakMap}function v({root:x,selector:E,direct:T}){let R=new Set,L=x.querySelectorAll(E),b=M=>{if(M.closest(Ql)||M.querySelector(Vh))return;let I=R.values().next().value;R.size>=6&&I&&R.delete(I),R.add(M)};for(let M of L.length?L:T?[x]:[]){if(M.closest(Ql))continue;let I=M.querySelectorAll(Vh);T!==void 0&&!I.length&&!M.querySelector(Ql+",code,svg,img,video")&&b(M);for(let U=Math.max(0,I.length-6);U<I.length;U++)b(I[U])}for(let M of s)R.has(M)||(l?.unobserve(M),p(M));for(let M of R)s.has(M)||l?.observe(M);s.clear();for(let M of R)s.add(M)}function m(){c=0;try{let x=n();if(!o?.root.isConnected||!f(x))return g();h&&v(o),h=!1;let E=0;for(let T of s){if(i.has(T))continue;let R=T.getBoundingClientRect();if(!T.isConnected||!R.width||!R.height)continue;let L=getComputedStyle(T);if(L.visibility!=="visible"||L.backgroundImage!=="none"||L.backgroundClip==="text")continue;let b=parseFloat(L.lineHeight)||parseFloat(L.fontSize)*1.45;if(!Number.isFinite(b)||b<=0)continue;let M=parseFloat(L.paddingTop)+parseFloat(L.borderTopWidth),I=parseFloat(L.paddingBottom)+parseFloat(L.borderBottomWidth),U=Math.max(1,Math.round((R.height-M-I)/b)),B=r.get(T);if(r.set(T,{width:R.width,rows:U}),B&&Math.abs(B.width-R.width)>1)continue;let W=Math.min(U,Math.ceil((innerHeight-R.top-M)/b)),V=Math.max(B?.rows??0,W-6,Math.floor((-R.top-M)/b));if(W<=V||R.right<=0||R.left>=innerWidth)continue;let q=rv(T,x,R.width,b,M+b*V,W-V,E++);i.set(T,q),q.onfinish=()=>{i.get(T)===q&&(i.delete(T),d())}}}catch{g()}}function d(){o&&!c&&(c=requestAnimationFrame(m))}function y(){h=!0,d()}function w(){try{if(!f(n())||!Element.prototype.animate)return g();let x=e();if(!x?.root.isConnected)return g();if(x.root===o?.root)return y();g(),o=x,l=new ResizeObserver(d),a=new MutationObserver(y),a.observe(x.root,{subtree:!0,childList:!0,attributeFilter:["data-streaming","hidden","aria-hidden","inert"]}),window.addEventListener("blur",g),document.addEventListener("visibilitychange",g),t.addEventListener("change",g),y()}catch{g()}}return{start:w,stop:g,dispose(){u=!0,g()}}}function Hh(n){return ov(n,()=>{let e=document.querySelectorAll(iv);if(e.length===1)return{root:e[0],selector:sv}})}var av=new Set(["turn/start","step/start","assistant/live-chunk","assistant/message","assistant/attempt","turn/end"]),cs=()=>{};function Ai(n){return typeof n=="object"&&n!==null}function lv(n){if(!Ai(n)||n.interrupted===!0)return"";let e=n.message;if(!Ai(e)||e.role!=="assistant"||!Array.isArray(e.content))return"";let t=[];for(let i of e.content){if(!Ai(i)||typeof i.type=="string"&&i.type.startsWith("tool-"))return"";i.type==="text"&&typeof i.text=="string"&&t.push(i.text)}return t.join(`
`).trim()}function Gh(n,e){let t=new Set,i,s=cs,r,o=!1,a=cs;function l(m){return!o&&i===m&&m.main()&&n.sessions.binding(m.id)===m.binding}function c(m){if(!l(m))return!1;let d=m.binding.session.getSnapshot();return d.sessionId===m.id&&d.openState==="open"&&!d.removed&&d.subagent===null}function u(m){let{session:d,eventSource:y}=m.binding,w=y.getSnapshot().revision,x=c(m),E,T,R,L=!1,b=!1,M=!1,I=!1,U=!1,B=!1,W;function V(){B=!0,W=void 0,!(!I&&!U)&&(I=U=!1,e.cancelStream?.())}function q(ce){V(),T=ce,R=void 0,B=!1}function Q(){E=void 0,L=b=M=!1,q()}function H(ce=!1){U&&(ce||!e.canRead()||!e.canStream?.())&&V(),b&&(ce||!e.canRead()||M&&!e.canStream?.())&&(b=M=!1,V())}a=H;function re(){if(i!==m)return;let ce=c(m);if(ce!==x&&(x=ce,r?.abort(),r=void 0,e.onSwitch()),!ce){Q(),e.status("offline");return}H();let ie=d.getSnapshot();e.status(L?"streaming":ie.running||ie.awaitingFirstTurn||E!==void 0?"busy":"idle")}function he(ce){if(!M||typeof ce.attemptId!="string"||!ce.attemptId||typeof ce.step!="number"||T!==void 0&&T!==ce.step||(R!==void 0&&R!==ce.attemptId&&q(ce.step),B||W))return;T=ce.step,R=ce.attemptId;let ie=ce.chunk;if(!Ai(ie))return;if(ie.type==="tool-call-delta"||ie.type==="block-start"&&ie.blockType==="tool-call"){V();return}if(ie.type==="finish"&&(!Ai(ie.reason)||ie.reason.kind!=="stop")){V();return}if(ie.type!=="text-delta")return;let z=ie.text;typeof z!="string"||!z||(I||(I=!0,e.beginStream?.()),I&&e.stream?.(z))}function j(ce){let{event:ie}=ce,{type:z}=ie;if(!av.has(z))return;let Y=ie.data;if(!(!Ai(Y)||typeof Y.turn!="number")){if(z==="turn/start"){Q(),E=Y.turn,b=e.canRead(),M=b&&!!e.stream&&!!e.finish&&!!e.cancelStream&&e.canStream?.()===!0,re();return}if(E===Y.turn){if(H(),z==="step/start")q(typeof Y.step=="number"?Y.step:void 0);else if(z==="assistant/attempt")q(T);else if(z==="assistant/live-chunk"||z==="assistant/message"){if(L||(L=!0,re(),e.scan()),!b)return;if(z==="assistant/live-chunk"){ce.type==="transient"&&he(Y);return}if(B||ie.surfaceOp!=="append"||Y.interrupted===!0||T!==void 0&&Y.step!==T){V();return}W=new WeakRef(Y)}else if(z==="turn/end"){let O=b&&W&&Ai(Y.reason)&&Y.reason.kind==="completed"?lv(W.deref()):"",ue=I;if(O&&(I=!1),Q(),re(),!O)return;if(!c(m)||!e.canRead()||ue&&!e.canStream?.()){ue&&e.cancelStream?.();return}ue?(U=!0,e.finish?.(O)):e.read(O)}}}}let ne=y.subscribe(()=>{if(!c(m)){Q();return}let ce=y.getSnapshot();if(ce.revision<=w)return;ce.revision!==w+1&&Q(),w=ce.revision;let{change:ie}=ce;if(ie.kind==="replace"&&(Q(),re()),ie.kind==="append")for(let z of ie.entries)j(z);if(ie.kind==="settle-assistant"){if(ie.attemptId&&R&&ie.attemptId!==R)return;ie.entry?j(ie.entry):!W&&R&&V()}}),pe=d.subscribe(re);return re(),()=>{a=cs,ne(),pe(),Q()}}function h(){let m=[...t].filter(y=>y.main()),d=m.length===1?m[0]:void 0;d!==i&&(i=void 0,s(),s=cs,r?.abort(),r=void 0,e.onSwitch(),i=d,d?s=u(d):e.status("offline"))}function f(m,d){if(o||!m)return cs;let y=n.sessions?.binding?.(m),w=n.sessions?.retainInfo?.(m);if(!y?.eventSource||y.sessionId!==m||!w)return cs;let x={id:m,binding:y,canPrompt:d,main:()=>(w.getSnapshot().retainedBy.mainView??0)>0,release:w.subscribe(h)};return t.add(x),h(),()=>{t.delete(x)&&(x.release(),h())}}async function p(m){let d=i;if(!d?.canPrompt||r||!m.trim())return!1;let y=new AbortController;try{if(!c(d)||e.blocked?.(d.id))return!1;r=y;let w=await d.binding.session.prompt([{type:"text",text:m}],"queue",y.signal);return!y.signal.aborted&&w.ok&&w.value?.accepted===!0}catch{return!1}finally{r===y&&(r=void 0)}}function g(){o=!0;for(let m of t)m.release();t.clear(),h()}function v(){let m=i;try{return m?.canPrompt&&c(m)&&!r&&!e.blocked?.(m.id)?m.id:void 0}catch{return}}return{bind:f,send:p,dispose:g,activeId:v,syncAccess:m=>a(m)}}var cv="dsh-jarvis-hud";function uv(n){let e=(v,m=n.opacity)=>"rgba("+v+","+Math.min(1,m).toFixed(3)+")",t=n.hud?"rgba(3,7,17,.075)":"#030711",i=e("5,20,36"),s=e("9,30,49",.55+n.opacity*.44),r=e("7,24,41",.96),o="#83a1b7",a="#dcf4ff",l="#00e8ff",c="#78e6fc",u="#1646619c",h="#28607d8a",f={};function p(v,m,d="--dsw-alias-"){for(let y of m.split(" "))f[d+y]=v}p(t,"bg-base"),p(i,"bg-layer-1 bg-module-platform"),p(s,"bg-layer-2 card-fill settings-card-fill button-elevated-fill button-tool-bar-fill markdown-code-block"),p("#0d2a43","bg-layer-3 card-tile-fill markdown-inline-code markdown-code-block-banner turn-trigger-bg"),p(r,"bg-overlay hovercard-bg menu-group-header-fill tooltip-bg toast-bg button-floating-fill bg-document-preview"),p("#0206119a","bg-mask-1 bg-mask-2 bg-mask-drop"),p("#08243d","bg-skeleton button-primary-dimmed"),p(a,"label-primary label-primary-bluish hovercard-label-primary toast-label tooltip-label"),p("#abc9db","label-secondary label-primary-dimmed hovercard-label-secondary menu-icon"),p(o,"label-tertiary label-caption label-dimmed hovercard-label-tertiary state-idle-primary"),p("#03101b","label-primary-foreground label-on-color label-primary-inverted brand-primary-invert"),p(l,"brand-primary brand-primary-new-colorprimary-new-color border-selected appearance-selected-border button-primary-fill button-ghost-active-border trajectory-accent"),p(c,"brand-text link button-primary-hover toast-action"),p("#a9ecff","button-contrast-fill switch-thumb"),p("#287493","border-l1"),p("#26506e","border-l2 border-l2-darkmode-thin"),p(h,"border-l3 border-l4 settings-card-stroke"),p("#125470ac","interactive-bg-active interactive-bg-hover-accent bg-multi-select appearance-selected-fill button-ghost-active-fill"),p(u,"interactive-bg-hover button-info-fill button-tool-bar-hover button-ghost-active-hover turn-trigger-bg-hover"),p("#18435c","button-info-hover button-floating-hover interactive-bg-hover-solid card-fill-hover"),p("#104564","state-business-tertiary"),p("#5fdeff","state-business-primary"),p("#ffb463","state-warn-primary state-warn-label"),p("#ff8893","state-error-primary"),p("#58ead3","state-success-primary state-done-primary"),p("#24759299","scrollbar-bg-l1 scrollbar-bg-l2"),p("#47c4e8","scrollbar-hover-l1 scrollbar-hover-l2");let g="--dsw-specific-";return p(e("4,17,33",n.opacity*.93),"sidebar-fill sidebar-glass-fill sidebar-glass-collapsed-fill",g),p("#08162899","sidebar-tint sidebar-wash-bottom sidebar-wash-top",g),p("#124865b5","sidebar-nav-item-active sidebar-glass-hover sidebar-glass-collapsed-hover bubble-highlight",g),p(l,"sidebar-nav-item-active-accent",g),p(s,"input-major login-input bubble",g),p(r,"menu selector tip",g),f["--dsw-font-family"]='ui-monospace, "SFMono-Regular", Menlo, "Cascadia Mono", Consolas, "PingFang SC", "Microsoft YaHei UI", "Microsoft YaHei", system-ui, sans-serif',f["--ds-font-family-code"]='ui-monospace, "SFMono-Regular", Menlo, "Cascadia Mono", Consolas, monospace',f["--jv-opacity"]=String(n.opacity),f["--jv-speed"]=String(n.speed*n.interactionSpeed),f["--jv-glow"]=String(n.effects&&n.glow?n.intensity:0),Object.fromEntries(Object.entries(f).map(([v,m])=>[v,{light:m,dark:m}]))}function Wh(n){let e="",t;return{update(i){let s=JSON.stringify([i.enabled,i.hud,i.opacity,i.effects,i.intensity,i.glow,i.speed,i.interactionSpeed]);if(s===e)return;let r=t;t=i.enabled?n.overrideTokens(cv,uv(i)):void 0,r?.(),e=s},dispose(){t?.(),t=void 0,e=""}}}var hv=["发送消息","Send message","メッセージを送信","Enviar mensaje","Envoyer le message","Nachricht senden","Отправить сообщение","Enviar mensagem"],dv=["新建会话","New session","新規セッション","Nueva sesión","Nouvelle séance","Neue Sitzung","Новая сессия","Nova sessão"],qh=(n,e="")=>n.map(t=>'button[type="button"][aria-label="'+t+'"]'+e).join(","),fv=qh(hv,'[aria-busy="false"]:not([data-sending])'),pv=qh(dv);function jh(n){if(!n.isConnected||n.closest('[hidden],[inert],[aria-hidden="true"]'))return!1;let{x:e,y:t,width:i,height:s}=n.getBoundingClientRect();if(!i||!s||e+i<=0||t+s<=0||e>=innerWidth||t>=innerHeight)return!1;let r=getComputedStyle(n);return r.visibility==="visible"&&r.opacity!=="0"&&r.pointerEvents!=="none"}function us(n,e){let t=[...n.querySelectorAll(e)].filter(jh);return t.length===1?t[0]:void 0}function Xh(n){if(!n||n.disabled||n.matches(':disabled,[aria-disabled="true"]'))return!1;let e=n.getBoundingClientRect(),t=document.elementFromPoint(e.x+e.width/2,e.y+e.height/2);return!t||!n.contains(t)?!1:(n.click(),!0)}function Yh(n,e){try{if(document.hidden||!document.hasFocus()||Pn())return!1;let t=us(document,'[data-conversation-content][data-conversation-variant="main"]'),i=t?.dataset.conversationSession;if(!t||!i||e!==void 0&&e!==i)return!1;let s=us(t,"[data-conversation-scroll]");if(!s||s.closest("[data-conversation-content]")!==t)return!1;if(n!=="sendDraft"&&n!=="clear"){let h=s.scrollHeight-s.clientHeight;if(h<=0)return!1;let f=Math.round(s.clientHeight*.8),p={top:0,bottom:h,scrollUp:Math.max(0,s.scrollTop-f),scrollDown:Math.min(h,s.scrollTop+f)}[n];return!Number.isFinite(p)||Math.abs(s.scrollTop-p)<1?!1:(s.scrollTo({top:p,behavior:"instant"}),!0)}if(!e)return!1;let r=us(s,"[data-composer-card]");if(!r||r.closest("[data-conversation-content]")!==t||r.dataset.composerSession!==void 0&&r.dataset.composerSession!==i)return!1;let o=us(r,'[data-composer-input][contenteditable="true"][data-phase="plain"]');if(!o||o.matches('[aria-disabled="true"]')||r.querySelector("[data-composer-command]"))return!1;let a=us(r,fv);if(!a)return!1;let l=!!o.closest("[data-input-scroll]")?.querySelector("[data-composer-placeholder]");if(n==="sendDraft")return!l&&Xh(a);if(!l||!a.disabled||r.querySelector("[data-composer-chip],[data-composer-quote]"))return!1;let c=us(document,"[data-sidebar-scrollport]")?.parentElement?.parentElement;if(!c?.querySelector("[data-sidebar-toggle]"))return!1;let u=[...c.querySelectorAll(pv)].filter(h=>!h.closest("[data-window-drag],[data-sidebar-scrollport]")&&jh(h));return u.length===1&&Xh(u[0])}catch{return!1}}function Kh(n){let{web:e,scope:t,storage:i,layer:s}=n,r=()=>{try{return n.shortcuts?.()}catch{return}},o=lh(r()?.platform||(e?void 0:document.documentElement.dataset.platform)),a=O=>uh(r(),O),l;try{l=os(i.getItem(js),o)}catch{l=os(null,o)}let c={settings:l,voice:Dn,status:"offline",scan:0,quick:!1,layoutRevision:0,clipCount:0,alert:"",journal:[],failure:""},u,h=!1,f=new Map,p=new Map,g=new Set;function v(O){if(!h){c={...c,...O};for(let ue of g)ue()}}function m(O){!h&&l.enabled&&l.journal&&v({journal:dh(c.journal,O)})}function d(){v({journal:[]})}function y(O){h||!l.enabled||(u="graphics",v({alert:O}),m("flat"))}function w(){h||!l.enabled||(he({voice:!1}),u="microphone",v({alert:"麦克风未获授权。已关闭语音，界面与键盘仍可使用。"}),m("fault"))}function x(){l.enabled&&l.hud&&l.effects&&l.motion&&!document.hidden&&document.hasFocus()&&(m("scan"),v({scan:c.scan+1}),l.sound&&E.scanTone())}let E=new ma({web:e,command:R,interrupted:()=>T.syncAccess(!0),settings:()=>l,patch:he,scan:x,send:O=>l.enabled&&l.voice&&!l.collapsed&&l.panel&&(!e||l.pageAccess)&&T.send(O),fallback:w,voiceFor:O=>p.get(O),localClip:O=>l.enabled&&l.voice&&l.localReply&&!l.muted?f.get(O):void 0,event:m,update:O=>v({voice:O}),bridge:n.bridge}),T=n.connect({status:O=>v({status:O}),scan:()=>{l.replyScan&&x()},canRead:()=>l.enabled&&l.voice&&l.panel&&!l.collapsed&&l.autoRead&&!l.muted&&!document.hidden&&document.hasFocus()&&!Pn()&&!(e&&c.quick)&&!!t.querySelector("[data-jv-panel=console]:not([inert])"),canStream:()=>l.streamRead,beginStream:()=>E.beginStream(),stream:O=>E.stream(O),finish:O=>E.finish(O),cancelStream:()=>E.cancelStream(),read:O=>E.reply(O),onSwitch:()=>{E.stop(),v({pending:void 0,notice:"",journal:[]})}},()=>l,()=>he({...$n,pageAccess:!1}));function R(O){let ue=T.activeId();if(!ue||!l.voice||!l.enabled||e&&!l.pageAccess||!document.hasFocus()||Pn()){v({notice:e?"请先允许当前页面适配，并关闭弹窗。":"当前会话不可操作。"});return}v(O==="sendDraft"||O==="clear"?{pending:{kind:O,target:ue},notice:""}:{notice:n.action(O,ue)?"":"未找到可滚动的对话区。"})}function L(O,ue){O===c.pending&&(v({pending:void 0}),ue&&requestAnimationFrame(()=>{h||!document.hasFocus()||document.hidden||Pn()||!l.enabled||!l.voice||e&&(!l.pageAccess||c.quick)||T.activeId()!==O.target||v({notice:n.action(O.kind,O.target)?"已交给当前页面处理。":"未找到唯一且可用的原生控件，未执行。"})}))}function b(){E.stop(),T.syncAccess(!0),v({pending:void 0,notice:""})}function M(){document.hidden&&Q()}let I=!1,U=!1,B=!1;function W(){I=!0}function V(){I=!1}function q(O){O.code==="AltRight"&&(B=!1)}function Q(){I=U=B=!1,ie(),b()}function H(O){if(!(h||!l.enabled)){l={...l,...$n,enabled:!1,pageAccess:!1,tts:"system"},p.clear(),f.clear(),ie(),E.sync(),T.syncAccess(!0),s.dispose();try{i.setItem(js,rs(l,o))}catch{}v({settings:l,quick:e,pending:void 0,failure:O,clipCount:0,alert:"",journal:[]})}}function re(){ss({},i),v({layoutRevision:c.layoutRevision+1})}function he(O){if(h)return;let ue=l;l={...l,...O},O.cloudTts!==void 0||O.tts!==void 0?(p.clear(),l.systemVoice=""):O.language&&O.language!==ue.language&&(p.set(ue.language,ue.systemVoice),l.systemVoice=p.get(l.language)??""),l.enabled||(l.pageAccess=!1),e&&(l.autoSend=!1,l.pageAccess||(l.autoRead=!1),ue.pageAccess&&!l.pageAccess&&Object.assign(l,$n)),l.autoRead||(l.streamRead=!1),l.bargeIn||(l.listenAfterBreak=!1),(!l.voice||!l.enabled)&&(l={...l,...$n,tts:"system"}),l.voice&&!l.panel&&(O.panel===!1?Object.assign(l,$n,{tts:"system"}):l.panel=!0),l.voice||p.clear(),l.localReply||f.clear(),(!l.panel||l.collapsed||!l.voice||ue.autoRead&&!l.autoRead||ue.streamRead&&!l.streamRead)&&E.stop(),T.syncAccess(),l.tts==="bridge"&&(l.cloudTts=!1),(!l.enabled||!l.effects||!l.hud||!l.motion||!l.click)&&ie(),E.sync();try{s.update(l)}catch{H("主题接口异常，已恢复原生界面。");return}try{i.setItem(js,rs(l,o))}catch{}v({settings:l,clipCount:f.size,failure:l.enabled?"":c.failure,alert:!l.enabled||O.voice===!0&&u==="microphone"||O.reactor===!1&&u==="graphics"?"":c.alert,journal:!l.enabled||!l.journal?[]:c.journal,pending:l.enabled&&l.panel&&!l.collapsed&&l.voice?c.pending:void 0,notice:l.voice?c.notice:"",quick:c.quick&&(e||l.enabled&&l.panel&&!l.collapsed)}),ue.muted!==l.muted&&m(l.muted?"mute":"unmute")}function j(O=!1){!l.enabled||!l.voice||Pn()||e&&c.quick||!t.querySelector("[data-jv-panel=console]:not([inert])")||((l.collapsed||!l.panel)&&he({panel:!0,collapsed:!1}),b(),E.start(O))}function ne(O){if(!l.enabled||!O.isTrusted||document.hidden||!document.hasFocus())return;O.code==="AltRight"&&(B=!0);let ue=U;if(U=O.key==="Dead",O.defaultPrevented||O.repeat||I||ue||Yo(O)||o==="windows"&&B)return;let ye=qs(O);if(!(!ye||!Zt.some(ke=>l[ke]===ye)||hh(O.composedPath())||c.quick||c.pending||t.querySelector("dialog.jv-notice[open]")||Pn()||wi(ye,mn(l.keyProfile,o),a))){if(ye===l.optionsKey){O.preventDefault(),Y();return}if(ye===l.muteKey){O.preventDefault(),he({muted:!l.muted});return}if(ye===l.wakeKey&&l.voice){O.preventDefault(),c.voice.phase==="wake"?b():j(!0);return}ye===l.hudKey&&(O.preventDefault(),he({hud:!l.hud})),ye===l.speakKey&&l.voice&&(O.preventDefault(),["idle","error"].includes(c.voice.phase)?j():b())}}let pe=new Set;function ce(O){if(!l.enabled||document.hidden||!document.hasFocus()||!l.hud||!l.effects||!l.motion||!l.click||!O.isPrimary||O.button!==0||matchMedia("(prefers-reduced-motion: reduce), (forced-colors: active)").matches||pe.size>=5)return;let ue=document.createElement("div");ue.setAttribute("aria-hidden","true"),ue.style.cssText="pointer-events:none;position:fixed;z-index:30;box-sizing:border-box;width:54px;height:54px;border:1px solid #5beaff;border-radius:50%;left:"+(O.clientX-27)+"px;top:"+(O.clientY-27)+"px",(e?t:document.body).append(ue),pe.add(ue);let ye=ue.animate([{opacity:.86,transform:"scale(.1)"},{opacity:0,transform:"scale(1.5)"}],{duration:490/(l.speed*l.interactionSpeed),easing:"ease-out"});ye.oncancel=ye.onfinish=()=>{ue.remove(),pe.delete(ue)}}function ie(){for(let O of pe)O.getAnimations().forEach(ue=>ue.cancel()),O.remove();pe.clear()}function z(){h||(h=!0,window.removeEventListener("blur",Q),document.removeEventListener("visibilitychange",M),window.removeEventListener("keydown",ne),window.removeEventListener("keyup",q,!0),window.removeEventListener("compositionstart",W,!0),window.removeEventListener("compositionend",V,!0),window.removeEventListener("pagehide",Q),window.removeEventListener("pointerdown",ce),ie(),g.clear(),p.clear(),f.clear(),c={...c,clipCount:0,journal:[],pending:void 0,voice:Dn,settings:{...l,...$n,pageAccess:!1}},E.dispose(),T.dispose(),s.dispose())}try{s.update(l),window.addEventListener("blur",Q),document.addEventListener("visibilitychange",M),window.addEventListener("keydown",ne),window.addEventListener("keyup",q,!0),window.addEventListener("compositionstart",W,!0),window.addEventListener("compositionend",V,!0),window.addEventListener("pagehide",Q),window.addEventListener("pointerdown",ce,{passive:!0})}catch(O){throw z(),O}function Y(){b(),!n.openSettings?.()&&(!e&&(!l.panel||l.collapsed)&&he({panel:!0,collapsed:!1}),v({quick:!c.quick}))}return{device:o,claimed:a,snapshot:()=>c,subscribe(O){return g.add(O),()=>{g.delete(O)}},patch:he,fallback:H,loadClips(O){h||!l.enabled||!l.voice||!l.localReply||(b(),f.clear(),f=O,v({clipCount:f.size}))},clearJournal:d,degrade:y,dismiss:()=>v({alert:""}),resetLayout:re,voice:E,session:T,start:j,scan:x,dispose:z,web:e,scope:t,storage:i,resolveCommand:L,stop:b,toggleQuick:Y,hasBridge:()=>!!n.hasBridge?.(),openNative:()=>!!n.openNative?.(),reset(){v({alert:"",journal:[]}),E.stop(),re(),he(os(null,o));try{i.removeItem(js)}catch{}}}}function Zh(n){let e=Kh({web:!1,shortcuts:()=>n.get("shortcuts"),scope:document,layer:Wh(n.theme),storage:{getItem:o=>localStorage.getItem(o),setItem:(o,a)=>localStorage.setItem(o,a),removeItem:o=>localStorage.removeItem(o)},connect:o=>Gh(n,{...o,blocked:a=>n.get("conversation")?.blocks.storeFor(a).getSnapshot()!==void 0}),action:Yh,bridge:async(o,a)=>{let l=n.get("jarvisLocalVoice");if(!l)throw Error("Local voice bridge unavailable");return l.synthesize(o,a)},hasBridge:()=>!!n.get("jarvisLocalVoice"),openSettings(){let o=n.get("settingsNavigation");return o?(o.open({section:"jarvis-hud"}),!0):!1},openNative(){let o=n.get("pluginNavigation");return o?(o.openBundle("@deepseek-ai/dsh-experimental-voice-input-bundle"),!0):!1}}),t=Hh(()=>e.snapshot().settings),i=e.snapshot(),s=e.subscribe(()=>{let o=e.snapshot();o.status===i.status&&o.settings===i.settings||(i=o,o.status==="streaming"&&o.settings.enabled?t.start():t.stop())}),r=e.dispose;return e.dispose=()=>{s(),t.dispose(),r()},e}var Jh=`/* This sheet exists only during the enabled lifetime. No generated class names or DOM rewrites. */
body {
  isolation: isolate;
  background: #030711 !important;
  color-scheme: dark;
  color: var(--dsw-alias-label-primary);
}
body ::selection {
  background: #00758a;
  color: white;
}
body :where(#root, [data-shell-overlay]) {
  color: var(--dsw-alias-label-primary);
}
body :where(#root *, [role='dialog'] *) {
  scrollbar-color: #29647b80 transparent;
  scrollbar-width: thin;
}
body :where(#root *, [role='dialog'] *)::-webkit-scrollbar-thumb {
  background: #257c94a3;
  border-radius: 6px;
}
body :where(#root *, [role='dialog'] *)::-webkit-scrollbar-thumb:hover {
  background: #4aeafa;
}
body
  :is(
    [data-composer-card],
    [data-message-bubble],
    [role='dialog'],
    [role='menu'],
    [data-rightbar-col]:not(:empty)
  ) {
  box-shadow:
    inset 0 0 0 1px #4edbff22,
    0 6px 24px rgba(0, 20, 39, 0.18);
}
body [data-composer-card] {
  border-radius: var(--dsw-radius-panel, 22px);
  background: rgba(5, 22, 40, var(--jv-opacity));
  transition: box-shadow calc(0.3s / var(--jv-speed)) ease;
}
body [data-composer-card]:focus-within {
  box-shadow:
    inset 0 0 0 1px #00e8ff8c,
    0 0 32px rgb(0 232 255 / calc(0.12 * var(--jv-glow)));
}
body :is([role='menu'], [role='dialog']) {
  background-color: var(--dsw-alias-bg-overlay);
}
body :where([data-chat-flow], [data-streaming]) {
  text-shadow: 0 1px 4px #030711;
}
body [data-phase]:has([data-chat-flow]) {
  background: rgba(3, 7, 17, calc(0.44 + 0.32 * var(--jv-opacity)));
}
body :is([aria-selected='true'], [aria-current='page']) {
  box-shadow: inset 2px 0 0 #00e8ff97;
}
body
  :where(
    button,
    [role='button'],
    input,
    select,
    textarea,
    summary,
    a[href],
    [contenteditable='true']
  ):focus-visible {
  outline: 2px solid #4deaff;
  outline-offset: 2px;
}
body :where(input, textarea) {
  caret-color: #00e8ff;
}
body :is(input, textarea)::placeholder {
  color: #89aabb;
}
body:has([data-jv-fx]) :is([data-composer-card], [data-message-bubble], [role='dialog'], [role='menu']) {
  backdrop-filter: blur(14px) saturate(115%);
}
@media (prefers-reduced-motion: no-preference) and (forced-colors: none) {
  body:has([data-jv-hover]) :where(button, [role='button']):not(:disabled):hover {
    box-shadow:
      inset 0 -1px #69ebff8c,
      0 0 16px rgb(0 232 255 / calc(0.15 * var(--jv-glow)));
    background-image: linear-gradient(108deg, transparent 42%, #4fdcf82b 50%, transparent 58%);
    background-size: 280% 100%;
    animation: jvGlint calc(0.68s / var(--jv-speed)) ease-out 1 both;
  }
}
@keyframes jvGlint {
  from {
    background-position: 100% 0;
  }
  to {
    background-position: 0 0;
  }
}
/* Assistant line sweeps use transient background layers in entrance.ts.
   Keep host text fully visible, including when motion is unavailable. */
/* Keep the native composer in the layout flow. Reserve a separate visual centre on the blank home. */
[data-jv-zone] {
  position: fixed;
  inset: 0;
  pointer-events: none;
  visibility: hidden;
}
body [data-phase='hero'] [data-composer-seat] {
  text-shadow:
    0 1px 5px #020711,
    0 0 14px #020711;
}
body:has([data-jv-core]) [data-phase='hero'] {
  anchor-name: --jv-home;
}
@media (min-height: 580px) and (forced-colors: none) {
  body:has([data-jv-core]) [data-phase='hero'] [data-conversation-scroll] {
    justify-content: safe center !important;
    box-sizing: border-box;
    padding-top: clamp(0px, calc(100dvh - 355px), 53dvh);
  }
  body:has([data-jv-core]):has([data-phase='hero']) [data-jv-zone] {
    bottom: auto;
    height: clamp(220px, calc(100dvh - 300px), 61dvh);
    position-anchor: --jv-home;
    left: anchor(left, 0px);
    right: anchor(right, 0px);
  }
}
@media (max-height: 579px) {
  body [data-phase='hero'] {
    background-color: rgba(3, 7, 17, 0.55);
  }
}
/* Other main panes must stay legible even in a light host palette. */
body [data-global-panel='true'] {
  background-color: rgba(3, 7, 17, 0.88);
}
body [data-chat-flow] {
  isolation: isolate;
}

@media (prefers-reduced-motion: reduce), (forced-colors: active) {
  body [data-composer-card] {
    transition: none;
  }
}
@media (prefers-reduced-transparency: reduce), (forced-colors: active) {
  body:has([data-jv-fx]) :is([data-composer-card], [data-message-bubble], [role='dialog'], [role='menu']) {
    backdrop-filter: none;
  }
}
@media (forced-colors: active) {
  body {
    background: Canvas !important;
    color: CanvasText;
    color-scheme: light dark;
  }
  body :where(#root *, [role='dialog'] *) {
    scrollbar-color: auto;
    scrollbar-width: auto;
    text-shadow: none;
  }
  body :is([aria-selected='true'], [aria-current='page']) {
    text-decoration: underline;
  }
  body :focus-visible {
    outline-color: Highlight;
  }
}
`;var ec=`.jv {
  --jv-ui:
    system-ui, -apple-system, 'Segoe UI', 'PingFang SC', 'Microsoft YaHei UI', 'Microsoft YaHei', sans-serif;
  --jv-mono:
    ui-monospace, 'SFMono-Regular', Menlo, 'Cascadia Mono', Consolas, 'PingFang SC', 'Microsoft YaHei UI',
    'Microsoft YaHei', monospace;
  font: 13px/1.5 var(--jv-mono);
  overflow-wrap: anywhere;
  color: #d5f2ff;
  color-scheme: dark;
  font-variant-numeric: tabular-nums;
  text-align: left;
  -webkit-app-region: no-drag;
}
.jv[data-jv-os='mac'] {
  --jv-ui: -apple-system, BlinkMacSystemFont, 'PingFang SC', system-ui, sans-serif;
}
.jv[data-jv-os='windows'] {
  --jv-ui:
    'Segoe UI Variable Text', 'Segoe UI', 'Microsoft YaHei UI', 'Microsoft YaHei', system-ui, sans-serif;
}
.jv,
.jv * {
  box-sizing: border-box;
}
.jv :is(button, select) {
  display: inline-flex;
  align-items: center;
  justify-content: center;
  min-height: 30px;
  min-width: 30px;
  margin: 0;
  padding: 5px 10px;
  border: 1px solid #226583;
  border-radius: 6px;
  background: #09334b;
  color: #b2edff;
  cursor: pointer;
  font: inherit;
  white-space: nowrap;
}
.jv button:hover {
  background-color: #10506a;
  color: white;
  border-color: #60e5ff;
}
.jv button:disabled {
  opacity: 0.44;
  cursor: default;
}
.jv :is(button, input, select, textarea, summary, h3[tabindex], .jv-grip):focus-visible {
  outline: 2px solid #80efff;
  outline-offset: 2px;
}
.jv .jv-line,
.jv header,
.jv-toggle {
  display: flex;
  align-items: center;
  justify-content: space-between;
  gap: 8px;
}
.jv-panel {
  position: fixed;
  pointer-events: auto;
  top: max(78px, calc(var(--dsh-frame-top-clearance, 0px) + 24px));
  right: 22px;
  width: min(263px, var(--jv-max-width, calc(100vw - 24px)));
  max-height: min(var(--jv-max-height, calc(100dvh - 94px)), var(--jv-fit-height, 100dvh));
  overscroll-behavior: contain;
  overflow: auto;
  scrollbar-width: thin;
  background:
    linear-gradient(135deg, #0a2c454a, transparent 42%),
    rgba(3, 15, 29, calc(0.43 + 0.55 * var(--jv-opacity)));
  box-shadow:
    inset 0 0 22px #09547620,
    0 9px 30px #0005,
    0 0 24px rgb(0 200 255 / calc(0.06 * var(--jv-glow)));
  border: 1px solid #236387;
  border-radius: 12px;
  isolation: isolate;
}
body:has([data-jv-fx]) .jv-panel {
  backdrop-filter: blur(15px);
}
.jv-panel::before {
  content: '';
  position: absolute;
  top: 0;
  left: 12%;
  width: 24%;
  height: 1px;
  background: #5bebff;
  box-shadow: 0 1px 7px #00e8ff;
}
.jv-panel header {
  position: sticky;
  top: 0;
  z-index: 1;
  gap: 0;
  padding: 5px 8px 5px 15px;
  border-bottom: 1px solid #2b688252;
}
.jv-panel[data-compact] {
  scroll-padding-top: 48px;
}
.jv-panel[data-compact] header {
  background: #071d30;
}
.jv-panel header button {
  flex-shrink: 0;
  padding: 5px;
  border: 0;
  background: transparent;
  color: #87b6c9;
}
.jv-grip {
  display: flex;
  align-items: center;
  gap: 7px;
  flex: 1;
  align-self: stretch;
  color: #6eedff;
  font-size: 12px;
  font-weight: 600;
  letter-spacing: 0.105em;
  min-width: 0;
  cursor: grab;
  touch-action: none;
  user-select: none;
}
.jv-grip:active {
  cursor: grabbing;
}
.jv-body {
  padding: 13px 16px 11px;
}
.jv-panel time {
  font-size: 23px;
  line-height: 1.25;
  font-weight: 450;
  letter-spacing: 0.045em;
}
.jv-status {
  font-size: 12px;
  color: #aac9da;
}
.jv-status::before {
  content: '';
  display: inline-block;
  width: 5px;
  height: 5px;
  margin-right: 6px;
  vertical-align: 2px;
  border-radius: 50%;
  background: #ff9522;
  box-shadow: 0 0 6px rgb(255 149 34 / calc(0.56 * var(--jv-glow)));
}
.jv-micro {
  font-size: 11px;
  letter-spacing: 0.045em;
  color: #9bc3d7;
}
.jv-body > .jv-line:first-child {
  margin-bottom: 13px;
}
.jv-micro b {
  color: #6cdcf4;
  font-weight: 500;
}
.jv-meter {
  height: 4px;
  margin-top: 5px;
  background: #123149;
  mask-image: repeating-linear-gradient(90deg, black 0px 4px, transparent 4px 6px);
}
.jv-meter div {
  height: 100%;
  background: linear-gradient(90deg, #1081a8, #00e8ff);
}
.jv-panel canvas {
  display: block;
  width: 100%;
  height: 26px;
}
.jv-command {
  border-top: 1px solid #4ab1d329;
  padding-top: 10px;
  margin-top: 10px;
  font-size: 12px;
}
.jv-command span {
  margin-right: auto;
  color: #c2ddec;
}
.jv-command button:has(svg) {
  padding: 5px;
}
.jv-draft {
  margin-top: 8px;
  max-height: 90px;
  overflow: auto;
  word-break: break-word;
  user-select: text;
  color: #fff;
}
.jv-quick {
  display: grid;
  gap: 10px;
  margin-top: 12px;
  color: #a3bfd5;
  font-size: 12px;
}
.jv-quick .jv-line {
  display: grid;
  grid-template-columns: repeat(2, minmax(0, 1fr));
}
.jv-mini {
  width: 44px;
  border-radius: 50%;
  top: 80px;
  right: 12px;
}
.jv-mini button {
  border: 0;
  border-radius: 50%;
  width: 42px;
  height: 42px;
  background: transparent;
  color: #48e8ff;
}
.jv-mini button:focus-visible {
  outline-offset: -3px;
}
.jv-mini svg {
  width: 26px;
  height: 26px;
}
.jv-settings {
  font-family: var(--jv-ui);
  padding: 20px 22px;
  background: linear-gradient(110deg, #082139, #061324 55%);
  border: 1px solid #285470;
  border-radius: 15px;
  max-width: 820px;
  width: 100%;
  min-width: 0;
  margin: 12px auto;
  max-height: 100%;
  overflow: auto;
}
.jv-settings :is(h2, h3, p) {
  margin: 0;
}
.jv-settings h2 {
  font: 600 22px/1.5 var(--jv-ui);
  color: #eefaff;
}
.jv-settings h3 {
  font: 600 16px/1.6 var(--jv-ui);
  margin-right: auto;
  color: #dff7ff;
}
.jv-settings header {
  flex-wrap: wrap;
  padding: 0 0 18px;
}
.jv-settings small {
  font: 11px/2 var(--jv-mono);
  letter-spacing: 0.16em;
  color: #00e8ff;
}
.jv-settings > nav.jv-line {
  display: grid;
  gap: 6px;
  grid-template-columns: repeat(auto-fit, minmax(min(100%, 100px), 1fr));
  margin-bottom: 14px;
}
.jv-settings :is(summary, h3[tabindex]) {
  scroll-margin-top: 12px;
}
.jv-settings > section {
  padding: 18px 0 12px;
  border-top: 1px solid #29516d;
}
.jv-settings p {
  font-family: var(--jv-ui);
  font-size: 13px;
  color: #96b5c8;
  margin: 8px 0;
  line-height: 1.7;
}
.jv-settings .jv-line {
  flex-wrap: wrap;
}
.jv-settings section > button {
  margin: 5px 6px 5px 0;
  font-size: 12px;
}
.jv-grid {
  display: grid;
  grid-template-columns: repeat(auto-fit, minmax(min(100%, 200px), 1fr));
  gap: 12px 24px;
  margin: 16px 0;
  align-items: center;
}
.jv-toggle {
  min-height: 28px;
  cursor: pointer;
}
.jv-toggle input {
  flex-shrink: 0;
  appearance: none;
  display: block;
  width: 34px;
  height: 19px;
  border: 1px solid #4a728e;
  border-radius: 12px;
  background: #102e45;
  margin: 0;
  cursor: pointer;
}
.jv-toggle input::after {
  content: '';
  display: block;
  width: 13px;
  height: 13px;
  margin: 2px;
  border-radius: 100%;
  background: #acc9d7;
}
.jv-toggle input:checked {
  background: #056e84;
  border-color: #0de4f5;
}
.jv-toggle input:checked::after {
  transform: translateX(15px);
  background: #bcfbff;
}
.jv-toggle input:disabled {
  opacity: 0.4;
}
.jv-slide {
  display: grid;
  grid-template-columns: minmax(0, 1fr) auto;
  gap: 7px;
}
.jv-slide output {
  color: #61e6fa;
}
.jv-slide input {
  min-width: 0;
  grid-column: 1/-1;
  width: 100%;
  margin: 0;
  accent-color: #05cde4;
}
.jv-risk {
  border-left: 2px solid #ff9522;
  padding: 9px 14px;
  color: #ffc180;
  background: #231e20;
}
.jv-risk .jv-grid {
  margin: 8px 0 0;
}
@media (max-height: 420px) {
  .jv-panel {
    top: 8px;
    max-height: min(var(--jv-max-height, calc(100dvh - 16px)), var(--jv-fit-height, 100dvh));
  }
}
@media (max-width: 600px) {
  .jv-settings {
    padding: 14px;
  }
}
[data-jv-back],
[data-jv-back] * {
  pointer-events: none !important;
}
[data-jv-panels] {
  display: contents;
  pointer-events: none;
}
[data-jv-panel] {
  visibility: hidden;
  z-index: 1;
}
.jv-instruments {
  width: min(245px, var(--jv-max-width, calc(100vw - 24px)));
}
.jv-instruments b {
  color: #ffb467;
  font-size: 16px;
  font-weight: 500;
}
.jv-instruments .jv-body > svg {
  margin: 5px 0;
  display: block;
}
.jv-notice {
  width: min(420px, calc(100vw - 26px));
  max-height: calc(100dvh - 24px);
  overflow: auto;
  overscroll-behavior: contain;
  padding: 22px;
  border: 1px solid #437998;
  margin: auto;
  border-radius: 16px;
  background: #061522;
  color: #d8f6ff;
  box-shadow: 0 18px 52px #000a;
  pointer-events: auto;
}
.jv-notice::backdrop {
  background: #020913bc;
}
.jv-notice small {
  color: #ffb35c;
  letter-spacing: 0.08em;
}
.jv-notice h3 {
  font-size: 17px;
  margin: 12px 0;
}
.jv-notice p {
  color: #c1ddec;
  font: 14px/1.6 var(--jv-ui);
  margin: 10px 0;
}
.jv-notice footer {
  flex-wrap: wrap;
  display: flex;
  justify-content: flex-end;
  gap: 10px;
  margin-top: 18px;
}
.jv-notice footer button:last-child {
  color: #ffcb87;
  border-color: #91603e;
  background: #2c211c;
}
.jv-settings textarea {
  display: block;
  width: 100%;
  background: #061222;
  border: 1px solid #285470;
  border-radius: 8px;
  color: #abddfa;
  margin: 10px 0;
  padding: 8px;
  font: 13px/1.6 var(--jv-mono);
}
.jv-settings summary {
  cursor: pointer;
  color: #85eaff;
}
.jv-settings details {
  margin: 10px 0;
}
.jv-settings [role='alert'] {
  color: #ffb467;
}
.jv-panel[data-ghost]:not(:hover):not(:focus-within) {
  opacity: 0.33;
}
.jv-settings :is(.jv-grid > *, .jv-line > *, select) {
  min-width: 0;
  max-width: 100%;
}
.jv-settings button,
.jv-notice button {
  max-width: 100%;
  white-space: normal;
  overflow-wrap: anywhere;
}
.jv-settings .jv-slide output {
  font-family: var(--jv-mono);
  min-width: 4em;
  text-align: right;
}

/* Cold white keylines stay crisp at 1x. Reserve amber for live state and diagnostics. */
.jv-panel {
  border-radius: 9px 3px 9px 3px;
  border-color: #70c8e557;
  background:
    linear-gradient(125deg, #22536c24, transparent 47%), rgb(4 19 32 / calc(0.44 + 0.52 * var(--jv-opacity)));
  box-shadow:
    inset 0 0 16px #376d8714,
    0 8px 28px #0003;
  scrollbar-color: #336179 transparent;
}
.jv-panel:not(.jv-mini)::before {
  left: 15px;
  width: 36px;
  background: #adebff;
  box-shadow: 0 0 5px #72deff5c;
}
.jv-panel:not(.jv-mini)::after {
  content: '';
  position: absolute;
  right: 0;
  bottom: 0;
  width: 19px;
  height: 8px;
  border-bottom: 1px solid #75c8db8c;
  border-right: 1px solid #75c8db8c;
  pointer-events: none;
}
.jv-mini {
  border-radius: 50%;
}
.jv-panel .jv-grip {
  color: #b9edff;
  font-size: 12px;
  letter-spacing: 0.08em;
}
.jv-panel[data-live] .jv-grip svg {
  color: #ffbb70;
}
.jv-panel .jv-body time {
  font-family: var(--jv-mono);
  font-variant-numeric: tabular-nums;
  color: #ecf9ff;
}
.jv-panel .jv-meter {
  height: 3px;
}
.jv-panel .jv-meter div {
  background: linear-gradient(90deg, #267497, #98e5ff);
}
.jv-panel .jv-advice {
  display: flex;
  align-items: center;
  gap: 6px;
  border-left: 1px solid #ffb565;
  color: #f1cf9d;
  font-size: 12px;
  padding-left: 8px;
  margin-top: 8px;
}
.jv-advice button {
  margin-left: auto;
  border: none;
  background: transparent;
  padding: 4px;
}
.jv-journal .jv-body {
  padding: 9px 13px;
}
.jv-journal ol {
  margin: 0 0 6px;
  padding: 0;
  list-style: none;
  max-height: 130px;
  overflow: auto;
  scrollbar-width: thin;
}
.jv-journal li {
  display: grid;
  grid-template-columns: 8.5ch 2.3em minmax(0, 1fr);
  align-items: center;
  gap: 6px;
  line-height: 26px;
  color: #c9e0e9;
  font-size: 12px;
  border-bottom: 1px solid #5886a01c;
}
.jv-journal .jv-body time {
  font-size: 11px;
  color: #82a9bc;
}
.jv-journal li b {
  font-size: 11px;
  font-weight: 500;
  letter-spacing: 0.07em;
  color: #82deef;
}
.jv-journal li:first-child b {
  color: #ffc383;
}
.jv-journal p {
  font-size: 12px;
  color: #91b6c8;
  margin: 8px 0 11px;
}
.jv-journal .jv-body button {
  min-height: 26px;
  padding: 3px 8px;
}
/* Keep the final hit box stable throughout reveal. Never interpolate across a host control. */
@keyframes jv-resolve {
  from {
    opacity: 0.22;
    clip-path: inset(0 0 91% 0);
  }
  44% {
    opacity: 0.75;
    clip-path: inset(0 0 39% 0);
  }
  to {
    opacity: 1;
    clip-path: inset(0);
  }
}
@keyframes jv-collapse {
  from {
    opacity: 0.34;
    clip-path: circle(22%);
  }
  to {
    opacity: 1;
    clip-path: circle(72%);
  }
}
@media (prefers-reduced-motion: no-preference) and (forced-colors: none) {
  [data-jv-panels][data-motion] .jv-panel {
    transition: opacity var(--jv-panel-ms) ease-out;
  }
  [data-jv-panels][data-motion] .jv-panel > .jv-body {
    animation: jv-resolve var(--jv-panel-ms) cubic-bezier(0.22, 0.6, 0.2, 1);
  }
  [data-jv-panels][data-motion] .jv-mini {
    animation: jv-collapse var(--jv-panel-ms) ease-out;
  }
  [data-jv-panels][data-motion] .jv-meter div {
    transition: width var(--jv-panel-ms) linear;
  }
}
[data-jv-panels][data-dragging] .jv-panel {
  transition: none;
  user-select: none;
}
.jv-settings .jv-tuning {
  margin: 14px 0;
  border: 1px solid #2b5368;
  border-left: 2px solid #71c6e4;
  padding: 14px;
  border-radius: 3px 10px 10px 3px;
  background: linear-gradient(105deg, #0e3144a8, transparent);
}
.jv-settings .jv-tuning .jv-grid {
  margin-block: 12px;
}
.jv-settings .jv-tuning h3 {
  font-size: 14px;
  color: #baeaff;
}
.jv-settings small {
  letter-spacing: 0.12em;
}

/* Key labels stay legible under text zoom. Recording must be recognizable without animation. */
.jv .jv-shortcut {
  gap: 4px;
  flex-wrap: wrap;
  padding: 4px 7px;
  min-height: 34px;
  background: #0a253b;
}
.jv .jv-shortcut[aria-pressed='true'] {
  border: 1px dashed #ffc184;
  color: #ffcf95;
  background: #36291c;
}
.jv .jv-keycap {
  display: inline-block;
  min-width: 1.6em;
  padding: 1px 5px;
  font: 12px/1.45 var(--jv-mono);
  text-align: center;
  background: #153b53;
  color: #dbf7ff;
  border: 1px solid #42748f;
  border-bottom-width: 2px;
  border-radius: 4px;
}
.jv[data-jv-os='mac'] .jv-keycap {
  font-family: var(--jv-ui);
  font-size: 13px;
}
@media (prefers-reduced-transparency: reduce), (forced-colors: active) {
  .jv-panel,
  .jv-notice,
  .jv-options::backdrop {
    opacity: 1 !important;
    backdrop-filter: none !important;
    background: #08192a !important;
  }
}
@media (forced-colors: active) {
  .jv,
  .jv :is(.jv-tuning, .jv-risk, header, .jv-bar) {
    color-scheme: light dark;
    background: Canvas !important;
    color: CanvasText;
    border-color: CanvasText !important;
    box-shadow: none !important;
    scrollbar-color: auto;
    scrollbar-width: auto;
  }
  .jv :is(button, select, textarea, .jv-keycap) {
    border: 1px solid ButtonText !important;
    background: ButtonFace !important;
    color: ButtonText !important;
  }
  .jv :is(button, input):disabled {
    color: GrayText !important;
    opacity: 1;
  }
  .jv :is(button, input, select, textarea, summary, h3[tabindex], .jv-grip):focus-visible,
  .jv .jv-shortcut[aria-pressed='true'] {
    outline: 2px solid Highlight;
  }
  .jv-toggle input {
    appearance: auto;
    width: 20px;
    height: 20px;
  }
  .jv-toggle input::after,
  .jv-panel::before,
  .jv-panel::after,
  .jv-panel canvas {
    display: none;
  }
  .jv-meter {
    border: 1px solid CanvasText;
    mask-image: none;
  }
  .jv-panel .jv-meter div {
    background: Highlight;
  }
}

/* The settings column can be narrow even in a full-screen window. */
.jv-keys {
  container-type: inline-size;
  border-block: 1px solid #285470;
  margin: 12px 0;
}
.jv-key-row {
  display: grid;
  grid-template-columns: minmax(0, 1fr) minmax(0, 1.15fr) auto auto;
  align-items: center;
  gap: 8px;
  padding: 8px 0;
}
.jv-key-row + .jv-key-row {
  border-top: 1px solid #234359;
}
.jv-key-row > * {
  min-width: 0;
}
.jv-key-row > button:not(.jv-shortcut) {
  padding: 5px 10px;
  font-size: 12px;
}
.jv-key-row small[role='status'] {
  grid-column: 1 / -1;
  color: #ffbf85;
  letter-spacing: normal;
  font: 12px/1.55 var(--jv-ui);
}
.jv .jv-shortcut[aria-pressed='true'] .jv-keycap {
  background: transparent;
  border-color: transparent;
  color: inherit;
}
@container (max-width: 398px) {
  .jv-key-row {
    grid-template-columns: repeat(2, minmax(0, 1fr));
  }
}
@container (max-width: 274px) {
  .jv-key-row > span,
  .jv-key-row .jv-shortcut {
    grid-column: 1 / -1;
  }
}
`;var vv="jarvis-hud",yv=["slots","theme","sessions"],tc=class extends ut.default.Component{state={broken:!1};static getDerivedStateFromError(){return{broken:!0}}componentDidCatch(){this.props.failure("界面组件异常，已恢复原生主题。")}render(){return this.state.broken?null:this.props.children}};function _v(n){try{xv(n)}catch{console.warn("[J.A.R.V.I.S.] Client initialization stopped. Native controls remain available.")}}function xv(n){let e=Zh(n),t=[];try{let c=function(g){return function(m){let{settings:d}=l();return ut.default.createElement(tc,{key:String(d.enabled),failure:e.fallback},ut.default.createElement(g,{...m}))}},u=function(){let{settings:g,scan:v,status:m}=l();return!g.enabled||!g.hud?null:(0,$h.createPortal)(ut.default.createElement("div",{"data-jv-back":"","aria-hidden":"true",style:{position:"fixed",inset:0,zIndex:-1,pointerEvents:"none"}},ut.default.createElement("div",{"data-jv-zone":""}),ut.default.createElement(oh,{streaming:m==="streaming",settings:g,scan:v,onFailure:e.fallback,onDegrade:e.degrade})),document.body)},h=function(){let g=l(),{settings:v}=g;if(!v.enabled)return null;let m=v.effects&&v.motion;return ut.default.createElement(ut.default.Fragment,null,ut.default.createElement("style",{"data-jv-theme":""},Jh),ut.default.createElement("style",null,ec),ut.default.createElement("span",{hidden:!0,"data-jv-core":v.hud&&v.effects&&v.reactor||void 0,"data-jv-fx":v.effects||void 0,"data-jv-stream":m&&v.stream||void 0,"data-jv-hover":m&&v.hover||void 0}),(v.panel||v.diagnostics||v.journal)&&ut.default.createElement(Mh,{runtime:e,state:g}))},f=function({sessionId:g,useAccess:v}){let{settings:{enabled:m}}=l(),d=v("session/prompt")===!0;return(0,ut.useLayoutEffect)(()=>m&&g?e.session.bind(g,d):void 0,[m,g,d]),null},p=function(){return ut.default.createElement(ut.default.Fragment,null,ut.default.createElement("style",null,ec),ut.default.createElement(zh,{runtime:e,state:l()}))};var i=c,s=u,r=h,o=f,a=p;n.effect(()=>e.dispose,"jarvis: visual and voice lifetime");let l=()=>(0,ut.useSyncExternalStore)(e.subscribe,e.snapshot);t.push(n.slots.inject("shell.overlay",function*(){let g=n.slots.spec("shell.background");g||(yield n.slots.register({name:"shell.overlay",id:"jarvis.backplane",order:-100,children:{"shell.background":{kind:"list",scope:"root"}}},c(function({renderSlot:m}){return ut.default.createElement(ut.default.Fragment,null,m("shell.background",{}))}))),!g||g.kind==="list"&&g.scope==="root"?yield n.slots.inject("shell.background",()=>n.slots.register({name:"shell.background",id:"jarvis.reactor"},c(u))):yield n.slots.register({name:"shell.overlay",id:"jarvis.fallback"},c(u)),yield n.slots.register({name:"shell.overlay",id:"jarvis.panel",order:5},c(h))})),t.push(n.slots.inject("conversation.input.overlay",()=>n.slots.register({name:"conversation.input.overlay",id:"jarvis.session"},c(f)))),t.push(n.slots.inject("settings.section",()=>n.slots.register({name:"settings.section",id:"jarvis-hud",label:"J.A.R.V.I.S.",order:55},c(p))))}catch(l){for(let c of t.reverse())try{c()}catch{}throw e.dispose(),l}}
return module.exports;}});
