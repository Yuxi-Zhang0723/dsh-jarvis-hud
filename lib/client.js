window.__ModuleLoader__.load({id:"dsh-jarvis-hud",factory:(require)=>{let __jarvisThreeMarker;const module={exports:{}};const exports=module.exports;
"use strict";var Rh=Object.create;var Vs=Object.defineProperty;var Ih=Object.getOwnPropertyDescriptor;var Ph=Object.getOwnPropertyNames;var Lh=Object.getPrototypeOf,Dh=Object.prototype.hasOwnProperty;var Nh=(n,e)=>{for(var t in e)Vs(n,t,{get:e[t],enumerable:!0})},Xl=(n,e,t,i)=>{if(e&&typeof e=="object"||typeof e=="function")for(let s of Ph(e))!Dh.call(n,s)&&s!==t&&Vs(n,s,{get:()=>e[s],enumerable:!(i=Ih(e,s))||i.enumerable});return n};var Si=(n,e,t)=>(t=n!=null?Rh(Lh(n)):{},Xl(e||!n||!n.__esModule?Vs(t,"default",{value:n,enumerable:!0}):t,n)),Uh=n=>Xl(Vs({},"__esModule",{value:!0}),n);var X0={};Nh(X0,{apply:()=>G0,inject:()=>H0,name:()=>V0});module.exports=Uh(X0);var lt=Si(require("react"),1),Sh=require("react-dom");var Vt=Si(require("react"),1);var Hs=[60,30,20,12],Gs=class{previous;deadline=0;activeAt;step=0;pressure=0;stable=0;ceiling=0;adaptive=!1;idle=!1;get fps(){return this.idle?12:Hs[this.step]}get quality(){return!this.adaptive||this.fps===this.ceiling?1:this.fps===30?.8:this.fps===20?.6:.38}pause(){this.previous=void 0,this.deadline=this.pressure=this.stable=0}activity(e){return this.activeAt=e,this.idle?(this.idle=!1,this.pause(),!0):!1}sleep(e){return Math.max(0,Math.floor(this.deadline-e-1e3/60))}tick(e,t,i=!1){(this.ceiling!==t.fps||this.adaptive!==t.adaptive)&&(this.pause(),this.ceiling=t.fps,this.adaptive=t.adaptive,this.step=Hs.indexOf(t.fps),this.activeAt=e),this.activeAt??=e;let s=t.adaptive&&e-this.activeAt>=15e3;if(s!==this.idle&&(this.idle=s,this.pressure=this.stable=0),!i&&e+.75<this.deadline)return null;let r=this.previous===void 0?0:Math.max(0,e-this.previous);if(this.previous=e,t.adaptive&&!s&&!i&&r>0){let l=r>1e3/this.fps*1.4;this.pressure=Math.max(0,this.pressure+(l?2:-1)),this.stable=l?0:this.stable+r,(this.pressure>=12||this.stable>=8e3)&&(this.step=this.pressure>=12?Math.min(Hs.length-1,this.step+1):Math.max(Hs.indexOf(t.fps),this.step-1),this.pressure=this.stable=0)}let o=1e3/this.fps,a=i?0:Math.max(0,e-(this.deadline||e));return this.deadline=e+o-Math.min(a,o/2),Math.min(100,r)/1e3}},Ws=class{time=0;spin=0;pulse=0;drift=0;flow=0;boost=0;quality=1;advance(e,t,i,s=1){e>0&&(this.quality+=(this.quality-s)*Math.expm1(-e*3));let r=e*t.speed;if(r<=0)return;let o=i?t.streamBoost:0,a=o>this.boost?5:2.5,l=(this.boost-o)*Math.expm1(-a*r),c=Math.max(0,o*r-l/a);this.boost+=l,this.time+=r,this.spin+=(r+.18*c)*t.spin,this.pulse+=(r+.25*c)*t.pulse,this.drift+=(r+.38*c)*t.drift,this.flow+=(r+.85*c)*t.flow}density(e){return Math.min(204,Math.round(e*(1+this.boost*.35)*this.quality))}energy(e){return e*(Math.sin(this.pulse*.94)+.17*Math.sin(this.pulse*2.82))*.8}disturbance(e){let t=this.pulse;return e*(.72*Math.sin(1.35*t)+.28*Math.sin(3.1*t))*(1+this.boost*.16)}};var Mi=Math.PI*2;function _t(n,e,t,i=1,s=0,r=Mi){n.strokeStyle=t,n.lineWidth=i,n.beginPath(),n.arc(0,0,e,s,s+r),n.stroke()}function ia(n,e){n.save();let{side:t,light:i,floating:s}=e,r=i?"#00647e":"#b8f2ff",o=i?"#004776":"#36cfff",a=i?"#874b2d":"#ffac59";n.scale(t/500,t/500),s&&(n.globalAlpha=i?.05:.085);for(let l of[41,54,84,95,99,110,146,152,169,191])_t(n,l,o+"92",.8);for(let l=0;l<12;l++){n.rotate(Mi/12);let c=l%3===1?a:r;_t(n,143,r+"b9",1.6,-.17,.34),_t(n,115,o,1.6,-.17,.34),_t(n,106,c+"de",3.2,.2,.12),_t(n,162,o+"a1",.9,-.14,.28),n.beginPath();for(let u=-7;u<=7;u++){let f=u*.023,p=Math.cos(f),m=Math.sin(f);n.moveTo(p*119,m*119),n.lineTo(p*140,m*140)}n.strokeStyle=o+"c8",n.lineWidth=1.15,n.stroke(),n.strokeStyle=r+"66",n.lineWidth=.75,n.beginPath();for(let u=-9;u<=9;u++){let f=u*.026,p=u%5===0?184:179;n.moveTo(Math.cos(f)*175,Math.sin(f)*175),n.lineTo(Math.cos(f)*p,Math.sin(f)*p)}n.stroke(),_t(n,186,c,1.2,-.052,.104)}n.restore()}function ql(n,e,t,i){let{side:s,light:r,floating:o}=e,a=r?"#005275":"#69dfff",l=r?"#005275":"#d8f7ff",c=i.energy(t.ripple);n.save(),o&&(n.globalAlpha=r?.048:.08),n.scale(s/500,s/500),n.rotate(-i.spin*.065);for(let p=0;p<6;p++)n.rotate(Mi/6),_t(n,197,a+"94",1.5,.04,.81),_t(n,197,l+"dd",2.2,.9,.038),_t(n,78,a+"74",1.1,.14,.62);n.rotate(i.spin*.28);for(let p=0;p<6;p++)n.rotate(Mi/6),_t(n,63,l+"d0",2.7,.08,.64),_t(n,68,a+"bf",1,.08,.8),_t(n,63,p%3||o?a:"#ffad5e",2.7,.78,.12);let u=36+1.8*c;_t(n,u,l+"b8",1.5),n.strokeStyle=l+"88",n.lineWidth=.85;let f=i.quality>.65?8:4;for(let p=0;p<f;p++)n.beginPath(),n.ellipse(0,0,u,u*(.42+.06*Math.sin(i.pulse+2*p)),p*Math.PI/f,0,Mi),n.stroke();n.restore()}function Xs(n,e){return!n.floating&&e.simulatedMeters&&e.reactor&&n.cy<n.h*.45&&n.w-n.cx>n.side*.56+254&&n.cy>108}function jl(n,e,t){let{time:i,boost:s,quality:r}=t,o=.917+.022*Math.sin(i*.48)+.012*s,a=Math.round(2*e.cx-e.w+105);n.save(),n.translate(a,Math.round(e.cy));let l=n.createLinearGradient(-80,-82,80,86);l.addColorStop(0,"#081e30ec"),l.addColorStop(1,"#031124da"),n.beginPath(),n.moveTo(-73,-70),n.lineTo(-61,-82),n.lineTo(73,-82),n.lineTo(73,70),n.lineTo(61,82),n.lineTo(-73,82),n.closePath(),n.fillStyle=l,n.fill(),n.strokeStyle="#3980aa75",n.lineWidth=.75,n.stroke(),n.fillStyle="#82cfe8",n.font="10px ui-monospace, monospace",n.fillText("ARC / SIMULATED",-59,-62),n.fillStyle="#62cded",n.fillRect(46,-68,11,1.4),n.fillStyle="#2b5877",n.fillRect(-59,-53,118,.65),n.translate(0,9);let c=Math.PI*.86,u=Math.PI*1.28;_t(n,46,"#19415d",2.4,c,u),_t(n,46,"#67d5f4",2.4,c,u*o),_t(n,41,"#255b75",.65,c,u);let f=r>.65?40:20;for(let m=0;m<=f;m++){let g=c+u*m/f;n.fillStyle=m/f>.85?"#f29c56":"#64adc8",n.fillRect(Math.cos(g)*52,Math.sin(g)*52,m%5===0?1.8:1,1.2)}let p=c+u*o;n.fillStyle="#ffe3c0",n.beginPath(),n.arc(46*Math.cos(p),46*Math.sin(p),2.6,0,Mi),n.fill(),n.textAlign="center",n.font="18px ui-monospace, monospace",n.fillStyle="#d9f4ff",n.fillText((100*o).toFixed(1)+"%",0,2),n.font="9px ui-monospace, monospace",n.fillStyle="#80c4dc",n.fillText("COIL  "+String(1+Math.floor(i*2)%12).padStart(2,"0"),0,17),n.beginPath(),n.moveTo(-57,45);for(let m=0;m<=56;m++){let g=Math.sin(m*.52-i*2.2)*Math.sin(m*.085+i*.67);n.lineTo(2*m-56,45-g*(8+s))}n.strokeStyle="#4cbce6",n.lineWidth=1.05,n.stroke(),n.font="9px ui-monospace, monospace",n.fillStyle="#83bed4",n.fillText("OUTPUT   "+(3.2+.1*Math.cos(i)).toFixed(2)+" MW",0,65),n.restore()}var sa=2*Math.PI,oa=n=>n?"#006284":"#62d5ff",ra=n=>n?"#ae5200":"#ff9522";function ut(n,e,t,i=1){n.strokeStyle=t,n.lineWidth=i,n.beginPath();for(let[s,r]of e)n.lineTo(s,r);n.stroke()}function Yl(n,e){let{w:t,h:i,light:s}=e,r=[],o=oa(s),a=t/2-9,l=i/2-9;if(a<58||l<65)return r;let c=Math.min(29,t*.036);for(let u of[-1,1])for(let f of[-1,1]){n.save(),n.scale(u,f),n.translate(-a,-l);let p=Math.min(a*.67,340),m=Math.min(.28*p,76);ut(n,[[0,42],[0,11],[11,0],[m,0],[m+6,6],[p,6]],o+"4d",.9),ut(n,[[13,5],[m-5,5]],o+"95",1.6),ut(n,[[p-26,6],[p-12,6]],ra(s)+"94",1.6);for(let g=0;g<10;g++)n.fillStyle=o+"52",n.fillRect(4,24+g*5,g%3?3:6,.8);for(let g=0;g<3;g++){let v=l*(.26+.072*g),d=1+g*4,h=[[d,v],[d,l*.57+g*5],[c+d,l*.57+g*5+c],[c+d,l*.79+g*10]];ut(n,h,o+(g?"2c":"52"),.8),g===1&&(r.push(h.map(([S,w])=>[(S-a)*u,(w-l)*f])),n.strokeStyle=o+"62",n.beginPath(),n.arc(c+d,l*.79+g*10,2,0,sa),n.stroke())}n.restore()}for(let u of[-1,1])n.save(),n.scale(u,1),n.translate(-a,0),ut(n,[[1,-46],[1,-19],[6,-14],[6,14],[1,19],[1,46]],o+"66"),ut(n,[[10,-5],[15,0],[10,5]],ra(s)+"bc",1.5),n.restore();return r}function Zl(n,e,t,i){let{side:s}=e;if(!t.depth||s<180)return;n.save(),n.globalAlpha=Math.min(1,t.depth*(.68+i.boost*.13))*i.quality,n.scale(s/500,s/500);let r=i.spin,o=t.depth*3.5;n.translate(o*Math.sin(r*.32),o*Math.cos(r*.29)),n.rotate(-r*.025);for(let a=0;a<6;a++){n.rotate(sa/6),n.beginPath(),n.arc(266,0,1,0,sa),n.fillStyle="#93fcffbf",n.fill(),n.strokeStyle="#36cce97a",n.lineWidth=.65,n.beginPath(),n.arc(0,0,266,0,.32),n.stroke(),ut(n,[[266,0],[271,4],[271,11]],"#36cce97a",.75);for(let l=0;l<5;l++){let c=l*.026+.4,u=l===0?272:268,f=Math.cos(c),p=Math.sin(c);ut(n,[[f*263,p*263],[f*u,p*u]],l===0?"#ff9f45b4":"#7bdcee70")}}n.restore()}var qs=Array.from({length:256},(n,e)=>{let t=Math.sin(62.351*e+.42)*3729.65;return t-Math.floor(t)});function Fh(n,e,t,i,s,r){let{w:o,light:a,floating:l}=e,{quality:c}=i,u=oa(a),f=s.interference*c*(l?.36:1),p=l?r?.18:.06:r?.75:.22,m=a?u:"#c4edff",g=Math.floor(i.time*s.scanSpeed*12);if(n.save(),s.scanEcho>0){let v=c<.55?1:c<.76?2:3,d=(r?6:3.5)*(.75+.35*s.scanEcho);for(let h=1;h<=v;h++)n.globalAlpha=Math.min(.45,p*s.scanEcho*.64*Math.exp(-.6*h)),n.fillStyle=u,n.fillRect(0,t-h*d,o,.74)}if(n.globalAlpha=p,n.fillStyle=m,!f||c<.46)n.fillRect(0,t,o,r?1.25:.82);else{let v=Math.min(Math.ceil(o/15),Math.ceil(98*c));n.beginPath(),n.moveTo(0,t);for(let d=1;d<=v;d++){let h=o*d/v,S=.45*d-.62*i.time*s.scanSpeed,w=qs[d+g&255]-.5,_=f*(Math.sin(S)*.65+w*1.5);n.lineTo(h,t+_)}n.strokeStyle=m,n.lineWidth=r?1.25:.82,n.stroke(),n.fillStyle=u;for(let d=0;d<v*.82;d++){let h=g*7+3*d&255,S=qs[h],w=qs[h+1&255],_=qs[h+2&255];n.globalAlpha=Math.min(.4,p*f*(1-w)*.57),n.fillRect(o*S,t-3-w*(r?30:16),(1+_**6*30)*f,.85)}}n.restore()}function Jl(n,e,t,i,s){let{w:r,h:o,cx:a,cy:l,side:c,light:u,floating:f}=e,p=s>=0&&s<=1;if(!t.scanlines&&!p)return;let m=p?s:i.time*t.scanSpeed/8%1,g=o*(p?.19:.07),v=m*(o+g),d=oa(u),h=n.createLinearGradient(0,v-g,0,v);h.addColorStop(0,d+"00"),h.addColorStop(.78,d+(f?p?"05":"01":p?"16":"04")),h.addColorStop(1,d+(f?p?"0c":"03":p?"33":"0d")),n.fillStyle=h,n.fillRect(0,v-g,r,g),Fh(n,e,v,i,t,p);let S=c*.525,w=v-l,_=!f&&t.reactor&&Math.abs(w)<S;if(!t.focusGlow||!_&&!f&&!p)return;let T=_?Math.sqrt(S*S-w*w):r/2-19,C=(!f&&t.reactor?Math.min(1,Math.abs(Math.abs(w)-S)/24):1)*Math.min(1,t.focusGlow*(p?.99:.67));for(let D of[-1,1]){if(n.save(),n.translate((_?a:r/2)+D*T,v),n.scale(D,1),t.glow&&t.intensity&&i.quality>.44){n.save(),n.scale(f?1.45:3.4,.55);let M=n.createRadialGradient(0,0,0,0,0,21);M.addColorStop(0,d+"df"),M.addColorStop(.25,d+"65"),M.addColorStop(1,d+"00"),n.globalAlpha=Math.min(1,C*t.intensity*t.focusGlow),n.fillStyle=M,n.fillRect(-21,-21,42,42),n.restore()}if(t.scanEcho&&!f&&i.quality>.54){n.save(),n.globalAlpha=C*t.scanEcho*.23,n.strokeStyle=d,n.lineWidth=.7,n.beginPath(),n.arc(0,0,15,-Math.PI*.39,Math.PI*.39),n.stroke(),n.fillStyle=d;for(let M=0;M<5;M++)n.fillRect(17+4*M,-.65,M===0?3:1.5,1.3);n.restore()}n.globalAlpha=C,n.fillStyle=u?d:"#f1ffff",n.fillRect(-2.6,-1.1,5.2,2.2),ut(n,[[3,-6],[8,-6],[11,-3],[11,3],[8,6],[3,6]],d,1.15),ut(n,[[-4,-4],[-8,0],[-4,4]],ra(u),1.35),n.restore()}}var pn=2*Math.PI,aa="#00e8ff",Oh="#ff9522";function Zt(n,e,t,i){n.save(),n.globalAlpha=i;let s=n.createRadialGradient(0,0,0,0,0,e);s.addColorStop(0,t),s.addColorStop(1,t+"00"),n.fillStyle=s,n.fillRect(-e,-e,e*2,e*2),n.restore()}function Pn(n){let e=Math.sin(n*733.37+33.76)*13524.91;return e-Math.floor(e)}function Bh(n,e){let{w:t,h:i,side:s}=e,r=Math.max(e.cx,t-e.cx),o=Math.max(e.cy,i-e.cy),a=Math.max(34,s/15),l=[];n.save(),n.fillStyle="#54ceff2a";for(let c=0;c<=r;c+=a)for(let u of[-1,1])if(!(c===0&&u===-1)){ut(n,[[c*u,-o],[c*u,o]],"#469cce11",.7);for(let f=-Math.floor(o/a);f<=o/a;f++)n.fillRect(c*u-.65,f*a-.65,1.3,1.3)}for(let c=-Math.floor(o/a);c<=o/a;c++)ut(n,[[-r,c*a],[r,c*a]],"#469cce11",.7);for(let c of[-1,1])for(let u of[-1,1])for(let f=0;f<9;f++){let p=.085+f*.098,m=s*(.515+Pn(f)*.055),g=Math.cos(p)*m,v=Math.sin(p)*m,d=Math.min(t*.13,(r-g)*.39),h=g+d*(.85+Pn(f+13)*.45),S=d*.63,w=[[c*g,u*v],[c*h,u*v],[c*(h+S),u*(v+S)],[c*r,u*(v+S)]];if(ut(n,w,f%3?"#36bde321":"#36bde336",.85),n.fillStyle="#4bd8ff77",n.fillRect(c*g-1,u*v-1,2,2),f%2===0&&l.push(w),d>46&&f%3===1){n.strokeStyle="#56dbff6b",n.beginPath(),n.arc(c*h,u*v,3.25,0,pn),n.stroke(),n.fillStyle=f===4?"#ffa543aa":"#4cdaf390",n.fillRect(c*h-1,u*v-1,2,2);let _=h+S+16;for(let T=0;T<6;T++){let A=_+T*5;ut(n,[[c*A,u*(v+S+3)],[c*(A+3),u*(v+S+7)]],"#22cbff63",.95)}}}return n.restore(),l}function kh(n,e,t){n.save();let i=n.createRadialGradient(0,0,0,0,0,e/2);i.addColorStop(0,"#26cbff00"),i.addColorStop(.31,"#26cbff00"),i.addColorStop(.49,"#26cbff24"),i.addColorStop(.6,"#1ca2ee0b"),i.addColorStop(.68,"#26cbff00"),i.addColorStop(.74,"#23d6ff11"),i.addColorStop(.86,"#26cbff00"),n.globalAlpha=Math.min(1,t),n.fillStyle=i,n.fillRect(-e/2,-e/2,e,e),n.scale(1,.095),Zt(n,e*.65,"#0086ff",t*.25),n.scale(1,.18),Zt(n,e*.59,"#44ffff",t*.29),n.restore()}function zh(n,e){n.save(),n.scale(e/500,e/500);let t=(i,s,r=1,o=0,a=pn)=>{n.beginPath(),n.strokeStyle=s,n.lineWidth=r,n.arc(0,0,i,o,o+a),n.stroke()};t(221,"#00daff50",.72),t(244,"#46c8ff35",.7),t(257,"#46c8ff23",.6);for(let i=0;i<360;i++){n.rotate(pn/360);let s=i%15===0?211:i%5===0?215:218;ut(n,[[0,220],[0,s]],i%15===0?"#69efff9e":"#55c8f050",.85)}for(let i=0;i<8;i++)n.rotate(pn/8),t(229,"#00e8ff7e",1,.07,.26),t(229,"#00e8ff2e",1,.36,.34),t(236,i%4?"#36cfff80":"#ff9522c0",2.5,.09,.076),ut(n,[[-4.5,240],[0,233],[4.5,240]],i%2?"#53e0ff9b":"#ff9522bd"),ut(n,[[0,248],[0,264]],"#53e0ff62",.8);if(e>395){n.font="8px ui-monospace, monospace",n.textAlign="center",n.fillStyle="#7cd9fa85";for(let i=0;i<8;i++)n.rotate(pn/16),n.fillText(String(i*45+22.5).padStart(5,"0")+"°",0,-230),n.rotate(pn/16)}n.restore()}function $l(n,e,t,i){let{w:s,h:r,side:o}=e,a=t.effects&&t.reactor,l=t.effects&&t.glow?t.intensity:0;if(n.save(),e.floating){n.clearRect(0,0,s,r),n.translate(e.cx,e.cy);let u=t.grid?Yl(n,e):[];return a&&i&&ia(n,e),n.restore(),u}n.fillStyle="#030711",n.fillRect(0,0,s,r),n.translate(e.cx,e.cy),Zt(n,o*1.06,"#003761",.37),l>0&&(t.depth&&a&&(n.save(),n.scale(1.13,.72),n.translate(-o*.26,-o*.32),Zt(n,o*.54,"#0188ca",l*t.depth*.14),n.translate(o*.56,o*.64),Zt(n,o*.33,"#ec8228",l*t.depth*.065),n.restore()),Zt(n,o*.77,"#006498",l*.2),a&&(Zt(n,o*.42,"#00b4ea",l*.18),Zt(n,o*.15,aa,l*.56),Zt(n,o*.08,"#b6ffff",Math.min(1,l*.88)),kh(n,o,l)));let c=t.grid?Bh(n,e):[];if(a&&zh(n,o),a&&i&&ia(n,e),t.effects&&t.scanlines){n.fillStyle="#4aaee409";for(let u=-e.cy;u<r-e.cy;u+=4)n.fillRect(-e.cx,u,s,1)}return n.restore(),c}var Vh=Array.from({length:204},(n,e)=>({x:Pn(e),y:Pn(e+180),speed:Pn(e+390),size:Pn(e+530),z:Pn(e+810)-.5}));function Kl(n,e,t,i,s,r,o){let{boost:a,quality:l}=s,{w:c,h:u,floating:f,light:p}=e;if(n.clearRect(0,0,c,u),n.save(),n.translate(e.cx,e.cy),t.reactor&&o&&ql(n,e,t,s),!f&&t.reactor&&l>.46&&Zl(n,e,t,s),!f&&t.glow&&t.reactor&&t.intensity){let m=(.55+.42*Math.sin(s.pulse*1.35)+a*.12)*t.intensity;if(n.globalCompositeOperation="lighter",Zt(n,e.side*(.145+.005*s.disturbance(t.ripple)),"#71ceff",m*.22),l>.58){let g=s.energy(t.ripple);Zt(n,e.side*(.077+.005*g),"#dbf7ff",m*.19)}if(t.ripple&&t.pulse){let g=s.pulse*.35%1;n.beginPath(),n.strokeStyle="#91fbff",n.globalAlpha=.15*t.ripple*Math.sin(Math.PI*g)*t.intensity,n.arc(0,0,(.065+g*.2)*e.side,0,pn),n.stroke(),n.globalAlpha=1}n.globalCompositeOperation="source-over"}if(t.particles){let m=s.density(t.density),g=s.drift;n.fillStyle=p?"#005975":"#92eaff";for(let v=0;v<m;v++){let d=Vh[v],h=1+t.depth*d.z*.65,S=(4+11*d.speed)*h,w=Math.sin(g*.2+v)*12*h,_=f?(v%2?1:-1)*(c/2-6-d.x*Math.min(68,c*.085)-w*.18):d.x*c-e.cx+w,T=(1-(d.y+g*S/u)%1)*u-e.cy,A=(.48+d.size*.88)*h,C=(.38+Math.sin(g*d.speed*2+v)*.23)*(f?.52:1);if(n.globalAlpha=C,n.beginPath(),n.arc(_,T,A,0,pn),n.fill(),t.glow&&l>.5&&(n.globalAlpha*=.14*t.intensity,n.beginPath(),n.arc(_,T,A*(2.65+Math.abs(1-h)*2.2),0,pn),n.fill(),l>.75&&t.drift&&d.speed>.65&&h>1)){let D=S*(.27+a*.18);ut(n,[[_,T],[_-.7*Math.cos(g*.2+v),T+D]],p?"#005975":aa,1.2)}}n.globalAlpha=1}for(let[m,g]of i.entries()){let v=(s.flow*.27+Pn(m)*5)%5;if(v>=3)continue;let d=Math.floor(v),h=g[d],S=g[d+1],w=v%1,_=D=>[h[0]+(S[0]-h[0])*D,h[1]+(S[1]-h[1])*D],T=_(w),A=m%7?p?"#00688c":aa:p?"#b5570c":Oh,C=Math.sin(v*Math.PI/3)*(f?.5:.78);t.glow&&l>.68&&(n.globalAlpha=C*.12*t.intensity,ut(n,[_(Math.max(0,w-.2)),T],A,3.2)),n.globalAlpha=C,ut(n,[_(Math.max(0,w-.12)),T],A,1.1),n.fillStyle=p?A:"#d8ffff",n.fillRect(T[0]-1,T[1]-1,2,2),l>.52&&w>.26&&(n.globalAlpha*=.55,ut(n,[_(w-.26),_(w-.21)],A,.8))}n.restore(),Xs(e,t)&&jl(n,e,s),Jl(n,e,t,s,r)}var xc=0,Ba=1,bc=2;var ka=1,Sc=2,ln=3,Sn=0,At=1,cn=2,En=0,si=1,As=2,za=3,Va=4,Mc=5,zn=100,wc=101,Ec=102,Tc=103,Ac=104,Cc=200,Rc=201,Ic=202,Pc=203,pr=204,mr=205,Lc=206,Dc=207,Nc=208,Uc=209,Fc=210,Oc=211,Bc=212,kc=213,zc=214,Vr=0,Hr=1,Gr=2,ri=3,Wr=4,Xr=5,qr=6,jr=7,Ha=0,Vc=1,Hc=2,Tn=0,Gc=1,Wc=2,Xc=3,qc=4,jc=5,Yc=6,Zc=7;var Ga=300,ci=301,ui=302,Yr=303,Zr=304,Cs=306,gr=1e3,kn=1001,vr=1002,Xt=1003,Jc=1004;var Rs=1005;var en=1006,Jr=1007;var Xn=1008;var un=1009,Wa=1010,Xa=1011,Gi=1012,$r=1013,qn=1014,hn=1015,Wi=1016,Kr=1017,Qr=1018,Xi=1020,qa=35902,ja=35899,Ya=1021,Za=1022,jt=1023,Oi=1026,qi=1027,Ja=1028,eo=1029,$a=1030,to=1031;var no=1033,Is=33776,Ps=33777,Ls=33778,Ds=33779,io=35840,so=35841,ro=35842,oo=35843,ao=36196,lo=37492,co=37496,uo=37808,ho=37809,fo=37810,po=37811,mo=37812,go=37813,vo=37814,yo=37815,_o=37816,xo=37817,bo=37818,So=37819,Mo=37820,wo=37821,Eo=36492,To=36494,Ao=36495,Co=36283,Ro=36284,Io=36285,Po=36286;var ls=2300,yr=2301,fr=2302,La=2400,Da=2401,Na=2402;var $c=3200,Kc=3201;var Qc=0,eu=1,An="",Ft="srgb",oi="srgb-linear",cs="linear",Je="srgb";var ii=7680;var Ua=519,tu=512,nu=513,iu=514,Ka=515,su=516,ru=517,ou=518,au=519,Fa=35044;var Qa="300 es",Qt=2e3,us=2001;var Mn=class{addEventListener(e,t){this._listeners===void 0&&(this._listeners={});let i=this._listeners;i[e]===void 0&&(i[e]=[]),i[e].indexOf(t)===-1&&i[e].push(t)}hasEventListener(e,t){let i=this._listeners;return i===void 0?!1:i[e]!==void 0&&i[e].indexOf(t)!==-1}removeEventListener(e,t){let i=this._listeners;if(i===void 0)return;let s=i[e];if(s!==void 0){let r=s.indexOf(t);r!==-1&&s.splice(r,1)}}dispatchEvent(e){let t=this._listeners;if(t===void 0)return;let i=t[e.type];if(i!==void 0){e.target=this;let s=i.slice(0);for(let r=0,o=s.length;r<o;r++)s[r].call(this,e);e.target=null}}},xt=["00","01","02","03","04","05","06","07","08","09","0a","0b","0c","0d","0e","0f","10","11","12","13","14","15","16","17","18","19","1a","1b","1c","1d","1e","1f","20","21","22","23","24","25","26","27","28","29","2a","2b","2c","2d","2e","2f","30","31","32","33","34","35","36","37","38","39","3a","3b","3c","3d","3e","3f","40","41","42","43","44","45","46","47","48","49","4a","4b","4c","4d","4e","4f","50","51","52","53","54","55","56","57","58","59","5a","5b","5c","5d","5e","5f","60","61","62","63","64","65","66","67","68","69","6a","6b","6c","6d","6e","6f","70","71","72","73","74","75","76","77","78","79","7a","7b","7c","7d","7e","7f","80","81","82","83","84","85","86","87","88","89","8a","8b","8c","8d","8e","8f","90","91","92","93","94","95","96","97","98","99","9a","9b","9c","9d","9e","9f","a0","a1","a2","a3","a4","a5","a6","a7","a8","a9","aa","ab","ac","ad","ae","af","b0","b1","b2","b3","b4","b5","b6","b7","b8","b9","ba","bb","bc","bd","be","bf","c0","c1","c2","c3","c4","c5","c6","c7","c8","c9","ca","cb","cc","cd","ce","cf","d0","d1","d2","d3","d4","d5","d6","d7","d8","d9","da","db","dc","dd","de","df","e0","e1","e2","e3","e4","e5","e6","e7","e8","e9","ea","eb","ec","ed","ee","ef","f0","f1","f2","f3","f4","f5","f6","f7","f8","f9","fa","fb","fc","fd","fe","ff"];var la=Math.PI/180,_r=180/Math.PI;function Ns(){let n=Math.random()*4294967295|0,e=Math.random()*4294967295|0,t=Math.random()*4294967295|0,i=Math.random()*4294967295|0;return(xt[n&255]+xt[n>>8&255]+xt[n>>16&255]+xt[n>>24&255]+"-"+xt[e&255]+xt[e>>8&255]+"-"+xt[e>>16&15|64]+xt[e>>24&255]+"-"+xt[t&63|128]+xt[t>>8&255]+"-"+xt[t>>16&255]+xt[t>>24&255]+xt[i&255]+xt[i>>8&255]+xt[i>>16&255]+xt[i>>24&255]).toLowerCase()}function We(n,e,t){return Math.max(e,Math.min(t,n))}function Hh(n,e){return(n%e+e)%e}function ca(n,e,t){return(1-t)*n+t*e}function ns(n,e){switch(e.constructor){case Float32Array:return n;case Uint32Array:return n/4294967295;case Uint16Array:return n/65535;case Uint8Array:return n/255;case Int32Array:return Math.max(n/2147483647,-1);case Int16Array:return Math.max(n/32767,-1);case Int8Array:return Math.max(n/127,-1);default:throw new Error("Invalid component type.")}}function Rt(n,e){switch(e.constructor){case Float32Array:return n;case Uint32Array:return Math.round(n*4294967295);case Uint16Array:return Math.round(n*65535);case Uint8Array:return Math.round(n*255);case Int32Array:return Math.round(n*2147483647);case Int16Array:return Math.round(n*32767);case Int8Array:return Math.round(n*127);default:throw new Error("Invalid component type.")}}var $e=class n{constructor(e=0,t=0){n.prototype.isVector2=!0,this.x=e,this.y=t}get width(){return this.x}set width(e){this.x=e}get height(){return this.y}set height(e){this.y=e}set(e,t){return this.x=e,this.y=t,this}setScalar(e){return this.x=e,this.y=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setComponent(e,t){switch(e){case 0:this.x=t;break;case 1:this.y=t;break;default:throw new Error("index is out of range: "+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;default:throw new Error("index is out of range: "+e)}}clone(){return new this.constructor(this.x,this.y)}copy(e){return this.x=e.x,this.y=e.y,this}add(e){return this.x+=e.x,this.y+=e.y,this}addScalar(e){return this.x+=e,this.y+=e,this}addVectors(e,t){return this.x=e.x+t.x,this.y=e.y+t.y,this}addScaledVector(e,t){return this.x+=e.x*t,this.y+=e.y*t,this}sub(e){return this.x-=e.x,this.y-=e.y,this}subScalar(e){return this.x-=e,this.y-=e,this}subVectors(e,t){return this.x=e.x-t.x,this.y=e.y-t.y,this}multiply(e){return this.x*=e.x,this.y*=e.y,this}multiplyScalar(e){return this.x*=e,this.y*=e,this}divide(e){return this.x/=e.x,this.y/=e.y,this}divideScalar(e){return this.multiplyScalar(1/e)}applyMatrix3(e){let t=this.x,i=this.y,s=e.elements;return this.x=s[0]*t+s[3]*i+s[6],this.y=s[1]*t+s[4]*i+s[7],this}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this}clamp(e,t){return this.x=We(this.x,e.x,t.x),this.y=We(this.y,e.y,t.y),this}clampScalar(e,t){return this.x=We(this.x,e,t),this.y=We(this.y,e,t),this}clampLength(e,t){let i=this.length();return this.divideScalar(i||1).multiplyScalar(We(i,e,t))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this}negate(){return this.x=-this.x,this.y=-this.y,this}dot(e){return this.x*e.x+this.y*e.y}cross(e){return this.x*e.y-this.y*e.x}lengthSq(){return this.x*this.x+this.y*this.y}length(){return Math.sqrt(this.x*this.x+this.y*this.y)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)}normalize(){return this.divideScalar(this.length()||1)}angle(){return Math.atan2(-this.y,-this.x)+Math.PI}angleTo(e){let t=Math.sqrt(this.lengthSq()*e.lengthSq());if(t===0)return Math.PI/2;let i=this.dot(e)/t;return Math.acos(We(i,-1,1))}distanceTo(e){return Math.sqrt(this.distanceToSquared(e))}distanceToSquared(e){let t=this.x-e.x,i=this.y-e.y;return t*t+i*i}manhattanDistanceTo(e){return Math.abs(this.x-e.x)+Math.abs(this.y-e.y)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,t){return this.x+=(e.x-this.x)*t,this.y+=(e.y-this.y)*t,this}lerpVectors(e,t,i){return this.x=e.x+(t.x-e.x)*i,this.y=e.y+(t.y-e.y)*i,this}equals(e){return e.x===this.x&&e.y===this.y}fromArray(e,t=0){return this.x=e[t],this.y=e[t+1],this}toArray(e=[],t=0){return e[t]=this.x,e[t+1]=this.y,e}fromBufferAttribute(e,t){return this.x=e.getX(t),this.y=e.getY(t),this}rotateAround(e,t){let i=Math.cos(t),s=Math.sin(t),r=this.x-e.x,o=this.y-e.y;return this.x=r*i-o*s+e.x,this.y=r*s+o*i+e.y,this}random(){return this.x=Math.random(),this.y=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y}},wn=class{constructor(e=0,t=0,i=0,s=1){this.isQuaternion=!0,this._x=e,this._y=t,this._z=i,this._w=s}static slerpFlat(e,t,i,s,r,o,a){let l=i[s+0],c=i[s+1],u=i[s+2],f=i[s+3],p=r[o+0],m=r[o+1],g=r[o+2],v=r[o+3];if(a===0){e[t+0]=l,e[t+1]=c,e[t+2]=u,e[t+3]=f;return}if(a===1){e[t+0]=p,e[t+1]=m,e[t+2]=g,e[t+3]=v;return}if(f!==v||l!==p||c!==m||u!==g){let d=1-a,h=l*p+c*m+u*g+f*v,S=h>=0?1:-1,w=1-h*h;if(w>Number.EPSILON){let T=Math.sqrt(w),A=Math.atan2(T,h*S);d=Math.sin(d*A)/T,a=Math.sin(a*A)/T}let _=a*S;if(l=l*d+p*_,c=c*d+m*_,u=u*d+g*_,f=f*d+v*_,d===1-a){let T=1/Math.sqrt(l*l+c*c+u*u+f*f);l*=T,c*=T,u*=T,f*=T}}e[t]=l,e[t+1]=c,e[t+2]=u,e[t+3]=f}static multiplyQuaternionsFlat(e,t,i,s,r,o){let a=i[s],l=i[s+1],c=i[s+2],u=i[s+3],f=r[o],p=r[o+1],m=r[o+2],g=r[o+3];return e[t]=a*g+u*f+l*m-c*p,e[t+1]=l*g+u*p+c*f-a*m,e[t+2]=c*g+u*m+a*p-l*f,e[t+3]=u*g-a*f-l*p-c*m,e}get x(){return this._x}set x(e){this._x=e,this._onChangeCallback()}get y(){return this._y}set y(e){this._y=e,this._onChangeCallback()}get z(){return this._z}set z(e){this._z=e,this._onChangeCallback()}get w(){return this._w}set w(e){this._w=e,this._onChangeCallback()}set(e,t,i,s){return this._x=e,this._y=t,this._z=i,this._w=s,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._w)}copy(e){return this._x=e.x,this._y=e.y,this._z=e.z,this._w=e.w,this._onChangeCallback(),this}setFromEuler(e,t=!0){let i=e._x,s=e._y,r=e._z,o=e._order,a=Math.cos,l=Math.sin,c=a(i/2),u=a(s/2),f=a(r/2),p=l(i/2),m=l(s/2),g=l(r/2);switch(o){case"XYZ":this._x=p*u*f+c*m*g,this._y=c*m*f-p*u*g,this._z=c*u*g+p*m*f,this._w=c*u*f-p*m*g;break;case"YXZ":this._x=p*u*f+c*m*g,this._y=c*m*f-p*u*g,this._z=c*u*g-p*m*f,this._w=c*u*f+p*m*g;break;case"ZXY":this._x=p*u*f-c*m*g,this._y=c*m*f+p*u*g,this._z=c*u*g+p*m*f,this._w=c*u*f-p*m*g;break;case"ZYX":this._x=p*u*f-c*m*g,this._y=c*m*f+p*u*g,this._z=c*u*g-p*m*f,this._w=c*u*f+p*m*g;break;case"YZX":this._x=p*u*f+c*m*g,this._y=c*m*f+p*u*g,this._z=c*u*g-p*m*f,this._w=c*u*f-p*m*g;break;case"XZY":this._x=p*u*f-c*m*g,this._y=c*m*f-p*u*g,this._z=c*u*g+p*m*f,this._w=c*u*f+p*m*g;break;default:console.warn("THREE.Quaternion: .setFromEuler() encountered an unknown order: "+o)}return t===!0&&this._onChangeCallback(),this}setFromAxisAngle(e,t){let i=t/2,s=Math.sin(i);return this._x=e.x*s,this._y=e.y*s,this._z=e.z*s,this._w=Math.cos(i),this._onChangeCallback(),this}setFromRotationMatrix(e){let t=e.elements,i=t[0],s=t[4],r=t[8],o=t[1],a=t[5],l=t[9],c=t[2],u=t[6],f=t[10],p=i+a+f;if(p>0){let m=.5/Math.sqrt(p+1);this._w=.25/m,this._x=(u-l)*m,this._y=(r-c)*m,this._z=(o-s)*m}else if(i>a&&i>f){let m=2*Math.sqrt(1+i-a-f);this._w=(u-l)/m,this._x=.25*m,this._y=(s+o)/m,this._z=(r+c)/m}else if(a>f){let m=2*Math.sqrt(1+a-i-f);this._w=(r-c)/m,this._x=(s+o)/m,this._y=.25*m,this._z=(l+u)/m}else{let m=2*Math.sqrt(1+f-i-a);this._w=(o-s)/m,this._x=(r+c)/m,this._y=(l+u)/m,this._z=.25*m}return this._onChangeCallback(),this}setFromUnitVectors(e,t){let i=e.dot(t)+1;return i<1e-8?(i=0,Math.abs(e.x)>Math.abs(e.z)?(this._x=-e.y,this._y=e.x,this._z=0,this._w=i):(this._x=0,this._y=-e.z,this._z=e.y,this._w=i)):(this._x=e.y*t.z-e.z*t.y,this._y=e.z*t.x-e.x*t.z,this._z=e.x*t.y-e.y*t.x,this._w=i),this.normalize()}angleTo(e){return 2*Math.acos(Math.abs(We(this.dot(e),-1,1)))}rotateTowards(e,t){let i=this.angleTo(e);if(i===0)return this;let s=Math.min(1,t/i);return this.slerp(e,s),this}identity(){return this.set(0,0,0,1)}invert(){return this.conjugate()}conjugate(){return this._x*=-1,this._y*=-1,this._z*=-1,this._onChangeCallback(),this}dot(e){return this._x*e._x+this._y*e._y+this._z*e._z+this._w*e._w}lengthSq(){return this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w}length(){return Math.sqrt(this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w)}normalize(){let e=this.length();return e===0?(this._x=0,this._y=0,this._z=0,this._w=1):(e=1/e,this._x=this._x*e,this._y=this._y*e,this._z=this._z*e,this._w=this._w*e),this._onChangeCallback(),this}multiply(e){return this.multiplyQuaternions(this,e)}premultiply(e){return this.multiplyQuaternions(e,this)}multiplyQuaternions(e,t){let i=e._x,s=e._y,r=e._z,o=e._w,a=t._x,l=t._y,c=t._z,u=t._w;return this._x=i*u+o*a+s*c-r*l,this._y=s*u+o*l+r*a-i*c,this._z=r*u+o*c+i*l-s*a,this._w=o*u-i*a-s*l-r*c,this._onChangeCallback(),this}slerp(e,t){if(t===0)return this;if(t===1)return this.copy(e);let i=this._x,s=this._y,r=this._z,o=this._w,a=o*e._w+i*e._x+s*e._y+r*e._z;if(a<0?(this._w=-e._w,this._x=-e._x,this._y=-e._y,this._z=-e._z,a=-a):this.copy(e),a>=1)return this._w=o,this._x=i,this._y=s,this._z=r,this;let l=1-a*a;if(l<=Number.EPSILON){let m=1-t;return this._w=m*o+t*this._w,this._x=m*i+t*this._x,this._y=m*s+t*this._y,this._z=m*r+t*this._z,this.normalize(),this}let c=Math.sqrt(l),u=Math.atan2(c,a),f=Math.sin((1-t)*u)/c,p=Math.sin(t*u)/c;return this._w=o*f+this._w*p,this._x=i*f+this._x*p,this._y=s*f+this._y*p,this._z=r*f+this._z*p,this._onChangeCallback(),this}slerpQuaternions(e,t,i){return this.copy(e).slerp(t,i)}random(){let e=2*Math.PI*Math.random(),t=2*Math.PI*Math.random(),i=Math.random(),s=Math.sqrt(1-i),r=Math.sqrt(i);return this.set(s*Math.sin(e),s*Math.cos(e),r*Math.sin(t),r*Math.cos(t))}equals(e){return e._x===this._x&&e._y===this._y&&e._z===this._z&&e._w===this._w}fromArray(e,t=0){return this._x=e[t],this._y=e[t+1],this._z=e[t+2],this._w=e[t+3],this._onChangeCallback(),this}toArray(e=[],t=0){return e[t]=this._x,e[t+1]=this._y,e[t+2]=this._z,e[t+3]=this._w,e}fromBufferAttribute(e,t){return this._x=e.getX(t),this._y=e.getY(t),this._z=e.getZ(t),this._w=e.getW(t),this._onChangeCallback(),this}toJSON(){return this.toArray()}_onChange(e){return this._onChangeCallback=e,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._w}},k=class n{constructor(e=0,t=0,i=0){n.prototype.isVector3=!0,this.x=e,this.y=t,this.z=i}set(e,t,i){return i===void 0&&(i=this.z),this.x=e,this.y=t,this.z=i,this}setScalar(e){return this.x=e,this.y=e,this.z=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setZ(e){return this.z=e,this}setComponent(e,t){switch(e){case 0:this.x=t;break;case 1:this.y=t;break;case 2:this.z=t;break;default:throw new Error("index is out of range: "+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;case 2:return this.z;default:throw new Error("index is out of range: "+e)}}clone(){return new this.constructor(this.x,this.y,this.z)}copy(e){return this.x=e.x,this.y=e.y,this.z=e.z,this}add(e){return this.x+=e.x,this.y+=e.y,this.z+=e.z,this}addScalar(e){return this.x+=e,this.y+=e,this.z+=e,this}addVectors(e,t){return this.x=e.x+t.x,this.y=e.y+t.y,this.z=e.z+t.z,this}addScaledVector(e,t){return this.x+=e.x*t,this.y+=e.y*t,this.z+=e.z*t,this}sub(e){return this.x-=e.x,this.y-=e.y,this.z-=e.z,this}subScalar(e){return this.x-=e,this.y-=e,this.z-=e,this}subVectors(e,t){return this.x=e.x-t.x,this.y=e.y-t.y,this.z=e.z-t.z,this}multiply(e){return this.x*=e.x,this.y*=e.y,this.z*=e.z,this}multiplyScalar(e){return this.x*=e,this.y*=e,this.z*=e,this}multiplyVectors(e,t){return this.x=e.x*t.x,this.y=e.y*t.y,this.z=e.z*t.z,this}applyEuler(e){return this.applyQuaternion(Ql.setFromEuler(e))}applyAxisAngle(e,t){return this.applyQuaternion(Ql.setFromAxisAngle(e,t))}applyMatrix3(e){let t=this.x,i=this.y,s=this.z,r=e.elements;return this.x=r[0]*t+r[3]*i+r[6]*s,this.y=r[1]*t+r[4]*i+r[7]*s,this.z=r[2]*t+r[5]*i+r[8]*s,this}applyNormalMatrix(e){return this.applyMatrix3(e).normalize()}applyMatrix4(e){let t=this.x,i=this.y,s=this.z,r=e.elements,o=1/(r[3]*t+r[7]*i+r[11]*s+r[15]);return this.x=(r[0]*t+r[4]*i+r[8]*s+r[12])*o,this.y=(r[1]*t+r[5]*i+r[9]*s+r[13])*o,this.z=(r[2]*t+r[6]*i+r[10]*s+r[14])*o,this}applyQuaternion(e){let t=this.x,i=this.y,s=this.z,r=e.x,o=e.y,a=e.z,l=e.w,c=2*(o*s-a*i),u=2*(a*t-r*s),f=2*(r*i-o*t);return this.x=t+l*c+o*f-a*u,this.y=i+l*u+a*c-r*f,this.z=s+l*f+r*u-o*c,this}project(e){return this.applyMatrix4(e.matrixWorldInverse).applyMatrix4(e.projectionMatrix)}unproject(e){return this.applyMatrix4(e.projectionMatrixInverse).applyMatrix4(e.matrixWorld)}transformDirection(e){let t=this.x,i=this.y,s=this.z,r=e.elements;return this.x=r[0]*t+r[4]*i+r[8]*s,this.y=r[1]*t+r[5]*i+r[9]*s,this.z=r[2]*t+r[6]*i+r[10]*s,this.normalize()}divide(e){return this.x/=e.x,this.y/=e.y,this.z/=e.z,this}divideScalar(e){return this.multiplyScalar(1/e)}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this.z=Math.min(this.z,e.z),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this.z=Math.max(this.z,e.z),this}clamp(e,t){return this.x=We(this.x,e.x,t.x),this.y=We(this.y,e.y,t.y),this.z=We(this.z,e.z,t.z),this}clampScalar(e,t){return this.x=We(this.x,e,t),this.y=We(this.y,e,t),this.z=We(this.z,e,t),this}clampLength(e,t){let i=this.length();return this.divideScalar(i||1).multiplyScalar(We(i,e,t))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this}dot(e){return this.x*e.x+this.y*e.y+this.z*e.z}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)}normalize(){return this.divideScalar(this.length()||1)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,t){return this.x+=(e.x-this.x)*t,this.y+=(e.y-this.y)*t,this.z+=(e.z-this.z)*t,this}lerpVectors(e,t,i){return this.x=e.x+(t.x-e.x)*i,this.y=e.y+(t.y-e.y)*i,this.z=e.z+(t.z-e.z)*i,this}cross(e){return this.crossVectors(this,e)}crossVectors(e,t){let i=e.x,s=e.y,r=e.z,o=t.x,a=t.y,l=t.z;return this.x=s*l-r*a,this.y=r*o-i*l,this.z=i*a-s*o,this}projectOnVector(e){let t=e.lengthSq();if(t===0)return this.set(0,0,0);let i=e.dot(this)/t;return this.copy(e).multiplyScalar(i)}projectOnPlane(e){return ua.copy(this).projectOnVector(e),this.sub(ua)}reflect(e){return this.sub(ua.copy(e).multiplyScalar(2*this.dot(e)))}angleTo(e){let t=Math.sqrt(this.lengthSq()*e.lengthSq());if(t===0)return Math.PI/2;let i=this.dot(e)/t;return Math.acos(We(i,-1,1))}distanceTo(e){return Math.sqrt(this.distanceToSquared(e))}distanceToSquared(e){let t=this.x-e.x,i=this.y-e.y,s=this.z-e.z;return t*t+i*i+s*s}manhattanDistanceTo(e){return Math.abs(this.x-e.x)+Math.abs(this.y-e.y)+Math.abs(this.z-e.z)}setFromSpherical(e){return this.setFromSphericalCoords(e.radius,e.phi,e.theta)}setFromSphericalCoords(e,t,i){let s=Math.sin(t)*e;return this.x=s*Math.sin(i),this.y=Math.cos(t)*e,this.z=s*Math.cos(i),this}setFromCylindrical(e){return this.setFromCylindricalCoords(e.radius,e.theta,e.y)}setFromCylindricalCoords(e,t,i){return this.x=e*Math.sin(t),this.y=i,this.z=e*Math.cos(t),this}setFromMatrixPosition(e){let t=e.elements;return this.x=t[12],this.y=t[13],this.z=t[14],this}setFromMatrixScale(e){let t=this.setFromMatrixColumn(e,0).length(),i=this.setFromMatrixColumn(e,1).length(),s=this.setFromMatrixColumn(e,2).length();return this.x=t,this.y=i,this.z=s,this}setFromMatrixColumn(e,t){return this.fromArray(e.elements,t*4)}setFromMatrix3Column(e,t){return this.fromArray(e.elements,t*3)}setFromEuler(e){return this.x=e._x,this.y=e._y,this.z=e._z,this}setFromColor(e){return this.x=e.r,this.y=e.g,this.z=e.b,this}equals(e){return e.x===this.x&&e.y===this.y&&e.z===this.z}fromArray(e,t=0){return this.x=e[t],this.y=e[t+1],this.z=e[t+2],this}toArray(e=[],t=0){return e[t]=this.x,e[t+1]=this.y,e[t+2]=this.z,e}fromBufferAttribute(e,t){return this.x=e.getX(t),this.y=e.getY(t),this.z=e.getZ(t),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this}randomDirection(){let e=Math.random()*Math.PI*2,t=Math.random()*2-1,i=Math.sqrt(1-t*t);return this.x=i*Math.cos(e),this.y=t,this.z=i*Math.sin(e),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z}},ua=new k,Ql=new wn,ke=class n{constructor(e,t,i,s,r,o,a,l,c){n.prototype.isMatrix3=!0,this.elements=[1,0,0,0,1,0,0,0,1],e!==void 0&&this.set(e,t,i,s,r,o,a,l,c)}set(e,t,i,s,r,o,a,l,c){let u=this.elements;return u[0]=e,u[1]=s,u[2]=a,u[3]=t,u[4]=r,u[5]=l,u[6]=i,u[7]=o,u[8]=c,this}identity(){return this.set(1,0,0,0,1,0,0,0,1),this}copy(e){let t=this.elements,i=e.elements;return t[0]=i[0],t[1]=i[1],t[2]=i[2],t[3]=i[3],t[4]=i[4],t[5]=i[5],t[6]=i[6],t[7]=i[7],t[8]=i[8],this}extractBasis(e,t,i){return e.setFromMatrix3Column(this,0),t.setFromMatrix3Column(this,1),i.setFromMatrix3Column(this,2),this}setFromMatrix4(e){let t=e.elements;return this.set(t[0],t[4],t[8],t[1],t[5],t[9],t[2],t[6],t[10]),this}multiply(e){return this.multiplyMatrices(this,e)}premultiply(e){return this.multiplyMatrices(e,this)}multiplyMatrices(e,t){let i=e.elements,s=t.elements,r=this.elements,o=i[0],a=i[3],l=i[6],c=i[1],u=i[4],f=i[7],p=i[2],m=i[5],g=i[8],v=s[0],d=s[3],h=s[6],S=s[1],w=s[4],_=s[7],T=s[2],A=s[5],C=s[8];return r[0]=o*v+a*S+l*T,r[3]=o*d+a*w+l*A,r[6]=o*h+a*_+l*C,r[1]=c*v+u*S+f*T,r[4]=c*d+u*w+f*A,r[7]=c*h+u*_+f*C,r[2]=p*v+m*S+g*T,r[5]=p*d+m*w+g*A,r[8]=p*h+m*_+g*C,this}multiplyScalar(e){let t=this.elements;return t[0]*=e,t[3]*=e,t[6]*=e,t[1]*=e,t[4]*=e,t[7]*=e,t[2]*=e,t[5]*=e,t[8]*=e,this}determinant(){let e=this.elements,t=e[0],i=e[1],s=e[2],r=e[3],o=e[4],a=e[5],l=e[6],c=e[7],u=e[8];return t*o*u-t*a*c-i*r*u+i*a*l+s*r*c-s*o*l}invert(){let e=this.elements,t=e[0],i=e[1],s=e[2],r=e[3],o=e[4],a=e[5],l=e[6],c=e[7],u=e[8],f=u*o-a*c,p=a*l-u*r,m=c*r-o*l,g=t*f+i*p+s*m;if(g===0)return this.set(0,0,0,0,0,0,0,0,0);let v=1/g;return e[0]=f*v,e[1]=(s*c-u*i)*v,e[2]=(a*i-s*o)*v,e[3]=p*v,e[4]=(u*t-s*l)*v,e[5]=(s*r-a*t)*v,e[6]=m*v,e[7]=(i*l-c*t)*v,e[8]=(o*t-i*r)*v,this}transpose(){let e,t=this.elements;return e=t[1],t[1]=t[3],t[3]=e,e=t[2],t[2]=t[6],t[6]=e,e=t[5],t[5]=t[7],t[7]=e,this}getNormalMatrix(e){return this.setFromMatrix4(e).invert().transpose()}transposeIntoArray(e){let t=this.elements;return e[0]=t[0],e[1]=t[3],e[2]=t[6],e[3]=t[1],e[4]=t[4],e[5]=t[7],e[6]=t[2],e[7]=t[5],e[8]=t[8],this}setUvTransform(e,t,i,s,r,o,a){let l=Math.cos(r),c=Math.sin(r);return this.set(i*l,i*c,-i*(l*o+c*a)+o+e,-s*c,s*l,-s*(-c*o+l*a)+a+t,0,0,1),this}scale(e,t){return this.premultiply(ha.makeScale(e,t)),this}rotate(e){return this.premultiply(ha.makeRotation(-e)),this}translate(e,t){return this.premultiply(ha.makeTranslation(e,t)),this}makeTranslation(e,t){return e.isVector2?this.set(1,0,e.x,0,1,e.y,0,0,1):this.set(1,0,e,0,1,t,0,0,1),this}makeRotation(e){let t=Math.cos(e),i=Math.sin(e);return this.set(t,-i,0,i,t,0,0,0,1),this}makeScale(e,t){return this.set(e,0,0,0,t,0,0,0,1),this}equals(e){let t=this.elements,i=e.elements;for(let s=0;s<9;s++)if(t[s]!==i[s])return!1;return!0}fromArray(e,t=0){for(let i=0;i<9;i++)this.elements[i]=e[i+t];return this}toArray(e=[],t=0){let i=this.elements;return e[t]=i[0],e[t+1]=i[1],e[t+2]=i[2],e[t+3]=i[3],e[t+4]=i[4],e[t+5]=i[5],e[t+6]=i[6],e[t+7]=i[7],e[t+8]=i[8],e}clone(){return new this.constructor().fromArray(this.elements)}},ha=new ke;function el(n){for(let e=n.length-1;e>=0;--e)if(n[e]>=65535)return!0;return!1}function hs(n){return document.createElementNS("http://www.w3.org/1999/xhtml",n)}function lu(){let n=hs("canvas");return n.style.display="block",n}var ec={};function Bi(n){n in ec||(ec[n]=!0,console.warn(n))}function cu(n,e,t){return new Promise(function(i,s){function r(){switch(n.clientWaitSync(e,n.SYNC_FLUSH_COMMANDS_BIT,0)){case n.WAIT_FAILED:s();break;case n.TIMEOUT_EXPIRED:setTimeout(r,t);break;default:i()}}setTimeout(r,t)})}var tc=new ke().set(.4123908,.3575843,.1804808,.212639,.7151687,.0721923,.0193308,.1191948,.9505322),nc=new ke().set(3.2409699,-1.5373832,-.4986108,-.9692436,1.8759675,.0415551,.0556301,-.203977,1.0569715);function Gh(){let n={enabled:!0,workingColorSpace:oi,spaces:{},convert:function(s,r,o){return this.enabled===!1||r===o||!r||!o||(this.spaces[r].transfer===Je&&(s.r=bn(s.r),s.g=bn(s.g),s.b=bn(s.b)),this.spaces[r].primaries!==this.spaces[o].primaries&&(s.applyMatrix3(this.spaces[r].toXYZ),s.applyMatrix3(this.spaces[o].fromXYZ)),this.spaces[o].transfer===Je&&(s.r=Fi(s.r),s.g=Fi(s.g),s.b=Fi(s.b))),s},workingToColorSpace:function(s,r){return this.convert(s,this.workingColorSpace,r)},colorSpaceToWorking:function(s,r){return this.convert(s,r,this.workingColorSpace)},getPrimaries:function(s){return this.spaces[s].primaries},getTransfer:function(s){return s===An?cs:this.spaces[s].transfer},getToneMappingMode:function(s){return this.spaces[s].outputColorSpaceConfig.toneMappingMode||"standard"},getLuminanceCoefficients:function(s,r=this.workingColorSpace){return s.fromArray(this.spaces[r].luminanceCoefficients)},define:function(s){Object.assign(this.spaces,s)},_getMatrix:function(s,r,o){return s.copy(this.spaces[r].toXYZ).multiply(this.spaces[o].fromXYZ)},_getDrawingBufferColorSpace:function(s){return this.spaces[s].outputColorSpaceConfig.drawingBufferColorSpace},_getUnpackColorSpace:function(s=this.workingColorSpace){return this.spaces[s].workingColorSpaceConfig.unpackColorSpace},fromWorkingColorSpace:function(s,r){return Bi("THREE.ColorManagement: .fromWorkingColorSpace() has been renamed to .workingToColorSpace()."),n.workingToColorSpace(s,r)},toWorkingColorSpace:function(s,r){return Bi("THREE.ColorManagement: .toWorkingColorSpace() has been renamed to .colorSpaceToWorking()."),n.colorSpaceToWorking(s,r)}},e=[.64,.33,.3,.6,.15,.06],t=[.2126,.7152,.0722],i=[.3127,.329];return n.define({[oi]:{primaries:e,whitePoint:i,transfer:cs,toXYZ:tc,fromXYZ:nc,luminanceCoefficients:t,workingColorSpaceConfig:{unpackColorSpace:Ft},outputColorSpaceConfig:{drawingBufferColorSpace:Ft}},[Ft]:{primaries:e,whitePoint:i,transfer:Je,toXYZ:tc,fromXYZ:nc,luminanceCoefficients:t,outputColorSpaceConfig:{drawingBufferColorSpace:Ft}}}),n}var je=Gh();function bn(n){return n<.04045?n*.0773993808:Math.pow(n*.9478672986+.0521327014,2.4)}function Fi(n){return n<.0031308?n*12.92:1.055*Math.pow(n,.41666)-.055}var wi,xr=class{static getDataURL(e,t="image/png"){if(/^data:/i.test(e.src)||typeof HTMLCanvasElement>"u")return e.src;let i;if(e instanceof HTMLCanvasElement)i=e;else{wi===void 0&&(wi=hs("canvas")),wi.width=e.width,wi.height=e.height;let s=wi.getContext("2d");e instanceof ImageData?s.putImageData(e,0,0):s.drawImage(e,0,0,e.width,e.height),i=wi}return i.toDataURL(t)}static sRGBToLinear(e){if(typeof HTMLImageElement<"u"&&e instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&e instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&e instanceof ImageBitmap){let t=hs("canvas");t.width=e.width,t.height=e.height;let i=t.getContext("2d");i.drawImage(e,0,0,e.width,e.height);let s=i.getImageData(0,0,e.width,e.height),r=s.data;for(let o=0;o<r.length;o++)r[o]=bn(r[o]/255)*255;return i.putImageData(s,0,0),t}else if(e.data){let t=e.data.slice(0);for(let i=0;i<t.length;i++)t instanceof Uint8Array||t instanceof Uint8ClampedArray?t[i]=Math.floor(bn(t[i]/255)*255):t[i]=bn(t[i]);return{data:t,width:e.width,height:e.height}}else return console.warn("THREE.ImageUtils.sRGBToLinear(): Unsupported image type. No color space conversion applied."),e}},Wh=0,ki=class{constructor(e=null){this.isSource=!0,Object.defineProperty(this,"id",{value:Wh++}),this.uuid=Ns(),this.data=e,this.dataReady=!0,this.version=0}getSize(e){let t=this.data;return typeof HTMLVideoElement<"u"&&t instanceof HTMLVideoElement?e.set(t.videoWidth,t.videoHeight,0):t instanceof VideoFrame?e.set(t.displayHeight,t.displayWidth,0):t!==null?e.set(t.width,t.height,t.depth||0):e.set(0,0,0),e}set needsUpdate(e){e===!0&&this.version++}toJSON(e){let t=e===void 0||typeof e=="string";if(!t&&e.images[this.uuid]!==void 0)return e.images[this.uuid];let i={uuid:this.uuid,url:""},s=this.data;if(s!==null){let r;if(Array.isArray(s)){r=[];for(let o=0,a=s.length;o<a;o++)s[o].isDataTexture?r.push(da(s[o].image)):r.push(da(s[o]))}else r=da(s);i.url=r}return t||(e.images[this.uuid]=i),i}};function da(n){return typeof HTMLImageElement<"u"&&n instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&n instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&n instanceof ImageBitmap?xr.getDataURL(n):n.data?{data:Array.from(n.data),width:n.width,height:n.height,type:n.data.constructor.name}:(console.warn("THREE.Texture: Unable to serialize Texture."),{})}var Xh=0,fa=new k,Bt=class n extends Mn{constructor(e=n.DEFAULT_IMAGE,t=n.DEFAULT_MAPPING,i=kn,s=kn,r=en,o=Xn,a=jt,l=un,c=n.DEFAULT_ANISOTROPY,u=An){super(),this.isTexture=!0,Object.defineProperty(this,"id",{value:Xh++}),this.uuid=Ns(),this.name="",this.source=new ki(e),this.mipmaps=[],this.mapping=t,this.channel=0,this.wrapS=i,this.wrapT=s,this.magFilter=r,this.minFilter=o,this.anisotropy=c,this.format=a,this.internalFormat=null,this.type=l,this.offset=new $e(0,0),this.repeat=new $e(1,1),this.center=new $e(0,0),this.rotation=0,this.matrixAutoUpdate=!0,this.matrix=new ke,this.generateMipmaps=!0,this.premultiplyAlpha=!1,this.flipY=!0,this.unpackAlignment=4,this.colorSpace=u,this.userData={},this.updateRanges=[],this.version=0,this.onUpdate=null,this.renderTarget=null,this.isRenderTargetTexture=!1,this.isArrayTexture=!!(e&&e.depth&&e.depth>1),this.pmremVersion=0}get width(){return this.source.getSize(fa).x}get height(){return this.source.getSize(fa).y}get depth(){return this.source.getSize(fa).z}get image(){return this.source.data}set image(e=null){this.source.data=e}updateMatrix(){this.matrix.setUvTransform(this.offset.x,this.offset.y,this.repeat.x,this.repeat.y,this.rotation,this.center.x,this.center.y)}addUpdateRange(e,t){this.updateRanges.push({start:e,count:t})}clearUpdateRanges(){this.updateRanges.length=0}clone(){return new this.constructor().copy(this)}copy(e){return this.name=e.name,this.source=e.source,this.mipmaps=e.mipmaps.slice(0),this.mapping=e.mapping,this.channel=e.channel,this.wrapS=e.wrapS,this.wrapT=e.wrapT,this.magFilter=e.magFilter,this.minFilter=e.minFilter,this.anisotropy=e.anisotropy,this.format=e.format,this.internalFormat=e.internalFormat,this.type=e.type,this.offset.copy(e.offset),this.repeat.copy(e.repeat),this.center.copy(e.center),this.rotation=e.rotation,this.matrixAutoUpdate=e.matrixAutoUpdate,this.matrix.copy(e.matrix),this.generateMipmaps=e.generateMipmaps,this.premultiplyAlpha=e.premultiplyAlpha,this.flipY=e.flipY,this.unpackAlignment=e.unpackAlignment,this.colorSpace=e.colorSpace,this.renderTarget=e.renderTarget,this.isRenderTargetTexture=e.isRenderTargetTexture,this.isArrayTexture=e.isArrayTexture,this.userData=JSON.parse(JSON.stringify(e.userData)),this.needsUpdate=!0,this}setValues(e){for(let t in e){let i=e[t];if(i===void 0){console.warn(`THREE.Texture.setValues(): parameter '${t}' has value of undefined.`);continue}let s=this[t];if(s===void 0){console.warn(`THREE.Texture.setValues(): property '${t}' does not exist.`);continue}s&&i&&s.isVector2&&i.isVector2||s&&i&&s.isVector3&&i.isVector3||s&&i&&s.isMatrix3&&i.isMatrix3?s.copy(i):this[t]=i}}toJSON(e){let t=e===void 0||typeof e=="string";if(!t&&e.textures[this.uuid]!==void 0)return e.textures[this.uuid];let i={metadata:{version:4.7,type:"Texture",generator:"Texture.toJSON"},uuid:this.uuid,name:this.name,image:this.source.toJSON(e).uuid,mapping:this.mapping,channel:this.channel,repeat:[this.repeat.x,this.repeat.y],offset:[this.offset.x,this.offset.y],center:[this.center.x,this.center.y],rotation:this.rotation,wrap:[this.wrapS,this.wrapT],format:this.format,internalFormat:this.internalFormat,type:this.type,colorSpace:this.colorSpace,minFilter:this.minFilter,magFilter:this.magFilter,anisotropy:this.anisotropy,flipY:this.flipY,generateMipmaps:this.generateMipmaps,premultiplyAlpha:this.premultiplyAlpha,unpackAlignment:this.unpackAlignment};return Object.keys(this.userData).length>0&&(i.userData=this.userData),t||(e.textures[this.uuid]=i),i}dispose(){this.dispatchEvent({type:"dispose"})}transformUv(e){if(this.mapping!==Ga)return e;if(e.applyMatrix3(this.matrix),e.x<0||e.x>1)switch(this.wrapS){case gr:e.x=e.x-Math.floor(e.x);break;case kn:e.x=e.x<0?0:1;break;case vr:Math.abs(Math.floor(e.x)%2)===1?e.x=Math.ceil(e.x)-e.x:e.x=e.x-Math.floor(e.x);break}if(e.y<0||e.y>1)switch(this.wrapT){case gr:e.y=e.y-Math.floor(e.y);break;case kn:e.y=e.y<0?0:1;break;case vr:Math.abs(Math.floor(e.y)%2)===1?e.y=Math.ceil(e.y)-e.y:e.y=e.y-Math.floor(e.y);break}return this.flipY&&(e.y=1-e.y),e}set needsUpdate(e){e===!0&&(this.version++,this.source.needsUpdate=!0)}set needsPMREMUpdate(e){e===!0&&this.pmremVersion++}};Bt.DEFAULT_IMAGE=null;Bt.DEFAULT_MAPPING=Ga;Bt.DEFAULT_ANISOTROPY=1;var ht=class n{constructor(e=0,t=0,i=0,s=1){n.prototype.isVector4=!0,this.x=e,this.y=t,this.z=i,this.w=s}get width(){return this.z}set width(e){this.z=e}get height(){return this.w}set height(e){this.w=e}set(e,t,i,s){return this.x=e,this.y=t,this.z=i,this.w=s,this}setScalar(e){return this.x=e,this.y=e,this.z=e,this.w=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setZ(e){return this.z=e,this}setW(e){return this.w=e,this}setComponent(e,t){switch(e){case 0:this.x=t;break;case 1:this.y=t;break;case 2:this.z=t;break;case 3:this.w=t;break;default:throw new Error("index is out of range: "+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;case 2:return this.z;case 3:return this.w;default:throw new Error("index is out of range: "+e)}}clone(){return new this.constructor(this.x,this.y,this.z,this.w)}copy(e){return this.x=e.x,this.y=e.y,this.z=e.z,this.w=e.w!==void 0?e.w:1,this}add(e){return this.x+=e.x,this.y+=e.y,this.z+=e.z,this.w+=e.w,this}addScalar(e){return this.x+=e,this.y+=e,this.z+=e,this.w+=e,this}addVectors(e,t){return this.x=e.x+t.x,this.y=e.y+t.y,this.z=e.z+t.z,this.w=e.w+t.w,this}addScaledVector(e,t){return this.x+=e.x*t,this.y+=e.y*t,this.z+=e.z*t,this.w+=e.w*t,this}sub(e){return this.x-=e.x,this.y-=e.y,this.z-=e.z,this.w-=e.w,this}subScalar(e){return this.x-=e,this.y-=e,this.z-=e,this.w-=e,this}subVectors(e,t){return this.x=e.x-t.x,this.y=e.y-t.y,this.z=e.z-t.z,this.w=e.w-t.w,this}multiply(e){return this.x*=e.x,this.y*=e.y,this.z*=e.z,this.w*=e.w,this}multiplyScalar(e){return this.x*=e,this.y*=e,this.z*=e,this.w*=e,this}applyMatrix4(e){let t=this.x,i=this.y,s=this.z,r=this.w,o=e.elements;return this.x=o[0]*t+o[4]*i+o[8]*s+o[12]*r,this.y=o[1]*t+o[5]*i+o[9]*s+o[13]*r,this.z=o[2]*t+o[6]*i+o[10]*s+o[14]*r,this.w=o[3]*t+o[7]*i+o[11]*s+o[15]*r,this}divide(e){return this.x/=e.x,this.y/=e.y,this.z/=e.z,this.w/=e.w,this}divideScalar(e){return this.multiplyScalar(1/e)}setAxisAngleFromQuaternion(e){this.w=2*Math.acos(e.w);let t=Math.sqrt(1-e.w*e.w);return t<1e-4?(this.x=1,this.y=0,this.z=0):(this.x=e.x/t,this.y=e.y/t,this.z=e.z/t),this}setAxisAngleFromRotationMatrix(e){let t,i,s,r,l=e.elements,c=l[0],u=l[4],f=l[8],p=l[1],m=l[5],g=l[9],v=l[2],d=l[6],h=l[10];if(Math.abs(u-p)<.01&&Math.abs(f-v)<.01&&Math.abs(g-d)<.01){if(Math.abs(u+p)<.1&&Math.abs(f+v)<.1&&Math.abs(g+d)<.1&&Math.abs(c+m+h-3)<.1)return this.set(1,0,0,0),this;t=Math.PI;let w=(c+1)/2,_=(m+1)/2,T=(h+1)/2,A=(u+p)/4,C=(f+v)/4,D=(g+d)/4;return w>_&&w>T?w<.01?(i=0,s=.707106781,r=.707106781):(i=Math.sqrt(w),s=A/i,r=C/i):_>T?_<.01?(i=.707106781,s=0,r=.707106781):(s=Math.sqrt(_),i=A/s,r=D/s):T<.01?(i=.707106781,s=.707106781,r=0):(r=Math.sqrt(T),i=C/r,s=D/r),this.set(i,s,r,t),this}let S=Math.sqrt((d-g)*(d-g)+(f-v)*(f-v)+(p-u)*(p-u));return Math.abs(S)<.001&&(S=1),this.x=(d-g)/S,this.y=(f-v)/S,this.z=(p-u)/S,this.w=Math.acos((c+m+h-1)/2),this}setFromMatrixPosition(e){let t=e.elements;return this.x=t[12],this.y=t[13],this.z=t[14],this.w=t[15],this}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this.z=Math.min(this.z,e.z),this.w=Math.min(this.w,e.w),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this.z=Math.max(this.z,e.z),this.w=Math.max(this.w,e.w),this}clamp(e,t){return this.x=We(this.x,e.x,t.x),this.y=We(this.y,e.y,t.y),this.z=We(this.z,e.z,t.z),this.w=We(this.w,e.w,t.w),this}clampScalar(e,t){return this.x=We(this.x,e,t),this.y=We(this.y,e,t),this.z=We(this.z,e,t),this.w=We(this.w,e,t),this}clampLength(e,t){let i=this.length();return this.divideScalar(i||1).multiplyScalar(We(i,e,t))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this.w=Math.floor(this.w),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this.w=Math.ceil(this.w),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this.w=Math.round(this.w),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this.w=Math.trunc(this.w),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this.w=-this.w,this}dot(e){return this.x*e.x+this.y*e.y+this.z*e.z+this.w*e.w}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)+Math.abs(this.w)}normalize(){return this.divideScalar(this.length()||1)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,t){return this.x+=(e.x-this.x)*t,this.y+=(e.y-this.y)*t,this.z+=(e.z-this.z)*t,this.w+=(e.w-this.w)*t,this}lerpVectors(e,t,i){return this.x=e.x+(t.x-e.x)*i,this.y=e.y+(t.y-e.y)*i,this.z=e.z+(t.z-e.z)*i,this.w=e.w+(t.w-e.w)*i,this}equals(e){return e.x===this.x&&e.y===this.y&&e.z===this.z&&e.w===this.w}fromArray(e,t=0){return this.x=e[t],this.y=e[t+1],this.z=e[t+2],this.w=e[t+3],this}toArray(e=[],t=0){return e[t]=this.x,e[t+1]=this.y,e[t+2]=this.z,e[t+3]=this.w,e}fromBufferAttribute(e,t){return this.x=e.getX(t),this.y=e.getY(t),this.z=e.getZ(t),this.w=e.getW(t),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this.w=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z,yield this.w}},br=class extends Mn{constructor(e=1,t=1,i={}){super(),i=Object.assign({generateMipmaps:!1,internalFormat:null,minFilter:en,depthBuffer:!0,stencilBuffer:!1,resolveDepthBuffer:!0,resolveStencilBuffer:!0,depthTexture:null,samples:0,count:1,depth:1,multiview:!1},i),this.isRenderTarget=!0,this.width=e,this.height=t,this.depth=i.depth,this.scissor=new ht(0,0,e,t),this.scissorTest=!1,this.viewport=new ht(0,0,e,t);let s={width:e,height:t,depth:i.depth},r=new Bt(s);this.textures=[];let o=i.count;for(let a=0;a<o;a++)this.textures[a]=r.clone(),this.textures[a].isRenderTargetTexture=!0,this.textures[a].renderTarget=this;this._setTextureOptions(i),this.depthBuffer=i.depthBuffer,this.stencilBuffer=i.stencilBuffer,this.resolveDepthBuffer=i.resolveDepthBuffer,this.resolveStencilBuffer=i.resolveStencilBuffer,this._depthTexture=null,this.depthTexture=i.depthTexture,this.samples=i.samples,this.multiview=i.multiview}_setTextureOptions(e={}){let t={minFilter:en,generateMipmaps:!1,flipY:!1,internalFormat:null};e.mapping!==void 0&&(t.mapping=e.mapping),e.wrapS!==void 0&&(t.wrapS=e.wrapS),e.wrapT!==void 0&&(t.wrapT=e.wrapT),e.wrapR!==void 0&&(t.wrapR=e.wrapR),e.magFilter!==void 0&&(t.magFilter=e.magFilter),e.minFilter!==void 0&&(t.minFilter=e.minFilter),e.format!==void 0&&(t.format=e.format),e.type!==void 0&&(t.type=e.type),e.anisotropy!==void 0&&(t.anisotropy=e.anisotropy),e.colorSpace!==void 0&&(t.colorSpace=e.colorSpace),e.flipY!==void 0&&(t.flipY=e.flipY),e.generateMipmaps!==void 0&&(t.generateMipmaps=e.generateMipmaps),e.internalFormat!==void 0&&(t.internalFormat=e.internalFormat);for(let i=0;i<this.textures.length;i++)this.textures[i].setValues(t)}get texture(){return this.textures[0]}set texture(e){this.textures[0]=e}set depthTexture(e){this._depthTexture!==null&&(this._depthTexture.renderTarget=null),e!==null&&(e.renderTarget=this),this._depthTexture=e}get depthTexture(){return this._depthTexture}setSize(e,t,i=1){if(this.width!==e||this.height!==t||this.depth!==i){this.width=e,this.height=t,this.depth=i;for(let s=0,r=this.textures.length;s<r;s++)this.textures[s].image.width=e,this.textures[s].image.height=t,this.textures[s].image.depth=i,this.textures[s].isArrayTexture=this.textures[s].image.depth>1;this.dispose()}this.viewport.set(0,0,e,t),this.scissor.set(0,0,e,t)}clone(){return new this.constructor().copy(this)}copy(e){this.width=e.width,this.height=e.height,this.depth=e.depth,this.scissor.copy(e.scissor),this.scissorTest=e.scissorTest,this.viewport.copy(e.viewport),this.textures.length=0;for(let t=0,i=e.textures.length;t<i;t++){this.textures[t]=e.textures[t].clone(),this.textures[t].isRenderTargetTexture=!0,this.textures[t].renderTarget=this;let s=Object.assign({},e.textures[t].image);this.textures[t].source=new ki(s)}return this.depthBuffer=e.depthBuffer,this.stencilBuffer=e.stencilBuffer,this.resolveDepthBuffer=e.resolveDepthBuffer,this.resolveStencilBuffer=e.resolveStencilBuffer,e.depthTexture!==null&&(this.depthTexture=e.depthTexture.clone()),this.samples=e.samples,this}dispose(){this.dispatchEvent({type:"dispose"})}},on=class extends br{constructor(e=1,t=1,i={}){super(e,t,i),this.isWebGLRenderTarget=!0}},ds=class extends Bt{constructor(e=null,t=1,i=1,s=1){super(null),this.isDataArrayTexture=!0,this.image={data:e,width:t,height:i,depth:s},this.magFilter=Xt,this.minFilter=Xt,this.wrapR=kn,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1,this.layerUpdates=new Set}addLayerUpdate(e){this.layerUpdates.add(e)}clearLayerUpdates(){this.layerUpdates.clear()}};var Sr=class extends Bt{constructor(e=null,t=1,i=1,s=1){super(null),this.isData3DTexture=!0,this.image={data:e,width:t,height:i,depth:s},this.magFilter=Xt,this.minFilter=Xt,this.wrapR=kn,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}};var Vn=class{constructor(e=new k(1/0,1/0,1/0),t=new k(-1/0,-1/0,-1/0)){this.isBox3=!0,this.min=e,this.max=t}set(e,t){return this.min.copy(e),this.max.copy(t),this}setFromArray(e){this.makeEmpty();for(let t=0,i=e.length;t<i;t+=3)this.expandByPoint(Jt.fromArray(e,t));return this}setFromBufferAttribute(e){this.makeEmpty();for(let t=0,i=e.count;t<i;t++)this.expandByPoint(Jt.fromBufferAttribute(e,t));return this}setFromPoints(e){this.makeEmpty();for(let t=0,i=e.length;t<i;t++)this.expandByPoint(e[t]);return this}setFromCenterAndSize(e,t){let i=Jt.copy(t).multiplyScalar(.5);return this.min.copy(e).sub(i),this.max.copy(e).add(i),this}setFromObject(e,t=!1){return this.makeEmpty(),this.expandByObject(e,t)}clone(){return new this.constructor().copy(this)}copy(e){return this.min.copy(e.min),this.max.copy(e.max),this}makeEmpty(){return this.min.x=this.min.y=this.min.z=1/0,this.max.x=this.max.y=this.max.z=-1/0,this}isEmpty(){return this.max.x<this.min.x||this.max.y<this.min.y||this.max.z<this.min.z}getCenter(e){return this.isEmpty()?e.set(0,0,0):e.addVectors(this.min,this.max).multiplyScalar(.5)}getSize(e){return this.isEmpty()?e.set(0,0,0):e.subVectors(this.max,this.min)}expandByPoint(e){return this.min.min(e),this.max.max(e),this}expandByVector(e){return this.min.sub(e),this.max.add(e),this}expandByScalar(e){return this.min.addScalar(-e),this.max.addScalar(e),this}expandByObject(e,t=!1){e.updateWorldMatrix(!1,!1);let i=e.geometry;if(i!==void 0){let r=i.getAttribute("position");if(t===!0&&r!==void 0&&e.isInstancedMesh!==!0)for(let o=0,a=r.count;o<a;o++)e.isMesh===!0?e.getVertexPosition(o,Jt):Jt.fromBufferAttribute(r,o),Jt.applyMatrix4(e.matrixWorld),this.expandByPoint(Jt);else e.boundingBox!==void 0?(e.boundingBox===null&&e.computeBoundingBox(),js.copy(e.boundingBox)):(i.boundingBox===null&&i.computeBoundingBox(),js.copy(i.boundingBox)),js.applyMatrix4(e.matrixWorld),this.union(js)}let s=e.children;for(let r=0,o=s.length;r<o;r++)this.expandByObject(s[r],t);return this}containsPoint(e){return e.x>=this.min.x&&e.x<=this.max.x&&e.y>=this.min.y&&e.y<=this.max.y&&e.z>=this.min.z&&e.z<=this.max.z}containsBox(e){return this.min.x<=e.min.x&&e.max.x<=this.max.x&&this.min.y<=e.min.y&&e.max.y<=this.max.y&&this.min.z<=e.min.z&&e.max.z<=this.max.z}getParameter(e,t){return t.set((e.x-this.min.x)/(this.max.x-this.min.x),(e.y-this.min.y)/(this.max.y-this.min.y),(e.z-this.min.z)/(this.max.z-this.min.z))}intersectsBox(e){return e.max.x>=this.min.x&&e.min.x<=this.max.x&&e.max.y>=this.min.y&&e.min.y<=this.max.y&&e.max.z>=this.min.z&&e.min.z<=this.max.z}intersectsSphere(e){return this.clampPoint(e.center,Jt),Jt.distanceToSquared(e.center)<=e.radius*e.radius}intersectsPlane(e){let t,i;return e.normal.x>0?(t=e.normal.x*this.min.x,i=e.normal.x*this.max.x):(t=e.normal.x*this.max.x,i=e.normal.x*this.min.x),e.normal.y>0?(t+=e.normal.y*this.min.y,i+=e.normal.y*this.max.y):(t+=e.normal.y*this.max.y,i+=e.normal.y*this.min.y),e.normal.z>0?(t+=e.normal.z*this.min.z,i+=e.normal.z*this.max.z):(t+=e.normal.z*this.max.z,i+=e.normal.z*this.min.z),t<=-e.constant&&i>=-e.constant}intersectsTriangle(e){if(this.isEmpty())return!1;this.getCenter(is),Ys.subVectors(this.max,is),Ei.subVectors(e.a,is),Ti.subVectors(e.b,is),Ai.subVectors(e.c,is),Ln.subVectors(Ti,Ei),Dn.subVectors(Ai,Ti),Qn.subVectors(Ei,Ai);let t=[0,-Ln.z,Ln.y,0,-Dn.z,Dn.y,0,-Qn.z,Qn.y,Ln.z,0,-Ln.x,Dn.z,0,-Dn.x,Qn.z,0,-Qn.x,-Ln.y,Ln.x,0,-Dn.y,Dn.x,0,-Qn.y,Qn.x,0];return!pa(t,Ei,Ti,Ai,Ys)||(t=[1,0,0,0,1,0,0,0,1],!pa(t,Ei,Ti,Ai,Ys))?!1:(Zs.crossVectors(Ln,Dn),t=[Zs.x,Zs.y,Zs.z],pa(t,Ei,Ti,Ai,Ys))}clampPoint(e,t){return t.copy(e).clamp(this.min,this.max)}distanceToPoint(e){return this.clampPoint(e,Jt).distanceTo(e)}getBoundingSphere(e){return this.isEmpty()?e.makeEmpty():(this.getCenter(e.center),e.radius=this.getSize(Jt).length()*.5),e}intersect(e){return this.min.max(e.min),this.max.min(e.max),this.isEmpty()&&this.makeEmpty(),this}union(e){return this.min.min(e.min),this.max.max(e.max),this}applyMatrix4(e){return this.isEmpty()?this:(mn[0].set(this.min.x,this.min.y,this.min.z).applyMatrix4(e),mn[1].set(this.min.x,this.min.y,this.max.z).applyMatrix4(e),mn[2].set(this.min.x,this.max.y,this.min.z).applyMatrix4(e),mn[3].set(this.min.x,this.max.y,this.max.z).applyMatrix4(e),mn[4].set(this.max.x,this.min.y,this.min.z).applyMatrix4(e),mn[5].set(this.max.x,this.min.y,this.max.z).applyMatrix4(e),mn[6].set(this.max.x,this.max.y,this.min.z).applyMatrix4(e),mn[7].set(this.max.x,this.max.y,this.max.z).applyMatrix4(e),this.setFromPoints(mn),this)}translate(e){return this.min.add(e),this.max.add(e),this}equals(e){return e.min.equals(this.min)&&e.max.equals(this.max)}toJSON(){return{min:this.min.toArray(),max:this.max.toArray()}}fromJSON(e){return this.min.fromArray(e.min),this.max.fromArray(e.max),this}},mn=[new k,new k,new k,new k,new k,new k,new k,new k],Jt=new k,js=new Vn,Ei=new k,Ti=new k,Ai=new k,Ln=new k,Dn=new k,Qn=new k,is=new k,Ys=new k,Zs=new k,ei=new k;function pa(n,e,t,i,s){for(let r=0,o=n.length-3;r<=o;r+=3){ei.fromArray(n,r);let a=s.x*Math.abs(ei.x)+s.y*Math.abs(ei.y)+s.z*Math.abs(ei.z),l=e.dot(ei),c=t.dot(ei),u=i.dot(ei);if(Math.max(-Math.max(l,c,u),Math.min(l,c,u))>a)return!1}return!0}var qh=new Vn,ss=new k,ma=new k,ai=class{constructor(e=new k,t=-1){this.isSphere=!0,this.center=e,this.radius=t}set(e,t){return this.center.copy(e),this.radius=t,this}setFromPoints(e,t){let i=this.center;t!==void 0?i.copy(t):qh.setFromPoints(e).getCenter(i);let s=0;for(let r=0,o=e.length;r<o;r++)s=Math.max(s,i.distanceToSquared(e[r]));return this.radius=Math.sqrt(s),this}copy(e){return this.center.copy(e.center),this.radius=e.radius,this}isEmpty(){return this.radius<0}makeEmpty(){return this.center.set(0,0,0),this.radius=-1,this}containsPoint(e){return e.distanceToSquared(this.center)<=this.radius*this.radius}distanceToPoint(e){return e.distanceTo(this.center)-this.radius}intersectsSphere(e){let t=this.radius+e.radius;return e.center.distanceToSquared(this.center)<=t*t}intersectsBox(e){return e.intersectsSphere(this)}intersectsPlane(e){return Math.abs(e.distanceToPoint(this.center))<=this.radius}clampPoint(e,t){let i=this.center.distanceToSquared(e);return t.copy(e),i>this.radius*this.radius&&(t.sub(this.center).normalize(),t.multiplyScalar(this.radius).add(this.center)),t}getBoundingBox(e){return this.isEmpty()?(e.makeEmpty(),e):(e.set(this.center,this.center),e.expandByScalar(this.radius),e)}applyMatrix4(e){return this.center.applyMatrix4(e),this.radius=this.radius*e.getMaxScaleOnAxis(),this}translate(e){return this.center.add(e),this}expandByPoint(e){if(this.isEmpty())return this.center.copy(e),this.radius=0,this;ss.subVectors(e,this.center);let t=ss.lengthSq();if(t>this.radius*this.radius){let i=Math.sqrt(t),s=(i-this.radius)*.5;this.center.addScaledVector(ss,s/i),this.radius+=s}return this}union(e){return e.isEmpty()?this:this.isEmpty()?(this.copy(e),this):(this.center.equals(e.center)===!0?this.radius=Math.max(this.radius,e.radius):(ma.subVectors(e.center,this.center).setLength(e.radius),this.expandByPoint(ss.copy(e.center).add(ma)),this.expandByPoint(ss.copy(e.center).sub(ma))),this)}equals(e){return e.center.equals(this.center)&&e.radius===this.radius}clone(){return new this.constructor().copy(this)}toJSON(){return{radius:this.radius,center:this.center.toArray()}}fromJSON(e){return this.radius=e.radius,this.center.fromArray(e.center),this}},gn=new k,ga=new k,Js=new k,Nn=new k,va=new k,$s=new k,ya=new k,fs=class{constructor(e=new k,t=new k(0,0,-1)){this.origin=e,this.direction=t}set(e,t){return this.origin.copy(e),this.direction.copy(t),this}copy(e){return this.origin.copy(e.origin),this.direction.copy(e.direction),this}at(e,t){return t.copy(this.origin).addScaledVector(this.direction,e)}lookAt(e){return this.direction.copy(e).sub(this.origin).normalize(),this}recast(e){return this.origin.copy(this.at(e,gn)),this}closestPointToPoint(e,t){t.subVectors(e,this.origin);let i=t.dot(this.direction);return i<0?t.copy(this.origin):t.copy(this.origin).addScaledVector(this.direction,i)}distanceToPoint(e){return Math.sqrt(this.distanceSqToPoint(e))}distanceSqToPoint(e){let t=gn.subVectors(e,this.origin).dot(this.direction);return t<0?this.origin.distanceToSquared(e):(gn.copy(this.origin).addScaledVector(this.direction,t),gn.distanceToSquared(e))}distanceSqToSegment(e,t,i,s){ga.copy(e).add(t).multiplyScalar(.5),Js.copy(t).sub(e).normalize(),Nn.copy(this.origin).sub(ga);let r=e.distanceTo(t)*.5,o=-this.direction.dot(Js),a=Nn.dot(this.direction),l=-Nn.dot(Js),c=Nn.lengthSq(),u=Math.abs(1-o*o),f,p,m,g;if(u>0)if(f=o*l-a,p=o*a-l,g=r*u,f>=0)if(p>=-g)if(p<=g){let v=1/u;f*=v,p*=v,m=f*(f+o*p+2*a)+p*(o*f+p+2*l)+c}else p=r,f=Math.max(0,-(o*p+a)),m=-f*f+p*(p+2*l)+c;else p=-r,f=Math.max(0,-(o*p+a)),m=-f*f+p*(p+2*l)+c;else p<=-g?(f=Math.max(0,-(-o*r+a)),p=f>0?-r:Math.min(Math.max(-r,-l),r),m=-f*f+p*(p+2*l)+c):p<=g?(f=0,p=Math.min(Math.max(-r,-l),r),m=p*(p+2*l)+c):(f=Math.max(0,-(o*r+a)),p=f>0?r:Math.min(Math.max(-r,-l),r),m=-f*f+p*(p+2*l)+c);else p=o>0?-r:r,f=Math.max(0,-(o*p+a)),m=-f*f+p*(p+2*l)+c;return i&&i.copy(this.origin).addScaledVector(this.direction,f),s&&s.copy(ga).addScaledVector(Js,p),m}intersectSphere(e,t){gn.subVectors(e.center,this.origin);let i=gn.dot(this.direction),s=gn.dot(gn)-i*i,r=e.radius*e.radius;if(s>r)return null;let o=Math.sqrt(r-s),a=i-o,l=i+o;return l<0?null:a<0?this.at(l,t):this.at(a,t)}intersectsSphere(e){return e.radius<0?!1:this.distanceSqToPoint(e.center)<=e.radius*e.radius}distanceToPlane(e){let t=e.normal.dot(this.direction);if(t===0)return e.distanceToPoint(this.origin)===0?0:null;let i=-(this.origin.dot(e.normal)+e.constant)/t;return i>=0?i:null}intersectPlane(e,t){let i=this.distanceToPlane(e);return i===null?null:this.at(i,t)}intersectsPlane(e){let t=e.distanceToPoint(this.origin);return t===0||e.normal.dot(this.direction)*t<0}intersectBox(e,t){let i,s,r,o,a,l,c=1/this.direction.x,u=1/this.direction.y,f=1/this.direction.z,p=this.origin;return c>=0?(i=(e.min.x-p.x)*c,s=(e.max.x-p.x)*c):(i=(e.max.x-p.x)*c,s=(e.min.x-p.x)*c),u>=0?(r=(e.min.y-p.y)*u,o=(e.max.y-p.y)*u):(r=(e.max.y-p.y)*u,o=(e.min.y-p.y)*u),i>o||r>s||((r>i||isNaN(i))&&(i=r),(o<s||isNaN(s))&&(s=o),f>=0?(a=(e.min.z-p.z)*f,l=(e.max.z-p.z)*f):(a=(e.max.z-p.z)*f,l=(e.min.z-p.z)*f),i>l||a>s)||((a>i||i!==i)&&(i=a),(l<s||s!==s)&&(s=l),s<0)?null:this.at(i>=0?i:s,t)}intersectsBox(e){return this.intersectBox(e,gn)!==null}intersectTriangle(e,t,i,s,r){va.subVectors(t,e),$s.subVectors(i,e),ya.crossVectors(va,$s);let o=this.direction.dot(ya),a;if(o>0){if(s)return null;a=1}else if(o<0)a=-1,o=-o;else return null;Nn.subVectors(this.origin,e);let l=a*this.direction.dot($s.crossVectors(Nn,$s));if(l<0)return null;let c=a*this.direction.dot(va.cross(Nn));if(c<0||l+c>o)return null;let u=-a*Nn.dot(ya);return u<0?null:this.at(u/o,r)}applyMatrix4(e){return this.origin.applyMatrix4(e),this.direction.transformDirection(e),this}equals(e){return e.origin.equals(this.origin)&&e.direction.equals(this.direction)}clone(){return new this.constructor().copy(this)}},ft=class n{constructor(e,t,i,s,r,o,a,l,c,u,f,p,m,g,v,d){n.prototype.isMatrix4=!0,this.elements=[1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1],e!==void 0&&this.set(e,t,i,s,r,o,a,l,c,u,f,p,m,g,v,d)}set(e,t,i,s,r,o,a,l,c,u,f,p,m,g,v,d){let h=this.elements;return h[0]=e,h[4]=t,h[8]=i,h[12]=s,h[1]=r,h[5]=o,h[9]=a,h[13]=l,h[2]=c,h[6]=u,h[10]=f,h[14]=p,h[3]=m,h[7]=g,h[11]=v,h[15]=d,this}identity(){return this.set(1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1),this}clone(){return new n().fromArray(this.elements)}copy(e){let t=this.elements,i=e.elements;return t[0]=i[0],t[1]=i[1],t[2]=i[2],t[3]=i[3],t[4]=i[4],t[5]=i[5],t[6]=i[6],t[7]=i[7],t[8]=i[8],t[9]=i[9],t[10]=i[10],t[11]=i[11],t[12]=i[12],t[13]=i[13],t[14]=i[14],t[15]=i[15],this}copyPosition(e){let t=this.elements,i=e.elements;return t[12]=i[12],t[13]=i[13],t[14]=i[14],this}setFromMatrix3(e){let t=e.elements;return this.set(t[0],t[3],t[6],0,t[1],t[4],t[7],0,t[2],t[5],t[8],0,0,0,0,1),this}extractBasis(e,t,i){return e.setFromMatrixColumn(this,0),t.setFromMatrixColumn(this,1),i.setFromMatrixColumn(this,2),this}makeBasis(e,t,i){return this.set(e.x,t.x,i.x,0,e.y,t.y,i.y,0,e.z,t.z,i.z,0,0,0,0,1),this}extractRotation(e){let t=this.elements,i=e.elements,s=1/Ci.setFromMatrixColumn(e,0).length(),r=1/Ci.setFromMatrixColumn(e,1).length(),o=1/Ci.setFromMatrixColumn(e,2).length();return t[0]=i[0]*s,t[1]=i[1]*s,t[2]=i[2]*s,t[3]=0,t[4]=i[4]*r,t[5]=i[5]*r,t[6]=i[6]*r,t[7]=0,t[8]=i[8]*o,t[9]=i[9]*o,t[10]=i[10]*o,t[11]=0,t[12]=0,t[13]=0,t[14]=0,t[15]=1,this}makeRotationFromEuler(e){let t=this.elements,i=e.x,s=e.y,r=e.z,o=Math.cos(i),a=Math.sin(i),l=Math.cos(s),c=Math.sin(s),u=Math.cos(r),f=Math.sin(r);if(e.order==="XYZ"){let p=o*u,m=o*f,g=a*u,v=a*f;t[0]=l*u,t[4]=-l*f,t[8]=c,t[1]=m+g*c,t[5]=p-v*c,t[9]=-a*l,t[2]=v-p*c,t[6]=g+m*c,t[10]=o*l}else if(e.order==="YXZ"){let p=l*u,m=l*f,g=c*u,v=c*f;t[0]=p+v*a,t[4]=g*a-m,t[8]=o*c,t[1]=o*f,t[5]=o*u,t[9]=-a,t[2]=m*a-g,t[6]=v+p*a,t[10]=o*l}else if(e.order==="ZXY"){let p=l*u,m=l*f,g=c*u,v=c*f;t[0]=p-v*a,t[4]=-o*f,t[8]=g+m*a,t[1]=m+g*a,t[5]=o*u,t[9]=v-p*a,t[2]=-o*c,t[6]=a,t[10]=o*l}else if(e.order==="ZYX"){let p=o*u,m=o*f,g=a*u,v=a*f;t[0]=l*u,t[4]=g*c-m,t[8]=p*c+v,t[1]=l*f,t[5]=v*c+p,t[9]=m*c-g,t[2]=-c,t[6]=a*l,t[10]=o*l}else if(e.order==="YZX"){let p=o*l,m=o*c,g=a*l,v=a*c;t[0]=l*u,t[4]=v-p*f,t[8]=g*f+m,t[1]=f,t[5]=o*u,t[9]=-a*u,t[2]=-c*u,t[6]=m*f+g,t[10]=p-v*f}else if(e.order==="XZY"){let p=o*l,m=o*c,g=a*l,v=a*c;t[0]=l*u,t[4]=-f,t[8]=c*u,t[1]=p*f+v,t[5]=o*u,t[9]=m*f-g,t[2]=g*f-m,t[6]=a*u,t[10]=v*f+p}return t[3]=0,t[7]=0,t[11]=0,t[12]=0,t[13]=0,t[14]=0,t[15]=1,this}makeRotationFromQuaternion(e){return this.compose(jh,e,Yh)}lookAt(e,t,i){let s=this.elements;return Nt.subVectors(e,t),Nt.lengthSq()===0&&(Nt.z=1),Nt.normalize(),Un.crossVectors(i,Nt),Un.lengthSq()===0&&(Math.abs(i.z)===1?Nt.x+=1e-4:Nt.z+=1e-4,Nt.normalize(),Un.crossVectors(i,Nt)),Un.normalize(),Ks.crossVectors(Nt,Un),s[0]=Un.x,s[4]=Ks.x,s[8]=Nt.x,s[1]=Un.y,s[5]=Ks.y,s[9]=Nt.y,s[2]=Un.z,s[6]=Ks.z,s[10]=Nt.z,this}multiply(e){return this.multiplyMatrices(this,e)}premultiply(e){return this.multiplyMatrices(e,this)}multiplyMatrices(e,t){let i=e.elements,s=t.elements,r=this.elements,o=i[0],a=i[4],l=i[8],c=i[12],u=i[1],f=i[5],p=i[9],m=i[13],g=i[2],v=i[6],d=i[10],h=i[14],S=i[3],w=i[7],_=i[11],T=i[15],A=s[0],C=s[4],D=s[8],M=s[12],x=s[1],P=s[5],O=s[9],z=s[13],V=s[2],X=s[6],U=s[10],q=s[14],R=s[3],j=s[7],re=s[11],ve=s[15];return r[0]=o*A+a*x+l*V+c*R,r[4]=o*C+a*P+l*X+c*j,r[8]=o*D+a*O+l*U+c*re,r[12]=o*M+a*z+l*q+c*ve,r[1]=u*A+f*x+p*V+m*R,r[5]=u*C+f*P+p*X+m*j,r[9]=u*D+f*O+p*U+m*re,r[13]=u*M+f*z+p*q+m*ve,r[2]=g*A+v*x+d*V+h*R,r[6]=g*C+v*P+d*X+h*j,r[10]=g*D+v*O+d*U+h*re,r[14]=g*M+v*z+d*q+h*ve,r[3]=S*A+w*x+_*V+T*R,r[7]=S*C+w*P+_*X+T*j,r[11]=S*D+w*O+_*U+T*re,r[15]=S*M+w*z+_*q+T*ve,this}multiplyScalar(e){let t=this.elements;return t[0]*=e,t[4]*=e,t[8]*=e,t[12]*=e,t[1]*=e,t[5]*=e,t[9]*=e,t[13]*=e,t[2]*=e,t[6]*=e,t[10]*=e,t[14]*=e,t[3]*=e,t[7]*=e,t[11]*=e,t[15]*=e,this}determinant(){let e=this.elements,t=e[0],i=e[4],s=e[8],r=e[12],o=e[1],a=e[5],l=e[9],c=e[13],u=e[2],f=e[6],p=e[10],m=e[14],g=e[3],v=e[7],d=e[11],h=e[15];return g*(+r*l*f-s*c*f-r*a*p+i*c*p+s*a*m-i*l*m)+v*(+t*l*m-t*c*p+r*o*p-s*o*m+s*c*u-r*l*u)+d*(+t*c*f-t*a*m-r*o*f+i*o*m+r*a*u-i*c*u)+h*(-s*a*u-t*l*f+t*a*p+s*o*f-i*o*p+i*l*u)}transpose(){let e=this.elements,t;return t=e[1],e[1]=e[4],e[4]=t,t=e[2],e[2]=e[8],e[8]=t,t=e[6],e[6]=e[9],e[9]=t,t=e[3],e[3]=e[12],e[12]=t,t=e[7],e[7]=e[13],e[13]=t,t=e[11],e[11]=e[14],e[14]=t,this}setPosition(e,t,i){let s=this.elements;return e.isVector3?(s[12]=e.x,s[13]=e.y,s[14]=e.z):(s[12]=e,s[13]=t,s[14]=i),this}invert(){let e=this.elements,t=e[0],i=e[1],s=e[2],r=e[3],o=e[4],a=e[5],l=e[6],c=e[7],u=e[8],f=e[9],p=e[10],m=e[11],g=e[12],v=e[13],d=e[14],h=e[15],S=f*d*c-v*p*c+v*l*m-a*d*m-f*l*h+a*p*h,w=g*p*c-u*d*c-g*l*m+o*d*m+u*l*h-o*p*h,_=u*v*c-g*f*c+g*a*m-o*v*m-u*a*h+o*f*h,T=g*f*l-u*v*l-g*a*p+o*v*p+u*a*d-o*f*d,A=t*S+i*w+s*_+r*T;if(A===0)return this.set(0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0);let C=1/A;return e[0]=S*C,e[1]=(v*p*r-f*d*r-v*s*m+i*d*m+f*s*h-i*p*h)*C,e[2]=(a*d*r-v*l*r+v*s*c-i*d*c-a*s*h+i*l*h)*C,e[3]=(f*l*r-a*p*r-f*s*c+i*p*c+a*s*m-i*l*m)*C,e[4]=w*C,e[5]=(u*d*r-g*p*r+g*s*m-t*d*m-u*s*h+t*p*h)*C,e[6]=(g*l*r-o*d*r-g*s*c+t*d*c+o*s*h-t*l*h)*C,e[7]=(o*p*r-u*l*r+u*s*c-t*p*c-o*s*m+t*l*m)*C,e[8]=_*C,e[9]=(g*f*r-u*v*r-g*i*m+t*v*m+u*i*h-t*f*h)*C,e[10]=(o*v*r-g*a*r+g*i*c-t*v*c-o*i*h+t*a*h)*C,e[11]=(u*a*r-o*f*r-u*i*c+t*f*c+o*i*m-t*a*m)*C,e[12]=T*C,e[13]=(u*v*s-g*f*s+g*i*p-t*v*p-u*i*d+t*f*d)*C,e[14]=(g*a*s-o*v*s-g*i*l+t*v*l+o*i*d-t*a*d)*C,e[15]=(o*f*s-u*a*s+u*i*l-t*f*l-o*i*p+t*a*p)*C,this}scale(e){let t=this.elements,i=e.x,s=e.y,r=e.z;return t[0]*=i,t[4]*=s,t[8]*=r,t[1]*=i,t[5]*=s,t[9]*=r,t[2]*=i,t[6]*=s,t[10]*=r,t[3]*=i,t[7]*=s,t[11]*=r,this}getMaxScaleOnAxis(){let e=this.elements,t=e[0]*e[0]+e[1]*e[1]+e[2]*e[2],i=e[4]*e[4]+e[5]*e[5]+e[6]*e[6],s=e[8]*e[8]+e[9]*e[9]+e[10]*e[10];return Math.sqrt(Math.max(t,i,s))}makeTranslation(e,t,i){return e.isVector3?this.set(1,0,0,e.x,0,1,0,e.y,0,0,1,e.z,0,0,0,1):this.set(1,0,0,e,0,1,0,t,0,0,1,i,0,0,0,1),this}makeRotationX(e){let t=Math.cos(e),i=Math.sin(e);return this.set(1,0,0,0,0,t,-i,0,0,i,t,0,0,0,0,1),this}makeRotationY(e){let t=Math.cos(e),i=Math.sin(e);return this.set(t,0,i,0,0,1,0,0,-i,0,t,0,0,0,0,1),this}makeRotationZ(e){let t=Math.cos(e),i=Math.sin(e);return this.set(t,-i,0,0,i,t,0,0,0,0,1,0,0,0,0,1),this}makeRotationAxis(e,t){let i=Math.cos(t),s=Math.sin(t),r=1-i,o=e.x,a=e.y,l=e.z,c=r*o,u=r*a;return this.set(c*o+i,c*a-s*l,c*l+s*a,0,c*a+s*l,u*a+i,u*l-s*o,0,c*l-s*a,u*l+s*o,r*l*l+i,0,0,0,0,1),this}makeScale(e,t,i){return this.set(e,0,0,0,0,t,0,0,0,0,i,0,0,0,0,1),this}makeShear(e,t,i,s,r,o){return this.set(1,i,r,0,e,1,o,0,t,s,1,0,0,0,0,1),this}compose(e,t,i){let s=this.elements,r=t._x,o=t._y,a=t._z,l=t._w,c=r+r,u=o+o,f=a+a,p=r*c,m=r*u,g=r*f,v=o*u,d=o*f,h=a*f,S=l*c,w=l*u,_=l*f,T=i.x,A=i.y,C=i.z;return s[0]=(1-(v+h))*T,s[1]=(m+_)*T,s[2]=(g-w)*T,s[3]=0,s[4]=(m-_)*A,s[5]=(1-(p+h))*A,s[6]=(d+S)*A,s[7]=0,s[8]=(g+w)*C,s[9]=(d-S)*C,s[10]=(1-(p+v))*C,s[11]=0,s[12]=e.x,s[13]=e.y,s[14]=e.z,s[15]=1,this}decompose(e,t,i){let s=this.elements,r=Ci.set(s[0],s[1],s[2]).length(),o=Ci.set(s[4],s[5],s[6]).length(),a=Ci.set(s[8],s[9],s[10]).length();this.determinant()<0&&(r=-r),e.x=s[12],e.y=s[13],e.z=s[14],$t.copy(this);let c=1/r,u=1/o,f=1/a;return $t.elements[0]*=c,$t.elements[1]*=c,$t.elements[2]*=c,$t.elements[4]*=u,$t.elements[5]*=u,$t.elements[6]*=u,$t.elements[8]*=f,$t.elements[9]*=f,$t.elements[10]*=f,t.setFromRotationMatrix($t),i.x=r,i.y=o,i.z=a,this}makePerspective(e,t,i,s,r,o,a=Qt,l=!1){let c=this.elements,u=2*r/(t-e),f=2*r/(i-s),p=(t+e)/(t-e),m=(i+s)/(i-s),g,v;if(l)g=r/(o-r),v=o*r/(o-r);else if(a===Qt)g=-(o+r)/(o-r),v=-2*o*r/(o-r);else if(a===us)g=-o/(o-r),v=-o*r/(o-r);else throw new Error("THREE.Matrix4.makePerspective(): Invalid coordinate system: "+a);return c[0]=u,c[4]=0,c[8]=p,c[12]=0,c[1]=0,c[5]=f,c[9]=m,c[13]=0,c[2]=0,c[6]=0,c[10]=g,c[14]=v,c[3]=0,c[7]=0,c[11]=-1,c[15]=0,this}makeOrthographic(e,t,i,s,r,o,a=Qt,l=!1){let c=this.elements,u=2/(t-e),f=2/(i-s),p=-(t+e)/(t-e),m=-(i+s)/(i-s),g,v;if(l)g=1/(o-r),v=o/(o-r);else if(a===Qt)g=-2/(o-r),v=-(o+r)/(o-r);else if(a===us)g=-1/(o-r),v=-r/(o-r);else throw new Error("THREE.Matrix4.makeOrthographic(): Invalid coordinate system: "+a);return c[0]=u,c[4]=0,c[8]=0,c[12]=p,c[1]=0,c[5]=f,c[9]=0,c[13]=m,c[2]=0,c[6]=0,c[10]=g,c[14]=v,c[3]=0,c[7]=0,c[11]=0,c[15]=1,this}equals(e){let t=this.elements,i=e.elements;for(let s=0;s<16;s++)if(t[s]!==i[s])return!1;return!0}fromArray(e,t=0){for(let i=0;i<16;i++)this.elements[i]=e[i+t];return this}toArray(e=[],t=0){let i=this.elements;return e[t]=i[0],e[t+1]=i[1],e[t+2]=i[2],e[t+3]=i[3],e[t+4]=i[4],e[t+5]=i[5],e[t+6]=i[6],e[t+7]=i[7],e[t+8]=i[8],e[t+9]=i[9],e[t+10]=i[10],e[t+11]=i[11],e[t+12]=i[12],e[t+13]=i[13],e[t+14]=i[14],e[t+15]=i[15],e}},Ci=new k,$t=new ft,jh=new k(0,0,0),Yh=new k(1,1,1),Un=new k,Ks=new k,Nt=new k,ic=new ft,sc=new wn,an=class n{constructor(e=0,t=0,i=0,s=n.DEFAULT_ORDER){this.isEuler=!0,this._x=e,this._y=t,this._z=i,this._order=s}get x(){return this._x}set x(e){this._x=e,this._onChangeCallback()}get y(){return this._y}set y(e){this._y=e,this._onChangeCallback()}get z(){return this._z}set z(e){this._z=e,this._onChangeCallback()}get order(){return this._order}set order(e){this._order=e,this._onChangeCallback()}set(e,t,i,s=this._order){return this._x=e,this._y=t,this._z=i,this._order=s,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._order)}copy(e){return this._x=e._x,this._y=e._y,this._z=e._z,this._order=e._order,this._onChangeCallback(),this}setFromRotationMatrix(e,t=this._order,i=!0){let s=e.elements,r=s[0],o=s[4],a=s[8],l=s[1],c=s[5],u=s[9],f=s[2],p=s[6],m=s[10];switch(t){case"XYZ":this._y=Math.asin(We(a,-1,1)),Math.abs(a)<.9999999?(this._x=Math.atan2(-u,m),this._z=Math.atan2(-o,r)):(this._x=Math.atan2(p,c),this._z=0);break;case"YXZ":this._x=Math.asin(-We(u,-1,1)),Math.abs(u)<.9999999?(this._y=Math.atan2(a,m),this._z=Math.atan2(l,c)):(this._y=Math.atan2(-f,r),this._z=0);break;case"ZXY":this._x=Math.asin(We(p,-1,1)),Math.abs(p)<.9999999?(this._y=Math.atan2(-f,m),this._z=Math.atan2(-o,c)):(this._y=0,this._z=Math.atan2(l,r));break;case"ZYX":this._y=Math.asin(-We(f,-1,1)),Math.abs(f)<.9999999?(this._x=Math.atan2(p,m),this._z=Math.atan2(l,r)):(this._x=0,this._z=Math.atan2(-o,c));break;case"YZX":this._z=Math.asin(We(l,-1,1)),Math.abs(l)<.9999999?(this._x=Math.atan2(-u,c),this._y=Math.atan2(-f,r)):(this._x=0,this._y=Math.atan2(a,m));break;case"XZY":this._z=Math.asin(-We(o,-1,1)),Math.abs(o)<.9999999?(this._x=Math.atan2(p,c),this._y=Math.atan2(a,r)):(this._x=Math.atan2(-u,m),this._y=0);break;default:console.warn("THREE.Euler: .setFromRotationMatrix() encountered an unknown order: "+t)}return this._order=t,i===!0&&this._onChangeCallback(),this}setFromQuaternion(e,t,i){return ic.makeRotationFromQuaternion(e),this.setFromRotationMatrix(ic,t,i)}setFromVector3(e,t=this._order){return this.set(e.x,e.y,e.z,t)}reorder(e){return sc.setFromEuler(this),this.setFromQuaternion(sc,e)}equals(e){return e._x===this._x&&e._y===this._y&&e._z===this._z&&e._order===this._order}fromArray(e){return this._x=e[0],this._y=e[1],this._z=e[2],e[3]!==void 0&&(this._order=e[3]),this._onChangeCallback(),this}toArray(e=[],t=0){return e[t]=this._x,e[t+1]=this._y,e[t+2]=this._z,e[t+3]=this._order,e}_onChange(e){return this._onChangeCallback=e,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._order}};an.DEFAULT_ORDER="XYZ";var ps=class{constructor(){this.mask=1}set(e){this.mask=(1<<e|0)>>>0}enable(e){this.mask|=1<<e|0}enableAll(){this.mask=-1}toggle(e){this.mask^=1<<e|0}disable(e){this.mask&=~(1<<e|0)}disableAll(){this.mask=0}test(e){return(this.mask&e.mask)!==0}isEnabled(e){return(this.mask&(1<<e|0))!==0}},Zh=0,rc=new k,Ri=new wn,vn=new ft,Qs=new k,rs=new k,Jh=new k,$h=new wn,oc=new k(1,0,0),ac=new k(0,1,0),lc=new k(0,0,1),cc={type:"added"},Kh={type:"removed"},Ii={type:"childadded",child:null},_a={type:"childremoved",child:null},kt=class n extends Mn{constructor(){super(),this.isObject3D=!0,Object.defineProperty(this,"id",{value:Zh++}),this.uuid=Ns(),this.name="",this.type="Object3D",this.parent=null,this.children=[],this.up=n.DEFAULT_UP.clone();let e=new k,t=new an,i=new wn,s=new k(1,1,1);function r(){i.setFromEuler(t,!1)}function o(){t.setFromQuaternion(i,void 0,!1)}t._onChange(r),i._onChange(o),Object.defineProperties(this,{position:{configurable:!0,enumerable:!0,value:e},rotation:{configurable:!0,enumerable:!0,value:t},quaternion:{configurable:!0,enumerable:!0,value:i},scale:{configurable:!0,enumerable:!0,value:s},modelViewMatrix:{value:new ft},normalMatrix:{value:new ke}}),this.matrix=new ft,this.matrixWorld=new ft,this.matrixAutoUpdate=n.DEFAULT_MATRIX_AUTO_UPDATE,this.matrixWorldAutoUpdate=n.DEFAULT_MATRIX_WORLD_AUTO_UPDATE,this.matrixWorldNeedsUpdate=!1,this.layers=new ps,this.visible=!0,this.castShadow=!1,this.receiveShadow=!1,this.frustumCulled=!0,this.renderOrder=0,this.animations=[],this.customDepthMaterial=void 0,this.customDistanceMaterial=void 0,this.userData={}}onBeforeShadow(){}onAfterShadow(){}onBeforeRender(){}onAfterRender(){}applyMatrix4(e){this.matrixAutoUpdate&&this.updateMatrix(),this.matrix.premultiply(e),this.matrix.decompose(this.position,this.quaternion,this.scale)}applyQuaternion(e){return this.quaternion.premultiply(e),this}setRotationFromAxisAngle(e,t){this.quaternion.setFromAxisAngle(e,t)}setRotationFromEuler(e){this.quaternion.setFromEuler(e,!0)}setRotationFromMatrix(e){this.quaternion.setFromRotationMatrix(e)}setRotationFromQuaternion(e){this.quaternion.copy(e)}rotateOnAxis(e,t){return Ri.setFromAxisAngle(e,t),this.quaternion.multiply(Ri),this}rotateOnWorldAxis(e,t){return Ri.setFromAxisAngle(e,t),this.quaternion.premultiply(Ri),this}rotateX(e){return this.rotateOnAxis(oc,e)}rotateY(e){return this.rotateOnAxis(ac,e)}rotateZ(e){return this.rotateOnAxis(lc,e)}translateOnAxis(e,t){return rc.copy(e).applyQuaternion(this.quaternion),this.position.add(rc.multiplyScalar(t)),this}translateX(e){return this.translateOnAxis(oc,e)}translateY(e){return this.translateOnAxis(ac,e)}translateZ(e){return this.translateOnAxis(lc,e)}localToWorld(e){return this.updateWorldMatrix(!0,!1),e.applyMatrix4(this.matrixWorld)}worldToLocal(e){return this.updateWorldMatrix(!0,!1),e.applyMatrix4(vn.copy(this.matrixWorld).invert())}lookAt(e,t,i){e.isVector3?Qs.copy(e):Qs.set(e,t,i);let s=this.parent;this.updateWorldMatrix(!0,!1),rs.setFromMatrixPosition(this.matrixWorld),this.isCamera||this.isLight?vn.lookAt(rs,Qs,this.up):vn.lookAt(Qs,rs,this.up),this.quaternion.setFromRotationMatrix(vn),s&&(vn.extractRotation(s.matrixWorld),Ri.setFromRotationMatrix(vn),this.quaternion.premultiply(Ri.invert()))}add(e){if(arguments.length>1){for(let t=0;t<arguments.length;t++)this.add(arguments[t]);return this}return e===this?(console.error("THREE.Object3D.add: object can't be added as a child of itself.",e),this):(e&&e.isObject3D?(e.removeFromParent(),e.parent=this,this.children.push(e),e.dispatchEvent(cc),Ii.child=e,this.dispatchEvent(Ii),Ii.child=null):console.error("THREE.Object3D.add: object not an instance of THREE.Object3D.",e),this)}remove(e){if(arguments.length>1){for(let i=0;i<arguments.length;i++)this.remove(arguments[i]);return this}let t=this.children.indexOf(e);return t!==-1&&(e.parent=null,this.children.splice(t,1),e.dispatchEvent(Kh),_a.child=e,this.dispatchEvent(_a),_a.child=null),this}removeFromParent(){let e=this.parent;return e!==null&&e.remove(this),this}clear(){return this.remove(...this.children)}attach(e){return this.updateWorldMatrix(!0,!1),vn.copy(this.matrixWorld).invert(),e.parent!==null&&(e.parent.updateWorldMatrix(!0,!1),vn.multiply(e.parent.matrixWorld)),e.applyMatrix4(vn),e.removeFromParent(),e.parent=this,this.children.push(e),e.updateWorldMatrix(!1,!0),e.dispatchEvent(cc),Ii.child=e,this.dispatchEvent(Ii),Ii.child=null,this}getObjectById(e){return this.getObjectByProperty("id",e)}getObjectByName(e){return this.getObjectByProperty("name",e)}getObjectByProperty(e,t){if(this[e]===t)return this;for(let i=0,s=this.children.length;i<s;i++){let o=this.children[i].getObjectByProperty(e,t);if(o!==void 0)return o}}getObjectsByProperty(e,t,i=[]){this[e]===t&&i.push(this);let s=this.children;for(let r=0,o=s.length;r<o;r++)s[r].getObjectsByProperty(e,t,i);return i}getWorldPosition(e){return this.updateWorldMatrix(!0,!1),e.setFromMatrixPosition(this.matrixWorld)}getWorldQuaternion(e){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(rs,e,Jh),e}getWorldScale(e){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(rs,$h,e),e}getWorldDirection(e){this.updateWorldMatrix(!0,!1);let t=this.matrixWorld.elements;return e.set(t[8],t[9],t[10]).normalize()}raycast(){}traverse(e){e(this);let t=this.children;for(let i=0,s=t.length;i<s;i++)t[i].traverse(e)}traverseVisible(e){if(this.visible===!1)return;e(this);let t=this.children;for(let i=0,s=t.length;i<s;i++)t[i].traverseVisible(e)}traverseAncestors(e){let t=this.parent;t!==null&&(e(t),t.traverseAncestors(e))}updateMatrix(){this.matrix.compose(this.position,this.quaternion,this.scale),this.matrixWorldNeedsUpdate=!0}updateMatrixWorld(e){this.matrixAutoUpdate&&this.updateMatrix(),(this.matrixWorldNeedsUpdate||e)&&(this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),this.matrixWorldNeedsUpdate=!1,e=!0);let t=this.children;for(let i=0,s=t.length;i<s;i++)t[i].updateMatrixWorld(e)}updateWorldMatrix(e,t){let i=this.parent;if(e===!0&&i!==null&&i.updateWorldMatrix(!0,!1),this.matrixAutoUpdate&&this.updateMatrix(),this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),t===!0){let s=this.children;for(let r=0,o=s.length;r<o;r++)s[r].updateWorldMatrix(!1,!0)}}toJSON(e){let t=e===void 0||typeof e=="string",i={};t&&(e={geometries:{},materials:{},textures:{},images:{},shapes:{},skeletons:{},animations:{},nodes:{}},i.metadata={version:4.7,type:"Object",generator:"Object3D.toJSON"});let s={};s.uuid=this.uuid,s.type=this.type,this.name!==""&&(s.name=this.name),this.castShadow===!0&&(s.castShadow=!0),this.receiveShadow===!0&&(s.receiveShadow=!0),this.visible===!1&&(s.visible=!1),this.frustumCulled===!1&&(s.frustumCulled=!1),this.renderOrder!==0&&(s.renderOrder=this.renderOrder),Object.keys(this.userData).length>0&&(s.userData=this.userData),s.layers=this.layers.mask,s.matrix=this.matrix.toArray(),s.up=this.up.toArray(),this.matrixAutoUpdate===!1&&(s.matrixAutoUpdate=!1),this.isInstancedMesh&&(s.type="InstancedMesh",s.count=this.count,s.instanceMatrix=this.instanceMatrix.toJSON(),this.instanceColor!==null&&(s.instanceColor=this.instanceColor.toJSON())),this.isBatchedMesh&&(s.type="BatchedMesh",s.perObjectFrustumCulled=this.perObjectFrustumCulled,s.sortObjects=this.sortObjects,s.drawRanges=this._drawRanges,s.reservedRanges=this._reservedRanges,s.geometryInfo=this._geometryInfo.map(a=>({...a,boundingBox:a.boundingBox?a.boundingBox.toJSON():void 0,boundingSphere:a.boundingSphere?a.boundingSphere.toJSON():void 0})),s.instanceInfo=this._instanceInfo.map(a=>({...a})),s.availableInstanceIds=this._availableInstanceIds.slice(),s.availableGeometryIds=this._availableGeometryIds.slice(),s.nextIndexStart=this._nextIndexStart,s.nextVertexStart=this._nextVertexStart,s.geometryCount=this._geometryCount,s.maxInstanceCount=this._maxInstanceCount,s.maxVertexCount=this._maxVertexCount,s.maxIndexCount=this._maxIndexCount,s.geometryInitialized=this._geometryInitialized,s.matricesTexture=this._matricesTexture.toJSON(e),s.indirectTexture=this._indirectTexture.toJSON(e),this._colorsTexture!==null&&(s.colorsTexture=this._colorsTexture.toJSON(e)),this.boundingSphere!==null&&(s.boundingSphere=this.boundingSphere.toJSON()),this.boundingBox!==null&&(s.boundingBox=this.boundingBox.toJSON()));function r(a,l){return a[l.uuid]===void 0&&(a[l.uuid]=l.toJSON(e)),l.uuid}if(this.isScene)this.background&&(this.background.isColor?s.background=this.background.toJSON():this.background.isTexture&&(s.background=this.background.toJSON(e).uuid)),this.environment&&this.environment.isTexture&&this.environment.isRenderTargetTexture!==!0&&(s.environment=this.environment.toJSON(e).uuid);else if(this.isMesh||this.isLine||this.isPoints){s.geometry=r(e.geometries,this.geometry);let a=this.geometry.parameters;if(a!==void 0&&a.shapes!==void 0){let l=a.shapes;if(Array.isArray(l))for(let c=0,u=l.length;c<u;c++){let f=l[c];r(e.shapes,f)}else r(e.shapes,l)}}if(this.isSkinnedMesh&&(s.bindMode=this.bindMode,s.bindMatrix=this.bindMatrix.toArray(),this.skeleton!==void 0&&(r(e.skeletons,this.skeleton),s.skeleton=this.skeleton.uuid)),this.material!==void 0)if(Array.isArray(this.material)){let a=[];for(let l=0,c=this.material.length;l<c;l++)a.push(r(e.materials,this.material[l]));s.material=a}else s.material=r(e.materials,this.material);if(this.children.length>0){s.children=[];for(let a=0;a<this.children.length;a++)s.children.push(this.children[a].toJSON(e).object)}if(this.animations.length>0){s.animations=[];for(let a=0;a<this.animations.length;a++){let l=this.animations[a];s.animations.push(r(e.animations,l))}}if(t){let a=o(e.geometries),l=o(e.materials),c=o(e.textures),u=o(e.images),f=o(e.shapes),p=o(e.skeletons),m=o(e.animations),g=o(e.nodes);a.length>0&&(i.geometries=a),l.length>0&&(i.materials=l),c.length>0&&(i.textures=c),u.length>0&&(i.images=u),f.length>0&&(i.shapes=f),p.length>0&&(i.skeletons=p),m.length>0&&(i.animations=m),g.length>0&&(i.nodes=g)}return i.object=s,i;function o(a){let l=[];for(let c in a){let u=a[c];delete u.metadata,l.push(u)}return l}}clone(e){return new this.constructor().copy(this,e)}copy(e,t=!0){if(this.name=e.name,this.up.copy(e.up),this.position.copy(e.position),this.rotation.order=e.rotation.order,this.quaternion.copy(e.quaternion),this.scale.copy(e.scale),this.matrix.copy(e.matrix),this.matrixWorld.copy(e.matrixWorld),this.matrixAutoUpdate=e.matrixAutoUpdate,this.matrixWorldAutoUpdate=e.matrixWorldAutoUpdate,this.matrixWorldNeedsUpdate=e.matrixWorldNeedsUpdate,this.layers.mask=e.layers.mask,this.visible=e.visible,this.castShadow=e.castShadow,this.receiveShadow=e.receiveShadow,this.frustumCulled=e.frustumCulled,this.renderOrder=e.renderOrder,this.animations=e.animations.slice(),this.userData=JSON.parse(JSON.stringify(e.userData)),t===!0)for(let i=0;i<e.children.length;i++){let s=e.children[i];this.add(s.clone())}return this}};kt.DEFAULT_UP=new k(0,1,0);kt.DEFAULT_MATRIX_AUTO_UPDATE=!0;kt.DEFAULT_MATRIX_WORLD_AUTO_UPDATE=!0;var Kt=new k,yn=new k,xa=new k,_n=new k,Pi=new k,Li=new k,uc=new k,ba=new k,Sa=new k,Ma=new k,wa=new ht,Ea=new ht,Ta=new ht,Bn=class n{constructor(e=new k,t=new k,i=new k){this.a=e,this.b=t,this.c=i}static getNormal(e,t,i,s){s.subVectors(i,t),Kt.subVectors(e,t),s.cross(Kt);let r=s.lengthSq();return r>0?s.multiplyScalar(1/Math.sqrt(r)):s.set(0,0,0)}static getBarycoord(e,t,i,s,r){Kt.subVectors(s,t),yn.subVectors(i,t),xa.subVectors(e,t);let o=Kt.dot(Kt),a=Kt.dot(yn),l=Kt.dot(xa),c=yn.dot(yn),u=yn.dot(xa),f=o*c-a*a;if(f===0)return r.set(0,0,0),null;let p=1/f,m=(c*l-a*u)*p,g=(o*u-a*l)*p;return r.set(1-m-g,g,m)}static containsPoint(e,t,i,s){return this.getBarycoord(e,t,i,s,_n)===null?!1:_n.x>=0&&_n.y>=0&&_n.x+_n.y<=1}static getInterpolation(e,t,i,s,r,o,a,l){return this.getBarycoord(e,t,i,s,_n)===null?(l.x=0,l.y=0,"z"in l&&(l.z=0),"w"in l&&(l.w=0),null):(l.setScalar(0),l.addScaledVector(r,_n.x),l.addScaledVector(o,_n.y),l.addScaledVector(a,_n.z),l)}static getInterpolatedAttribute(e,t,i,s,r,o){return wa.setScalar(0),Ea.setScalar(0),Ta.setScalar(0),wa.fromBufferAttribute(e,t),Ea.fromBufferAttribute(e,i),Ta.fromBufferAttribute(e,s),o.setScalar(0),o.addScaledVector(wa,r.x),o.addScaledVector(Ea,r.y),o.addScaledVector(Ta,r.z),o}static isFrontFacing(e,t,i,s){return Kt.subVectors(i,t),yn.subVectors(e,t),Kt.cross(yn).dot(s)<0}set(e,t,i){return this.a.copy(e),this.b.copy(t),this.c.copy(i),this}setFromPointsAndIndices(e,t,i,s){return this.a.copy(e[t]),this.b.copy(e[i]),this.c.copy(e[s]),this}setFromAttributeAndIndices(e,t,i,s){return this.a.fromBufferAttribute(e,t),this.b.fromBufferAttribute(e,i),this.c.fromBufferAttribute(e,s),this}clone(){return new this.constructor().copy(this)}copy(e){return this.a.copy(e.a),this.b.copy(e.b),this.c.copy(e.c),this}getArea(){return Kt.subVectors(this.c,this.b),yn.subVectors(this.a,this.b),Kt.cross(yn).length()*.5}getMidpoint(e){return e.addVectors(this.a,this.b).add(this.c).multiplyScalar(1/3)}getNormal(e){return n.getNormal(this.a,this.b,this.c,e)}getPlane(e){return e.setFromCoplanarPoints(this.a,this.b,this.c)}getBarycoord(e,t){return n.getBarycoord(e,this.a,this.b,this.c,t)}getInterpolation(e,t,i,s,r){return n.getInterpolation(e,this.a,this.b,this.c,t,i,s,r)}containsPoint(e){return n.containsPoint(e,this.a,this.b,this.c)}isFrontFacing(e){return n.isFrontFacing(this.a,this.b,this.c,e)}intersectsBox(e){return e.intersectsTriangle(this)}closestPointToPoint(e,t){let i=this.a,s=this.b,r=this.c,o,a;Pi.subVectors(s,i),Li.subVectors(r,i),ba.subVectors(e,i);let l=Pi.dot(ba),c=Li.dot(ba);if(l<=0&&c<=0)return t.copy(i);Sa.subVectors(e,s);let u=Pi.dot(Sa),f=Li.dot(Sa);if(u>=0&&f<=u)return t.copy(s);let p=l*f-u*c;if(p<=0&&l>=0&&u<=0)return o=l/(l-u),t.copy(i).addScaledVector(Pi,o);Ma.subVectors(e,r);let m=Pi.dot(Ma),g=Li.dot(Ma);if(g>=0&&m<=g)return t.copy(r);let v=m*c-l*g;if(v<=0&&c>=0&&g<=0)return a=c/(c-g),t.copy(i).addScaledVector(Li,a);let d=u*g-m*f;if(d<=0&&f-u>=0&&m-g>=0)return uc.subVectors(r,s),a=(f-u)/(f-u+(m-g)),t.copy(s).addScaledVector(uc,a);let h=1/(d+v+p);return o=v*h,a=p*h,t.copy(i).addScaledVector(Pi,o).addScaledVector(Li,a)}equals(e){return e.a.equals(this.a)&&e.b.equals(this.b)&&e.c.equals(this.c)}},uu={aliceblue:15792383,antiquewhite:16444375,aqua:65535,aquamarine:8388564,azure:15794175,beige:16119260,bisque:16770244,black:0,blanchedalmond:16772045,blue:255,blueviolet:9055202,brown:10824234,burlywood:14596231,cadetblue:6266528,chartreuse:8388352,chocolate:13789470,coral:16744272,cornflowerblue:6591981,cornsilk:16775388,crimson:14423100,cyan:65535,darkblue:139,darkcyan:35723,darkgoldenrod:12092939,darkgray:11119017,darkgreen:25600,darkgrey:11119017,darkkhaki:12433259,darkmagenta:9109643,darkolivegreen:5597999,darkorange:16747520,darkorchid:10040012,darkred:9109504,darksalmon:15308410,darkseagreen:9419919,darkslateblue:4734347,darkslategray:3100495,darkslategrey:3100495,darkturquoise:52945,darkviolet:9699539,deeppink:16716947,deepskyblue:49151,dimgray:6908265,dimgrey:6908265,dodgerblue:2003199,firebrick:11674146,floralwhite:16775920,forestgreen:2263842,fuchsia:16711935,gainsboro:14474460,ghostwhite:16316671,gold:16766720,goldenrod:14329120,gray:8421504,green:32768,greenyellow:11403055,grey:8421504,honeydew:15794160,hotpink:16738740,indianred:13458524,indigo:4915330,ivory:16777200,khaki:15787660,lavender:15132410,lavenderblush:16773365,lawngreen:8190976,lemonchiffon:16775885,lightblue:11393254,lightcoral:15761536,lightcyan:14745599,lightgoldenrodyellow:16448210,lightgray:13882323,lightgreen:9498256,lightgrey:13882323,lightpink:16758465,lightsalmon:16752762,lightseagreen:2142890,lightskyblue:8900346,lightslategray:7833753,lightslategrey:7833753,lightsteelblue:11584734,lightyellow:16777184,lime:65280,limegreen:3329330,linen:16445670,magenta:16711935,maroon:8388608,mediumaquamarine:6737322,mediumblue:205,mediumorchid:12211667,mediumpurple:9662683,mediumseagreen:3978097,mediumslateblue:8087790,mediumspringgreen:64154,mediumturquoise:4772300,mediumvioletred:13047173,midnightblue:1644912,mintcream:16121850,mistyrose:16770273,moccasin:16770229,navajowhite:16768685,navy:128,oldlace:16643558,olive:8421376,olivedrab:7048739,orange:16753920,orangered:16729344,orchid:14315734,palegoldenrod:15657130,palegreen:10025880,paleturquoise:11529966,palevioletred:14381203,papayawhip:16773077,peachpuff:16767673,peru:13468991,pink:16761035,plum:14524637,powderblue:11591910,purple:8388736,rebeccapurple:6697881,red:16711680,rosybrown:12357519,royalblue:4286945,saddlebrown:9127187,salmon:16416882,sandybrown:16032864,seagreen:3050327,seashell:16774638,sienna:10506797,silver:12632256,skyblue:8900331,slateblue:6970061,slategray:7372944,slategrey:7372944,snow:16775930,springgreen:65407,steelblue:4620980,tan:13808780,teal:32896,thistle:14204888,tomato:16737095,turquoise:4251856,violet:15631086,wheat:16113331,white:16777215,whitesmoke:16119285,yellow:16776960,yellowgreen:10145074},Fn={h:0,s:0,l:0},er={h:0,s:0,l:0};function Aa(n,e,t){return t<0&&(t+=1),t>1&&(t-=1),t<1/6?n+(e-n)*6*t:t<1/2?e:t<2/3?n+(e-n)*6*(2/3-t):n}var He=class{constructor(e,t,i){return this.isColor=!0,this.r=1,this.g=1,this.b=1,this.set(e,t,i)}set(e,t,i){if(t===void 0&&i===void 0){let s=e;s&&s.isColor?this.copy(s):typeof s=="number"?this.setHex(s):typeof s=="string"&&this.setStyle(s)}else this.setRGB(e,t,i);return this}setScalar(e){return this.r=e,this.g=e,this.b=e,this}setHex(e,t=Ft){return e=Math.floor(e),this.r=(e>>16&255)/255,this.g=(e>>8&255)/255,this.b=(e&255)/255,je.colorSpaceToWorking(this,t),this}setRGB(e,t,i,s=je.workingColorSpace){return this.r=e,this.g=t,this.b=i,je.colorSpaceToWorking(this,s),this}setHSL(e,t,i,s=je.workingColorSpace){if(e=Hh(e,1),t=We(t,0,1),i=We(i,0,1),t===0)this.r=this.g=this.b=i;else{let r=i<=.5?i*(1+t):i+t-i*t,o=2*i-r;this.r=Aa(o,r,e+1/3),this.g=Aa(o,r,e),this.b=Aa(o,r,e-1/3)}return je.colorSpaceToWorking(this,s),this}setStyle(e,t=Ft){function i(r){r!==void 0&&parseFloat(r)<1&&console.warn("THREE.Color: Alpha component of "+e+" will be ignored.")}let s;if(s=/^(\w+)\(([^\)]*)\)/.exec(e)){let r,o=s[1],a=s[2];switch(o){case"rgb":case"rgba":if(r=/^\s*(\d+)\s*,\s*(\d+)\s*,\s*(\d+)\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(a))return i(r[4]),this.setRGB(Math.min(255,parseInt(r[1],10))/255,Math.min(255,parseInt(r[2],10))/255,Math.min(255,parseInt(r[3],10))/255,t);if(r=/^\s*(\d+)\%\s*,\s*(\d+)\%\s*,\s*(\d+)\%\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(a))return i(r[4]),this.setRGB(Math.min(100,parseInt(r[1],10))/100,Math.min(100,parseInt(r[2],10))/100,Math.min(100,parseInt(r[3],10))/100,t);break;case"hsl":case"hsla":if(r=/^\s*(\d*\.?\d+)\s*,\s*(\d*\.?\d+)\%\s*,\s*(\d*\.?\d+)\%\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(a))return i(r[4]),this.setHSL(parseFloat(r[1])/360,parseFloat(r[2])/100,parseFloat(r[3])/100,t);break;default:console.warn("THREE.Color: Unknown color model "+e)}}else if(s=/^\#([A-Fa-f\d]+)$/.exec(e)){let r=s[1],o=r.length;if(o===3)return this.setRGB(parseInt(r.charAt(0),16)/15,parseInt(r.charAt(1),16)/15,parseInt(r.charAt(2),16)/15,t);if(o===6)return this.setHex(parseInt(r,16),t);console.warn("THREE.Color: Invalid hex color "+e)}else if(e&&e.length>0)return this.setColorName(e,t);return this}setColorName(e,t=Ft){let i=uu[e.toLowerCase()];return i!==void 0?this.setHex(i,t):console.warn("THREE.Color: Unknown color "+e),this}clone(){return new this.constructor(this.r,this.g,this.b)}copy(e){return this.r=e.r,this.g=e.g,this.b=e.b,this}copySRGBToLinear(e){return this.r=bn(e.r),this.g=bn(e.g),this.b=bn(e.b),this}copyLinearToSRGB(e){return this.r=Fi(e.r),this.g=Fi(e.g),this.b=Fi(e.b),this}convertSRGBToLinear(){return this.copySRGBToLinear(this),this}convertLinearToSRGB(){return this.copyLinearToSRGB(this),this}getHex(e=Ft){return je.workingToColorSpace(bt.copy(this),e),Math.round(We(bt.r*255,0,255))*65536+Math.round(We(bt.g*255,0,255))*256+Math.round(We(bt.b*255,0,255))}getHexString(e=Ft){return("000000"+this.getHex(e).toString(16)).slice(-6)}getHSL(e,t=je.workingColorSpace){je.workingToColorSpace(bt.copy(this),t);let i=bt.r,s=bt.g,r=bt.b,o=Math.max(i,s,r),a=Math.min(i,s,r),l,c,u=(a+o)/2;if(a===o)l=0,c=0;else{let f=o-a;switch(c=u<=.5?f/(o+a):f/(2-o-a),o){case i:l=(s-r)/f+(s<r?6:0);break;case s:l=(r-i)/f+2;break;case r:l=(i-s)/f+4;break}l/=6}return e.h=l,e.s=c,e.l=u,e}getRGB(e,t=je.workingColorSpace){return je.workingToColorSpace(bt.copy(this),t),e.r=bt.r,e.g=bt.g,e.b=bt.b,e}getStyle(e=Ft){je.workingToColorSpace(bt.copy(this),e);let t=bt.r,i=bt.g,s=bt.b;return e!==Ft?`color(${e} ${t.toFixed(3)} ${i.toFixed(3)} ${s.toFixed(3)})`:`rgb(${Math.round(t*255)},${Math.round(i*255)},${Math.round(s*255)})`}offsetHSL(e,t,i){return this.getHSL(Fn),this.setHSL(Fn.h+e,Fn.s+t,Fn.l+i)}add(e){return this.r+=e.r,this.g+=e.g,this.b+=e.b,this}addColors(e,t){return this.r=e.r+t.r,this.g=e.g+t.g,this.b=e.b+t.b,this}addScalar(e){return this.r+=e,this.g+=e,this.b+=e,this}sub(e){return this.r=Math.max(0,this.r-e.r),this.g=Math.max(0,this.g-e.g),this.b=Math.max(0,this.b-e.b),this}multiply(e){return this.r*=e.r,this.g*=e.g,this.b*=e.b,this}multiplyScalar(e){return this.r*=e,this.g*=e,this.b*=e,this}lerp(e,t){return this.r+=(e.r-this.r)*t,this.g+=(e.g-this.g)*t,this.b+=(e.b-this.b)*t,this}lerpColors(e,t,i){return this.r=e.r+(t.r-e.r)*i,this.g=e.g+(t.g-e.g)*i,this.b=e.b+(t.b-e.b)*i,this}lerpHSL(e,t){this.getHSL(Fn),e.getHSL(er);let i=ca(Fn.h,er.h,t),s=ca(Fn.s,er.s,t),r=ca(Fn.l,er.l,t);return this.setHSL(i,s,r),this}setFromVector3(e){return this.r=e.x,this.g=e.y,this.b=e.z,this}applyMatrix3(e){let t=this.r,i=this.g,s=this.b,r=e.elements;return this.r=r[0]*t+r[3]*i+r[6]*s,this.g=r[1]*t+r[4]*i+r[7]*s,this.b=r[2]*t+r[5]*i+r[8]*s,this}equals(e){return e.r===this.r&&e.g===this.g&&e.b===this.b}fromArray(e,t=0){return this.r=e[t],this.g=e[t+1],this.b=e[t+2],this}toArray(e=[],t=0){return e[t]=this.r,e[t+1]=this.g,e[t+2]=this.b,e}fromBufferAttribute(e,t){return this.r=e.getX(t),this.g=e.getY(t),this.b=e.getZ(t),this}toJSON(){return this.getHex()}*[Symbol.iterator](){yield this.r,yield this.g,yield this.b}},bt=new He;He.NAMES=uu;var Qh=0,Hn=class extends Mn{constructor(){super(),this.isMaterial=!0,Object.defineProperty(this,"id",{value:Qh++}),this.uuid=Ns(),this.name="",this.type="Material",this.blending=si,this.side=Sn,this.vertexColors=!1,this.opacity=1,this.transparent=!1,this.alphaHash=!1,this.blendSrc=pr,this.blendDst=mr,this.blendEquation=zn,this.blendSrcAlpha=null,this.blendDstAlpha=null,this.blendEquationAlpha=null,this.blendColor=new He(0,0,0),this.blendAlpha=0,this.depthFunc=ri,this.depthTest=!0,this.depthWrite=!0,this.stencilWriteMask=255,this.stencilFunc=Ua,this.stencilRef=0,this.stencilFuncMask=255,this.stencilFail=ii,this.stencilZFail=ii,this.stencilZPass=ii,this.stencilWrite=!1,this.clippingPlanes=null,this.clipIntersection=!1,this.clipShadows=!1,this.shadowSide=null,this.colorWrite=!0,this.precision=null,this.polygonOffset=!1,this.polygonOffsetFactor=0,this.polygonOffsetUnits=0,this.dithering=!1,this.alphaToCoverage=!1,this.premultipliedAlpha=!1,this.forceSinglePass=!1,this.allowOverride=!0,this.visible=!0,this.toneMapped=!0,this.userData={},this.version=0,this._alphaTest=0}get alphaTest(){return this._alphaTest}set alphaTest(e){this._alphaTest>0!=e>0&&this.version++,this._alphaTest=e}onBeforeRender(){}onBeforeCompile(){}customProgramCacheKey(){return this.onBeforeCompile.toString()}setValues(e){if(e!==void 0)for(let t in e){let i=e[t];if(i===void 0){console.warn(`THREE.Material: parameter '${t}' has value of undefined.`);continue}let s=this[t];if(s===void 0){console.warn(`THREE.Material: '${t}' is not a property of THREE.${this.type}.`);continue}s&&s.isColor?s.set(i):s&&s.isVector3&&i&&i.isVector3?s.copy(i):this[t]=i}}toJSON(e){let t=e===void 0||typeof e=="string";t&&(e={textures:{},images:{}});let i={metadata:{version:4.7,type:"Material",generator:"Material.toJSON"}};i.uuid=this.uuid,i.type=this.type,this.name!==""&&(i.name=this.name),this.color&&this.color.isColor&&(i.color=this.color.getHex()),this.roughness!==void 0&&(i.roughness=this.roughness),this.metalness!==void 0&&(i.metalness=this.metalness),this.sheen!==void 0&&(i.sheen=this.sheen),this.sheenColor&&this.sheenColor.isColor&&(i.sheenColor=this.sheenColor.getHex()),this.sheenRoughness!==void 0&&(i.sheenRoughness=this.sheenRoughness),this.emissive&&this.emissive.isColor&&(i.emissive=this.emissive.getHex()),this.emissiveIntensity!==void 0&&this.emissiveIntensity!==1&&(i.emissiveIntensity=this.emissiveIntensity),this.specular&&this.specular.isColor&&(i.specular=this.specular.getHex()),this.specularIntensity!==void 0&&(i.specularIntensity=this.specularIntensity),this.specularColor&&this.specularColor.isColor&&(i.specularColor=this.specularColor.getHex()),this.shininess!==void 0&&(i.shininess=this.shininess),this.clearcoat!==void 0&&(i.clearcoat=this.clearcoat),this.clearcoatRoughness!==void 0&&(i.clearcoatRoughness=this.clearcoatRoughness),this.clearcoatMap&&this.clearcoatMap.isTexture&&(i.clearcoatMap=this.clearcoatMap.toJSON(e).uuid),this.clearcoatRoughnessMap&&this.clearcoatRoughnessMap.isTexture&&(i.clearcoatRoughnessMap=this.clearcoatRoughnessMap.toJSON(e).uuid),this.clearcoatNormalMap&&this.clearcoatNormalMap.isTexture&&(i.clearcoatNormalMap=this.clearcoatNormalMap.toJSON(e).uuid,i.clearcoatNormalScale=this.clearcoatNormalScale.toArray()),this.sheenColorMap&&this.sheenColorMap.isTexture&&(i.sheenColorMap=this.sheenColorMap.toJSON(e).uuid),this.sheenRoughnessMap&&this.sheenRoughnessMap.isTexture&&(i.sheenRoughnessMap=this.sheenRoughnessMap.toJSON(e).uuid),this.dispersion!==void 0&&(i.dispersion=this.dispersion),this.iridescence!==void 0&&(i.iridescence=this.iridescence),this.iridescenceIOR!==void 0&&(i.iridescenceIOR=this.iridescenceIOR),this.iridescenceThicknessRange!==void 0&&(i.iridescenceThicknessRange=this.iridescenceThicknessRange),this.iridescenceMap&&this.iridescenceMap.isTexture&&(i.iridescenceMap=this.iridescenceMap.toJSON(e).uuid),this.iridescenceThicknessMap&&this.iridescenceThicknessMap.isTexture&&(i.iridescenceThicknessMap=this.iridescenceThicknessMap.toJSON(e).uuid),this.anisotropy!==void 0&&(i.anisotropy=this.anisotropy),this.anisotropyRotation!==void 0&&(i.anisotropyRotation=this.anisotropyRotation),this.anisotropyMap&&this.anisotropyMap.isTexture&&(i.anisotropyMap=this.anisotropyMap.toJSON(e).uuid),this.map&&this.map.isTexture&&(i.map=this.map.toJSON(e).uuid),this.matcap&&this.matcap.isTexture&&(i.matcap=this.matcap.toJSON(e).uuid),this.alphaMap&&this.alphaMap.isTexture&&(i.alphaMap=this.alphaMap.toJSON(e).uuid),this.lightMap&&this.lightMap.isTexture&&(i.lightMap=this.lightMap.toJSON(e).uuid,i.lightMapIntensity=this.lightMapIntensity),this.aoMap&&this.aoMap.isTexture&&(i.aoMap=this.aoMap.toJSON(e).uuid,i.aoMapIntensity=this.aoMapIntensity),this.bumpMap&&this.bumpMap.isTexture&&(i.bumpMap=this.bumpMap.toJSON(e).uuid,i.bumpScale=this.bumpScale),this.normalMap&&this.normalMap.isTexture&&(i.normalMap=this.normalMap.toJSON(e).uuid,i.normalMapType=this.normalMapType,i.normalScale=this.normalScale.toArray()),this.displacementMap&&this.displacementMap.isTexture&&(i.displacementMap=this.displacementMap.toJSON(e).uuid,i.displacementScale=this.displacementScale,i.displacementBias=this.displacementBias),this.roughnessMap&&this.roughnessMap.isTexture&&(i.roughnessMap=this.roughnessMap.toJSON(e).uuid),this.metalnessMap&&this.metalnessMap.isTexture&&(i.metalnessMap=this.metalnessMap.toJSON(e).uuid),this.emissiveMap&&this.emissiveMap.isTexture&&(i.emissiveMap=this.emissiveMap.toJSON(e).uuid),this.specularMap&&this.specularMap.isTexture&&(i.specularMap=this.specularMap.toJSON(e).uuid),this.specularIntensityMap&&this.specularIntensityMap.isTexture&&(i.specularIntensityMap=this.specularIntensityMap.toJSON(e).uuid),this.specularColorMap&&this.specularColorMap.isTexture&&(i.specularColorMap=this.specularColorMap.toJSON(e).uuid),this.envMap&&this.envMap.isTexture&&(i.envMap=this.envMap.toJSON(e).uuid,this.combine!==void 0&&(i.combine=this.combine)),this.envMapRotation!==void 0&&(i.envMapRotation=this.envMapRotation.toArray()),this.envMapIntensity!==void 0&&(i.envMapIntensity=this.envMapIntensity),this.reflectivity!==void 0&&(i.reflectivity=this.reflectivity),this.refractionRatio!==void 0&&(i.refractionRatio=this.refractionRatio),this.gradientMap&&this.gradientMap.isTexture&&(i.gradientMap=this.gradientMap.toJSON(e).uuid),this.transmission!==void 0&&(i.transmission=this.transmission),this.transmissionMap&&this.transmissionMap.isTexture&&(i.transmissionMap=this.transmissionMap.toJSON(e).uuid),this.thickness!==void 0&&(i.thickness=this.thickness),this.thicknessMap&&this.thicknessMap.isTexture&&(i.thicknessMap=this.thicknessMap.toJSON(e).uuid),this.attenuationDistance!==void 0&&this.attenuationDistance!==1/0&&(i.attenuationDistance=this.attenuationDistance),this.attenuationColor!==void 0&&(i.attenuationColor=this.attenuationColor.getHex()),this.size!==void 0&&(i.size=this.size),this.shadowSide!==null&&(i.shadowSide=this.shadowSide),this.sizeAttenuation!==void 0&&(i.sizeAttenuation=this.sizeAttenuation),this.blending!==si&&(i.blending=this.blending),this.side!==Sn&&(i.side=this.side),this.vertexColors===!0&&(i.vertexColors=!0),this.opacity<1&&(i.opacity=this.opacity),this.transparent===!0&&(i.transparent=!0),this.blendSrc!==pr&&(i.blendSrc=this.blendSrc),this.blendDst!==mr&&(i.blendDst=this.blendDst),this.blendEquation!==zn&&(i.blendEquation=this.blendEquation),this.blendSrcAlpha!==null&&(i.blendSrcAlpha=this.blendSrcAlpha),this.blendDstAlpha!==null&&(i.blendDstAlpha=this.blendDstAlpha),this.blendEquationAlpha!==null&&(i.blendEquationAlpha=this.blendEquationAlpha),this.blendColor&&this.blendColor.isColor&&(i.blendColor=this.blendColor.getHex()),this.blendAlpha!==0&&(i.blendAlpha=this.blendAlpha),this.depthFunc!==ri&&(i.depthFunc=this.depthFunc),this.depthTest===!1&&(i.depthTest=this.depthTest),this.depthWrite===!1&&(i.depthWrite=this.depthWrite),this.colorWrite===!1&&(i.colorWrite=this.colorWrite),this.stencilWriteMask!==255&&(i.stencilWriteMask=this.stencilWriteMask),this.stencilFunc!==Ua&&(i.stencilFunc=this.stencilFunc),this.stencilRef!==0&&(i.stencilRef=this.stencilRef),this.stencilFuncMask!==255&&(i.stencilFuncMask=this.stencilFuncMask),this.stencilFail!==ii&&(i.stencilFail=this.stencilFail),this.stencilZFail!==ii&&(i.stencilZFail=this.stencilZFail),this.stencilZPass!==ii&&(i.stencilZPass=this.stencilZPass),this.stencilWrite===!0&&(i.stencilWrite=this.stencilWrite),this.rotation!==void 0&&this.rotation!==0&&(i.rotation=this.rotation),this.polygonOffset===!0&&(i.polygonOffset=!0),this.polygonOffsetFactor!==0&&(i.polygonOffsetFactor=this.polygonOffsetFactor),this.polygonOffsetUnits!==0&&(i.polygonOffsetUnits=this.polygonOffsetUnits),this.linewidth!==void 0&&this.linewidth!==1&&(i.linewidth=this.linewidth),this.dashSize!==void 0&&(i.dashSize=this.dashSize),this.gapSize!==void 0&&(i.gapSize=this.gapSize),this.scale!==void 0&&(i.scale=this.scale),this.dithering===!0&&(i.dithering=!0),this.alphaTest>0&&(i.alphaTest=this.alphaTest),this.alphaHash===!0&&(i.alphaHash=!0),this.alphaToCoverage===!0&&(i.alphaToCoverage=!0),this.premultipliedAlpha===!0&&(i.premultipliedAlpha=!0),this.forceSinglePass===!0&&(i.forceSinglePass=!0),this.wireframe===!0&&(i.wireframe=!0),this.wireframeLinewidth>1&&(i.wireframeLinewidth=this.wireframeLinewidth),this.wireframeLinecap!=="round"&&(i.wireframeLinecap=this.wireframeLinecap),this.wireframeLinejoin!=="round"&&(i.wireframeLinejoin=this.wireframeLinejoin),this.flatShading===!0&&(i.flatShading=!0),this.visible===!1&&(i.visible=!1),this.toneMapped===!1&&(i.toneMapped=!1),this.fog===!1&&(i.fog=!1),Object.keys(this.userData).length>0&&(i.userData=this.userData);function s(r){let o=[];for(let a in r){let l=r[a];delete l.metadata,o.push(l)}return o}if(t){let r=s(e.textures),o=s(e.images);r.length>0&&(i.textures=r),o.length>0&&(i.images=o)}return i}clone(){return new this.constructor().copy(this)}copy(e){this.name=e.name,this.blending=e.blending,this.side=e.side,this.vertexColors=e.vertexColors,this.opacity=e.opacity,this.transparent=e.transparent,this.blendSrc=e.blendSrc,this.blendDst=e.blendDst,this.blendEquation=e.blendEquation,this.blendSrcAlpha=e.blendSrcAlpha,this.blendDstAlpha=e.blendDstAlpha,this.blendEquationAlpha=e.blendEquationAlpha,this.blendColor.copy(e.blendColor),this.blendAlpha=e.blendAlpha,this.depthFunc=e.depthFunc,this.depthTest=e.depthTest,this.depthWrite=e.depthWrite,this.stencilWriteMask=e.stencilWriteMask,this.stencilFunc=e.stencilFunc,this.stencilRef=e.stencilRef,this.stencilFuncMask=e.stencilFuncMask,this.stencilFail=e.stencilFail,this.stencilZFail=e.stencilZFail,this.stencilZPass=e.stencilZPass,this.stencilWrite=e.stencilWrite;let t=e.clippingPlanes,i=null;if(t!==null){let s=t.length;i=new Array(s);for(let r=0;r!==s;++r)i[r]=t[r].clone()}return this.clippingPlanes=i,this.clipIntersection=e.clipIntersection,this.clipShadows=e.clipShadows,this.shadowSide=e.shadowSide,this.colorWrite=e.colorWrite,this.precision=e.precision,this.polygonOffset=e.polygonOffset,this.polygonOffsetFactor=e.polygonOffsetFactor,this.polygonOffsetUnits=e.polygonOffsetUnits,this.dithering=e.dithering,this.alphaTest=e.alphaTest,this.alphaHash=e.alphaHash,this.alphaToCoverage=e.alphaToCoverage,this.premultipliedAlpha=e.premultipliedAlpha,this.forceSinglePass=e.forceSinglePass,this.visible=e.visible,this.toneMapped=e.toneMapped,this.userData=JSON.parse(JSON.stringify(e.userData)),this}dispose(){this.dispatchEvent({type:"dispose"})}set needsUpdate(e){e===!0&&this.version++}},ms=class extends Hn{constructor(e){super(),this.isMeshBasicMaterial=!0,this.type="MeshBasicMaterial",this.color=new He(16777215),this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.specularMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new an,this.combine=Ha,this.reflectivity=1,this.refractionRatio=.98,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.map=e.map,this.lightMap=e.lightMap,this.lightMapIntensity=e.lightMapIntensity,this.aoMap=e.aoMap,this.aoMapIntensity=e.aoMapIntensity,this.specularMap=e.specularMap,this.alphaMap=e.alphaMap,this.envMap=e.envMap,this.envMapRotation.copy(e.envMapRotation),this.combine=e.combine,this.reflectivity=e.reflectivity,this.refractionRatio=e.refractionRatio,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.wireframeLinecap=e.wireframeLinecap,this.wireframeLinejoin=e.wireframeLinejoin,this.fog=e.fog,this}};var dt=new k,tr=new $e,ed=0,Ot=class{constructor(e,t,i=!1){if(Array.isArray(e))throw new TypeError("THREE.BufferAttribute: array should be a Typed Array.");this.isBufferAttribute=!0,Object.defineProperty(this,"id",{value:ed++}),this.name="",this.array=e,this.itemSize=t,this.count=e!==void 0?e.length/t:0,this.normalized=i,this.usage=Fa,this.updateRanges=[],this.gpuType=hn,this.version=0}onUploadCallback(){}set needsUpdate(e){e===!0&&this.version++}setUsage(e){return this.usage=e,this}addUpdateRange(e,t){this.updateRanges.push({start:e,count:t})}clearUpdateRanges(){this.updateRanges.length=0}copy(e){return this.name=e.name,this.array=new e.array.constructor(e.array),this.itemSize=e.itemSize,this.count=e.count,this.normalized=e.normalized,this.usage=e.usage,this.gpuType=e.gpuType,this}copyAt(e,t,i){e*=this.itemSize,i*=t.itemSize;for(let s=0,r=this.itemSize;s<r;s++)this.array[e+s]=t.array[i+s];return this}copyArray(e){return this.array.set(e),this}applyMatrix3(e){if(this.itemSize===2)for(let t=0,i=this.count;t<i;t++)tr.fromBufferAttribute(this,t),tr.applyMatrix3(e),this.setXY(t,tr.x,tr.y);else if(this.itemSize===3)for(let t=0,i=this.count;t<i;t++)dt.fromBufferAttribute(this,t),dt.applyMatrix3(e),this.setXYZ(t,dt.x,dt.y,dt.z);return this}applyMatrix4(e){for(let t=0,i=this.count;t<i;t++)dt.fromBufferAttribute(this,t),dt.applyMatrix4(e),this.setXYZ(t,dt.x,dt.y,dt.z);return this}applyNormalMatrix(e){for(let t=0,i=this.count;t<i;t++)dt.fromBufferAttribute(this,t),dt.applyNormalMatrix(e),this.setXYZ(t,dt.x,dt.y,dt.z);return this}transformDirection(e){for(let t=0,i=this.count;t<i;t++)dt.fromBufferAttribute(this,t),dt.transformDirection(e),this.setXYZ(t,dt.x,dt.y,dt.z);return this}set(e,t=0){return this.array.set(e,t),this}getComponent(e,t){let i=this.array[e*this.itemSize+t];return this.normalized&&(i=ns(i,this.array)),i}setComponent(e,t,i){return this.normalized&&(i=Rt(i,this.array)),this.array[e*this.itemSize+t]=i,this}getX(e){let t=this.array[e*this.itemSize];return this.normalized&&(t=ns(t,this.array)),t}setX(e,t){return this.normalized&&(t=Rt(t,this.array)),this.array[e*this.itemSize]=t,this}getY(e){let t=this.array[e*this.itemSize+1];return this.normalized&&(t=ns(t,this.array)),t}setY(e,t){return this.normalized&&(t=Rt(t,this.array)),this.array[e*this.itemSize+1]=t,this}getZ(e){let t=this.array[e*this.itemSize+2];return this.normalized&&(t=ns(t,this.array)),t}setZ(e,t){return this.normalized&&(t=Rt(t,this.array)),this.array[e*this.itemSize+2]=t,this}getW(e){let t=this.array[e*this.itemSize+3];return this.normalized&&(t=ns(t,this.array)),t}setW(e,t){return this.normalized&&(t=Rt(t,this.array)),this.array[e*this.itemSize+3]=t,this}setXY(e,t,i){return e*=this.itemSize,this.normalized&&(t=Rt(t,this.array),i=Rt(i,this.array)),this.array[e+0]=t,this.array[e+1]=i,this}setXYZ(e,t,i,s){return e*=this.itemSize,this.normalized&&(t=Rt(t,this.array),i=Rt(i,this.array),s=Rt(s,this.array)),this.array[e+0]=t,this.array[e+1]=i,this.array[e+2]=s,this}setXYZW(e,t,i,s,r){return e*=this.itemSize,this.normalized&&(t=Rt(t,this.array),i=Rt(i,this.array),s=Rt(s,this.array),r=Rt(r,this.array)),this.array[e+0]=t,this.array[e+1]=i,this.array[e+2]=s,this.array[e+3]=r,this}onUpload(e){return this.onUploadCallback=e,this}clone(){return new this.constructor(this.array,this.itemSize).copy(this)}toJSON(){let e={itemSize:this.itemSize,type:this.array.constructor.name,array:Array.from(this.array),normalized:this.normalized};return this.name!==""&&(e.name=this.name),this.usage!==Fa&&(e.usage=this.usage),e}};var gs=class extends Ot{constructor(e,t,i){super(new Uint16Array(e),t,i)}};var vs=class extends Ot{constructor(e,t,i){super(new Uint32Array(e),t,i)}};var Tt=class extends Ot{constructor(e,t,i){super(new Float32Array(e),t,i)}},td=0,Wt=new ft,Ca=new kt,Di=new k,Ut=new Vn,os=new Vn,vt=new k,tn=class n extends Mn{constructor(){super(),this.isBufferGeometry=!0,Object.defineProperty(this,"id",{value:td++}),this.uuid=Ns(),this.name="",this.type="BufferGeometry",this.index=null,this.indirect=null,this.attributes={},this.morphAttributes={},this.morphTargetsRelative=!1,this.groups=[],this.boundingBox=null,this.boundingSphere=null,this.drawRange={start:0,count:1/0},this.userData={}}getIndex(){return this.index}setIndex(e){return Array.isArray(e)?this.index=new(el(e)?vs:gs)(e,1):this.index=e,this}setIndirect(e){return this.indirect=e,this}getIndirect(){return this.indirect}getAttribute(e){return this.attributes[e]}setAttribute(e,t){return this.attributes[e]=t,this}deleteAttribute(e){return delete this.attributes[e],this}hasAttribute(e){return this.attributes[e]!==void 0}addGroup(e,t,i=0){this.groups.push({start:e,count:t,materialIndex:i})}clearGroups(){this.groups=[]}setDrawRange(e,t){this.drawRange.start=e,this.drawRange.count=t}applyMatrix4(e){let t=this.attributes.position;t!==void 0&&(t.applyMatrix4(e),t.needsUpdate=!0);let i=this.attributes.normal;if(i!==void 0){let r=new ke().getNormalMatrix(e);i.applyNormalMatrix(r),i.needsUpdate=!0}let s=this.attributes.tangent;return s!==void 0&&(s.transformDirection(e),s.needsUpdate=!0),this.boundingBox!==null&&this.computeBoundingBox(),this.boundingSphere!==null&&this.computeBoundingSphere(),this}applyQuaternion(e){return Wt.makeRotationFromQuaternion(e),this.applyMatrix4(Wt),this}rotateX(e){return Wt.makeRotationX(e),this.applyMatrix4(Wt),this}rotateY(e){return Wt.makeRotationY(e),this.applyMatrix4(Wt),this}rotateZ(e){return Wt.makeRotationZ(e),this.applyMatrix4(Wt),this}translate(e,t,i){return Wt.makeTranslation(e,t,i),this.applyMatrix4(Wt),this}scale(e,t,i){return Wt.makeScale(e,t,i),this.applyMatrix4(Wt),this}lookAt(e){return Ca.lookAt(e),Ca.updateMatrix(),this.applyMatrix4(Ca.matrix),this}center(){return this.computeBoundingBox(),this.boundingBox.getCenter(Di).negate(),this.translate(Di.x,Di.y,Di.z),this}setFromPoints(e){let t=this.getAttribute("position");if(t===void 0){let i=[];for(let s=0,r=e.length;s<r;s++){let o=e[s];i.push(o.x,o.y,o.z||0)}this.setAttribute("position",new Tt(i,3))}else{let i=Math.min(e.length,t.count);for(let s=0;s<i;s++){let r=e[s];t.setXYZ(s,r.x,r.y,r.z||0)}e.length>t.count&&console.warn("THREE.BufferGeometry: Buffer size too small for points data. Use .dispose() and create a new geometry."),t.needsUpdate=!0}return this}computeBoundingBox(){this.boundingBox===null&&(this.boundingBox=new Vn);let e=this.attributes.position,t=this.morphAttributes.position;if(e&&e.isGLBufferAttribute){console.error("THREE.BufferGeometry.computeBoundingBox(): GLBufferAttribute requires a manual bounding box.",this),this.boundingBox.set(new k(-1/0,-1/0,-1/0),new k(1/0,1/0,1/0));return}if(e!==void 0){if(this.boundingBox.setFromBufferAttribute(e),t)for(let i=0,s=t.length;i<s;i++){let r=t[i];Ut.setFromBufferAttribute(r),this.morphTargetsRelative?(vt.addVectors(this.boundingBox.min,Ut.min),this.boundingBox.expandByPoint(vt),vt.addVectors(this.boundingBox.max,Ut.max),this.boundingBox.expandByPoint(vt)):(this.boundingBox.expandByPoint(Ut.min),this.boundingBox.expandByPoint(Ut.max))}}else this.boundingBox.makeEmpty();(isNaN(this.boundingBox.min.x)||isNaN(this.boundingBox.min.y)||isNaN(this.boundingBox.min.z))&&console.error('THREE.BufferGeometry.computeBoundingBox(): Computed min/max have NaN values. The "position" attribute is likely to have NaN values.',this)}computeBoundingSphere(){this.boundingSphere===null&&(this.boundingSphere=new ai);let e=this.attributes.position,t=this.morphAttributes.position;if(e&&e.isGLBufferAttribute){console.error("THREE.BufferGeometry.computeBoundingSphere(): GLBufferAttribute requires a manual bounding sphere.",this),this.boundingSphere.set(new k,1/0);return}if(e){let i=this.boundingSphere.center;if(Ut.setFromBufferAttribute(e),t)for(let r=0,o=t.length;r<o;r++){let a=t[r];os.setFromBufferAttribute(a),this.morphTargetsRelative?(vt.addVectors(Ut.min,os.min),Ut.expandByPoint(vt),vt.addVectors(Ut.max,os.max),Ut.expandByPoint(vt)):(Ut.expandByPoint(os.min),Ut.expandByPoint(os.max))}Ut.getCenter(i);let s=0;for(let r=0,o=e.count;r<o;r++)vt.fromBufferAttribute(e,r),s=Math.max(s,i.distanceToSquared(vt));if(t)for(let r=0,o=t.length;r<o;r++){let a=t[r],l=this.morphTargetsRelative;for(let c=0,u=a.count;c<u;c++)vt.fromBufferAttribute(a,c),l&&(Di.fromBufferAttribute(e,c),vt.add(Di)),s=Math.max(s,i.distanceToSquared(vt))}this.boundingSphere.radius=Math.sqrt(s),isNaN(this.boundingSphere.radius)&&console.error('THREE.BufferGeometry.computeBoundingSphere(): Computed radius is NaN. The "position" attribute is likely to have NaN values.',this)}}computeTangents(){let e=this.index,t=this.attributes;if(e===null||t.position===void 0||t.normal===void 0||t.uv===void 0){console.error("THREE.BufferGeometry: .computeTangents() failed. Missing required attributes (index, position, normal or uv)");return}let i=t.position,s=t.normal,r=t.uv;this.hasAttribute("tangent")===!1&&this.setAttribute("tangent",new Ot(new Float32Array(4*i.count),4));let o=this.getAttribute("tangent"),a=[],l=[];for(let D=0;D<i.count;D++)a[D]=new k,l[D]=new k;let c=new k,u=new k,f=new k,p=new $e,m=new $e,g=new $e,v=new k,d=new k;function h(D,M,x){c.fromBufferAttribute(i,D),u.fromBufferAttribute(i,M),f.fromBufferAttribute(i,x),p.fromBufferAttribute(r,D),m.fromBufferAttribute(r,M),g.fromBufferAttribute(r,x),u.sub(c),f.sub(c),m.sub(p),g.sub(p);let P=1/(m.x*g.y-g.x*m.y);isFinite(P)&&(v.copy(u).multiplyScalar(g.y).addScaledVector(f,-m.y).multiplyScalar(P),d.copy(f).multiplyScalar(m.x).addScaledVector(u,-g.x).multiplyScalar(P),a[D].add(v),a[M].add(v),a[x].add(v),l[D].add(d),l[M].add(d),l[x].add(d))}let S=this.groups;S.length===0&&(S=[{start:0,count:e.count}]);for(let D=0,M=S.length;D<M;++D){let x=S[D],P=x.start,O=x.count;for(let z=P,V=P+O;z<V;z+=3)h(e.getX(z+0),e.getX(z+1),e.getX(z+2))}let w=new k,_=new k,T=new k,A=new k;function C(D){T.fromBufferAttribute(s,D),A.copy(T);let M=a[D];w.copy(M),w.sub(T.multiplyScalar(T.dot(M))).normalize(),_.crossVectors(A,M);let P=_.dot(l[D])<0?-1:1;o.setXYZW(D,w.x,w.y,w.z,P)}for(let D=0,M=S.length;D<M;++D){let x=S[D],P=x.start,O=x.count;for(let z=P,V=P+O;z<V;z+=3)C(e.getX(z+0)),C(e.getX(z+1)),C(e.getX(z+2))}}computeVertexNormals(){let e=this.index,t=this.getAttribute("position");if(t!==void 0){let i=this.getAttribute("normal");if(i===void 0)i=new Ot(new Float32Array(t.count*3),3),this.setAttribute("normal",i);else for(let p=0,m=i.count;p<m;p++)i.setXYZ(p,0,0,0);let s=new k,r=new k,o=new k,a=new k,l=new k,c=new k,u=new k,f=new k;if(e)for(let p=0,m=e.count;p<m;p+=3){let g=e.getX(p+0),v=e.getX(p+1),d=e.getX(p+2);s.fromBufferAttribute(t,g),r.fromBufferAttribute(t,v),o.fromBufferAttribute(t,d),u.subVectors(o,r),f.subVectors(s,r),u.cross(f),a.fromBufferAttribute(i,g),l.fromBufferAttribute(i,v),c.fromBufferAttribute(i,d),a.add(u),l.add(u),c.add(u),i.setXYZ(g,a.x,a.y,a.z),i.setXYZ(v,l.x,l.y,l.z),i.setXYZ(d,c.x,c.y,c.z)}else for(let p=0,m=t.count;p<m;p+=3)s.fromBufferAttribute(t,p+0),r.fromBufferAttribute(t,p+1),o.fromBufferAttribute(t,p+2),u.subVectors(o,r),f.subVectors(s,r),u.cross(f),i.setXYZ(p+0,u.x,u.y,u.z),i.setXYZ(p+1,u.x,u.y,u.z),i.setXYZ(p+2,u.x,u.y,u.z);this.normalizeNormals(),i.needsUpdate=!0}}normalizeNormals(){let e=this.attributes.normal;for(let t=0,i=e.count;t<i;t++)vt.fromBufferAttribute(e,t),vt.normalize(),e.setXYZ(t,vt.x,vt.y,vt.z)}toNonIndexed(){function e(a,l){let c=a.array,u=a.itemSize,f=a.normalized,p=new c.constructor(l.length*u),m=0,g=0;for(let v=0,d=l.length;v<d;v++){a.isInterleavedBufferAttribute?m=l[v]*a.data.stride+a.offset:m=l[v]*u;for(let h=0;h<u;h++)p[g++]=c[m++]}return new Ot(p,u,f)}if(this.index===null)return console.warn("THREE.BufferGeometry.toNonIndexed(): BufferGeometry is already non-indexed."),this;let t=new n,i=this.index.array,s=this.attributes;for(let a in s){let l=s[a],c=e(l,i);t.setAttribute(a,c)}let r=this.morphAttributes;for(let a in r){let l=[],c=r[a];for(let u=0,f=c.length;u<f;u++){let p=c[u],m=e(p,i);l.push(m)}t.morphAttributes[a]=l}t.morphTargetsRelative=this.morphTargetsRelative;let o=this.groups;for(let a=0,l=o.length;a<l;a++){let c=o[a];t.addGroup(c.start,c.count,c.materialIndex)}return t}toJSON(){let e={metadata:{version:4.7,type:"BufferGeometry",generator:"BufferGeometry.toJSON"}};if(e.uuid=this.uuid,e.type=this.type,this.name!==""&&(e.name=this.name),Object.keys(this.userData).length>0&&(e.userData=this.userData),this.parameters!==void 0){let l=this.parameters;for(let c in l)l[c]!==void 0&&(e[c]=l[c]);return e}e.data={attributes:{}};let t=this.index;t!==null&&(e.data.index={type:t.array.constructor.name,array:Array.prototype.slice.call(t.array)});let i=this.attributes;for(let l in i){let c=i[l];e.data.attributes[l]=c.toJSON(e.data)}let s={},r=!1;for(let l in this.morphAttributes){let c=this.morphAttributes[l],u=[];for(let f=0,p=c.length;f<p;f++){let m=c[f];u.push(m.toJSON(e.data))}u.length>0&&(s[l]=u,r=!0)}r&&(e.data.morphAttributes=s,e.data.morphTargetsRelative=this.morphTargetsRelative);let o=this.groups;o.length>0&&(e.data.groups=JSON.parse(JSON.stringify(o)));let a=this.boundingSphere;return a!==null&&(e.data.boundingSphere=a.toJSON()),e}clone(){return new this.constructor().copy(this)}copy(e){this.index=null,this.attributes={},this.morphAttributes={},this.groups=[],this.boundingBox=null,this.boundingSphere=null;let t={};this.name=e.name;let i=e.index;i!==null&&this.setIndex(i.clone());let s=e.attributes;for(let c in s){let u=s[c];this.setAttribute(c,u.clone(t))}let r=e.morphAttributes;for(let c in r){let u=[],f=r[c];for(let p=0,m=f.length;p<m;p++)u.push(f[p].clone(t));this.morphAttributes[c]=u}this.morphTargetsRelative=e.morphTargetsRelative;let o=e.groups;for(let c=0,u=o.length;c<u;c++){let f=o[c];this.addGroup(f.start,f.count,f.materialIndex)}let a=e.boundingBox;a!==null&&(this.boundingBox=a.clone());let l=e.boundingSphere;return l!==null&&(this.boundingSphere=l.clone()),this.drawRange.start=e.drawRange.start,this.drawRange.count=e.drawRange.count,this.userData=e.userData,this}dispose(){this.dispatchEvent({type:"dispose"})}},hc=new ft,ti=new fs,nr=new ai,dc=new k,ir=new k,sr=new k,rr=new k,Ra=new k,or=new k,fc=new k,ar=new k,qt=class extends kt{constructor(e=new tn,t=new ms){super(),this.isMesh=!0,this.type="Mesh",this.geometry=e,this.material=t,this.morphTargetDictionary=void 0,this.morphTargetInfluences=void 0,this.count=1,this.updateMorphTargets()}copy(e,t){return super.copy(e,t),e.morphTargetInfluences!==void 0&&(this.morphTargetInfluences=e.morphTargetInfluences.slice()),e.morphTargetDictionary!==void 0&&(this.morphTargetDictionary=Object.assign({},e.morphTargetDictionary)),this.material=Array.isArray(e.material)?e.material.slice():e.material,this.geometry=e.geometry,this}updateMorphTargets(){let t=this.geometry.morphAttributes,i=Object.keys(t);if(i.length>0){let s=t[i[0]];if(s!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let r=0,o=s.length;r<o;r++){let a=s[r].name||String(r);this.morphTargetInfluences.push(0),this.morphTargetDictionary[a]=r}}}}getVertexPosition(e,t){let i=this.geometry,s=i.attributes.position,r=i.morphAttributes.position,o=i.morphTargetsRelative;t.fromBufferAttribute(s,e);let a=this.morphTargetInfluences;if(r&&a){or.set(0,0,0);for(let l=0,c=r.length;l<c;l++){let u=a[l],f=r[l];u!==0&&(Ra.fromBufferAttribute(f,e),o?or.addScaledVector(Ra,u):or.addScaledVector(Ra.sub(t),u))}t.add(or)}return t}raycast(e,t){let i=this.geometry,s=this.material,r=this.matrixWorld;s!==void 0&&(i.boundingSphere===null&&i.computeBoundingSphere(),nr.copy(i.boundingSphere),nr.applyMatrix4(r),ti.copy(e.ray).recast(e.near),!(nr.containsPoint(ti.origin)===!1&&(ti.intersectSphere(nr,dc)===null||ti.origin.distanceToSquared(dc)>(e.far-e.near)**2))&&(hc.copy(r).invert(),ti.copy(e.ray).applyMatrix4(hc),!(i.boundingBox!==null&&ti.intersectsBox(i.boundingBox)===!1)&&this._computeIntersections(e,t,ti)))}_computeIntersections(e,t,i){let s,r=this.geometry,o=this.material,a=r.index,l=r.attributes.position,c=r.attributes.uv,u=r.attributes.uv1,f=r.attributes.normal,p=r.groups,m=r.drawRange;if(a!==null)if(Array.isArray(o))for(let g=0,v=p.length;g<v;g++){let d=p[g],h=o[d.materialIndex],S=Math.max(d.start,m.start),w=Math.min(a.count,Math.min(d.start+d.count,m.start+m.count));for(let _=S,T=w;_<T;_+=3){let A=a.getX(_),C=a.getX(_+1),D=a.getX(_+2);s=lr(this,h,e,i,c,u,f,A,C,D),s&&(s.faceIndex=Math.floor(_/3),s.face.materialIndex=d.materialIndex,t.push(s))}}else{let g=Math.max(0,m.start),v=Math.min(a.count,m.start+m.count);for(let d=g,h=v;d<h;d+=3){let S=a.getX(d),w=a.getX(d+1),_=a.getX(d+2);s=lr(this,o,e,i,c,u,f,S,w,_),s&&(s.faceIndex=Math.floor(d/3),t.push(s))}}else if(l!==void 0)if(Array.isArray(o))for(let g=0,v=p.length;g<v;g++){let d=p[g],h=o[d.materialIndex],S=Math.max(d.start,m.start),w=Math.min(l.count,Math.min(d.start+d.count,m.start+m.count));for(let _=S,T=w;_<T;_+=3){let A=_,C=_+1,D=_+2;s=lr(this,h,e,i,c,u,f,A,C,D),s&&(s.faceIndex=Math.floor(_/3),s.face.materialIndex=d.materialIndex,t.push(s))}}else{let g=Math.max(0,m.start),v=Math.min(l.count,m.start+m.count);for(let d=g,h=v;d<h;d+=3){let S=d,w=d+1,_=d+2;s=lr(this,o,e,i,c,u,f,S,w,_),s&&(s.faceIndex=Math.floor(d/3),t.push(s))}}}};function nd(n,e,t,i,s,r,o,a){let l;if(e.side===At?l=i.intersectTriangle(o,r,s,!0,a):l=i.intersectTriangle(s,r,o,e.side===Sn,a),l===null)return null;ar.copy(a),ar.applyMatrix4(n.matrixWorld);let c=t.ray.origin.distanceTo(ar);return c<t.near||c>t.far?null:{distance:c,point:ar.clone(),object:n}}function lr(n,e,t,i,s,r,o,a,l,c){n.getVertexPosition(a,ir),n.getVertexPosition(l,sr),n.getVertexPosition(c,rr);let u=nd(n,e,t,i,ir,sr,rr,fc);if(u){let f=new k;Bn.getBarycoord(fc,ir,sr,rr,f),s&&(u.uv=Bn.getInterpolatedAttribute(s,a,l,c,f,new $e)),r&&(u.uv1=Bn.getInterpolatedAttribute(r,a,l,c,f,new $e)),o&&(u.normal=Bn.getInterpolatedAttribute(o,a,l,c,f,new k),u.normal.dot(i.direction)>0&&u.normal.multiplyScalar(-1));let p={a,b:l,c,normal:new k,materialIndex:0};Bn.getNormal(ir,sr,rr,p.normal),u.face=p,u.barycoord=f}return u}var zi=class n extends tn{constructor(e=1,t=1,i=1,s=1,r=1,o=1){super(),this.type="BoxGeometry",this.parameters={width:e,height:t,depth:i,widthSegments:s,heightSegments:r,depthSegments:o};let a=this;s=Math.floor(s),r=Math.floor(r),o=Math.floor(o);let l=[],c=[],u=[],f=[],p=0,m=0;g("z","y","x",-1,-1,i,t,e,o,r,0),g("z","y","x",1,-1,i,t,-e,o,r,1),g("x","z","y",1,1,e,i,t,s,o,2),g("x","z","y",1,-1,e,i,-t,s,o,3),g("x","y","z",1,-1,e,t,i,s,r,4),g("x","y","z",-1,-1,e,t,-i,s,r,5),this.setIndex(l),this.setAttribute("position",new Tt(c,3)),this.setAttribute("normal",new Tt(u,3)),this.setAttribute("uv",new Tt(f,2));function g(v,d,h,S,w,_,T,A,C,D,M){let x=_/C,P=T/D,O=_/2,z=T/2,V=A/2,X=C+1,U=D+1,q=0,R=0,j=new k;for(let re=0;re<U;re++){let ve=re*P-z;for(let Le=0;Le<X;Le++){let Xe=Le*x-O;j[v]=Xe*S,j[d]=ve*w,j[h]=V,c.push(j.x,j.y,j.z),j[v]=0,j[d]=0,j[h]=A>0?1:-1,u.push(j.x,j.y,j.z),f.push(Le/C),f.push(1-re/D),q+=1}}for(let re=0;re<D;re++)for(let ve=0;ve<C;ve++){let Le=p+ve+X*re,Xe=p+ve+X*(re+1),Ee=p+(ve+1)+X*(re+1),ae=p+(ve+1)+X*re;l.push(Le,Xe,ae),l.push(Xe,Ee,ae),R+=6}a.addGroup(m,R,M),m+=R,p+=q}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new n(e.width,e.height,e.depth,e.widthSegments,e.heightSegments,e.depthSegments)}};function hi(n){let e={};for(let t in n){e[t]={};for(let i in n[t]){let s=n[t][i];s&&(s.isColor||s.isMatrix3||s.isMatrix4||s.isVector2||s.isVector3||s.isVector4||s.isTexture||s.isQuaternion)?s.isRenderTargetTexture?(console.warn("UniformsUtils: Textures of render targets cannot be cloned via cloneUniforms() or mergeUniforms()."),e[t][i]=null):e[t][i]=s.clone():Array.isArray(s)?e[t][i]=s.slice():e[t][i]=s}}return e}function Mt(n){let e={};for(let t=0;t<n.length;t++){let i=hi(n[t]);for(let s in i)e[s]=i[s]}return e}function id(n){let e=[];for(let t=0;t<n.length;t++)e.push(n[t].clone());return e}function tl(n){let e=n.getRenderTarget();return e===null?n.outputColorSpace:e.isXRRenderTarget===!0?e.texture.colorSpace:je.workingColorSpace}var hu={clone:hi,merge:Mt},sd=`void main() {
	gl_Position = projectionMatrix * modelViewMatrix * vec4( position, 1.0 );
}`,rd=`void main() {
	gl_FragColor = vec4( 1.0, 0.0, 0.0, 1.0 );
}`,nn=class extends Hn{constructor(e){super(),this.isShaderMaterial=!0,this.type="ShaderMaterial",this.defines={},this.uniforms={},this.uniformsGroups=[],this.vertexShader=sd,this.fragmentShader=rd,this.linewidth=1,this.wireframe=!1,this.wireframeLinewidth=1,this.fog=!1,this.lights=!1,this.clipping=!1,this.forceSinglePass=!0,this.extensions={clipCullDistance:!1,multiDraw:!1},this.defaultAttributeValues={color:[1,1,1],uv:[0,0],uv1:[0,0]},this.index0AttributeName=void 0,this.uniformsNeedUpdate=!1,this.glslVersion=null,e!==void 0&&this.setValues(e)}copy(e){return super.copy(e),this.fragmentShader=e.fragmentShader,this.vertexShader=e.vertexShader,this.uniforms=hi(e.uniforms),this.uniformsGroups=id(e.uniformsGroups),this.defines=Object.assign({},e.defines),this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.fog=e.fog,this.lights=e.lights,this.clipping=e.clipping,this.extensions=Object.assign({},e.extensions),this.glslVersion=e.glslVersion,this}toJSON(e){let t=super.toJSON(e);t.glslVersion=this.glslVersion,t.uniforms={};for(let s in this.uniforms){let o=this.uniforms[s].value;o&&o.isTexture?t.uniforms[s]={type:"t",value:o.toJSON(e).uuid}:o&&o.isColor?t.uniforms[s]={type:"c",value:o.getHex()}:o&&o.isVector2?t.uniforms[s]={type:"v2",value:o.toArray()}:o&&o.isVector3?t.uniforms[s]={type:"v3",value:o.toArray()}:o&&o.isVector4?t.uniforms[s]={type:"v4",value:o.toArray()}:o&&o.isMatrix3?t.uniforms[s]={type:"m3",value:o.toArray()}:o&&o.isMatrix4?t.uniforms[s]={type:"m4",value:o.toArray()}:t.uniforms[s]={value:o}}Object.keys(this.defines).length>0&&(t.defines=this.defines),t.vertexShader=this.vertexShader,t.fragmentShader=this.fragmentShader,t.lights=this.lights,t.clipping=this.clipping;let i={};for(let s in this.extensions)this.extensions[s]===!0&&(i[s]=!0);return Object.keys(i).length>0&&(t.extensions=i),t}},ys=class extends kt{constructor(){super(),this.isCamera=!0,this.type="Camera",this.matrixWorldInverse=new ft,this.projectionMatrix=new ft,this.projectionMatrixInverse=new ft,this.coordinateSystem=Qt,this._reversedDepth=!1}get reversedDepth(){return this._reversedDepth}copy(e,t){return super.copy(e,t),this.matrixWorldInverse.copy(e.matrixWorldInverse),this.projectionMatrix.copy(e.projectionMatrix),this.projectionMatrixInverse.copy(e.projectionMatrixInverse),this.coordinateSystem=e.coordinateSystem,this}getWorldDirection(e){return super.getWorldDirection(e).negate()}updateMatrixWorld(e){super.updateMatrixWorld(e),this.matrixWorldInverse.copy(this.matrixWorld).invert()}updateWorldMatrix(e,t){super.updateWorldMatrix(e,t),this.matrixWorldInverse.copy(this.matrixWorld).invert()}clone(){return new this.constructor().copy(this)}},On=new k,pc=new $e,mc=new $e,St=class extends ys{constructor(e=50,t=1,i=.1,s=2e3){super(),this.isPerspectiveCamera=!0,this.type="PerspectiveCamera",this.fov=e,this.zoom=1,this.near=i,this.far=s,this.focus=10,this.aspect=t,this.view=null,this.filmGauge=35,this.filmOffset=0,this.updateProjectionMatrix()}copy(e,t){return super.copy(e,t),this.fov=e.fov,this.zoom=e.zoom,this.near=e.near,this.far=e.far,this.focus=e.focus,this.aspect=e.aspect,this.view=e.view===null?null:Object.assign({},e.view),this.filmGauge=e.filmGauge,this.filmOffset=e.filmOffset,this}setFocalLength(e){let t=.5*this.getFilmHeight()/e;this.fov=_r*2*Math.atan(t),this.updateProjectionMatrix()}getFocalLength(){let e=Math.tan(la*.5*this.fov);return .5*this.getFilmHeight()/e}getEffectiveFOV(){return _r*2*Math.atan(Math.tan(la*.5*this.fov)/this.zoom)}getFilmWidth(){return this.filmGauge*Math.min(this.aspect,1)}getFilmHeight(){return this.filmGauge/Math.max(this.aspect,1)}getViewBounds(e,t,i){On.set(-1,-1,.5).applyMatrix4(this.projectionMatrixInverse),t.set(On.x,On.y).multiplyScalar(-e/On.z),On.set(1,1,.5).applyMatrix4(this.projectionMatrixInverse),i.set(On.x,On.y).multiplyScalar(-e/On.z)}getViewSize(e,t){return this.getViewBounds(e,pc,mc),t.subVectors(mc,pc)}setViewOffset(e,t,i,s,r,o){this.aspect=e/t,this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=e,this.view.fullHeight=t,this.view.offsetX=i,this.view.offsetY=s,this.view.width=r,this.view.height=o,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){let e=this.near,t=e*Math.tan(la*.5*this.fov)/this.zoom,i=2*t,s=this.aspect*i,r=-.5*s,o=this.view;if(this.view!==null&&this.view.enabled){let l=o.fullWidth,c=o.fullHeight;r+=o.offsetX*s/l,t-=o.offsetY*i/c,s*=o.width/l,i*=o.height/c}let a=this.filmOffset;a!==0&&(r+=e*a/this.getFilmWidth()),this.projectionMatrix.makePerspective(r,r+s,t,t-i,e,this.far,this.coordinateSystem,this.reversedDepth),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(e){let t=super.toJSON(e);return t.object.fov=this.fov,t.object.zoom=this.zoom,t.object.near=this.near,t.object.far=this.far,t.object.focus=this.focus,t.object.aspect=this.aspect,this.view!==null&&(t.object.view=Object.assign({},this.view)),t.object.filmGauge=this.filmGauge,t.object.filmOffset=this.filmOffset,t}},Ni=-90,Ui=1,Mr=class extends kt{constructor(e,t,i){super(),this.type="CubeCamera",this.renderTarget=i,this.coordinateSystem=null,this.activeMipmapLevel=0;let s=new St(Ni,Ui,e,t);s.layers=this.layers,this.add(s);let r=new St(Ni,Ui,e,t);r.layers=this.layers,this.add(r);let o=new St(Ni,Ui,e,t);o.layers=this.layers,this.add(o);let a=new St(Ni,Ui,e,t);a.layers=this.layers,this.add(a);let l=new St(Ni,Ui,e,t);l.layers=this.layers,this.add(l);let c=new St(Ni,Ui,e,t);c.layers=this.layers,this.add(c)}updateCoordinateSystem(){let e=this.coordinateSystem,t=this.children.concat(),[i,s,r,o,a,l]=t;for(let c of t)this.remove(c);if(e===Qt)i.up.set(0,1,0),i.lookAt(1,0,0),s.up.set(0,1,0),s.lookAt(-1,0,0),r.up.set(0,0,-1),r.lookAt(0,1,0),o.up.set(0,0,1),o.lookAt(0,-1,0),a.up.set(0,1,0),a.lookAt(0,0,1),l.up.set(0,1,0),l.lookAt(0,0,-1);else if(e===us)i.up.set(0,-1,0),i.lookAt(-1,0,0),s.up.set(0,-1,0),s.lookAt(1,0,0),r.up.set(0,0,1),r.lookAt(0,1,0),o.up.set(0,0,-1),o.lookAt(0,-1,0),a.up.set(0,-1,0),a.lookAt(0,0,1),l.up.set(0,-1,0),l.lookAt(0,0,-1);else throw new Error("THREE.CubeCamera.updateCoordinateSystem(): Invalid coordinate system: "+e);for(let c of t)this.add(c),c.updateMatrixWorld()}update(e,t){this.parent===null&&this.updateMatrixWorld();let{renderTarget:i,activeMipmapLevel:s}=this;this.coordinateSystem!==e.coordinateSystem&&(this.coordinateSystem=e.coordinateSystem,this.updateCoordinateSystem());let[r,o,a,l,c,u]=this.children,f=e.getRenderTarget(),p=e.getActiveCubeFace(),m=e.getActiveMipmapLevel(),g=e.xr.enabled;e.xr.enabled=!1;let v=i.texture.generateMipmaps;i.texture.generateMipmaps=!1,e.setRenderTarget(i,0,s),e.render(t,r),e.setRenderTarget(i,1,s),e.render(t,o),e.setRenderTarget(i,2,s),e.render(t,a),e.setRenderTarget(i,3,s),e.render(t,l),e.setRenderTarget(i,4,s),e.render(t,c),i.texture.generateMipmaps=v,e.setRenderTarget(i,5,s),e.render(t,u),e.setRenderTarget(f,p,m),e.xr.enabled=g,i.texture.needsPMREMUpdate=!0}},_s=class extends Bt{constructor(e=[],t=ci,i,s,r,o,a,l,c,u){super(e,t,i,s,r,o,a,l,c,u),this.isCubeTexture=!0,this.flipY=!1}get images(){return this.image}set images(e){this.image=e}},wr=class extends on{constructor(e=1,t={}){super(e,e,t),this.isWebGLCubeRenderTarget=!0;let i={width:e,height:e,depth:1},s=[i,i,i,i,i,i];this.texture=new _s(s),this._setTextureOptions(t),this.texture.isRenderTargetTexture=!0}fromEquirectangularTexture(e,t){this.texture.type=t.type,this.texture.colorSpace=t.colorSpace,this.texture.generateMipmaps=t.generateMipmaps,this.texture.minFilter=t.minFilter,this.texture.magFilter=t.magFilter;let i={uniforms:{tEquirect:{value:null}},vertexShader:`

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
			`},s=new zi(5,5,5),r=new nn({name:"CubemapFromEquirect",uniforms:hi(i.uniforms),vertexShader:i.vertexShader,fragmentShader:i.fragmentShader,side:At,blending:En});r.uniforms.tEquirect.value=t;let o=new qt(s,r),a=t.minFilter;return t.minFilter===Xn&&(t.minFilter=en),new Mr(1,10,this).update(e,o),t.minFilter=a,o.geometry.dispose(),o.material.dispose(),this}clear(e,t=!0,i=!0,s=!0){let r=e.getRenderTarget();for(let o=0;o<6;o++)e.setRenderTarget(this,o),e.clear(t,i,s);e.setRenderTarget(r)}},xn=class extends kt{constructor(){super(),this.isGroup=!0,this.type="Group"}},od={type:"move"},Vi=class{constructor(){this._targetRay=null,this._grip=null,this._hand=null}getHandSpace(){return this._hand===null&&(this._hand=new xn,this._hand.matrixAutoUpdate=!1,this._hand.visible=!1,this._hand.joints={},this._hand.inputState={pinching:!1}),this._hand}getTargetRaySpace(){return this._targetRay===null&&(this._targetRay=new xn,this._targetRay.matrixAutoUpdate=!1,this._targetRay.visible=!1,this._targetRay.hasLinearVelocity=!1,this._targetRay.linearVelocity=new k,this._targetRay.hasAngularVelocity=!1,this._targetRay.angularVelocity=new k),this._targetRay}getGripSpace(){return this._grip===null&&(this._grip=new xn,this._grip.matrixAutoUpdate=!1,this._grip.visible=!1,this._grip.hasLinearVelocity=!1,this._grip.linearVelocity=new k,this._grip.hasAngularVelocity=!1,this._grip.angularVelocity=new k),this._grip}dispatchEvent(e){return this._targetRay!==null&&this._targetRay.dispatchEvent(e),this._grip!==null&&this._grip.dispatchEvent(e),this._hand!==null&&this._hand.dispatchEvent(e),this}connect(e){if(e&&e.hand){let t=this._hand;if(t)for(let i of e.hand.values())this._getHandJoint(t,i)}return this.dispatchEvent({type:"connected",data:e}),this}disconnect(e){return this.dispatchEvent({type:"disconnected",data:e}),this._targetRay!==null&&(this._targetRay.visible=!1),this._grip!==null&&(this._grip.visible=!1),this._hand!==null&&(this._hand.visible=!1),this}update(e,t,i){let s=null,r=null,o=null,a=this._targetRay,l=this._grip,c=this._hand;if(e&&t.session.visibilityState!=="visible-blurred"){if(c&&e.hand){o=!0;for(let v of e.hand.values()){let d=t.getJointPose(v,i),h=this._getHandJoint(c,v);d!==null&&(h.matrix.fromArray(d.transform.matrix),h.matrix.decompose(h.position,h.rotation,h.scale),h.matrixWorldNeedsUpdate=!0,h.jointRadius=d.radius),h.visible=d!==null}let u=c.joints["index-finger-tip"],f=c.joints["thumb-tip"],p=u.position.distanceTo(f.position),m=.02,g=.005;c.inputState.pinching&&p>m+g?(c.inputState.pinching=!1,this.dispatchEvent({type:"pinchend",handedness:e.handedness,target:this})):!c.inputState.pinching&&p<=m-g&&(c.inputState.pinching=!0,this.dispatchEvent({type:"pinchstart",handedness:e.handedness,target:this}))}else l!==null&&e.gripSpace&&(r=t.getPose(e.gripSpace,i),r!==null&&(l.matrix.fromArray(r.transform.matrix),l.matrix.decompose(l.position,l.rotation,l.scale),l.matrixWorldNeedsUpdate=!0,r.linearVelocity?(l.hasLinearVelocity=!0,l.linearVelocity.copy(r.linearVelocity)):l.hasLinearVelocity=!1,r.angularVelocity?(l.hasAngularVelocity=!0,l.angularVelocity.copy(r.angularVelocity)):l.hasAngularVelocity=!1));a!==null&&(s=t.getPose(e.targetRaySpace,i),s===null&&r!==null&&(s=r),s!==null&&(a.matrix.fromArray(s.transform.matrix),a.matrix.decompose(a.position,a.rotation,a.scale),a.matrixWorldNeedsUpdate=!0,s.linearVelocity?(a.hasLinearVelocity=!0,a.linearVelocity.copy(s.linearVelocity)):a.hasLinearVelocity=!1,s.angularVelocity?(a.hasAngularVelocity=!0,a.angularVelocity.copy(s.angularVelocity)):a.hasAngularVelocity=!1,this.dispatchEvent(od)))}return a!==null&&(a.visible=s!==null),l!==null&&(l.visible=r!==null),c!==null&&(c.visible=o!==null),this}_getHandJoint(e,t){if(e.joints[t.jointName]===void 0){let i=new xn;i.matrixAutoUpdate=!1,i.visible=!1,e.joints[t.jointName]=i,e.add(i)}return e.joints[t.jointName]}};var xs=class extends kt{constructor(){super(),this.isScene=!0,this.type="Scene",this.background=null,this.environment=null,this.fog=null,this.backgroundBlurriness=0,this.backgroundIntensity=1,this.backgroundRotation=new an,this.environmentIntensity=1,this.environmentRotation=new an,this.overrideMaterial=null}copy(e,t){return super.copy(e,t),e.background!==null&&(this.background=e.background.clone()),e.environment!==null&&(this.environment=e.environment.clone()),e.fog!==null&&(this.fog=e.fog.clone()),this.backgroundBlurriness=e.backgroundBlurriness,this.backgroundIntensity=e.backgroundIntensity,this.backgroundRotation.copy(e.backgroundRotation),this.environmentIntensity=e.environmentIntensity,this.environmentRotation.copy(e.environmentRotation),e.overrideMaterial!==null&&(this.overrideMaterial=e.overrideMaterial.clone()),this.matrixAutoUpdate=e.matrixAutoUpdate,this}toJSON(e){let t=super.toJSON(e);return this.fog!==null&&(t.object.fog=this.fog.toJSON()),this.backgroundBlurriness>0&&(t.object.backgroundBlurriness=this.backgroundBlurriness),this.backgroundIntensity!==1&&(t.object.backgroundIntensity=this.backgroundIntensity),t.object.backgroundRotation=this.backgroundRotation.toArray(),this.environmentIntensity!==1&&(t.object.environmentIntensity=this.environmentIntensity),t.object.environmentRotation=this.environmentRotation.toArray(),t}};var Ia=new k,ad=new k,ld=new ke,rn=class{constructor(e=new k(1,0,0),t=0){this.isPlane=!0,this.normal=e,this.constant=t}set(e,t){return this.normal.copy(e),this.constant=t,this}setComponents(e,t,i,s){return this.normal.set(e,t,i),this.constant=s,this}setFromNormalAndCoplanarPoint(e,t){return this.normal.copy(e),this.constant=-t.dot(this.normal),this}setFromCoplanarPoints(e,t,i){let s=Ia.subVectors(i,t).cross(ad.subVectors(e,t)).normalize();return this.setFromNormalAndCoplanarPoint(s,e),this}copy(e){return this.normal.copy(e.normal),this.constant=e.constant,this}normalize(){let e=1/this.normal.length();return this.normal.multiplyScalar(e),this.constant*=e,this}negate(){return this.constant*=-1,this.normal.negate(),this}distanceToPoint(e){return this.normal.dot(e)+this.constant}distanceToSphere(e){return this.distanceToPoint(e.center)-e.radius}projectPoint(e,t){return t.copy(e).addScaledVector(this.normal,-this.distanceToPoint(e))}intersectLine(e,t){let i=e.delta(Ia),s=this.normal.dot(i);if(s===0)return this.distanceToPoint(e.start)===0?t.copy(e.start):null;let r=-(e.start.dot(this.normal)+this.constant)/s;return r<0||r>1?null:t.copy(e.start).addScaledVector(i,r)}intersectsLine(e){let t=this.distanceToPoint(e.start),i=this.distanceToPoint(e.end);return t<0&&i>0||i<0&&t>0}intersectsBox(e){return e.intersectsPlane(this)}intersectsSphere(e){return e.intersectsPlane(this)}coplanarPoint(e){return e.copy(this.normal).multiplyScalar(-this.constant)}applyMatrix4(e,t){let i=t||ld.getNormalMatrix(e),s=this.coplanarPoint(Ia).applyMatrix4(e),r=this.normal.applyMatrix3(i).normalize();return this.constant=-s.dot(r),this}translate(e){return this.constant-=e.dot(this.normal),this}equals(e){return e.normal.equals(this.normal)&&e.constant===this.constant}clone(){return new this.constructor().copy(this)}},ni=new ai,cd=new $e(.5,.5),cr=new k,bs=class{constructor(e=new rn,t=new rn,i=new rn,s=new rn,r=new rn,o=new rn){this.planes=[e,t,i,s,r,o]}set(e,t,i,s,r,o){let a=this.planes;return a[0].copy(e),a[1].copy(t),a[2].copy(i),a[3].copy(s),a[4].copy(r),a[5].copy(o),this}copy(e){let t=this.planes;for(let i=0;i<6;i++)t[i].copy(e.planes[i]);return this}setFromProjectionMatrix(e,t=Qt,i=!1){let s=this.planes,r=e.elements,o=r[0],a=r[1],l=r[2],c=r[3],u=r[4],f=r[5],p=r[6],m=r[7],g=r[8],v=r[9],d=r[10],h=r[11],S=r[12],w=r[13],_=r[14],T=r[15];if(s[0].setComponents(c-o,m-u,h-g,T-S).normalize(),s[1].setComponents(c+o,m+u,h+g,T+S).normalize(),s[2].setComponents(c+a,m+f,h+v,T+w).normalize(),s[3].setComponents(c-a,m-f,h-v,T-w).normalize(),i)s[4].setComponents(l,p,d,_).normalize(),s[5].setComponents(c-l,m-p,h-d,T-_).normalize();else if(s[4].setComponents(c-l,m-p,h-d,T-_).normalize(),t===Qt)s[5].setComponents(c+l,m+p,h+d,T+_).normalize();else if(t===us)s[5].setComponents(l,p,d,_).normalize();else throw new Error("THREE.Frustum.setFromProjectionMatrix(): Invalid coordinate system: "+t);return this}intersectsObject(e){if(e.boundingSphere!==void 0)e.boundingSphere===null&&e.computeBoundingSphere(),ni.copy(e.boundingSphere).applyMatrix4(e.matrixWorld);else{let t=e.geometry;t.boundingSphere===null&&t.computeBoundingSphere(),ni.copy(t.boundingSphere).applyMatrix4(e.matrixWorld)}return this.intersectsSphere(ni)}intersectsSprite(e){ni.center.set(0,0,0);let t=cd.distanceTo(e.center);return ni.radius=.7071067811865476+t,ni.applyMatrix4(e.matrixWorld),this.intersectsSphere(ni)}intersectsSphere(e){let t=this.planes,i=e.center,s=-e.radius;for(let r=0;r<6;r++)if(t[r].distanceToPoint(i)<s)return!1;return!0}intersectsBox(e){let t=this.planes;for(let i=0;i<6;i++){let s=t[i];if(cr.x=s.normal.x>0?e.max.x:e.min.x,cr.y=s.normal.y>0?e.max.y:e.min.y,cr.z=s.normal.z>0?e.max.z:e.min.z,s.distanceToPoint(cr)<0)return!1}return!0}containsPoint(e){let t=this.planes;for(let i=0;i<6;i++)if(t[i].distanceToPoint(e)<0)return!1;return!0}clone(){return new this.constructor().copy(this)}};var Hi=class extends Hn{constructor(e){super(),this.isLineBasicMaterial=!0,this.type="LineBasicMaterial",this.color=new He(16777215),this.map=null,this.linewidth=1,this.linecap="round",this.linejoin="round",this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.map=e.map,this.linewidth=e.linewidth,this.linecap=e.linecap,this.linejoin=e.linejoin,this.fog=e.fog,this}},Er=new k,Tr=new k,gc=new ft,as=new fs,ur=new ai,Pa=new k,vc=new k,Ar=class extends kt{constructor(e=new tn,t=new Hi){super(),this.isLine=!0,this.type="Line",this.geometry=e,this.material=t,this.morphTargetDictionary=void 0,this.morphTargetInfluences=void 0,this.updateMorphTargets()}copy(e,t){return super.copy(e,t),this.material=Array.isArray(e.material)?e.material.slice():e.material,this.geometry=e.geometry,this}computeLineDistances(){let e=this.geometry;if(e.index===null){let t=e.attributes.position,i=[0];for(let s=1,r=t.count;s<r;s++)Er.fromBufferAttribute(t,s-1),Tr.fromBufferAttribute(t,s),i[s]=i[s-1],i[s]+=Er.distanceTo(Tr);e.setAttribute("lineDistance",new Tt(i,1))}else console.warn("THREE.Line.computeLineDistances(): Computation only possible with non-indexed BufferGeometry.");return this}raycast(e,t){let i=this.geometry,s=this.matrixWorld,r=e.params.Line.threshold,o=i.drawRange;if(i.boundingSphere===null&&i.computeBoundingSphere(),ur.copy(i.boundingSphere),ur.applyMatrix4(s),ur.radius+=r,e.ray.intersectsSphere(ur)===!1)return;gc.copy(s).invert(),as.copy(e.ray).applyMatrix4(gc);let a=r/((this.scale.x+this.scale.y+this.scale.z)/3),l=a*a,c=this.isLineSegments?2:1,u=i.index,p=i.attributes.position;if(u!==null){let m=Math.max(0,o.start),g=Math.min(u.count,o.start+o.count);for(let v=m,d=g-1;v<d;v+=c){let h=u.getX(v),S=u.getX(v+1),w=hr(this,e,as,l,h,S,v);w&&t.push(w)}if(this.isLineLoop){let v=u.getX(g-1),d=u.getX(m),h=hr(this,e,as,l,v,d,g-1);h&&t.push(h)}}else{let m=Math.max(0,o.start),g=Math.min(p.count,o.start+o.count);for(let v=m,d=g-1;v<d;v+=c){let h=hr(this,e,as,l,v,v+1,v);h&&t.push(h)}if(this.isLineLoop){let v=hr(this,e,as,l,g-1,m,g-1);v&&t.push(v)}}}updateMorphTargets(){let t=this.geometry.morphAttributes,i=Object.keys(t);if(i.length>0){let s=t[i[0]];if(s!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let r=0,o=s.length;r<o;r++){let a=s[r].name||String(r);this.morphTargetInfluences.push(0),this.morphTargetDictionary[a]=r}}}}};function hr(n,e,t,i,s,r,o){let a=n.geometry.attributes.position;if(Er.fromBufferAttribute(a,s),Tr.fromBufferAttribute(a,r),t.distanceSqToSegment(Er,Tr,Pa,vc)>i)return;Pa.applyMatrix4(n.matrixWorld);let c=e.ray.origin.distanceTo(Pa);if(!(c<e.near||c>e.far))return{distance:c,point:vc.clone().applyMatrix4(n.matrixWorld),index:o,face:null,faceIndex:null,barycoord:null,object:n}}var yc=new k,_c=new k,Ss=class extends Ar{constructor(e,t){super(e,t),this.isLineSegments=!0,this.type="LineSegments"}computeLineDistances(){let e=this.geometry;if(e.index===null){let t=e.attributes.position,i=[];for(let s=0,r=t.count;s<r;s+=2)yc.fromBufferAttribute(t,s),_c.fromBufferAttribute(t,s+1),i[s]=s===0?0:i[s-1],i[s+1]=i[s]+yc.distanceTo(_c);e.setAttribute("lineDistance",new Tt(i,1))}else console.warn("THREE.LineSegments.computeLineDistances(): Computation only possible with non-indexed BufferGeometry.");return this}};var Ms=class extends Bt{constructor(e,t,i=qn,s,r,o,a=Xt,l=Xt,c,u=Oi,f=1){if(u!==Oi&&u!==qi)throw new Error("DepthTexture format must be either THREE.DepthFormat or THREE.DepthStencilFormat");let p={width:e,height:t,depth:f};super(p,s,r,o,a,l,u,i,c),this.isDepthTexture=!0,this.flipY=!1,this.generateMipmaps=!1,this.compareFunction=null}copy(e){return super.copy(e),this.source=new ki(Object.assign({},e.image)),this.compareFunction=e.compareFunction,this}toJSON(e){let t=super.toJSON(e);return this.compareFunction!==null&&(t.compareFunction=this.compareFunction),t}},ws=class extends Bt{constructor(e=null){super(),this.sourceTexture=e,this.isExternalTexture=!0}copy(e){return super.copy(e),this.sourceTexture=e.sourceTexture,this}};var Es=class n extends tn{constructor(e=1,t=1,i=1,s=1){super(),this.type="PlaneGeometry",this.parameters={width:e,height:t,widthSegments:i,heightSegments:s};let r=e/2,o=t/2,a=Math.floor(i),l=Math.floor(s),c=a+1,u=l+1,f=e/a,p=t/l,m=[],g=[],v=[],d=[];for(let h=0;h<u;h++){let S=h*p-o;for(let w=0;w<c;w++){let _=w*f-r;g.push(_,-S,0),v.push(0,0,1),d.push(w/a),d.push(1-h/l)}}for(let h=0;h<l;h++)for(let S=0;S<a;S++){let w=S+c*h,_=S+c*(h+1),T=S+1+c*(h+1),A=S+1+c*h;m.push(w,_,A),m.push(_,T,A)}this.setIndex(m),this.setAttribute("position",new Tt(g,3)),this.setAttribute("normal",new Tt(v,3)),this.setAttribute("uv",new Tt(d,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new n(e.width,e.height,e.widthSegments,e.heightSegments)}};var Cr=class extends Hn{constructor(e){super(),this.isMeshDepthMaterial=!0,this.type="MeshDepthMaterial",this.depthPacking=$c,this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.wireframe=!1,this.wireframeLinewidth=1,this.setValues(e)}copy(e){return super.copy(e),this.depthPacking=e.depthPacking,this.map=e.map,this.alphaMap=e.alphaMap,this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this}},Rr=class extends Hn{constructor(e){super(),this.isMeshDistanceMaterial=!0,this.type="MeshDistanceMaterial",this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.setValues(e)}copy(e){return super.copy(e),this.map=e.map,this.alphaMap=e.alphaMap,this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this}};function dr(n,e){return!n||n.constructor===e?n:typeof e.BYTES_PER_ELEMENT=="number"?new e(n):Array.prototype.slice.call(n)}function ud(n){return ArrayBuffer.isView(n)&&!(n instanceof DataView)}var li=class{constructor(e,t,i,s){this.parameterPositions=e,this._cachedIndex=0,this.resultBuffer=s!==void 0?s:new t.constructor(i),this.sampleValues=t,this.valueSize=i,this.settings=null,this.DefaultSettings_={}}evaluate(e){let t=this.parameterPositions,i=this._cachedIndex,s=t[i],r=t[i-1];n:{e:{let o;t:{i:if(!(e<s)){for(let a=i+2;;){if(s===void 0){if(e<r)break i;return i=t.length,this._cachedIndex=i,this.copySampleValue_(i-1)}if(i===a)break;if(r=s,s=t[++i],e<s)break e}o=t.length;break t}if(!(e>=r)){let a=t[1];e<a&&(i=2,r=a);for(let l=i-2;;){if(r===void 0)return this._cachedIndex=0,this.copySampleValue_(0);if(i===l)break;if(s=r,r=t[--i-1],e>=r)break e}o=i,i=0;break t}break n}for(;i<o;){let a=i+o>>>1;e<t[a]?o=a:i=a+1}if(s=t[i],r=t[i-1],r===void 0)return this._cachedIndex=0,this.copySampleValue_(0);if(s===void 0)return i=t.length,this._cachedIndex=i,this.copySampleValue_(i-1)}this._cachedIndex=i,this.intervalChanged_(i,r,s)}return this.interpolate_(i,r,e,s)}getSettings_(){return this.settings||this.DefaultSettings_}copySampleValue_(e){let t=this.resultBuffer,i=this.sampleValues,s=this.valueSize,r=e*s;for(let o=0;o!==s;++o)t[o]=i[r+o];return t}interpolate_(){throw new Error("call to abstract method")}intervalChanged_(){}},Ir=class extends li{constructor(e,t,i,s){super(e,t,i,s),this._weightPrev=-0,this._offsetPrev=-0,this._weightNext=-0,this._offsetNext=-0,this.DefaultSettings_={endingStart:La,endingEnd:La}}intervalChanged_(e,t,i){let s=this.parameterPositions,r=e-2,o=e+1,a=s[r],l=s[o];if(a===void 0)switch(this.getSettings_().endingStart){case Da:r=e,a=2*t-i;break;case Na:r=s.length-2,a=t+s[r]-s[r+1];break;default:r=e,a=i}if(l===void 0)switch(this.getSettings_().endingEnd){case Da:o=e,l=2*i-t;break;case Na:o=1,l=i+s[1]-s[0];break;default:o=e-1,l=t}let c=(i-t)*.5,u=this.valueSize;this._weightPrev=c/(t-a),this._weightNext=c/(l-i),this._offsetPrev=r*u,this._offsetNext=o*u}interpolate_(e,t,i,s){let r=this.resultBuffer,o=this.sampleValues,a=this.valueSize,l=e*a,c=l-a,u=this._offsetPrev,f=this._offsetNext,p=this._weightPrev,m=this._weightNext,g=(i-t)/(s-t),v=g*g,d=v*g,h=-p*d+2*p*v-p*g,S=(1+p)*d+(-1.5-2*p)*v+(-.5+p)*g+1,w=(-1-m)*d+(1.5+m)*v+.5*g,_=m*d-m*v;for(let T=0;T!==a;++T)r[T]=h*o[u+T]+S*o[c+T]+w*o[l+T]+_*o[f+T];return r}},Pr=class extends li{constructor(e,t,i,s){super(e,t,i,s)}interpolate_(e,t,i,s){let r=this.resultBuffer,o=this.sampleValues,a=this.valueSize,l=e*a,c=l-a,u=(i-t)/(s-t),f=1-u;for(let p=0;p!==a;++p)r[p]=o[c+p]*f+o[l+p]*u;return r}},Lr=class extends li{constructor(e,t,i,s){super(e,t,i,s)}interpolate_(e){return this.copySampleValue_(e-1)}},zt=class{constructor(e,t,i,s){if(e===void 0)throw new Error("THREE.KeyframeTrack: track name is undefined");if(t===void 0||t.length===0)throw new Error("THREE.KeyframeTrack: no keyframes in track named "+e);this.name=e,this.times=dr(t,this.TimeBufferType),this.values=dr(i,this.ValueBufferType),this.setInterpolation(s||this.DefaultInterpolation)}static toJSON(e){let t=e.constructor,i;if(t.toJSON!==this.toJSON)i=t.toJSON(e);else{i={name:e.name,times:dr(e.times,Array),values:dr(e.values,Array)};let s=e.getInterpolation();s!==e.DefaultInterpolation&&(i.interpolation=s)}return i.type=e.ValueTypeName,i}InterpolantFactoryMethodDiscrete(e){return new Lr(this.times,this.values,this.getValueSize(),e)}InterpolantFactoryMethodLinear(e){return new Pr(this.times,this.values,this.getValueSize(),e)}InterpolantFactoryMethodSmooth(e){return new Ir(this.times,this.values,this.getValueSize(),e)}setInterpolation(e){let t;switch(e){case ls:t=this.InterpolantFactoryMethodDiscrete;break;case yr:t=this.InterpolantFactoryMethodLinear;break;case fr:t=this.InterpolantFactoryMethodSmooth;break}if(t===void 0){let i="unsupported interpolation for "+this.ValueTypeName+" keyframe track named "+this.name;if(this.createInterpolant===void 0)if(e!==this.DefaultInterpolation)this.setInterpolation(this.DefaultInterpolation);else throw new Error(i);return console.warn("THREE.KeyframeTrack:",i),this}return this.createInterpolant=t,this}getInterpolation(){switch(this.createInterpolant){case this.InterpolantFactoryMethodDiscrete:return ls;case this.InterpolantFactoryMethodLinear:return yr;case this.InterpolantFactoryMethodSmooth:return fr}}getValueSize(){return this.values.length/this.times.length}shift(e){if(e!==0){let t=this.times;for(let i=0,s=t.length;i!==s;++i)t[i]+=e}return this}scale(e){if(e!==1){let t=this.times;for(let i=0,s=t.length;i!==s;++i)t[i]*=e}return this}trim(e,t){let i=this.times,s=i.length,r=0,o=s-1;for(;r!==s&&i[r]<e;)++r;for(;o!==-1&&i[o]>t;)--o;if(++o,r!==0||o!==s){r>=o&&(o=Math.max(o,1),r=o-1);let a=this.getValueSize();this.times=i.slice(r,o),this.values=this.values.slice(r*a,o*a)}return this}validate(){let e=!0,t=this.getValueSize();t-Math.floor(t)!==0&&(console.error("THREE.KeyframeTrack: Invalid value size in track.",this),e=!1);let i=this.times,s=this.values,r=i.length;r===0&&(console.error("THREE.KeyframeTrack: Track is empty.",this),e=!1);let o=null;for(let a=0;a!==r;a++){let l=i[a];if(typeof l=="number"&&isNaN(l)){console.error("THREE.KeyframeTrack: Time is not a valid number.",this,a,l),e=!1;break}if(o!==null&&o>l){console.error("THREE.KeyframeTrack: Out of order keys.",this,a,l,o),e=!1;break}o=l}if(s!==void 0&&ud(s))for(let a=0,l=s.length;a!==l;++a){let c=s[a];if(isNaN(c)){console.error("THREE.KeyframeTrack: Value is not a valid number.",this,a,c),e=!1;break}}return e}optimize(){let e=this.times.slice(),t=this.values.slice(),i=this.getValueSize(),s=this.getInterpolation()===fr,r=e.length-1,o=1;for(let a=1;a<r;++a){let l=!1,c=e[a],u=e[a+1];if(c!==u&&(a!==1||c!==e[0]))if(s)l=!0;else{let f=a*i,p=f-i,m=f+i;for(let g=0;g!==i;++g){let v=t[f+g];if(v!==t[p+g]||v!==t[m+g]){l=!0;break}}}if(l){if(a!==o){e[o]=e[a];let f=a*i,p=o*i;for(let m=0;m!==i;++m)t[p+m]=t[f+m]}++o}}if(r>0){e[o]=e[r];for(let a=r*i,l=o*i,c=0;c!==i;++c)t[l+c]=t[a+c];++o}return o!==e.length?(this.times=e.slice(0,o),this.values=t.slice(0,o*i)):(this.times=e,this.values=t),this}clone(){let e=this.times.slice(),t=this.values.slice(),i=this.constructor,s=new i(this.name,e,t);return s.createInterpolant=this.createInterpolant,s}};zt.prototype.ValueTypeName="";zt.prototype.TimeBufferType=Float32Array;zt.prototype.ValueBufferType=Float32Array;zt.prototype.DefaultInterpolation=yr;var Gn=class extends zt{constructor(e,t,i){super(e,t,i)}};Gn.prototype.ValueTypeName="bool";Gn.prototype.ValueBufferType=Array;Gn.prototype.DefaultInterpolation=ls;Gn.prototype.InterpolantFactoryMethodLinear=void 0;Gn.prototype.InterpolantFactoryMethodSmooth=void 0;var Dr=class extends zt{constructor(e,t,i,s){super(e,t,i,s)}};Dr.prototype.ValueTypeName="color";var Nr=class extends zt{constructor(e,t,i,s){super(e,t,i,s)}};Nr.prototype.ValueTypeName="number";var Ur=class extends li{constructor(e,t,i,s){super(e,t,i,s)}interpolate_(e,t,i,s){let r=this.resultBuffer,o=this.sampleValues,a=this.valueSize,l=(i-t)/(s-t),c=e*a;for(let u=c+a;c!==u;c+=4)wn.slerpFlat(r,0,o,c-a,o,c,l);return r}},Ts=class extends zt{constructor(e,t,i,s){super(e,t,i,s)}InterpolantFactoryMethodLinear(e){return new Ur(this.times,this.values,this.getValueSize(),e)}};Ts.prototype.ValueTypeName="quaternion";Ts.prototype.InterpolantFactoryMethodSmooth=void 0;var Wn=class extends zt{constructor(e,t,i){super(e,t,i)}};Wn.prototype.ValueTypeName="string";Wn.prototype.ValueBufferType=Array;Wn.prototype.DefaultInterpolation=ls;Wn.prototype.InterpolantFactoryMethodLinear=void 0;Wn.prototype.InterpolantFactoryMethodSmooth=void 0;var Fr=class extends zt{constructor(e,t,i,s){super(e,t,i,s)}};Fr.prototype.ValueTypeName="vector";var Or=class{constructor(e,t,i){let s=this,r=!1,o=0,a=0,l,c=[];this.onStart=void 0,this.onLoad=e,this.onProgress=t,this.onError=i,this.abortController=new AbortController,this.itemStart=function(u){a++,r===!1&&s.onStart!==void 0&&s.onStart(u,o,a),r=!0},this.itemEnd=function(u){o++,s.onProgress!==void 0&&s.onProgress(u,o,a),o===a&&(r=!1,s.onLoad!==void 0&&s.onLoad())},this.itemError=function(u){s.onError!==void 0&&s.onError(u)},this.resolveURL=function(u){return l?l(u):u},this.setURLModifier=function(u){return l=u,this},this.addHandler=function(u,f){return c.push(u,f),this},this.removeHandler=function(u){let f=c.indexOf(u);return f!==-1&&c.splice(f,2),this},this.getHandler=function(u){for(let f=0,p=c.length;f<p;f+=2){let m=c[f],g=c[f+1];if(m.global&&(m.lastIndex=0),m.test(u))return g}return null},this.abort=function(){return this.abortController.abort(),this.abortController=new AbortController,this}}},du=new Or,Br=class{constructor(e){this.manager=e!==void 0?e:du,this.crossOrigin="anonymous",this.withCredentials=!1,this.path="",this.resourcePath="",this.requestHeader={}}load(){}loadAsync(e,t){let i=this;return new Promise(function(s,r){i.load(e,s,t,r)})}parse(){}setCrossOrigin(e){return this.crossOrigin=e,this}setWithCredentials(e){return this.withCredentials=e,this}setPath(e){return this.path=e,this}setResourcePath(e){return this.resourcePath=e,this}setRequestHeader(e){return this.requestHeader=e,this}abort(){return this}};Br.DEFAULT_MATERIAL_NAME="__DEFAULT";var kr=class extends ys{constructor(e=-1,t=1,i=1,s=-1,r=.1,o=2e3){super(),this.isOrthographicCamera=!0,this.type="OrthographicCamera",this.zoom=1,this.view=null,this.left=e,this.right=t,this.top=i,this.bottom=s,this.near=r,this.far=o,this.updateProjectionMatrix()}copy(e,t){return super.copy(e,t),this.left=e.left,this.right=e.right,this.top=e.top,this.bottom=e.bottom,this.near=e.near,this.far=e.far,this.zoom=e.zoom,this.view=e.view===null?null:Object.assign({},e.view),this}setViewOffset(e,t,i,s,r,o){this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=e,this.view.fullHeight=t,this.view.offsetX=i,this.view.offsetY=s,this.view.width=r,this.view.height=o,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){let e=(this.right-this.left)/(2*this.zoom),t=(this.top-this.bottom)/(2*this.zoom),i=(this.right+this.left)/2,s=(this.top+this.bottom)/2,r=i-e,o=i+e,a=s+t,l=s-t;if(this.view!==null&&this.view.enabled){let c=(this.right-this.left)/this.view.fullWidth/this.zoom,u=(this.top-this.bottom)/this.view.fullHeight/this.zoom;r+=c*this.view.offsetX,o=r+c*this.view.width,a-=u*this.view.offsetY,l=a-u*this.view.height}this.projectionMatrix.makeOrthographic(r,o,a,l,this.near,this.far,this.coordinateSystem,this.reversedDepth),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(e){let t=super.toJSON(e);return t.object.zoom=this.zoom,t.object.left=this.left,t.object.right=this.right,t.object.top=this.top,t.object.bottom=this.bottom,t.object.near=this.near,t.object.far=this.far,this.view!==null&&(t.object.view=Object.assign({},this.view)),t}};var zr=class extends St{constructor(e=[]){super(),this.isArrayCamera=!0,this.isMultiViewCamera=!1,this.cameras=e}};var nl="\\[\\]\\.:\\/",hd=new RegExp("["+nl+"]","g"),il="[^"+nl+"]",dd="[^"+nl.replace("\\.","")+"]",fd=/((?:WC+[\/:])*)/.source.replace("WC",il),pd=/(WCOD+)?/.source.replace("WCOD",dd),md=/(?:\.(WC+)(?:\[(.+)\])?)?/.source.replace("WC",il),gd=/\.(WC+)(?:\[(.+)\])?/.source.replace("WC",il),vd=new RegExp("^"+fd+pd+md+gd+"$"),yd=["material","materials","bones","map"],Oa=class{constructor(e,t,i){let s=i||rt.parseTrackName(t);this._targetGroup=e,this._bindings=e.subscribe_(t,s)}getValue(e,t){this.bind();let i=this._targetGroup.nCachedObjects_,s=this._bindings[i];s!==void 0&&s.getValue(e,t)}setValue(e,t){let i=this._bindings;for(let s=this._targetGroup.nCachedObjects_,r=i.length;s!==r;++s)i[s].setValue(e,t)}bind(){let e=this._bindings;for(let t=this._targetGroup.nCachedObjects_,i=e.length;t!==i;++t)e[t].bind()}unbind(){let e=this._bindings;for(let t=this._targetGroup.nCachedObjects_,i=e.length;t!==i;++t)e[t].unbind()}},rt=class n{constructor(e,t,i){this.path=t,this.parsedPath=i||n.parseTrackName(t),this.node=n.findNode(e,this.parsedPath.nodeName),this.rootNode=e,this.getValue=this._getValue_unbound,this.setValue=this._setValue_unbound}static create(e,t,i){return e&&e.isAnimationObjectGroup?new n.Composite(e,t,i):new n(e,t,i)}static sanitizeNodeName(e){return e.replace(/\s/g,"_").replace(hd,"")}static parseTrackName(e){let t=vd.exec(e);if(t===null)throw new Error("PropertyBinding: Cannot parse trackName: "+e);let i={nodeName:t[2],objectName:t[3],objectIndex:t[4],propertyName:t[5],propertyIndex:t[6]},s=i.nodeName&&i.nodeName.lastIndexOf(".");if(s!==void 0&&s!==-1){let r=i.nodeName.substring(s+1);yd.indexOf(r)!==-1&&(i.nodeName=i.nodeName.substring(0,s),i.objectName=r)}if(i.propertyName===null||i.propertyName.length===0)throw new Error("PropertyBinding: can not parse propertyName from trackName: "+e);return i}static findNode(e,t){if(t===void 0||t===""||t==="."||t===-1||t===e.name||t===e.uuid)return e;if(e.skeleton){let i=e.skeleton.getBoneByName(t);if(i!==void 0)return i}if(e.children){let i=function(r){for(let o=0;o<r.length;o++){let a=r[o];if(a.name===t||a.uuid===t)return a;let l=i(a.children);if(l)return l}return null},s=i(e.children);if(s)return s}return null}_getValue_unavailable(){}_setValue_unavailable(){}_getValue_direct(e,t){e[t]=this.targetObject[this.propertyName]}_getValue_array(e,t){let i=this.resolvedProperty;for(let s=0,r=i.length;s!==r;++s)e[t++]=i[s]}_getValue_arrayElement(e,t){e[t]=this.resolvedProperty[this.propertyIndex]}_getValue_toArray(e,t){this.resolvedProperty.toArray(e,t)}_setValue_direct(e,t){this.targetObject[this.propertyName]=e[t]}_setValue_direct_setNeedsUpdate(e,t){this.targetObject[this.propertyName]=e[t],this.targetObject.needsUpdate=!0}_setValue_direct_setMatrixWorldNeedsUpdate(e,t){this.targetObject[this.propertyName]=e[t],this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_array(e,t){let i=this.resolvedProperty;for(let s=0,r=i.length;s!==r;++s)i[s]=e[t++]}_setValue_array_setNeedsUpdate(e,t){let i=this.resolvedProperty;for(let s=0,r=i.length;s!==r;++s)i[s]=e[t++];this.targetObject.needsUpdate=!0}_setValue_array_setMatrixWorldNeedsUpdate(e,t){let i=this.resolvedProperty;for(let s=0,r=i.length;s!==r;++s)i[s]=e[t++];this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_arrayElement(e,t){this.resolvedProperty[this.propertyIndex]=e[t]}_setValue_arrayElement_setNeedsUpdate(e,t){this.resolvedProperty[this.propertyIndex]=e[t],this.targetObject.needsUpdate=!0}_setValue_arrayElement_setMatrixWorldNeedsUpdate(e,t){this.resolvedProperty[this.propertyIndex]=e[t],this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_fromArray(e,t){this.resolvedProperty.fromArray(e,t)}_setValue_fromArray_setNeedsUpdate(e,t){this.resolvedProperty.fromArray(e,t),this.targetObject.needsUpdate=!0}_setValue_fromArray_setMatrixWorldNeedsUpdate(e,t){this.resolvedProperty.fromArray(e,t),this.targetObject.matrixWorldNeedsUpdate=!0}_getValue_unbound(e,t){this.bind(),this.getValue(e,t)}_setValue_unbound(e,t){this.bind(),this.setValue(e,t)}bind(){let e=this.node,t=this.parsedPath,i=t.objectName,s=t.propertyName,r=t.propertyIndex;if(e||(e=n.findNode(this.rootNode,t.nodeName),this.node=e),this.getValue=this._getValue_unavailable,this.setValue=this._setValue_unavailable,!e){console.warn("THREE.PropertyBinding: No target node found for track: "+this.path+".");return}if(i){let c=t.objectIndex;switch(i){case"materials":if(!e.material){console.error("THREE.PropertyBinding: Can not bind to material as node does not have a material.",this);return}if(!e.material.materials){console.error("THREE.PropertyBinding: Can not bind to material.materials as node.material does not have a materials array.",this);return}e=e.material.materials;break;case"bones":if(!e.skeleton){console.error("THREE.PropertyBinding: Can not bind to bones as node does not have a skeleton.",this);return}e=e.skeleton.bones;for(let u=0;u<e.length;u++)if(e[u].name===c){c=u;break}break;case"map":if("map"in e){e=e.map;break}if(!e.material){console.error("THREE.PropertyBinding: Can not bind to material as node does not have a material.",this);return}if(!e.material.map){console.error("THREE.PropertyBinding: Can not bind to material.map as node.material does not have a map.",this);return}e=e.material.map;break;default:if(e[i]===void 0){console.error("THREE.PropertyBinding: Can not bind to objectName of node undefined.",this);return}e=e[i]}if(c!==void 0){if(e[c]===void 0){console.error("THREE.PropertyBinding: Trying to bind to objectIndex of objectName, but is undefined.",this,e);return}e=e[c]}}let o=e[s];if(o===void 0){let c=t.nodeName;console.error("THREE.PropertyBinding: Trying to update property for track: "+c+"."+s+" but it wasn't found.",e);return}let a=this.Versioning.None;this.targetObject=e,e.isMaterial===!0?a=this.Versioning.NeedsUpdate:e.isObject3D===!0&&(a=this.Versioning.MatrixWorldNeedsUpdate);let l=this.BindingType.Direct;if(r!==void 0){if(s==="morphTargetInfluences"){if(!e.geometry){console.error("THREE.PropertyBinding: Can not bind to morphTargetInfluences because node does not have a geometry.",this);return}if(!e.geometry.morphAttributes){console.error("THREE.PropertyBinding: Can not bind to morphTargetInfluences because node does not have a geometry.morphAttributes.",this);return}e.morphTargetDictionary[r]!==void 0&&(r=e.morphTargetDictionary[r])}l=this.BindingType.ArrayElement,this.resolvedProperty=o,this.propertyIndex=r}else o.fromArray!==void 0&&o.toArray!==void 0?(l=this.BindingType.HasFromToArray,this.resolvedProperty=o):Array.isArray(o)?(l=this.BindingType.EntireArray,this.resolvedProperty=o):this.propertyName=s;this.getValue=this.GetterByBindingType[l],this.setValue=this.SetterByBindingTypeAndVersioning[l][a]}unbind(){this.node=null,this.getValue=this._getValue_unbound,this.setValue=this._setValue_unbound}};rt.Composite=Oa;rt.prototype.BindingType={Direct:0,EntireArray:1,ArrayElement:2,HasFromToArray:3};rt.prototype.Versioning={None:0,NeedsUpdate:1,MatrixWorldNeedsUpdate:2};rt.prototype.GetterByBindingType=[rt.prototype._getValue_direct,rt.prototype._getValue_array,rt.prototype._getValue_arrayElement,rt.prototype._getValue_toArray];rt.prototype.SetterByBindingTypeAndVersioning=[[rt.prototype._setValue_direct,rt.prototype._setValue_direct_setNeedsUpdate,rt.prototype._setValue_direct_setMatrixWorldNeedsUpdate],[rt.prototype._setValue_array,rt.prototype._setValue_array_setNeedsUpdate,rt.prototype._setValue_array_setMatrixWorldNeedsUpdate],[rt.prototype._setValue_arrayElement,rt.prototype._setValue_arrayElement_setNeedsUpdate,rt.prototype._setValue_arrayElement_setMatrixWorldNeedsUpdate],[rt.prototype._setValue_fromArray,rt.prototype._setValue_fromArray_setNeedsUpdate,rt.prototype._setValue_fromArray_setMatrixWorldNeedsUpdate]];var Q0=new Float32Array(1);function sl(n,e,t,i){let s=_d(i);switch(t){case Ya:return n*e;case Ja:return n*e/s.components*s.byteLength;case eo:return n*e/s.components*s.byteLength;case $a:return n*e*2/s.components*s.byteLength;case to:return n*e*2/s.components*s.byteLength;case Za:return n*e*3/s.components*s.byteLength;case jt:return n*e*4/s.components*s.byteLength;case no:return n*e*4/s.components*s.byteLength;case Is:case Ps:return Math.floor((n+3)/4)*Math.floor((e+3)/4)*8;case Ls:case Ds:return Math.floor((n+3)/4)*Math.floor((e+3)/4)*16;case so:case oo:return Math.max(n,16)*Math.max(e,8)/4;case io:case ro:return Math.max(n,8)*Math.max(e,8)/2;case ao:case lo:return Math.floor((n+3)/4)*Math.floor((e+3)/4)*8;case co:return Math.floor((n+3)/4)*Math.floor((e+3)/4)*16;case uo:return Math.floor((n+3)/4)*Math.floor((e+3)/4)*16;case ho:return Math.floor((n+4)/5)*Math.floor((e+3)/4)*16;case fo:return Math.floor((n+4)/5)*Math.floor((e+4)/5)*16;case po:return Math.floor((n+5)/6)*Math.floor((e+4)/5)*16;case mo:return Math.floor((n+5)/6)*Math.floor((e+5)/6)*16;case go:return Math.floor((n+7)/8)*Math.floor((e+4)/5)*16;case vo:return Math.floor((n+7)/8)*Math.floor((e+5)/6)*16;case yo:return Math.floor((n+7)/8)*Math.floor((e+7)/8)*16;case _o:return Math.floor((n+9)/10)*Math.floor((e+4)/5)*16;case xo:return Math.floor((n+9)/10)*Math.floor((e+5)/6)*16;case bo:return Math.floor((n+9)/10)*Math.floor((e+7)/8)*16;case So:return Math.floor((n+9)/10)*Math.floor((e+9)/10)*16;case Mo:return Math.floor((n+11)/12)*Math.floor((e+9)/10)*16;case wo:return Math.floor((n+11)/12)*Math.floor((e+11)/12)*16;case Eo:case To:case Ao:return Math.ceil(n/4)*Math.ceil(e/4)*16;case Co:case Ro:return Math.ceil(n/4)*Math.ceil(e/4)*8;case Io:case Po:return Math.ceil(n/4)*Math.ceil(e/4)*16}throw new Error(`Unable to determine texture byte length for ${t} format.`)}function _d(n){switch(n){case un:case Wa:return{byteLength:1,components:1};case Gi:case Xa:case Wi:return{byteLength:2,components:1};case Kr:case Qr:return{byteLength:2,components:4};case qn:case $r:case hn:return{byteLength:4,components:1};case qa:case ja:return{byteLength:4,components:3}}throw new Error(`Unknown texture type ${n}.`)}typeof window<"u"&&(__jarvisThreeMarker?console.warn("WARNING: Multiple instances of Three.js being imported."):__jarvisThreeMarker="180");function Fu(){let n=null,e=!1,t=null,i=null;function s(r,o){t(r,o),i=n.requestAnimationFrame(s)}return{start:function(){e!==!0&&t!==null&&(i=n.requestAnimationFrame(s),e=!0)},stop:function(){n.cancelAnimationFrame(i),e=!1},setAnimationLoop:function(r){t=r},setContext:function(r){n=r}}}function bd(n){let e=new WeakMap;function t(a,l){let c=a.array,u=a.usage,f=c.byteLength,p=n.createBuffer();n.bindBuffer(l,p),n.bufferData(l,c,u),a.onUploadCallback();let m;if(c instanceof Float32Array)m=n.FLOAT;else if(typeof Float16Array<"u"&&c instanceof Float16Array)m=n.HALF_FLOAT;else if(c instanceof Uint16Array)a.isFloat16BufferAttribute?m=n.HALF_FLOAT:m=n.UNSIGNED_SHORT;else if(c instanceof Int16Array)m=n.SHORT;else if(c instanceof Uint32Array)m=n.UNSIGNED_INT;else if(c instanceof Int32Array)m=n.INT;else if(c instanceof Int8Array)m=n.BYTE;else if(c instanceof Uint8Array)m=n.UNSIGNED_BYTE;else if(c instanceof Uint8ClampedArray)m=n.UNSIGNED_BYTE;else throw new Error("THREE.WebGLAttributes: Unsupported buffer data format: "+c);return{buffer:p,type:m,bytesPerElement:c.BYTES_PER_ELEMENT,version:a.version,size:f}}function i(a,l,c){let u=l.array,f=l.updateRanges;if(n.bindBuffer(c,a),f.length===0)n.bufferSubData(c,0,u);else{f.sort((m,g)=>m.start-g.start);let p=0;for(let m=1;m<f.length;m++){let g=f[p],v=f[m];v.start<=g.start+g.count+1?g.count=Math.max(g.count,v.start+v.count-g.start):(++p,f[p]=v)}f.length=p+1;for(let m=0,g=f.length;m<g;m++){let v=f[m];n.bufferSubData(c,v.start*u.BYTES_PER_ELEMENT,u,v.start,v.count)}l.clearUpdateRanges()}l.onUploadCallback()}function s(a){return a.isInterleavedBufferAttribute&&(a=a.data),e.get(a)}function r(a){a.isInterleavedBufferAttribute&&(a=a.data);let l=e.get(a);l&&(n.deleteBuffer(l.buffer),e.delete(a))}function o(a,l){if(a.isInterleavedBufferAttribute&&(a=a.data),a.isGLBufferAttribute){let u=e.get(a);(!u||u.version<a.version)&&e.set(a,{buffer:a.buffer,type:a.type,bytesPerElement:a.elementSize,version:a.version});return}let c=e.get(a);if(c===void 0)e.set(a,t(a,l));else if(c.version<a.version){if(c.size!==a.array.byteLength)throw new Error("THREE.WebGLAttributes: The size of the buffer attribute's array buffer does not match the original size. Resizing buffer attributes is not supported.");i(c.buffer,a,l),c.version=a.version}}return{get:s,remove:r,update:o}}var Sd=`#ifdef USE_ALPHAHASH
	if ( diffuseColor.a < getAlphaHashThreshold( vPosition ) ) discard;
#endif`,Md=`#ifdef USE_ALPHAHASH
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
#endif`,wd=`#ifdef USE_ALPHAMAP
	diffuseColor.a *= texture2D( alphaMap, vAlphaMapUv ).g;
#endif`,Ed=`#ifdef USE_ALPHAMAP
	uniform sampler2D alphaMap;
#endif`,Td=`#ifdef USE_ALPHATEST
	#ifdef ALPHA_TO_COVERAGE
	diffuseColor.a = smoothstep( alphaTest, alphaTest + fwidth( diffuseColor.a ), diffuseColor.a );
	if ( diffuseColor.a == 0.0 ) discard;
	#else
	if ( diffuseColor.a < alphaTest ) discard;
	#endif
#endif`,Ad=`#ifdef USE_ALPHATEST
	uniform float alphaTest;
#endif`,Cd=`#ifdef USE_AOMAP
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
#endif`,Rd=`#ifdef USE_AOMAP
	uniform sampler2D aoMap;
	uniform float aoMapIntensity;
#endif`,Id=`#ifdef USE_BATCHING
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
#endif`,Pd=`#ifdef USE_BATCHING
	mat4 batchingMatrix = getBatchingMatrix( getIndirectIndex( gl_DrawID ) );
#endif`,Ld=`vec3 transformed = vec3( position );
#ifdef USE_ALPHAHASH
	vPosition = vec3( position );
#endif`,Dd=`vec3 objectNormal = vec3( normal );
#ifdef USE_TANGENT
	vec3 objectTangent = vec3( tangent.xyz );
#endif`,Nd=`float G_BlinnPhong_Implicit( ) {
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
} // validated`,Ud=`#ifdef USE_IRIDESCENCE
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
#endif`,Fd=`#ifdef USE_BUMPMAP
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
#endif`,Od=`#if NUM_CLIPPING_PLANES > 0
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
#endif`,Bd=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
	uniform vec4 clippingPlanes[ NUM_CLIPPING_PLANES ];
#endif`,kd=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
#endif`,zd=`#if NUM_CLIPPING_PLANES > 0
	vClipPosition = - mvPosition.xyz;
#endif`,Vd=`#if defined( USE_COLOR_ALPHA )
	diffuseColor *= vColor;
#elif defined( USE_COLOR )
	diffuseColor.rgb *= vColor;
#endif`,Hd=`#if defined( USE_COLOR_ALPHA )
	varying vec4 vColor;
#elif defined( USE_COLOR )
	varying vec3 vColor;
#endif`,Gd=`#if defined( USE_COLOR_ALPHA )
	varying vec4 vColor;
#elif defined( USE_COLOR ) || defined( USE_INSTANCING_COLOR ) || defined( USE_BATCHING_COLOR )
	varying vec3 vColor;
#endif`,Wd=`#if defined( USE_COLOR_ALPHA )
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
#endif`,Xd=`#define PI 3.141592653589793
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
} // validated`,qd=`#ifdef ENVMAP_TYPE_CUBE_UV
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
#endif`,jd=`vec3 transformedNormal = objectNormal;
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
#endif`,Yd=`#ifdef USE_DISPLACEMENTMAP
	uniform sampler2D displacementMap;
	uniform float displacementScale;
	uniform float displacementBias;
#endif`,Zd=`#ifdef USE_DISPLACEMENTMAP
	transformed += normalize( objectNormal ) * ( texture2D( displacementMap, vDisplacementMapUv ).x * displacementScale + displacementBias );
#endif`,Jd=`#ifdef USE_EMISSIVEMAP
	vec4 emissiveColor = texture2D( emissiveMap, vEmissiveMapUv );
	#ifdef DECODE_VIDEO_TEXTURE_EMISSIVE
		emissiveColor = sRGBTransferEOTF( emissiveColor );
	#endif
	totalEmissiveRadiance *= emissiveColor.rgb;
#endif`,$d=`#ifdef USE_EMISSIVEMAP
	uniform sampler2D emissiveMap;
#endif`,Kd="gl_FragColor = linearToOutputTexel( gl_FragColor );",Qd=`vec4 LinearTransferOETF( in vec4 value ) {
	return value;
}
vec4 sRGBTransferEOTF( in vec4 value ) {
	return vec4( mix( pow( value.rgb * 0.9478672986 + vec3( 0.0521327014 ), vec3( 2.4 ) ), value.rgb * 0.0773993808, vec3( lessThanEqual( value.rgb, vec3( 0.04045 ) ) ) ), value.a );
}
vec4 sRGBTransferOETF( in vec4 value ) {
	return vec4( mix( pow( value.rgb, vec3( 0.41666 ) ) * 1.055 - vec3( 0.055 ), value.rgb * 12.92, vec3( lessThanEqual( value.rgb, vec3( 0.0031308 ) ) ) ), value.a );
}`,ef=`#ifdef USE_ENVMAP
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
#endif`,tf=`#ifdef USE_ENVMAP
	uniform float envMapIntensity;
	uniform float flipEnvMap;
	uniform mat3 envMapRotation;
	#ifdef ENVMAP_TYPE_CUBE
		uniform samplerCube envMap;
	#else
		uniform sampler2D envMap;
	#endif
	
#endif`,nf=`#ifdef USE_ENVMAP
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
#endif`,sf=`#ifdef USE_ENVMAP
	#if defined( USE_BUMPMAP ) || defined( USE_NORMALMAP ) || defined( PHONG ) || defined( LAMBERT )
		#define ENV_WORLDPOS
	#endif
	#ifdef ENV_WORLDPOS
		
		varying vec3 vWorldPosition;
	#else
		varying vec3 vReflect;
		uniform float refractionRatio;
	#endif
#endif`,rf=`#ifdef USE_ENVMAP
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
#endif`,of=`#ifdef USE_FOG
	vFogDepth = - mvPosition.z;
#endif`,af=`#ifdef USE_FOG
	varying float vFogDepth;
#endif`,lf=`#ifdef USE_FOG
	#ifdef FOG_EXP2
		float fogFactor = 1.0 - exp( - fogDensity * fogDensity * vFogDepth * vFogDepth );
	#else
		float fogFactor = smoothstep( fogNear, fogFar, vFogDepth );
	#endif
	gl_FragColor.rgb = mix( gl_FragColor.rgb, fogColor, fogFactor );
#endif`,cf=`#ifdef USE_FOG
	uniform vec3 fogColor;
	varying float vFogDepth;
	#ifdef FOG_EXP2
		uniform float fogDensity;
	#else
		uniform float fogNear;
		uniform float fogFar;
	#endif
#endif`,uf=`#ifdef USE_GRADIENTMAP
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
}`,hf=`#ifdef USE_LIGHTMAP
	uniform sampler2D lightMap;
	uniform float lightMapIntensity;
#endif`,df=`LambertMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularStrength = specularStrength;`,ff=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Lambert`,pf=`uniform bool receiveShadow;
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
#endif`,mf=`#ifdef USE_ENVMAP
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
#endif`,gf=`ToonMaterial material;
material.diffuseColor = diffuseColor.rgb;`,vf=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Toon`,yf=`BlinnPhongMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularColor = specular;
material.specularShininess = shininess;
material.specularStrength = specularStrength;`,_f=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_BlinnPhong`,xf=`PhysicalMaterial material;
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
#endif`,bf=`struct PhysicalMaterial {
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
}`,Sf=`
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
#endif`,Mf=`#if defined( RE_IndirectDiffuse )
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
#endif`,wf=`#if defined( RE_IndirectDiffuse )
	RE_IndirectDiffuse( irradiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif
#if defined( RE_IndirectSpecular )
	RE_IndirectSpecular( radiance, iblIrradiance, clearcoatRadiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif`,Ef=`#if defined( USE_LOGARITHMIC_DEPTH_BUFFER )
	gl_FragDepth = vIsPerspective == 0.0 ? gl_FragCoord.z : log2( vFragDepth ) * logDepthBufFC * 0.5;
#endif`,Tf=`#if defined( USE_LOGARITHMIC_DEPTH_BUFFER )
	uniform float logDepthBufFC;
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,Af=`#ifdef USE_LOGARITHMIC_DEPTH_BUFFER
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,Cf=`#ifdef USE_LOGARITHMIC_DEPTH_BUFFER
	vFragDepth = 1.0 + gl_Position.w;
	vIsPerspective = float( isPerspectiveMatrix( projectionMatrix ) );
#endif`,Rf=`#ifdef USE_MAP
	vec4 sampledDiffuseColor = texture2D( map, vMapUv );
	#ifdef DECODE_VIDEO_TEXTURE
		sampledDiffuseColor = sRGBTransferEOTF( sampledDiffuseColor );
	#endif
	diffuseColor *= sampledDiffuseColor;
#endif`,If=`#ifdef USE_MAP
	uniform sampler2D map;
#endif`,Pf=`#if defined( USE_MAP ) || defined( USE_ALPHAMAP )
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
#endif`,Lf=`#if defined( USE_POINTS_UV )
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
#endif`,Df=`float metalnessFactor = metalness;
#ifdef USE_METALNESSMAP
	vec4 texelMetalness = texture2D( metalnessMap, vMetalnessMapUv );
	metalnessFactor *= texelMetalness.b;
#endif`,Nf=`#ifdef USE_METALNESSMAP
	uniform sampler2D metalnessMap;
#endif`,Uf=`#ifdef USE_INSTANCING_MORPH
	float morphTargetInfluences[ MORPHTARGETS_COUNT ];
	float morphTargetBaseInfluence = texelFetch( morphTexture, ivec2( 0, gl_InstanceID ), 0 ).r;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		morphTargetInfluences[i] =  texelFetch( morphTexture, ivec2( i + 1, gl_InstanceID ), 0 ).r;
	}
#endif`,Ff=`#if defined( USE_MORPHCOLORS )
	vColor *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		#if defined( USE_COLOR_ALPHA )
			if ( morphTargetInfluences[ i ] != 0.0 ) vColor += getMorph( gl_VertexID, i, 2 ) * morphTargetInfluences[ i ];
		#elif defined( USE_COLOR )
			if ( morphTargetInfluences[ i ] != 0.0 ) vColor += getMorph( gl_VertexID, i, 2 ).rgb * morphTargetInfluences[ i ];
		#endif
	}
#endif`,Of=`#ifdef USE_MORPHNORMALS
	objectNormal *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) objectNormal += getMorph( gl_VertexID, i, 1 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,Bf=`#ifdef USE_MORPHTARGETS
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
#endif`,kf=`#ifdef USE_MORPHTARGETS
	transformed *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) transformed += getMorph( gl_VertexID, i, 0 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,zf=`float faceDirection = gl_FrontFacing ? 1.0 : - 1.0;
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
vec3 nonPerturbedNormal = normal;`,Vf=`#ifdef USE_NORMALMAP_OBJECTSPACE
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
#endif`,Hf=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,Gf=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,Wf=`#ifndef FLAT_SHADED
	vNormal = normalize( transformedNormal );
	#ifdef USE_TANGENT
		vTangent = normalize( transformedTangent );
		vBitangent = normalize( cross( vNormal, vTangent ) * tangent.w );
	#endif
#endif`,Xf=`#ifdef USE_NORMALMAP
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
#endif`,qf=`#ifdef USE_CLEARCOAT
	vec3 clearcoatNormal = nonPerturbedNormal;
#endif`,jf=`#ifdef USE_CLEARCOAT_NORMALMAP
	vec3 clearcoatMapN = texture2D( clearcoatNormalMap, vClearcoatNormalMapUv ).xyz * 2.0 - 1.0;
	clearcoatMapN.xy *= clearcoatNormalScale;
	clearcoatNormal = normalize( tbn2 * clearcoatMapN );
#endif`,Yf=`#ifdef USE_CLEARCOATMAP
	uniform sampler2D clearcoatMap;
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	uniform sampler2D clearcoatNormalMap;
	uniform vec2 clearcoatNormalScale;
#endif
#ifdef USE_CLEARCOAT_ROUGHNESSMAP
	uniform sampler2D clearcoatRoughnessMap;
#endif`,Zf=`#ifdef USE_IRIDESCENCEMAP
	uniform sampler2D iridescenceMap;
#endif
#ifdef USE_IRIDESCENCE_THICKNESSMAP
	uniform sampler2D iridescenceThicknessMap;
#endif`,Jf=`#ifdef OPAQUE
diffuseColor.a = 1.0;
#endif
#ifdef USE_TRANSMISSION
diffuseColor.a *= material.transmissionAlpha;
#endif
gl_FragColor = vec4( outgoingLight, diffuseColor.a );`,$f=`vec3 packNormalToRGB( const in vec3 normal ) {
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
}`,Kf=`#ifdef PREMULTIPLIED_ALPHA
	gl_FragColor.rgb *= gl_FragColor.a;
#endif`,Qf=`vec4 mvPosition = vec4( transformed, 1.0 );
#ifdef USE_BATCHING
	mvPosition = batchingMatrix * mvPosition;
#endif
#ifdef USE_INSTANCING
	mvPosition = instanceMatrix * mvPosition;
#endif
mvPosition = modelViewMatrix * mvPosition;
gl_Position = projectionMatrix * mvPosition;`,ep=`#ifdef DITHERING
	gl_FragColor.rgb = dithering( gl_FragColor.rgb );
#endif`,tp=`#ifdef DITHERING
	vec3 dithering( vec3 color ) {
		float grid_position = rand( gl_FragCoord.xy );
		vec3 dither_shift_RGB = vec3( 0.25 / 255.0, -0.25 / 255.0, 0.25 / 255.0 );
		dither_shift_RGB = mix( 2.0 * dither_shift_RGB, -2.0 * dither_shift_RGB, grid_position );
		return color + dither_shift_RGB;
	}
#endif`,np=`float roughnessFactor = roughness;
#ifdef USE_ROUGHNESSMAP
	vec4 texelRoughness = texture2D( roughnessMap, vRoughnessMapUv );
	roughnessFactor *= texelRoughness.g;
#endif`,ip=`#ifdef USE_ROUGHNESSMAP
	uniform sampler2D roughnessMap;
#endif`,sp=`#if NUM_SPOT_LIGHT_COORDS > 0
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
#endif`,rp=`#if NUM_SPOT_LIGHT_COORDS > 0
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
#endif`,op=`#if ( defined( USE_SHADOWMAP ) && ( NUM_DIR_LIGHT_SHADOWS > 0 || NUM_POINT_LIGHT_SHADOWS > 0 ) ) || ( NUM_SPOT_LIGHT_COORDS > 0 )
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
#endif`,ap=`float getShadowMask() {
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
}`,lp=`#ifdef USE_SKINNING
	mat4 boneMatX = getBoneMatrix( skinIndex.x );
	mat4 boneMatY = getBoneMatrix( skinIndex.y );
	mat4 boneMatZ = getBoneMatrix( skinIndex.z );
	mat4 boneMatW = getBoneMatrix( skinIndex.w );
#endif`,cp=`#ifdef USE_SKINNING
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
#endif`,up=`#ifdef USE_SKINNING
	vec4 skinVertex = bindMatrix * vec4( transformed, 1.0 );
	vec4 skinned = vec4( 0.0 );
	skinned += boneMatX * skinVertex * skinWeight.x;
	skinned += boneMatY * skinVertex * skinWeight.y;
	skinned += boneMatZ * skinVertex * skinWeight.z;
	skinned += boneMatW * skinVertex * skinWeight.w;
	transformed = ( bindMatrixInverse * skinned ).xyz;
#endif`,hp=`#ifdef USE_SKINNING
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
#endif`,dp=`float specularStrength;
#ifdef USE_SPECULARMAP
	vec4 texelSpecular = texture2D( specularMap, vSpecularMapUv );
	specularStrength = texelSpecular.r;
#else
	specularStrength = 1.0;
#endif`,fp=`#ifdef USE_SPECULARMAP
	uniform sampler2D specularMap;
#endif`,pp=`#if defined( TONE_MAPPING )
	gl_FragColor.rgb = toneMapping( gl_FragColor.rgb );
#endif`,mp=`#ifndef saturate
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
vec3 CustomToneMapping( vec3 color ) { return color; }`,gp=`#ifdef USE_TRANSMISSION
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
#endif`,vp=`#ifdef USE_TRANSMISSION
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
#endif`,yp=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,_p=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,xp=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,bp=`#if defined( USE_ENVMAP ) || defined( DISTANCE ) || defined ( USE_SHADOWMAP ) || defined ( USE_TRANSMISSION ) || NUM_SPOT_LIGHT_COORDS > 0
	vec4 worldPosition = vec4( transformed, 1.0 );
	#ifdef USE_BATCHING
		worldPosition = batchingMatrix * worldPosition;
	#endif
	#ifdef USE_INSTANCING
		worldPosition = instanceMatrix * worldPosition;
	#endif
	worldPosition = modelMatrix * worldPosition;
#endif`,Sp=`varying vec2 vUv;
uniform mat3 uvTransform;
void main() {
	vUv = ( uvTransform * vec3( uv, 1 ) ).xy;
	gl_Position = vec4( position.xy, 1.0, 1.0 );
}`,Mp=`uniform sampler2D t2D;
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
}`,wp=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,Ep=`#ifdef ENVMAP_TYPE_CUBE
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
}`,Tp=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,Ap=`uniform samplerCube tCube;
uniform float tFlip;
uniform float opacity;
varying vec3 vWorldDirection;
void main() {
	vec4 texColor = textureCube( tCube, vec3( tFlip * vWorldDirection.x, vWorldDirection.yz ) );
	gl_FragColor = texColor;
	gl_FragColor.a *= opacity;
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,Cp=`#include <common>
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
}`,Rp=`#if DEPTH_PACKING == 3200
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
}`,Ip=`#define DISTANCE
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
}`,Pp=`#define DISTANCE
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
}`,Lp=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
}`,Dp=`uniform sampler2D tEquirect;
varying vec3 vWorldDirection;
#include <common>
void main() {
	vec3 direction = normalize( vWorldDirection );
	vec2 sampleUV = equirectUv( direction );
	gl_FragColor = texture2D( tEquirect, sampleUV );
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,Np=`uniform float scale;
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
}`,Up=`uniform vec3 diffuse;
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
}`,Fp=`#include <common>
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
}`,Op=`uniform vec3 diffuse;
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
}`,Bp=`#define LAMBERT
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
}`,kp=`#define LAMBERT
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
}`,zp=`#define MATCAP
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
}`,Vp=`#define MATCAP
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
}`,Hp=`#define NORMAL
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
}`,Gp=`#define NORMAL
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
}`,Wp=`#define PHONG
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
}`,Xp=`#define PHONG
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
}`,qp=`#define STANDARD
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
}`,jp=`#define STANDARD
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
}`,Yp=`#define TOON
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
}`,Zp=`#define TOON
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
}`,Jp=`uniform float size;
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
}`,$p=`uniform vec3 diffuse;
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
}`,Kp=`#include <common>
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
}`,Qp=`uniform vec3 color;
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
}`,em=`uniform float rotation;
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
}`,tm=`uniform vec3 diffuse;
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
}`,Ve={alphahash_fragment:Sd,alphahash_pars_fragment:Md,alphamap_fragment:wd,alphamap_pars_fragment:Ed,alphatest_fragment:Td,alphatest_pars_fragment:Ad,aomap_fragment:Cd,aomap_pars_fragment:Rd,batching_pars_vertex:Id,batching_vertex:Pd,begin_vertex:Ld,beginnormal_vertex:Dd,bsdfs:Nd,iridescence_fragment:Ud,bumpmap_pars_fragment:Fd,clipping_planes_fragment:Od,clipping_planes_pars_fragment:Bd,clipping_planes_pars_vertex:kd,clipping_planes_vertex:zd,color_fragment:Vd,color_pars_fragment:Hd,color_pars_vertex:Gd,color_vertex:Wd,common:Xd,cube_uv_reflection_fragment:qd,defaultnormal_vertex:jd,displacementmap_pars_vertex:Yd,displacementmap_vertex:Zd,emissivemap_fragment:Jd,emissivemap_pars_fragment:$d,colorspace_fragment:Kd,colorspace_pars_fragment:Qd,envmap_fragment:ef,envmap_common_pars_fragment:tf,envmap_pars_fragment:nf,envmap_pars_vertex:sf,envmap_physical_pars_fragment:mf,envmap_vertex:rf,fog_vertex:of,fog_pars_vertex:af,fog_fragment:lf,fog_pars_fragment:cf,gradientmap_pars_fragment:uf,lightmap_pars_fragment:hf,lights_lambert_fragment:df,lights_lambert_pars_fragment:ff,lights_pars_begin:pf,lights_toon_fragment:gf,lights_toon_pars_fragment:vf,lights_phong_fragment:yf,lights_phong_pars_fragment:_f,lights_physical_fragment:xf,lights_physical_pars_fragment:bf,lights_fragment_begin:Sf,lights_fragment_maps:Mf,lights_fragment_end:wf,logdepthbuf_fragment:Ef,logdepthbuf_pars_fragment:Tf,logdepthbuf_pars_vertex:Af,logdepthbuf_vertex:Cf,map_fragment:Rf,map_pars_fragment:If,map_particle_fragment:Pf,map_particle_pars_fragment:Lf,metalnessmap_fragment:Df,metalnessmap_pars_fragment:Nf,morphinstance_vertex:Uf,morphcolor_vertex:Ff,morphnormal_vertex:Of,morphtarget_pars_vertex:Bf,morphtarget_vertex:kf,normal_fragment_begin:zf,normal_fragment_maps:Vf,normal_pars_fragment:Hf,normal_pars_vertex:Gf,normal_vertex:Wf,normalmap_pars_fragment:Xf,clearcoat_normal_fragment_begin:qf,clearcoat_normal_fragment_maps:jf,clearcoat_pars_fragment:Yf,iridescence_pars_fragment:Zf,opaque_fragment:Jf,packing:$f,premultiplied_alpha_fragment:Kf,project_vertex:Qf,dithering_fragment:ep,dithering_pars_fragment:tp,roughnessmap_fragment:np,roughnessmap_pars_fragment:ip,shadowmap_pars_fragment:sp,shadowmap_pars_vertex:rp,shadowmap_vertex:op,shadowmask_pars_fragment:ap,skinbase_vertex:lp,skinning_pars_vertex:cp,skinning_vertex:up,skinnormal_vertex:hp,specularmap_fragment:dp,specularmap_pars_fragment:fp,tonemapping_fragment:pp,tonemapping_pars_fragment:mp,transmission_fragment:gp,transmission_pars_fragment:vp,uv_pars_fragment:yp,uv_pars_vertex:_p,uv_vertex:xp,worldpos_vertex:bp,background_vert:Sp,background_frag:Mp,backgroundCube_vert:wp,backgroundCube_frag:Ep,cube_vert:Tp,cube_frag:Ap,depth_vert:Cp,depth_frag:Rp,distanceRGBA_vert:Ip,distanceRGBA_frag:Pp,equirect_vert:Lp,equirect_frag:Dp,linedashed_vert:Np,linedashed_frag:Up,meshbasic_vert:Fp,meshbasic_frag:Op,meshlambert_vert:Bp,meshlambert_frag:kp,meshmatcap_vert:zp,meshmatcap_frag:Vp,meshnormal_vert:Hp,meshnormal_frag:Gp,meshphong_vert:Wp,meshphong_frag:Xp,meshphysical_vert:qp,meshphysical_frag:jp,meshtoon_vert:Yp,meshtoon_frag:Zp,points_vert:Jp,points_frag:$p,shadow_vert:Kp,shadow_frag:Qp,sprite_vert:em,sprite_frag:tm},he={common:{diffuse:{value:new He(16777215)},opacity:{value:1},map:{value:null},mapTransform:{value:new ke},alphaMap:{value:null},alphaMapTransform:{value:new ke},alphaTest:{value:0}},specularmap:{specularMap:{value:null},specularMapTransform:{value:new ke}},envmap:{envMap:{value:null},envMapRotation:{value:new ke},flipEnvMap:{value:-1},reflectivity:{value:1},ior:{value:1.5},refractionRatio:{value:.98}},aomap:{aoMap:{value:null},aoMapIntensity:{value:1},aoMapTransform:{value:new ke}},lightmap:{lightMap:{value:null},lightMapIntensity:{value:1},lightMapTransform:{value:new ke}},bumpmap:{bumpMap:{value:null},bumpMapTransform:{value:new ke},bumpScale:{value:1}},normalmap:{normalMap:{value:null},normalMapTransform:{value:new ke},normalScale:{value:new $e(1,1)}},displacementmap:{displacementMap:{value:null},displacementMapTransform:{value:new ke},displacementScale:{value:1},displacementBias:{value:0}},emissivemap:{emissiveMap:{value:null},emissiveMapTransform:{value:new ke}},metalnessmap:{metalnessMap:{value:null},metalnessMapTransform:{value:new ke}},roughnessmap:{roughnessMap:{value:null},roughnessMapTransform:{value:new ke}},gradientmap:{gradientMap:{value:null}},fog:{fogDensity:{value:25e-5},fogNear:{value:1},fogFar:{value:2e3},fogColor:{value:new He(16777215)}},lights:{ambientLightColor:{value:[]},lightProbe:{value:[]},directionalLights:{value:[],properties:{direction:{},color:{}}},directionalLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},directionalShadowMap:{value:[]},directionalShadowMatrix:{value:[]},spotLights:{value:[],properties:{color:{},position:{},direction:{},distance:{},coneCos:{},penumbraCos:{},decay:{}}},spotLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},spotLightMap:{value:[]},spotShadowMap:{value:[]},spotLightMatrix:{value:[]},pointLights:{value:[],properties:{color:{},position:{},decay:{},distance:{}}},pointLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{},shadowCameraNear:{},shadowCameraFar:{}}},pointShadowMap:{value:[]},pointShadowMatrix:{value:[]},hemisphereLights:{value:[],properties:{direction:{},skyColor:{},groundColor:{}}},rectAreaLights:{value:[],properties:{color:{},position:{},width:{},height:{}}},ltc_1:{value:null},ltc_2:{value:null}},points:{diffuse:{value:new He(16777215)},opacity:{value:1},size:{value:1},scale:{value:1},map:{value:null},alphaMap:{value:null},alphaMapTransform:{value:new ke},alphaTest:{value:0},uvTransform:{value:new ke}},sprite:{diffuse:{value:new He(16777215)},opacity:{value:1},center:{value:new $e(.5,.5)},rotation:{value:0},map:{value:null},mapTransform:{value:new ke},alphaMap:{value:null},alphaMapTransform:{value:new ke},alphaTest:{value:0}}},dn={basic:{uniforms:Mt([he.common,he.specularmap,he.envmap,he.aomap,he.lightmap,he.fog]),vertexShader:Ve.meshbasic_vert,fragmentShader:Ve.meshbasic_frag},lambert:{uniforms:Mt([he.common,he.specularmap,he.envmap,he.aomap,he.lightmap,he.emissivemap,he.bumpmap,he.normalmap,he.displacementmap,he.fog,he.lights,{emissive:{value:new He(0)}}]),vertexShader:Ve.meshlambert_vert,fragmentShader:Ve.meshlambert_frag},phong:{uniforms:Mt([he.common,he.specularmap,he.envmap,he.aomap,he.lightmap,he.emissivemap,he.bumpmap,he.normalmap,he.displacementmap,he.fog,he.lights,{emissive:{value:new He(0)},specular:{value:new He(1118481)},shininess:{value:30}}]),vertexShader:Ve.meshphong_vert,fragmentShader:Ve.meshphong_frag},standard:{uniforms:Mt([he.common,he.envmap,he.aomap,he.lightmap,he.emissivemap,he.bumpmap,he.normalmap,he.displacementmap,he.roughnessmap,he.metalnessmap,he.fog,he.lights,{emissive:{value:new He(0)},roughness:{value:1},metalness:{value:0},envMapIntensity:{value:1}}]),vertexShader:Ve.meshphysical_vert,fragmentShader:Ve.meshphysical_frag},toon:{uniforms:Mt([he.common,he.aomap,he.lightmap,he.emissivemap,he.bumpmap,he.normalmap,he.displacementmap,he.gradientmap,he.fog,he.lights,{emissive:{value:new He(0)}}]),vertexShader:Ve.meshtoon_vert,fragmentShader:Ve.meshtoon_frag},matcap:{uniforms:Mt([he.common,he.bumpmap,he.normalmap,he.displacementmap,he.fog,{matcap:{value:null}}]),vertexShader:Ve.meshmatcap_vert,fragmentShader:Ve.meshmatcap_frag},points:{uniforms:Mt([he.points,he.fog]),vertexShader:Ve.points_vert,fragmentShader:Ve.points_frag},dashed:{uniforms:Mt([he.common,he.fog,{scale:{value:1},dashSize:{value:1},totalSize:{value:2}}]),vertexShader:Ve.linedashed_vert,fragmentShader:Ve.linedashed_frag},depth:{uniforms:Mt([he.common,he.displacementmap]),vertexShader:Ve.depth_vert,fragmentShader:Ve.depth_frag},normal:{uniforms:Mt([he.common,he.bumpmap,he.normalmap,he.displacementmap,{opacity:{value:1}}]),vertexShader:Ve.meshnormal_vert,fragmentShader:Ve.meshnormal_frag},sprite:{uniforms:Mt([he.sprite,he.fog]),vertexShader:Ve.sprite_vert,fragmentShader:Ve.sprite_frag},background:{uniforms:{uvTransform:{value:new ke},t2D:{value:null},backgroundIntensity:{value:1}},vertexShader:Ve.background_vert,fragmentShader:Ve.background_frag},backgroundCube:{uniforms:{envMap:{value:null},flipEnvMap:{value:-1},backgroundBlurriness:{value:0},backgroundIntensity:{value:1},backgroundRotation:{value:new ke}},vertexShader:Ve.backgroundCube_vert,fragmentShader:Ve.backgroundCube_frag},cube:{uniforms:{tCube:{value:null},tFlip:{value:-1},opacity:{value:1}},vertexShader:Ve.cube_vert,fragmentShader:Ve.cube_frag},equirect:{uniforms:{tEquirect:{value:null}},vertexShader:Ve.equirect_vert,fragmentShader:Ve.equirect_frag},distanceRGBA:{uniforms:Mt([he.common,he.displacementmap,{referencePosition:{value:new k},nearDistance:{value:1},farDistance:{value:1e3}}]),vertexShader:Ve.distanceRGBA_vert,fragmentShader:Ve.distanceRGBA_frag},shadow:{uniforms:Mt([he.lights,he.fog,{color:{value:new He(0)},opacity:{value:1}}]),vertexShader:Ve.shadow_vert,fragmentShader:Ve.shadow_frag}};dn.physical={uniforms:Mt([dn.standard.uniforms,{clearcoat:{value:0},clearcoatMap:{value:null},clearcoatMapTransform:{value:new ke},clearcoatNormalMap:{value:null},clearcoatNormalMapTransform:{value:new ke},clearcoatNormalScale:{value:new $e(1,1)},clearcoatRoughness:{value:0},clearcoatRoughnessMap:{value:null},clearcoatRoughnessMapTransform:{value:new ke},dispersion:{value:0},iridescence:{value:0},iridescenceMap:{value:null},iridescenceMapTransform:{value:new ke},iridescenceIOR:{value:1.3},iridescenceThicknessMinimum:{value:100},iridescenceThicknessMaximum:{value:400},iridescenceThicknessMap:{value:null},iridescenceThicknessMapTransform:{value:new ke},sheen:{value:0},sheenColor:{value:new He(0)},sheenColorMap:{value:null},sheenColorMapTransform:{value:new ke},sheenRoughness:{value:1},sheenRoughnessMap:{value:null},sheenRoughnessMapTransform:{value:new ke},transmission:{value:0},transmissionMap:{value:null},transmissionMapTransform:{value:new ke},transmissionSamplerSize:{value:new $e},transmissionSamplerMap:{value:null},thickness:{value:0},thicknessMap:{value:null},thicknessMapTransform:{value:new ke},attenuationDistance:{value:0},attenuationColor:{value:new He(0)},specularColor:{value:new He(1,1,1)},specularColorMap:{value:null},specularColorMapTransform:{value:new ke},specularIntensity:{value:1},specularIntensityMap:{value:null},specularIntensityMapTransform:{value:new ke},anisotropyVector:{value:new $e},anisotropyMap:{value:null},anisotropyMapTransform:{value:new ke}}]),vertexShader:Ve.meshphysical_vert,fragmentShader:Ve.meshphysical_frag};var Lo={r:0,b:0,g:0},di=new an,nm=new ft;function im(n,e,t,i,s,r,o){let a=new He(0),l=r===!0?0:1,c,u,f=null,p=0,m=null;function g(w){let _=w.isScene===!0?w.background:null;return _&&_.isTexture&&(_=(w.backgroundBlurriness>0?t:e).get(_)),_}function v(w){let _=!1,T=g(w);T===null?h(a,l):T&&T.isColor&&(h(T,1),_=!0);let A=n.xr.getEnvironmentBlendMode();A==="additive"?i.buffers.color.setClear(0,0,0,1,o):A==="alpha-blend"&&i.buffers.color.setClear(0,0,0,0,o),(n.autoClear||_)&&(i.buffers.depth.setTest(!0),i.buffers.depth.setMask(!0),i.buffers.color.setMask(!0),n.clear(n.autoClearColor,n.autoClearDepth,n.autoClearStencil))}function d(w,_){let T=g(_);T&&(T.isCubeTexture||T.mapping===Cs)?(u===void 0&&(u=new qt(new zi(1,1,1),new nn({name:"BackgroundCubeMaterial",uniforms:hi(dn.backgroundCube.uniforms),vertexShader:dn.backgroundCube.vertexShader,fragmentShader:dn.backgroundCube.fragmentShader,side:At,depthTest:!1,depthWrite:!1,fog:!1,allowOverride:!1})),u.geometry.deleteAttribute("normal"),u.geometry.deleteAttribute("uv"),u.onBeforeRender=function(A,C,D){this.matrixWorld.copyPosition(D.matrixWorld)},Object.defineProperty(u.material,"envMap",{get:function(){return this.uniforms.envMap.value}}),s.update(u)),di.copy(_.backgroundRotation),di.x*=-1,di.y*=-1,di.z*=-1,T.isCubeTexture&&T.isRenderTargetTexture===!1&&(di.y*=-1,di.z*=-1),u.material.uniforms.envMap.value=T,u.material.uniforms.flipEnvMap.value=T.isCubeTexture&&T.isRenderTargetTexture===!1?-1:1,u.material.uniforms.backgroundBlurriness.value=_.backgroundBlurriness,u.material.uniforms.backgroundIntensity.value=_.backgroundIntensity,u.material.uniforms.backgroundRotation.value.setFromMatrix4(nm.makeRotationFromEuler(di)),u.material.toneMapped=je.getTransfer(T.colorSpace)!==Je,(f!==T||p!==T.version||m!==n.toneMapping)&&(u.material.needsUpdate=!0,f=T,p=T.version,m=n.toneMapping),u.layers.enableAll(),w.unshift(u,u.geometry,u.material,0,0,null)):T&&T.isTexture&&(c===void 0&&(c=new qt(new Es(2,2),new nn({name:"BackgroundMaterial",uniforms:hi(dn.background.uniforms),vertexShader:dn.background.vertexShader,fragmentShader:dn.background.fragmentShader,side:Sn,depthTest:!1,depthWrite:!1,fog:!1,allowOverride:!1})),c.geometry.deleteAttribute("normal"),Object.defineProperty(c.material,"map",{get:function(){return this.uniforms.t2D.value}}),s.update(c)),c.material.uniforms.t2D.value=T,c.material.uniforms.backgroundIntensity.value=_.backgroundIntensity,c.material.toneMapped=je.getTransfer(T.colorSpace)!==Je,T.matrixAutoUpdate===!0&&T.updateMatrix(),c.material.uniforms.uvTransform.value.copy(T.matrix),(f!==T||p!==T.version||m!==n.toneMapping)&&(c.material.needsUpdate=!0,f=T,p=T.version,m=n.toneMapping),c.layers.enableAll(),w.unshift(c,c.geometry,c.material,0,0,null))}function h(w,_){w.getRGB(Lo,tl(n)),i.buffers.color.setClear(Lo.r,Lo.g,Lo.b,_,o)}function S(){u!==void 0&&(u.geometry.dispose(),u.material.dispose(),u=void 0),c!==void 0&&(c.geometry.dispose(),c.material.dispose(),c=void 0)}return{getClearColor:function(){return a},setClearColor:function(w,_=1){a.set(w),l=_,h(a,l)},getClearAlpha:function(){return l},setClearAlpha:function(w){l=w,h(a,l)},render:v,addToRenderList:d,dispose:S}}function sm(n,e){let t=n.getParameter(n.MAX_VERTEX_ATTRIBS),i={},s=p(null),r=s,o=!1;function a(x,P,O,z,V){let X=!1,U=f(z,O,P);r!==U&&(r=U,c(r.object)),X=m(x,z,O,V),X&&g(x,z,O,V),V!==null&&e.update(V,n.ELEMENT_ARRAY_BUFFER),(X||o)&&(o=!1,_(x,P,O,z),V!==null&&n.bindBuffer(n.ELEMENT_ARRAY_BUFFER,e.get(V).buffer))}function l(){return n.createVertexArray()}function c(x){return n.bindVertexArray(x)}function u(x){return n.deleteVertexArray(x)}function f(x,P,O){let z=O.wireframe===!0,V=i[x.id];V===void 0&&(V={},i[x.id]=V);let X=V[P.id];X===void 0&&(X={},V[P.id]=X);let U=X[z];return U===void 0&&(U=p(l()),X[z]=U),U}function p(x){let P=[],O=[],z=[];for(let V=0;V<t;V++)P[V]=0,O[V]=0,z[V]=0;return{geometry:null,program:null,wireframe:!1,newAttributes:P,enabledAttributes:O,attributeDivisors:z,object:x,attributes:{},index:null}}function m(x,P,O,z){let V=r.attributes,X=P.attributes,U=0,q=O.getAttributes();for(let R in q)if(q[R].location>=0){let re=V[R],ve=X[R];if(ve===void 0&&(R==="instanceMatrix"&&x.instanceMatrix&&(ve=x.instanceMatrix),R==="instanceColor"&&x.instanceColor&&(ve=x.instanceColor)),re===void 0||re.attribute!==ve||ve&&re.data!==ve.data)return!0;U++}return r.attributesNum!==U||r.index!==z}function g(x,P,O,z){let V={},X=P.attributes,U=0,q=O.getAttributes();for(let R in q)if(q[R].location>=0){let re=X[R];re===void 0&&(R==="instanceMatrix"&&x.instanceMatrix&&(re=x.instanceMatrix),R==="instanceColor"&&x.instanceColor&&(re=x.instanceColor));let ve={};ve.attribute=re,re&&re.data&&(ve.data=re.data),V[R]=ve,U++}r.attributes=V,r.attributesNum=U,r.index=z}function v(){let x=r.newAttributes;for(let P=0,O=x.length;P<O;P++)x[P]=0}function d(x){h(x,0)}function h(x,P){let O=r.newAttributes,z=r.enabledAttributes,V=r.attributeDivisors;O[x]=1,z[x]===0&&(n.enableVertexAttribArray(x),z[x]=1),V[x]!==P&&(n.vertexAttribDivisor(x,P),V[x]=P)}function S(){let x=r.newAttributes,P=r.enabledAttributes;for(let O=0,z=P.length;O<z;O++)P[O]!==x[O]&&(n.disableVertexAttribArray(O),P[O]=0)}function w(x,P,O,z,V,X,U){U===!0?n.vertexAttribIPointer(x,P,O,V,X):n.vertexAttribPointer(x,P,O,z,V,X)}function _(x,P,O,z){v();let V=z.attributes,X=O.getAttributes(),U=P.defaultAttributeValues;for(let q in X){let R=X[q];if(R.location>=0){let j=V[q];if(j===void 0&&(q==="instanceMatrix"&&x.instanceMatrix&&(j=x.instanceMatrix),q==="instanceColor"&&x.instanceColor&&(j=x.instanceColor)),j!==void 0){let re=j.normalized,ve=j.itemSize,Le=e.get(j);if(Le===void 0)continue;let Xe=Le.buffer,Ee=Le.type,ae=Le.bytesPerElement,H=Ee===n.INT||Ee===n.UNSIGNED_INT||j.gpuType===$r;if(j.isInterleavedBufferAttribute){let J=j.data,fe=J.stride,Ce=j.offset;if(J.isInstancedInterleavedBuffer){for(let be=0;be<R.locationSize;be++)h(R.location+be,J.meshPerAttribute);x.isInstancedMesh!==!0&&z._maxInstanceCount===void 0&&(z._maxInstanceCount=J.meshPerAttribute*J.count)}else for(let be=0;be<R.locationSize;be++)d(R.location+be);n.bindBuffer(n.ARRAY_BUFFER,Xe);for(let be=0;be<R.locationSize;be++)w(R.location+be,ve/R.locationSize,Ee,re,fe*ae,(Ce+ve/R.locationSize*be)*ae,H)}else{if(j.isInstancedBufferAttribute){for(let J=0;J<R.locationSize;J++)h(R.location+J,j.meshPerAttribute);x.isInstancedMesh!==!0&&z._maxInstanceCount===void 0&&(z._maxInstanceCount=j.meshPerAttribute*j.count)}else for(let J=0;J<R.locationSize;J++)d(R.location+J);n.bindBuffer(n.ARRAY_BUFFER,Xe);for(let J=0;J<R.locationSize;J++)w(R.location+J,ve/R.locationSize,Ee,re,ve*ae,ve/R.locationSize*J*ae,H)}}else if(U!==void 0){let re=U[q];if(re!==void 0)switch(re.length){case 2:n.vertexAttrib2fv(R.location,re);break;case 3:n.vertexAttrib3fv(R.location,re);break;case 4:n.vertexAttrib4fv(R.location,re);break;default:n.vertexAttrib1fv(R.location,re)}}}}S()}function T(){D();for(let x in i){let P=i[x];for(let O in P){let z=P[O];for(let V in z)u(z[V].object),delete z[V];delete P[O]}delete i[x]}}function A(x){if(i[x.id]===void 0)return;let P=i[x.id];for(let O in P){let z=P[O];for(let V in z)u(z[V].object),delete z[V];delete P[O]}delete i[x.id]}function C(x){for(let P in i){let O=i[P];if(O[x.id]===void 0)continue;let z=O[x.id];for(let V in z)u(z[V].object),delete z[V];delete O[x.id]}}function D(){M(),o=!0,r!==s&&(r=s,c(r.object))}function M(){s.geometry=null,s.program=null,s.wireframe=!1}return{setup:a,reset:D,resetDefaultState:M,dispose:T,releaseStatesOfGeometry:A,releaseStatesOfProgram:C,initAttributes:v,enableAttribute:d,disableUnusedAttributes:S}}function rm(n,e,t){let i;function s(c){i=c}function r(c,u){n.drawArrays(i,c,u),t.update(u,i,1)}function o(c,u,f){f!==0&&(n.drawArraysInstanced(i,c,u,f),t.update(u,i,f))}function a(c,u,f){if(f===0)return;e.get("WEBGL_multi_draw").multiDrawArraysWEBGL(i,c,0,u,0,f);let m=0;for(let g=0;g<f;g++)m+=u[g];t.update(m,i,1)}function l(c,u,f,p){if(f===0)return;let m=e.get("WEBGL_multi_draw");if(m===null)for(let g=0;g<c.length;g++)o(c[g],u[g],p[g]);else{m.multiDrawArraysInstancedWEBGL(i,c,0,u,0,p,0,f);let g=0;for(let v=0;v<f;v++)g+=u[v]*p[v];t.update(g,i,1)}}this.setMode=s,this.render=r,this.renderInstances=o,this.renderMultiDraw=a,this.renderMultiDrawInstances=l}function om(n,e,t,i){let s;function r(){if(s!==void 0)return s;if(e.has("EXT_texture_filter_anisotropic")===!0){let C=e.get("EXT_texture_filter_anisotropic");s=n.getParameter(C.MAX_TEXTURE_MAX_ANISOTROPY_EXT)}else s=0;return s}function o(C){return!(C!==jt&&i.convert(C)!==n.getParameter(n.IMPLEMENTATION_COLOR_READ_FORMAT))}function a(C){let D=C===Wi&&(e.has("EXT_color_buffer_half_float")||e.has("EXT_color_buffer_float"));return!(C!==un&&i.convert(C)!==n.getParameter(n.IMPLEMENTATION_COLOR_READ_TYPE)&&C!==hn&&!D)}function l(C){if(C==="highp"){if(n.getShaderPrecisionFormat(n.VERTEX_SHADER,n.HIGH_FLOAT).precision>0&&n.getShaderPrecisionFormat(n.FRAGMENT_SHADER,n.HIGH_FLOAT).precision>0)return"highp";C="mediump"}return C==="mediump"&&n.getShaderPrecisionFormat(n.VERTEX_SHADER,n.MEDIUM_FLOAT).precision>0&&n.getShaderPrecisionFormat(n.FRAGMENT_SHADER,n.MEDIUM_FLOAT).precision>0?"mediump":"lowp"}let c=t.precision!==void 0?t.precision:"highp",u=l(c);u!==c&&(console.warn("THREE.WebGLRenderer:",c,"not supported, using",u,"instead."),c=u);let f=t.logarithmicDepthBuffer===!0,p=t.reversedDepthBuffer===!0&&e.has("EXT_clip_control"),m=n.getParameter(n.MAX_TEXTURE_IMAGE_UNITS),g=n.getParameter(n.MAX_VERTEX_TEXTURE_IMAGE_UNITS),v=n.getParameter(n.MAX_TEXTURE_SIZE),d=n.getParameter(n.MAX_CUBE_MAP_TEXTURE_SIZE),h=n.getParameter(n.MAX_VERTEX_ATTRIBS),S=n.getParameter(n.MAX_VERTEX_UNIFORM_VECTORS),w=n.getParameter(n.MAX_VARYING_VECTORS),_=n.getParameter(n.MAX_FRAGMENT_UNIFORM_VECTORS),T=g>0,A=n.getParameter(n.MAX_SAMPLES);return{isWebGL2:!0,getMaxAnisotropy:r,getMaxPrecision:l,textureFormatReadable:o,textureTypeReadable:a,precision:c,logarithmicDepthBuffer:f,reversedDepthBuffer:p,maxTextures:m,maxVertexTextures:g,maxTextureSize:v,maxCubemapSize:d,maxAttributes:h,maxVertexUniforms:S,maxVaryings:w,maxFragmentUniforms:_,vertexTextures:T,maxSamples:A}}function am(n){let e=this,t=null,i=0,s=!1,r=!1,o=new rn,a=new ke,l={value:null,needsUpdate:!1};this.uniform=l,this.numPlanes=0,this.numIntersection=0,this.init=function(f,p){let m=f.length!==0||p||i!==0||s;return s=p,i=f.length,m},this.beginShadows=function(){r=!0,u(null)},this.endShadows=function(){r=!1},this.setGlobalState=function(f,p){t=u(f,p,0)},this.setState=function(f,p,m){let g=f.clippingPlanes,v=f.clipIntersection,d=f.clipShadows,h=n.get(f);if(!s||g===null||g.length===0||r&&!d)r?u(null):c();else{let S=r?0:i,w=S*4,_=h.clippingState||null;l.value=_,_=u(g,p,w,m);for(let T=0;T!==w;++T)_[T]=t[T];h.clippingState=_,this.numIntersection=v?this.numPlanes:0,this.numPlanes+=S}};function c(){l.value!==t&&(l.value=t,l.needsUpdate=i>0),e.numPlanes=i,e.numIntersection=0}function u(f,p,m,g){let v=f!==null?f.length:0,d=null;if(v!==0){if(d=l.value,g!==!0||d===null){let h=m+v*4,S=p.matrixWorldInverse;a.getNormalMatrix(S),(d===null||d.length<h)&&(d=new Float32Array(h));for(let w=0,_=m;w!==v;++w,_+=4)o.copy(f[w]).applyMatrix4(S,a),o.normal.toArray(d,_),d[_+3]=o.constant}l.value=d,l.needsUpdate=!0}return e.numPlanes=v,e.numIntersection=0,d}}function lm(n){let e=new WeakMap;function t(o,a){return a===Yr?o.mapping=ci:a===Zr&&(o.mapping=ui),o}function i(o){if(o&&o.isTexture){let a=o.mapping;if(a===Yr||a===Zr)if(e.has(o)){let l=e.get(o).texture;return t(l,o.mapping)}else{let l=o.image;if(l&&l.height>0){let c=new wr(l.height);return c.fromEquirectangularTexture(n,o),e.set(o,c),o.addEventListener("dispose",s),t(c.texture,o.mapping)}else return null}}return o}function s(o){let a=o.target;a.removeEventListener("dispose",s);let l=e.get(a);l!==void 0&&(e.delete(a),l.dispose())}function r(){e=new WeakMap}return{get:i,dispose:r}}var Yi=4,fu=[.125,.215,.35,.446,.526,.582],mi=20,rl=new kr,pu=new He,ol=null,al=0,ll=0,cl=!1,pi=(1+Math.sqrt(5))/2,ji=1/pi,mu=[new k(-pi,ji,0),new k(pi,ji,0),new k(-ji,0,pi),new k(ji,0,pi),new k(0,pi,-ji),new k(0,pi,ji),new k(-1,1,-1),new k(1,1,-1),new k(-1,1,1),new k(1,1,1)],cm=new k,Uo=class{constructor(e){this._renderer=e,this._pingPongRenderTarget=null,this._lodMax=0,this._cubeSize=0,this._lodPlanes=[],this._sizeLods=[],this._sigmas=[],this._blurMaterial=null,this._cubemapMaterial=null,this._equirectMaterial=null,this._compileMaterial(this._blurMaterial)}fromScene(e,t=0,i=.1,s=100,r={}){let{size:o=256,position:a=cm}=r;ol=this._renderer.getRenderTarget(),al=this._renderer.getActiveCubeFace(),ll=this._renderer.getActiveMipmapLevel(),cl=this._renderer.xr.enabled,this._renderer.xr.enabled=!1,this._setSize(o);let l=this._allocateTargets();return l.depthBuffer=!0,this._sceneToCubeUV(e,i,s,l,a),t>0&&this._blur(l,0,0,t),this._applyPMREM(l),this._cleanup(l),l}fromEquirectangular(e,t=null){return this._fromTexture(e,t)}fromCubemap(e,t=null){return this._fromTexture(e,t)}compileCubemapShader(){this._cubemapMaterial===null&&(this._cubemapMaterial=yu(),this._compileMaterial(this._cubemapMaterial))}compileEquirectangularShader(){this._equirectMaterial===null&&(this._equirectMaterial=vu(),this._compileMaterial(this._equirectMaterial))}dispose(){this._dispose(),this._cubemapMaterial!==null&&this._cubemapMaterial.dispose(),this._equirectMaterial!==null&&this._equirectMaterial.dispose()}_setSize(e){this._lodMax=Math.floor(Math.log2(e)),this._cubeSize=Math.pow(2,this._lodMax)}_dispose(){this._blurMaterial!==null&&this._blurMaterial.dispose(),this._pingPongRenderTarget!==null&&this._pingPongRenderTarget.dispose();for(let e=0;e<this._lodPlanes.length;e++)this._lodPlanes[e].dispose()}_cleanup(e){this._renderer.setRenderTarget(ol,al,ll),this._renderer.xr.enabled=cl,e.scissorTest=!1,Do(e,0,0,e.width,e.height)}_fromTexture(e,t){e.mapping===ci||e.mapping===ui?this._setSize(e.image.length===0?16:e.image[0].width||e.image[0].image.width):this._setSize(e.image.width/4),ol=this._renderer.getRenderTarget(),al=this._renderer.getActiveCubeFace(),ll=this._renderer.getActiveMipmapLevel(),cl=this._renderer.xr.enabled,this._renderer.xr.enabled=!1;let i=t||this._allocateTargets();return this._textureToCubeUV(e,i),this._applyPMREM(i),this._cleanup(i),i}_allocateTargets(){let e=3*Math.max(this._cubeSize,112),t=4*this._cubeSize,i={magFilter:en,minFilter:en,generateMipmaps:!1,type:Wi,format:jt,colorSpace:oi,depthBuffer:!1},s=gu(e,t,i);if(this._pingPongRenderTarget===null||this._pingPongRenderTarget.width!==e||this._pingPongRenderTarget.height!==t){this._pingPongRenderTarget!==null&&this._dispose(),this._pingPongRenderTarget=gu(e,t,i);let{_lodMax:r}=this;({sizeLods:this._sizeLods,lodPlanes:this._lodPlanes,sigmas:this._sigmas}=um(r)),this._blurMaterial=hm(r,e,t)}return s}_compileMaterial(e){let t=new qt(this._lodPlanes[0],e);this._renderer.compile(t,rl)}_sceneToCubeUV(e,t,i,s,r){let l=new St(90,1,t,i),c=[1,-1,1,1,1,1],u=[1,1,1,-1,-1,-1],f=this._renderer,p=f.autoClear,m=f.toneMapping;f.getClearColor(pu),f.toneMapping=Tn,f.autoClear=!1,f.state.buffers.depth.getReversed()&&(f.setRenderTarget(s),f.clearDepth(),f.setRenderTarget(null));let v=new ms({name:"PMREM.Background",side:At,depthWrite:!1,depthTest:!1}),d=new qt(new zi,v),h=!1,S=e.background;S?S.isColor&&(v.color.copy(S),e.background=null,h=!0):(v.color.copy(pu),h=!0);for(let w=0;w<6;w++){let _=w%3;_===0?(l.up.set(0,c[w],0),l.position.set(r.x,r.y,r.z),l.lookAt(r.x+u[w],r.y,r.z)):_===1?(l.up.set(0,0,c[w]),l.position.set(r.x,r.y,r.z),l.lookAt(r.x,r.y+u[w],r.z)):(l.up.set(0,c[w],0),l.position.set(r.x,r.y,r.z),l.lookAt(r.x,r.y,r.z+u[w]));let T=this._cubeSize;Do(s,_*T,w>2?T:0,T,T),f.setRenderTarget(s),h&&f.render(d,l),f.render(e,l)}d.geometry.dispose(),d.material.dispose(),f.toneMapping=m,f.autoClear=p,e.background=S}_textureToCubeUV(e,t){let i=this._renderer,s=e.mapping===ci||e.mapping===ui;s?(this._cubemapMaterial===null&&(this._cubemapMaterial=yu()),this._cubemapMaterial.uniforms.flipEnvMap.value=e.isRenderTargetTexture===!1?-1:1):this._equirectMaterial===null&&(this._equirectMaterial=vu());let r=s?this._cubemapMaterial:this._equirectMaterial,o=new qt(this._lodPlanes[0],r),a=r.uniforms;a.envMap.value=e;let l=this._cubeSize;Do(t,0,0,3*l,2*l),i.setRenderTarget(t),i.render(o,rl)}_applyPMREM(e){let t=this._renderer,i=t.autoClear;t.autoClear=!1;let s=this._lodPlanes.length;for(let r=1;r<s;r++){let o=Math.sqrt(this._sigmas[r]*this._sigmas[r]-this._sigmas[r-1]*this._sigmas[r-1]),a=mu[(s-r-1)%mu.length];this._blur(e,r-1,r,o,a)}t.autoClear=i}_blur(e,t,i,s,r){let o=this._pingPongRenderTarget;this._halfBlur(e,o,t,i,s,"latitudinal",r),this._halfBlur(o,e,i,i,s,"longitudinal",r)}_halfBlur(e,t,i,s,r,o,a){let l=this._renderer,c=this._blurMaterial;o!=="latitudinal"&&o!=="longitudinal"&&console.error("blur direction must be either latitudinal or longitudinal!");let u=3,f=new qt(this._lodPlanes[s],c),p=c.uniforms,m=this._sizeLods[i]-1,g=isFinite(r)?Math.PI/(2*m):2*Math.PI/(2*mi-1),v=r/g,d=isFinite(r)?1+Math.floor(u*v):mi;d>mi&&console.warn(`sigmaRadians, ${r}, is too large and will clip, as it requested ${d} samples when the maximum is set to ${mi}`);let h=[],S=0;for(let C=0;C<mi;++C){let D=C/v,M=Math.exp(-D*D/2);h.push(M),C===0?S+=M:C<d&&(S+=2*M)}for(let C=0;C<h.length;C++)h[C]=h[C]/S;p.envMap.value=e.texture,p.samples.value=d,p.weights.value=h,p.latitudinal.value=o==="latitudinal",a&&(p.poleAxis.value=a);let{_lodMax:w}=this;p.dTheta.value=g,p.mipInt.value=w-i;let _=this._sizeLods[s],T=3*_*(s>w-Yi?s-w+Yi:0),A=4*(this._cubeSize-_);Do(t,T,A,3*_,2*_),l.setRenderTarget(t),l.render(f,rl)}};function um(n){let e=[],t=[],i=[],s=n,r=n-Yi+1+fu.length;for(let o=0;o<r;o++){let a=Math.pow(2,s);t.push(a);let l=1/a;o>n-Yi?l=fu[o-n+Yi-1]:o===0&&(l=0),i.push(l);let c=1/(a-2),u=-c,f=1+c,p=[u,u,f,u,f,f,u,u,f,f,u,f],m=6,g=6,v=3,d=2,h=1,S=new Float32Array(v*g*m),w=new Float32Array(d*g*m),_=new Float32Array(h*g*m);for(let A=0;A<m;A++){let C=A%3*2/3-1,D=A>2?0:-1,M=[C,D,0,C+2/3,D,0,C+2/3,D+1,0,C,D,0,C+2/3,D+1,0,C,D+1,0];S.set(M,v*g*A),w.set(p,d*g*A);let x=[A,A,A,A,A,A];_.set(x,h*g*A)}let T=new tn;T.setAttribute("position",new Ot(S,v)),T.setAttribute("uv",new Ot(w,d)),T.setAttribute("faceIndex",new Ot(_,h)),e.push(T),s>Yi&&s--}return{lodPlanes:e,sizeLods:t,sigmas:i}}function gu(n,e,t){let i=new on(n,e,t);return i.texture.mapping=Cs,i.texture.name="PMREM.cubeUv",i.scissorTest=!0,i}function Do(n,e,t,i,s){n.viewport.set(e,t,i,s),n.scissor.set(e,t,i,s)}function hm(n,e,t){let i=new Float32Array(mi),s=new k(0,1,0);return new nn({name:"SphericalGaussianBlur",defines:{n:mi,CUBEUV_TEXEL_WIDTH:1/e,CUBEUV_TEXEL_HEIGHT:1/t,CUBEUV_MAX_MIP:`${n}.0`},uniforms:{envMap:{value:null},samples:{value:1},weights:{value:i},latitudinal:{value:!1},dTheta:{value:0},mipInt:{value:0},poleAxis:{value:s}},vertexShader:_l(),fragmentShader:`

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
		`,blending:En,depthTest:!1,depthWrite:!1})}function vu(){return new nn({name:"EquirectangularToCubeUV",uniforms:{envMap:{value:null}},vertexShader:_l(),fragmentShader:`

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
		`,blending:En,depthTest:!1,depthWrite:!1})}function yu(){return new nn({name:"CubemapToCubeUV",uniforms:{envMap:{value:null},flipEnvMap:{value:-1}},vertexShader:_l(),fragmentShader:`

			precision mediump float;
			precision mediump int;

			uniform float flipEnvMap;

			varying vec3 vOutputDirection;

			uniform samplerCube envMap;

			void main() {

				gl_FragColor = textureCube( envMap, vec3( flipEnvMap * vOutputDirection.x, vOutputDirection.yz ) );

			}
		`,blending:En,depthTest:!1,depthWrite:!1})}function _l(){return`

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
	`}function dm(n){let e=new WeakMap,t=null;function i(a){if(a&&a.isTexture){let l=a.mapping,c=l===Yr||l===Zr,u=l===ci||l===ui;if(c||u){let f=e.get(a),p=f!==void 0?f.texture.pmremVersion:0;if(a.isRenderTargetTexture&&a.pmremVersion!==p)return t===null&&(t=new Uo(n)),f=c?t.fromEquirectangular(a,f):t.fromCubemap(a,f),f.texture.pmremVersion=a.pmremVersion,e.set(a,f),f.texture;if(f!==void 0)return f.texture;{let m=a.image;return c&&m&&m.height>0||u&&m&&s(m)?(t===null&&(t=new Uo(n)),f=c?t.fromEquirectangular(a):t.fromCubemap(a),f.texture.pmremVersion=a.pmremVersion,e.set(a,f),a.addEventListener("dispose",r),f.texture):null}}}return a}function s(a){let l=0,c=6;for(let u=0;u<c;u++)a[u]!==void 0&&l++;return l===c}function r(a){let l=a.target;l.removeEventListener("dispose",r);let c=e.get(l);c!==void 0&&(e.delete(l),c.dispose())}function o(){e=new WeakMap,t!==null&&(t.dispose(),t=null)}return{get:i,dispose:o}}function fm(n){let e={};function t(i){if(e[i]!==void 0)return e[i];let s;switch(i){case"WEBGL_depth_texture":s=n.getExtension("WEBGL_depth_texture")||n.getExtension("MOZ_WEBGL_depth_texture")||n.getExtension("WEBKIT_WEBGL_depth_texture");break;case"EXT_texture_filter_anisotropic":s=n.getExtension("EXT_texture_filter_anisotropic")||n.getExtension("MOZ_EXT_texture_filter_anisotropic")||n.getExtension("WEBKIT_EXT_texture_filter_anisotropic");break;case"WEBGL_compressed_texture_s3tc":s=n.getExtension("WEBGL_compressed_texture_s3tc")||n.getExtension("MOZ_WEBGL_compressed_texture_s3tc")||n.getExtension("WEBKIT_WEBGL_compressed_texture_s3tc");break;case"WEBGL_compressed_texture_pvrtc":s=n.getExtension("WEBGL_compressed_texture_pvrtc")||n.getExtension("WEBKIT_WEBGL_compressed_texture_pvrtc");break;default:s=n.getExtension(i)}return e[i]=s,s}return{has:function(i){return t(i)!==null},init:function(){t("EXT_color_buffer_float"),t("WEBGL_clip_cull_distance"),t("OES_texture_float_linear"),t("EXT_color_buffer_half_float"),t("WEBGL_multisampled_render_to_texture"),t("WEBGL_render_shared_exponent")},get:function(i){let s=t(i);return s===null&&Bi("THREE.WebGLRenderer: "+i+" extension not supported."),s}}}function pm(n,e,t,i){let s={},r=new WeakMap;function o(f){let p=f.target;p.index!==null&&e.remove(p.index);for(let g in p.attributes)e.remove(p.attributes[g]);p.removeEventListener("dispose",o),delete s[p.id];let m=r.get(p);m&&(e.remove(m),r.delete(p)),i.releaseStatesOfGeometry(p),p.isInstancedBufferGeometry===!0&&delete p._maxInstanceCount,t.memory.geometries--}function a(f,p){return s[p.id]===!0||(p.addEventListener("dispose",o),s[p.id]=!0,t.memory.geometries++),p}function l(f){let p=f.attributes;for(let m in p)e.update(p[m],n.ARRAY_BUFFER)}function c(f){let p=[],m=f.index,g=f.attributes.position,v=0;if(m!==null){let S=m.array;v=m.version;for(let w=0,_=S.length;w<_;w+=3){let T=S[w+0],A=S[w+1],C=S[w+2];p.push(T,A,A,C,C,T)}}else if(g!==void 0){let S=g.array;v=g.version;for(let w=0,_=S.length/3-1;w<_;w+=3){let T=w+0,A=w+1,C=w+2;p.push(T,A,A,C,C,T)}}else return;let d=new(el(p)?vs:gs)(p,1);d.version=v;let h=r.get(f);h&&e.remove(h),r.set(f,d)}function u(f){let p=r.get(f);if(p){let m=f.index;m!==null&&p.version<m.version&&c(f)}else c(f);return r.get(f)}return{get:a,update:l,getWireframeAttribute:u}}function mm(n,e,t){let i;function s(p){i=p}let r,o;function a(p){r=p.type,o=p.bytesPerElement}function l(p,m){n.drawElements(i,m,r,p*o),t.update(m,i,1)}function c(p,m,g){g!==0&&(n.drawElementsInstanced(i,m,r,p*o,g),t.update(m,i,g))}function u(p,m,g){if(g===0)return;e.get("WEBGL_multi_draw").multiDrawElementsWEBGL(i,m,0,r,p,0,g);let d=0;for(let h=0;h<g;h++)d+=m[h];t.update(d,i,1)}function f(p,m,g,v){if(g===0)return;let d=e.get("WEBGL_multi_draw");if(d===null)for(let h=0;h<p.length;h++)c(p[h]/o,m[h],v[h]);else{d.multiDrawElementsInstancedWEBGL(i,m,0,r,p,0,v,0,g);let h=0;for(let S=0;S<g;S++)h+=m[S]*v[S];t.update(h,i,1)}}this.setMode=s,this.setIndex=a,this.render=l,this.renderInstances=c,this.renderMultiDraw=u,this.renderMultiDrawInstances=f}function gm(n){let e={geometries:0,textures:0},t={frame:0,calls:0,triangles:0,points:0,lines:0};function i(r,o,a){switch(t.calls++,o){case n.TRIANGLES:t.triangles+=a*(r/3);break;case n.LINES:t.lines+=a*(r/2);break;case n.LINE_STRIP:t.lines+=a*(r-1);break;case n.LINE_LOOP:t.lines+=a*r;break;case n.POINTS:t.points+=a*r;break;default:console.error("THREE.WebGLInfo: Unknown draw mode:",o);break}}function s(){t.calls=0,t.triangles=0,t.points=0,t.lines=0}return{memory:e,render:t,programs:null,autoReset:!0,reset:s,update:i}}function vm(n,e,t){let i=new WeakMap,s=new ht;function r(o,a,l){let c=o.morphTargetInfluences,u=a.morphAttributes.position||a.morphAttributes.normal||a.morphAttributes.color,f=u!==void 0?u.length:0,p=i.get(a);if(p===void 0||p.count!==f){let M=function(){C.dispose(),i.delete(a),a.removeEventListener("dispose",M)};p!==void 0&&p.texture.dispose();let m=a.morphAttributes.position!==void 0,g=a.morphAttributes.normal!==void 0,v=a.morphAttributes.color!==void 0,d=a.morphAttributes.position||[],h=a.morphAttributes.normal||[],S=a.morphAttributes.color||[],w=0;m===!0&&(w=1),g===!0&&(w=2),v===!0&&(w=3);let _=a.attributes.position.count*w,T=1;_>e.maxTextureSize&&(T=Math.ceil(_/e.maxTextureSize),_=e.maxTextureSize);let A=new Float32Array(_*T*4*f),C=new ds(A,_,T,f);C.type=hn,C.needsUpdate=!0;let D=w*4;for(let x=0;x<f;x++){let P=d[x],O=h[x],z=S[x],V=_*T*4*x;for(let X=0;X<P.count;X++){let U=X*D;m===!0&&(s.fromBufferAttribute(P,X),A[V+U+0]=s.x,A[V+U+1]=s.y,A[V+U+2]=s.z,A[V+U+3]=0),g===!0&&(s.fromBufferAttribute(O,X),A[V+U+4]=s.x,A[V+U+5]=s.y,A[V+U+6]=s.z,A[V+U+7]=0),v===!0&&(s.fromBufferAttribute(z,X),A[V+U+8]=s.x,A[V+U+9]=s.y,A[V+U+10]=s.z,A[V+U+11]=z.itemSize===4?s.w:1)}}p={count:f,texture:C,size:new $e(_,T)},i.set(a,p),a.addEventListener("dispose",M)}if(o.isInstancedMesh===!0&&o.morphTexture!==null)l.getUniforms().setValue(n,"morphTexture",o.morphTexture,t);else{let m=0;for(let v=0;v<c.length;v++)m+=c[v];let g=a.morphTargetsRelative?1:1-m;l.getUniforms().setValue(n,"morphTargetBaseInfluence",g),l.getUniforms().setValue(n,"morphTargetInfluences",c)}l.getUniforms().setValue(n,"morphTargetsTexture",p.texture,t),l.getUniforms().setValue(n,"morphTargetsTextureSize",p.size)}return{update:r}}function ym(n,e,t,i){let s=new WeakMap;function r(l){let c=i.render.frame,u=l.geometry,f=e.get(l,u);if(s.get(f)!==c&&(e.update(f),s.set(f,c)),l.isInstancedMesh&&(l.hasEventListener("dispose",a)===!1&&l.addEventListener("dispose",a),s.get(l)!==c&&(t.update(l.instanceMatrix,n.ARRAY_BUFFER),l.instanceColor!==null&&t.update(l.instanceColor,n.ARRAY_BUFFER),s.set(l,c))),l.isSkinnedMesh){let p=l.skeleton;s.get(p)!==c&&(p.update(),s.set(p,c))}return f}function o(){s=new WeakMap}function a(l){let c=l.target;c.removeEventListener("dispose",a),t.remove(c.instanceMatrix),c.instanceColor!==null&&t.remove(c.instanceColor)}return{update:r,dispose:o}}var Ou=new Bt,_u=new Ms(1,1),Bu=new ds,ku=new Sr,zu=new _s,xu=[],bu=[],Su=new Float32Array(16),Mu=new Float32Array(9),wu=new Float32Array(4);function Ji(n,e,t){let i=n[0];if(i<=0||i>0)return n;let s=e*t,r=xu[s];if(r===void 0&&(r=new Float32Array(s),xu[s]=r),e!==0){i.toArray(r,0);for(let o=1,a=0;o!==e;++o)a+=t,n[o].toArray(r,a)}return r}function mt(n,e){if(n.length!==e.length)return!1;for(let t=0,i=n.length;t<i;t++)if(n[t]!==e[t])return!1;return!0}function gt(n,e){for(let t=0,i=e.length;t<i;t++)n[t]=e[t]}function Oo(n,e){let t=bu[e];t===void 0&&(t=new Int32Array(e),bu[e]=t);for(let i=0;i!==e;++i)t[i]=n.allocateTextureUnit();return t}function _m(n,e){let t=this.cache;t[0]!==e&&(n.uniform1f(this.addr,e),t[0]=e)}function xm(n,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y)&&(n.uniform2f(this.addr,e.x,e.y),t[0]=e.x,t[1]=e.y);else{if(mt(t,e))return;n.uniform2fv(this.addr,e),gt(t,e)}}function bm(n,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z)&&(n.uniform3f(this.addr,e.x,e.y,e.z),t[0]=e.x,t[1]=e.y,t[2]=e.z);else if(e.r!==void 0)(t[0]!==e.r||t[1]!==e.g||t[2]!==e.b)&&(n.uniform3f(this.addr,e.r,e.g,e.b),t[0]=e.r,t[1]=e.g,t[2]=e.b);else{if(mt(t,e))return;n.uniform3fv(this.addr,e),gt(t,e)}}function Sm(n,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z||t[3]!==e.w)&&(n.uniform4f(this.addr,e.x,e.y,e.z,e.w),t[0]=e.x,t[1]=e.y,t[2]=e.z,t[3]=e.w);else{if(mt(t,e))return;n.uniform4fv(this.addr,e),gt(t,e)}}function Mm(n,e){let t=this.cache,i=e.elements;if(i===void 0){if(mt(t,e))return;n.uniformMatrix2fv(this.addr,!1,e),gt(t,e)}else{if(mt(t,i))return;wu.set(i),n.uniformMatrix2fv(this.addr,!1,wu),gt(t,i)}}function wm(n,e){let t=this.cache,i=e.elements;if(i===void 0){if(mt(t,e))return;n.uniformMatrix3fv(this.addr,!1,e),gt(t,e)}else{if(mt(t,i))return;Mu.set(i),n.uniformMatrix3fv(this.addr,!1,Mu),gt(t,i)}}function Em(n,e){let t=this.cache,i=e.elements;if(i===void 0){if(mt(t,e))return;n.uniformMatrix4fv(this.addr,!1,e),gt(t,e)}else{if(mt(t,i))return;Su.set(i),n.uniformMatrix4fv(this.addr,!1,Su),gt(t,i)}}function Tm(n,e){let t=this.cache;t[0]!==e&&(n.uniform1i(this.addr,e),t[0]=e)}function Am(n,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y)&&(n.uniform2i(this.addr,e.x,e.y),t[0]=e.x,t[1]=e.y);else{if(mt(t,e))return;n.uniform2iv(this.addr,e),gt(t,e)}}function Cm(n,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z)&&(n.uniform3i(this.addr,e.x,e.y,e.z),t[0]=e.x,t[1]=e.y,t[2]=e.z);else{if(mt(t,e))return;n.uniform3iv(this.addr,e),gt(t,e)}}function Rm(n,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z||t[3]!==e.w)&&(n.uniform4i(this.addr,e.x,e.y,e.z,e.w),t[0]=e.x,t[1]=e.y,t[2]=e.z,t[3]=e.w);else{if(mt(t,e))return;n.uniform4iv(this.addr,e),gt(t,e)}}function Im(n,e){let t=this.cache;t[0]!==e&&(n.uniform1ui(this.addr,e),t[0]=e)}function Pm(n,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y)&&(n.uniform2ui(this.addr,e.x,e.y),t[0]=e.x,t[1]=e.y);else{if(mt(t,e))return;n.uniform2uiv(this.addr,e),gt(t,e)}}function Lm(n,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z)&&(n.uniform3ui(this.addr,e.x,e.y,e.z),t[0]=e.x,t[1]=e.y,t[2]=e.z);else{if(mt(t,e))return;n.uniform3uiv(this.addr,e),gt(t,e)}}function Dm(n,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z||t[3]!==e.w)&&(n.uniform4ui(this.addr,e.x,e.y,e.z,e.w),t[0]=e.x,t[1]=e.y,t[2]=e.z,t[3]=e.w);else{if(mt(t,e))return;n.uniform4uiv(this.addr,e),gt(t,e)}}function Nm(n,e,t){let i=this.cache,s=t.allocateTextureUnit();i[0]!==s&&(n.uniform1i(this.addr,s),i[0]=s);let r;this.type===n.SAMPLER_2D_SHADOW?(_u.compareFunction=Ka,r=_u):r=Ou,t.setTexture2D(e||r,s)}function Um(n,e,t){let i=this.cache,s=t.allocateTextureUnit();i[0]!==s&&(n.uniform1i(this.addr,s),i[0]=s),t.setTexture3D(e||ku,s)}function Fm(n,e,t){let i=this.cache,s=t.allocateTextureUnit();i[0]!==s&&(n.uniform1i(this.addr,s),i[0]=s),t.setTextureCube(e||zu,s)}function Om(n,e,t){let i=this.cache,s=t.allocateTextureUnit();i[0]!==s&&(n.uniform1i(this.addr,s),i[0]=s),t.setTexture2DArray(e||Bu,s)}function Bm(n){switch(n){case 5126:return _m;case 35664:return xm;case 35665:return bm;case 35666:return Sm;case 35674:return Mm;case 35675:return wm;case 35676:return Em;case 5124:case 35670:return Tm;case 35667:case 35671:return Am;case 35668:case 35672:return Cm;case 35669:case 35673:return Rm;case 5125:return Im;case 36294:return Pm;case 36295:return Lm;case 36296:return Dm;case 35678:case 36198:case 36298:case 36306:case 35682:return Nm;case 35679:case 36299:case 36307:return Um;case 35680:case 36300:case 36308:case 36293:return Fm;case 36289:case 36303:case 36311:case 36292:return Om}}function km(n,e){n.uniform1fv(this.addr,e)}function zm(n,e){let t=Ji(e,this.size,2);n.uniform2fv(this.addr,t)}function Vm(n,e){let t=Ji(e,this.size,3);n.uniform3fv(this.addr,t)}function Hm(n,e){let t=Ji(e,this.size,4);n.uniform4fv(this.addr,t)}function Gm(n,e){let t=Ji(e,this.size,4);n.uniformMatrix2fv(this.addr,!1,t)}function Wm(n,e){let t=Ji(e,this.size,9);n.uniformMatrix3fv(this.addr,!1,t)}function Xm(n,e){let t=Ji(e,this.size,16);n.uniformMatrix4fv(this.addr,!1,t)}function qm(n,e){n.uniform1iv(this.addr,e)}function jm(n,e){n.uniform2iv(this.addr,e)}function Ym(n,e){n.uniform3iv(this.addr,e)}function Zm(n,e){n.uniform4iv(this.addr,e)}function Jm(n,e){n.uniform1uiv(this.addr,e)}function $m(n,e){n.uniform2uiv(this.addr,e)}function Km(n,e){n.uniform3uiv(this.addr,e)}function Qm(n,e){n.uniform4uiv(this.addr,e)}function eg(n,e,t){let i=this.cache,s=e.length,r=Oo(t,s);mt(i,r)||(n.uniform1iv(this.addr,r),gt(i,r));for(let o=0;o!==s;++o)t.setTexture2D(e[o]||Ou,r[o])}function tg(n,e,t){let i=this.cache,s=e.length,r=Oo(t,s);mt(i,r)||(n.uniform1iv(this.addr,r),gt(i,r));for(let o=0;o!==s;++o)t.setTexture3D(e[o]||ku,r[o])}function ng(n,e,t){let i=this.cache,s=e.length,r=Oo(t,s);mt(i,r)||(n.uniform1iv(this.addr,r),gt(i,r));for(let o=0;o!==s;++o)t.setTextureCube(e[o]||zu,r[o])}function ig(n,e,t){let i=this.cache,s=e.length,r=Oo(t,s);mt(i,r)||(n.uniform1iv(this.addr,r),gt(i,r));for(let o=0;o!==s;++o)t.setTexture2DArray(e[o]||Bu,r[o])}function sg(n){switch(n){case 5126:return km;case 35664:return zm;case 35665:return Vm;case 35666:return Hm;case 35674:return Gm;case 35675:return Wm;case 35676:return Xm;case 5124:case 35670:return qm;case 35667:case 35671:return jm;case 35668:case 35672:return Ym;case 35669:case 35673:return Zm;case 5125:return Jm;case 36294:return $m;case 36295:return Km;case 36296:return Qm;case 35678:case 36198:case 36298:case 36306:case 35682:return eg;case 35679:case 36299:case 36307:return tg;case 35680:case 36300:case 36308:case 36293:return ng;case 36289:case 36303:case 36311:case 36292:return ig}}var hl=class{constructor(e,t,i){this.id=e,this.addr=i,this.cache=[],this.type=t.type,this.setValue=Bm(t.type)}},dl=class{constructor(e,t,i){this.id=e,this.addr=i,this.cache=[],this.type=t.type,this.size=t.size,this.setValue=sg(t.type)}},fl=class{constructor(e){this.id=e,this.seq=[],this.map={}}setValue(e,t,i){let s=this.seq;for(let r=0,o=s.length;r!==o;++r){let a=s[r];a.setValue(e,t[a.id],i)}}},ul=/(\w+)(\])?(\[|\.)?/g;function Eu(n,e){n.seq.push(e),n.map[e.id]=e}function rg(n,e,t){let i=n.name,s=i.length;for(ul.lastIndex=0;;){let r=ul.exec(i),o=ul.lastIndex,a=r[1],l=r[2]==="]",c=r[3];if(l&&(a=a|0),c===void 0||c==="["&&o+2===s){Eu(t,c===void 0?new hl(a,n,e):new dl(a,n,e));break}else{let f=t.map[a];f===void 0&&(f=new fl(a),Eu(t,f)),t=f}}}var Zi=class{constructor(e,t){this.seq=[],this.map={};let i=e.getProgramParameter(t,e.ACTIVE_UNIFORMS);for(let s=0;s<i;++s){let r=e.getActiveUniform(t,s),o=e.getUniformLocation(t,r.name);rg(r,o,this)}}setValue(e,t,i,s){let r=this.map[t];r!==void 0&&r.setValue(e,i,s)}setOptional(e,t,i){let s=t[i];s!==void 0&&this.setValue(e,i,s)}static upload(e,t,i,s){for(let r=0,o=t.length;r!==o;++r){let a=t[r],l=i[a.id];l.needsUpdate!==!1&&a.setValue(e,l.value,s)}}static seqWithValue(e,t){let i=[];for(let s=0,r=e.length;s!==r;++s){let o=e[s];o.id in t&&i.push(o)}return i}};function Tu(n,e,t){let i=n.createShader(e);return n.shaderSource(i,t),n.compileShader(i),i}var og=37297,ag=0;function lg(n,e){let t=n.split(`
`),i=[],s=Math.max(e-6,0),r=Math.min(e+6,t.length);for(let o=s;o<r;o++){let a=o+1;i.push(`${a===e?">":" "} ${a}: ${t[o]}`)}return i.join(`
`)}var Au=new ke;function cg(n){je._getMatrix(Au,je.workingColorSpace,n);let e=`mat3( ${Au.elements.map(t=>t.toFixed(4))} )`;switch(je.getTransfer(n)){case cs:return[e,"LinearTransferOETF"];case Je:return[e,"sRGBTransferOETF"];default:return console.warn("THREE.WebGLProgram: Unsupported color space: ",n),[e,"LinearTransferOETF"]}}function Cu(n,e,t){let i=n.getShaderParameter(e,n.COMPILE_STATUS),r=(n.getShaderInfoLog(e)||"").trim();if(i&&r==="")return"";let o=/ERROR: 0:(\d+)/.exec(r);if(o){let a=parseInt(o[1]);return t.toUpperCase()+`

`+r+`

`+lg(n.getShaderSource(e),a)}else return r}function ug(n,e){let t=cg(e);return[`vec4 ${n}( vec4 value ) {`,`	return ${t[1]}( vec4( value.rgb * ${t[0]}, value.a ) );`,"}"].join(`
`)}function hg(n,e){let t;switch(e){case Gc:t="Linear";break;case Wc:t="Reinhard";break;case Xc:t="Cineon";break;case qc:t="ACESFilmic";break;case Yc:t="AgX";break;case Zc:t="Neutral";break;case jc:t="Custom";break;default:console.warn("THREE.WebGLProgram: Unsupported toneMapping:",e),t="Linear"}return"vec3 "+n+"( vec3 color ) { return "+t+"ToneMapping( color ); }"}var No=new k;function dg(){je.getLuminanceCoefficients(No);let n=No.x.toFixed(4),e=No.y.toFixed(4),t=No.z.toFixed(4);return["float luminance( const in vec3 rgb ) {",`	const vec3 weights = vec3( ${n}, ${e}, ${t} );`,"	return dot( weights, rgb );","}"].join(`
`)}function fg(n){return[n.extensionClipCullDistance?"#extension GL_ANGLE_clip_cull_distance : require":"",n.extensionMultiDraw?"#extension GL_ANGLE_multi_draw : require":""].filter(Us).join(`
`)}function pg(n){let e=[];for(let t in n){let i=n[t];i!==!1&&e.push("#define "+t+" "+i)}return e.join(`
`)}function mg(n,e){let t={},i=n.getProgramParameter(e,n.ACTIVE_ATTRIBUTES);for(let s=0;s<i;s++){let r=n.getActiveAttrib(e,s),o=r.name,a=1;r.type===n.FLOAT_MAT2&&(a=2),r.type===n.FLOAT_MAT3&&(a=3),r.type===n.FLOAT_MAT4&&(a=4),t[o]={type:r.type,location:n.getAttribLocation(e,o),locationSize:a}}return t}function Us(n){return n!==""}function Ru(n,e){let t=e.numSpotLightShadows+e.numSpotLightMaps-e.numSpotLightShadowsWithMaps;return n.replace(/NUM_DIR_LIGHTS/g,e.numDirLights).replace(/NUM_SPOT_LIGHTS/g,e.numSpotLights).replace(/NUM_SPOT_LIGHT_MAPS/g,e.numSpotLightMaps).replace(/NUM_SPOT_LIGHT_COORDS/g,t).replace(/NUM_RECT_AREA_LIGHTS/g,e.numRectAreaLights).replace(/NUM_POINT_LIGHTS/g,e.numPointLights).replace(/NUM_HEMI_LIGHTS/g,e.numHemiLights).replace(/NUM_DIR_LIGHT_SHADOWS/g,e.numDirLightShadows).replace(/NUM_SPOT_LIGHT_SHADOWS_WITH_MAPS/g,e.numSpotLightShadowsWithMaps).replace(/NUM_SPOT_LIGHT_SHADOWS/g,e.numSpotLightShadows).replace(/NUM_POINT_LIGHT_SHADOWS/g,e.numPointLightShadows)}function Iu(n,e){return n.replace(/NUM_CLIPPING_PLANES/g,e.numClippingPlanes).replace(/UNION_CLIPPING_PLANES/g,e.numClippingPlanes-e.numClipIntersection)}var gg=/^[ \t]*#include +<([\w\d./]+)>/gm;function pl(n){return n.replace(gg,yg)}var vg=new Map;function yg(n,e){let t=Ve[e];if(t===void 0){let i=vg.get(e);if(i!==void 0)t=Ve[i],console.warn('THREE.WebGLRenderer: Shader chunk "%s" has been deprecated. Use "%s" instead.',e,i);else throw new Error("Can not resolve #include <"+e+">")}return pl(t)}var _g=/#pragma unroll_loop_start\s+for\s*\(\s*int\s+i\s*=\s*(\d+)\s*;\s*i\s*<\s*(\d+)\s*;\s*i\s*\+\+\s*\)\s*{([\s\S]+?)}\s+#pragma unroll_loop_end/g;function Pu(n){return n.replace(_g,xg)}function xg(n,e,t,i){let s="";for(let r=parseInt(e);r<parseInt(t);r++)s+=i.replace(/\[\s*i\s*\]/g,"[ "+r+" ]").replace(/UNROLLED_LOOP_INDEX/g,r);return s}function Lu(n){let e=`precision ${n.precision} float;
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
#define LOW_PRECISION`),e}function bg(n){let e="SHADOWMAP_TYPE_BASIC";return n.shadowMapType===ka?e="SHADOWMAP_TYPE_PCF":n.shadowMapType===Sc?e="SHADOWMAP_TYPE_PCF_SOFT":n.shadowMapType===ln&&(e="SHADOWMAP_TYPE_VSM"),e}function Sg(n){let e="ENVMAP_TYPE_CUBE";if(n.envMap)switch(n.envMapMode){case ci:case ui:e="ENVMAP_TYPE_CUBE";break;case Cs:e="ENVMAP_TYPE_CUBE_UV";break}return e}function Mg(n){let e="ENVMAP_MODE_REFLECTION";if(n.envMap)switch(n.envMapMode){case ui:e="ENVMAP_MODE_REFRACTION";break}return e}function wg(n){let e="ENVMAP_BLENDING_NONE";if(n.envMap)switch(n.combine){case Ha:e="ENVMAP_BLENDING_MULTIPLY";break;case Vc:e="ENVMAP_BLENDING_MIX";break;case Hc:e="ENVMAP_BLENDING_ADD";break}return e}function Eg(n){let e=n.envMapCubeUVHeight;if(e===null)return null;let t=Math.log2(e)-2,i=1/e;return{texelWidth:1/(3*Math.max(Math.pow(2,t),112)),texelHeight:i,maxMip:t}}function Tg(n,e,t,i){let s=n.getContext(),r=t.defines,o=t.vertexShader,a=t.fragmentShader,l=bg(t),c=Sg(t),u=Mg(t),f=wg(t),p=Eg(t),m=fg(t),g=pg(r),v=s.createProgram(),d,h,S=t.glslVersion?"#version "+t.glslVersion+`
`:"";t.isRawShaderMaterial?(d=["#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,g].filter(Us).join(`
`),d.length>0&&(d+=`
`),h=["#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,g].filter(Us).join(`
`),h.length>0&&(h+=`
`)):(d=[Lu(t),"#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,g,t.extensionClipCullDistance?"#define USE_CLIP_DISTANCE":"",t.batching?"#define USE_BATCHING":"",t.batchingColor?"#define USE_BATCHING_COLOR":"",t.instancing?"#define USE_INSTANCING":"",t.instancingColor?"#define USE_INSTANCING_COLOR":"",t.instancingMorph?"#define USE_INSTANCING_MORPH":"",t.useFog&&t.fog?"#define USE_FOG":"",t.useFog&&t.fogExp2?"#define FOG_EXP2":"",t.map?"#define USE_MAP":"",t.envMap?"#define USE_ENVMAP":"",t.envMap?"#define "+u:"",t.lightMap?"#define USE_LIGHTMAP":"",t.aoMap?"#define USE_AOMAP":"",t.bumpMap?"#define USE_BUMPMAP":"",t.normalMap?"#define USE_NORMALMAP":"",t.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",t.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",t.displacementMap?"#define USE_DISPLACEMENTMAP":"",t.emissiveMap?"#define USE_EMISSIVEMAP":"",t.anisotropy?"#define USE_ANISOTROPY":"",t.anisotropyMap?"#define USE_ANISOTROPYMAP":"",t.clearcoatMap?"#define USE_CLEARCOATMAP":"",t.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",t.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",t.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",t.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",t.specularMap?"#define USE_SPECULARMAP":"",t.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",t.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",t.roughnessMap?"#define USE_ROUGHNESSMAP":"",t.metalnessMap?"#define USE_METALNESSMAP":"",t.alphaMap?"#define USE_ALPHAMAP":"",t.alphaHash?"#define USE_ALPHAHASH":"",t.transmission?"#define USE_TRANSMISSION":"",t.transmissionMap?"#define USE_TRANSMISSIONMAP":"",t.thicknessMap?"#define USE_THICKNESSMAP":"",t.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",t.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",t.mapUv?"#define MAP_UV "+t.mapUv:"",t.alphaMapUv?"#define ALPHAMAP_UV "+t.alphaMapUv:"",t.lightMapUv?"#define LIGHTMAP_UV "+t.lightMapUv:"",t.aoMapUv?"#define AOMAP_UV "+t.aoMapUv:"",t.emissiveMapUv?"#define EMISSIVEMAP_UV "+t.emissiveMapUv:"",t.bumpMapUv?"#define BUMPMAP_UV "+t.bumpMapUv:"",t.normalMapUv?"#define NORMALMAP_UV "+t.normalMapUv:"",t.displacementMapUv?"#define DISPLACEMENTMAP_UV "+t.displacementMapUv:"",t.metalnessMapUv?"#define METALNESSMAP_UV "+t.metalnessMapUv:"",t.roughnessMapUv?"#define ROUGHNESSMAP_UV "+t.roughnessMapUv:"",t.anisotropyMapUv?"#define ANISOTROPYMAP_UV "+t.anisotropyMapUv:"",t.clearcoatMapUv?"#define CLEARCOATMAP_UV "+t.clearcoatMapUv:"",t.clearcoatNormalMapUv?"#define CLEARCOAT_NORMALMAP_UV "+t.clearcoatNormalMapUv:"",t.clearcoatRoughnessMapUv?"#define CLEARCOAT_ROUGHNESSMAP_UV "+t.clearcoatRoughnessMapUv:"",t.iridescenceMapUv?"#define IRIDESCENCEMAP_UV "+t.iridescenceMapUv:"",t.iridescenceThicknessMapUv?"#define IRIDESCENCE_THICKNESSMAP_UV "+t.iridescenceThicknessMapUv:"",t.sheenColorMapUv?"#define SHEEN_COLORMAP_UV "+t.sheenColorMapUv:"",t.sheenRoughnessMapUv?"#define SHEEN_ROUGHNESSMAP_UV "+t.sheenRoughnessMapUv:"",t.specularMapUv?"#define SPECULARMAP_UV "+t.specularMapUv:"",t.specularColorMapUv?"#define SPECULAR_COLORMAP_UV "+t.specularColorMapUv:"",t.specularIntensityMapUv?"#define SPECULAR_INTENSITYMAP_UV "+t.specularIntensityMapUv:"",t.transmissionMapUv?"#define TRANSMISSIONMAP_UV "+t.transmissionMapUv:"",t.thicknessMapUv?"#define THICKNESSMAP_UV "+t.thicknessMapUv:"",t.vertexTangents&&t.flatShading===!1?"#define USE_TANGENT":"",t.vertexColors?"#define USE_COLOR":"",t.vertexAlphas?"#define USE_COLOR_ALPHA":"",t.vertexUv1s?"#define USE_UV1":"",t.vertexUv2s?"#define USE_UV2":"",t.vertexUv3s?"#define USE_UV3":"",t.pointsUvs?"#define USE_POINTS_UV":"",t.flatShading?"#define FLAT_SHADED":"",t.skinning?"#define USE_SKINNING":"",t.morphTargets?"#define USE_MORPHTARGETS":"",t.morphNormals&&t.flatShading===!1?"#define USE_MORPHNORMALS":"",t.morphColors?"#define USE_MORPHCOLORS":"",t.morphTargetsCount>0?"#define MORPHTARGETS_TEXTURE_STRIDE "+t.morphTextureStride:"",t.morphTargetsCount>0?"#define MORPHTARGETS_COUNT "+t.morphTargetsCount:"",t.doubleSided?"#define DOUBLE_SIDED":"",t.flipSided?"#define FLIP_SIDED":"",t.shadowMapEnabled?"#define USE_SHADOWMAP":"",t.shadowMapEnabled?"#define "+l:"",t.sizeAttenuation?"#define USE_SIZEATTENUATION":"",t.numLightProbes>0?"#define USE_LIGHT_PROBES":"",t.logarithmicDepthBuffer?"#define USE_LOGARITHMIC_DEPTH_BUFFER":"",t.reversedDepthBuffer?"#define USE_REVERSED_DEPTH_BUFFER":"","uniform mat4 modelMatrix;","uniform mat4 modelViewMatrix;","uniform mat4 projectionMatrix;","uniform mat4 viewMatrix;","uniform mat3 normalMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;","#ifdef USE_INSTANCING","	attribute mat4 instanceMatrix;","#endif","#ifdef USE_INSTANCING_COLOR","	attribute vec3 instanceColor;","#endif","#ifdef USE_INSTANCING_MORPH","	uniform sampler2D morphTexture;","#endif","attribute vec3 position;","attribute vec3 normal;","attribute vec2 uv;","#ifdef USE_UV1","	attribute vec2 uv1;","#endif","#ifdef USE_UV2","	attribute vec2 uv2;","#endif","#ifdef USE_UV3","	attribute vec2 uv3;","#endif","#ifdef USE_TANGENT","	attribute vec4 tangent;","#endif","#if defined( USE_COLOR_ALPHA )","	attribute vec4 color;","#elif defined( USE_COLOR )","	attribute vec3 color;","#endif","#ifdef USE_SKINNING","	attribute vec4 skinIndex;","	attribute vec4 skinWeight;","#endif",`
`].filter(Us).join(`
`),h=[Lu(t),"#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,g,t.useFog&&t.fog?"#define USE_FOG":"",t.useFog&&t.fogExp2?"#define FOG_EXP2":"",t.alphaToCoverage?"#define ALPHA_TO_COVERAGE":"",t.map?"#define USE_MAP":"",t.matcap?"#define USE_MATCAP":"",t.envMap?"#define USE_ENVMAP":"",t.envMap?"#define "+c:"",t.envMap?"#define "+u:"",t.envMap?"#define "+f:"",p?"#define CUBEUV_TEXEL_WIDTH "+p.texelWidth:"",p?"#define CUBEUV_TEXEL_HEIGHT "+p.texelHeight:"",p?"#define CUBEUV_MAX_MIP "+p.maxMip+".0":"",t.lightMap?"#define USE_LIGHTMAP":"",t.aoMap?"#define USE_AOMAP":"",t.bumpMap?"#define USE_BUMPMAP":"",t.normalMap?"#define USE_NORMALMAP":"",t.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",t.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",t.emissiveMap?"#define USE_EMISSIVEMAP":"",t.anisotropy?"#define USE_ANISOTROPY":"",t.anisotropyMap?"#define USE_ANISOTROPYMAP":"",t.clearcoat?"#define USE_CLEARCOAT":"",t.clearcoatMap?"#define USE_CLEARCOATMAP":"",t.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",t.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",t.dispersion?"#define USE_DISPERSION":"",t.iridescence?"#define USE_IRIDESCENCE":"",t.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",t.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",t.specularMap?"#define USE_SPECULARMAP":"",t.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",t.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",t.roughnessMap?"#define USE_ROUGHNESSMAP":"",t.metalnessMap?"#define USE_METALNESSMAP":"",t.alphaMap?"#define USE_ALPHAMAP":"",t.alphaTest?"#define USE_ALPHATEST":"",t.alphaHash?"#define USE_ALPHAHASH":"",t.sheen?"#define USE_SHEEN":"",t.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",t.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",t.transmission?"#define USE_TRANSMISSION":"",t.transmissionMap?"#define USE_TRANSMISSIONMAP":"",t.thicknessMap?"#define USE_THICKNESSMAP":"",t.vertexTangents&&t.flatShading===!1?"#define USE_TANGENT":"",t.vertexColors||t.instancingColor||t.batchingColor?"#define USE_COLOR":"",t.vertexAlphas?"#define USE_COLOR_ALPHA":"",t.vertexUv1s?"#define USE_UV1":"",t.vertexUv2s?"#define USE_UV2":"",t.vertexUv3s?"#define USE_UV3":"",t.pointsUvs?"#define USE_POINTS_UV":"",t.gradientMap?"#define USE_GRADIENTMAP":"",t.flatShading?"#define FLAT_SHADED":"",t.doubleSided?"#define DOUBLE_SIDED":"",t.flipSided?"#define FLIP_SIDED":"",t.shadowMapEnabled?"#define USE_SHADOWMAP":"",t.shadowMapEnabled?"#define "+l:"",t.premultipliedAlpha?"#define PREMULTIPLIED_ALPHA":"",t.numLightProbes>0?"#define USE_LIGHT_PROBES":"",t.decodeVideoTexture?"#define DECODE_VIDEO_TEXTURE":"",t.decodeVideoTextureEmissive?"#define DECODE_VIDEO_TEXTURE_EMISSIVE":"",t.logarithmicDepthBuffer?"#define USE_LOGARITHMIC_DEPTH_BUFFER":"",t.reversedDepthBuffer?"#define USE_REVERSED_DEPTH_BUFFER":"","uniform mat4 viewMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;",t.toneMapping!==Tn?"#define TONE_MAPPING":"",t.toneMapping!==Tn?Ve.tonemapping_pars_fragment:"",t.toneMapping!==Tn?hg("toneMapping",t.toneMapping):"",t.dithering?"#define DITHERING":"",t.opaque?"#define OPAQUE":"",Ve.colorspace_pars_fragment,ug("linearToOutputTexel",t.outputColorSpace),dg(),t.useDepthPacking?"#define DEPTH_PACKING "+t.depthPacking:"",`
`].filter(Us).join(`
`)),o=pl(o),o=Ru(o,t),o=Iu(o,t),a=pl(a),a=Ru(a,t),a=Iu(a,t),o=Pu(o),a=Pu(a),t.isRawShaderMaterial!==!0&&(S=`#version 300 es
`,d=[m,"#define attribute in","#define varying out","#define texture2D texture"].join(`
`)+`
`+d,h=["#define varying in",t.glslVersion===Qa?"":"layout(location = 0) out highp vec4 pc_fragColor;",t.glslVersion===Qa?"":"#define gl_FragColor pc_fragColor","#define gl_FragDepthEXT gl_FragDepth","#define texture2D texture","#define textureCube texture","#define texture2DProj textureProj","#define texture2DLodEXT textureLod","#define texture2DProjLodEXT textureProjLod","#define textureCubeLodEXT textureLod","#define texture2DGradEXT textureGrad","#define texture2DProjGradEXT textureProjGrad","#define textureCubeGradEXT textureGrad"].join(`
`)+`
`+h);let w=S+d+o,_=S+h+a,T=Tu(s,s.VERTEX_SHADER,w),A=Tu(s,s.FRAGMENT_SHADER,_);s.attachShader(v,T),s.attachShader(v,A),t.index0AttributeName!==void 0?s.bindAttribLocation(v,0,t.index0AttributeName):t.morphTargets===!0&&s.bindAttribLocation(v,0,"position"),s.linkProgram(v);function C(P){if(n.debug.checkShaderErrors){let O=s.getProgramInfoLog(v)||"",z=s.getShaderInfoLog(T)||"",V=s.getShaderInfoLog(A)||"",X=O.trim(),U=z.trim(),q=V.trim(),R=!0,j=!0;if(s.getProgramParameter(v,s.LINK_STATUS)===!1)if(R=!1,typeof n.debug.onShaderError=="function")n.debug.onShaderError(s,v,T,A);else{let re=Cu(s,T,"vertex"),ve=Cu(s,A,"fragment");console.error("THREE.WebGLProgram: Shader Error "+s.getError()+" - VALIDATE_STATUS "+s.getProgramParameter(v,s.VALIDATE_STATUS)+`

Material Name: `+P.name+`
Material Type: `+P.type+`

Program Info Log: `+X+`
`+re+`
`+ve)}else X!==""?console.warn("THREE.WebGLProgram: Program Info Log:",X):(U===""||q==="")&&(j=!1);j&&(P.diagnostics={runnable:R,programLog:X,vertexShader:{log:U,prefix:d},fragmentShader:{log:q,prefix:h}})}s.deleteShader(T),s.deleteShader(A),D=new Zi(s,v),M=mg(s,v)}let D;this.getUniforms=function(){return D===void 0&&C(this),D};let M;this.getAttributes=function(){return M===void 0&&C(this),M};let x=t.rendererExtensionParallelShaderCompile===!1;return this.isReady=function(){return x===!1&&(x=s.getProgramParameter(v,og)),x},this.destroy=function(){i.releaseStatesOfProgram(this),s.deleteProgram(v),this.program=void 0},this.type=t.shaderType,this.name=t.shaderName,this.id=ag++,this.cacheKey=e,this.usedTimes=1,this.program=v,this.vertexShader=T,this.fragmentShader=A,this}var Ag=0,ml=class{constructor(){this.shaderCache=new Map,this.materialCache=new Map}update(e){let t=e.vertexShader,i=e.fragmentShader,s=this._getShaderStage(t),r=this._getShaderStage(i),o=this._getShaderCacheForMaterial(e);return o.has(s)===!1&&(o.add(s),s.usedTimes++),o.has(r)===!1&&(o.add(r),r.usedTimes++),this}remove(e){let t=this.materialCache.get(e);for(let i of t)i.usedTimes--,i.usedTimes===0&&this.shaderCache.delete(i.code);return this.materialCache.delete(e),this}getVertexShaderID(e){return this._getShaderStage(e.vertexShader).id}getFragmentShaderID(e){return this._getShaderStage(e.fragmentShader).id}dispose(){this.shaderCache.clear(),this.materialCache.clear()}_getShaderCacheForMaterial(e){let t=this.materialCache,i=t.get(e);return i===void 0&&(i=new Set,t.set(e,i)),i}_getShaderStage(e){let t=this.shaderCache,i=t.get(e);return i===void 0&&(i=new gl(e),t.set(e,i)),i}},gl=class{constructor(e){this.id=Ag++,this.code=e,this.usedTimes=0}};function Cg(n,e,t,i,s,r,o){let a=new ps,l=new ml,c=new Set,u=[],f=s.logarithmicDepthBuffer,p=s.vertexTextures,m=s.precision,g={MeshDepthMaterial:"depth",MeshDistanceMaterial:"distanceRGBA",MeshNormalMaterial:"normal",MeshBasicMaterial:"basic",MeshLambertMaterial:"lambert",MeshPhongMaterial:"phong",MeshToonMaterial:"toon",MeshStandardMaterial:"physical",MeshPhysicalMaterial:"physical",MeshMatcapMaterial:"matcap",LineBasicMaterial:"basic",LineDashedMaterial:"dashed",PointsMaterial:"points",ShadowMaterial:"shadow",SpriteMaterial:"sprite"};function v(M){return c.add(M),M===0?"uv":`uv${M}`}function d(M,x,P,O,z){let V=O.fog,X=z.geometry,U=M.isMeshStandardMaterial?O.environment:null,q=(M.isMeshStandardMaterial?t:e).get(M.envMap||U),R=q&&q.mapping===Cs?q.image.height:null,j=g[M.type];M.precision!==null&&(m=s.getMaxPrecision(M.precision),m!==M.precision&&console.warn("THREE.WebGLProgram.getParameters:",M.precision,"not supported, using",m,"instead."));let re=X.morphAttributes.position||X.morphAttributes.normal||X.morphAttributes.color,ve=re!==void 0?re.length:0,Le=0;X.morphAttributes.position!==void 0&&(Le=1),X.morphAttributes.normal!==void 0&&(Le=2),X.morphAttributes.color!==void 0&&(Le=3);let Xe,Ee,ae,H;if(j){let Ze=dn[j];Xe=Ze.vertexShader,Ee=Ze.fragmentShader}else Xe=M.vertexShader,Ee=M.fragmentShader,l.update(M),ae=l.getVertexShaderID(M),H=l.getFragmentShaderID(M);let J=n.getRenderTarget(),fe=n.state.buffers.depth.getReversed(),Ce=z.isInstancedMesh===!0,be=z.isBatchedMesh===!0,Fe=!!M.map,pt=!!M.matcap,I=!!q,et=!!M.aoMap,ce=!!M.lightMap,_e=!!M.bumpMap,ue=!!M.normalMap,qe=!!M.displacementMap,ge=!!M.emissiveMap,Oe=!!M.metalnessMap,it=!!M.roughnessMap,tt=M.anisotropy>0,E=M.clearcoat>0,y=M.dispersion>0,B=M.iridescence>0,Z=M.sheen>0,ee=M.transmission>0,Y=tt&&!!M.anisotropyMap,Re=E&&!!M.clearcoatMap,oe=E&&!!M.clearcoatNormalMap,we=E&&!!M.clearcoatRoughnessMap,Te=B&&!!M.iridescenceMap,ie=B&&!!M.iridescenceThicknessMap,me=Z&&!!M.sheenColorMap,Ne=Z&&!!M.sheenRoughnessMap,Ae=!!M.specularMap,de=!!M.specularColorMap,ze=!!M.specularIntensityMap,L=ee&&!!M.transmissionMap,se=ee&&!!M.thicknessMap,le=!!M.gradientMap,xe=!!M.alphaMap,te=M.alphaTest>0,$=!!M.alphaHash,Me=!!M.extensions,Be=Tn;M.toneMapped&&(J===null||J.isXRRenderTarget===!0)&&(Be=n.toneMapping);let nt={shaderID:j,shaderType:M.type,shaderName:M.name,vertexShader:Xe,fragmentShader:Ee,defines:M.defines,customVertexShaderID:ae,customFragmentShaderID:H,isRawShaderMaterial:M.isRawShaderMaterial===!0,glslVersion:M.glslVersion,precision:m,batching:be,batchingColor:be&&z._colorsTexture!==null,instancing:Ce,instancingColor:Ce&&z.instanceColor!==null,instancingMorph:Ce&&z.morphTexture!==null,supportsVertexTextures:p,outputColorSpace:J===null?n.outputColorSpace:J.isXRRenderTarget===!0?J.texture.colorSpace:oi,alphaToCoverage:!!M.alphaToCoverage,map:Fe,matcap:pt,envMap:I,envMapMode:I&&q.mapping,envMapCubeUVHeight:R,aoMap:et,lightMap:ce,bumpMap:_e,normalMap:ue,displacementMap:p&&qe,emissiveMap:ge,normalMapObjectSpace:ue&&M.normalMapType===eu,normalMapTangentSpace:ue&&M.normalMapType===Qc,metalnessMap:Oe,roughnessMap:it,anisotropy:tt,anisotropyMap:Y,clearcoat:E,clearcoatMap:Re,clearcoatNormalMap:oe,clearcoatRoughnessMap:we,dispersion:y,iridescence:B,iridescenceMap:Te,iridescenceThicknessMap:ie,sheen:Z,sheenColorMap:me,sheenRoughnessMap:Ne,specularMap:Ae,specularColorMap:de,specularIntensityMap:ze,transmission:ee,transmissionMap:L,thicknessMap:se,gradientMap:le,opaque:M.transparent===!1&&M.blending===si&&M.alphaToCoverage===!1,alphaMap:xe,alphaTest:te,alphaHash:$,combine:M.combine,mapUv:Fe&&v(M.map.channel),aoMapUv:et&&v(M.aoMap.channel),lightMapUv:ce&&v(M.lightMap.channel),bumpMapUv:_e&&v(M.bumpMap.channel),normalMapUv:ue&&v(M.normalMap.channel),displacementMapUv:qe&&v(M.displacementMap.channel),emissiveMapUv:ge&&v(M.emissiveMap.channel),metalnessMapUv:Oe&&v(M.metalnessMap.channel),roughnessMapUv:it&&v(M.roughnessMap.channel),anisotropyMapUv:Y&&v(M.anisotropyMap.channel),clearcoatMapUv:Re&&v(M.clearcoatMap.channel),clearcoatNormalMapUv:oe&&v(M.clearcoatNormalMap.channel),clearcoatRoughnessMapUv:we&&v(M.clearcoatRoughnessMap.channel),iridescenceMapUv:Te&&v(M.iridescenceMap.channel),iridescenceThicknessMapUv:ie&&v(M.iridescenceThicknessMap.channel),sheenColorMapUv:me&&v(M.sheenColorMap.channel),sheenRoughnessMapUv:Ne&&v(M.sheenRoughnessMap.channel),specularMapUv:Ae&&v(M.specularMap.channel),specularColorMapUv:de&&v(M.specularColorMap.channel),specularIntensityMapUv:ze&&v(M.specularIntensityMap.channel),transmissionMapUv:L&&v(M.transmissionMap.channel),thicknessMapUv:se&&v(M.thicknessMap.channel),alphaMapUv:xe&&v(M.alphaMap.channel),vertexTangents:!!X.attributes.tangent&&(ue||tt),vertexColors:M.vertexColors,vertexAlphas:M.vertexColors===!0&&!!X.attributes.color&&X.attributes.color.itemSize===4,pointsUvs:z.isPoints===!0&&!!X.attributes.uv&&(Fe||xe),fog:!!V,useFog:M.fog===!0,fogExp2:!!V&&V.isFogExp2,flatShading:M.flatShading===!0&&M.wireframe===!1,sizeAttenuation:M.sizeAttenuation===!0,logarithmicDepthBuffer:f,reversedDepthBuffer:fe,skinning:z.isSkinnedMesh===!0,morphTargets:X.morphAttributes.position!==void 0,morphNormals:X.morphAttributes.normal!==void 0,morphColors:X.morphAttributes.color!==void 0,morphTargetsCount:ve,morphTextureStride:Le,numDirLights:x.directional.length,numPointLights:x.point.length,numSpotLights:x.spot.length,numSpotLightMaps:x.spotLightMap.length,numRectAreaLights:x.rectArea.length,numHemiLights:x.hemi.length,numDirLightShadows:x.directionalShadowMap.length,numPointLightShadows:x.pointShadowMap.length,numSpotLightShadows:x.spotShadowMap.length,numSpotLightShadowsWithMaps:x.numSpotLightShadowsWithMaps,numLightProbes:x.numLightProbes,numClippingPlanes:o.numPlanes,numClipIntersection:o.numIntersection,dithering:M.dithering,shadowMapEnabled:n.shadowMap.enabled&&P.length>0,shadowMapType:n.shadowMap.type,toneMapping:Be,decodeVideoTexture:Fe&&M.map.isVideoTexture===!0&&je.getTransfer(M.map.colorSpace)===Je,decodeVideoTextureEmissive:ge&&M.emissiveMap.isVideoTexture===!0&&je.getTransfer(M.emissiveMap.colorSpace)===Je,premultipliedAlpha:M.premultipliedAlpha,doubleSided:M.side===cn,flipSided:M.side===At,useDepthPacking:M.depthPacking>=0,depthPacking:M.depthPacking||0,index0AttributeName:M.index0AttributeName,extensionClipCullDistance:Me&&M.extensions.clipCullDistance===!0&&i.has("WEBGL_clip_cull_distance"),extensionMultiDraw:(Me&&M.extensions.multiDraw===!0||be)&&i.has("WEBGL_multi_draw"),rendererExtensionParallelShaderCompile:i.has("KHR_parallel_shader_compile"),customProgramCacheKey:M.customProgramCacheKey()};return nt.vertexUv1s=c.has(1),nt.vertexUv2s=c.has(2),nt.vertexUv3s=c.has(3),c.clear(),nt}function h(M){let x=[];if(M.shaderID?x.push(M.shaderID):(x.push(M.customVertexShaderID),x.push(M.customFragmentShaderID)),M.defines!==void 0)for(let P in M.defines)x.push(P),x.push(M.defines[P]);return M.isRawShaderMaterial===!1&&(S(x,M),w(x,M),x.push(n.outputColorSpace)),x.push(M.customProgramCacheKey),x.join()}function S(M,x){M.push(x.precision),M.push(x.outputColorSpace),M.push(x.envMapMode),M.push(x.envMapCubeUVHeight),M.push(x.mapUv),M.push(x.alphaMapUv),M.push(x.lightMapUv),M.push(x.aoMapUv),M.push(x.bumpMapUv),M.push(x.normalMapUv),M.push(x.displacementMapUv),M.push(x.emissiveMapUv),M.push(x.metalnessMapUv),M.push(x.roughnessMapUv),M.push(x.anisotropyMapUv),M.push(x.clearcoatMapUv),M.push(x.clearcoatNormalMapUv),M.push(x.clearcoatRoughnessMapUv),M.push(x.iridescenceMapUv),M.push(x.iridescenceThicknessMapUv),M.push(x.sheenColorMapUv),M.push(x.sheenRoughnessMapUv),M.push(x.specularMapUv),M.push(x.specularColorMapUv),M.push(x.specularIntensityMapUv),M.push(x.transmissionMapUv),M.push(x.thicknessMapUv),M.push(x.combine),M.push(x.fogExp2),M.push(x.sizeAttenuation),M.push(x.morphTargetsCount),M.push(x.morphAttributeCount),M.push(x.numDirLights),M.push(x.numPointLights),M.push(x.numSpotLights),M.push(x.numSpotLightMaps),M.push(x.numHemiLights),M.push(x.numRectAreaLights),M.push(x.numDirLightShadows),M.push(x.numPointLightShadows),M.push(x.numSpotLightShadows),M.push(x.numSpotLightShadowsWithMaps),M.push(x.numLightProbes),M.push(x.shadowMapType),M.push(x.toneMapping),M.push(x.numClippingPlanes),M.push(x.numClipIntersection),M.push(x.depthPacking)}function w(M,x){a.disableAll(),x.supportsVertexTextures&&a.enable(0),x.instancing&&a.enable(1),x.instancingColor&&a.enable(2),x.instancingMorph&&a.enable(3),x.matcap&&a.enable(4),x.envMap&&a.enable(5),x.normalMapObjectSpace&&a.enable(6),x.normalMapTangentSpace&&a.enable(7),x.clearcoat&&a.enable(8),x.iridescence&&a.enable(9),x.alphaTest&&a.enable(10),x.vertexColors&&a.enable(11),x.vertexAlphas&&a.enable(12),x.vertexUv1s&&a.enable(13),x.vertexUv2s&&a.enable(14),x.vertexUv3s&&a.enable(15),x.vertexTangents&&a.enable(16),x.anisotropy&&a.enable(17),x.alphaHash&&a.enable(18),x.batching&&a.enable(19),x.dispersion&&a.enable(20),x.batchingColor&&a.enable(21),x.gradientMap&&a.enable(22),M.push(a.mask),a.disableAll(),x.fog&&a.enable(0),x.useFog&&a.enable(1),x.flatShading&&a.enable(2),x.logarithmicDepthBuffer&&a.enable(3),x.reversedDepthBuffer&&a.enable(4),x.skinning&&a.enable(5),x.morphTargets&&a.enable(6),x.morphNormals&&a.enable(7),x.morphColors&&a.enable(8),x.premultipliedAlpha&&a.enable(9),x.shadowMapEnabled&&a.enable(10),x.doubleSided&&a.enable(11),x.flipSided&&a.enable(12),x.useDepthPacking&&a.enable(13),x.dithering&&a.enable(14),x.transmission&&a.enable(15),x.sheen&&a.enable(16),x.opaque&&a.enable(17),x.pointsUvs&&a.enable(18),x.decodeVideoTexture&&a.enable(19),x.decodeVideoTextureEmissive&&a.enable(20),x.alphaToCoverage&&a.enable(21),M.push(a.mask)}function _(M){let x=g[M.type],P;if(x){let O=dn[x];P=hu.clone(O.uniforms)}else P=M.uniforms;return P}function T(M,x){let P;for(let O=0,z=u.length;O<z;O++){let V=u[O];if(V.cacheKey===x){P=V,++P.usedTimes;break}}return P===void 0&&(P=new Tg(n,x,M,r),u.push(P)),P}function A(M){if(--M.usedTimes===0){let x=u.indexOf(M);u[x]=u[u.length-1],u.pop(),M.destroy()}}function C(M){l.remove(M)}function D(){l.dispose()}return{getParameters:d,getProgramCacheKey:h,getUniforms:_,acquireProgram:T,releaseProgram:A,releaseShaderCache:C,programs:u,dispose:D}}function Rg(){let n=new WeakMap;function e(o){return n.has(o)}function t(o){let a=n.get(o);return a===void 0&&(a={},n.set(o,a)),a}function i(o){n.delete(o)}function s(o,a,l){n.get(o)[a]=l}function r(){n=new WeakMap}return{has:e,get:t,remove:i,update:s,dispose:r}}function Ig(n,e){return n.groupOrder!==e.groupOrder?n.groupOrder-e.groupOrder:n.renderOrder!==e.renderOrder?n.renderOrder-e.renderOrder:n.material.id!==e.material.id?n.material.id-e.material.id:n.z!==e.z?n.z-e.z:n.id-e.id}function Du(n,e){return n.groupOrder!==e.groupOrder?n.groupOrder-e.groupOrder:n.renderOrder!==e.renderOrder?n.renderOrder-e.renderOrder:n.z!==e.z?e.z-n.z:n.id-e.id}function Nu(){let n=[],e=0,t=[],i=[],s=[];function r(){e=0,t.length=0,i.length=0,s.length=0}function o(f,p,m,g,v,d){let h=n[e];return h===void 0?(h={id:f.id,object:f,geometry:p,material:m,groupOrder:g,renderOrder:f.renderOrder,z:v,group:d},n[e]=h):(h.id=f.id,h.object=f,h.geometry=p,h.material=m,h.groupOrder=g,h.renderOrder=f.renderOrder,h.z=v,h.group=d),e++,h}function a(f,p,m,g,v,d){let h=o(f,p,m,g,v,d);m.transmission>0?i.push(h):m.transparent===!0?s.push(h):t.push(h)}function l(f,p,m,g,v,d){let h=o(f,p,m,g,v,d);m.transmission>0?i.unshift(h):m.transparent===!0?s.unshift(h):t.unshift(h)}function c(f,p){t.length>1&&t.sort(f||Ig),i.length>1&&i.sort(p||Du),s.length>1&&s.sort(p||Du)}function u(){for(let f=e,p=n.length;f<p;f++){let m=n[f];if(m.id===null)break;m.id=null,m.object=null,m.geometry=null,m.material=null,m.group=null}}return{opaque:t,transmissive:i,transparent:s,init:r,push:a,unshift:l,finish:u,sort:c}}function Pg(){let n=new WeakMap;function e(i,s){let r=n.get(i),o;return r===void 0?(o=new Nu,n.set(i,[o])):s>=r.length?(o=new Nu,r.push(o)):o=r[s],o}function t(){n=new WeakMap}return{get:e,dispose:t}}function Lg(){let n={};return{get:function(e){if(n[e.id]!==void 0)return n[e.id];let t;switch(e.type){case"DirectionalLight":t={direction:new k,color:new He};break;case"SpotLight":t={position:new k,direction:new k,color:new He,distance:0,coneCos:0,penumbraCos:0,decay:0};break;case"PointLight":t={position:new k,color:new He,distance:0,decay:0};break;case"HemisphereLight":t={direction:new k,skyColor:new He,groundColor:new He};break;case"RectAreaLight":t={color:new He,position:new k,halfWidth:new k,halfHeight:new k};break}return n[e.id]=t,t}}}function Dg(){let n={};return{get:function(e){if(n[e.id]!==void 0)return n[e.id];let t;switch(e.type){case"DirectionalLight":t={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new $e};break;case"SpotLight":t={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new $e};break;case"PointLight":t={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new $e,shadowCameraNear:1,shadowCameraFar:1e3};break}return n[e.id]=t,t}}}var Ng=0;function Ug(n,e){return(e.castShadow?2:0)-(n.castShadow?2:0)+(e.map?1:0)-(n.map?1:0)}function Fg(n){let e=new Lg,t=Dg(),i={version:0,hash:{directionalLength:-1,pointLength:-1,spotLength:-1,rectAreaLength:-1,hemiLength:-1,numDirectionalShadows:-1,numPointShadows:-1,numSpotShadows:-1,numSpotMaps:-1,numLightProbes:-1},ambient:[0,0,0],probe:[],directional:[],directionalShadow:[],directionalShadowMap:[],directionalShadowMatrix:[],spot:[],spotLightMap:[],spotShadow:[],spotShadowMap:[],spotLightMatrix:[],rectArea:[],rectAreaLTC1:null,rectAreaLTC2:null,point:[],pointShadow:[],pointShadowMap:[],pointShadowMatrix:[],hemi:[],numSpotLightShadowsWithMaps:0,numLightProbes:0};for(let c=0;c<9;c++)i.probe.push(new k);let s=new k,r=new ft,o=new ft;function a(c){let u=0,f=0,p=0;for(let M=0;M<9;M++)i.probe[M].set(0,0,0);let m=0,g=0,v=0,d=0,h=0,S=0,w=0,_=0,T=0,A=0,C=0;c.sort(Ug);for(let M=0,x=c.length;M<x;M++){let P=c[M],O=P.color,z=P.intensity,V=P.distance,X=P.shadow&&P.shadow.map?P.shadow.map.texture:null;if(P.isAmbientLight)u+=O.r*z,f+=O.g*z,p+=O.b*z;else if(P.isLightProbe){for(let U=0;U<9;U++)i.probe[U].addScaledVector(P.sh.coefficients[U],z);C++}else if(P.isDirectionalLight){let U=e.get(P);if(U.color.copy(P.color).multiplyScalar(P.intensity),P.castShadow){let q=P.shadow,R=t.get(P);R.shadowIntensity=q.intensity,R.shadowBias=q.bias,R.shadowNormalBias=q.normalBias,R.shadowRadius=q.radius,R.shadowMapSize=q.mapSize,i.directionalShadow[m]=R,i.directionalShadowMap[m]=X,i.directionalShadowMatrix[m]=P.shadow.matrix,S++}i.directional[m]=U,m++}else if(P.isSpotLight){let U=e.get(P);U.position.setFromMatrixPosition(P.matrixWorld),U.color.copy(O).multiplyScalar(z),U.distance=V,U.coneCos=Math.cos(P.angle),U.penumbraCos=Math.cos(P.angle*(1-P.penumbra)),U.decay=P.decay,i.spot[v]=U;let q=P.shadow;if(P.map&&(i.spotLightMap[T]=P.map,T++,q.updateMatrices(P),P.castShadow&&A++),i.spotLightMatrix[v]=q.matrix,P.castShadow){let R=t.get(P);R.shadowIntensity=q.intensity,R.shadowBias=q.bias,R.shadowNormalBias=q.normalBias,R.shadowRadius=q.radius,R.shadowMapSize=q.mapSize,i.spotShadow[v]=R,i.spotShadowMap[v]=X,_++}v++}else if(P.isRectAreaLight){let U=e.get(P);U.color.copy(O).multiplyScalar(z),U.halfWidth.set(P.width*.5,0,0),U.halfHeight.set(0,P.height*.5,0),i.rectArea[d]=U,d++}else if(P.isPointLight){let U=e.get(P);if(U.color.copy(P.color).multiplyScalar(P.intensity),U.distance=P.distance,U.decay=P.decay,P.castShadow){let q=P.shadow,R=t.get(P);R.shadowIntensity=q.intensity,R.shadowBias=q.bias,R.shadowNormalBias=q.normalBias,R.shadowRadius=q.radius,R.shadowMapSize=q.mapSize,R.shadowCameraNear=q.camera.near,R.shadowCameraFar=q.camera.far,i.pointShadow[g]=R,i.pointShadowMap[g]=X,i.pointShadowMatrix[g]=P.shadow.matrix,w++}i.point[g]=U,g++}else if(P.isHemisphereLight){let U=e.get(P);U.skyColor.copy(P.color).multiplyScalar(z),U.groundColor.copy(P.groundColor).multiplyScalar(z),i.hemi[h]=U,h++}}d>0&&(n.has("OES_texture_float_linear")===!0?(i.rectAreaLTC1=he.LTC_FLOAT_1,i.rectAreaLTC2=he.LTC_FLOAT_2):(i.rectAreaLTC1=he.LTC_HALF_1,i.rectAreaLTC2=he.LTC_HALF_2)),i.ambient[0]=u,i.ambient[1]=f,i.ambient[2]=p;let D=i.hash;(D.directionalLength!==m||D.pointLength!==g||D.spotLength!==v||D.rectAreaLength!==d||D.hemiLength!==h||D.numDirectionalShadows!==S||D.numPointShadows!==w||D.numSpotShadows!==_||D.numSpotMaps!==T||D.numLightProbes!==C)&&(i.directional.length=m,i.spot.length=v,i.rectArea.length=d,i.point.length=g,i.hemi.length=h,i.directionalShadow.length=S,i.directionalShadowMap.length=S,i.pointShadow.length=w,i.pointShadowMap.length=w,i.spotShadow.length=_,i.spotShadowMap.length=_,i.directionalShadowMatrix.length=S,i.pointShadowMatrix.length=w,i.spotLightMatrix.length=_+T-A,i.spotLightMap.length=T,i.numSpotLightShadowsWithMaps=A,i.numLightProbes=C,D.directionalLength=m,D.pointLength=g,D.spotLength=v,D.rectAreaLength=d,D.hemiLength=h,D.numDirectionalShadows=S,D.numPointShadows=w,D.numSpotShadows=_,D.numSpotMaps=T,D.numLightProbes=C,i.version=Ng++)}function l(c,u){let f=0,p=0,m=0,g=0,v=0,d=u.matrixWorldInverse;for(let h=0,S=c.length;h<S;h++){let w=c[h];if(w.isDirectionalLight){let _=i.directional[f];_.direction.setFromMatrixPosition(w.matrixWorld),s.setFromMatrixPosition(w.target.matrixWorld),_.direction.sub(s),_.direction.transformDirection(d),f++}else if(w.isSpotLight){let _=i.spot[m];_.position.setFromMatrixPosition(w.matrixWorld),_.position.applyMatrix4(d),_.direction.setFromMatrixPosition(w.matrixWorld),s.setFromMatrixPosition(w.target.matrixWorld),_.direction.sub(s),_.direction.transformDirection(d),m++}else if(w.isRectAreaLight){let _=i.rectArea[g];_.position.setFromMatrixPosition(w.matrixWorld),_.position.applyMatrix4(d),o.identity(),r.copy(w.matrixWorld),r.premultiply(d),o.extractRotation(r),_.halfWidth.set(w.width*.5,0,0),_.halfHeight.set(0,w.height*.5,0),_.halfWidth.applyMatrix4(o),_.halfHeight.applyMatrix4(o),g++}else if(w.isPointLight){let _=i.point[p];_.position.setFromMatrixPosition(w.matrixWorld),_.position.applyMatrix4(d),p++}else if(w.isHemisphereLight){let _=i.hemi[v];_.direction.setFromMatrixPosition(w.matrixWorld),_.direction.transformDirection(d),v++}}}return{setup:a,setupView:l,state:i}}function Uu(n){let e=new Fg(n),t=[],i=[];function s(u){c.camera=u,t.length=0,i.length=0}function r(u){t.push(u)}function o(u){i.push(u)}function a(){e.setup(t)}function l(u){e.setupView(t,u)}let c={lightsArray:t,shadowsArray:i,camera:null,lights:e,transmissionRenderTarget:{}};return{init:s,state:c,setupLights:a,setupLightsView:l,pushLight:r,pushShadow:o}}function Og(n){let e=new WeakMap;function t(s,r=0){let o=e.get(s),a;return o===void 0?(a=new Uu(n),e.set(s,[a])):r>=o.length?(a=new Uu(n),o.push(a)):a=o[r],a}function i(){e=new WeakMap}return{get:t,dispose:i}}var Bg=`void main() {
	gl_Position = vec4( position, 1.0 );
}`,kg=`uniform sampler2D shadow_pass;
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
}`;function zg(n,e,t){let i=new bs,s=new $e,r=new $e,o=new ht,a=new Cr({depthPacking:Kc}),l=new Rr,c={},u=t.maxTextureSize,f={[Sn]:At,[At]:Sn,[cn]:cn},p=new nn({defines:{VSM_SAMPLES:8},uniforms:{shadow_pass:{value:null},resolution:{value:new $e},radius:{value:4}},vertexShader:Bg,fragmentShader:kg}),m=p.clone();m.defines.HORIZONTAL_PASS=1;let g=new tn;g.setAttribute("position",new Ot(new Float32Array([-1,-1,.5,3,-1,.5,-1,3,.5]),3));let v=new qt(g,p),d=this;this.enabled=!1,this.autoUpdate=!0,this.needsUpdate=!1,this.type=ka;let h=this.type;this.render=function(A,C,D){if(d.enabled===!1||d.autoUpdate===!1&&d.needsUpdate===!1||A.length===0)return;let M=n.getRenderTarget(),x=n.getActiveCubeFace(),P=n.getActiveMipmapLevel(),O=n.state;O.setBlending(En),O.buffers.depth.getReversed()===!0?O.buffers.color.setClear(0,0,0,0):O.buffers.color.setClear(1,1,1,1),O.buffers.depth.setTest(!0),O.setScissorTest(!1);let z=h!==ln&&this.type===ln,V=h===ln&&this.type!==ln;for(let X=0,U=A.length;X<U;X++){let q=A[X],R=q.shadow;if(R===void 0){console.warn("THREE.WebGLShadowMap:",q,"has no shadow.");continue}if(R.autoUpdate===!1&&R.needsUpdate===!1)continue;s.copy(R.mapSize);let j=R.getFrameExtents();if(s.multiply(j),r.copy(R.mapSize),(s.x>u||s.y>u)&&(s.x>u&&(r.x=Math.floor(u/j.x),s.x=r.x*j.x,R.mapSize.x=r.x),s.y>u&&(r.y=Math.floor(u/j.y),s.y=r.y*j.y,R.mapSize.y=r.y)),R.map===null||z===!0||V===!0){let ve=this.type!==ln?{minFilter:Xt,magFilter:Xt}:{};R.map!==null&&R.map.dispose(),R.map=new on(s.x,s.y,ve),R.map.texture.name=q.name+".shadowMap",R.camera.updateProjectionMatrix()}n.setRenderTarget(R.map),n.clear();let re=R.getViewportCount();for(let ve=0;ve<re;ve++){let Le=R.getViewport(ve);o.set(r.x*Le.x,r.y*Le.y,r.x*Le.z,r.y*Le.w),O.viewport(o),R.updateMatrices(q,ve),i=R.getFrustum(),_(C,D,R.camera,q,this.type)}R.isPointLightShadow!==!0&&this.type===ln&&S(R,D),R.needsUpdate=!1}h=this.type,d.needsUpdate=!1,n.setRenderTarget(M,x,P)};function S(A,C){let D=e.update(v);p.defines.VSM_SAMPLES!==A.blurSamples&&(p.defines.VSM_SAMPLES=A.blurSamples,m.defines.VSM_SAMPLES=A.blurSamples,p.needsUpdate=!0,m.needsUpdate=!0),A.mapPass===null&&(A.mapPass=new on(s.x,s.y)),p.uniforms.shadow_pass.value=A.map.texture,p.uniforms.resolution.value=A.mapSize,p.uniforms.radius.value=A.radius,n.setRenderTarget(A.mapPass),n.clear(),n.renderBufferDirect(C,null,D,p,v,null),m.uniforms.shadow_pass.value=A.mapPass.texture,m.uniforms.resolution.value=A.mapSize,m.uniforms.radius.value=A.radius,n.setRenderTarget(A.map),n.clear(),n.renderBufferDirect(C,null,D,m,v,null)}function w(A,C,D,M){let x=null,P=D.isPointLight===!0?A.customDistanceMaterial:A.customDepthMaterial;if(P!==void 0)x=P;else if(x=D.isPointLight===!0?l:a,n.localClippingEnabled&&C.clipShadows===!0&&Array.isArray(C.clippingPlanes)&&C.clippingPlanes.length!==0||C.displacementMap&&C.displacementScale!==0||C.alphaMap&&C.alphaTest>0||C.map&&C.alphaTest>0||C.alphaToCoverage===!0){let O=x.uuid,z=C.uuid,V=c[O];V===void 0&&(V={},c[O]=V);let X=V[z];X===void 0&&(X=x.clone(),V[z]=X,C.addEventListener("dispose",T)),x=X}if(x.visible=C.visible,x.wireframe=C.wireframe,M===ln?x.side=C.shadowSide!==null?C.shadowSide:C.side:x.side=C.shadowSide!==null?C.shadowSide:f[C.side],x.alphaMap=C.alphaMap,x.alphaTest=C.alphaToCoverage===!0?.5:C.alphaTest,x.map=C.map,x.clipShadows=C.clipShadows,x.clippingPlanes=C.clippingPlanes,x.clipIntersection=C.clipIntersection,x.displacementMap=C.displacementMap,x.displacementScale=C.displacementScale,x.displacementBias=C.displacementBias,x.wireframeLinewidth=C.wireframeLinewidth,x.linewidth=C.linewidth,D.isPointLight===!0&&x.isMeshDistanceMaterial===!0){let O=n.properties.get(x);O.light=D}return x}function _(A,C,D,M,x){if(A.visible===!1)return;if(A.layers.test(C.layers)&&(A.isMesh||A.isLine||A.isPoints)&&(A.castShadow||A.receiveShadow&&x===ln)&&(!A.frustumCulled||i.intersectsObject(A))){A.modelViewMatrix.multiplyMatrices(D.matrixWorldInverse,A.matrixWorld);let z=e.update(A),V=A.material;if(Array.isArray(V)){let X=z.groups;for(let U=0,q=X.length;U<q;U++){let R=X[U],j=V[R.materialIndex];if(j&&j.visible){let re=w(A,j,M,x);A.onBeforeShadow(n,A,C,D,z,re,R),n.renderBufferDirect(D,null,z,re,A,R),A.onAfterShadow(n,A,C,D,z,re,R)}}}else if(V.visible){let X=w(A,V,M,x);A.onBeforeShadow(n,A,C,D,z,X,null),n.renderBufferDirect(D,null,z,X,A,null),A.onAfterShadow(n,A,C,D,z,X,null)}}let O=A.children;for(let z=0,V=O.length;z<V;z++)_(O[z],C,D,M,x)}function T(A){A.target.removeEventListener("dispose",T);for(let D in c){let M=c[D],x=A.target.uuid;x in M&&(M[x].dispose(),delete M[x])}}}var Vg={[Vr]:Hr,[Gr]:qr,[Wr]:jr,[ri]:Xr,[Hr]:Vr,[qr]:Gr,[jr]:Wr,[Xr]:ri};function Hg(n,e){function t(){let L=!1,se=new ht,le=null,xe=new ht(0,0,0,0);return{setMask:function(te){le!==te&&!L&&(n.colorMask(te,te,te,te),le=te)},setLocked:function(te){L=te},setClear:function(te,$,Me,Be,nt){nt===!0&&(te*=Be,$*=Be,Me*=Be),se.set(te,$,Me,Be),xe.equals(se)===!1&&(n.clearColor(te,$,Me,Be),xe.copy(se))},reset:function(){L=!1,le=null,xe.set(-1,0,0,0)}}}function i(){let L=!1,se=!1,le=null,xe=null,te=null;return{setReversed:function($){if(se!==$){let Me=e.get("EXT_clip_control");$?Me.clipControlEXT(Me.LOWER_LEFT_EXT,Me.ZERO_TO_ONE_EXT):Me.clipControlEXT(Me.LOWER_LEFT_EXT,Me.NEGATIVE_ONE_TO_ONE_EXT),se=$;let Be=te;te=null,this.setClear(Be)}},getReversed:function(){return se},setTest:function($){$?J(n.DEPTH_TEST):fe(n.DEPTH_TEST)},setMask:function($){le!==$&&!L&&(n.depthMask($),le=$)},setFunc:function($){if(se&&($=Vg[$]),xe!==$){switch($){case Vr:n.depthFunc(n.NEVER);break;case Hr:n.depthFunc(n.ALWAYS);break;case Gr:n.depthFunc(n.LESS);break;case ri:n.depthFunc(n.LEQUAL);break;case Wr:n.depthFunc(n.EQUAL);break;case Xr:n.depthFunc(n.GEQUAL);break;case qr:n.depthFunc(n.GREATER);break;case jr:n.depthFunc(n.NOTEQUAL);break;default:n.depthFunc(n.LEQUAL)}xe=$}},setLocked:function($){L=$},setClear:function($){te!==$&&(se&&($=1-$),n.clearDepth($),te=$)},reset:function(){L=!1,le=null,xe=null,te=null,se=!1}}}function s(){let L=!1,se=null,le=null,xe=null,te=null,$=null,Me=null,Be=null,nt=null;return{setTest:function(Ze){L||(Ze?J(n.STENCIL_TEST):fe(n.STENCIL_TEST))},setMask:function(Ze){se!==Ze&&!L&&(n.stencilMask(Ze),se=Ze)},setFunc:function(Ze,fn,sn){(le!==Ze||xe!==fn||te!==sn)&&(n.stencilFunc(Ze,fn,sn),le=Ze,xe=fn,te=sn)},setOp:function(Ze,fn,sn){($!==Ze||Me!==fn||Be!==sn)&&(n.stencilOp(Ze,fn,sn),$=Ze,Me=fn,Be=sn)},setLocked:function(Ze){L=Ze},setClear:function(Ze){nt!==Ze&&(n.clearStencil(Ze),nt=Ze)},reset:function(){L=!1,se=null,le=null,xe=null,te=null,$=null,Me=null,Be=null,nt=null}}}let r=new t,o=new i,a=new s,l=new WeakMap,c=new WeakMap,u={},f={},p=new WeakMap,m=[],g=null,v=!1,d=null,h=null,S=null,w=null,_=null,T=null,A=null,C=new He(0,0,0),D=0,M=!1,x=null,P=null,O=null,z=null,V=null,X=n.getParameter(n.MAX_COMBINED_TEXTURE_IMAGE_UNITS),U=!1,q=0,R=n.getParameter(n.VERSION);R.indexOf("WebGL")!==-1?(q=parseFloat(/^WebGL (\d)/.exec(R)[1]),U=q>=1):R.indexOf("OpenGL ES")!==-1&&(q=parseFloat(/^OpenGL ES (\d)/.exec(R)[1]),U=q>=2);let j=null,re={},ve=n.getParameter(n.SCISSOR_BOX),Le=n.getParameter(n.VIEWPORT),Xe=new ht().fromArray(ve),Ee=new ht().fromArray(Le);function ae(L,se,le,xe){let te=new Uint8Array(4),$=n.createTexture();n.bindTexture(L,$),n.texParameteri(L,n.TEXTURE_MIN_FILTER,n.NEAREST),n.texParameteri(L,n.TEXTURE_MAG_FILTER,n.NEAREST);for(let Me=0;Me<le;Me++)L===n.TEXTURE_3D||L===n.TEXTURE_2D_ARRAY?n.texImage3D(se,0,n.RGBA,1,1,xe,0,n.RGBA,n.UNSIGNED_BYTE,te):n.texImage2D(se+Me,0,n.RGBA,1,1,0,n.RGBA,n.UNSIGNED_BYTE,te);return $}let H={};H[n.TEXTURE_2D]=ae(n.TEXTURE_2D,n.TEXTURE_2D,1),H[n.TEXTURE_CUBE_MAP]=ae(n.TEXTURE_CUBE_MAP,n.TEXTURE_CUBE_MAP_POSITIVE_X,6),H[n.TEXTURE_2D_ARRAY]=ae(n.TEXTURE_2D_ARRAY,n.TEXTURE_2D_ARRAY,1,1),H[n.TEXTURE_3D]=ae(n.TEXTURE_3D,n.TEXTURE_3D,1,1),r.setClear(0,0,0,1),o.setClear(1),a.setClear(0),J(n.DEPTH_TEST),o.setFunc(ri),_e(!1),ue(Ba),J(n.CULL_FACE),et(En);function J(L){u[L]!==!0&&(n.enable(L),u[L]=!0)}function fe(L){u[L]!==!1&&(n.disable(L),u[L]=!1)}function Ce(L,se){return f[L]!==se?(n.bindFramebuffer(L,se),f[L]=se,L===n.DRAW_FRAMEBUFFER&&(f[n.FRAMEBUFFER]=se),L===n.FRAMEBUFFER&&(f[n.DRAW_FRAMEBUFFER]=se),!0):!1}function be(L,se){let le=m,xe=!1;if(L){le=p.get(se),le===void 0&&(le=[],p.set(se,le));let te=L.textures;if(le.length!==te.length||le[0]!==n.COLOR_ATTACHMENT0){for(let $=0,Me=te.length;$<Me;$++)le[$]=n.COLOR_ATTACHMENT0+$;le.length=te.length,xe=!0}}else le[0]!==n.BACK&&(le[0]=n.BACK,xe=!0);xe&&n.drawBuffers(le)}function Fe(L){return g!==L?(n.useProgram(L),g=L,!0):!1}let pt={[zn]:n.FUNC_ADD,[wc]:n.FUNC_SUBTRACT,[Ec]:n.FUNC_REVERSE_SUBTRACT};pt[Tc]=n.MIN,pt[Ac]=n.MAX;let I={[Cc]:n.ZERO,[Rc]:n.ONE,[Ic]:n.SRC_COLOR,[pr]:n.SRC_ALPHA,[Fc]:n.SRC_ALPHA_SATURATE,[Nc]:n.DST_COLOR,[Lc]:n.DST_ALPHA,[Pc]:n.ONE_MINUS_SRC_COLOR,[mr]:n.ONE_MINUS_SRC_ALPHA,[Uc]:n.ONE_MINUS_DST_COLOR,[Dc]:n.ONE_MINUS_DST_ALPHA,[Oc]:n.CONSTANT_COLOR,[Bc]:n.ONE_MINUS_CONSTANT_COLOR,[kc]:n.CONSTANT_ALPHA,[zc]:n.ONE_MINUS_CONSTANT_ALPHA};function et(L,se,le,xe,te,$,Me,Be,nt,Ze){if(L===En){v===!0&&(fe(n.BLEND),v=!1);return}if(v===!1&&(J(n.BLEND),v=!0),L!==Mc){if(L!==d||Ze!==M){if((h!==zn||_!==zn)&&(n.blendEquation(n.FUNC_ADD),h=zn,_=zn),Ze)switch(L){case si:n.blendFuncSeparate(n.ONE,n.ONE_MINUS_SRC_ALPHA,n.ONE,n.ONE_MINUS_SRC_ALPHA);break;case As:n.blendFunc(n.ONE,n.ONE);break;case za:n.blendFuncSeparate(n.ZERO,n.ONE_MINUS_SRC_COLOR,n.ZERO,n.ONE);break;case Va:n.blendFuncSeparate(n.DST_COLOR,n.ONE_MINUS_SRC_ALPHA,n.ZERO,n.ONE);break;default:console.error("THREE.WebGLState: Invalid blending: ",L);break}else switch(L){case si:n.blendFuncSeparate(n.SRC_ALPHA,n.ONE_MINUS_SRC_ALPHA,n.ONE,n.ONE_MINUS_SRC_ALPHA);break;case As:n.blendFuncSeparate(n.SRC_ALPHA,n.ONE,n.ONE,n.ONE);break;case za:console.error("THREE.WebGLState: SubtractiveBlending requires material.premultipliedAlpha = true");break;case Va:console.error("THREE.WebGLState: MultiplyBlending requires material.premultipliedAlpha = true");break;default:console.error("THREE.WebGLState: Invalid blending: ",L);break}S=null,w=null,T=null,A=null,C.set(0,0,0),D=0,d=L,M=Ze}return}te=te||se,$=$||le,Me=Me||xe,(se!==h||te!==_)&&(n.blendEquationSeparate(pt[se],pt[te]),h=se,_=te),(le!==S||xe!==w||$!==T||Me!==A)&&(n.blendFuncSeparate(I[le],I[xe],I[$],I[Me]),S=le,w=xe,T=$,A=Me),(Be.equals(C)===!1||nt!==D)&&(n.blendColor(Be.r,Be.g,Be.b,nt),C.copy(Be),D=nt),d=L,M=!1}function ce(L,se){L.side===cn?fe(n.CULL_FACE):J(n.CULL_FACE);let le=L.side===At;se&&(le=!le),_e(le),L.blending===si&&L.transparent===!1?et(En):et(L.blending,L.blendEquation,L.blendSrc,L.blendDst,L.blendEquationAlpha,L.blendSrcAlpha,L.blendDstAlpha,L.blendColor,L.blendAlpha,L.premultipliedAlpha),o.setFunc(L.depthFunc),o.setTest(L.depthTest),o.setMask(L.depthWrite),r.setMask(L.colorWrite);let xe=L.stencilWrite;a.setTest(xe),xe&&(a.setMask(L.stencilWriteMask),a.setFunc(L.stencilFunc,L.stencilRef,L.stencilFuncMask),a.setOp(L.stencilFail,L.stencilZFail,L.stencilZPass)),ge(L.polygonOffset,L.polygonOffsetFactor,L.polygonOffsetUnits),L.alphaToCoverage===!0?J(n.SAMPLE_ALPHA_TO_COVERAGE):fe(n.SAMPLE_ALPHA_TO_COVERAGE)}function _e(L){x!==L&&(L?n.frontFace(n.CW):n.frontFace(n.CCW),x=L)}function ue(L){L!==xc?(J(n.CULL_FACE),L!==P&&(L===Ba?n.cullFace(n.BACK):L===bc?n.cullFace(n.FRONT):n.cullFace(n.FRONT_AND_BACK))):fe(n.CULL_FACE),P=L}function qe(L){L!==O&&(U&&n.lineWidth(L),O=L)}function ge(L,se,le){L?(J(n.POLYGON_OFFSET_FILL),(z!==se||V!==le)&&(n.polygonOffset(se,le),z=se,V=le)):fe(n.POLYGON_OFFSET_FILL)}function Oe(L){L?J(n.SCISSOR_TEST):fe(n.SCISSOR_TEST)}function it(L){L===void 0&&(L=n.TEXTURE0+X-1),j!==L&&(n.activeTexture(L),j=L)}function tt(L,se,le){le===void 0&&(j===null?le=n.TEXTURE0+X-1:le=j);let xe=re[le];xe===void 0&&(xe={type:void 0,texture:void 0},re[le]=xe),(xe.type!==L||xe.texture!==se)&&(j!==le&&(n.activeTexture(le),j=le),n.bindTexture(L,se||H[L]),xe.type=L,xe.texture=se)}function E(){let L=re[j];L!==void 0&&L.type!==void 0&&(n.bindTexture(L.type,null),L.type=void 0,L.texture=void 0)}function y(){try{n.compressedTexImage2D(...arguments)}catch(L){console.error("THREE.WebGLState:",L)}}function B(){try{n.compressedTexImage3D(...arguments)}catch(L){console.error("THREE.WebGLState:",L)}}function Z(){try{n.texSubImage2D(...arguments)}catch(L){console.error("THREE.WebGLState:",L)}}function ee(){try{n.texSubImage3D(...arguments)}catch(L){console.error("THREE.WebGLState:",L)}}function Y(){try{n.compressedTexSubImage2D(...arguments)}catch(L){console.error("THREE.WebGLState:",L)}}function Re(){try{n.compressedTexSubImage3D(...arguments)}catch(L){console.error("THREE.WebGLState:",L)}}function oe(){try{n.texStorage2D(...arguments)}catch(L){console.error("THREE.WebGLState:",L)}}function we(){try{n.texStorage3D(...arguments)}catch(L){console.error("THREE.WebGLState:",L)}}function Te(){try{n.texImage2D(...arguments)}catch(L){console.error("THREE.WebGLState:",L)}}function ie(){try{n.texImage3D(...arguments)}catch(L){console.error("THREE.WebGLState:",L)}}function me(L){Xe.equals(L)===!1&&(n.scissor(L.x,L.y,L.z,L.w),Xe.copy(L))}function Ne(L){Ee.equals(L)===!1&&(n.viewport(L.x,L.y,L.z,L.w),Ee.copy(L))}function Ae(L,se){let le=c.get(se);le===void 0&&(le=new WeakMap,c.set(se,le));let xe=le.get(L);xe===void 0&&(xe=n.getUniformBlockIndex(se,L.name),le.set(L,xe))}function de(L,se){let xe=c.get(se).get(L);l.get(se)!==xe&&(n.uniformBlockBinding(se,xe,L.__bindingPointIndex),l.set(se,xe))}function ze(){n.disable(n.BLEND),n.disable(n.CULL_FACE),n.disable(n.DEPTH_TEST),n.disable(n.POLYGON_OFFSET_FILL),n.disable(n.SCISSOR_TEST),n.disable(n.STENCIL_TEST),n.disable(n.SAMPLE_ALPHA_TO_COVERAGE),n.blendEquation(n.FUNC_ADD),n.blendFunc(n.ONE,n.ZERO),n.blendFuncSeparate(n.ONE,n.ZERO,n.ONE,n.ZERO),n.blendColor(0,0,0,0),n.colorMask(!0,!0,!0,!0),n.clearColor(0,0,0,0),n.depthMask(!0),n.depthFunc(n.LESS),o.setReversed(!1),n.clearDepth(1),n.stencilMask(4294967295),n.stencilFunc(n.ALWAYS,0,4294967295),n.stencilOp(n.KEEP,n.KEEP,n.KEEP),n.clearStencil(0),n.cullFace(n.BACK),n.frontFace(n.CCW),n.polygonOffset(0,0),n.activeTexture(n.TEXTURE0),n.bindFramebuffer(n.FRAMEBUFFER,null),n.bindFramebuffer(n.DRAW_FRAMEBUFFER,null),n.bindFramebuffer(n.READ_FRAMEBUFFER,null),n.useProgram(null),n.lineWidth(1),n.scissor(0,0,n.canvas.width,n.canvas.height),n.viewport(0,0,n.canvas.width,n.canvas.height),u={},j=null,re={},f={},p=new WeakMap,m=[],g=null,v=!1,d=null,h=null,S=null,w=null,_=null,T=null,A=null,C=new He(0,0,0),D=0,M=!1,x=null,P=null,O=null,z=null,V=null,Xe.set(0,0,n.canvas.width,n.canvas.height),Ee.set(0,0,n.canvas.width,n.canvas.height),r.reset(),o.reset(),a.reset()}return{buffers:{color:r,depth:o,stencil:a},enable:J,disable:fe,bindFramebuffer:Ce,drawBuffers:be,useProgram:Fe,setBlending:et,setMaterial:ce,setFlipSided:_e,setCullFace:ue,setLineWidth:qe,setPolygonOffset:ge,setScissorTest:Oe,activeTexture:it,bindTexture:tt,unbindTexture:E,compressedTexImage2D:y,compressedTexImage3D:B,texImage2D:Te,texImage3D:ie,updateUBOMapping:Ae,uniformBlockBinding:de,texStorage2D:oe,texStorage3D:we,texSubImage2D:Z,texSubImage3D:ee,compressedTexSubImage2D:Y,compressedTexSubImage3D:Re,scissor:me,viewport:Ne,reset:ze}}function Gg(n,e,t,i,s,r,o){let a=e.has("WEBGL_multisampled_render_to_texture")?e.get("WEBGL_multisampled_render_to_texture"):null,l=typeof navigator>"u"?!1:/OculusBrowser/g.test(navigator.userAgent),c=new $e,u=new WeakMap,f,p=new WeakMap,m=!1;try{m=typeof OffscreenCanvas<"u"&&new OffscreenCanvas(1,1).getContext("2d")!==null}catch{}function g(E,y){return m?new OffscreenCanvas(E,y):hs("canvas")}function v(E,y,B){let Z=1,ee=tt(E);if((ee.width>B||ee.height>B)&&(Z=B/Math.max(ee.width,ee.height)),Z<1)if(typeof HTMLImageElement<"u"&&E instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&E instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&E instanceof ImageBitmap||typeof VideoFrame<"u"&&E instanceof VideoFrame){let Y=Math.floor(Z*ee.width),Re=Math.floor(Z*ee.height);f===void 0&&(f=g(Y,Re));let oe=y?g(Y,Re):f;return oe.width=Y,oe.height=Re,oe.getContext("2d").drawImage(E,0,0,Y,Re),console.warn("THREE.WebGLRenderer: Texture has been resized from ("+ee.width+"x"+ee.height+") to ("+Y+"x"+Re+")."),oe}else return"data"in E&&console.warn("THREE.WebGLRenderer: Image in DataTexture is too big ("+ee.width+"x"+ee.height+")."),E;return E}function d(E){return E.generateMipmaps}function h(E){n.generateMipmap(E)}function S(E){return E.isWebGLCubeRenderTarget?n.TEXTURE_CUBE_MAP:E.isWebGL3DRenderTarget?n.TEXTURE_3D:E.isWebGLArrayRenderTarget||E.isCompressedArrayTexture?n.TEXTURE_2D_ARRAY:n.TEXTURE_2D}function w(E,y,B,Z,ee=!1){if(E!==null){if(n[E]!==void 0)return n[E];console.warn("THREE.WebGLRenderer: Attempt to use non-existing WebGL internal format '"+E+"'")}let Y=y;if(y===n.RED&&(B===n.FLOAT&&(Y=n.R32F),B===n.HALF_FLOAT&&(Y=n.R16F),B===n.UNSIGNED_BYTE&&(Y=n.R8)),y===n.RED_INTEGER&&(B===n.UNSIGNED_BYTE&&(Y=n.R8UI),B===n.UNSIGNED_SHORT&&(Y=n.R16UI),B===n.UNSIGNED_INT&&(Y=n.R32UI),B===n.BYTE&&(Y=n.R8I),B===n.SHORT&&(Y=n.R16I),B===n.INT&&(Y=n.R32I)),y===n.RG&&(B===n.FLOAT&&(Y=n.RG32F),B===n.HALF_FLOAT&&(Y=n.RG16F),B===n.UNSIGNED_BYTE&&(Y=n.RG8)),y===n.RG_INTEGER&&(B===n.UNSIGNED_BYTE&&(Y=n.RG8UI),B===n.UNSIGNED_SHORT&&(Y=n.RG16UI),B===n.UNSIGNED_INT&&(Y=n.RG32UI),B===n.BYTE&&(Y=n.RG8I),B===n.SHORT&&(Y=n.RG16I),B===n.INT&&(Y=n.RG32I)),y===n.RGB_INTEGER&&(B===n.UNSIGNED_BYTE&&(Y=n.RGB8UI),B===n.UNSIGNED_SHORT&&(Y=n.RGB16UI),B===n.UNSIGNED_INT&&(Y=n.RGB32UI),B===n.BYTE&&(Y=n.RGB8I),B===n.SHORT&&(Y=n.RGB16I),B===n.INT&&(Y=n.RGB32I)),y===n.RGBA_INTEGER&&(B===n.UNSIGNED_BYTE&&(Y=n.RGBA8UI),B===n.UNSIGNED_SHORT&&(Y=n.RGBA16UI),B===n.UNSIGNED_INT&&(Y=n.RGBA32UI),B===n.BYTE&&(Y=n.RGBA8I),B===n.SHORT&&(Y=n.RGBA16I),B===n.INT&&(Y=n.RGBA32I)),y===n.RGB&&(B===n.UNSIGNED_INT_5_9_9_9_REV&&(Y=n.RGB9_E5),B===n.UNSIGNED_INT_10F_11F_11F_REV&&(Y=n.R11F_G11F_B10F)),y===n.RGBA){let Re=ee?cs:je.getTransfer(Z);B===n.FLOAT&&(Y=n.RGBA32F),B===n.HALF_FLOAT&&(Y=n.RGBA16F),B===n.UNSIGNED_BYTE&&(Y=Re===Je?n.SRGB8_ALPHA8:n.RGBA8),B===n.UNSIGNED_SHORT_4_4_4_4&&(Y=n.RGBA4),B===n.UNSIGNED_SHORT_5_5_5_1&&(Y=n.RGB5_A1)}return(Y===n.R16F||Y===n.R32F||Y===n.RG16F||Y===n.RG32F||Y===n.RGBA16F||Y===n.RGBA32F)&&e.get("EXT_color_buffer_float"),Y}function _(E,y){let B;return E?y===null||y===qn||y===Xi?B=n.DEPTH24_STENCIL8:y===hn?B=n.DEPTH32F_STENCIL8:y===Gi&&(B=n.DEPTH24_STENCIL8,console.warn("DepthTexture: 16 bit depth attachment is not supported with stencil. Using 24-bit attachment.")):y===null||y===qn||y===Xi?B=n.DEPTH_COMPONENT24:y===hn?B=n.DEPTH_COMPONENT32F:y===Gi&&(B=n.DEPTH_COMPONENT16),B}function T(E,y){return d(E)===!0||E.isFramebufferTexture&&E.minFilter!==Xt&&E.minFilter!==en?Math.log2(Math.max(y.width,y.height))+1:E.mipmaps!==void 0&&E.mipmaps.length>0?E.mipmaps.length:E.isCompressedTexture&&Array.isArray(E.image)?y.mipmaps.length:1}function A(E){let y=E.target;y.removeEventListener("dispose",A),D(y),y.isVideoTexture&&u.delete(y)}function C(E){let y=E.target;y.removeEventListener("dispose",C),x(y)}function D(E){let y=i.get(E);if(y.__webglInit===void 0)return;let B=E.source,Z=p.get(B);if(Z){let ee=Z[y.__cacheKey];ee.usedTimes--,ee.usedTimes===0&&M(E),Object.keys(Z).length===0&&p.delete(B)}i.remove(E)}function M(E){let y=i.get(E);n.deleteTexture(y.__webglTexture);let B=E.source,Z=p.get(B);delete Z[y.__cacheKey],o.memory.textures--}function x(E){let y=i.get(E);if(E.depthTexture&&(E.depthTexture.dispose(),i.remove(E.depthTexture)),E.isWebGLCubeRenderTarget)for(let Z=0;Z<6;Z++){if(Array.isArray(y.__webglFramebuffer[Z]))for(let ee=0;ee<y.__webglFramebuffer[Z].length;ee++)n.deleteFramebuffer(y.__webglFramebuffer[Z][ee]);else n.deleteFramebuffer(y.__webglFramebuffer[Z]);y.__webglDepthbuffer&&n.deleteRenderbuffer(y.__webglDepthbuffer[Z])}else{if(Array.isArray(y.__webglFramebuffer))for(let Z=0;Z<y.__webglFramebuffer.length;Z++)n.deleteFramebuffer(y.__webglFramebuffer[Z]);else n.deleteFramebuffer(y.__webglFramebuffer);if(y.__webglDepthbuffer&&n.deleteRenderbuffer(y.__webglDepthbuffer),y.__webglMultisampledFramebuffer&&n.deleteFramebuffer(y.__webglMultisampledFramebuffer),y.__webglColorRenderbuffer)for(let Z=0;Z<y.__webglColorRenderbuffer.length;Z++)y.__webglColorRenderbuffer[Z]&&n.deleteRenderbuffer(y.__webglColorRenderbuffer[Z]);y.__webglDepthRenderbuffer&&n.deleteRenderbuffer(y.__webglDepthRenderbuffer)}let B=E.textures;for(let Z=0,ee=B.length;Z<ee;Z++){let Y=i.get(B[Z]);Y.__webglTexture&&(n.deleteTexture(Y.__webglTexture),o.memory.textures--),i.remove(B[Z])}i.remove(E)}let P=0;function O(){P=0}function z(){let E=P;return E>=s.maxTextures&&console.warn("THREE.WebGLTextures: Trying to use "+E+" texture units while this GPU supports only "+s.maxTextures),P+=1,E}function V(E){let y=[];return y.push(E.wrapS),y.push(E.wrapT),y.push(E.wrapR||0),y.push(E.magFilter),y.push(E.minFilter),y.push(E.anisotropy),y.push(E.internalFormat),y.push(E.format),y.push(E.type),y.push(E.generateMipmaps),y.push(E.premultiplyAlpha),y.push(E.flipY),y.push(E.unpackAlignment),y.push(E.colorSpace),y.join()}function X(E,y){let B=i.get(E);if(E.isVideoTexture&&Oe(E),E.isRenderTargetTexture===!1&&E.isExternalTexture!==!0&&E.version>0&&B.__version!==E.version){let Z=E.image;if(Z===null)console.warn("THREE.WebGLRenderer: Texture marked for update but no image data found.");else if(Z.complete===!1)console.warn("THREE.WebGLRenderer: Texture marked for update but image is incomplete");else{H(B,E,y);return}}else E.isExternalTexture&&(B.__webglTexture=E.sourceTexture?E.sourceTexture:null);t.bindTexture(n.TEXTURE_2D,B.__webglTexture,n.TEXTURE0+y)}function U(E,y){let B=i.get(E);if(E.isRenderTargetTexture===!1&&E.version>0&&B.__version!==E.version){H(B,E,y);return}t.bindTexture(n.TEXTURE_2D_ARRAY,B.__webglTexture,n.TEXTURE0+y)}function q(E,y){let B=i.get(E);if(E.isRenderTargetTexture===!1&&E.version>0&&B.__version!==E.version){H(B,E,y);return}t.bindTexture(n.TEXTURE_3D,B.__webglTexture,n.TEXTURE0+y)}function R(E,y){let B=i.get(E);if(E.version>0&&B.__version!==E.version){J(B,E,y);return}t.bindTexture(n.TEXTURE_CUBE_MAP,B.__webglTexture,n.TEXTURE0+y)}let j={[gr]:n.REPEAT,[kn]:n.CLAMP_TO_EDGE,[vr]:n.MIRRORED_REPEAT},re={[Xt]:n.NEAREST,[Jc]:n.NEAREST_MIPMAP_NEAREST,[Rs]:n.NEAREST_MIPMAP_LINEAR,[en]:n.LINEAR,[Jr]:n.LINEAR_MIPMAP_NEAREST,[Xn]:n.LINEAR_MIPMAP_LINEAR},ve={[tu]:n.NEVER,[au]:n.ALWAYS,[nu]:n.LESS,[Ka]:n.LEQUAL,[iu]:n.EQUAL,[ou]:n.GEQUAL,[su]:n.GREATER,[ru]:n.NOTEQUAL};function Le(E,y){if(y.type===hn&&e.has("OES_texture_float_linear")===!1&&(y.magFilter===en||y.magFilter===Jr||y.magFilter===Rs||y.magFilter===Xn||y.minFilter===en||y.minFilter===Jr||y.minFilter===Rs||y.minFilter===Xn)&&console.warn("THREE.WebGLRenderer: Unable to use linear filtering with floating point textures. OES_texture_float_linear not supported on this device."),n.texParameteri(E,n.TEXTURE_WRAP_S,j[y.wrapS]),n.texParameteri(E,n.TEXTURE_WRAP_T,j[y.wrapT]),(E===n.TEXTURE_3D||E===n.TEXTURE_2D_ARRAY)&&n.texParameteri(E,n.TEXTURE_WRAP_R,j[y.wrapR]),n.texParameteri(E,n.TEXTURE_MAG_FILTER,re[y.magFilter]),n.texParameteri(E,n.TEXTURE_MIN_FILTER,re[y.minFilter]),y.compareFunction&&(n.texParameteri(E,n.TEXTURE_COMPARE_MODE,n.COMPARE_REF_TO_TEXTURE),n.texParameteri(E,n.TEXTURE_COMPARE_FUNC,ve[y.compareFunction])),e.has("EXT_texture_filter_anisotropic")===!0){if(y.magFilter===Xt||y.minFilter!==Rs&&y.minFilter!==Xn||y.type===hn&&e.has("OES_texture_float_linear")===!1)return;if(y.anisotropy>1||i.get(y).__currentAnisotropy){let B=e.get("EXT_texture_filter_anisotropic");n.texParameterf(E,B.TEXTURE_MAX_ANISOTROPY_EXT,Math.min(y.anisotropy,s.getMaxAnisotropy())),i.get(y).__currentAnisotropy=y.anisotropy}}}function Xe(E,y){let B=!1;E.__webglInit===void 0&&(E.__webglInit=!0,y.addEventListener("dispose",A));let Z=y.source,ee=p.get(Z);ee===void 0&&(ee={},p.set(Z,ee));let Y=V(y);if(Y!==E.__cacheKey){ee[Y]===void 0&&(ee[Y]={texture:n.createTexture(),usedTimes:0},o.memory.textures++,B=!0),ee[Y].usedTimes++;let Re=ee[E.__cacheKey];Re!==void 0&&(ee[E.__cacheKey].usedTimes--,Re.usedTimes===0&&M(y)),E.__cacheKey=Y,E.__webglTexture=ee[Y].texture}return B}function Ee(E,y,B){return Math.floor(Math.floor(E/B)/y)}function ae(E,y,B,Z){let Y=E.updateRanges;if(Y.length===0)t.texSubImage2D(n.TEXTURE_2D,0,0,0,y.width,y.height,B,Z,y.data);else{Y.sort((ie,me)=>ie.start-me.start);let Re=0;for(let ie=1;ie<Y.length;ie++){let me=Y[Re],Ne=Y[ie],Ae=me.start+me.count,de=Ee(Ne.start,y.width,4),ze=Ee(me.start,y.width,4);Ne.start<=Ae+1&&de===ze&&Ee(Ne.start+Ne.count-1,y.width,4)===de?me.count=Math.max(me.count,Ne.start+Ne.count-me.start):(++Re,Y[Re]=Ne)}Y.length=Re+1;let oe=n.getParameter(n.UNPACK_ROW_LENGTH),we=n.getParameter(n.UNPACK_SKIP_PIXELS),Te=n.getParameter(n.UNPACK_SKIP_ROWS);n.pixelStorei(n.UNPACK_ROW_LENGTH,y.width);for(let ie=0,me=Y.length;ie<me;ie++){let Ne=Y[ie],Ae=Math.floor(Ne.start/4),de=Math.ceil(Ne.count/4),ze=Ae%y.width,L=Math.floor(Ae/y.width),se=de,le=1;n.pixelStorei(n.UNPACK_SKIP_PIXELS,ze),n.pixelStorei(n.UNPACK_SKIP_ROWS,L),t.texSubImage2D(n.TEXTURE_2D,0,ze,L,se,le,B,Z,y.data)}E.clearUpdateRanges(),n.pixelStorei(n.UNPACK_ROW_LENGTH,oe),n.pixelStorei(n.UNPACK_SKIP_PIXELS,we),n.pixelStorei(n.UNPACK_SKIP_ROWS,Te)}}function H(E,y,B){let Z=n.TEXTURE_2D;(y.isDataArrayTexture||y.isCompressedArrayTexture)&&(Z=n.TEXTURE_2D_ARRAY),y.isData3DTexture&&(Z=n.TEXTURE_3D);let ee=Xe(E,y),Y=y.source;t.bindTexture(Z,E.__webglTexture,n.TEXTURE0+B);let Re=i.get(Y);if(Y.version!==Re.__version||ee===!0){t.activeTexture(n.TEXTURE0+B);let oe=je.getPrimaries(je.workingColorSpace),we=y.colorSpace===An?null:je.getPrimaries(y.colorSpace),Te=y.colorSpace===An||oe===we?n.NONE:n.BROWSER_DEFAULT_WEBGL;n.pixelStorei(n.UNPACK_FLIP_Y_WEBGL,y.flipY),n.pixelStorei(n.UNPACK_PREMULTIPLY_ALPHA_WEBGL,y.premultiplyAlpha),n.pixelStorei(n.UNPACK_ALIGNMENT,y.unpackAlignment),n.pixelStorei(n.UNPACK_COLORSPACE_CONVERSION_WEBGL,Te);let ie=v(y.image,!1,s.maxTextureSize);ie=it(y,ie);let me=r.convert(y.format,y.colorSpace),Ne=r.convert(y.type),Ae=w(y.internalFormat,me,Ne,y.colorSpace,y.isVideoTexture);Le(Z,y);let de,ze=y.mipmaps,L=y.isVideoTexture!==!0,se=Re.__version===void 0||ee===!0,le=Y.dataReady,xe=T(y,ie);if(y.isDepthTexture)Ae=_(y.format===qi,y.type),se&&(L?t.texStorage2D(n.TEXTURE_2D,1,Ae,ie.width,ie.height):t.texImage2D(n.TEXTURE_2D,0,Ae,ie.width,ie.height,0,me,Ne,null));else if(y.isDataTexture)if(ze.length>0){L&&se&&t.texStorage2D(n.TEXTURE_2D,xe,Ae,ze[0].width,ze[0].height);for(let te=0,$=ze.length;te<$;te++)de=ze[te],L?le&&t.texSubImage2D(n.TEXTURE_2D,te,0,0,de.width,de.height,me,Ne,de.data):t.texImage2D(n.TEXTURE_2D,te,Ae,de.width,de.height,0,me,Ne,de.data);y.generateMipmaps=!1}else L?(se&&t.texStorage2D(n.TEXTURE_2D,xe,Ae,ie.width,ie.height),le&&ae(y,ie,me,Ne)):t.texImage2D(n.TEXTURE_2D,0,Ae,ie.width,ie.height,0,me,Ne,ie.data);else if(y.isCompressedTexture)if(y.isCompressedArrayTexture){L&&se&&t.texStorage3D(n.TEXTURE_2D_ARRAY,xe,Ae,ze[0].width,ze[0].height,ie.depth);for(let te=0,$=ze.length;te<$;te++)if(de=ze[te],y.format!==jt)if(me!==null)if(L){if(le)if(y.layerUpdates.size>0){let Me=sl(de.width,de.height,y.format,y.type);for(let Be of y.layerUpdates){let nt=de.data.subarray(Be*Me/de.data.BYTES_PER_ELEMENT,(Be+1)*Me/de.data.BYTES_PER_ELEMENT);t.compressedTexSubImage3D(n.TEXTURE_2D_ARRAY,te,0,0,Be,de.width,de.height,1,me,nt)}y.clearLayerUpdates()}else t.compressedTexSubImage3D(n.TEXTURE_2D_ARRAY,te,0,0,0,de.width,de.height,ie.depth,me,de.data)}else t.compressedTexImage3D(n.TEXTURE_2D_ARRAY,te,Ae,de.width,de.height,ie.depth,0,de.data,0,0);else console.warn("THREE.WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()");else L?le&&t.texSubImage3D(n.TEXTURE_2D_ARRAY,te,0,0,0,de.width,de.height,ie.depth,me,Ne,de.data):t.texImage3D(n.TEXTURE_2D_ARRAY,te,Ae,de.width,de.height,ie.depth,0,me,Ne,de.data)}else{L&&se&&t.texStorage2D(n.TEXTURE_2D,xe,Ae,ze[0].width,ze[0].height);for(let te=0,$=ze.length;te<$;te++)de=ze[te],y.format!==jt?me!==null?L?le&&t.compressedTexSubImage2D(n.TEXTURE_2D,te,0,0,de.width,de.height,me,de.data):t.compressedTexImage2D(n.TEXTURE_2D,te,Ae,de.width,de.height,0,de.data):console.warn("THREE.WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()"):L?le&&t.texSubImage2D(n.TEXTURE_2D,te,0,0,de.width,de.height,me,Ne,de.data):t.texImage2D(n.TEXTURE_2D,te,Ae,de.width,de.height,0,me,Ne,de.data)}else if(y.isDataArrayTexture)if(L){if(se&&t.texStorage3D(n.TEXTURE_2D_ARRAY,xe,Ae,ie.width,ie.height,ie.depth),le)if(y.layerUpdates.size>0){let te=sl(ie.width,ie.height,y.format,y.type);for(let $ of y.layerUpdates){let Me=ie.data.subarray($*te/ie.data.BYTES_PER_ELEMENT,($+1)*te/ie.data.BYTES_PER_ELEMENT);t.texSubImage3D(n.TEXTURE_2D_ARRAY,0,0,0,$,ie.width,ie.height,1,me,Ne,Me)}y.clearLayerUpdates()}else t.texSubImage3D(n.TEXTURE_2D_ARRAY,0,0,0,0,ie.width,ie.height,ie.depth,me,Ne,ie.data)}else t.texImage3D(n.TEXTURE_2D_ARRAY,0,Ae,ie.width,ie.height,ie.depth,0,me,Ne,ie.data);else if(y.isData3DTexture)L?(se&&t.texStorage3D(n.TEXTURE_3D,xe,Ae,ie.width,ie.height,ie.depth),le&&t.texSubImage3D(n.TEXTURE_3D,0,0,0,0,ie.width,ie.height,ie.depth,me,Ne,ie.data)):t.texImage3D(n.TEXTURE_3D,0,Ae,ie.width,ie.height,ie.depth,0,me,Ne,ie.data);else if(y.isFramebufferTexture){if(se)if(L)t.texStorage2D(n.TEXTURE_2D,xe,Ae,ie.width,ie.height);else{let te=ie.width,$=ie.height;for(let Me=0;Me<xe;Me++)t.texImage2D(n.TEXTURE_2D,Me,Ae,te,$,0,me,Ne,null),te>>=1,$>>=1}}else if(ze.length>0){if(L&&se){let te=tt(ze[0]);t.texStorage2D(n.TEXTURE_2D,xe,Ae,te.width,te.height)}for(let te=0,$=ze.length;te<$;te++)de=ze[te],L?le&&t.texSubImage2D(n.TEXTURE_2D,te,0,0,me,Ne,de):t.texImage2D(n.TEXTURE_2D,te,Ae,me,Ne,de);y.generateMipmaps=!1}else if(L){if(se){let te=tt(ie);t.texStorage2D(n.TEXTURE_2D,xe,Ae,te.width,te.height)}le&&t.texSubImage2D(n.TEXTURE_2D,0,0,0,me,Ne,ie)}else t.texImage2D(n.TEXTURE_2D,0,Ae,me,Ne,ie);d(y)&&h(Z),Re.__version=Y.version,y.onUpdate&&y.onUpdate(y)}E.__version=y.version}function J(E,y,B){if(y.image.length!==6)return;let Z=Xe(E,y),ee=y.source;t.bindTexture(n.TEXTURE_CUBE_MAP,E.__webglTexture,n.TEXTURE0+B);let Y=i.get(ee);if(ee.version!==Y.__version||Z===!0){t.activeTexture(n.TEXTURE0+B);let Re=je.getPrimaries(je.workingColorSpace),oe=y.colorSpace===An?null:je.getPrimaries(y.colorSpace),we=y.colorSpace===An||Re===oe?n.NONE:n.BROWSER_DEFAULT_WEBGL;n.pixelStorei(n.UNPACK_FLIP_Y_WEBGL,y.flipY),n.pixelStorei(n.UNPACK_PREMULTIPLY_ALPHA_WEBGL,y.premultiplyAlpha),n.pixelStorei(n.UNPACK_ALIGNMENT,y.unpackAlignment),n.pixelStorei(n.UNPACK_COLORSPACE_CONVERSION_WEBGL,we);let Te=y.isCompressedTexture||y.image[0].isCompressedTexture,ie=y.image[0]&&y.image[0].isDataTexture,me=[];for(let $=0;$<6;$++)!Te&&!ie?me[$]=v(y.image[$],!0,s.maxCubemapSize):me[$]=ie?y.image[$].image:y.image[$],me[$]=it(y,me[$]);let Ne=me[0],Ae=r.convert(y.format,y.colorSpace),de=r.convert(y.type),ze=w(y.internalFormat,Ae,de,y.colorSpace),L=y.isVideoTexture!==!0,se=Y.__version===void 0||Z===!0,le=ee.dataReady,xe=T(y,Ne);Le(n.TEXTURE_CUBE_MAP,y);let te;if(Te){L&&se&&t.texStorage2D(n.TEXTURE_CUBE_MAP,xe,ze,Ne.width,Ne.height);for(let $=0;$<6;$++){te=me[$].mipmaps;for(let Me=0;Me<te.length;Me++){let Be=te[Me];y.format!==jt?Ae!==null?L?le&&t.compressedTexSubImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+$,Me,0,0,Be.width,Be.height,Ae,Be.data):t.compressedTexImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+$,Me,ze,Be.width,Be.height,0,Be.data):console.warn("THREE.WebGLRenderer: Attempt to load unsupported compressed texture format in .setTextureCube()"):L?le&&t.texSubImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+$,Me,0,0,Be.width,Be.height,Ae,de,Be.data):t.texImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+$,Me,ze,Be.width,Be.height,0,Ae,de,Be.data)}}}else{if(te=y.mipmaps,L&&se){te.length>0&&xe++;let $=tt(me[0]);t.texStorage2D(n.TEXTURE_CUBE_MAP,xe,ze,$.width,$.height)}for(let $=0;$<6;$++)if(ie){L?le&&t.texSubImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+$,0,0,0,me[$].width,me[$].height,Ae,de,me[$].data):t.texImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+$,0,ze,me[$].width,me[$].height,0,Ae,de,me[$].data);for(let Me=0;Me<te.length;Me++){let nt=te[Me].image[$].image;L?le&&t.texSubImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+$,Me+1,0,0,nt.width,nt.height,Ae,de,nt.data):t.texImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+$,Me+1,ze,nt.width,nt.height,0,Ae,de,nt.data)}}else{L?le&&t.texSubImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+$,0,0,0,Ae,de,me[$]):t.texImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+$,0,ze,Ae,de,me[$]);for(let Me=0;Me<te.length;Me++){let Be=te[Me];L?le&&t.texSubImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+$,Me+1,0,0,Ae,de,Be.image[$]):t.texImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+$,Me+1,ze,Ae,de,Be.image[$])}}}d(y)&&h(n.TEXTURE_CUBE_MAP),Y.__version=ee.version,y.onUpdate&&y.onUpdate(y)}E.__version=y.version}function fe(E,y,B,Z,ee,Y){let Re=r.convert(B.format,B.colorSpace),oe=r.convert(B.type),we=w(B.internalFormat,Re,oe,B.colorSpace),Te=i.get(y),ie=i.get(B);if(ie.__renderTarget=y,!Te.__hasExternalTextures){let me=Math.max(1,y.width>>Y),Ne=Math.max(1,y.height>>Y);ee===n.TEXTURE_3D||ee===n.TEXTURE_2D_ARRAY?t.texImage3D(ee,Y,we,me,Ne,y.depth,0,Re,oe,null):t.texImage2D(ee,Y,we,me,Ne,0,Re,oe,null)}t.bindFramebuffer(n.FRAMEBUFFER,E),ge(y)?a.framebufferTexture2DMultisampleEXT(n.FRAMEBUFFER,Z,ee,ie.__webglTexture,0,qe(y)):(ee===n.TEXTURE_2D||ee>=n.TEXTURE_CUBE_MAP_POSITIVE_X&&ee<=n.TEXTURE_CUBE_MAP_NEGATIVE_Z)&&n.framebufferTexture2D(n.FRAMEBUFFER,Z,ee,ie.__webglTexture,Y),t.bindFramebuffer(n.FRAMEBUFFER,null)}function Ce(E,y,B){if(n.bindRenderbuffer(n.RENDERBUFFER,E),y.depthBuffer){let Z=y.depthTexture,ee=Z&&Z.isDepthTexture?Z.type:null,Y=_(y.stencilBuffer,ee),Re=y.stencilBuffer?n.DEPTH_STENCIL_ATTACHMENT:n.DEPTH_ATTACHMENT,oe=qe(y);ge(y)?a.renderbufferStorageMultisampleEXT(n.RENDERBUFFER,oe,Y,y.width,y.height):B?n.renderbufferStorageMultisample(n.RENDERBUFFER,oe,Y,y.width,y.height):n.renderbufferStorage(n.RENDERBUFFER,Y,y.width,y.height),n.framebufferRenderbuffer(n.FRAMEBUFFER,Re,n.RENDERBUFFER,E)}else{let Z=y.textures;for(let ee=0;ee<Z.length;ee++){let Y=Z[ee],Re=r.convert(Y.format,Y.colorSpace),oe=r.convert(Y.type),we=w(Y.internalFormat,Re,oe,Y.colorSpace),Te=qe(y);B&&ge(y)===!1?n.renderbufferStorageMultisample(n.RENDERBUFFER,Te,we,y.width,y.height):ge(y)?a.renderbufferStorageMultisampleEXT(n.RENDERBUFFER,Te,we,y.width,y.height):n.renderbufferStorage(n.RENDERBUFFER,we,y.width,y.height)}}n.bindRenderbuffer(n.RENDERBUFFER,null)}function be(E,y){if(y&&y.isWebGLCubeRenderTarget)throw new Error("Depth Texture with cube render targets is not supported");if(t.bindFramebuffer(n.FRAMEBUFFER,E),!(y.depthTexture&&y.depthTexture.isDepthTexture))throw new Error("renderTarget.depthTexture must be an instance of THREE.DepthTexture");let Z=i.get(y.depthTexture);Z.__renderTarget=y,(!Z.__webglTexture||y.depthTexture.image.width!==y.width||y.depthTexture.image.height!==y.height)&&(y.depthTexture.image.width=y.width,y.depthTexture.image.height=y.height,y.depthTexture.needsUpdate=!0),X(y.depthTexture,0);let ee=Z.__webglTexture,Y=qe(y);if(y.depthTexture.format===Oi)ge(y)?a.framebufferTexture2DMultisampleEXT(n.FRAMEBUFFER,n.DEPTH_ATTACHMENT,n.TEXTURE_2D,ee,0,Y):n.framebufferTexture2D(n.FRAMEBUFFER,n.DEPTH_ATTACHMENT,n.TEXTURE_2D,ee,0);else if(y.depthTexture.format===qi)ge(y)?a.framebufferTexture2DMultisampleEXT(n.FRAMEBUFFER,n.DEPTH_STENCIL_ATTACHMENT,n.TEXTURE_2D,ee,0,Y):n.framebufferTexture2D(n.FRAMEBUFFER,n.DEPTH_STENCIL_ATTACHMENT,n.TEXTURE_2D,ee,0);else throw new Error("Unknown depthTexture format")}function Fe(E){let y=i.get(E),B=E.isWebGLCubeRenderTarget===!0;if(y.__boundDepthTexture!==E.depthTexture){let Z=E.depthTexture;if(y.__depthDisposeCallback&&y.__depthDisposeCallback(),Z){let ee=()=>{delete y.__boundDepthTexture,delete y.__depthDisposeCallback,Z.removeEventListener("dispose",ee)};Z.addEventListener("dispose",ee),y.__depthDisposeCallback=ee}y.__boundDepthTexture=Z}if(E.depthTexture&&!y.__autoAllocateDepthBuffer){if(B)throw new Error("target.depthTexture not supported in Cube render targets");let Z=E.texture.mipmaps;Z&&Z.length>0?be(y.__webglFramebuffer[0],E):be(y.__webglFramebuffer,E)}else if(B){y.__webglDepthbuffer=[];for(let Z=0;Z<6;Z++)if(t.bindFramebuffer(n.FRAMEBUFFER,y.__webglFramebuffer[Z]),y.__webglDepthbuffer[Z]===void 0)y.__webglDepthbuffer[Z]=n.createRenderbuffer(),Ce(y.__webglDepthbuffer[Z],E,!1);else{let ee=E.stencilBuffer?n.DEPTH_STENCIL_ATTACHMENT:n.DEPTH_ATTACHMENT,Y=y.__webglDepthbuffer[Z];n.bindRenderbuffer(n.RENDERBUFFER,Y),n.framebufferRenderbuffer(n.FRAMEBUFFER,ee,n.RENDERBUFFER,Y)}}else{let Z=E.texture.mipmaps;if(Z&&Z.length>0?t.bindFramebuffer(n.FRAMEBUFFER,y.__webglFramebuffer[0]):t.bindFramebuffer(n.FRAMEBUFFER,y.__webglFramebuffer),y.__webglDepthbuffer===void 0)y.__webglDepthbuffer=n.createRenderbuffer(),Ce(y.__webglDepthbuffer,E,!1);else{let ee=E.stencilBuffer?n.DEPTH_STENCIL_ATTACHMENT:n.DEPTH_ATTACHMENT,Y=y.__webglDepthbuffer;n.bindRenderbuffer(n.RENDERBUFFER,Y),n.framebufferRenderbuffer(n.FRAMEBUFFER,ee,n.RENDERBUFFER,Y)}}t.bindFramebuffer(n.FRAMEBUFFER,null)}function pt(E,y,B){let Z=i.get(E);y!==void 0&&fe(Z.__webglFramebuffer,E,E.texture,n.COLOR_ATTACHMENT0,n.TEXTURE_2D,0),B!==void 0&&Fe(E)}function I(E){let y=E.texture,B=i.get(E),Z=i.get(y);E.addEventListener("dispose",C);let ee=E.textures,Y=E.isWebGLCubeRenderTarget===!0,Re=ee.length>1;if(Re||(Z.__webglTexture===void 0&&(Z.__webglTexture=n.createTexture()),Z.__version=y.version,o.memory.textures++),Y){B.__webglFramebuffer=[];for(let oe=0;oe<6;oe++)if(y.mipmaps&&y.mipmaps.length>0){B.__webglFramebuffer[oe]=[];for(let we=0;we<y.mipmaps.length;we++)B.__webglFramebuffer[oe][we]=n.createFramebuffer()}else B.__webglFramebuffer[oe]=n.createFramebuffer()}else{if(y.mipmaps&&y.mipmaps.length>0){B.__webglFramebuffer=[];for(let oe=0;oe<y.mipmaps.length;oe++)B.__webglFramebuffer[oe]=n.createFramebuffer()}else B.__webglFramebuffer=n.createFramebuffer();if(Re)for(let oe=0,we=ee.length;oe<we;oe++){let Te=i.get(ee[oe]);Te.__webglTexture===void 0&&(Te.__webglTexture=n.createTexture(),o.memory.textures++)}if(E.samples>0&&ge(E)===!1){B.__webglMultisampledFramebuffer=n.createFramebuffer(),B.__webglColorRenderbuffer=[],t.bindFramebuffer(n.FRAMEBUFFER,B.__webglMultisampledFramebuffer);for(let oe=0;oe<ee.length;oe++){let we=ee[oe];B.__webglColorRenderbuffer[oe]=n.createRenderbuffer(),n.bindRenderbuffer(n.RENDERBUFFER,B.__webglColorRenderbuffer[oe]);let Te=r.convert(we.format,we.colorSpace),ie=r.convert(we.type),me=w(we.internalFormat,Te,ie,we.colorSpace,E.isXRRenderTarget===!0),Ne=qe(E);n.renderbufferStorageMultisample(n.RENDERBUFFER,Ne,me,E.width,E.height),n.framebufferRenderbuffer(n.FRAMEBUFFER,n.COLOR_ATTACHMENT0+oe,n.RENDERBUFFER,B.__webglColorRenderbuffer[oe])}n.bindRenderbuffer(n.RENDERBUFFER,null),E.depthBuffer&&(B.__webglDepthRenderbuffer=n.createRenderbuffer(),Ce(B.__webglDepthRenderbuffer,E,!0)),t.bindFramebuffer(n.FRAMEBUFFER,null)}}if(Y){t.bindTexture(n.TEXTURE_CUBE_MAP,Z.__webglTexture),Le(n.TEXTURE_CUBE_MAP,y);for(let oe=0;oe<6;oe++)if(y.mipmaps&&y.mipmaps.length>0)for(let we=0;we<y.mipmaps.length;we++)fe(B.__webglFramebuffer[oe][we],E,y,n.COLOR_ATTACHMENT0,n.TEXTURE_CUBE_MAP_POSITIVE_X+oe,we);else fe(B.__webglFramebuffer[oe],E,y,n.COLOR_ATTACHMENT0,n.TEXTURE_CUBE_MAP_POSITIVE_X+oe,0);d(y)&&h(n.TEXTURE_CUBE_MAP),t.unbindTexture()}else if(Re){for(let oe=0,we=ee.length;oe<we;oe++){let Te=ee[oe],ie=i.get(Te),me=n.TEXTURE_2D;(E.isWebGL3DRenderTarget||E.isWebGLArrayRenderTarget)&&(me=E.isWebGL3DRenderTarget?n.TEXTURE_3D:n.TEXTURE_2D_ARRAY),t.bindTexture(me,ie.__webglTexture),Le(me,Te),fe(B.__webglFramebuffer,E,Te,n.COLOR_ATTACHMENT0+oe,me,0),d(Te)&&h(me)}t.unbindTexture()}else{let oe=n.TEXTURE_2D;if((E.isWebGL3DRenderTarget||E.isWebGLArrayRenderTarget)&&(oe=E.isWebGL3DRenderTarget?n.TEXTURE_3D:n.TEXTURE_2D_ARRAY),t.bindTexture(oe,Z.__webglTexture),Le(oe,y),y.mipmaps&&y.mipmaps.length>0)for(let we=0;we<y.mipmaps.length;we++)fe(B.__webglFramebuffer[we],E,y,n.COLOR_ATTACHMENT0,oe,we);else fe(B.__webglFramebuffer,E,y,n.COLOR_ATTACHMENT0,oe,0);d(y)&&h(oe),t.unbindTexture()}E.depthBuffer&&Fe(E)}function et(E){let y=E.textures;for(let B=0,Z=y.length;B<Z;B++){let ee=y[B];if(d(ee)){let Y=S(E),Re=i.get(ee).__webglTexture;t.bindTexture(Y,Re),h(Y),t.unbindTexture()}}}let ce=[],_e=[];function ue(E){if(E.samples>0){if(ge(E)===!1){let y=E.textures,B=E.width,Z=E.height,ee=n.COLOR_BUFFER_BIT,Y=E.stencilBuffer?n.DEPTH_STENCIL_ATTACHMENT:n.DEPTH_ATTACHMENT,Re=i.get(E),oe=y.length>1;if(oe)for(let Te=0;Te<y.length;Te++)t.bindFramebuffer(n.FRAMEBUFFER,Re.__webglMultisampledFramebuffer),n.framebufferRenderbuffer(n.FRAMEBUFFER,n.COLOR_ATTACHMENT0+Te,n.RENDERBUFFER,null),t.bindFramebuffer(n.FRAMEBUFFER,Re.__webglFramebuffer),n.framebufferTexture2D(n.DRAW_FRAMEBUFFER,n.COLOR_ATTACHMENT0+Te,n.TEXTURE_2D,null,0);t.bindFramebuffer(n.READ_FRAMEBUFFER,Re.__webglMultisampledFramebuffer);let we=E.texture.mipmaps;we&&we.length>0?t.bindFramebuffer(n.DRAW_FRAMEBUFFER,Re.__webglFramebuffer[0]):t.bindFramebuffer(n.DRAW_FRAMEBUFFER,Re.__webglFramebuffer);for(let Te=0;Te<y.length;Te++){if(E.resolveDepthBuffer&&(E.depthBuffer&&(ee|=n.DEPTH_BUFFER_BIT),E.stencilBuffer&&E.resolveStencilBuffer&&(ee|=n.STENCIL_BUFFER_BIT)),oe){n.framebufferRenderbuffer(n.READ_FRAMEBUFFER,n.COLOR_ATTACHMENT0,n.RENDERBUFFER,Re.__webglColorRenderbuffer[Te]);let ie=i.get(y[Te]).__webglTexture;n.framebufferTexture2D(n.DRAW_FRAMEBUFFER,n.COLOR_ATTACHMENT0,n.TEXTURE_2D,ie,0)}n.blitFramebuffer(0,0,B,Z,0,0,B,Z,ee,n.NEAREST),l===!0&&(ce.length=0,_e.length=0,ce.push(n.COLOR_ATTACHMENT0+Te),E.depthBuffer&&E.resolveDepthBuffer===!1&&(ce.push(Y),_e.push(Y),n.invalidateFramebuffer(n.DRAW_FRAMEBUFFER,_e)),n.invalidateFramebuffer(n.READ_FRAMEBUFFER,ce))}if(t.bindFramebuffer(n.READ_FRAMEBUFFER,null),t.bindFramebuffer(n.DRAW_FRAMEBUFFER,null),oe)for(let Te=0;Te<y.length;Te++){t.bindFramebuffer(n.FRAMEBUFFER,Re.__webglMultisampledFramebuffer),n.framebufferRenderbuffer(n.FRAMEBUFFER,n.COLOR_ATTACHMENT0+Te,n.RENDERBUFFER,Re.__webglColorRenderbuffer[Te]);let ie=i.get(y[Te]).__webglTexture;t.bindFramebuffer(n.FRAMEBUFFER,Re.__webglFramebuffer),n.framebufferTexture2D(n.DRAW_FRAMEBUFFER,n.COLOR_ATTACHMENT0+Te,n.TEXTURE_2D,ie,0)}t.bindFramebuffer(n.DRAW_FRAMEBUFFER,Re.__webglMultisampledFramebuffer)}else if(E.depthBuffer&&E.resolveDepthBuffer===!1&&l){let y=E.stencilBuffer?n.DEPTH_STENCIL_ATTACHMENT:n.DEPTH_ATTACHMENT;n.invalidateFramebuffer(n.DRAW_FRAMEBUFFER,[y])}}}function qe(E){return Math.min(s.maxSamples,E.samples)}function ge(E){let y=i.get(E);return E.samples>0&&e.has("WEBGL_multisampled_render_to_texture")===!0&&y.__useRenderToTexture!==!1}function Oe(E){let y=o.render.frame;u.get(E)!==y&&(u.set(E,y),E.update())}function it(E,y){let B=E.colorSpace,Z=E.format,ee=E.type;return E.isCompressedTexture===!0||E.isVideoTexture===!0||B!==oi&&B!==An&&(je.getTransfer(B)===Je?(Z!==jt||ee!==un)&&console.warn("THREE.WebGLTextures: sRGB encoded textures have to use RGBAFormat and UnsignedByteType."):console.error("THREE.WebGLTextures: Unsupported texture color space:",B)),y}function tt(E){return typeof HTMLImageElement<"u"&&E instanceof HTMLImageElement?(c.width=E.naturalWidth||E.width,c.height=E.naturalHeight||E.height):typeof VideoFrame<"u"&&E instanceof VideoFrame?(c.width=E.displayWidth,c.height=E.displayHeight):(c.width=E.width,c.height=E.height),c}this.allocateTextureUnit=z,this.resetTextureUnits=O,this.setTexture2D=X,this.setTexture2DArray=U,this.setTexture3D=q,this.setTextureCube=R,this.rebindTextures=pt,this.setupRenderTarget=I,this.updateRenderTargetMipmap=et,this.updateMultisampleRenderTarget=ue,this.setupDepthRenderbuffer=Fe,this.setupFrameBufferTexture=fe,this.useMultisampledRTT=ge}function Wg(n,e){function t(i,s=An){let r,o=je.getTransfer(s);if(i===un)return n.UNSIGNED_BYTE;if(i===Kr)return n.UNSIGNED_SHORT_4_4_4_4;if(i===Qr)return n.UNSIGNED_SHORT_5_5_5_1;if(i===qa)return n.UNSIGNED_INT_5_9_9_9_REV;if(i===ja)return n.UNSIGNED_INT_10F_11F_11F_REV;if(i===Wa)return n.BYTE;if(i===Xa)return n.SHORT;if(i===Gi)return n.UNSIGNED_SHORT;if(i===$r)return n.INT;if(i===qn)return n.UNSIGNED_INT;if(i===hn)return n.FLOAT;if(i===Wi)return n.HALF_FLOAT;if(i===Ya)return n.ALPHA;if(i===Za)return n.RGB;if(i===jt)return n.RGBA;if(i===Oi)return n.DEPTH_COMPONENT;if(i===qi)return n.DEPTH_STENCIL;if(i===Ja)return n.RED;if(i===eo)return n.RED_INTEGER;if(i===$a)return n.RG;if(i===to)return n.RG_INTEGER;if(i===no)return n.RGBA_INTEGER;if(i===Is||i===Ps||i===Ls||i===Ds)if(o===Je)if(r=e.get("WEBGL_compressed_texture_s3tc_srgb"),r!==null){if(i===Is)return r.COMPRESSED_SRGB_S3TC_DXT1_EXT;if(i===Ps)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT1_EXT;if(i===Ls)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT3_EXT;if(i===Ds)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT5_EXT}else return null;else if(r=e.get("WEBGL_compressed_texture_s3tc"),r!==null){if(i===Is)return r.COMPRESSED_RGB_S3TC_DXT1_EXT;if(i===Ps)return r.COMPRESSED_RGBA_S3TC_DXT1_EXT;if(i===Ls)return r.COMPRESSED_RGBA_S3TC_DXT3_EXT;if(i===Ds)return r.COMPRESSED_RGBA_S3TC_DXT5_EXT}else return null;if(i===io||i===so||i===ro||i===oo)if(r=e.get("WEBGL_compressed_texture_pvrtc"),r!==null){if(i===io)return r.COMPRESSED_RGB_PVRTC_4BPPV1_IMG;if(i===so)return r.COMPRESSED_RGB_PVRTC_2BPPV1_IMG;if(i===ro)return r.COMPRESSED_RGBA_PVRTC_4BPPV1_IMG;if(i===oo)return r.COMPRESSED_RGBA_PVRTC_2BPPV1_IMG}else return null;if(i===ao||i===lo||i===co)if(r=e.get("WEBGL_compressed_texture_etc"),r!==null){if(i===ao||i===lo)return o===Je?r.COMPRESSED_SRGB8_ETC2:r.COMPRESSED_RGB8_ETC2;if(i===co)return o===Je?r.COMPRESSED_SRGB8_ALPHA8_ETC2_EAC:r.COMPRESSED_RGBA8_ETC2_EAC}else return null;if(i===uo||i===ho||i===fo||i===po||i===mo||i===go||i===vo||i===yo||i===_o||i===xo||i===bo||i===So||i===Mo||i===wo)if(r=e.get("WEBGL_compressed_texture_astc"),r!==null){if(i===uo)return o===Je?r.COMPRESSED_SRGB8_ALPHA8_ASTC_4x4_KHR:r.COMPRESSED_RGBA_ASTC_4x4_KHR;if(i===ho)return o===Je?r.COMPRESSED_SRGB8_ALPHA8_ASTC_5x4_KHR:r.COMPRESSED_RGBA_ASTC_5x4_KHR;if(i===fo)return o===Je?r.COMPRESSED_SRGB8_ALPHA8_ASTC_5x5_KHR:r.COMPRESSED_RGBA_ASTC_5x5_KHR;if(i===po)return o===Je?r.COMPRESSED_SRGB8_ALPHA8_ASTC_6x5_KHR:r.COMPRESSED_RGBA_ASTC_6x5_KHR;if(i===mo)return o===Je?r.COMPRESSED_SRGB8_ALPHA8_ASTC_6x6_KHR:r.COMPRESSED_RGBA_ASTC_6x6_KHR;if(i===go)return o===Je?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x5_KHR:r.COMPRESSED_RGBA_ASTC_8x5_KHR;if(i===vo)return o===Je?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x6_KHR:r.COMPRESSED_RGBA_ASTC_8x6_KHR;if(i===yo)return o===Je?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x8_KHR:r.COMPRESSED_RGBA_ASTC_8x8_KHR;if(i===_o)return o===Je?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x5_KHR:r.COMPRESSED_RGBA_ASTC_10x5_KHR;if(i===xo)return o===Je?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x6_KHR:r.COMPRESSED_RGBA_ASTC_10x6_KHR;if(i===bo)return o===Je?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x8_KHR:r.COMPRESSED_RGBA_ASTC_10x8_KHR;if(i===So)return o===Je?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x10_KHR:r.COMPRESSED_RGBA_ASTC_10x10_KHR;if(i===Mo)return o===Je?r.COMPRESSED_SRGB8_ALPHA8_ASTC_12x10_KHR:r.COMPRESSED_RGBA_ASTC_12x10_KHR;if(i===wo)return o===Je?r.COMPRESSED_SRGB8_ALPHA8_ASTC_12x12_KHR:r.COMPRESSED_RGBA_ASTC_12x12_KHR}else return null;if(i===Eo||i===To||i===Ao)if(r=e.get("EXT_texture_compression_bptc"),r!==null){if(i===Eo)return o===Je?r.COMPRESSED_SRGB_ALPHA_BPTC_UNORM_EXT:r.COMPRESSED_RGBA_BPTC_UNORM_EXT;if(i===To)return r.COMPRESSED_RGB_BPTC_SIGNED_FLOAT_EXT;if(i===Ao)return r.COMPRESSED_RGB_BPTC_UNSIGNED_FLOAT_EXT}else return null;if(i===Co||i===Ro||i===Io||i===Po)if(r=e.get("EXT_texture_compression_rgtc"),r!==null){if(i===Co)return r.COMPRESSED_RED_RGTC1_EXT;if(i===Ro)return r.COMPRESSED_SIGNED_RED_RGTC1_EXT;if(i===Io)return r.COMPRESSED_RED_GREEN_RGTC2_EXT;if(i===Po)return r.COMPRESSED_SIGNED_RED_GREEN_RGTC2_EXT}else return null;return i===Xi?n.UNSIGNED_INT_24_8:n[i]!==void 0?n[i]:null}return{convert:t}}var Xg=`
void main() {

	gl_Position = vec4( position, 1.0 );

}`,qg=`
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

}`,vl=class{constructor(){this.texture=null,this.mesh=null,this.depthNear=0,this.depthFar=0}init(e,t){if(this.texture===null){let i=new ws(e.texture);(e.depthNear!==t.depthNear||e.depthFar!==t.depthFar)&&(this.depthNear=e.depthNear,this.depthFar=e.depthFar),this.texture=i}}getMesh(e){if(this.texture!==null&&this.mesh===null){let t=e.cameras[0].viewport,i=new nn({vertexShader:Xg,fragmentShader:qg,uniforms:{depthColor:{value:this.texture},depthWidth:{value:t.z},depthHeight:{value:t.w}}});this.mesh=new qt(new Es(20,20),i)}return this.mesh}reset(){this.texture=null,this.mesh=null}getDepthTexture(){return this.texture}},yl=class extends Mn{constructor(e,t){super();let i=this,s=null,r=1,o=null,a="local-floor",l=1,c=null,u=null,f=null,p=null,m=null,g=null,v=typeof XRWebGLBinding<"u",d=new vl,h={},S=t.getContextAttributes(),w=null,_=null,T=[],A=[],C=new $e,D=null,M=new St;M.viewport=new ht;let x=new St;x.viewport=new ht;let P=[M,x],O=new zr,z=null,V=null;this.cameraAutoUpdate=!0,this.enabled=!1,this.isPresenting=!1,this.getController=function(H){let J=T[H];return J===void 0&&(J=new Vi,T[H]=J),J.getTargetRaySpace()},this.getControllerGrip=function(H){let J=T[H];return J===void 0&&(J=new Vi,T[H]=J),J.getGripSpace()},this.getHand=function(H){let J=T[H];return J===void 0&&(J=new Vi,T[H]=J),J.getHandSpace()};function X(H){let J=A.indexOf(H.inputSource);if(J===-1)return;let fe=T[J];fe!==void 0&&(fe.update(H.inputSource,H.frame,c||o),fe.dispatchEvent({type:H.type,data:H.inputSource}))}function U(){s.removeEventListener("select",X),s.removeEventListener("selectstart",X),s.removeEventListener("selectend",X),s.removeEventListener("squeeze",X),s.removeEventListener("squeezestart",X),s.removeEventListener("squeezeend",X),s.removeEventListener("end",U),s.removeEventListener("inputsourceschange",q);for(let H=0;H<T.length;H++){let J=A[H];J!==null&&(A[H]=null,T[H].disconnect(J))}z=null,V=null,d.reset();for(let H in h)delete h[H];e.setRenderTarget(w),m=null,p=null,f=null,s=null,_=null,ae.stop(),i.isPresenting=!1,e.setPixelRatio(D),e.setSize(C.width,C.height,!1),i.dispatchEvent({type:"sessionend"})}this.setFramebufferScaleFactor=function(H){r=H,i.isPresenting===!0&&console.warn("THREE.WebXRManager: Cannot change framebuffer scale while presenting.")},this.setReferenceSpaceType=function(H){a=H,i.isPresenting===!0&&console.warn("THREE.WebXRManager: Cannot change reference space type while presenting.")},this.getReferenceSpace=function(){return c||o},this.setReferenceSpace=function(H){c=H},this.getBaseLayer=function(){return p!==null?p:m},this.getBinding=function(){return f===null&&v&&(f=new XRWebGLBinding(s,t)),f},this.getFrame=function(){return g},this.getSession=function(){return s},this.setSession=async function(H){if(s=H,s!==null){if(w=e.getRenderTarget(),s.addEventListener("select",X),s.addEventListener("selectstart",X),s.addEventListener("selectend",X),s.addEventListener("squeeze",X),s.addEventListener("squeezestart",X),s.addEventListener("squeezeend",X),s.addEventListener("end",U),s.addEventListener("inputsourceschange",q),S.xrCompatible!==!0&&await t.makeXRCompatible(),D=e.getPixelRatio(),e.getSize(C),v&&"createProjectionLayer"in XRWebGLBinding.prototype){let fe=null,Ce=null,be=null;S.depth&&(be=S.stencil?t.DEPTH24_STENCIL8:t.DEPTH_COMPONENT24,fe=S.stencil?qi:Oi,Ce=S.stencil?Xi:qn);let Fe={colorFormat:t.RGBA8,depthFormat:be,scaleFactor:r};f=this.getBinding(),p=f.createProjectionLayer(Fe),s.updateRenderState({layers:[p]}),e.setPixelRatio(1),e.setSize(p.textureWidth,p.textureHeight,!1),_=new on(p.textureWidth,p.textureHeight,{format:jt,type:un,depthTexture:new Ms(p.textureWidth,p.textureHeight,Ce,void 0,void 0,void 0,void 0,void 0,void 0,fe),stencilBuffer:S.stencil,colorSpace:e.outputColorSpace,samples:S.antialias?4:0,resolveDepthBuffer:p.ignoreDepthValues===!1,resolveStencilBuffer:p.ignoreDepthValues===!1})}else{let fe={antialias:S.antialias,alpha:!0,depth:S.depth,stencil:S.stencil,framebufferScaleFactor:r};m=new XRWebGLLayer(s,t,fe),s.updateRenderState({baseLayer:m}),e.setPixelRatio(1),e.setSize(m.framebufferWidth,m.framebufferHeight,!1),_=new on(m.framebufferWidth,m.framebufferHeight,{format:jt,type:un,colorSpace:e.outputColorSpace,stencilBuffer:S.stencil,resolveDepthBuffer:m.ignoreDepthValues===!1,resolveStencilBuffer:m.ignoreDepthValues===!1})}_.isXRRenderTarget=!0,this.setFoveation(l),c=null,o=await s.requestReferenceSpace(a),ae.setContext(s),ae.start(),i.isPresenting=!0,i.dispatchEvent({type:"sessionstart"})}},this.getEnvironmentBlendMode=function(){if(s!==null)return s.environmentBlendMode},this.getDepthTexture=function(){return d.getDepthTexture()};function q(H){for(let J=0;J<H.removed.length;J++){let fe=H.removed[J],Ce=A.indexOf(fe);Ce>=0&&(A[Ce]=null,T[Ce].disconnect(fe))}for(let J=0;J<H.added.length;J++){let fe=H.added[J],Ce=A.indexOf(fe);if(Ce===-1){for(let Fe=0;Fe<T.length;Fe++)if(Fe>=A.length){A.push(fe),Ce=Fe;break}else if(A[Fe]===null){A[Fe]=fe,Ce=Fe;break}if(Ce===-1)break}let be=T[Ce];be&&be.connect(fe)}}let R=new k,j=new k;function re(H,J,fe){R.setFromMatrixPosition(J.matrixWorld),j.setFromMatrixPosition(fe.matrixWorld);let Ce=R.distanceTo(j),be=J.projectionMatrix.elements,Fe=fe.projectionMatrix.elements,pt=be[14]/(be[10]-1),I=be[14]/(be[10]+1),et=(be[9]+1)/be[5],ce=(be[9]-1)/be[5],_e=(be[8]-1)/be[0],ue=(Fe[8]+1)/Fe[0],qe=pt*_e,ge=pt*ue,Oe=Ce/(-_e+ue),it=Oe*-_e;if(J.matrixWorld.decompose(H.position,H.quaternion,H.scale),H.translateX(it),H.translateZ(Oe),H.matrixWorld.compose(H.position,H.quaternion,H.scale),H.matrixWorldInverse.copy(H.matrixWorld).invert(),be[10]===-1)H.projectionMatrix.copy(J.projectionMatrix),H.projectionMatrixInverse.copy(J.projectionMatrixInverse);else{let tt=pt+Oe,E=I+Oe,y=qe-it,B=ge+(Ce-it),Z=et*I/E*tt,ee=ce*I/E*tt;H.projectionMatrix.makePerspective(y,B,Z,ee,tt,E),H.projectionMatrixInverse.copy(H.projectionMatrix).invert()}}function ve(H,J){J===null?H.matrixWorld.copy(H.matrix):H.matrixWorld.multiplyMatrices(J.matrixWorld,H.matrix),H.matrixWorldInverse.copy(H.matrixWorld).invert()}this.updateCamera=function(H){if(s===null)return;let J=H.near,fe=H.far;d.texture!==null&&(d.depthNear>0&&(J=d.depthNear),d.depthFar>0&&(fe=d.depthFar)),O.near=x.near=M.near=J,O.far=x.far=M.far=fe,(z!==O.near||V!==O.far)&&(s.updateRenderState({depthNear:O.near,depthFar:O.far}),z=O.near,V=O.far),O.layers.mask=H.layers.mask|6,M.layers.mask=O.layers.mask&3,x.layers.mask=O.layers.mask&5;let Ce=H.parent,be=O.cameras;ve(O,Ce);for(let Fe=0;Fe<be.length;Fe++)ve(be[Fe],Ce);be.length===2?re(O,M,x):O.projectionMatrix.copy(M.projectionMatrix),Le(H,O,Ce)};function Le(H,J,fe){fe===null?H.matrix.copy(J.matrixWorld):(H.matrix.copy(fe.matrixWorld),H.matrix.invert(),H.matrix.multiply(J.matrixWorld)),H.matrix.decompose(H.position,H.quaternion,H.scale),H.updateMatrixWorld(!0),H.projectionMatrix.copy(J.projectionMatrix),H.projectionMatrixInverse.copy(J.projectionMatrixInverse),H.isPerspectiveCamera&&(H.fov=_r*2*Math.atan(1/H.projectionMatrix.elements[5]),H.zoom=1)}this.getCamera=function(){return O},this.getFoveation=function(){if(!(p===null&&m===null))return l},this.setFoveation=function(H){l=H,p!==null&&(p.fixedFoveation=H),m!==null&&m.fixedFoveation!==void 0&&(m.fixedFoveation=H)},this.hasDepthSensing=function(){return d.texture!==null},this.getDepthSensingMesh=function(){return d.getMesh(O)},this.getCameraTexture=function(H){return h[H]};let Xe=null;function Ee(H,J){if(u=J.getViewerPose(c||o),g=J,u!==null){let fe=u.views;m!==null&&(e.setRenderTargetFramebuffer(_,m.framebuffer),e.setRenderTarget(_));let Ce=!1;fe.length!==O.cameras.length&&(O.cameras.length=0,Ce=!0);for(let I=0;I<fe.length;I++){let et=fe[I],ce=null;if(m!==null)ce=m.getViewport(et);else{let ue=f.getViewSubImage(p,et);ce=ue.viewport,I===0&&(e.setRenderTargetTextures(_,ue.colorTexture,ue.depthStencilTexture),e.setRenderTarget(_))}let _e=P[I];_e===void 0&&(_e=new St,_e.layers.enable(I),_e.viewport=new ht,P[I]=_e),_e.matrix.fromArray(et.transform.matrix),_e.matrix.decompose(_e.position,_e.quaternion,_e.scale),_e.projectionMatrix.fromArray(et.projectionMatrix),_e.projectionMatrixInverse.copy(_e.projectionMatrix).invert(),_e.viewport.set(ce.x,ce.y,ce.width,ce.height),I===0&&(O.matrix.copy(_e.matrix),O.matrix.decompose(O.position,O.quaternion,O.scale)),Ce===!0&&O.cameras.push(_e)}let be=s.enabledFeatures;if(be&&be.includes("depth-sensing")&&s.depthUsage=="gpu-optimized"&&v){f=i.getBinding();let I=f.getDepthInformation(fe[0]);I&&I.isValid&&I.texture&&d.init(I,s.renderState)}if(be&&be.includes("camera-access")&&v){e.state.unbindTexture(),f=i.getBinding();for(let I=0;I<fe.length;I++){let et=fe[I].camera;if(et){let ce=h[et];ce||(ce=new ws,h[et]=ce);let _e=f.getCameraImage(et);ce.sourceTexture=_e}}}}for(let fe=0;fe<T.length;fe++){let Ce=A[fe],be=T[fe];Ce!==null&&be!==void 0&&be.update(Ce,J,c||o)}Xe&&Xe(H,J),J.detectedPlanes&&i.dispatchEvent({type:"planesdetected",data:J}),g=null}let ae=new Fu;ae.setAnimationLoop(Ee),this.setAnimationLoop=function(H){Xe=H},this.dispose=function(){}}},fi=new an,jg=new ft;function Yg(n,e){function t(d,h){d.matrixAutoUpdate===!0&&d.updateMatrix(),h.value.copy(d.matrix)}function i(d,h){h.color.getRGB(d.fogColor.value,tl(n)),h.isFog?(d.fogNear.value=h.near,d.fogFar.value=h.far):h.isFogExp2&&(d.fogDensity.value=h.density)}function s(d,h,S,w,_){h.isMeshBasicMaterial||h.isMeshLambertMaterial?r(d,h):h.isMeshToonMaterial?(r(d,h),f(d,h)):h.isMeshPhongMaterial?(r(d,h),u(d,h)):h.isMeshStandardMaterial?(r(d,h),p(d,h),h.isMeshPhysicalMaterial&&m(d,h,_)):h.isMeshMatcapMaterial?(r(d,h),g(d,h)):h.isMeshDepthMaterial?r(d,h):h.isMeshDistanceMaterial?(r(d,h),v(d,h)):h.isMeshNormalMaterial?r(d,h):h.isLineBasicMaterial?(o(d,h),h.isLineDashedMaterial&&a(d,h)):h.isPointsMaterial?l(d,h,S,w):h.isSpriteMaterial?c(d,h):h.isShadowMaterial?(d.color.value.copy(h.color),d.opacity.value=h.opacity):h.isShaderMaterial&&(h.uniformsNeedUpdate=!1)}function r(d,h){d.opacity.value=h.opacity,h.color&&d.diffuse.value.copy(h.color),h.emissive&&d.emissive.value.copy(h.emissive).multiplyScalar(h.emissiveIntensity),h.map&&(d.map.value=h.map,t(h.map,d.mapTransform)),h.alphaMap&&(d.alphaMap.value=h.alphaMap,t(h.alphaMap,d.alphaMapTransform)),h.bumpMap&&(d.bumpMap.value=h.bumpMap,t(h.bumpMap,d.bumpMapTransform),d.bumpScale.value=h.bumpScale,h.side===At&&(d.bumpScale.value*=-1)),h.normalMap&&(d.normalMap.value=h.normalMap,t(h.normalMap,d.normalMapTransform),d.normalScale.value.copy(h.normalScale),h.side===At&&d.normalScale.value.negate()),h.displacementMap&&(d.displacementMap.value=h.displacementMap,t(h.displacementMap,d.displacementMapTransform),d.displacementScale.value=h.displacementScale,d.displacementBias.value=h.displacementBias),h.emissiveMap&&(d.emissiveMap.value=h.emissiveMap,t(h.emissiveMap,d.emissiveMapTransform)),h.specularMap&&(d.specularMap.value=h.specularMap,t(h.specularMap,d.specularMapTransform)),h.alphaTest>0&&(d.alphaTest.value=h.alphaTest);let S=e.get(h),w=S.envMap,_=S.envMapRotation;w&&(d.envMap.value=w,fi.copy(_),fi.x*=-1,fi.y*=-1,fi.z*=-1,w.isCubeTexture&&w.isRenderTargetTexture===!1&&(fi.y*=-1,fi.z*=-1),d.envMapRotation.value.setFromMatrix4(jg.makeRotationFromEuler(fi)),d.flipEnvMap.value=w.isCubeTexture&&w.isRenderTargetTexture===!1?-1:1,d.reflectivity.value=h.reflectivity,d.ior.value=h.ior,d.refractionRatio.value=h.refractionRatio),h.lightMap&&(d.lightMap.value=h.lightMap,d.lightMapIntensity.value=h.lightMapIntensity,t(h.lightMap,d.lightMapTransform)),h.aoMap&&(d.aoMap.value=h.aoMap,d.aoMapIntensity.value=h.aoMapIntensity,t(h.aoMap,d.aoMapTransform))}function o(d,h){d.diffuse.value.copy(h.color),d.opacity.value=h.opacity,h.map&&(d.map.value=h.map,t(h.map,d.mapTransform))}function a(d,h){d.dashSize.value=h.dashSize,d.totalSize.value=h.dashSize+h.gapSize,d.scale.value=h.scale}function l(d,h,S,w){d.diffuse.value.copy(h.color),d.opacity.value=h.opacity,d.size.value=h.size*S,d.scale.value=w*.5,h.map&&(d.map.value=h.map,t(h.map,d.uvTransform)),h.alphaMap&&(d.alphaMap.value=h.alphaMap,t(h.alphaMap,d.alphaMapTransform)),h.alphaTest>0&&(d.alphaTest.value=h.alphaTest)}function c(d,h){d.diffuse.value.copy(h.color),d.opacity.value=h.opacity,d.rotation.value=h.rotation,h.map&&(d.map.value=h.map,t(h.map,d.mapTransform)),h.alphaMap&&(d.alphaMap.value=h.alphaMap,t(h.alphaMap,d.alphaMapTransform)),h.alphaTest>0&&(d.alphaTest.value=h.alphaTest)}function u(d,h){d.specular.value.copy(h.specular),d.shininess.value=Math.max(h.shininess,1e-4)}function f(d,h){h.gradientMap&&(d.gradientMap.value=h.gradientMap)}function p(d,h){d.metalness.value=h.metalness,h.metalnessMap&&(d.metalnessMap.value=h.metalnessMap,t(h.metalnessMap,d.metalnessMapTransform)),d.roughness.value=h.roughness,h.roughnessMap&&(d.roughnessMap.value=h.roughnessMap,t(h.roughnessMap,d.roughnessMapTransform)),h.envMap&&(d.envMapIntensity.value=h.envMapIntensity)}function m(d,h,S){d.ior.value=h.ior,h.sheen>0&&(d.sheenColor.value.copy(h.sheenColor).multiplyScalar(h.sheen),d.sheenRoughness.value=h.sheenRoughness,h.sheenColorMap&&(d.sheenColorMap.value=h.sheenColorMap,t(h.sheenColorMap,d.sheenColorMapTransform)),h.sheenRoughnessMap&&(d.sheenRoughnessMap.value=h.sheenRoughnessMap,t(h.sheenRoughnessMap,d.sheenRoughnessMapTransform))),h.clearcoat>0&&(d.clearcoat.value=h.clearcoat,d.clearcoatRoughness.value=h.clearcoatRoughness,h.clearcoatMap&&(d.clearcoatMap.value=h.clearcoatMap,t(h.clearcoatMap,d.clearcoatMapTransform)),h.clearcoatRoughnessMap&&(d.clearcoatRoughnessMap.value=h.clearcoatRoughnessMap,t(h.clearcoatRoughnessMap,d.clearcoatRoughnessMapTransform)),h.clearcoatNormalMap&&(d.clearcoatNormalMap.value=h.clearcoatNormalMap,t(h.clearcoatNormalMap,d.clearcoatNormalMapTransform),d.clearcoatNormalScale.value.copy(h.clearcoatNormalScale),h.side===At&&d.clearcoatNormalScale.value.negate())),h.dispersion>0&&(d.dispersion.value=h.dispersion),h.iridescence>0&&(d.iridescence.value=h.iridescence,d.iridescenceIOR.value=h.iridescenceIOR,d.iridescenceThicknessMinimum.value=h.iridescenceThicknessRange[0],d.iridescenceThicknessMaximum.value=h.iridescenceThicknessRange[1],h.iridescenceMap&&(d.iridescenceMap.value=h.iridescenceMap,t(h.iridescenceMap,d.iridescenceMapTransform)),h.iridescenceThicknessMap&&(d.iridescenceThicknessMap.value=h.iridescenceThicknessMap,t(h.iridescenceThicknessMap,d.iridescenceThicknessMapTransform))),h.transmission>0&&(d.transmission.value=h.transmission,d.transmissionSamplerMap.value=S.texture,d.transmissionSamplerSize.value.set(S.width,S.height),h.transmissionMap&&(d.transmissionMap.value=h.transmissionMap,t(h.transmissionMap,d.transmissionMapTransform)),d.thickness.value=h.thickness,h.thicknessMap&&(d.thicknessMap.value=h.thicknessMap,t(h.thicknessMap,d.thicknessMapTransform)),d.attenuationDistance.value=h.attenuationDistance,d.attenuationColor.value.copy(h.attenuationColor)),h.anisotropy>0&&(d.anisotropyVector.value.set(h.anisotropy*Math.cos(h.anisotropyRotation),h.anisotropy*Math.sin(h.anisotropyRotation)),h.anisotropyMap&&(d.anisotropyMap.value=h.anisotropyMap,t(h.anisotropyMap,d.anisotropyMapTransform))),d.specularIntensity.value=h.specularIntensity,d.specularColor.value.copy(h.specularColor),h.specularColorMap&&(d.specularColorMap.value=h.specularColorMap,t(h.specularColorMap,d.specularColorMapTransform)),h.specularIntensityMap&&(d.specularIntensityMap.value=h.specularIntensityMap,t(h.specularIntensityMap,d.specularIntensityMapTransform))}function g(d,h){h.matcap&&(d.matcap.value=h.matcap)}function v(d,h){let S=e.get(h).light;d.referencePosition.value.setFromMatrixPosition(S.matrixWorld),d.nearDistance.value=S.shadow.camera.near,d.farDistance.value=S.shadow.camera.far}return{refreshFogUniforms:i,refreshMaterialUniforms:s}}function Zg(n,e,t,i){let s={},r={},o=[],a=n.getParameter(n.MAX_UNIFORM_BUFFER_BINDINGS);function l(S,w){let _=w.program;i.uniformBlockBinding(S,_)}function c(S,w){let _=s[S.id];_===void 0&&(g(S),_=u(S),s[S.id]=_,S.addEventListener("dispose",d));let T=w.program;i.updateUBOMapping(S,T);let A=e.render.frame;r[S.id]!==A&&(p(S),r[S.id]=A)}function u(S){let w=f();S.__bindingPointIndex=w;let _=n.createBuffer(),T=S.__size,A=S.usage;return n.bindBuffer(n.UNIFORM_BUFFER,_),n.bufferData(n.UNIFORM_BUFFER,T,A),n.bindBuffer(n.UNIFORM_BUFFER,null),n.bindBufferBase(n.UNIFORM_BUFFER,w,_),_}function f(){for(let S=0;S<a;S++)if(o.indexOf(S)===-1)return o.push(S),S;return console.error("THREE.WebGLRenderer: Maximum number of simultaneously usable uniforms groups reached."),0}function p(S){let w=s[S.id],_=S.uniforms,T=S.__cache;n.bindBuffer(n.UNIFORM_BUFFER,w);for(let A=0,C=_.length;A<C;A++){let D=Array.isArray(_[A])?_[A]:[_[A]];for(let M=0,x=D.length;M<x;M++){let P=D[M];if(m(P,A,M,T)===!0){let O=P.__offset,z=Array.isArray(P.value)?P.value:[P.value],V=0;for(let X=0;X<z.length;X++){let U=z[X],q=v(U);typeof U=="number"||typeof U=="boolean"?(P.__data[0]=U,n.bufferSubData(n.UNIFORM_BUFFER,O+V,P.__data)):U.isMatrix3?(P.__data[0]=U.elements[0],P.__data[1]=U.elements[1],P.__data[2]=U.elements[2],P.__data[3]=0,P.__data[4]=U.elements[3],P.__data[5]=U.elements[4],P.__data[6]=U.elements[5],P.__data[7]=0,P.__data[8]=U.elements[6],P.__data[9]=U.elements[7],P.__data[10]=U.elements[8],P.__data[11]=0):(U.toArray(P.__data,V),V+=q.storage/Float32Array.BYTES_PER_ELEMENT)}n.bufferSubData(n.UNIFORM_BUFFER,O,P.__data)}}}n.bindBuffer(n.UNIFORM_BUFFER,null)}function m(S,w,_,T){let A=S.value,C=w+"_"+_;if(T[C]===void 0)return typeof A=="number"||typeof A=="boolean"?T[C]=A:T[C]=A.clone(),!0;{let D=T[C];if(typeof A=="number"||typeof A=="boolean"){if(D!==A)return T[C]=A,!0}else if(D.equals(A)===!1)return D.copy(A),!0}return!1}function g(S){let w=S.uniforms,_=0,T=16;for(let C=0,D=w.length;C<D;C++){let M=Array.isArray(w[C])?w[C]:[w[C]];for(let x=0,P=M.length;x<P;x++){let O=M[x],z=Array.isArray(O.value)?O.value:[O.value];for(let V=0,X=z.length;V<X;V++){let U=z[V],q=v(U),R=_%T,j=R%q.boundary,re=R+j;_+=j,re!==0&&T-re<q.storage&&(_+=T-re),O.__data=new Float32Array(q.storage/Float32Array.BYTES_PER_ELEMENT),O.__offset=_,_+=q.storage}}}let A=_%T;return A>0&&(_+=T-A),S.__size=_,S.__cache={},this}function v(S){let w={boundary:0,storage:0};return typeof S=="number"||typeof S=="boolean"?(w.boundary=4,w.storage=4):S.isVector2?(w.boundary=8,w.storage=8):S.isVector3||S.isColor?(w.boundary=16,w.storage=12):S.isVector4?(w.boundary=16,w.storage=16):S.isMatrix3?(w.boundary=48,w.storage=48):S.isMatrix4?(w.boundary=64,w.storage=64):S.isTexture?console.warn("THREE.WebGLRenderer: Texture samplers can not be part of an uniforms group."):console.warn("THREE.WebGLRenderer: Unsupported uniform value type.",S),w}function d(S){let w=S.target;w.removeEventListener("dispose",d);let _=o.indexOf(w.__bindingPointIndex);o.splice(_,1),n.deleteBuffer(s[w.id]),delete s[w.id],delete r[w.id]}function h(){for(let S in s)n.deleteBuffer(s[S]);o=[],s={},r={}}return{bind:l,update:c,dispose:h}}var Fo=class{constructor(e={}){let{canvas:t=lu(),context:i=null,depth:s=!0,stencil:r=!1,alpha:o=!1,antialias:a=!1,premultipliedAlpha:l=!0,preserveDrawingBuffer:c=!1,powerPreference:u="default",failIfMajorPerformanceCaveat:f=!1,reversedDepthBuffer:p=!1}=e;this.isWebGLRenderer=!0;let m;if(i!==null){if(typeof WebGLRenderingContext<"u"&&i instanceof WebGLRenderingContext)throw new Error("THREE.WebGLRenderer: WebGL 1 is not supported since r163.");m=i.getContextAttributes().alpha}else m=o;let g=new Uint32Array(4),v=new Int32Array(4),d=null,h=null,S=[],w=[];this.domElement=t,this.debug={checkShaderErrors:!0,onShaderError:null},this.autoClear=!0,this.autoClearColor=!0,this.autoClearDepth=!0,this.autoClearStencil=!0,this.sortObjects=!0,this.clippingPlanes=[],this.localClippingEnabled=!1,this.toneMapping=Tn,this.toneMappingExposure=1,this.transmissionResolutionScale=1;let _=this,T=!1;this._outputColorSpace=Ft;let A=0,C=0,D=null,M=-1,x=null,P=new ht,O=new ht,z=null,V=new He(0),X=0,U=t.width,q=t.height,R=1,j=null,re=null,ve=new ht(0,0,U,q),Le=new ht(0,0,U,q),Xe=!1,Ee=new bs,ae=!1,H=!1,J=new ft,fe=new k,Ce=new ht,be={background:null,fog:null,environment:null,overrideMaterial:null,isScene:!0},Fe=!1;function pt(){return D===null?R:1}let I=i;function et(b,N){return t.getContext(b,N)}try{let b={alpha:!0,depth:s,stencil:r,antialias:a,premultipliedAlpha:l,preserveDrawingBuffer:c,powerPreference:u,failIfMajorPerformanceCaveat:f};if("setAttribute"in t&&t.setAttribute("data-engine",`three.js r${"180"}`),t.addEventListener("webglcontextlost",le,!1),t.addEventListener("webglcontextrestored",xe,!1),t.addEventListener("webglcontextcreationerror",te,!1),I===null){let N="webgl2";if(I=et(N,b),I===null)throw et(N)?new Error("Error creating WebGL context with your selected attributes."):new Error("Error creating WebGL context.")}}catch(b){throw console.error("THREE.WebGLRenderer: "+b.message),b}let ce,_e,ue,qe,ge,Oe,it,tt,E,y,B,Z,ee,Y,Re,oe,we,Te,ie,me,Ne,Ae,de,ze;function L(){ce=new fm(I),ce.init(),Ae=new Wg(I,ce),_e=new om(I,ce,e,Ae),ue=new Hg(I,ce),_e.reversedDepthBuffer&&p&&ue.buffers.depth.setReversed(!0),qe=new gm(I),ge=new Rg,Oe=new Gg(I,ce,ue,ge,_e,Ae,qe),it=new lm(_),tt=new dm(_),E=new bd(I),de=new sm(I,E),y=new pm(I,E,qe,de),B=new ym(I,y,E,qe),ie=new vm(I,_e,Oe),oe=new am(ge),Z=new Cg(_,it,tt,ce,_e,de,oe),ee=new Yg(_,ge),Y=new Pg,Re=new Og(ce),Te=new im(_,it,tt,ue,B,m,l),we=new zg(_,B,_e),ze=new Zg(I,qe,_e,ue),me=new rm(I,ce,qe),Ne=new mm(I,ce,qe),qe.programs=Z.programs,_.capabilities=_e,_.extensions=ce,_.properties=ge,_.renderLists=Y,_.shadowMap=we,_.state=ue,_.info=qe}L();let se=new yl(_,I);this.xr=se,this.getContext=function(){return I},this.getContextAttributes=function(){return I.getContextAttributes()},this.forceContextLoss=function(){let b=ce.get("WEBGL_lose_context");b&&b.loseContext()},this.forceContextRestore=function(){let b=ce.get("WEBGL_lose_context");b&&b.restoreContext()},this.getPixelRatio=function(){return R},this.setPixelRatio=function(b){b!==void 0&&(R=b,this.setSize(U,q,!1))},this.getSize=function(b){return b.set(U,q)},this.setSize=function(b,N,G=!0){if(se.isPresenting){console.warn("THREE.WebGLRenderer: Can't change size while VR device is presenting.");return}U=b,q=N,t.width=Math.floor(b*R),t.height=Math.floor(N*R),G===!0&&(t.style.width=b+"px",t.style.height=N+"px"),this.setViewport(0,0,b,N)},this.getDrawingBufferSize=function(b){return b.set(U*R,q*R).floor()},this.setDrawingBufferSize=function(b,N,G){U=b,q=N,R=G,t.width=Math.floor(b*G),t.height=Math.floor(N*G),this.setViewport(0,0,b,N)},this.getCurrentViewport=function(b){return b.copy(P)},this.getViewport=function(b){return b.copy(ve)},this.setViewport=function(b,N,G,W){b.isVector4?ve.set(b.x,b.y,b.z,b.w):ve.set(b,N,G,W),ue.viewport(P.copy(ve).multiplyScalar(R).round())},this.getScissor=function(b){return b.copy(Le)},this.setScissor=function(b,N,G,W){b.isVector4?Le.set(b.x,b.y,b.z,b.w):Le.set(b,N,G,W),ue.scissor(O.copy(Le).multiplyScalar(R).round())},this.getScissorTest=function(){return Xe},this.setScissorTest=function(b){ue.setScissorTest(Xe=b)},this.setOpaqueSort=function(b){j=b},this.setTransparentSort=function(b){re=b},this.getClearColor=function(b){return b.copy(Te.getClearColor())},this.setClearColor=function(){Te.setClearColor(...arguments)},this.getClearAlpha=function(){return Te.getClearAlpha()},this.setClearAlpha=function(){Te.setClearAlpha(...arguments)},this.clear=function(b=!0,N=!0,G=!0){let W=0;if(b){let F=!1;if(D!==null){let ne=D.texture.format;F=ne===no||ne===to||ne===eo}if(F){let ne=D.texture.type,pe=ne===un||ne===qn||ne===Gi||ne===Xi||ne===Kr||ne===Qr,Se=Te.getClearColor(),ye=Te.getClearAlpha(),De=Se.r,Ue=Se.g,Ie=Se.b;pe?(g[0]=De,g[1]=Ue,g[2]=Ie,g[3]=ye,I.clearBufferuiv(I.COLOR,0,g)):(v[0]=De,v[1]=Ue,v[2]=Ie,v[3]=ye,I.clearBufferiv(I.COLOR,0,v))}else W|=I.COLOR_BUFFER_BIT}N&&(W|=I.DEPTH_BUFFER_BIT),G&&(W|=I.STENCIL_BUFFER_BIT,this.state.buffers.stencil.setMask(4294967295)),I.clear(W)},this.clearColor=function(){this.clear(!0,!1,!1)},this.clearDepth=function(){this.clear(!1,!0,!1)},this.clearStencil=function(){this.clear(!1,!1,!0)},this.dispose=function(){t.removeEventListener("webglcontextlost",le,!1),t.removeEventListener("webglcontextrestored",xe,!1),t.removeEventListener("webglcontextcreationerror",te,!1),Te.dispose(),Y.dispose(),Re.dispose(),ge.dispose(),it.dispose(),tt.dispose(),B.dispose(),de.dispose(),ze.dispose(),Z.dispose(),se.dispose(),se.removeEventListener("sessionstart",sn),se.removeEventListener("sessionend",kl),$n.stop()};function le(b){b.preventDefault(),console.log("THREE.WebGLRenderer: Context Lost."),T=!0}function xe(){console.log("THREE.WebGLRenderer: Context Restored."),T=!1;let b=qe.autoReset,N=we.enabled,G=we.autoUpdate,W=we.needsUpdate,F=we.type;L(),qe.autoReset=b,we.enabled=N,we.autoUpdate=G,we.needsUpdate=W,we.type=F}function te(b){console.error("THREE.WebGLRenderer: A WebGL context could not be created. Reason: ",b.statusMessage)}function $(b){let N=b.target;N.removeEventListener("dispose",$),Me(N)}function Me(b){Be(b),ge.remove(b)}function Be(b){let N=ge.get(b).programs;N!==void 0&&(N.forEach(function(G){Z.releaseProgram(G)}),b.isShaderMaterial&&Z.releaseShaderCache(b))}this.renderBufferDirect=function(b,N,G,W,F,ne){N===null&&(N=be);let pe=F.isMesh&&F.matrixWorld.determinant()<0,Se=Mh(b,N,G,W,F);ue.setMaterial(W,pe);let ye=G.index,De=1;if(W.wireframe===!0){if(ye=y.getWireframeAttribute(G),ye===void 0)return;De=2}let Ue=G.drawRange,Ie=G.attributes.position,Ge=Ue.start*De,Ke=(Ue.start+Ue.count)*De;ne!==null&&(Ge=Math.max(Ge,ne.start*De),Ke=Math.min(Ke,(ne.start+ne.count)*De)),ye!==null?(Ge=Math.max(Ge,0),Ke=Math.min(Ke,ye.count)):Ie!=null&&(Ge=Math.max(Ge,0),Ke=Math.min(Ke,Ie.count));let ct=Ke-Ge;if(ct<0||ct===1/0)return;de.setup(F,W,Se,G,ye);let st,Qe=me;if(ye!==null&&(st=E.get(ye),Qe=Ne,Qe.setIndex(st)),F.isMesh)W.wireframe===!0?(ue.setLineWidth(W.wireframeLinewidth*pt()),Qe.setMode(I.LINES)):Qe.setMode(I.TRIANGLES);else if(F.isLine){let Pe=W.linewidth;Pe===void 0&&(Pe=1),ue.setLineWidth(Pe*pt()),F.isLineSegments?Qe.setMode(I.LINES):F.isLineLoop?Qe.setMode(I.LINE_LOOP):Qe.setMode(I.LINE_STRIP)}else F.isPoints?Qe.setMode(I.POINTS):F.isSprite&&Qe.setMode(I.TRIANGLES);if(F.isBatchedMesh)if(F._multiDrawInstances!==null)Bi("THREE.WebGLRenderer: renderMultiDrawInstances has been deprecated and will be removed in r184. Append to renderMultiDraw arguments and use indirection."),Qe.renderMultiDrawInstances(F._multiDrawStarts,F._multiDrawCounts,F._multiDrawCount,F._multiDrawInstances);else if(ce.get("WEBGL_multi_draw"))Qe.renderMultiDraw(F._multiDrawStarts,F._multiDrawCounts,F._multiDrawCount);else{let Pe=F._multiDrawStarts,ot=F._multiDrawCounts,Ye=F._multiDrawCount,Lt=ye?E.get(ye).bytesPerElement:1,bi=ge.get(W).currentProgram.getUniforms();for(let Dt=0;Dt<Ye;Dt++)bi.setValue(I,"_gl_DrawID",Dt),Qe.render(Pe[Dt]/Lt,ot[Dt])}else if(F.isInstancedMesh)Qe.renderInstances(Ge,ct,F.count);else if(G.isInstancedBufferGeometry){let Pe=G._maxInstanceCount!==void 0?G._maxInstanceCount:1/0,ot=Math.min(G.instanceCount,Pe);Qe.renderInstances(Ge,ct,ot)}else Qe.render(Ge,ct)};function nt(b,N,G){b.transparent===!0&&b.side===cn&&b.forceSinglePass===!1?(b.side=At,b.needsUpdate=!0,zs(b,N,G),b.side=Sn,b.needsUpdate=!0,zs(b,N,G),b.side=cn):zs(b,N,G)}this.compile=function(b,N,G=null){G===null&&(G=b),h=Re.get(G),h.init(N),w.push(h),G.traverseVisible(function(F){F.isLight&&F.layers.test(N.layers)&&(h.pushLight(F),F.castShadow&&h.pushShadow(F))}),b!==G&&b.traverseVisible(function(F){F.isLight&&F.layers.test(N.layers)&&(h.pushLight(F),F.castShadow&&h.pushShadow(F))}),h.setupLights();let W=new Set;return b.traverse(function(F){if(!(F.isMesh||F.isPoints||F.isLine||F.isSprite))return;let ne=F.material;if(ne)if(Array.isArray(ne))for(let pe=0;pe<ne.length;pe++){let Se=ne[pe];nt(Se,G,F),W.add(Se)}else nt(ne,G,F),W.add(ne)}),h=w.pop(),W},this.compileAsync=function(b,N,G=null){let W=this.compile(b,N,G);return new Promise(F=>{function ne(){if(W.forEach(function(pe){ge.get(pe).currentProgram.isReady()&&W.delete(pe)}),W.size===0){F(b);return}setTimeout(ne,10)}ce.get("KHR_parallel_shader_compile")!==null?ne():setTimeout(ne,10)})};let Ze=null;function fn(b){Ze&&Ze(b)}function sn(){$n.stop()}function kl(){$n.start()}let $n=new Fu;$n.setAnimationLoop(fn),typeof self<"u"&&$n.setContext(self),this.setAnimationLoop=function(b){Ze=b,se.setAnimationLoop(b),b===null?$n.stop():$n.start()},se.addEventListener("sessionstart",sn),se.addEventListener("sessionend",kl),this.render=function(b,N){if(N!==void 0&&N.isCamera!==!0){console.error("THREE.WebGLRenderer.render: camera is not an instance of THREE.Camera.");return}if(T===!0)return;if(b.matrixWorldAutoUpdate===!0&&b.updateMatrixWorld(),N.parent===null&&N.matrixWorldAutoUpdate===!0&&N.updateMatrixWorld(),se.enabled===!0&&se.isPresenting===!0&&(se.cameraAutoUpdate===!0&&se.updateCamera(N),N=se.getCamera()),b.isScene===!0&&b.onBeforeRender(_,b,N,D),h=Re.get(b,w.length),h.init(N),w.push(h),J.multiplyMatrices(N.projectionMatrix,N.matrixWorldInverse),Ee.setFromProjectionMatrix(J,Qt,N.reversedDepth),H=this.localClippingEnabled,ae=oe.init(this.clippingPlanes,H),d=Y.get(b,S.length),d.init(),S.push(d),se.enabled===!0&&se.isPresenting===!0){let ne=_.xr.getDepthSensingMesh();ne!==null&&ta(ne,N,-1/0,_.sortObjects)}ta(b,N,0,_.sortObjects),d.finish(),_.sortObjects===!0&&d.sort(j,re),Fe=se.enabled===!1||se.isPresenting===!1||se.hasDepthSensing()===!1,Fe&&Te.addToRenderList(d,b),this.info.render.frame++,ae===!0&&oe.beginShadows();let G=h.state.shadowsArray;we.render(G,b,N),ae===!0&&oe.endShadows(),this.info.autoReset===!0&&this.info.reset();let W=d.opaque,F=d.transmissive;if(h.setupLights(),N.isArrayCamera){let ne=N.cameras;if(F.length>0)for(let pe=0,Se=ne.length;pe<Se;pe++){let ye=ne[pe];Vl(W,F,b,ye)}Fe&&Te.render(b);for(let pe=0,Se=ne.length;pe<Se;pe++){let ye=ne[pe];zl(d,b,ye,ye.viewport)}}else F.length>0&&Vl(W,F,b,N),Fe&&Te.render(b),zl(d,b,N);D!==null&&C===0&&(Oe.updateMultisampleRenderTarget(D),Oe.updateRenderTargetMipmap(D)),b.isScene===!0&&b.onAfterRender(_,b,N),de.resetDefaultState(),M=-1,x=null,w.pop(),w.length>0?(h=w[w.length-1],ae===!0&&oe.setGlobalState(_.clippingPlanes,h.state.camera)):h=null,S.pop(),S.length>0?d=S[S.length-1]:d=null};function ta(b,N,G,W){if(b.visible===!1)return;if(b.layers.test(N.layers)){if(b.isGroup)G=b.renderOrder;else if(b.isLOD)b.autoUpdate===!0&&b.update(N);else if(b.isLight)h.pushLight(b),b.castShadow&&h.pushShadow(b);else if(b.isSprite){if(!b.frustumCulled||Ee.intersectsSprite(b)){W&&Ce.setFromMatrixPosition(b.matrixWorld).applyMatrix4(J);let pe=B.update(b),Se=b.material;Se.visible&&d.push(b,pe,Se,G,Ce.z,null)}}else if((b.isMesh||b.isLine||b.isPoints)&&(!b.frustumCulled||Ee.intersectsObject(b))){let pe=B.update(b),Se=b.material;if(W&&(b.boundingSphere!==void 0?(b.boundingSphere===null&&b.computeBoundingSphere(),Ce.copy(b.boundingSphere.center)):(pe.boundingSphere===null&&pe.computeBoundingSphere(),Ce.copy(pe.boundingSphere.center)),Ce.applyMatrix4(b.matrixWorld).applyMatrix4(J)),Array.isArray(Se)){let ye=pe.groups;for(let De=0,Ue=ye.length;De<Ue;De++){let Ie=ye[De],Ge=Se[Ie.materialIndex];Ge&&Ge.visible&&d.push(b,pe,Ge,G,Ce.z,Ie)}}else Se.visible&&d.push(b,pe,Se,G,Ce.z,null)}}let ne=b.children;for(let pe=0,Se=ne.length;pe<Se;pe++)ta(ne[pe],N,G,W)}function zl(b,N,G,W){let F=b.opaque,ne=b.transmissive,pe=b.transparent;h.setupLightsView(G),ae===!0&&oe.setGlobalState(_.clippingPlanes,G),W&&ue.viewport(P.copy(W)),F.length>0&&ks(F,N,G),ne.length>0&&ks(ne,N,G),pe.length>0&&ks(pe,N,G),ue.buffers.depth.setTest(!0),ue.buffers.depth.setMask(!0),ue.buffers.color.setMask(!0),ue.setPolygonOffset(!1)}function Vl(b,N,G,W){if((G.isScene===!0?G.overrideMaterial:null)!==null)return;h.state.transmissionRenderTarget[W.id]===void 0&&(h.state.transmissionRenderTarget[W.id]=new on(1,1,{generateMipmaps:!0,type:ce.has("EXT_color_buffer_half_float")||ce.has("EXT_color_buffer_float")?Wi:un,minFilter:Xn,samples:4,stencilBuffer:r,resolveDepthBuffer:!1,resolveStencilBuffer:!1,colorSpace:je.workingColorSpace}));let ne=h.state.transmissionRenderTarget[W.id],pe=W.viewport||P;ne.setSize(pe.z*_.transmissionResolutionScale,pe.w*_.transmissionResolutionScale);let Se=_.getRenderTarget(),ye=_.getActiveCubeFace(),De=_.getActiveMipmapLevel();_.setRenderTarget(ne),_.getClearColor(V),X=_.getClearAlpha(),X<1&&_.setClearColor(16777215,.5),_.clear(),Fe&&Te.render(G);let Ue=_.toneMapping;_.toneMapping=Tn;let Ie=W.viewport;if(W.viewport!==void 0&&(W.viewport=void 0),h.setupLightsView(W),ae===!0&&oe.setGlobalState(_.clippingPlanes,W),ks(b,G,W),Oe.updateMultisampleRenderTarget(ne),Oe.updateRenderTargetMipmap(ne),ce.has("WEBGL_multisampled_render_to_texture")===!1){let Ge=!1;for(let Ke=0,ct=N.length;Ke<ct;Ke++){let st=N[Ke],Qe=st.object,Pe=st.geometry,ot=st.material,Ye=st.group;if(ot.side===cn&&Qe.layers.test(W.layers)){let Lt=ot.side;ot.side=At,ot.needsUpdate=!0,Hl(Qe,G,W,Pe,ot,Ye),ot.side=Lt,ot.needsUpdate=!0,Ge=!0}}Ge===!0&&(Oe.updateMultisampleRenderTarget(ne),Oe.updateRenderTargetMipmap(ne))}_.setRenderTarget(Se,ye,De),_.setClearColor(V,X),Ie!==void 0&&(W.viewport=Ie),_.toneMapping=Ue}function ks(b,N,G){let W=N.isScene===!0?N.overrideMaterial:null;for(let F=0,ne=b.length;F<ne;F++){let pe=b[F],Se=pe.object,ye=pe.geometry,De=pe.group,Ue=pe.material;Ue.allowOverride===!0&&W!==null&&(Ue=W),Se.layers.test(G.layers)&&Hl(Se,N,G,ye,Ue,De)}}function Hl(b,N,G,W,F,ne){b.onBeforeRender(_,N,G,W,F,ne),b.modelViewMatrix.multiplyMatrices(G.matrixWorldInverse,b.matrixWorld),b.normalMatrix.getNormalMatrix(b.modelViewMatrix),F.onBeforeRender(_,N,G,W,b,ne),F.transparent===!0&&F.side===cn&&F.forceSinglePass===!1?(F.side=At,F.needsUpdate=!0,_.renderBufferDirect(G,N,W,F,b,ne),F.side=Sn,F.needsUpdate=!0,_.renderBufferDirect(G,N,W,F,b,ne),F.side=cn):_.renderBufferDirect(G,N,W,F,b,ne),b.onAfterRender(_,N,G,W,F,ne)}function zs(b,N,G){N.isScene!==!0&&(N=be);let W=ge.get(b),F=h.state.lights,ne=h.state.shadowsArray,pe=F.state.version,Se=Z.getParameters(b,F.state,ne,N,G),ye=Z.getProgramCacheKey(Se),De=W.programs;W.environment=b.isMeshStandardMaterial?N.environment:null,W.fog=N.fog,W.envMap=(b.isMeshStandardMaterial?tt:it).get(b.envMap||W.environment),W.envMapRotation=W.environment!==null&&b.envMap===null?N.environmentRotation:b.envMapRotation,De===void 0&&(b.addEventListener("dispose",$),De=new Map,W.programs=De);let Ue=De.get(ye);if(Ue!==void 0){if(W.currentProgram===Ue&&W.lightsStateVersion===pe)return Wl(b,Se),Ue}else Se.uniforms=Z.getUniforms(b),b.onBeforeCompile(Se,_),Ue=Z.acquireProgram(Se,ye),De.set(ye,Ue),W.uniforms=Se.uniforms;let Ie=W.uniforms;return(!b.isShaderMaterial&&!b.isRawShaderMaterial||b.clipping===!0)&&(Ie.clippingPlanes=oe.uniform),Wl(b,Se),W.needsLights=Eh(b),W.lightsStateVersion=pe,W.needsLights&&(Ie.ambientLightColor.value=F.state.ambient,Ie.lightProbe.value=F.state.probe,Ie.directionalLights.value=F.state.directional,Ie.directionalLightShadows.value=F.state.directionalShadow,Ie.spotLights.value=F.state.spot,Ie.spotLightShadows.value=F.state.spotShadow,Ie.rectAreaLights.value=F.state.rectArea,Ie.ltc_1.value=F.state.rectAreaLTC1,Ie.ltc_2.value=F.state.rectAreaLTC2,Ie.pointLights.value=F.state.point,Ie.pointLightShadows.value=F.state.pointShadow,Ie.hemisphereLights.value=F.state.hemi,Ie.directionalShadowMap.value=F.state.directionalShadowMap,Ie.directionalShadowMatrix.value=F.state.directionalShadowMatrix,Ie.spotShadowMap.value=F.state.spotShadowMap,Ie.spotLightMatrix.value=F.state.spotLightMatrix,Ie.spotLightMap.value=F.state.spotLightMap,Ie.pointShadowMap.value=F.state.pointShadowMap,Ie.pointShadowMatrix.value=F.state.pointShadowMatrix),W.currentProgram=Ue,W.uniformsList=null,Ue}function Gl(b){if(b.uniformsList===null){let N=b.currentProgram.getUniforms();b.uniformsList=Zi.seqWithValue(N.seq,b.uniforms)}return b.uniformsList}function Wl(b,N){let G=ge.get(b);G.outputColorSpace=N.outputColorSpace,G.batching=N.batching,G.batchingColor=N.batchingColor,G.instancing=N.instancing,G.instancingColor=N.instancingColor,G.instancingMorph=N.instancingMorph,G.skinning=N.skinning,G.morphTargets=N.morphTargets,G.morphNormals=N.morphNormals,G.morphColors=N.morphColors,G.morphTargetsCount=N.morphTargetsCount,G.numClippingPlanes=N.numClippingPlanes,G.numIntersection=N.numClipIntersection,G.vertexAlphas=N.vertexAlphas,G.vertexTangents=N.vertexTangents,G.toneMapping=N.toneMapping}function Mh(b,N,G,W,F){N.isScene!==!0&&(N=be),Oe.resetTextureUnits();let ne=N.fog,pe=W.isMeshStandardMaterial?N.environment:null,Se=D===null?_.outputColorSpace:D.isXRRenderTarget===!0?D.texture.colorSpace:oi,ye=(W.isMeshStandardMaterial?tt:it).get(W.envMap||pe),De=W.vertexColors===!0&&!!G.attributes.color&&G.attributes.color.itemSize===4,Ue=!!G.attributes.tangent&&(!!W.normalMap||W.anisotropy>0),Ie=!!G.morphAttributes.position,Ge=!!G.morphAttributes.normal,Ke=!!G.morphAttributes.color,ct=Tn;W.toneMapped&&(D===null||D.isXRRenderTarget===!0)&&(ct=_.toneMapping);let st=G.morphAttributes.position||G.morphAttributes.normal||G.morphAttributes.color,Qe=st!==void 0?st.length:0,Pe=ge.get(W),ot=h.state.lights;if(ae===!0&&(H===!0||b!==x)){let Et=b===x&&W.id===M;oe.setState(W,b,Et)}let Ye=!1;W.version===Pe.__version?(Pe.needsLights&&Pe.lightsStateVersion!==ot.state.version||Pe.outputColorSpace!==Se||F.isBatchedMesh&&Pe.batching===!1||!F.isBatchedMesh&&Pe.batching===!0||F.isBatchedMesh&&Pe.batchingColor===!0&&F.colorTexture===null||F.isBatchedMesh&&Pe.batchingColor===!1&&F.colorTexture!==null||F.isInstancedMesh&&Pe.instancing===!1||!F.isInstancedMesh&&Pe.instancing===!0||F.isSkinnedMesh&&Pe.skinning===!1||!F.isSkinnedMesh&&Pe.skinning===!0||F.isInstancedMesh&&Pe.instancingColor===!0&&F.instanceColor===null||F.isInstancedMesh&&Pe.instancingColor===!1&&F.instanceColor!==null||F.isInstancedMesh&&Pe.instancingMorph===!0&&F.morphTexture===null||F.isInstancedMesh&&Pe.instancingMorph===!1&&F.morphTexture!==null||Pe.envMap!==ye||W.fog===!0&&Pe.fog!==ne||Pe.numClippingPlanes!==void 0&&(Pe.numClippingPlanes!==oe.numPlanes||Pe.numIntersection!==oe.numIntersection)||Pe.vertexAlphas!==De||Pe.vertexTangents!==Ue||Pe.morphTargets!==Ie||Pe.morphNormals!==Ge||Pe.morphColors!==Ke||Pe.toneMapping!==ct||Pe.morphTargetsCount!==Qe)&&(Ye=!0):(Ye=!0,Pe.__version=W.version);let Lt=Pe.currentProgram;Ye===!0&&(Lt=zs(W,N,F));let bi=!1,Dt=!1,ts=!1,at=Lt.getUniforms(),Ht=Pe.uniforms;if(ue.useProgram(Lt.program)&&(bi=!0,Dt=!0,ts=!0),W.id!==M&&(M=W.id,Dt=!0),bi||x!==b){ue.buffers.depth.getReversed()&&b.reversedDepth!==!0&&(b._reversedDepth=!0,b.updateProjectionMatrix()),at.setValue(I,"projectionMatrix",b.projectionMatrix),at.setValue(I,"viewMatrix",b.matrixWorldInverse);let Ct=at.map.cameraPosition;Ct!==void 0&&Ct.setValue(I,fe.setFromMatrixPosition(b.matrixWorld)),_e.logarithmicDepthBuffer&&at.setValue(I,"logDepthBufFC",2/(Math.log(b.far+1)/Math.LN2)),(W.isMeshPhongMaterial||W.isMeshToonMaterial||W.isMeshLambertMaterial||W.isMeshBasicMaterial||W.isMeshStandardMaterial||W.isShaderMaterial)&&at.setValue(I,"isOrthographic",b.isOrthographicCamera===!0),x!==b&&(x=b,Dt=!0,ts=!0)}if(F.isSkinnedMesh){at.setOptional(I,F,"bindMatrix"),at.setOptional(I,F,"bindMatrixInverse");let Et=F.skeleton;Et&&(Et.boneTexture===null&&Et.computeBoneTexture(),at.setValue(I,"boneTexture",Et.boneTexture,Oe))}F.isBatchedMesh&&(at.setOptional(I,F,"batchingTexture"),at.setValue(I,"batchingTexture",F._matricesTexture,Oe),at.setOptional(I,F,"batchingIdTexture"),at.setValue(I,"batchingIdTexture",F._indirectTexture,Oe),at.setOptional(I,F,"batchingColorTexture"),F._colorsTexture!==null&&at.setValue(I,"batchingColorTexture",F._colorsTexture,Oe));let Gt=G.morphAttributes;if((Gt.position!==void 0||Gt.normal!==void 0||Gt.color!==void 0)&&ie.update(F,G,Lt),(Dt||Pe.receiveShadow!==F.receiveShadow)&&(Pe.receiveShadow=F.receiveShadow,at.setValue(I,"receiveShadow",F.receiveShadow)),W.isMeshGouraudMaterial&&W.envMap!==null&&(Ht.envMap.value=ye,Ht.flipEnvMap.value=ye.isCubeTexture&&ye.isRenderTargetTexture===!1?-1:1),W.isMeshStandardMaterial&&W.envMap===null&&N.environment!==null&&(Ht.envMapIntensity.value=N.environmentIntensity),Dt&&(at.setValue(I,"toneMappingExposure",_.toneMappingExposure),Pe.needsLights&&wh(Ht,ts),ne&&W.fog===!0&&ee.refreshFogUniforms(Ht,ne),ee.refreshMaterialUniforms(Ht,W,R,q,h.state.transmissionRenderTarget[b.id]),Zi.upload(I,Gl(Pe),Ht,Oe)),W.isShaderMaterial&&W.uniformsNeedUpdate===!0&&(Zi.upload(I,Gl(Pe),Ht,Oe),W.uniformsNeedUpdate=!1),W.isSpriteMaterial&&at.setValue(I,"center",F.center),at.setValue(I,"modelViewMatrix",F.modelViewMatrix),at.setValue(I,"normalMatrix",F.normalMatrix),at.setValue(I,"modelMatrix",F.matrixWorld),W.isShaderMaterial||W.isRawShaderMaterial){let Et=W.uniformsGroups;for(let Ct=0,na=Et.length;Ct<na;Ct++){let Kn=Et[Ct];ze.update(Kn,Lt),ze.bind(Kn,Lt)}}return Lt}function wh(b,N){b.ambientLightColor.needsUpdate=N,b.lightProbe.needsUpdate=N,b.directionalLights.needsUpdate=N,b.directionalLightShadows.needsUpdate=N,b.pointLights.needsUpdate=N,b.pointLightShadows.needsUpdate=N,b.spotLights.needsUpdate=N,b.spotLightShadows.needsUpdate=N,b.rectAreaLights.needsUpdate=N,b.hemisphereLights.needsUpdate=N}function Eh(b){return b.isMeshLambertMaterial||b.isMeshToonMaterial||b.isMeshPhongMaterial||b.isMeshStandardMaterial||b.isShadowMaterial||b.isShaderMaterial&&b.lights===!0}this.getActiveCubeFace=function(){return A},this.getActiveMipmapLevel=function(){return C},this.getRenderTarget=function(){return D},this.setRenderTargetTextures=function(b,N,G){let W=ge.get(b);W.__autoAllocateDepthBuffer=b.resolveDepthBuffer===!1,W.__autoAllocateDepthBuffer===!1&&(W.__useRenderToTexture=!1),ge.get(b.texture).__webglTexture=N,ge.get(b.depthTexture).__webglTexture=W.__autoAllocateDepthBuffer?void 0:G,W.__hasExternalTextures=!0},this.setRenderTargetFramebuffer=function(b,N){let G=ge.get(b);G.__webglFramebuffer=N,G.__useDefaultFramebuffer=N===void 0};let Th=I.createFramebuffer();this.setRenderTarget=function(b,N=0,G=0){D=b,A=N,C=G;let W=!0,F=null,ne=!1,pe=!1;if(b){let ye=ge.get(b);if(ye.__useDefaultFramebuffer!==void 0)ue.bindFramebuffer(I.FRAMEBUFFER,null),W=!1;else if(ye.__webglFramebuffer===void 0)Oe.setupRenderTarget(b);else if(ye.__hasExternalTextures)Oe.rebindTextures(b,ge.get(b.texture).__webglTexture,ge.get(b.depthTexture).__webglTexture);else if(b.depthBuffer){let Ie=b.depthTexture;if(ye.__boundDepthTexture!==Ie){if(Ie!==null&&ge.has(Ie)&&(b.width!==Ie.image.width||b.height!==Ie.image.height))throw new Error("WebGLRenderTarget: Attached DepthTexture is initialized to the incorrect size.");Oe.setupDepthRenderbuffer(b)}}let De=b.texture;(De.isData3DTexture||De.isDataArrayTexture||De.isCompressedArrayTexture)&&(pe=!0);let Ue=ge.get(b).__webglFramebuffer;b.isWebGLCubeRenderTarget?(Array.isArray(Ue[N])?F=Ue[N][G]:F=Ue[N],ne=!0):b.samples>0&&Oe.useMultisampledRTT(b)===!1?F=ge.get(b).__webglMultisampledFramebuffer:Array.isArray(Ue)?F=Ue[G]:F=Ue,P.copy(b.viewport),O.copy(b.scissor),z=b.scissorTest}else P.copy(ve).multiplyScalar(R).floor(),O.copy(Le).multiplyScalar(R).floor(),z=Xe;if(G!==0&&(F=Th),ue.bindFramebuffer(I.FRAMEBUFFER,F)&&W&&ue.drawBuffers(b,F),ue.viewport(P),ue.scissor(O),ue.setScissorTest(z),ne){let ye=ge.get(b.texture);I.framebufferTexture2D(I.FRAMEBUFFER,I.COLOR_ATTACHMENT0,I.TEXTURE_CUBE_MAP_POSITIVE_X+N,ye.__webglTexture,G)}else if(pe){let ye=N;for(let De=0;De<b.textures.length;De++){let Ue=ge.get(b.textures[De]);I.framebufferTextureLayer(I.FRAMEBUFFER,I.COLOR_ATTACHMENT0+De,Ue.__webglTexture,G,ye)}}else if(b!==null&&G!==0){let ye=ge.get(b.texture);I.framebufferTexture2D(I.FRAMEBUFFER,I.COLOR_ATTACHMENT0,I.TEXTURE_2D,ye.__webglTexture,G)}M=-1},this.readRenderTargetPixels=function(b,N,G,W,F,ne,pe,Se=0){if(!(b&&b.isWebGLRenderTarget)){console.error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");return}let ye=ge.get(b).__webglFramebuffer;if(b.isWebGLCubeRenderTarget&&pe!==void 0&&(ye=ye[pe]),ye){ue.bindFramebuffer(I.FRAMEBUFFER,ye);try{let De=b.textures[Se],Ue=De.format,Ie=De.type;if(!_e.textureFormatReadable(Ue)){console.error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not in RGBA or implementation defined format.");return}if(!_e.textureTypeReadable(Ie)){console.error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not in UnsignedByteType or implementation defined type.");return}N>=0&&N<=b.width-W&&G>=0&&G<=b.height-F&&(b.textures.length>1&&I.readBuffer(I.COLOR_ATTACHMENT0+Se),I.readPixels(N,G,W,F,Ae.convert(Ue),Ae.convert(Ie),ne))}finally{let De=D!==null?ge.get(D).__webglFramebuffer:null;ue.bindFramebuffer(I.FRAMEBUFFER,De)}}},this.readRenderTargetPixelsAsync=async function(b,N,G,W,F,ne,pe,Se=0){if(!(b&&b.isWebGLRenderTarget))throw new Error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");let ye=ge.get(b).__webglFramebuffer;if(b.isWebGLCubeRenderTarget&&pe!==void 0&&(ye=ye[pe]),ye)if(N>=0&&N<=b.width-W&&G>=0&&G<=b.height-F){ue.bindFramebuffer(I.FRAMEBUFFER,ye);let De=b.textures[Se],Ue=De.format,Ie=De.type;if(!_e.textureFormatReadable(Ue))throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in RGBA or implementation defined format.");if(!_e.textureTypeReadable(Ie))throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in UnsignedByteType or implementation defined type.");let Ge=I.createBuffer();I.bindBuffer(I.PIXEL_PACK_BUFFER,Ge),I.bufferData(I.PIXEL_PACK_BUFFER,ne.byteLength,I.STREAM_READ),b.textures.length>1&&I.readBuffer(I.COLOR_ATTACHMENT0+Se),I.readPixels(N,G,W,F,Ae.convert(Ue),Ae.convert(Ie),0);let Ke=D!==null?ge.get(D).__webglFramebuffer:null;ue.bindFramebuffer(I.FRAMEBUFFER,Ke);let ct=I.fenceSync(I.SYNC_GPU_COMMANDS_COMPLETE,0);return I.flush(),await cu(I,ct,4),I.bindBuffer(I.PIXEL_PACK_BUFFER,Ge),I.getBufferSubData(I.PIXEL_PACK_BUFFER,0,ne),I.deleteBuffer(Ge),I.deleteSync(ct),ne}else throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: requested read bounds are out of range.")},this.copyFramebufferToTexture=function(b,N=null,G=0){let W=Math.pow(2,-G),F=Math.floor(b.image.width*W),ne=Math.floor(b.image.height*W),pe=N!==null?N.x:0,Se=N!==null?N.y:0;Oe.setTexture2D(b,0),I.copyTexSubImage2D(I.TEXTURE_2D,G,0,0,pe,Se,F,ne),ue.unbindTexture()};let Ah=I.createFramebuffer(),Ch=I.createFramebuffer();this.copyTextureToTexture=function(b,N,G=null,W=null,F=0,ne=null){ne===null&&(F!==0?(Bi("WebGLRenderer: copyTextureToTexture function signature has changed to support src and dst mipmap levels."),ne=F,F=0):ne=0);let pe,Se,ye,De,Ue,Ie,Ge,Ke,ct,st=b.isCompressedTexture?b.mipmaps[ne]:b.image;if(G!==null)pe=G.max.x-G.min.x,Se=G.max.y-G.min.y,ye=G.isBox3?G.max.z-G.min.z:1,De=G.min.x,Ue=G.min.y,Ie=G.isBox3?G.min.z:0;else{let Gt=Math.pow(2,-F);pe=Math.floor(st.width*Gt),Se=Math.floor(st.height*Gt),b.isDataArrayTexture?ye=st.depth:b.isData3DTexture?ye=Math.floor(st.depth*Gt):ye=1,De=0,Ue=0,Ie=0}W!==null?(Ge=W.x,Ke=W.y,ct=W.z):(Ge=0,Ke=0,ct=0);let Qe=Ae.convert(N.format),Pe=Ae.convert(N.type),ot;N.isData3DTexture?(Oe.setTexture3D(N,0),ot=I.TEXTURE_3D):N.isDataArrayTexture||N.isCompressedArrayTexture?(Oe.setTexture2DArray(N,0),ot=I.TEXTURE_2D_ARRAY):(Oe.setTexture2D(N,0),ot=I.TEXTURE_2D),I.pixelStorei(I.UNPACK_FLIP_Y_WEBGL,N.flipY),I.pixelStorei(I.UNPACK_PREMULTIPLY_ALPHA_WEBGL,N.premultiplyAlpha),I.pixelStorei(I.UNPACK_ALIGNMENT,N.unpackAlignment);let Ye=I.getParameter(I.UNPACK_ROW_LENGTH),Lt=I.getParameter(I.UNPACK_IMAGE_HEIGHT),bi=I.getParameter(I.UNPACK_SKIP_PIXELS),Dt=I.getParameter(I.UNPACK_SKIP_ROWS),ts=I.getParameter(I.UNPACK_SKIP_IMAGES);I.pixelStorei(I.UNPACK_ROW_LENGTH,st.width),I.pixelStorei(I.UNPACK_IMAGE_HEIGHT,st.height),I.pixelStorei(I.UNPACK_SKIP_PIXELS,De),I.pixelStorei(I.UNPACK_SKIP_ROWS,Ue),I.pixelStorei(I.UNPACK_SKIP_IMAGES,Ie);let at=b.isDataArrayTexture||b.isData3DTexture,Ht=N.isDataArrayTexture||N.isData3DTexture;if(b.isDepthTexture){let Gt=ge.get(b),Et=ge.get(N),Ct=ge.get(Gt.__renderTarget),na=ge.get(Et.__renderTarget);ue.bindFramebuffer(I.READ_FRAMEBUFFER,Ct.__webglFramebuffer),ue.bindFramebuffer(I.DRAW_FRAMEBUFFER,na.__webglFramebuffer);for(let Kn=0;Kn<ye;Kn++)at&&(I.framebufferTextureLayer(I.READ_FRAMEBUFFER,I.COLOR_ATTACHMENT0,ge.get(b).__webglTexture,F,Ie+Kn),I.framebufferTextureLayer(I.DRAW_FRAMEBUFFER,I.COLOR_ATTACHMENT0,ge.get(N).__webglTexture,ne,ct+Kn)),I.blitFramebuffer(De,Ue,pe,Se,Ge,Ke,pe,Se,I.DEPTH_BUFFER_BIT,I.NEAREST);ue.bindFramebuffer(I.READ_FRAMEBUFFER,null),ue.bindFramebuffer(I.DRAW_FRAMEBUFFER,null)}else if(F!==0||b.isRenderTargetTexture||ge.has(b)){let Gt=ge.get(b),Et=ge.get(N);ue.bindFramebuffer(I.READ_FRAMEBUFFER,Ah),ue.bindFramebuffer(I.DRAW_FRAMEBUFFER,Ch);for(let Ct=0;Ct<ye;Ct++)at?I.framebufferTextureLayer(I.READ_FRAMEBUFFER,I.COLOR_ATTACHMENT0,Gt.__webglTexture,F,Ie+Ct):I.framebufferTexture2D(I.READ_FRAMEBUFFER,I.COLOR_ATTACHMENT0,I.TEXTURE_2D,Gt.__webglTexture,F),Ht?I.framebufferTextureLayer(I.DRAW_FRAMEBUFFER,I.COLOR_ATTACHMENT0,Et.__webglTexture,ne,ct+Ct):I.framebufferTexture2D(I.DRAW_FRAMEBUFFER,I.COLOR_ATTACHMENT0,I.TEXTURE_2D,Et.__webglTexture,ne),F!==0?I.blitFramebuffer(De,Ue,pe,Se,Ge,Ke,pe,Se,I.COLOR_BUFFER_BIT,I.NEAREST):Ht?I.copyTexSubImage3D(ot,ne,Ge,Ke,ct+Ct,De,Ue,pe,Se):I.copyTexSubImage2D(ot,ne,Ge,Ke,De,Ue,pe,Se);ue.bindFramebuffer(I.READ_FRAMEBUFFER,null),ue.bindFramebuffer(I.DRAW_FRAMEBUFFER,null)}else Ht?b.isDataTexture||b.isData3DTexture?I.texSubImage3D(ot,ne,Ge,Ke,ct,pe,Se,ye,Qe,Pe,st.data):N.isCompressedArrayTexture?I.compressedTexSubImage3D(ot,ne,Ge,Ke,ct,pe,Se,ye,Qe,st.data):I.texSubImage3D(ot,ne,Ge,Ke,ct,pe,Se,ye,Qe,Pe,st):b.isDataTexture?I.texSubImage2D(I.TEXTURE_2D,ne,Ge,Ke,pe,Se,Qe,Pe,st.data):b.isCompressedTexture?I.compressedTexSubImage2D(I.TEXTURE_2D,ne,Ge,Ke,st.width,st.height,Qe,st.data):I.texSubImage2D(I.TEXTURE_2D,ne,Ge,Ke,pe,Se,Qe,Pe,st);I.pixelStorei(I.UNPACK_ROW_LENGTH,Ye),I.pixelStorei(I.UNPACK_IMAGE_HEIGHT,Lt),I.pixelStorei(I.UNPACK_SKIP_PIXELS,bi),I.pixelStorei(I.UNPACK_SKIP_ROWS,Dt),I.pixelStorei(I.UNPACK_SKIP_IMAGES,ts),ne===0&&N.generateMipmaps&&I.generateMipmap(ot),ue.unbindTexture()},this.initRenderTarget=function(b){ge.get(b).__webglFramebuffer===void 0&&Oe.setupRenderTarget(b)},this.initTexture=function(b){b.isCubeTexture?Oe.setTextureCube(b,0):b.isData3DTexture?Oe.setTexture3D(b,0):b.isDataArrayTexture||b.isCompressedArrayTexture?Oe.setTexture2DArray(b,0):Oe.setTexture2D(b,0),ue.unbindTexture()},this.resetState=function(){A=0,C=0,D=null,ue.reset(),de.reset()}}get coordinateSystem(){return Qt}get outputColorSpace(){return this._outputColorSpace}set outputColorSpace(e){this._outputColorSpace=e;let t=this.getContext();t.drawingBufferColorSpace=je._getDrawingBufferColorSpace(e),t.unpackColorSpace=je._getUnpackColorSpace()}};var Yt=Math.PI*2,It=new He("#31dfff"),gi=new He("#bcefff"),xl=new He("#ff9522"),jn=new He("#338cef"),wt=(n,e,t)=>[n*Math.cos(e),n*Math.sin(e),t],vi=class{positions=[];colours=[];line(e,t,i,s=1){this.positions.push(...e,...t);for(let r=0;r<2;r++)this.colours.push(i.r*s,i.g*s,i.b*s)}arc(e,t,i,s,r=0,o=Yt){let a=Math.max(2,Math.ceil(o*Math.sqrt(e)*3.2)),l=wt(e,r,t);for(let c=1;c<=a;c++){let u=wt(e,r+o*c/a,t);this.line(l,u,i,s),l=u}}band(e,t,i,s,r,o,a){for(let l=0;l<i;l+=.26)this.arc(e+l,t,s,r,o,a)}mesh(e){let t=new tn;return t.setAttribute("position",new Tt(this.positions,3)),t.setAttribute("color",new Tt(this.colours,3)),new Ss(t,e)}};function Jg(){let n=new vi,e=[[48,5],[48,12],[52,16],[67,16],[70,13],[70,-4],[65,-9],[53,-9],[48,-4],[48,5]];for(let t=0;t<12;t++){let i=Yt*t/12,s=.153;for(let o=-7;o<=7;o++){let a=i+s*o/7;for(let l=1;l<e.length;l++){let[c,u]=e[l-1],[f,p]=e[l],m=u+p>20;n.line(wt(c,a,u),wt(f,a+.006,p),m?Math.abs(o)===7?gi:It:jn,m?.46:.095)}}for(let[o,a]of e)n.arc(o,a,It,a>0?.2:.04,i-s,s*2);n.band(51,16,1.3,gi,.6,i-s,s*2),n.band(64,16,.9,It,.38,i-s,s*2);let r=i+Yt/24;n.band(56,1,2,t%3===1?xl:jn,.52,r-.052,.104);for(let o of[-.066,.066])n.line(wt(45,r+o,6),wt(76,r+o,1),It,.28)}for(let t=0;t<3;t++)n.arc(47,-6+t*5,It,.34),n.arc(72,-8+t*6,jn,.34);return n}function $g(){let n=new vi;for(let e of[74,77,83,90,91])n.arc(e,-2,It,.25);for(let e=0;e<240;e++){let t=Yt*e/240,i=e%10===0;n.line(wt(78,t,0),wt(i?85:80,t,0),i?gi:It,i?.62:.26),i&&n.line(wt(88,t,1),wt(87,t-.04,-13),jn,.4)}for(let e=0;e<8;e++){let t=Yt*e/8;n.band(86,1,1,It,.45,t+.05,.55),n.arc(87,-13,jn,.45,t,.6),n.arc(94,1,It,.19,t+.08,.68),n.band(86,1,2,e%2?It:xl,.72,t+.625,.072)}return n}function Kg(){let n=new vi;for(let e of[23,26,32,35,39,43])n.arc(e,9,It,.7);n.arc(37,-7,jn,.5);for(let e=0;e<120;e++){let t=Yt*e/120;n.line(wt(38,t,9),wt(44,t+.035,5),It,e%10===0?1:.46),n.line(wt(37,t,-7),wt(31,t+.18,10),jn,.12)}for(let e=0;e<6;e++){let t=Yt*e/6;n.band(28,11,2.1,gi,.6,t,.75),n.band(28,11,2.1,e%3===0?xl:It,.57,t+.8,.115)}return n}function Qg(){let n=new vi,e=(t,i)=>wt(17*Math.cos(t),i,17*Math.sin(t));for(let t=-6;t<=6;t++){let i=t*Math.PI/14;n.arc(17*Math.cos(i),17*Math.sin(i),It,.5);for(let s=0;s<24;s++){let r=Yt*(s+t*.5)/24;for(let o of[-1,1])n.line(e(i,r),e(i+Math.PI/14,r+o*Yt/48),gi,.36)}}return n.band(19,0,1.3,gi,.68,0,Yt),n}function e0(){let n=new vi;for(let e=0;e<3;e++){let t=Yt*e/3;for(let i of[0,.8]){let s=o=>wt(20.8+i+1.65*Math.cos(3*o+t),o,6.7*Math.sin(3*o+t)),r=s(0);for(let o=1;o<=144;o++){let a=Yt*o/144,l=s(a);n.line(r,l,i?jn:gi,(i?.16:.38)*(1+.7*Math.sin(2*a+t))),r=l}}}return n}function Vu(n){let e=n.getContext("webgl2",{alpha:!0,antialias:!0,powerPreference:"low-power"});if(!e)throw new Error("WebGL2 unavailable");let t;try{return t=new Fo({canvas:n,context:e,alpha:!0,antialias:!0}),t.debug.onShaderError=()=>{throw new Error("Shader compilation failed")},t0(t)}catch(i){throw t?.dispose(),e.isContextLost()||e.getExtension("WEBGL_lose_context")?.loseContext(),i}}function t0(n){let e=new xs,t=new St(36,1,180,530);t.position.z=360;let i=new Hi({transparent:!0,vertexColors:!0,depthWrite:!1,blending:As,toneMapped:!1}),s=new xn,r=Jg().mesh(i),o=$g().mesh(i),a=Kg().mesh(i),l=Qg().mesh(i),c=i.clone(),u=e0().mesh(c),f=[r,o,a,l,u];return s.add(...f),e.add(s),{resize(p,m){let g=Math.min(1280,Math.max(1,Math.round(p*m)));n.setSize(g,g,!1)},draw(p,m,g){let v=p.spin,d=m.depth,h=m.glow?m.intensity:0,S=p.disturbance(m.ripple),w=p.energy(m.ripple);u.visible=h>0&&p.quality>.53,u.visible&&(u.rotation.set(-.15+w*.054,.16+S*.054,-.34*v),u.scale.setScalar(1+.025*w),u.position.z=9*d+2*S,c.color.setHex(g?26246:15334143),c.opacity=Math.min(1,h*(.58+.11*w)*p.quality)),o.position.z=-7*d+w,r.position.z=.75*w,r.scale.setScalar(1+.002*S),a.position.z=4*d-1.8*S,l.position.z=10*d+3.2*S,l.scale.set(1+.022*S,1+.024*S,1+.036*w),a.scale.setScalar(1-.004*S),o.rotation.y=.025*d*Math.cos(v*.6),a.rotation.x=.018*S,i.color.setHex(g?22898:16777215),s.rotation.x=.21+.09*Math.sin(v*.32),s.rotation.y=-.17+.11*Math.sin(v*.25),r.rotation.z=v*.028,o.rotation.z=-v*.084,a.rotation.z=v*.17,l.rotation.set(.7+.02*S,v*.29,.16-.035*w),i.opacity=Math.min(1,.46+(.38+.028*S)*h),n.render(e,t)},dispose(){for(let p of f)p.geometry.dispose();i.dispose(),c.dispose(),n.dispose(),n.getContext().isContextLost()||n.forceContextLoss()}}}var bl={position:"absolute",inset:0,width:"100%",height:"100%",pointerEvents:"none"},Sl="全息画布不可用，请检查浏览器或桌面端的图形设置。",n0="三维反应堆不可用，已切换到二维仪表。关闭再开启三维可重试。",Hu=["pointerdown","pointermove","wheel","keydown"];function i0(n,e,t,i){let{settings:s,scan:r,onFailure:o,onDegrade:a}=i,l=!!i.streaming,c=!!i.overlay,u=c&&!!i.light,f=null,p=null,m=[],g={w:0,h:0,side:0,cx:0,cy:0,floating:c,light:u},v=c?null:n.parentElement?.querySelector("[data-jv-zone]"),d=null,h=null,S=!1,w=1,_=1,T,A,C=new Ws,D=-1/0,M=!0,x=!0,P=!1,O=!1,z=document.hasFocus(),V=new Gs,X=window.matchMedia("(prefers-reduced-motion: reduce)"),U=new ResizeObserver(J);function q(){if(!h)return;h.removeEventListener("webglcontextlost",Le),h.remove(),h=null;let ce=d;d=null;try{ce?.dispose()}catch{}}function R(){T!==void 0&&cancelAnimationFrame(T),A!==void 0&&window.clearTimeout(A),T=A=void 0}function j(){if(!O){O=!0,R(),U.disconnect(),window.removeEventListener("resize",J),window.removeEventListener("blur",be),window.removeEventListener("focus",Fe);for(let ce of Hu)window.removeEventListener(ce,fe,!0);document.removeEventListener("visibilitychange",pt),X.removeEventListener("change",I),e.removeEventListener("contextlost",Le),t.removeEventListener("contextlost",Le),q(),e.width=t.width=1,f=p=null}}function re(ce){O||(j(),o(ce))}function ve(){if(!(O||S)){S=!0,q(),M=!0,n.dataset.jvRenderer="2d";try{a?.(n0)}catch{}}}function Le(ce){if(ce.type!=="webglcontextlost")return re(Sl);ve(),H()}function Xe(){h=document.createElement("canvas"),h.style.cssText="position:absolute;left:50%;top:50%;transform:translate(-50%,-50%);pointer-events:none",h.addEventListener("webglcontextlost",Le),d=Vu(h),n.insertBefore(h,t),n.dataset.jvRenderer="webgl"}function Ee(){let ce=n.clientWidth,_e=n.clientHeight,ue=c?void 0:v?.getBoundingClientRect(),qe=ue&&ue.height>0&&ue.height<_e&&ue.width>0,ge=qe?ue.left+ue.width/2:ce/2,Oe=qe?ue.height/2:_e/2,it=qe?Math.min(ue.height*.87,ue.width*.65):Math.min(_e*.68,ce*.65);if(g={w:ce,h:_e,side:it,cx:ge,cy:Oe,floating:c,light:u},!ce||!_e)return;let tt=Math.min(1.5,Math.sqrt(33e5/(ce*_e)),4096/Math.max(ce,_e));if(e.style.opacity=t.style.opacity=c&&ce<660?"0.38":"1",f??=e.getContext("2d",{alpha:!0}),p??=t.getContext("2d"),!f||!p)return re(Sl);for(let[E,y]of[[e,f],[t,p]]){let B=E===e?tt:Math.min(1,tt),Z=E===t&&!s.effects;E.width=Z?1:Math.max(1,Math.round(ce*B)),E.height=Z?1:Math.max(1,Math.round(_e*B)),y.setTransform(B,0,0,B,0,0)}if(s.effects&&s.reactor&&!S)try{d||Xe(),d&&h&&(h.style.left=ge+"px",h.style.top=Oe+"px",h.style.width=h.style.height=it+"px",h.style.opacity=c?u?"0.055":"0.085":"1",w=c?Math.min(1,tt):tt,_=V.quality,d.resize(it,w*Math.sqrt(_)))}catch{ve()}x=!1,M=!0}function ae(){A=void 0,!(O||document.hidden||!z&&P||T!==void 0)&&(T=requestAnimationFrame(et))}function H(){M=!0,R(),ae()}function J(){x=!0,H()}function fe(){z&&s.adaptive&&V.activity(performance.now())&&(R(),ae())}function Ce(){R(),V.pause(),D=-1/0}function be(){z=!1,Ce(),P||ae()}function Fe(){z=!0,Ce(),V.activity(performance.now()),H()}function pt(){document.hidden?Ce():document.hasFocus()?Fe():be()}function I(){Ce(),H()}function et(ce){if(T=void 0,!(O||document.hidden||!z&&P))try{if(x&&Ee(),O||!g.w||!g.h||!f||!p)return;let _e=z&&s.effects&&s.motion&&!X.matches,ue=V.tick(ce,s,M);if(ue!==null){if(_e?C.advance(ue,s,l,V.quality):D=-1/0,d&&(M||s.spin>0||s.pulse&&s.ripple))try{_!==V.quality&&(_=V.quality,d.resize(g.side,w*Math.sqrt(_))),d.draw(C,s,u)}catch{ve()}M&&(m=$l(f,g,s,S),M=!1),s.effects&&Kl(p,g,s,m,C,(C.time-D)*s.scanSpeed/.95,S),P=!0}let qe=(d||S)&&(s.spin||Xs(g,s)||(!c&&s.glow||s.ripple)&&s.pulse)||s.scanlines||s.particles&&s.density&&s.drift||s.grid&&s.flow||(C.time-D)*s.scanSpeed<=.95;if(!_e||!qe){V.pause();return}let ge=V.sleep(performance.now());ge>=8?A=window.setTimeout(ae,ge):ae()}catch{re(Sl)}}U.observe(n),v&&U.observe(v),window.addEventListener("resize",J),window.addEventListener("blur",be),window.addEventListener("focus",Fe);for(let ce of Hu)window.addEventListener(ce,fe,{capture:!0,passive:!0});return document.addEventListener("visibilitychange",pt),X.addEventListener("change",I),e.addEventListener("contextlost",Le),t.addEventListener("contextlost",Le),ae(),{update(ce){if(O)return;let _e=s;s=ce.settings,o=ce.onFailure,a=ce.onDegrade;let ue=_e.effects&&_e.reactor,qe=s.effects&&s.reactor;ue&&!qe&&(q(),S=!1,delete n.dataset.jvRenderer);let ge=c!==!!ce.overlay||u!==(!!ce.overlay&&!!ce.light);c=!!ce.overlay,u=c&&!!ce.light;let Oe=l!==!!ce.streaming;l=!!ce.streaming;let it=r!==ce.scan;(it||Oe)&&z&&!document.hidden&&s.effects&&(it&&(D=C.time),fe(),R(),ae()),r=ce.scan,ge||qe!==ue||s.effects!==_e.effects?J():_e!==s&&H()},dispose:j}}function s0(n){let e=(0,Vt.useRef)(null),t=(0,Vt.useRef)(null),i=(0,Vt.useRef)(null),s=(0,Vt.useRef)(void 0);return(0,Vt.useLayoutEffect)(()=>{let r=i0(e.current,t.current,i.current,n);return s.current=r,()=>{r.dispose(),s.current=void 0}},[]),(0,Vt.useLayoutEffect)(()=>s.current?.update(n),[n.settings,n.scan,n.onFailure,n.onDegrade,n.overlay,n.light,n.streaming]),Vt.default.createElement("div",{"aria-hidden":"true","data-jarvis-hud":"",ref:e,style:{...bl,position:n.overlay?"fixed":"absolute",overflow:"hidden",background:n.overlay?"transparent":"#030711",contain:"strict"}},Vt.default.createElement("canvas",{ref:t,style:bl}),Vt.default.createElement("canvas",{ref:i,style:bl}))}function Gu(n){return n.settings.enabled&&n.settings.hud?Vt.default.createElement(s0,{...n}):null}var Q=Si(require("react"),1);var Bo={wake:["A01","唤醒已确认"],command:["C01","指令已接收"],speak:["V01","开始播报"],interrupt:["V02","播报已中断"],report:["R01","模拟状态已更新"],fault:["F01","语音暂不可用"],scan:["S01","模拟扫描已启动"],flat:["G01","切换二维显示"],mute:["V03","已静音"],unmute:["V04","播报已恢复"]};function Wu(n,e,t=new Date){if(!Object.hasOwn(Bo,e))return n;let i=t.toTimeString().slice(0,8);return n[0]?.time===i&&n[0].kind===e?n:[{kind:e,time:i,id:1+(n[0]?.id??0)},...n.slice(0,31)]}function ko(n,e=Date.now()){let t=typeof matchMedia=="function"&&matchMedia("(prefers-reduced-motion: reduce)").matches;return!n.effects||!n.motion||t?64:Math.floor(e/1e3*n.speed*n.scanSpeed%100)}var Ho=require("react");var wl=["console","instruments","journal"],Ml="dsh.jarvis.layout.v1",zo=n=>Math.max(0,Math.min(1,n));function r0(n){let e={};try{let t=JSON.parse(n||"{}");for(let i of wl){let s=t?.[i];Number.isFinite(s?.x)&&Number.isFinite(s?.y)&&(e[i]={x:zo(s.x),y:zo(s.y)})}}catch{}return e}function Xu(n){try{return r0((n??localStorage).getItem(Ml))}catch{return{}}}function Fs(n,e){try{Object.keys(n).length?(e??localStorage).setItem(Ml,JSON.stringify(n)):(e??localStorage).removeItem(Ml)}catch{}}function qu(n,e,t){return{x:zo(n.x/Math.max(1,t.width-e.width)),y:zo(n.y/Math.max(1,t.height-e.height))}}function o0(n,e,t=8){return n.x<e.x+e.width+t&&n.x+n.width+t>e.x&&n.y<e.y+e.height+t&&n.y+n.height+t>e.y}function El(n,e,t,i,s){let r=t.width-e.width,o=t.height-e.height,a=Math.min(62,Math.max(8,o-8));if(r<16||o<16||e.width<1||e.height<1)return;let l=Math.min(r-8,Math.max(8,s?s.x*r:r-22)),c=Math.min(o-8,Math.max(a,s?s.y*o:n==="console"?78:n==="instruments"?355:570)),u=(_,T)=>({x:_,y:T,...e}),f=_=>!i.some(T=>o0(_,T)),p=u(l,c);if(f(p))return p;let m=new Set([l,8,r-8]),g=new Set([c,a,o-8]);for(let _ of i.slice(0,64)){for(let T of[_.x-e.width-8,_.x+_.width+8])T>=8&&T<=r-8&&m.add(T);for(let T of[_.y-e.height-8,_.y+_.height+8])T>=a&&T<=o-8&&g.add(T)}let v=_=>(T,A)=>Math.abs(T-_)-Math.abs(A-_),d=[...m].sort(v(l)).slice(0,32),h=[...g].sort(v(c)).slice(0,32),S,w=1/0;for(let _ of d)for(let T of h){let A=(_-l)**2+(T-c)**2;if(A>=w)break;let C=u(_,T);f(C)&&(S=C,w=A)}return S}function ju(n,e,t,i,s){if(!i)return n;let r=[8,t.width-e.width-8],o=[62,t.height-e.height-8];s&&(r.push(s.x,s.x+s.width-e.width,s.x-e.width-8,s.x+s.width+8),o.push(s.y,s.y+s.height-e.height,s.y-e.height-8,s.y+s.height+8));function a(l,c){let u=c.reduce((f,p)=>Math.abs(p-l)<Math.abs(f-l)?p:f);return Math.abs(l-u)<=i?u:l}return{x:a(n.x,r),y:a(n.y,o)}}function Tl(n){let e=[],t=0,i=0;for(let s of n)e.push(t),t+=s.height+8,i=Math.max(i,s.width);return{size:{width:i,height:Math.max(0,t-8)},offsets:e}}var Al='[role="dialog"],[role="alertdialog"],[aria-modal="true"],dialog[open],[role="menu"],[role="listbox"]'+(typeof CSS<"u"&&CSS.supports("selector(:popover-open)")?",[popover]:popover-open":"");function Cn(n){return[...document.querySelectorAll(Al)].some(e=>!n?.contains(e)&&!!Yu(e))}var a0="iframe,[contenteditable]:not([contenteditable=false]),[data-composer-card],[data-composer-seat] [contenteditable=true],input:not([type=hidden]),textarea,select,button,a[href],[role=button],[role=textbox],[role=menuitem],[data-approval]",Vo=()=>({width:innerWidth,height:innerHeight});function Yu(n){let{x:e,y:t,width:i,height:s}=n.getBoundingClientRect();if(!(!i||!s||e+i<=0||t+s<=0||e>=innerWidth||t>=innerHeight)&&getComputedStyle(n).visibility==="visible")return{x:e,y:t,width:i,height:s}}function Zu(n,e,t,i){let s=(0,Ho.useRef)(null);return(0,Ho.useLayoutEffect)(()=>{if(!s.current||!e)return;let r=s.current,o=Xu(n.storage),a=0,l=0,c=0,u,f=!1,p=new ResizeObserver(()=>d(!0)),m=new Set;function g(){try{v()}catch{n.fallback("窗口布局不可用，已恢复原生界面。")}}function v(){if(a=0,c=performance.now(),!r.isConnected)return;let U=r.querySelectorAll("[data-jv-panel]"),q=new Set([...U,...document.querySelectorAll("[data-composer-card]")]);for(let ae of m)q.has(ae)||(p.unobserve(ae),m.delete(ae));for(let ae of q)m.has(ae)||(p.observe(ae),m.add(ae));let R=Cn(r)||n.web&&n.snapshot().quick,j=[];if(!R)for(let ae of document.querySelectorAll(a0)){if(!n.web&&ae.closest(".jv"))continue;let H=Yu(ae);H&&j.push(H)}let re=Array.from(U,ae=>ae.getBoundingClientRect()),{size:ve,offsets:Le}=Tl(re),Xe=U[0]?.dataset.jvPanel,Ee=!R&&i&&U.length>1?El(Xe,ve,Vo(),j,o[Xe]):void 0;for(let[ae,H]of U.entries()){let J=H.dataset.jvPanel,{width:fe,height:Ce}=re[ae],be={width:fe,height:Ce},Fe=R?void 0:Ee?{...be,x:Ee.x,y:Ee.y+Le[ae]}:El(J,be,Vo(),j,o[J]);if(H.style.visibility=Fe?"visible":"hidden",H.toggleAttribute("inert",!Fe),!Fe){J==="console"&&["starting","listening","wake","confirm","speaking"].includes(n.snapshot().voice.phase)&&(!n.scope.querySelector(".jv-settings")||!["starting","speaking"].includes(n.snapshot().voice.phase))&&n.stop();continue}H.style.left=Fe.x+"px",H.style.top=Fe.y+"px",H.style.right="auto",j.push(Fe)}}function d(U=!1){if(a||document.hidden)return;let q=U?0:110-(performance.now()-c);q<=0?(clearTimeout(l),l=0,a=requestAnimationFrame(g)):l||(l=window.setTimeout(()=>{l=0,d(!0)},q))}let h=new MutationObserver(U=>{U.some(q=>q.target===r||!(q.target instanceof Element&&q.target.closest(".jv"))&&(q.type==="attributes"||[...q.addedNodes,...q.removedNodes].some(R=>R instanceof Element)))&&d()});h.observe(document.body,{subtree:!0,childList:!0,attributes:!0,attributeFilter:["open","hidden","aria-expanded","aria-hidden","role"]}),n.web&&h.observe(r,{childList:!0});function S(U){let q=U.target instanceof Element?U.target.closest(".jv-grip"):null,R=q?.closest("[data-jv-panel]");if(q&&R)return{g:q,panel:R,id:R.dataset.jvPanel}}function w(U){let q=S(U);if(!q||!U.isPrimary||U.button!==0||u)return;let R=i?r.querySelector("[data-jv-panel]:not([inert])")??q.panel:q.panel,j=R.getBoundingClientRect();r.dataset.dragging="true",q.g.setPointerCapture(U.pointerId),u={id:R.dataset.jvPanel,pointer:U.pointerId,dx:U.clientX-j.x,dy:U.clientY-j.y,startX:U.clientX,startY:U.clientY}}function _(U){if(!u||u.pointer!==U.pointerId||!f&&Math.hypot(U.clientX-u.startX,U.clientY-u.startY)<3)return;let q=r.querySelector('[data-jv-panel="'+u.id+'"]');if(!q)return;let j=r.querySelector('[data-jv-panel]:not([data-jv-panel="'+u.id+'"]):not([inert])')?.getBoundingClientRect(),re=i?Tl(Array.from(r.querySelectorAll("[data-jv-panel]:not([inert])"),Le=>Le.getBoundingClientRect())).size:q.getBoundingClientRect(),ve=ju({x:U.clientX-u.dx,y:U.clientY-u.dy},re,Vo(),n.snapshot().settings.snap,i?void 0:j);o[u.id]=qu(ve,re,Vo()),f=!0,d(!0)}function T(U){!u||u.pointer!==U.pointerId||(f&&Fs(o,n.storage),f=!1,u=void 0,delete r.dataset.dragging)}function A(U){let q=S(U);if(q){if(delete o[q.id],i)for(let R of wl)delete o[R];Fs(o,n.storage),d(!0)}}function C(){d(!0)}function D(){d(!0)}let M=new AbortController,x={signal:M.signal};r.addEventListener("pointerdown",w,x),r.addEventListener("pointermove",_,x),r.addEventListener("lostpointercapture",T,x),r.addEventListener("dblclick",A,x);let P=n.subscribe(()=>{n.web&&n.snapshot().quick!==O&&(O=n.snapshot().quick,d(!0))}),O=n.snapshot().quick;window.addEventListener("resize",C,x),window.addEventListener("scroll",D,{...x,capture:!0,passive:!0}),window.addEventListener("focus",C,x),document.addEventListener("visibilitychange",C,x),document.addEventListener("toggle",C,{...x,capture:!0});function z(U){U.target instanceof Element&&!U.target.closest(".jv")&&(U.target.closest(Al)||U.target.querySelector(Al)||r.querySelector("[inert]"))&&d(!0)}for(let U of["transitionend","transitioncancel","animationend","animationcancel"])document.addEventListener(U,z,{...x,capture:!0});let V=()=>{clearTimeout(X),X=window.setTimeout(C,460)},X=0;return window.addEventListener("resize",V,x),V(),g(),()=>{clearTimeout(X),delete r.dataset.dragging,P(),M.abort(),p.disconnect(),h.disconnect(),cancelAnimationFrame(a),clearTimeout(l)}},[n,e,t,i]),s}var yt=Si(require("react"),1),l0={localReply:["启用本地简短应答？","唤醒、指令和模拟报告可使用本机音色或已授权的本地适配器播报。旁人可能听到。单独说唤醒词后，播完短答会再打开一次本地麦克风接收指令。不会为应答自动改用云端音色。"],cloudAsr:["允许云端识别？","本地识别不可用时，普通听写的音频可能传给浏览器的识别服务商，服务商可能留存录音。唤醒始终限本地。"],cloudTts:["允许云端播报？","使用远程系统音色时，试听文本或助手回复正文可能传给语音服务商。若同时启用自动朗读，新回复或尚未完成的分句也可能被发送。"],bargeIn:["允许说话打断？","每次朗读时会短暂使用麦克风检测音量，包括自动朗读。检测在本机完成，可能被环境声触发。结束后停止采集。打断后继续听写需另行授权。"],pageAccess:["允许适配当前聊天页面？","仅在这个页面观察新消息的角色和状态。只有开启朗读才提取新助手正文。可在核对后填入草稿或操作原生按钮。网站能看到填入的内容，可能自动保存或联网。关闭适配、切换地址或卸载后失效。"],streamRead:["边生成边朗读？","分句可能不完整，后续修订无法撤回已经发出的声音。若另行授权云端音色，生成中的正文片段也可能发给服务商。"],listenAfterBreak:["打断后开始本地听写？","检测到足够大的声音会中止播报，随即新开一次限时本地识别。请在提示后说出指令。环境噪音也可能误触发。听写不使用云端且需核对后再提交。"],fill:["填入当前网页？","确认后会将核对过的文字放入当前网页的空输入框。网页可能立即保存、处理或上传草稿。扩展不会自动按发送。"],sendDraft:["发送页面上现有的草稿？","请先在原页面核对文字、附件和当前会话。确认后将点击宿主的发送按钮，可能调用在线模型、工具或其他服务。"],clear:["打开空白对话？","只尝试操作当前网站或 DSH 的新建会话控件。会离开当前页面，旧记录会保留。如有未保存内容请取消。"],autoRead:["自动朗读新回复？","插件会处理新回复的助手正文，周围的人可能听到内容。若另行允许云端音色，正文可能传给语音服务商。"],autoSend:["跳过发送确认？","普通识别结果将直接交给 DSH，可能发送到远程模型并触发工具。误识别的旁人说话也可能被提交。"],bridge:["使用外部合成适配器？","适配器会收到朗读文本。插件无法核实它是否在本机推理或记录数据。仅在你已确认该提供方可信时继续。"],install:["下载语言包？","浏览器可能连接语言包服务并传出语言选择、IP 地址等请求信息。拒绝下载不会开启云端识别。"],send:["交给当前 DSH 会话？","核对过的语音文本将由 DSH 处理。若使用远程主机或在线模型，文本可能离开本机，也可能触发工具。"]};function Cl({item:n,close:e}){let t=(0,yt.useRef)(null),i=(0,yt.useRef)(location.href),[s,r]=l0[n.risk];return(0,yt.useLayoutEffect)(()=>{let o=t.current;if(typeof o.showModal!="function"){e();return}return o.showModal(),window.addEventListener("blur",e),()=>{window.removeEventListener("blur",e),o.close()}},[n.risk]),yt.default.createElement("dialog",{className:"jv jv-notice","aria-label":s,ref:t,onCancel:e},yt.default.createElement("small",null,"J.A.R.V.I.S.　/　隐私确认"),yt.default.createElement("h3",null,s),yt.default.createElement("p",null,r),yt.default.createElement("p",null,["install","send","sendDraft","clear","fill"].includes(n.risk)?"仅执行这一次。":n.risk==="pageAccess"?"仅授权当前页面。":"仅对当前窗口的本次启用生效，关闭语音或刷新后失效。"),yt.default.createElement("footer",null,yt.default.createElement("button",{type:"button",autoFocus:!0,onClick:e},"取消"),yt.default.createElement("button",{type:"button",onClick:o=>{!o.isTrusted||document.hidden||!document.hasFocus()||(t.current?.close(),i.current===location.href&&n.accept(),e())}},"我已了解，继续")))}function Go(n=!0){let[e,t]=(0,yt.useState)();return(0,yt.useLayoutEffect)(()=>{n||t(void 0)},[n]),{ask:(s,r)=>t({risk:s,accept:r}),dialog:e?yt.default.createElement(Cl,{item:e,close:()=>t(void 0)}):null}}var Yn={systemVoice:"",localReply:!1,streamRead:!1,listenAfterBreak:!1,voice:!1,bargeIn:!1,cloudAsr:!1,cloudTts:!1,autoSend:!1,autoRead:!1},_i={scanEcho:.8,interference:.35,panelDuration:230,depth:1,ripple:1,focusGlow:1,streamBoost:1,effects:!0,grid:!0,particles:!0,scanlines:!0,glow:!0,reactor:!0,motion:!0,hover:!0,click:!0,replyScan:!0,stream:!0,simulatedMeters:!0,spin:.74,drift:1,flow:1,pulse:.78,interactionSpeed:1,intensity:.74,density:42,scanSpeed:.85,opacity:.82,speed:1,fps:60},Xo={..._i,scanEcho:1.25,interference:.65,panelDuration:280,depth:1.65,ripple:1.45,focusGlow:1.32,streamBoost:1.65,spin:1.24,drift:1.25,flow:1.55,pulse:1.14,intensity:1.18,density:95,scanSpeed:1.1},qo={..._i,scanEcho:0,interference:0,panelDuration:0,effects:!1,reactor:!1,particles:!1,glow:!1,scanlines:!1,hover:!1,click:!1,replyScan:!1,stream:!1,motion:!1,fps:30},Rl={rate:.95,pitch:.9,pause:120,rateEn:.9,pitchEn:.85,pauseEn:150,adaptiveVolume:!0,volume:.8},yi=["hudKey","speakKey","wakeKey","muteKey"],Os={..._i,...Yn,journal:!1,journalFolded:!1,muted:!1,cueStyle:"soft",pageAccess:!1,snap:14,grouped:!1,ghost:!1,vad:!0,vadThreshold:.055,vadSilence:950,enabled:!0,hud:!0,panel:!0,adaptive:!0,diagnostics:!1,instrumentsFolded:!1,sound:!0,wakeSensitivity:.5,noiseSuppression:!0,collapsed:!1,language:"zh-CN",...Rl,tts:"system",hudKey:"Alt+Shift+H",speakKey:"Alt+Shift+J",wakeKey:"Alt+Shift+W",muteKey:"Alt+Shift+M"},Wo={panelDuration:[0,600,10],scanEcho:[0,2,.05],interference:[0,2,.05],rateEn:[.5,2,.05],pitch:[.5,1.5,.05],pitchEn:[.5,1.5,.05],pause:[0,800,10],pauseEn:[0,800,10],depth:[0,2,.05],ripple:[0,2,.05],focusGlow:[0,2,.05],streamBoost:[0,2,.05],snap:[0,40,1],vadThreshold:[.01,.2,.005],vadSilence:[400,2500,50],wakeSensitivity:[0,1,.01],spin:[0,2,.05],drift:[0,2,.05],flow:[0,2,.05],pulse:[0,2,.05],interactionSpeed:[.25,2,.05],intensity:[0,1.5,.01],density:[0,120,1],scanSpeed:[.2,3,.05],opacity:[.4,1,.01],speed:[.2,2,.05],rate:[.5,2,.05],volume:[0,1,.01]},Bs="dsh.jarvis.visual.v1",Ju=["panelDuration","journal","journalFolded","scanEcho","interference","cueStyle","muted","rateEn","pitch","pitchEn","pause","pauseEn","adaptiveVolume","wakeKey","muteKey","snap","grouped","ghost","depth","ripple","focusGlow","streamBoost","vad","vadThreshold","vadSilence","enabled","hud","adaptive","diagnostics","instrumentsFolded","sound","wakeSensitivity","noiseSuppression","panel","collapsed","effects","grid","particles","scanlines","glow","reactor","motion","hover","click","replyScan","stream","intensity","density","scanSpeed","opacity","speed","fps","simulatedMeters","spin","drift","flow","pulse","interactionSpeed","hudKey","speakKey","language","rate","volume"];function jo(n){return!(n.ctrlKey||n.metaKey||n.altKey)||!/^Key[A-Z]$/.test(n.code)?"":[n.ctrlKey&&"Ctrl",n.metaKey&&"Meta",n.altKey&&"Alt",n.shiftKey&&"Shift",n.code.slice(-1)].filter(Boolean).join("+")}function $i(n){return JSON.stringify(Object.fromEntries(Ju.map(e=>[e,n[e]])))}function Yo(n){let e={...Os};try{let t=JSON.parse(n??"{}");if(!t||typeof t!="object")return e;!Object.hasOwn(t,"simulatedMeters")&&typeof t.telemetry=="boolean"&&(t.simulatedMeters=t.telemetry);for(let i of Ju){let s=t[i];if(typeof s=="boolean"&&typeof e[i]=="boolean"&&Object.assign(e,{[i]:s}),i==="language"&&(s==="zh-CN"||s==="en-GB")&&(e.language=s),i==="cueStyle"&&(s==="soft"||s==="clear")&&(e.cueStyle=s),i==="fps"&&(s===30||s===60)&&(e.fps=s),(i==="speakKey"||i==="hudKey"||i==="muteKey"||i==="wakeKey")&&typeof s=="string"&&/^(?=Ctrl|Meta|Alt)(Ctrl\+)?(Meta\+)?(Alt\+)?(Shift\+)?[A-Z]$/.test(s)&&(e[i]=s),i in Wo&&typeof s=="number"&&Number.isFinite(s)){let[r,o]=Wo[i];Object.assign(e,{[i]:Math.min(o,Math.max(r,i==="density"?Math.round(s):s))})}}if(new Set(yi.map(i=>e[i])).size!==yi.length)for(let i of yi)e[i]=Os[i]}catch{}return e}var c0={offline:"未连接会话",idle:"等待输入",busy:"处理中",streaming:"正在回复"},u0={muted:"M3 9h4l5-4v14l-5-4H3zM16 9l6 6M22 9l-6 6",speaker:"M3 9h4l5-4v14l-5-4H3zM16 9q3 3 0 6M19 6q6 6 0 12",journal:"M3 5h18v14H3zM7 9h2m3 0h5M7 13h2m3 0h5",menu:"M3 6h12m4 0h2M3 18h2m4 0h12M3 12h4m4 0h10M15 4v4M7 16v4M9 10v4",fold:"M5 12h14",close:"M5 5l14 14M5 19L19 5",mic:"M9 5a3 3 0 0 1 6 0v6a3 3 0 1 1-6 0zM5 10a7 7 0 1 0 14 0M12 17v4M9 21h6",stop:"M6 6h12v12H6z",listen:"M12 4v16M8 8v8M4 10v4M16 7v10M20 10v4",core:"M4 12a8 8 0 1 0 16 0 8 8 0 1 0-16 0M8 10h8l-4 6zM12 1v3M12 20v3M1 12h3M20 12h3",ok:"M4 12l5 5L20 6"};function Rn({name:n}){return Q.default.createElement("svg",{viewBox:"0 0 24 24",width:"16",height:"16",fill:"none",stroke:"currentColor",strokeWidth:"1.6",strokeLinecap:"round",strokeLinejoin:"round","aria-hidden":"true"},Q.default.createElement("path",{d:u0[n]}))}function h0({runtime:n,state:{settings:e,voice:t}}){let i=(0,Q.useRef)(null);return(0,Q.useEffect)(()=>{let s=i.current?.getContext("2d");if(!s)return;let r=new Uint8Array(128),o=0;function a(){if(s){s.clearRect(0,0,456,52),n.voice.samples(r);for(let l=0;l<76;l++){let c=Math.abs(r[Math.floor(l*128/76)]-128),u=Math.min(48,Math.max(2,c*1.4));s.fillStyle=t.wave==="none"?l%8?"#23617b":"#63a3ba":"#44eeff";let f=t.wave==="none"&&l%8===0?6:u;s.fillRect(l*6,26-f/2,3,f)}}}return a(),t.wave!=="none"&&e.effects&&e.motion&&!matchMedia("(prefers-reduced-motion: reduce)").matches&&(o=window.setInterval(a,1e3/30)),()=>clearInterval(o)},[n,t.wave,e.effects,e.motion]),Q.default.createElement("canvas",{"aria-hidden":"true",ref:i,width:"456",height:"52"})}function d0(n){let{runtime:e,state:{settings:t,voice:i,status:s,quick:r}}=n,o=Go(i.phase==="confirm"),[a,l]=(0,Q.useState)(()=>new Date),[c,u]=(0,Q.useState)(()=>window.innerWidth<1120),[f,p]=(0,Q.useState)(!1),m=!["idle","error"].includes(i.phase),g=!m&&i.phase!=="error"&&(t.collapsed||c&&!f),v=ko(t,a.getTime());(0,Q.useEffect)(()=>{let _=()=>u(innerWidth<1120);return window.addEventListener("resize",_),()=>window.removeEventListener("resize",_)},[]),(0,Q.useEffect)(()=>{if(g)return;let _=window.setInterval(()=>{!document.hidden&&document.hasFocus()&&l(new Date)},1e3);return()=>clearInterval(_)},[g]);let d=a.toTimeString().slice(0,8),h=(_,T,A,C=!1)=>Q.default.createElement("button",{type:"button",title:T,"aria-label":T,onClick:A,disabled:C},Q.default.createElement(Rn,{name:_})),S=i.phase==="confirm"?i.reviewAction?"核对后执行界面操作":e.web?"核对后填入网页":"核对后发送到当前会话":t.voice?!m&&n.state.notice||i.message:"语音未启用",w=n.state.pending;return Q.default.createElement(Q.default.Fragment,null,w&&Q.default.createElement(Cl,{item:{risk:w.kind,accept:()=>e.resolveCommand(w,!0)},close:()=>e.resolveCommand(w,!1)}),i.phase==="confirm"&&o.dialog,Q.default.createElement("aside",{"data-jv-panel":"console","data-live":m||void 0,"data-ghost":t.ghost&&!m||void 0,className:"jv jv-panel"+(g?" jv-mini":""),"aria-label":"J.A.R.V.I.S. 状态"},g?h("core","展开全息面板",()=>{p(!0),e.patch({collapsed:!1})}):Q.default.createElement(Q.default.Fragment,null,Q.default.createElement("header",null,Q.default.createElement("div",{className:"jv-grip",title:"拖动面板，双击复位"},Q.default.createElement(Rn,{name:"core"})," J.A.R.V.I.S."),t.voice&&h(t.muted?"muted":"speaker",t.muted?"恢复朗读":"静音朗读",()=>e.patch({muted:!t.muted})),h("menu","界面设置",e.toggleQuick),h("fold","折叠并停止语音",()=>{p(!1),e.patch({collapsed:!0})}),h("close","隐藏面板并关闭语音",()=>e.patch({panel:!1}))),Q.default.createElement("div",{className:"jv-body"},Q.default.createElement("div",{className:"jv-line"},Q.default.createElement("time",null,d),Q.default.createElement("span",{className:"jv-status"},e.web&&s==="offline"?t.pageAccess?"等候新消息":"仅叠加显示":c0[s])),Q.default.createElement("div",{className:"jv-line jv-micro"},Q.default.createElement("span",null,"SCAN　/　模拟"),Q.default.createElement("b",null,String(v).padStart(2,"0")," %")),Q.default.createElement("div",{className:"jv-meter"},Q.default.createElement("div",{style:{width:v+"%"}})),Q.default.createElement(h0,{...n}),Q.default.createElement("div",{className:"jv-line jv-micro"},Q.default.createElement("span",null,i.wave==="live"?"LIVE / 实时波形":i.wave==="simulated"?"SYNTH / 模拟波形":"AUDIO / 待机"),Q.default.createElement("span",null,t.cloudAsr||t.cloudTts?"CLOUD ALLOWED":t.tts==="bridge"?"VOICE BRIDGE":"LOCAL ONLY")),n.state.alert&&Q.default.createElement("div",{role:"status",className:"jv-advice"},n.state.alert,Q.default.createElement("button",{onClick:e.dismiss,"aria-label":"收起提示"},Q.default.createElement(Rn,{name:"close"}))),Q.default.createElement("div",{className:"jv-line jv-command"},Q.default.createElement("span",{role:"status"},S),m?Q.default.createElement(Q.default.Fragment,null,i.phase==="confirm"&&i.reviewAction&&h("ok","确认操作",()=>{e.snapshot().voice===i&&e.voice.confirm()}),i.phase==="confirm"&&!i.reviewAction&&h("ok",e.web?"核对并填入":"确认发送",()=>o.ask(e.web?"fill":"send",()=>{e.snapshot().voice===i&&e.voice.confirm()})),h("stop","停止或取消",e.stop)):t.voice?Q.default.createElement(Q.default.Fragment,null,h("listen","监听唤醒词 Jarvis",()=>e.start(!0)),h("mic","单次语音输入",()=>e.start())):Q.default.createElement("button",{type:"button",onClick:()=>e.patch({voice:!0})},"启用语音")),i.phase==="confirm"&&Q.default.createElement("div",{className:"jv-draft"},i.draft),r&&!e.web&&Q.default.createElement("div",{className:"jv-quick"},Q.default.createElement("div",{className:"jv-line"},Q.default.createElement("button",{onClick:()=>e.patch(_i)},"电影"),Q.default.createElement("button",{onClick:()=>e.patch(Xo)},"超感"),Q.default.createElement("button",{onClick:()=>e.patch(qo)},"性能"),Q.default.createElement("button",{onClick:()=>e.patch({hud:!t.hud})},t.hud?"关":"开","背景")),t.voice&&Q.default.createElement("button",{onClick:()=>e.patch({voice:!1})},"关闭语音"),Q.default.createElement("span",null,"完整选项在设置 → J.A.R.V.I.S."))))))}function f0({runtime:n,state:{settings:e}}){let[t,i]=(0,Q.useState)(0);(0,Q.useEffect)(()=>{if(e.instrumentsFolded||!e.motion||!e.effects||matchMedia("(prefers-reduced-motion: reduce)").matches)return;let r=window.setInterval(()=>{!document.hidden&&document.hasFocus()&&i(o=>(o+1)%120)},1e3);return()=>clearInterval(r)},[e.instrumentsFolded,e.effects,e.motion]);let s=Array.from({length:56},(r,o)=>{let a=(o+t)*Math.PI/12;return o*4+","+(21+10*Math.sin(a)+3*Math.cos(3*a)).toFixed(1)}).join(" ");return Q.default.createElement("aside",{"data-ghost":e.ghost||void 0,className:"jv jv-panel jv-instruments","data-jv-panel":"instruments","aria-label":"反应堆模拟仪表"},Q.default.createElement("header",null,Q.default.createElement("div",{className:"jv-grip",title:"拖动面板，双击复位"},Q.default.createElement(Rn,{name:"core"}),"ARC　/　模拟"),Q.default.createElement("button",{"aria-label":e.instrumentsFolded?"展开仪表":"折叠仪表",onClick:()=>n.patch({instrumentsFolded:!e.instrumentsFolded})},Q.default.createElement(Rn,{name:e.instrumentsFolded?"listen":"fold"})),Q.default.createElement("button",{"aria-label":"隐藏仪表",onClick:()=>n.patch({diagnostics:!1})},Q.default.createElement(Rn,{name:"close"}))),!e.instrumentsFolded&&Q.default.createElement("div",{className:"jv-body"},Q.default.createElement("div",{className:"jv-line"},Q.default.createElement("span",{className:"jv-micro"},"COIL　/　07"),Q.default.createElement("b",null,(97+1.6*Math.sin(t*Math.PI/12)).toFixed(1)," %")),Q.default.createElement("svg",{"aria-hidden":"true",width:"100%",viewBox:"0 0 220 42",fill:"none"},Q.default.createElement("path",{stroke:"#20607a",strokeDasharray:"2 4",d:"M0 21H220M0 6H220M0 36H220"}),Q.default.createElement("polyline",{points:s,stroke:"#00e8ff",strokeWidth:"1.4"})),Q.default.createElement("div",{className:"jv-line jv-micro"},Q.default.createElement("span",null,"模拟信号"),Q.default.createElement("button",{disabled:!e.hud||!e.effects||!e.motion,onClick:n.scan},"扫描"))))}function p0({runtime:n,state:{settings:e,journal:t}}){return Q.default.createElement("aside",{className:"jv jv-panel jv-journal","data-jv-panel":"journal","data-ghost":e.ghost||void 0,"aria-label":"状态日志"},Q.default.createElement("header",null,Q.default.createElement("div",{className:"jv-grip",title:"拖动面板，双击复位"},Q.default.createElement(Rn,{name:"journal"}),"LOG　/　事件"),Q.default.createElement("button",{"aria-label":e.journalFolded?"展开日志":"折叠日志",onClick:()=>n.patch({journalFolded:!e.journalFolded})},Q.default.createElement(Rn,{name:e.journalFolded?"listen":"fold"})),Q.default.createElement("button",{"aria-label":"关闭并清空日志",onClick:()=>n.patch({journal:!1})},Q.default.createElement(Rn,{name:"close"}))),!e.journalFolded&&Q.default.createElement("div",{className:"jv-body"},t.length===0?Q.default.createElement("p",null,"待命。尚无事件。"):Q.default.createElement("ol",{"aria-label":"最近事件"},t.map(i=>Q.default.createElement("li",{key:i.id},Q.default.createElement("time",null,i.time),Q.default.createElement("b",null,Bo[i.kind][0]),Q.default.createElement("span",null,Bo[i.kind][1])))),Q.default.createElement("div",{className:"jv-line jv-micro"},Q.default.createElement("span",null,"仅本次　/　",t.length," · 32"),Q.default.createElement("button",{onClick:n.clearJournal,disabled:!t.length},"清空日志"))))}function $u(n){let{settings:e,layoutRevision:t}=n.state,i=Zu(n.runtime,e.enabled,t,e.grouped);return Q.default.createElement("div",{ref:i,"data-jv-panels":"","data-motion":e.motion&&e.effects&&e.panelDuration>0||void 0,style:{"--jv-panel-ms":e.panelDuration/(e.speed*e.interactionSpeed)+"ms"}},e.panel&&Q.default.createElement(d0,{...n}),e.diagnostics&&Q.default.createElement(f0,{...n}),e.journal&&Q.default.createElement(p0,{...n}))}var K=Si(require("react"),1);var Pt=Si(require("react"),1);var Ku={"zh-CN":["我在。","你好，随时可以开始。","已调整显示设置。","已启动模拟扫描。","扫描特效已关闭。","播报声音已恢复。"],"en-GB":["Ready.","Hello, I am ready.","Display updated.","Simulated scan started.","Scan effects are off.","Speech restored."]};var g0=new Set(Object.values(Ku).flat()),Il=12*1024*1024,Qu=1024*1024;function v0(n){if(typeof n!="string"||n.length>Math.ceil(Qu/3)*4||n.length%4||!/^[A-Za-z0-9+/]+={0,2}$/.test(n))throw Error();let e=atob(n);if(e.length<=44||e.length>Qu||e.length%2||e.slice(0,4)!=="RIFF"||e.slice(8,16)!=="WAVEfmt "||e.slice(36,40)!=="data")throw Error();let t=Uint8Array.from(e,a=>a.charCodeAt(0)),i=new DataView(t.buffer),s=a=>i.getUint16(a,!0),r=a=>i.getUint32(a,!0),o=r(24);if(r(4)!==t.length-8||r(16)!==16||s(20)!==1||s(22)!==1||o<8e3||o>48e3||r(28)!==o*2||s(32)!==2||s(34)!==16||r(40)!==t.length-44||r(40)>o*16)throw Error();return new Blob([t],{type:"audio/wav"})}function eh(n){if(n.length>Il)throw Error();let e=JSON.parse(n);if(e?.version!==1||Object.keys(e).length!==2||typeof e.clips!="object"||!e.clips||Array.isArray(e.clips))throw Error();let t=new Map;for(let[i,s]of Object.entries(e.clips)){if(!g0.has(i))throw Error();t.set(i,v0(s))}if(!t.size)throw Error();return t}function th({runtime:n,state:e}){let[t,i]=(0,Pt.useState)(""),s=(0,Pt.useRef)(null);return Pt.default.createElement("div",{className:"jv-pack"},Pt.default.createElement("p",null,"Piper / Coqui · 本地短应答包"),Pt.default.createElement("p",null,"仅处理你手动选择的 .jvpack。限 12 MiB，仅留在内存。固定短答优先用本地录制的成品，动态文字仍交给所选语音引擎。"),Pt.default.createElement("input",{hidden:!0,type:"file",accept:".jvpack",ref:s,onChange:async r=>{let o=r.currentTarget,a=o.files?.[0];if(o.value="",!(!r.nativeEvent.isTrusted||!a||!e.settings.localReply))try{if(a.size>Il||!a.name.endsWith(".jvpack"))throw Error();let l=eh(await a.text());if(s.current!==o||!o.isConnected||!n.snapshot().settings.localReply)return;n.loadClips(l),i("")}catch{i("无法读取。请检查应答包格式和大小。")}}}),Pt.default.createElement("div",{className:"jv-line"},Pt.default.createElement("button",{type:"button",onClick:r=>{r.isTrusted&&s.current?.click()}},"选择本地应答包"),Pt.default.createElement("span",null,e.clipCount," 条"),Pt.default.createElement("button",{disabled:!e.clipCount,onClick:()=>{n.loadClips(new Map),i("")}},"移除应答包")),t&&Pt.default.createElement("p",{role:"status"},t))}var y0=[["hud","HUD 背景"],["panel","悬浮面板"],["diagnostics","独立仪表面板"],["journal","状态日志面板"],["grouped","组合拖动面板"],["ghost","闲置面板半隐"],["adaptive","空闲自动降帧"],["sound","本地提示与扫描音"],["effects","特效总开关"],["motion","动态效果"],["reactor","三维反应堆"],["grid","电路网格"],["scanlines","周期扫描线"],["particles","粒子"],["glow","光晕"],["click","点击脉冲"],["hover","悬浮流光"],["stream","流式入场"],["replyScan","回复扫描"],["simulatedMeters","模拟仪表"]],_0={scanEcho:"扫描残影",interference:"微弱干扰",panelDuration:"面板过渡 · ms",pitch:"中文音高",pitchEn:"英文音高",rateEn:"英文语速",pause:"中文句间停顿 · ms",pauseEn:"英文句间停顿 · ms",depth:"动态景深",ripple:"三维扰动",focusGlow:"扫描焦点",streamBoost:"回复联动",snap:"吸附距离 · px",vadThreshold:"发声阈值 · RMS",vadSilence:"静音端点 · ms",wakeSensitivity:"唤醒灵敏度",spin:"反应堆转速",drift:"粒子速度",flow:"电路流速",pulse:"光晕频率",interactionSpeed:"交互动效速度",intensity:"光晕强度",density:"粒子数量",scanSpeed:"扫描速度",opacity:"面板不透明度",speed:"动画速度",rate:"中文语速",volume:"音量"};function nh({runtime:n,state:e}){let{settings:t,voice:i,failure:s,alert:r}=e,o=Go(),[a,l]=(0,K.useState)(""),[c,u]=(0,K.useState)(""),[f,p]=(0,K.useState)([]);(0,K.useEffect)(()=>{let d=t.voice&&t.tts==="system"?window.speechSynthesis:void 0;if(!d||typeof d.getVoices!="function"){p([]);return}let h=()=>p(d.getVoices().filter(S=>S.lang.slice(0,2).toLowerCase()===t.language.slice(0,2)&&(S.localService===!0||t.cloudTts&&S.localService===!1)));return h(),d.addEventListener?.("voiceschanged",h),()=>d.removeEventListener?.("voiceschanged",h)},[t.voice,t.language,t.cloudTts,t.tts]);let m=(d,h,S=!1)=>K.default.createElement("label",{className:"jv-toggle",key:d},h,K.default.createElement("input",{type:"checkbox",checked:t[d],disabled:S,onChange:w=>{let _=w.currentTarget.checked;_&&(d==="cloudTts"||d==="cloudAsr"||d==="autoRead"||d==="autoSend"||d==="bargeIn"||d==="streamRead"||d==="listenAfterBreak"||d==="localReply"||d==="pageAccess")?o.ask(d,()=>{(n.snapshot().settings.voice||d==="pageAccess"&&n.web&&n.snapshot().settings.enabled)&&n.patch({[d]:!0})}):n.patch({[d]:_})}})),g=d=>{let[h,S,w]=Wo[d];return K.default.createElement("label",{key:d,className:"jv-slide"},_0[d],K.default.createElement("output",null,t[d].toFixed(["snap","density","vadSilence","panelDuration","pause","pauseEn"].includes(d)?0:d==="vadThreshold"?3:2)),K.default.createElement("input",{type:"range",value:t[d],min:h,max:S,step:w,onChange:_=>n.patch({[d]:_.currentTarget.valueAsNumber})}))},v=(d,h)=>K.default.createElement("label",{className:"jv-line"},h,K.default.createElement("button",{type:"button","data-jv-capture":"",onFocus:()=>u("按下带 Ctrl、Alt 或 Meta 的字母组合键。"),onKeyDown:S=>{if(S.key==="Tab"||S.key==="Escape")return;S.preventDefault(),S.stopPropagation();let w=jo(S);if(w){if(yi.some(_=>_!==d&&w===t[_]))return u("此组合已被占用，请换一个。");n.patch({[d]:w}),u("快捷键已更新。如果与宿主冲突，请另选组合。")}}},t[d]));return K.default.createElement("section",{className:"jv jv-settings","aria-label":"J.A.R.V.I.S. 设置"},o.dialog,r&&K.default.createElement("p",{role:"alert"},r," ",K.default.createElement("button",{onClick:n.dismiss},"收起提示")),s&&K.default.createElement("p",{role:"alert"},s," 已停用皮肤。可先选性能模式，再重新启用。"),K.default.createElement("header",null,K.default.createElement("div",null,K.default.createElement("small",null,"J.A.R.V.I.S.   /   HUD · 1.3"),K.default.createElement("h2",null,n.web?"网页全息叠加":"全息界面")),m("enabled","启用皮肤")),n.web&&K.default.createElement("section",null,K.default.createElement("div",{className:"jv-line"},K.default.createElement("h3",null,"页面适配"),m("pageAccess","允许当前页面适配",!t.enabled)),K.default.createElement("p",null,["chatgpt.com","chat.openai.com"].includes(location.hostname)?"ChatGPT":"通用语义标签"," · 默认仅叠加。授权后只跟踪接下来新一轮的助手消息，朗读还需单独开启。切换页面地址后请重新授权。网页结构不匹配时请手动操作。")),K.default.createElement("section",null,K.default.createElement("div",{className:"jv-line"},K.default.createElement("h3",null,"外观与动效"),K.default.createElement("button",{onClick:()=>n.patch(_i)},"电影模式"),K.default.createElement("button",{onClick:()=>n.patch(Xo)},"超感模式"),K.default.createElement("button",{onClick:()=>n.patch(qo)},"性能模式")),K.default.createElement("p",null,"电影模式降低转速与光晕，侧重阅读。超感模式增强景深和扫描残影。性能模式保留静态网格。视觉预设不会开启语音或联网。"),K.default.createElement("div",{className:"jv-grid"},y0.map(([d,h])=>m(d,h))),K.default.createElement("div",{className:"jv-grid jv-ranges"},["scanEcho","interference","panelDuration","depth","ripple","focusGlow","streamBoost","snap","intensity","density","scanSpeed","opacity","speed","spin","drift","flow","pulse","interactionSpeed"].map(g),K.default.createElement("label",{className:"jv-line"},"目标帧率",K.default.createElement("select",{value:t.fps,onChange:d=>n.patch({fps:d.target.value==="30"?30:60})},K.default.createElement("option",null,"30"),K.default.createElement("option",null,"60")))),K.default.createElement("p",null,"窗口失焦时暂停动效。开启自适应后，空闲时降至 12 帧。双击标题可复位单块面板，位置只保存在此浏览器。"),t.journal&&K.default.createElement("p",null,"状态日志仅在当前窗口内存中保留最近 32 条时间与事件类型。关闭日志或切换会话会清空内容。"),K.default.createElement("button",{onClick:n.resetLayout},"复位全部面板"),K.default.createElement("button",{onClick:n.scan},"预览全屏扫描"),K.default.createElement("button",{onClick:()=>n.patch({panel:!0,collapsed:!1})},"展开面板")),K.default.createElement("section",null,K.default.createElement("div",{className:"jv-line"},K.default.createElement("h3",null,"本地提示音"),K.default.createElement("label",{className:"jv-line"},"音效风格",K.default.createElement("select",{value:t.cueStyle,onChange:d=>n.patch({cueStyle:d.target.value==="clear"?"clear":"soft"})},K.default.createElement("option",{value:"soft"},"柔和 · Soft"),K.default.createElement("option",{value:"clear"},"清晰 · Clear"))),K.default.createElement("button",{disabled:!t.enabled||!t.sound,onClick:()=>n.voice.confirmTone()},"试听确认音")),K.default.createElement("p",null,"唤醒、扫描、执行和打断音均在本机合成。关闭「本地提示与扫描音」可单独关闭提示音。"),K.default.createElement("div",{className:"jv-grid"},g("volume"),m("muted","静音朗读"))),K.default.createElement("section",null,K.default.createElement("div",{className:"jv-line"},K.default.createElement("h3",null,"语音交互"),m("voice","本次启用",!t.enabled)),n.web?K.default.createElement("p",null,"网页输入须逐条确认。请只在信任的页面使用麦克风。扩展不会请求自动发送，也不会访问网站内部接口。"):K.default.createElement(K.default.Fragment,null,K.default.createElement("p",null,"DSH 原生输入由宿主管理。请先指定 SenseVoice 本地模型，自动模式可能使用云端。皮肤不会替你开始录音。"),K.default.createElement("button",{onClick:()=>{n.openNative()||u("请在 DSH 插件管理中查找「语音输入」。")}},"前往 DSH 原生语音")),t.voice&&K.default.createElement(K.default.Fragment,null,K.default.createElement("div",{className:"jv-grid"},K.default.createElement("label",{className:"jv-line"},"语言",K.default.createElement("select",{value:t.language,onChange:d=>n.patch({language:d.target.value==="zh-CN"?"zh-CN":"en-GB"})},K.default.createElement("option",{value:"zh-CN"},"中文"),K.default.createElement("option",{value:"en-GB"},"English · UK"))),K.default.createElement("label",{className:"jv-line"},"音源",K.default.createElement("select",{value:t.tts,onChange:d=>{d.target.value==="bridge"?o.ask("bridge",()=>{n.hasBridge()&&n.patch({tts:"bridge"})}):n.patch({tts:"system"})}},K.default.createElement("option",{value:"system"},"系统优选"),!n.web&&K.default.createElement("option",{value:"bridge",disabled:!n.hasBridge()},"Piper / Coqui 桥接",n.hasBridge()?"":"（未接入）"))),g("wakeSensitivity"),m("noiseSuppression","麦克风降噪"),m("vad","语音端点检测"),g("vadThreshold"),g("vadSilence"),m("bargeIn","说话打断朗读"),m("listenAfterBreak","打断后本地听写",!t.bargeIn),m("localReply","本地简短应答"),m("adaptiveVolume","自动平衡语句音量"),m("autoRead","自动朗读新回复",n.web&&!t.pageAccess),m("streamRead","边生成边朗读",!t.autoRead),!n.web&&m("autoSend","跳过确认并自动发送")),t.localReply&&K.default.createElement(th,{runtime:n,state:e}),K.default.createElement("div",{className:"jv-tuning"},K.default.createElement("div",{className:"jv-line"},K.default.createElement("h3",null,t.language==="zh-CN"?"中文 · 沉静":"English · UK"),K.default.createElement("button",{onClick:()=>n.patch(Rl)},"恢复双语预设")),K.default.createElement("div",{className:"jv-grid jv-ranges"},t.language==="zh-CN"?["rate","pitch","pause"].map(g):["rateEn","pitchEn","pauseEn"].map(g)),K.default.createElement("p",null,"语言切换时各自保留调校值。声音名称仅在本次启用中保留，音高与语速受所选引擎支持程度限制。自动平衡只会轻微降低较强语句的音量。"),t.tts==="system"&&K.default.createElement("label",{className:"jv-line"},"本次系统音色",K.default.createElement("select",{value:t.systemVoice,onChange:d=>n.patch({systemVoice:d.target.value}),style:{maxWidth:"100%"}},K.default.createElement("option",{value:""},"自动优选本地音色"),f.map((d,h)=>K.default.createElement("option",{key:h,value:d.voiceURI},d.localService?"本地":"云端"," · ",d.name," (",d.lang,")"))))),K.default.createElement("p",null,"灵敏度越高，唤醒所需置信度越低。发声阈值越高，越不易被噪音触发。端点检测在说话后持续静音时提前收音。打断后请等提示再说下一句。只在前台按次启动，失焦即停止。",n.web?"页面适配关闭时仍可控制皮肤。":"自动发送可能触发 DSH 工具操作。"),K.default.createElement("button",{disabled:t.muted,onClick:()=>n.voice.preview()},"试听"),K.default.createElement("button",{onClick:()=>n.voice.report()},"模拟状态汇报"),K.default.createElement("button",{onClick:n.stop},"停止"),K.default.createElement("button",{onClick:()=>o.ask("install",()=>void n.voice.installLanguage())},"准备本地语言包（可能联网）"),K.default.createElement("p",{role:"status"},i.message),K.default.createElement("div",{className:"jv-risk"},K.default.createElement("b",null,"云端权限 · 仅本次"),K.default.createElement("p",null,"默认只使用本地语音。授权后浏览器可能传出音频或文本。两个开关独立，唤醒始终限本地。刷新后授权失效。"),K.default.createElement("div",{className:"jv-grid"},m("cloudAsr","允许云端识别"),m("cloudTts","允许云端播报",t.tts==="bridge"))))),K.default.createElement("section",null,K.default.createElement("h3",null,"快捷键"),K.default.createElement("p",null,"点选后按组合键。只在当前窗口非编辑区生效。"),K.default.createElement("div",{className:"jv-grid"},v("hudKey","切换背景"),v("speakKey","语音输入 / 停止"),v("wakeKey","唤醒 Jarvis"),v("muteKey","静音 / 恢复朗读")),K.default.createElement("details",null,K.default.createElement("summary",null,"本机配置备份与恢复"),K.default.createElement("p",null,"可把下方偏好 JSON 保存到 private/preferences.local.json。恢复时仅粘贴普通偏好。不要填写密钥、路径或音色。权限不会导出或导入。"),K.default.createElement("textarea",{"aria-label":"本机偏好 JSON",rows:4,maxLength:8192,spellCheck:!1,autoComplete:"off",value:a,onChange:d=>l(d.currentTarget.value)}),K.default.createElement("button",{onClick:()=>l($i(t))},"显示当前配置"),K.default.createElement("button",{onClick:()=>{try{let d=JSON.parse(a);if(!d||typeof d!="object"||Array.isArray(d)||!Object.keys(JSON.parse($i(t))).some(h=>Object.hasOwn(d,h)))throw Error();n.patch(Yo(a)),l(""),u("已导入本机偏好，语音授权已关闭。")}catch{u("配置格式无效，未进行更改。")}}},"应用并关闭语音")),K.default.createElement("p",{role:"status"},c),K.default.createElement("button",{onClick:()=>{l(""),n.reset(),u("已清除本地偏好并关闭语音。")}},"清除偏好并恢复默认值")))}var x0='[data-conversation-content][data-conversation-variant="main"]',b0='[data-chat-flow] [data-chat-flow-kind="assistant-step"] div[data-streaming="true"]',ih="p,li,h1,h2,h3,h4,h5,h6",Pl='[hidden],[inert],[aria-hidden="true"],[contenteditable="true"],[role="button"],button,form,details,pre,[data-conversation-variant="embedded"],[data-chat-group-part="reasoning"],[data-turn-process-hidden],[data-turn-process-inline],[data-variant="think"],[data-markdown-variant="compact"],[data-reasoning],[data-tool],[data-message-author-role="tool"],[data-role="tool"],[data-message-role="tool"],[data-message-author-role="user"],[data-message-role="user"],[data-role="user"]';function S0(n,e,t,i,s,r,o){let a=Math.min(2,e.streamBoost),l="linear-gradient(90deg, transparent, rgba(0,232,255,"+.13*a+") 55%, rgba(156,247,255,"+.46*a+") 90%, transparent)",u="radial-gradient(ellipse at 72% 50%, rgba(0,220,255,"+(e.glow?Math.min(.18,.078*a*e.intensity):0)+"), transparent 75%)",f=Math.min(t,Math.max(70,t*.52)),p=Math.max(.15,e.interactionSpeed*e.speed),m=[];for(let g=0;g<r;g++){let v=s+(g+.64)*i;for(let d of[0,1]){let h=d?t:-f*1.5;m.push({offset:(g+d)/r,backgroundImage:l+", "+u,backgroundRepeat:"no-repeat",backgroundOrigin:"border-box",backgroundSize:f+"px 1px, "+f*1.5+"px "+i+"px",backgroundPosition:h+"px "+Math.round(v)+"px, "+(h-f*.45)+"px "+(v-i/2)+"px"})}}return n.animate(m,{id:"jarvis-line-entrance",duration:Math.min(1900,Math.max(180,Math.min(1350,480*r)/p)),delay:Math.min(240,o*78/p),easing:"linear"})}function M0(n,e){let t=matchMedia("(prefers-reduced-motion: reduce)"),i=new Map,s=new Set,r=new WeakMap,o,a,l,c=0,u=!1,f=!1;function p(_){return!u&&!document.hidden&&document.hasFocus()&&!t.matches&&_.enabled&&_.effects&&_.motion&&_.stream&&_.hud&&_.streamBoost>0}function m(_){let T=i.get(_);T&&(T.onfinish=null,i.delete(_),T.cancel())}function g(){a?.disconnect(),l?.disconnect(),a=l=o=void 0,window.removeEventListener("blur",g),document.removeEventListener("visibilitychange",g),t.removeEventListener("change",g),c&&cancelAnimationFrame(c),c=0,f=!1;for(let _ of i.keys())m(_);s.clear(),r=new WeakMap}function v({root:_,selector:T,direct:A}){let C=new Set,D=_.querySelectorAll(T),M=x=>{if(x.closest(Pl)||x.querySelector(ih))return;let P=C.values().next().value;C.size>=6&&P&&C.delete(P),C.add(x)};for(let x of D.length?D:A?[_]:[]){if(x.closest(Pl))continue;let P=x.querySelectorAll(ih);A!==void 0&&!P.length&&!x.querySelector(Pl+",code,svg,img,video")&&M(x);for(let O=Math.max(0,P.length-6);O<P.length;O++)M(P[O])}for(let x of s)C.has(x)||(l?.unobserve(x),m(x));for(let x of C)s.has(x)||l?.observe(x);s.clear();for(let x of C)s.add(x)}function d(){c=0;try{let _=n();if(!o?.root.isConnected||!p(_))return g();f&&v(o),f=!1;let T=0;for(let A of s){if(i.has(A))continue;let C=A.getBoundingClientRect();if(!A.isConnected||!C.width||!C.height)continue;let D=getComputedStyle(A);if(D.visibility!=="visible"||D.backgroundImage!=="none"||D.backgroundClip==="text")continue;let M=parseFloat(D.lineHeight)||parseFloat(D.fontSize)*1.45;if(!Number.isFinite(M)||M<=0)continue;let x=parseFloat(D.paddingTop)+parseFloat(D.borderTopWidth),P=parseFloat(D.paddingBottom)+parseFloat(D.borderBottomWidth),O=Math.max(1,Math.round((C.height-x-P)/M)),z=r.get(A);if(r.set(A,{width:C.width,rows:O}),z&&Math.abs(z.width-C.width)>1)continue;let V=Math.min(O,Math.ceil((innerHeight-C.top-x)/M)),X=Math.max(z?.rows??0,V-6,Math.floor((-C.top-x)/M));if(V<=X||C.right<=0||C.left>=innerWidth)continue;let U=S0(A,_,C.width,M,x+M*X,V-X,T++);i.set(A,U),U.onfinish=()=>{i.get(A)===U&&(i.delete(A),h())}}}catch{g()}}function h(){o&&!c&&(c=requestAnimationFrame(d))}function S(){f=!0,h()}function w(){try{if(!p(n())||!Element.prototype.animate)return g();let _=e();if(!_?.root.isConnected)return g();if(_.root===o?.root)return S();g(),o=_,l=new ResizeObserver(h),a=new MutationObserver(S),a.observe(_.root,{subtree:!0,childList:!0,attributeFilter:["data-streaming","hidden","aria-hidden","inert"]}),window.addEventListener("blur",g),document.addEventListener("visibilitychange",g),t.addEventListener("change",g),S()}catch{g()}}return{start:w,stop:g,dispose(){u=!0,g()}}}function sh(n){return M0(n,()=>{let e=document.querySelectorAll(x0);if(e.length===1)return{root:e[0],selector:b0}})}var w0=new Set(["turn/start","step/start","assistant/live-chunk","assistant/message","assistant/attempt","turn/end"]),Ki=()=>{};function xi(n){return typeof n=="object"&&n!==null}function E0(n){if(!xi(n)||n.interrupted===!0)return"";let e=n.message;if(!xi(e)||e.role!=="assistant"||!Array.isArray(e.content))return"";let t=[];for(let i of e.content){if(!xi(i)||typeof i.type=="string"&&i.type.startsWith("tool-"))return"";i.type==="text"&&typeof i.text=="string"&&t.push(i.text)}return t.join(`
`).trim()}function rh(n,e){let t=new Set,i,s=Ki,r,o=!1,a=Ki;function l(d){return!o&&i===d&&d.main()&&n.sessions.binding(d.id)===d.binding}function c(d){if(!l(d))return!1;let h=d.binding.session.getSnapshot();return h.sessionId===d.id&&h.openState==="open"&&!h.removed&&h.subagent===null}function u(d){let{session:h,eventSource:S}=d.binding,w=S.getSnapshot().revision,_=c(d),T,A,C,D=!1,M=!1,x=!1,P=!1,O=!1,z=!1,V;function X(){z=!0,V=void 0,!(!P&&!O)&&(P=O=!1,e.cancelStream?.())}function U(Ee){X(),A=Ee,C=void 0,z=!1}function q(){T=void 0,D=M=x=!1,U()}function R(Ee=!1){O&&(Ee||!e.canRead()||!e.canStream?.())&&X(),M&&(Ee||!e.canRead()||x&&!e.canStream?.())&&(M=x=!1,X())}a=R;function j(){if(i!==d)return;let Ee=c(d);if(Ee!==_&&(_=Ee,r?.abort(),r=void 0,e.onSwitch()),!Ee){q(),e.status("offline");return}R();let ae=h.getSnapshot();e.status(D?"streaming":ae.running||ae.awaitingFirstTurn||T!==void 0?"busy":"idle")}function re(Ee){if(!x||typeof Ee.attemptId!="string"||!Ee.attemptId||typeof Ee.step!="number"||A!==void 0&&A!==Ee.step||(C!==void 0&&C!==Ee.attemptId&&U(Ee.step),z||V))return;A=Ee.step,C=Ee.attemptId;let ae=Ee.chunk;if(!xi(ae))return;if(ae.type==="tool-call-delta"||ae.type==="block-start"&&ae.blockType==="tool-call"){X();return}if(ae.type==="finish"&&(!xi(ae.reason)||ae.reason.kind!=="stop")){X();return}if(ae.type!=="text-delta")return;let H=ae.text;typeof H!="string"||!H||(P||(P=!0,e.beginStream?.()),P&&e.stream?.(H))}function ve(Ee){let{event:ae}=Ee,{type:H}=ae;if(!w0.has(H))return;let J=ae.data;if(!(!xi(J)||typeof J.turn!="number")){if(H==="turn/start"){q(),T=J.turn,M=e.canRead(),x=M&&!!e.stream&&!!e.finish&&!!e.cancelStream&&e.canStream?.()===!0,j();return}if(T===J.turn){if(R(),H==="step/start")U(typeof J.step=="number"?J.step:void 0);else if(H==="assistant/attempt")U(A);else if(H==="assistant/live-chunk"||H==="assistant/message"){if(D||(D=!0,j(),e.scan()),!M)return;if(H==="assistant/live-chunk"){Ee.type==="transient"&&re(J);return}if(z||ae.surfaceOp!=="append"||J.interrupted===!0||A!==void 0&&J.step!==A){X();return}V=new WeakRef(J)}else if(H==="turn/end"){let fe=M&&V&&xi(J.reason)&&J.reason.kind==="completed"?E0(V.deref()):"",Ce=P;if(fe&&(P=!1),q(),j(),!fe)return;if(!c(d)||!e.canRead()||Ce&&!e.canStream?.()){Ce&&e.cancelStream?.();return}Ce?(O=!0,e.finish?.(fe)):e.read(fe)}}}}let Le=S.subscribe(()=>{if(!c(d)){q();return}let Ee=S.getSnapshot();if(Ee.revision<=w)return;Ee.revision!==w+1&&q(),w=Ee.revision;let{change:ae}=Ee;if(ae.kind==="replace"&&(q(),j()),ae.kind==="append")for(let H of ae.entries)ve(H);if(ae.kind==="settle-assistant"){if(ae.attemptId&&C&&ae.attemptId!==C)return;ae.entry?ve(ae.entry):!V&&C&&X()}}),Xe=h.subscribe(j);return j(),()=>{a=Ki,Le(),Xe(),q()}}function f(){let d=[...t].filter(S=>S.main()),h=d.length===1?d[0]:void 0;h!==i&&(i=void 0,s(),s=Ki,r?.abort(),r=void 0,e.onSwitch(),i=h,h?s=u(h):e.status("offline"))}function p(d,h){if(o||!d)return Ki;let S=n.sessions?.binding?.(d),w=n.sessions?.retainInfo?.(d);if(!S?.eventSource||S.sessionId!==d||!w)return Ki;let _={id:d,binding:S,canPrompt:h,main:()=>(w.getSnapshot().retainedBy.mainView??0)>0,release:w.subscribe(f)};return t.add(_),f(),()=>{t.delete(_)&&(_.release(),f())}}async function m(d){let h=i;if(!h?.canPrompt||r||!d.trim())return!1;let S=new AbortController;try{if(!c(h)||e.blocked?.(h.id))return!1;r=S;let w=await h.binding.session.prompt([{type:"text",text:d}],"queue",S.signal);return!S.signal.aborted&&w.ok&&w.value?.accepted===!0}catch{return!1}finally{r===S&&(r=void 0)}}function g(){o=!0;for(let d of t)d.release();t.clear(),f()}function v(){let d=i;try{return d?.canPrompt&&c(d)&&!r&&!e.blocked?.(d.id)?d.id:void 0}catch{return}}return{bind:p,send:m,dispose:g,activeId:v,syncAccess:d=>a(d)}}var T0="dsh-jarvis-hud";function A0(n){let e=(v,d=n.opacity)=>"rgba("+v+","+Math.min(1,d).toFixed(3)+")",t=n.hud?"rgba(3,7,17,.075)":"#030711",i=e("5,20,36"),s=e("9,30,49",.55+n.opacity*.44),r=e("7,24,41",.96),o="#83a1b7",a="#dcf4ff",l="#00e8ff",c="#78e6fc",u="#1646619c",f="#28607d8a",p={};function m(v,d,h="--dsw-alias-"){for(let S of d.split(" "))p[h+S]=v}m(t,"bg-base"),m(i,"bg-layer-1 bg-module-platform"),m(s,"bg-layer-2 card-fill settings-card-fill button-elevated-fill button-tool-bar-fill markdown-code-block"),m("#0d2a43","bg-layer-3 card-tile-fill markdown-inline-code markdown-code-block-banner turn-trigger-bg"),m(r,"bg-overlay hovercard-bg menu-group-header-fill tooltip-bg toast-bg button-floating-fill bg-document-preview"),m("#0206119a","bg-mask-1 bg-mask-2 bg-mask-drop"),m("#08243d","bg-skeleton button-primary-dimmed"),m(a,"label-primary label-primary-bluish hovercard-label-primary toast-label tooltip-label"),m("#abc9db","label-secondary label-primary-dimmed hovercard-label-secondary menu-icon"),m(o,"label-tertiary label-caption label-dimmed hovercard-label-tertiary state-idle-primary"),m("#03101b","label-primary-foreground label-on-color label-primary-inverted brand-primary-invert"),m(l,"brand-primary brand-primary-new-colorprimary-new-color border-selected appearance-selected-border button-primary-fill button-ghost-active-border trajectory-accent"),m(c,"brand-text link button-primary-hover toast-action"),m("#a9ecff","button-contrast-fill switch-thumb"),m("#287493","border-l1"),m("#26506e","border-l2 border-l2-darkmode-thin"),m(f,"border-l3 border-l4 settings-card-stroke"),m("#125470ac","interactive-bg-active interactive-bg-hover-accent bg-multi-select appearance-selected-fill button-ghost-active-fill"),m(u,"interactive-bg-hover button-info-fill button-tool-bar-hover button-ghost-active-hover turn-trigger-bg-hover"),m("#18435c","button-info-hover button-floating-hover interactive-bg-hover-solid card-fill-hover"),m("#104564","state-business-tertiary"),m("#5fdeff","state-business-primary"),m("#ffb463","state-warn-primary state-warn-label"),m("#ff8893","state-error-primary"),m("#58ead3","state-success-primary state-done-primary"),m("#24759299","scrollbar-bg-l1 scrollbar-bg-l2"),m("#47c4e8","scrollbar-hover-l1 scrollbar-hover-l2");let g="--dsw-specific-";return m(e("4,17,33",n.opacity*.93),"sidebar-fill sidebar-glass-fill sidebar-glass-collapsed-fill",g),m("#08162899","sidebar-tint sidebar-wash-bottom sidebar-wash-top",g),m("#124865b5","sidebar-nav-item-active sidebar-glass-hover sidebar-glass-collapsed-hover bubble-highlight",g),m(l,"sidebar-nav-item-active-accent",g),m(s,"input-major login-input bubble",g),m(r,"menu selector tip",g),p["--dsw-font-family"]='ui-monospace, "SFMono-Regular", Consolas, "PingFang SC", "Microsoft YaHei", sans-serif',p["--ds-font-family-code"]='ui-monospace, "SFMono-Regular", Consolas, monospace',p["--jv-opacity"]=String(n.opacity),p["--jv-speed"]=String(n.speed*n.interactionSpeed),p["--jv-glow"]=String(n.effects&&n.glow?n.intensity:0),Object.fromEntries(Object.entries(p).map(([v,d])=>[v,{light:d,dark:d}]))}function oh(n){let e="",t;return{update(i){let s=JSON.stringify([i.enabled,i.hud,i.opacity,i.effects,i.intensity,i.glow,i.speed,i.interactionSpeed]);if(s===e)return;let r=t;t=i.enabled?n.overrideTokens(T0,A0(i)):void 0,r?.(),e=s},dispose(){t?.(),t=void 0,e=""}}}var C0=["发送消息","Send message","メッセージを送信","Enviar mensaje","Envoyer le message","Nachricht senden","Отправить сообщение","Enviar mensagem"],R0=["新建会话","New session","新規セッション","Nueva sesión","Nouvelle séance","Neue Sitzung","Новая сессия","Nova sessão"],lh=(n,e="")=>n.map(t=>'button[type="button"][aria-label="'+t+'"]'+e).join(","),I0=lh(C0,'[aria-busy="false"]:not([data-sending])'),P0=lh(R0);function ch(n){if(!n.isConnected||n.closest('[hidden],[inert],[aria-hidden="true"]'))return!1;let{x:e,y:t,width:i,height:s}=n.getBoundingClientRect();if(!i||!s||e+i<=0||t+s<=0||e>=innerWidth||t>=innerHeight)return!1;let r=getComputedStyle(n);return r.visibility==="visible"&&r.opacity!=="0"&&r.pointerEvents!=="none"}function Qi(n,e){let t=[...n.querySelectorAll(e)].filter(ch);return t.length===1?t[0]:void 0}function ah(n){if(!n||n.disabled||n.matches(':disabled,[aria-disabled="true"]'))return!1;let e=n.getBoundingClientRect(),t=document.elementFromPoint(e.x+e.width/2,e.y+e.height/2);return!t||!n.contains(t)?!1:(n.click(),!0)}function uh(n,e){try{if(document.hidden||!document.hasFocus()||Cn())return!1;let t=Qi(document,'[data-conversation-content][data-conversation-variant="main"]'),i=t?.dataset.conversationSession;if(!t||!i||e!==void 0&&e!==i)return!1;let s=Qi(t,"[data-conversation-scroll]");if(!s||s.closest("[data-conversation-content]")!==t)return!1;if(n!=="sendDraft"&&n!=="clear"){let f=s.scrollHeight-s.clientHeight;if(f<=0)return!1;let p=Math.round(s.clientHeight*.8),m={top:0,bottom:f,scrollUp:Math.max(0,s.scrollTop-p),scrollDown:Math.min(f,s.scrollTop+p)}[n];return!Number.isFinite(m)||Math.abs(s.scrollTop-m)<1?!1:(s.scrollTo({top:m,behavior:"instant"}),!0)}if(!e)return!1;let r=Qi(s,"[data-composer-card]");if(!r||r.closest("[data-conversation-content]")!==t||r.dataset.composerSession!==void 0&&r.dataset.composerSession!==i)return!1;let o=Qi(r,'[data-composer-input][contenteditable="true"][data-phase="plain"]');if(!o||o.matches('[aria-disabled="true"]')||r.querySelector("[data-composer-command]"))return!1;let a=Qi(r,I0);if(!a)return!1;let l=!!o.closest("[data-input-scroll]")?.querySelector("[data-composer-placeholder]");if(n==="sendDraft")return!l&&ah(a);if(!l||!a.disabled||r.querySelector("[data-composer-chip],[data-composer-quote]"))return!1;let c=Qi(document,"[data-sidebar-scrollport]")?.parentElement?.parentElement;if(!c?.querySelector("[data-sidebar-toggle]"))return!1;let u=[...c.querySelectorAll(P0)].filter(f=>!f.closest("[data-window-drag],[data-sidebar-scrollport]")&&ch(f));return u.length===1&&ah(u[0])}catch{return!1}}var L0=/^[。！？!?…；;."'”’）)」』】\]]+/u,D0=/(?:^|\s)(?:(?:mr|mrs|ms|dr|prof|st|sr|jr|vs|etc|e\.g|i\.e)|(?:[A-Za-z]\.)*[A-Za-z])\.$/i;function N0(n,e,t){let i=n[e+1];if(i&&/[\da-z_]/i.test(i))return!1;let s=n.slice(0,e+1);return!i&&!t&&/\d\.$/.test(s)?!1:!D0.test(s)}function U0(n,e){let t=0,i=0,s=0,r=!1;for(let o of n){if(++i>140)break;if(o==="."&&!N0(n,t,e)){t++;continue}if(/[。？！!?…；;\n.]/u.test(o)){let a=t+o.length,l=L0.exec(n.slice(a,a+8))?.[0]??"";return a+l.length}if(t+=o.length,/\p{Script=Han}/u.test(o)&&(r=!0),/[\s，,、:：]/u.test(o)&&!(/[, :]/.test(o)&&/\d/.test(n[t-2]??"")&&(!n[t]||/\d/.test(n[t])))&&(s=t,/[，,、:：]/u.test(o)&&i>=(r?18:45)))return t}return e&&t===n.length?t:i<140?0:s>=t/2?s:(/[\uD800-\uDBFF]/.test(n[t-1])&&t--,t)}var Zn=class{constructor(e="stream",t){this.purpose=e;this.completion=t}text="";cursor=0;sealed=!1;monitorUntil;announced=!1;lastVolume;get localOnly(){return this.purpose==="local"||this.purpose==="wake"}get pending(){return this.cursor<this.text.length}append(e){return this.sealed||this.text.length+e.length>65536?!1:(this.text+=this.text?e:e.trimStart(),!0)}finish(e){if(this.sealed||e.length>65536||!e.trim())return!1;let t=e.trimStart(),i=this.text.slice(0,this.cursor).trimEnd();return t.startsWith(i)?(this.text=t.slice(i.length),this.cursor=0,this.sealed=!0,!0):!1}shift(){for(;this.cursor<this.text.length;){let e=this.text.slice(this.cursor),t=U0(e,this.sealed);if(!t)return;let i=e.slice(0,t).trim();if(this.cursor+=t,i&&!/^[\s\p{P}]+$/u.test(i))return i}}clear(){this.text="",this.cursor=0,this.sealed=!0,this.lastVolume=void 0}};function F0(n,e){return/\p{Script=Han}/u.test(n)?"zh-CN":/[a-z]{2,}/i.test(n)?"en-GB":e}function Zo(n,e,t,i){return Number.isFinite(n)?Math.min(t,Math.max(e,n)):i}function hh(n,e,t){let i=F0(n,e.language),s=i==="en-GB",r=Zo(s?e.rateEn:e.rate,.5,2,.95),o=Zo(s?e.pitchEn:e.pitch,.5,1.5,.9),a=Zo(s?e.pauseEn:e.pause,0,800,0),l=n.trimEnd().replace(/["'”’）)」』】\]]+$/u,""),c=/[。.!！？?…]$/u.test(l)?1:/[；;:：]$/u.test(l)?.65:/[,，、]$/u.test(l)?.4:0,u=Zo(e.volume,0,1,0),f=u;if(e.adaptiveVolume){let p=/[！!]{2}|\b[A-Z]{5,}\b/u.test(n),m=n.length>=(s?90:40),g=u*(1-(p?.12:0)-(m?.05:0));f=t===void 0?g:Math.min(u,t*.4+g*.6)}return{language:i,rate:r,pitch:o,volume:f,pause:Math.round(a*c)}}var O0={wake:[540,1290,1715,.105,.066],scan:[1490,930,260,.165,.038],confirm:[780,1325,1165,.088,.05],break:[950,360,165,.07,.057]},B0=.012,Jn=class{constructor(e){this.signal=e;e.addEventListener("abort",()=>{this.analyser=void 0,this.samples.fill(128),this.stopPlayback?this.stopPlayback():this.close()},{once:!0}),this.ready=this.context.state==="suspended"?this.context.resume().catch(()=>{}):Promise.resolve()}context=new AudioContext;analyser;stopPlayback;ready;samples=new Uint8Array(1024);close(){try{this.context.close().catch(()=>{})}catch{}}get running(){return!this.signal.aborted&&this.context.state==="running"}microphone(e){let t=this.context.createAnalyser();t.fftSize=this.samples.length;let i=this.context.createMediaStreamSource(e);i.connect(t),this.signal.addEventListener("abort",()=>{i.disconnect(),t.disconnect()},{once:!0}),this.analyser=t}sample(){return!this.analyser||!this.running?!1:(this.analyser.getByteTimeDomainData(this.samples),!0)}rms(){if(!this.sample())return 0;let e=0;for(let t of this.samples)e+=((t-128)/128)**2;return Math.sqrt(e/this.samples.length)}read(e){if(!this.sample()){e.fill(128);return}let t=this.samples.length/e.length;for(let i=0;i<e.length;i++)e[i]=this.samples[Math.floor(i*t)]}chirp(e,t="wake",i="soft"){if(!(e>0)||!this.running)return!1;let[s,r,o,a,l]=O0[t],c=i==="clear",u=c?1.08:.82,f=this.context,p=f.createOscillator(),m=f.createGain(),g=f.currentTime;p.type=c?"triangle":"sine",p.frequency.setValueAtTime(s*u,g),p.frequency.exponentialRampToValueAtTime(r*u,g+a*.32),p.frequency.exponentialRampToValueAtTime(o*u,g+a*.9),m.gain.setValueAtTime(0,g),m.gain.linearRampToValueAtTime(l*Math.min(1,e)*(c?1:.65),g+.006),m.gain.exponentialRampToValueAtTime(1e-5,g+a),p.connect(m).connect(f.destination);let v=()=>{p.onended=null,p.disconnect(),m.disconnect(),this.signal.removeEventListener("abort",v)};return p.onended=v,this.signal.addEventListener("abort",v,{once:!0}),p.start(g),p.stop(g+a+.005),!0}async play(e,t,i){if(e.size===0||e.size>16*1024*1024)throw new Error("Invalid audio length");this.signal.throwIfAborted();let s=await this.context.decodeAudioData(await e.arrayBuffer());if(this.signal.throwIfAborted(),this.context.state!=="running")throw new Error("Audio suspended");let r=this.context.createBufferSource(),o=this.context.createGain();r.buffer=s,o.gain.value=t,r.connect(o).connect(this.context.destination);let a=()=>{this.stopPlayback=void 0,r.onended=null,r.disconnect(),o.disconnect()};r.onended=()=>{this.signal.aborted||(a(),i())},this.stopPlayback=()=>{r.onended=null;let l=window,c,u=!1,f=()=>{if(!u){u=!0,clearTimeout(c),l.removeEventListener("pagehide",f),r.removeEventListener?.("ended",f);try{a()}finally{this.close()}}};if(this.context.state!=="running"||document.hidden)return f();try{let p=this.context.currentTime,m=p+B0;o.gain.setValueAtTime(o.gain.value,p),o.gain.linearRampToValueAtTime(0,m),r.addEventListener("ended",f,{once:!0}),l.addEventListener("pagehide",f,{once:!0}),c=setTimeout(f,40),r.stop(m)}catch{f()}};try{r.start()}catch(l){throw a(),l}}};function Dl(n){return!n||typeof n!="object"||!("name"in n)?!1:["NotAllowedError","PermissionDeniedError","SecurityError"].includes(String(n.name))}var Jo=class{pending=!1;async acquire(e,t,i){if(e.aborted)return;if(this.pending)throw new Error("Microphone permission pending");this.pending=!0;let s;try{s=await navigator.mediaDevices.getUserMedia({audio:{echoCancellation:!0,autoGainControl:!1,noiseSuppression:t},video:!1})}finally{this.pending=!1}let r=s.getAudioTracks()[0],o=!1,a=()=>{o||(o=!0,e.removeEventListener("abort",a),r&&(r.onended=null),s.getTracks().forEach(l=>l.stop()))};if(e.aborted)return a();if(!r||r.readyState!=="live")throw a(),new Error("No live microphone track");return e.addEventListener("abort",a,{once:!0}),r.onended=()=>{a(),i()},{stream:s,track:r,stop:a}}},Ll=class{threshold;constructor(e=.055){this.threshold=fh(e)}floor=.001;consecutive=0;bridged=!1;push(e){if(!Number.isFinite(e)||e<0||e>1)return this.consecutive=0,this.bridged=!1,!1;let t=Math.max(this.threshold,Math.min(this.floor*2.8,this.threshold*1.6));return e>=t?this.consecutive++:!this.bridged&&this.consecutive>=2&&e>=t*.68?this.bridged=!0:(this.floor=Math.min(.06,this.floor*.94+e*.06),this.consecutive=0,this.bridged=!1),this.consecutive>=5}};async function dh(n,e,t,i,s){let{mic:r,noiseSuppression:o,threshold:a,limitMs:l}=e;if(n.aborted||!(l>0))return;let c=new AbortController,u=c.signal,f=()=>c.abort();n.addEventListener("abort",f,{once:!0});let p=setTimeout(f,Math.min(l,9e4)),m;u.addEventListener("abort",()=>{clearTimeout(p),clearInterval(m),n.removeEventListener("abort",f),n.aborted||i()},{once:!0});try{let g=new Jn(u);if(g.running||await g.ready,!g.running)return f();let v=await r.acquire(u,o,f);if(u.aborted||!v)return;g.microphone(v.stream);let d=new Ll(a);m=setInterval(()=>{if(!g.running)return f();d.push(g.rms())&&(f(),t())},40),i(g)}catch(g){if(u.aborted)return;f(),Dl(g)&&s()}}function fh(n){return Number.isFinite(n)?Math.min(.2,Math.max(.01,n)):.055}var $o=class{threshold;silence;frames=0;lastSound;constructor(e,t){this.threshold=fh(e),this.silence=Number.isFinite(t)?Math.min(2500,Math.max(400,t)):950}push(e,t){if(!Number.isFinite(t)||!Number.isFinite(e)||e<0||e>1)return this.frames=0,!1;let i=this.lastSound===void 0?this.threshold:this.threshold*.82;return e>=i?(++this.frames>=3||this.lastSound!==void 0)&&(this.lastSound=t):this.frames=0,this.lastSound!==void 0&&t-this.lastSound>=this.silence}};async function gh(n,e,t,i){let s=n.SpeechRecognition??n.webkitSpeechRecognition;if(!s)return;let r=new s;if(r.lang=e,r.continuous=t,r.interimResults=!1,typeof r.processLocally=="boolean"&&s.available&&await s.available({langs:[e],processLocally:!0})==="available")return r.processLocally=!0,r.processLocally===!0?{recognizer:r,local:!0}:void 0;if(!(t||i!==!0))return{recognizer:r,local:!1}}function vh(n,e){if(typeof n!="number"||!Number.isFinite(n)||n>1)return!1;let t=Number.isFinite(e)?Math.max(0,Math.min(1,e)):.5;return n>=(95-60*t)/100}function Ko(n){let e=/^(?:jarvis(?![a-z0-9_])|贾维斯|賈維斯)[，,：:。.!！?？\s-]*/i.exec(n.trim());return e?n.trim().slice(e[0].length).trim():void 0}var ph={hud:"hud",界面:"hud",全息界面:"hud",平视显示器:"hud",reactor:"reactor","3dreactor":"reactor","3d":"reactor",反应堆:"reactor","3d反应堆":"reactor",电弧反应堆:"reactor",glow:"glow",发光:"glow",光晕:"glow",发光效果:"glow"};function Nl(n){let e=n.toLowerCase().replace(/[\s，,。.!！?？-]/g,""),t=/^(?:请)?(开启|打开|显示|关闭|隐藏|turnon|turnoff|enable|disable|show|hide)(?:the)?(.+)$/.exec(e);if(!t)return;let[,i,s]=t;if(!s||!i||!Object.hasOwn(ph,s))return;let r=ph[s],o=/^(开启|打开|显示|turnon|enable|show)$/.test(i);return{[r]:o}}function es(n,e,t){let i=e.toLowerCase(),s,r=-1;for(let o of n){let a=o.lang.replace(/_/g,"-").toLowerCase();if(a.split("-")[0]!==i.split("-")[0]||o.localService!==!0&&!(t===!0&&o.localService===!1))continue;let l=(o.localService?8:0)+(a===i?4:0)+(/\b(daniel|george|oliver|ryan|arthur|male|kangkang|yunxi)\b|康康|云希/i.test(o.name)?1:0);l>r&&(s=o,r=l)}return s}var mh={status:/^(?:报告(?:系统)?状态|(?:系统)?状态报告|系统状态|report(?:system)?status|(?:system)?status(?:report)?)$/,progress:/^(?:报告)?扫描进度$|^(?:report)?scanprogress$/,scan:/^(?:开始|启动|执行|模拟|运行)(?:模拟)?扫描$|^(?:start|run|begin)(?:a)?(?:simulated)?scan$/,hello:/^(?:你好|您好|hello|hi)$/,louder:/^(?:调高|提高|增大)音量$|^volumeup$/,quieter:/^(?:调低|降低|减小)音量$|^volumedown$/,mute:/^(?:静音|关闭播报声音|mute)$/,unmute:/^(?:取消静音|解除静音|恢复播报声音|unmute)$/};function Ul(n,e){let t=n.toLowerCase().replace(/[\s，,。.!！?？-]/g,"").replace(/^(请|please)/,"");return Object.keys(mh).find(i=>(i!=="hello"||e)&&mh[i].test(t))}function Fl(n){let e=n.toLowerCase().replace(/[\s，,。.!！?？-]/g,"").replace(/^(请|please)/,"");if(/^(?:向|往)?上(?:滚动?|翻页?)$|^scrollup$/.test(e))return"scrollUp";if(/^(?:向|往)?下(?:滚动?|翻页?)$|^scrolldown$/.test(e))return"scrollDown";if(/^(?:滚动到|滚到|回到|跳到|返回)(?:顶部|最上面|开头)$|^(?:scrollto|goto)(?:the)?top$/.test(e))return"top";if(/^(?:滚动到|滚到|回到|跳到|返回)(?:底部|最下面|末尾)$|^(?:scrollto|goto)(?:the)?bottom$/.test(e))return"bottom";if(/^发送(?:当前|上屏|输入框中的?)?(?:草稿|输入框内容|内容)$|^send(?:the|current)?draft$/.test(e))return"sendDraft";if(/^清空(?:当前)?(?:会话|对话|聊天|聊天记录)$|^clear(?:the|current)?(?:conversation|chat|session)$/.test(e))return"clear"}var In={phase:"idle",message:"待机",draft:"",wave:"none"};function Qo(n){return[n.enabled,n.voice,n.language,n.autoSend,n.autoRead,n.streamRead,n.vad,n.vadSilence,n.vadThreshold,n.listenAfterBreak,n.cloudAsr,n.cloudTts,n.tts,n.rate,n.rateEn,n.pitch,n.pitchEn,n.pause,n.pauseEn,n.adaptiveVolume,n.localReply,n.cueStyle,n.volume,n.systemVoice,n.wakeSensitivity,n.noiseSuppression,n.bargeIn,n.sound].join("|")}function yh(){return!document.hidden&&document.hasFocus()}var ea=class{constructor(e){this.io=e;this.preferences=Qo(e.settings()),window.addEventListener("blur",this.stop),window.addEventListener("pagehide",this.stop),document.addEventListener("visibilitychange",this.visibility)}state=In;operation;graph;timer;preferences;disposed=!1;tone;voiceScan=!1;mic=new Jo;meter;queue;queueTimer;reading=!1;streamBlocked=!1;gapUntil=0;pauseTimer;finished=!1;explicitStream=!1;visibility=()=>{document.hidden&&this.stop()};sync(){let e=Qo(this.io.settings());(e!==this.preferences||this.io.settings().muted&&this.queue)&&(this.preferences=e,this.stop())}set(e,t,i="none",s="",r=!1){this.disposed||(this.state={phase:e,message:t,wave:i,draft:s,...r?{reviewAction:!0}:{}},this.io.update(this.state))}scanTone(){this.effectTone("scan")}confirmTone(){this.effectTone("confirm")}effectTone(e){let t=this.io.settings();if(this.disposed||!t.enabled||t.sound!==!0||!t.volume||!yh()||this.voiceScan||this.tone||["wake","listening","speaking","starting"].includes(this.state.phase))return;let i=this.tone=new AbortController,s=setTimeout(()=>i.abort(),250);i.signal.addEventListener("abort",()=>{clearTimeout(s),this.tone=void 0},{once:!0});try{let r=new Jn(i.signal);r.running?r.chirp(t.volume,e,t.cueStyle):r.ready.then(()=>{r.chirp(t.volume,e,t.cueStyle)||i.abort()}).catch(()=>i.abort())}catch{i.abort()}}wakeCue(e,t){this.io.event?.("wake"),this.voiceScan=!0;try{this.io.scan()}finally{this.voiceScan=!1}if(t.sound!==!0)return!1;try{return e.chirp(t.volume,"wake",t.cueStyle)}catch{return!1}}release(){clearTimeout(this.timer),this.timer=void 0,this.tone?.abort(),this.operation?.abort(),this.operation=void 0,this.graph=void 0,this.meter=void 0}stop=()=>{this.queue&&this.dropQueue(!0),this.release(),(this.state.phase!=="idle"||this.state.message!==In.message)&&this.set("idle",In.message)};fail(e){this.queue&&this.dropQueue(!0),this.release(),this.set("error",e),this.io.event?.("fault")}denied(){let e="麦克风未授权，已停止语音";this.fail(e),this.io.fallback?.(e)}timeout(e){clearTimeout(this.timer),this.timer=setTimeout(()=>this.fail("操作超时，语音已停止"),e)}allowed(){let e=this.io.settings();return!this.disposed&&e.enabled&&e.voice&&yh()}begin(e=!1){return!e&&this.queue&&this.dropQueue(!0),this.release(),this.preferences=Qo(this.io.settings()),this.operation=new AbortController,this.operation.signal}current(e){return!e.aborted&&this.allowed()&&this.preferences===Qo(this.io.settings())}async installLanguage(){if(!this.allowed())return this.fail("请在前台启用语音交互");let e=window,t=e.SpeechRecognition??e.webkitSpeechRecognition;if(!t?.install||!t.available)return this.fail("浏览器不支持安装本地语言包");let i=this.begin();this.set("starting","浏览器正在准备语言包"),this.timeout(12e4);try{let s=await t.install({langs:[this.io.settings().language],processLocally:!0});if(!this.current(i))return;this.release(),s?this.set("idle","本地语言包已就绪"):this.fail("未能安装语言包，请检查浏览器和语言支持")}catch{i.aborted||this.fail("无法安装语言包，请检查浏览器权限和网络")}}start(e=!1){return this.listen(e,!1)}async listen(e,t,i=!1){if(this.disposed)return;if(!this.allowed())return this.fail("请在前台启用语音交互");if(!window.isSecureContext||!navigator.mediaDevices?.getUserMedia)return this.fail("麦克风需要可信的安全上下文");let s=this.io.settings();if(i&&(!s.localReply||s.muted||!s.panel||s.collapsed))return this.stop();if(t&&(!s.bargeIn||!s.listenAfterBreak||!s.panel||s.collapsed))return this.stop();let r=this.begin();this.set("starting",t?"已打断 · 检查本地语音":"检查本地语音支持"),this.timeout(3e4);try{let o=this.graph=new Jn(r),a=await gh(window,s.language,e,!t&&!i&&s.cloudAsr);if(!this.current(r))return;if(!a&&t)return this.fail("已打断朗读，本地识别不可用");if(!a)return this.fail(e||i||!s.cloudAsr?this.io.web?"本地识别不可用，请检查浏览器语言包":"本地识别不可用，请检查语言包或使用 DSH 原生输入":"此环境不支持 Web Speech 识别");let{recognizer:l,local:c}=a;this.set("starting",c?"本地识别 · 等待麦克风授权":"浏览器识别 · 可能上传录音");let u=await this.mic.acquire(r,s.noiseSuppression===!0,this.stop);if(!u)return;if(!this.current(r))return u.stop();let f=!1,p,m=()=>{if(!f){f=!0,clearInterval(p),l.onresult=l.onend=l.onerror=null;try{l.abort()}catch{}u.stop()}};r.addEventListener("abort",m,{once:!0}),o.microphone(u.stream);let g=e,v=d=>{if(!s.vad||!l.stop||f||r.aborted)return;let h=new $o(s.vadThreshold,s.vadSilence),S=performance.now()+(d?180:0);p=setInterval(()=>{let w=performance.now();if(!(f||r.aborted||w<S||!o.running)&&h.push(o.rms(),w)){clearInterval(p),this.set("listening","已检测到停顿 · 等待转写"),this.timeout(3e3);try{l.stop?.(),u.stop()}catch{f||this.fail("识别未完成，请重试")}}},40)};if(l.onresult=d=>{if(f||!this.current(r))return;let h=!1,S=!1;for(let w=d.resultIndex;w<d.results.length;w++){let _=d.results[w];if(!_?.isFinal)continue;let T=_[0]?.transcript.trim();if(!T)continue;if(g){if(!vh(_[0]?.confidence,s.wakeSensitivity)||(T=Ko(T),T===void 0))continue;if(g=!1,S=this.wakeCue(o,s),this.set("listening","已唤醒 · 请说指令","live"),this.timeout(15e3),!T){h=s.localReply===!0&&!s.muted&&s.volume>0,h||v(S);continue}}m();let A=T;clearTimeout(this.timer),S?this.timer=setTimeout(()=>{this.current(r)&&this.accept(A,t)},125):this.accept(A,t);return}if(h){m(),clearTimeout(this.timer),this.set("starting","已唤醒 · 准备本地应答");let w=()=>{this.current(r)&&this.playCompleted(s.language==="en-GB"?"Ready.":"我在。","wake")};S?this.timer=setTimeout(w,125):w()}},l.onerror=d=>{if(!(r.aborted||f)){if(d.error==="not-allowed")return this.denied();this.fail(d.error==="no-speech"?"没有听到语音":"识别服务不可用，已停止")}},l.onend=()=>{!f&&!r.aborted&&this.stop()},c?l.processLocally!==!0:e||t||i||s.cloudAsr!==!0)return this.fail("识别模式不可用，已停止");if(l.start(u.track),f||!this.current(r))return;e||v(!t&&!i&&this.wakeCue(o,s)),this.set(e?"wake":"listening",t?"已打断 · 请说一条指令（仅本地）":e?"本地监听 · 请说 Jarvis":c?"本地识别 · 请说指令":"浏览器识别 · 可能上传录音","live"),this.timeout(e?12e4:15e3)}catch(o){if(r.aborted)return;if(Dl(o))return this.denied();this.fail(t?"已打断朗读，本地识别不可用":"无法启动识别，请检查音轨支持与麦克风权限")}}acknowledge(e,t=!0){if(!this.allowed())return;this.set("idle",e);let i=this.io.settings();i.localReply&&!i.muted&&i.volume>0?this.playCompleted(e,"local",e):t&&this.confirmTone()}report(e=!1){if(!this.allowed()||["starting","listening","wake","confirm","sending"].includes(this.state.phase))return;this.stop();let t=this.io.settings(),i=ko(t),s=t.language==="en-GB",r=s?t.hud?"Display on, ":"Display off, ":t.hud?"界面已开启，":"界面已关闭，",o=s?`simulated scan at ${i} percent.`:`模拟扫描进度百分之${i}。`;this.io.event?.("report"),this.acknowledge((e?"":r)+o)}localAction(e){let t=this.io.settings(),i=t.language==="en-GB";if(e==="hello")return this.acknowledge(i?"Hello, I am ready.":"你好，随时可以开始。");if(e==="status"||e==="progress")return this.set("idle",In.message),this.report(e==="progress");if(e==="scan"){this.set("idle",In.message),this.io.scan();let o=t.hud&&t.effects&&t.motion;return this.acknowledge(i?o?"Simulated scan started.":"Scan effects are off.":o?"已启动模拟扫描。":"扫描特效已关闭。",!1)}if(e==="mute"||e==="unmute"){let o=e==="mute";return this.io.patch({muted:o}),this.acknowledge(i?o?"Speech muted.":"Speech restored.":o?"播报已静音。":"播报声音已恢复。")}let s=e==="louder"?10:-10,r=Math.min(100,Math.max(0,Math.round(t.volume*100)+s));this.io.patch({volume:r/100}),this.acknowledge(i?`Volume at ${r} percent.`:`音量百分之${r}。`)}applyAction(e,t,i){if(i)return this.localAction(i);if(e){if(!this.io.command)return this.fail("此版本未提供该语音操作");this.set("idle","已请求界面操作"),this.io.command(e)}else t?(this.io.patch(t),this.acknowledge(this.io.settings().language==="en-GB"?"Display updated.":"已调整显示设置。")):this.fail("无法确认该界面操作")}accept(e,t){this.queue&&this.dropQueue(!0),this.release(),this.io.event?.("command");let i=Ko(e)??e,s=Fl(i),r=Nl(i),o=Ul(i,this.io.settings().localReply);s||r||o?t?(this.set("confirm","核对后执行界面操作","none",e,!0),this.timeout(6e4)):this.applyAction(s,r,o):!this.io.web&&!t&&this.io.settings().autoSend===!0?this.dispatch(e):(this.set("confirm",this.io.web?"核对后填入网页输入框，不自动发送":"确认后发送给当前会话","none",e),this.timeout(6e4))}async confirm(){if(this.state.phase==="confirm"){if(!this.allowed())return this.stop();if(this.state.reviewAction){let e=Ko(this.state.draft)??this.state.draft;this.release(),this.applyAction(Fl(e),Nl(e),Ul(e,this.io.settings().localReply));return}await this.dispatch(this.state.draft)}}async dispatch(e){if(!this.allowed())return this.stop();let t=this.begin();this.set("sending",this.io.web?"正在填入网页输入框":"正在提交给 DSH"),this.timeout(6e4);let i=!1;try{i=await this.io.send(e)}catch{}this.current(t)&&(this.release(),i?(this.set("idle",this.io.web?"已填入网页输入框，尚未发送":"已交给 DSH"),this.confirmTone()):this.fail(this.io.web?"无法填入，请检查网页输入框":"DSH 未确认发送，请检查当前会话"))}dropQueue(e){clearTimeout(this.queueTimer),clearTimeout(this.pauseTimer),this.queueTimer=this.pauseTimer=void 0,this.gapUntil=0,this.queue?.clear(),this.queue=void 0,this.reading=!1,this.streamBlocked=e}beginStream(){this.disposed||(this.queue?.purpose==="reply"&&this.stop(),this.cancelStream(),this.explicitStream=!0,this.finished=!1,this.canStream()&&(this.streamBlocked=!1,this.queue=new Zn,this.boundQueue()))}cancelStream(){if(this.streamBlocked=!0,this.queue?.purpose!=="stream")return;let e=this.reading;this.dropQueue(!0),e&&this.stop()}canStream(){let e=this.io.settings();return this.allowed()&&!e.muted&&(!this.queue||this.queue.purpose==="stream")&&e.autoRead===!0&&e.streamRead===!0&&!["confirm","listening"].includes(this.state.phase)&&(this.state.phase!=="starting"||this.reading)}boundQueue(){clearTimeout(this.queueTimer),this.queueTimer=setTimeout(()=>this.cancelStream(),12e4)}stream(e){if(!(!e||this.disposed||this.streamBlocked||this.finished&&(this.explicitStream||this.queue))){if(!this.canStream())return this.cancelStream();if(this.finished=!1,this.queue??=new Zn,!this.queue.append(e))return this.cancelStream();this.boundQueue(),this.pump()}}finish(e){if(!(this.disposed||this.finished)){if(this.finished=!0,this.streamBlocked||!this.canStream()||!e.trim()){this.cancelStream(),this.explicitStream||(this.streamBlocked=!1);return}if(this.queue??=new Zn,clearTimeout(this.queueTimer),!this.queue.finish(e))return this.cancelStream();this.pump()}}pump(){let e=this.queue;if(!e||this.pauseTimer||this.reading&&this.operation)return;let t=this.io.settings();if(!this.allowed()||t.muted||e.purpose==="reply"&&!t.autoRead||e.localOnly&&!t.localReply||e.purpose==="stream"&&!this.canStream())return this.stop();let i=this.gapUntil-performance.now();if(i>0&&e.pending){this.set("speaking","句间停顿"),this.pauseTimer=setTimeout(()=>{this.pauseTimer=void 0,this.queue===e&&this.pump()},Math.ceil(i));return}let s=e.shift();if(s){this.reading=!0;let r=hh(s,t,e.lastVolume);e.lastVolume=r.volume,this.speak(s,r)}else if(e.sealed){let r=this.reading;this.dropQueue(e.purpose!=="stream"&&this.streamBlocked),r&&(this.release(),e.purpose==="wake"?this.listen(!1,!1,!0):this.set("idle",e.completion??In.message))}else this.reading&&this.set("speaking","等待下一句")}spoken(e,t){if(!e.aborted){if(!this.reading||!this.current(e))return this.stop();this.release(),this.gapUntil=performance.now()+t,this.pump()}}playCompleted(e,t,i){if(this.stop(),!this.allowed()||this.io.settings().muted)return;let s=new Zn(t,i);if(!s.finish(e))return this.fail("内容过长或为空，未朗读");this.queue=s,this.pump()}reply(e){let t=this.io.settings();!this.allowed()||t.muted||!t.autoRead||!e.trim()||this.queue?.purpose==="wake"||["confirm","listening","starting"].includes(this.state.phase)||this.playCompleted(e,"reply")}preview(){if(!this.allowed())return this.fail("请先启用语音交互");let e=this.io.settings();if(e.muted)return this.fail("播报已静音");this.playCompleted(e.language==="en-GB"?"Voice ready, how may I help?":"系统已就绪，有什么可以帮你？","preview")}speak(e,t){let i=this.io.settings(),s=this.begin(!0);if(i.muted||!this.queue)return this.stop();let r;try{this.queue.localOnly&&(r=this.io.localClip?.(e))}catch{return this.fail("无法读取本地短答")}if(r||i.tts==="bridge"){if(!r&&this.io.web)return this.fail("网页模式未提供外部合成适配器");this.speakLocal(e,s,i,t,r);return}let o=window.speechSynthesis;if(!o||typeof o.getVoices!="function"||!window.SpeechSynthesisUtterance)return this.fail("当前环境不支持系统语音");if(o.speaking||o.pending||o.paused)return this.fail("系统语音正在被占用");try{if(!o.getVoices().length){this.set("starting","正在获取系统音色"),this.timeout(4e3),o.addEventListener?.("voiceschanged",()=>{this.current(s)&&this.speakSystem(o,e,i,s,t)},{signal:s,once:!0});return}this.speakSystem(o,e,i,s,t)}catch{s.aborted||this.fail("无法获取系统音色")}}onPlayback(e,t){!this.current(e)||!this.queue||(this.queue.announced||(this.queue.announced=!0,this.io.event?.("speak")),this.queue.localOnly||this.watchInterruption(e,t))}watchInterruption(e,t){if(t.bargeIn!==!0||!t.panel||t.collapsed||!this.current(e)||!window.isSecureContext||!navigator.mediaDevices?.getUserMedia)return;let i=performance.now();this.queue&&this.reading&&(this.queue.monitorUntil??=i+9e4);let s=this.queue?.monitorUntil===void 0?9e4:this.queue.monitorUntil-i,r=this.state.message;dh(e,{mic:this.mic,noiseSuppression:t.noiseSuppression===!0,threshold:t.vadThreshold,limitMs:s},()=>{if(this.current(e)&&(this.stop(),this.io.event?.("interrupt"),this.io.interrupted?.(),this.effectTone("break"),!(!t.listenAfterBreak||!t.bargeIn||!t.panel||t.collapsed))){if(!this.tone){this.listen(!1,!0);return}this.set("starting","已打断 · 准备本地听写"),this.timer=setTimeout(()=>{this.allowed()?this.listen(!1,!0):this.stop()},90)}},o=>{this.current(e)&&(this.meter=o,this.set("speaking",o?r+" · 麦克风开启":r,o?"live":"simulated"))},()=>{e.aborted||this.denied()})}speakSystem(e,t,i,s,r){if(!this.current(s)||this.io.settings().muted)return this.stop();let o=this.queue?.localOnly,a=r.language===i.language,l=!o&&a&&i.cloudTts===!0;try{let c=e.getVoices(),u=i.systemVoice?c.filter(S=>S.voiceURI===i.systemVoice):c,f=a?void 0:this.io.voiceFor?.(r.language),p=f?c.filter(S=>S.voiceURI===f):c,m=a?es(u,r.language,l)??(o?es(c,r.language,!1):void 0):es(p,r.language,!1)??es(c,r.language,!1)??es(u,i.language,!1);if(!m)return this.fail(o?"没有可用的本地应答音色":"没有符合语言和隐私设置的音色");let g=m.localService;if(e.speaking||e.pending||e.paused)return this.fail("系统语音正在被占用");let v=new SpeechSynthesisUtterance(t);v.voice=m,v.lang=m.lang,v.pitch=r.pitch,v.rate=r.rate,v.volume=r.volume;let d=!1,h=!1;if(s.addEventListener("abort",()=>{if(v.onstart=v.onpause=v.onend=v.onerror=null,h)try{e.cancel()}catch{}},{once:!0}),v.onstart=()=>{d||!h||!this.current(s)||(d=!0,this.onPlayback(s,i))},v.onpause=()=>{h&&i.bargeIn&&this.stop()},v.onend=()=>{h&&(h=!1,queueMicrotask(()=>this.spoken(s,r.pause)))},v.onerror=()=>{h&&(h=!1,s.aborted||this.fail("系统语音播放失败"))},this.set("speaking",g?"本地系统音色":"远程系统音色 · 可能上传文字","simulated"),this.timeout(this.queue?.purpose==="wake"?8e3:9e4),!this.current(s)||this.io.settings().muted)return this.stop();if(!v.voice||v.voice.localService!==g||g!==!0&&!(g===!1&&l&&this.io.settings().cloudTts===!0))return this.fail("系统音色未通过隐私检查");h=!0,e.speak(v)}catch{s.aborted||this.fail("系统语音播放失败，请检查音色")}}async speakLocal(e,t,i,s,r){this.set("starting",r?"准备本地短答":"本地语音合成中"),this.timeout(this.queue?.purpose==="wake"?8e3:9e4);try{let o=this.graph=new Jn(t);if(!this.current(t)||this.io.settings().muted)return this.stop();let a=r;if(!a){if(!this.io.bridge||this.io.web||this.io.settings().tts!=="bridge")return this.fail("尚未接入本地语音合成服务");a=await this.io.bridge(e,{language:s.language,rate:s.rate,pitch:s.pitch,volume:s.volume,signal:t})}if(!this.current(t)||(await o.play(a,s.volume,()=>this.spoken(t,s.pause)),!this.current(t)))return;this.set("speaking",r?"本地短答":"本地合成","simulated"),this.onPlayback(t,i)}catch{t.aborted||this.fail(r?"本地短答播放失败":"本地语音合成或播放失败")}}samples(e){if(this.state.wave==="live"&&this.meter)return this.meter.read(e);if(this.state.wave==="live"&&this.graph)return this.graph.read(e);if(this.state.wave!=="simulated"){e.fill(128);return}let t=performance.now()*this.io.settings().speed/1e3;for(let i=0;i<e.length;i++){let s=i/e.length;e[i]=128+46*Math.sin(Math.PI*s)*(1+.6*Math.cos(t*13))*Math.sin(39*s-t*15)}}dispose(){this.disposed||(window.removeEventListener("blur",this.stop),window.removeEventListener("pagehide",this.stop),document.removeEventListener("visibilitychange",this.visibility),this.stop(),this.disposed=!0)}};function _h(n){let{web:e,scope:t,storage:i,layer:s}=n,r;try{r=Yo(i.getItem(Bs))}catch{r={...Os}}let o={settings:r,voice:In,status:"offline",scan:0,quick:!1,layoutRevision:0,clipCount:0,alert:"",journal:[],failure:""},a,l=!1,c=new Map,u=new Map,f=new Set;function p(R){if(!l){o={...o,...R};for(let j of f)j()}}function m(R){!l&&r.enabled&&r.journal&&p({journal:Wu(o.journal,R)})}function g(){p({journal:[]})}function v(R){l||!r.enabled||(a="graphics",p({alert:R}),m("flat"))}function d(){l||!r.enabled||(P({voice:!1}),a="microphone",p({alert:"麦克风未获授权。已关闭语音，界面与键盘仍可使用。"}),m("fault"))}function h(){r.enabled&&r.hud&&r.effects&&r.motion&&!document.hidden&&document.hasFocus()&&(m("scan"),p({scan:o.scan+1}),r.sound&&S.scanTone())}let S=new ea({web:e,command:_,interrupted:()=>w.syncAccess(!0),settings:()=>r,patch:P,scan:h,send:R=>r.enabled&&r.voice&&!r.collapsed&&r.panel&&(!e||r.pageAccess)&&w.send(R),fallback:d,voiceFor:R=>u.get(R),localClip:R=>r.enabled&&r.voice&&r.localReply&&!r.muted?c.get(R):void 0,event:m,update:R=>p({voice:R}),bridge:n.bridge}),w=n.connect({status:R=>p({status:R}),scan:()=>{r.replyScan&&h()},canRead:()=>r.enabled&&r.voice&&r.panel&&!r.collapsed&&r.autoRead&&!r.muted&&!document.hidden&&document.hasFocus()&&!Cn()&&!(e&&o.quick)&&!!t.querySelector("[data-jv-panel=console]:not([inert])"),canStream:()=>r.streamRead,beginStream:()=>S.beginStream(),stream:R=>S.stream(R),finish:R=>S.finish(R),cancelStream:()=>S.cancelStream(),read:R=>S.reply(R),onSwitch:()=>{S.stop(),p({pending:void 0,notice:"",journal:[]})}},()=>r,()=>P({...Yn,pageAccess:!1}));function _(R){let j=w.activeId();if(!j||!r.voice||!r.enabled||e&&!r.pageAccess||!document.hasFocus()||Cn()){p({notice:e?"请先允许当前页面适配，并关闭弹窗。":"当前会话不可操作。"});return}p(R==="sendDraft"||R==="clear"?{pending:{kind:R,target:j},notice:""}:{notice:n.action(R,j)?"":"未找到可滚动的对话区。"})}function T(R,j){R===o.pending&&(p({pending:void 0}),j&&requestAnimationFrame(()=>{l||!document.hasFocus()||document.hidden||Cn()||!r.enabled||!r.voice||e&&(!r.pageAccess||o.quick)||w.activeId()!==R.target||p({notice:n.action(R.kind,R.target)?"已交给当前页面处理。":"未找到唯一且可用的原生控件，未执行。"})}))}function A(){S.stop(),w.syncAccess(!0),p({pending:void 0,notice:""})}function C(){document.hidden&&D()}function D(){U(),A()}function M(R){if(!(l||!r.enabled)){r={...r,...Yn,enabled:!1,pageAccess:!1,tts:"system"},u.clear(),c.clear(),U(),S.sync(),w.syncAccess(!0),s.dispose();try{i.setItem(Bs,$i(r))}catch{}p({settings:r,quick:e,pending:void 0,failure:R,clipCount:0,alert:"",journal:[]})}}function x(){Fs({},i),p({layoutRevision:o.layoutRevision+1})}function P(R){if(l)return;let j=r;r={...r,...R},R.cloudTts!==void 0||R.tts!==void 0?(u.clear(),r.systemVoice=""):R.language&&R.language!==j.language&&(u.set(j.language,j.systemVoice),r.systemVoice=u.get(r.language)??""),r.enabled||(r.pageAccess=!1),e&&(r.autoSend=!1,r.pageAccess||(r.autoRead=!1),j.pageAccess&&!r.pageAccess&&Object.assign(r,Yn)),r.autoRead||(r.streamRead=!1),r.bargeIn||(r.listenAfterBreak=!1),(!r.voice||!r.enabled)&&(r={...r,...Yn,tts:"system"}),r.voice&&!r.panel&&(R.panel===!1?Object.assign(r,Yn,{tts:"system"}):r.panel=!0),r.voice||u.clear(),r.localReply||c.clear(),(!r.panel||r.collapsed||!r.voice||j.autoRead&&!r.autoRead||j.streamRead&&!r.streamRead)&&S.stop(),w.syncAccess(),r.tts==="bridge"&&(r.cloudTts=!1),(!r.enabled||!r.effects||!r.hud||!r.motion||!r.click)&&U(),S.sync();try{s.update(r)}catch{M("主题接口异常，已恢复原生界面。");return}try{i.setItem(Bs,$i(r))}catch{}p({settings:r,clipCount:c.size,failure:r.enabled?"":o.failure,alert:!r.enabled||R.voice===!0&&a==="microphone"||R.reactor===!1&&a==="graphics"?"":o.alert,journal:!r.enabled||!r.journal?[]:o.journal,pending:r.enabled&&r.panel&&!r.collapsed&&r.voice?o.pending:void 0,notice:r.voice?o.notice:"",quick:o.quick&&(e||r.enabled&&r.panel&&!r.collapsed)}),j.muted!==r.muted&&m(r.muted?"mute":"unmute")}function O(R=!1){!r.enabled||!r.voice||Cn()||e&&o.quick||!t.querySelector("[data-jv-panel=console]:not([inert])")||((r.collapsed||!r.panel)&&P({panel:!0,collapsed:!1}),A(),S.start(R))}function z(R){if(!r.enabled||R.defaultPrevented||R.isComposing||R.repeat||!R.isTrusted||R.target instanceof Element&&R.target.closest("input,textarea,select,[contenteditable=true],[role=textbox],[role=dialog],[data-jv-capture]"))return;let j=jo(R);if(!(!j||!yi.some(re=>r[re]===j)||Cn()||e&&o.quick||o.pending||t.querySelector("dialog.jv-notice[open]"))){if(j===r.muteKey){R.preventDefault(),P({muted:!r.muted});return}if(j===r.wakeKey&&r.voice){R.preventDefault(),o.voice.phase==="wake"?A():O(!0);return}j===r.hudKey&&(R.preventDefault(),P({hud:!r.hud})),j===r.speakKey&&r.voice&&(R.preventDefault(),["idle","error"].includes(o.voice.phase)?O():A())}}let V=new Set;function X(R){if(!r.enabled||document.hidden||!document.hasFocus()||!r.hud||!r.effects||!r.motion||!r.click||!R.isPrimary||R.button!==0||matchMedia("(prefers-reduced-motion: reduce)").matches||V.size>=5)return;let j=document.createElement("div");j.setAttribute("aria-hidden","true"),j.style.cssText="pointer-events:none;position:fixed;z-index:30;box-sizing:border-box;width:54px;height:54px;border:1px solid #5beaff;border-radius:50%;left:"+(R.clientX-27)+"px;top:"+(R.clientY-27)+"px",(e?t:document.body).append(j),V.add(j);let re=j.animate([{opacity:.86,transform:"scale(.1)"},{opacity:0,transform:"scale(1.5)"}],{duration:490/(r.speed*r.interactionSpeed),easing:"ease-out"});re.oncancel=re.onfinish=()=>{j.remove(),V.delete(j)}}function U(){for(let R of V)R.getAnimations().forEach(j=>j.cancel()),R.remove();V.clear()}function q(){l||(l=!0,window.removeEventListener("blur",D),document.removeEventListener("visibilitychange",C),window.removeEventListener("keydown",z),window.removeEventListener("pointerdown",X),U(),f.clear(),u.clear(),c.clear(),o={...o,clipCount:0,journal:[],pending:void 0,voice:In,settings:{...r,...Yn,pageAccess:!1}},S.dispose(),w.dispose(),s.dispose())}try{s.update(r),window.addEventListener("blur",D),document.addEventListener("visibilitychange",C),window.addEventListener("keydown",z),window.addEventListener("pointerdown",X,{passive:!0})}catch(R){throw q(),R}return{snapshot:()=>o,subscribe(R){return f.add(R),()=>{f.delete(R)}},patch:P,fallback:M,loadClips(R){l||!r.enabled||!r.voice||!r.localReply||(A(),c.clear(),c=R,p({clipCount:c.size}))},clearJournal:g,degrade:v,dismiss:()=>p({alert:""}),resetLayout:x,voice:S,session:w,start:O,scan:h,dispose:q,web:e,scope:t,storage:i,resolveCommand:T,stop:A,toggleQuick(){n.openSettings?.()||(e&&A(),p({quick:!o.quick}))},hasBridge:()=>!!n.hasBridge?.(),openNative:()=>!!n.openNative?.(),reset(){p({alert:"",journal:[]}),S.stop(),x(),P({...Os});try{i.removeItem(Bs)}catch{}}}}function xh(n){let e=_h({web:!1,scope:document,layer:oh(n.theme),storage:{getItem:o=>localStorage.getItem(o),setItem:(o,a)=>localStorage.setItem(o,a),removeItem:o=>localStorage.removeItem(o)},connect:o=>rh(n,{...o,blocked:a=>n.get("conversation")?.blocks.storeFor(a).getSnapshot()!==void 0}),action:uh,bridge:async(o,a)=>{let l=n.get("jarvisLocalVoice");if(!l)throw Error("Local voice bridge unavailable");return l.synthesize(o,a)},hasBridge:()=>!!n.get("jarvisLocalVoice"),openSettings(){let o=n.get("settingsNavigation");return o?(o.open({section:"jarvis-hud"}),!0):!1},openNative(){let o=n.get("pluginNavigation");return o?(o.openBundle("@deepseek-ai/dsh-experimental-voice-input-bundle"),!0):!1}}),t=sh(()=>e.snapshot().settings),i=e.snapshot(),s=e.subscribe(()=>{let o=e.snapshot();o.status===i.status&&o.settings===i.settings||(i=o,o.status==="streaming"&&o.settings.enabled?t.start():t.stop())}),r=e.dispose;return e.dispose=()=>{s(),t.dispose(),r()},e}var bh=`/* This sheet exists only during the enabled lifetime. No generated class names or DOM rewrites. */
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
body :where(button, [role='button'], input, textarea, [contenteditable='true']):focus-visible {
  outline-color: #4deaff;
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
@media (prefers-reduced-motion: no-preference) {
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
@media (min-height: 580px) {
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
`;var Ol=`.jv {
  font:
    13px/1.5 ui-monospace,
    'SFMono-Regular',
    Consolas,
    'PingFang SC',
    'Microsoft YaHei',
    sans-serif;
  color: #d5f2ff;
  color-scheme: dark;
  font-variant-numeric: tabular-nums;
  text-align: left;
  -webkit-app-region: no-drag;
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
.jv :is(button, input, select):focus-visible {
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
  width: min(263px, calc(100vw - 24px));
  max-height: calc(100dvh - 94px);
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
  gap: 0;
  padding: 5px 8px 5px 15px;
  border-bottom: 1px solid #2b688252;
}
.jv-panel header button {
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
  font-size: 11px;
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
  font-size: 10px;
  letter-spacing: 0.045em;
  color: #88b0c6;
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
  font-size: 11px;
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
.jv-mini svg {
  width: 26px;
  height: 26px;
}
.jv-settings {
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
  font: 600 22px/1.5 system-ui;
  color: #eefaff;
}
.jv-settings h3 {
  font: 600 16px/1.6 system-ui;
  margin-right: auto;
  color: #dff7ff;
}
.jv-settings header {
  padding: 0 0 18px;
}
.jv-settings small {
  font: 11px/2 monospace;
  letter-spacing: 0.16em;
  color: #00e8ff;
}
.jv-settings > section {
  padding: 18px 0 12px;
  border-top: 1px solid #29516d;
}
.jv-settings p {
  font-family: system-ui;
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
  grid-template-columns: 1fr auto;
  gap: 7px;
}
.jv-slide output {
  color: #61e6fa;
}
.jv-slide input {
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
    max-height: calc(100dvh - 16px);
  }
}
@media (max-width: 600px) {
  .jv-settings {
    padding: 14px;
  }
  .jv-settings header {
    flex-wrap: wrap;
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
  width: min(245px, calc(100vw - 24px));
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
  font: 14px/1.6 system-ui;
  margin: 10px 0;
}
.jv-notice footer {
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
  font: 12px/1.6 monospace;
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
.jv-settings .jv-line {
  flex-wrap: wrap;
}
.jv-settings .jv-slide output {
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
  font-size: 11px;
  letter-spacing: 0.12em;
}
.jv-panel[data-live] .jv-grip svg {
  color: #ffbb70;
}
.jv-panel .jv-body time {
  font-family: ui-monospace, 'SFMono-Regular', Consolas, monospace;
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
  font-size: 11px;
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
  grid-template-columns: 60px 25px 1fr;
  align-items: center;
  gap: 6px;
  line-height: 26px;
  color: #c9e0e9;
  font-size: 11px;
  border-bottom: 1px solid #5886a01c;
}
.jv-journal .jv-body time {
  font-size: 10px;
  color: #82a9bc;
}
.jv-journal li b {
  font-size: 10px;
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
@media (prefers-reduced-motion: no-preference) {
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
`;var V0="jarvis-hud",H0=["slots","theme","sessions"],Bl=class extends lt.default.Component{state={broken:!1};static getDerivedStateFromError(){return{broken:!0}}componentDidCatch(){this.props.failure("界面组件异常，已恢复原生主题。")}render(){return this.state.broken?null:this.props.children}};function G0(n){try{W0(n)}catch{console.warn("[J.A.R.V.I.S.] Client initialization stopped. Native controls remain available.")}}function W0(n){let e=xh(n),t=[];try{let c=function(g){return function(d){let{settings:h}=l();return lt.default.createElement(Bl,{key:String(h.enabled),failure:e.fallback},lt.default.createElement(g,{...d}))}},u=function(){let{settings:g,scan:v,status:d}=l();return!g.enabled||!g.hud?null:(0,Sh.createPortal)(lt.default.createElement("div",{"data-jv-back":"","aria-hidden":"true",style:{position:"fixed",inset:0,zIndex:-1,pointerEvents:"none"}},lt.default.createElement("div",{"data-jv-zone":""}),lt.default.createElement(Gu,{streaming:d==="streaming",settings:g,scan:v,onFailure:e.fallback,onDegrade:e.degrade})),document.body)},f=function(){let g=l(),{settings:v}=g;if(!v.enabled)return null;let d=v.effects&&v.motion;return lt.default.createElement(lt.default.Fragment,null,lt.default.createElement("style",{"data-jv-theme":""},bh),lt.default.createElement("style",null,Ol),lt.default.createElement("span",{hidden:!0,"data-jv-core":v.hud&&v.effects&&v.reactor||void 0,"data-jv-fx":v.effects||void 0,"data-jv-stream":d&&v.stream||void 0,"data-jv-hover":d&&v.hover||void 0}),(v.panel||v.diagnostics||v.journal)&&lt.default.createElement($u,{runtime:e,state:g}))},p=function({sessionId:g,useAccess:v}){let{settings:{enabled:d}}=l(),h=v("session/prompt")===!0;return(0,lt.useLayoutEffect)(()=>d&&g?e.session.bind(g,h):void 0,[d,g,h]),null},m=function(){return lt.default.createElement(lt.default.Fragment,null,lt.default.createElement("style",null,Ol),lt.default.createElement(nh,{runtime:e,state:l()}))};var i=c,s=u,r=f,o=p,a=m;n.effect(()=>e.dispose,"jarvis: visual and voice lifetime");let l=()=>(0,lt.useSyncExternalStore)(e.subscribe,e.snapshot);t.push(n.slots.inject("shell.overlay",function*(){let g=n.slots.spec("shell.background");g||(yield n.slots.register({name:"shell.overlay",id:"jarvis.backplane",order:-100,children:{"shell.background":{kind:"list",scope:"root"}}},c(function({renderSlot:d}){return lt.default.createElement(lt.default.Fragment,null,d("shell.background",{}))}))),!g||g.kind==="list"&&g.scope==="root"?yield n.slots.inject("shell.background",()=>n.slots.register({name:"shell.background",id:"jarvis.reactor"},c(u))):yield n.slots.register({name:"shell.overlay",id:"jarvis.fallback"},c(u)),yield n.slots.register({name:"shell.overlay",id:"jarvis.panel",order:5},c(f))})),t.push(n.slots.inject("conversation.input.overlay",()=>n.slots.register({name:"conversation.input.overlay",id:"jarvis.session"},c(p)))),t.push(n.slots.inject("settings.section",()=>n.slots.register({name:"settings.section",id:"jarvis-hud",label:"J.A.R.V.I.S.",order:55},c(m))))}catch(l){for(let c of t.reverse())try{c()}catch{}throw e.dispose(),l}}
return module.exports;}});
