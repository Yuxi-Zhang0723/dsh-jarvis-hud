window.__ModuleLoader__.load({id:"dsh-jarvis-hud",factory:(require)=>{let __jarvisThreeMarker;const module={exports:{}};const exports=module.exports;
"use strict";var zd=Object.create;var ds=Object.defineProperty;var Vd=Object.getOwnPropertyDescriptor;var Hd=Object.getOwnPropertyNames;var Gd=Object.getPrototypeOf,Wd=Object.prototype.hasOwnProperty;var jd=(n,e)=>{for(var t in e)ds(n,t,{get:e[t],enumerable:!0})},Tc=(n,e,t,i)=>{if(e&&typeof e=="object"||typeof e=="function")for(let r of Hd(e))!Wd.call(n,r)&&r!==t&&ds(n,r,{get:()=>e[r],enumerable:!(i=Vd(e,r))||i.enumerable});return n};var En=(n,e,t)=>(t=n!=null?zd(Gd(n)):{},Tc(e||!n||!n.__esModule?ds(t,"default",{value:n,enumerable:!0}):t,n)),qd=n=>Tc(ds({},"__esModule",{value:!0}),n);var ly={};jd(ly,{apply:()=>oy,inject:()=>sy,name:()=>ry});module.exports=qd(ly);var dt=En(require("react"),1),Dd=require("react-dom");var It=En(require("react"),1);var fs=[60,30,20,12],ps=class{previous;deadline=0;activeAt;step=0;pressure=0;stable=0;ceiling=0;adaptive=!1;idle=!1;get fps(){return this.idle?12:fs[this.step]}get quality(){return!this.adaptive||this.fps===this.ceiling?1:this.fps===30?.8:this.fps===20?.6:.38}pause(){this.previous=void 0,this.deadline=this.pressure=this.stable=0}activity(e){return this.activeAt=e,this.idle?(this.idle=!1,this.pause(),!0):!1}sleep(e){return Math.max(0,Math.floor(this.deadline-e-1e3/60))}tick(e,t,i=!1){(this.ceiling!==t.fps||this.adaptive!==t.adaptive)&&(this.pause(),this.ceiling=t.fps,this.adaptive=t.adaptive,this.step=fs.indexOf(t.fps),this.activeAt=e),this.activeAt??=e;let r=t.adaptive&&e-this.activeAt>=15e3;if(r!==this.idle&&(this.idle=r,this.pressure=this.stable=0),!i&&e+.75<this.deadline)return null;let s=this.previous===void 0?0:Math.max(0,e-this.previous);if(this.previous=e,t.adaptive&&!r&&!i&&s>0){let c=s>1e3/this.fps*1.4;this.pressure=Math.max(0,this.pressure+(c?2:-1)),this.stable=c?0:this.stable+s,(this.pressure>=12||this.stable>=8e3)&&(this.step=this.pressure>=12?Math.min(fs.length-1,this.step+1):Math.max(fs.indexOf(t.fps),this.step-1),this.pressure=this.stable=0)}let o=1e3/this.fps,l=i?0:Math.max(0,e-(this.deadline||e));return this.deadline=e+o-Math.min(l,o/2),Math.min(100,s)/1e3}},ms=class{time=0;spin=0;pulse=0;drift=0;flow=0;boost=0;quality=1;advance(e,t,i,r=1){e>0&&(this.quality+=(this.quality-r)*Math.expm1(-e*3));let s=e*t.speed;if(s<=0)return;let o=i?t.streamBoost:0,l=o>this.boost?5:2.5,c=(this.boost-o)*Math.expm1(-l*s),a=Math.max(0,o*s-c/l);this.boost+=c,this.time+=s,this.spin+=(s+.18*a)*t.spin,this.pulse+=(s+.25*a)*t.pulse,this.drift+=(s+.38*a)*t.drift,this.flow+=(s+.85*a)*t.flow}density(e){return Math.min(204,Math.round(e*(1+this.boost*.35)*this.quality))}energy(e){return e*(Math.sin(this.pulse*.94)+.17*Math.sin(this.pulse*2.82))*.8}disturbance(e){let t=this.pulse;return e*(.72*Math.sin(1.35*t)+.28*Math.sin(3.1*t))*(1+this.boost*.16)}};function Fa(n,e){let t=new Path2D,i=0,r=e%4===1?[...n].reverse():n;for(let[s,[o,l]]of r.entries())if(!s)t.moveTo(o,l);else{let[c,a]=r[s-1];i+=Math.hypot(o-c,l-a),t.lineTo(o,l)}return{path:t,length:i,delay:e*.61803398875%1}}function Ac(n,e,t,i,r){let{floating:s,light:o}=t,{quality:l,flow:c,boost:a}=r;n.save(),n.lineCap="round";for(let[h,{path:d,length:m,delay:g}]of e.entries()){let T=function(A,C,I,S,b=_){let P=Math.max(0,p-C),F=p-A-P;F<=0||(n.lineDashOffset=-P,n.globalAlpha=Math.min(1,S*y),n.strokeStyle=b,n.lineWidth=I,n.setLineDash([F,v]),n.stroke(d))};var u=T;let v=m*1.53+94,p=(c*(s?27:62)+g*v)%v;if(p>m||!m)continue;let y=Math.sin(p/m*Math.PI)**.58*(s?.44:.84),M=Math.min(m*.17,(s?15:37)*(1+.4*a)),_=h%7?o?"#00688c":"#18dbff":o?"#b5570c":"#ffb460";i.glow&&l>.6&&T(0,M*.67,3.6,.13*i.intensity),l>.52&&(T(.42*M,M,1,.35),T(1.12*M,1.24*M,.9,.4)),T(0,.42*M,1.2,.88),T(0,2,1.85,1,o?_:"#cefbff")}n.restore()}var wr=2*Math.PI,ys=n=>n?"#006284":"#62d5ff",vs=n=>n?"#ae5200":"#ff9522";function tt(n,e,t,i=1){n.strokeStyle=t,n.lineWidth=i,n.beginPath();for(let[r,s]of e)n.lineTo(r,s);n.stroke()}function Cc(n,e){let{w:t,h:i,light:r}=e,s=[],o=ys(r),l=t/2-9,c=i/2-9;if(l<58||c<65)return s;let a=Math.min(29,t*.036);for(let u of[-1,1])for(let h of[-1,1]){n.save(),n.scale(u,h),n.translate(-l,-c);let d=Math.min(l*.67,340),m=Math.min(.28*d,76);tt(n,[[0,42],[0,11],[11,0],[m,0],[m+6,6],[d,6]],o+"4d",.9),tt(n,[[13,5],[m-5,5]],o+"95",1.6),tt(n,[[d-26,6],[d-12,6]],vs(r)+"94",1.6);for(let g=0;g<10;g++)n.fillStyle=o+"52",n.fillRect(4,24+g*5,g%3?3:6,.8);for(let g=0;g<3;g++){let v=c*(.26+.072*g),p=1+g*4,f=[[p,v],[p,c*.57+g*5],[a+p,c*.57+g*5+a],[a+p,c*.79+g*10]];tt(n,f,o+(g?"2c":"52"),.8),g===1&&(s.push(f.map(([y,M])=>[(y-l)*u,(M-c)*h])),n.strokeStyle=o+"62",n.beginPath(),n.arc(a+p,c*.79+g*10,2,0,wr),n.stroke())}n.restore()}for(let u of[-1,1])n.save(),n.scale(u,1),n.translate(-l,0),tt(n,[[1,-46],[1,-19],[6,-14],[6,14],[1,19],[1,46]],o+"66"),tt(n,[[10,-5],[15,0],[10,5]],vs(r)+"bc",1.5),n.restore();return s}function Rc(n,e,t,i){let{side:r}=e;if(!t.depth||r<180)return;n.save(),n.globalAlpha=Math.min(1,t.depth*(.68+i.boost*.13))*i.quality,n.scale(r/500,r/500);let s=i.spin,o=t.depth*3.5;n.translate(o*Math.sin(s*.32),o*Math.cos(s*.29)),n.rotate(-s*.025);for(let l=0;l<6;l++){n.rotate(wr/6),n.beginPath(),n.arc(266,0,1,0,wr),n.fillStyle="#93fcffbf",n.fill(),n.strokeStyle="#36cce97a",n.lineWidth=.65,n.beginPath(),n.arc(0,0,266,0,.32),n.stroke(),tt(n,[[266,0],[271,4],[271,11]],"#36cce97a",.75);for(let c=0;c<5;c++){let a=c*.026+.4,u=c===0?272:268,h=Math.cos(a),d=Math.sin(a);tt(n,[[h*263,d*263],[h*u,d*u]],c===0?"#ff9f45b4":"#7bdcee70")}}n.restore()}var gs=Array.from({length:256},(n,e)=>{let t=Math.sin(62.351*e+.42)*3729.65;return t-Math.floor(t)});function Xd(n,e,t,i,r,s){let{w:o,light:l,floating:c}=e,{quality:a}=i,u=ys(l),h=r.interference*a*(c?.36:1),d=c?s?.18:.06:s?.75:.22,m=l?u:"#c4edff",g=Math.floor(i.time*r.scanSpeed*12);if(n.save(),r.scanEcho>0){let v=a<.55?1:a<.76?2:3,p=(s?6:3.5)*(.75+.35*r.scanEcho);for(let f=1;f<=v;f++)n.globalAlpha=Math.min(.45,d*r.scanEcho*.64*Math.exp(-.6*f)),n.fillStyle=u,n.fillRect(0,t-f*p,o,.74)}if(n.globalAlpha=d,n.fillStyle=m,!h||a<.46)n.fillRect(0,t,o,s?1.25:.82);else{let v=Math.min(Math.ceil(o/15),Math.ceil(98*a));n.beginPath(),n.moveTo(0,t);for(let p=1;p<=v;p++){let f=o*p/v,y=.45*p-.62*i.time*r.scanSpeed,M=gs[p+g&255]-.5,_=h*(Math.sin(y)*.65+M*1.5);n.lineTo(f,t+_)}n.strokeStyle=m,n.lineWidth=s?1.25:.82,n.stroke(),n.fillStyle=u;for(let p=0;p<v*.82;p++){let f=g*7+3*p&255,y=gs[f],M=gs[f+1&255],_=gs[f+2&255];n.globalAlpha=Math.min(.4,d*h*(1-M)*.57),n.fillRect(o*y,t-3-M*(s?30:16),(1+_**6*30)*h,.85)}}n.restore()}function Yd(n,e,t,i,r,s){let{w:o,h:l,cx:c,cy:a,side:u,floating:h,light:d}=e,m=Math.sin(Math.PI*s),g=ys(d);if(n.save(),!h&&t.reactor&&t.scanEcho&&i.quality>.5){let v=Math.hypot(Math.max(c,o-c),Math.max(a,l-a)),p=u*.115+(v-u*.115)*(s*(1.55-.55*s));n.save(),n.translate(c,a),n.rotate(s*.18),n.globalAlpha=m*.21*t.scanEcho,n.lineWidth=.9,n.strokeStyle=g,n.beginPath(),n.arc(0,0,p,0,wr),n.stroke(),i.quality>.74&&(n.setLineDash([.9,5.5]),n.beginPath(),n.arc(0,0,Math.max(1,p-6),0,wr),n.stroke()),n.restore()}if(t.targeting)for(let v of[-1,1]){n.save(),n.translate(o/2+v*(o/2-13),r),n.scale(-v,1),n.globalAlpha=m*(h?.34:.9),tt(n,[[0,-19],[0,-7],[7,0],[0,7],[0,19]],g,1.15),tt(n,[[11,-3],[14,0],[11,3]],vs(d),1.3),n.fillStyle=g;for(let p=0;p<9;p++)n.globalAlpha*=.81,n.fillRect(0,-23-p*5,p%4?3:8,.9);n.restore()}n.restore()}function Pc(n,e,t,i,r){let{w:s,h:o,cx:l,cy:c,side:a,light:u,floating:h}=e,d=r>=0&&r<=1;if(!t.scanlines&&!d)return;let m=d?r:i.time*t.scanSpeed/8%1,g=o*(d?.19:.07),v=m*(o+g),p=ys(u),f=n.createLinearGradient(0,v-g,0,v);f.addColorStop(0,p+"00"),f.addColorStop(.78,p+(h?d?"05":"01":d?"16":"04")),f.addColorStop(1,p+(h?d?"0c":"03":d?"33":"0d")),n.fillStyle=f,n.fillRect(0,v-g,s,g),Xd(n,e,v,i,t,d),d&&Yd(n,e,t,i,v,m);let y=a*.525,M=v-c,_=!h&&t.reactor&&Math.abs(M)<y;if(!t.focusGlow||!_&&!h&&!d)return;let T=_?Math.sqrt(y*y-M*M):s/2-19,C=(!h&&t.reactor?Math.min(1,Math.abs(Math.abs(M)-y)/24):1)*Math.min(1,t.focusGlow*(d?.99:.67));for(let I of[-1,1]){if(n.save(),n.translate((_?l:s/2)+I*T,v),n.scale(I,1),t.glow&&t.intensity&&i.quality>.44){n.save(),n.scale(h?1.45:3.4,.55);let S=n.createRadialGradient(0,0,0,0,0,21);S.addColorStop(0,p+"df"),S.addColorStop(.25,p+"65"),S.addColorStop(1,p+"00"),n.globalAlpha=Math.min(1,C*t.intensity*t.focusGlow),n.fillStyle=S,n.fillRect(-21,-21,42,42),n.restore()}if(!t.targeting){n.restore();continue}if(t.scanEcho&&!h&&i.quality>.54){n.save(),n.globalAlpha=C*t.scanEcho*.23,n.strokeStyle=p,n.lineWidth=.7,n.beginPath(),n.arc(0,0,15,-Math.PI*.39,Math.PI*.39),n.stroke(),n.fillStyle=p;for(let S=0;S<5;S++)n.fillRect(17+4*S,-.65,S===0?3:1.5,1.3);n.restore()}n.globalAlpha=C,n.fillStyle=u?p:"#f1ffff",n.fillRect(-2.6,-1.1,5.2,2.2),tt(n,[[3,-6],[8,-6],[11,-3],[11,3],[8,6],[3,6]],p,1.15),tt(n,[[-4,-4],[-8,0],[-4,4]],vs(u),1.35),n.restore()}}function Ot(n,e,t){let i=Math.max(0,Math.min(1,(n-e)/(t-e)));return i*i*(3-2*i)}var _s=class{boot=1;acquire=1;lock=0;bearing=0;get active(){return this.boot<1||this.acquire<1}start(){this.boot=0}target(){this.acquire=0}finish(){this.boot=this.acquire=1,this.lock=0}step(e,t){if(!t.bootSequence||t.bootDuration<=0?this.boot=1:this.boot=Math.min(1,this.boot+e*1e3/t.bootDuration),!t.targeting){this.acquire=1,this.lock=0;return}this.bearing+=e*t.speed*t.reticleSpeed,this.acquire=Math.min(1,this.acquire+e*t.speed*t.interactionSpeed/.92),this.lock=Math.max(Ot(this.boot,.29,.64)*(1-Ot(this.boot,.79,1)),Ot(this.acquire,0,.2)*(1-Ot(this.acquire,.44,1)))}};var Ic=Math.PI,Oi=Ic/180,Oa="#51d8ff",xs="#cff7ff",bs="#ffad54",Lc='ui-monospace, "SFMono-Regular", Menlo, Consolas, monospace';function gt(n,e,t,i,r,s){n.strokeStyle=s,n.lineWidth=r,n.beginPath(),n.arc(0,0,e,t*Oi,(t+i)*Oi),n.stroke()}function Dc(n,e,t){let{side:i}=e;if(n.save(),n.scale(i/500,i/500),t.depth&&i>240){n.save(),n.globalAlpha=Math.min(1,.6*t.depth);for(let o of[-1,1])n.save(),n.rotate(o*.215),n.scale(1.45,.64),gt(n,232,0,360,1,"#49baff3b"),gt(n,236,5,50,.65,"#49baff40"),gt(n,236,185,50,.65,"#49baff40"),n.restore();n.restore()}let r=n.createRadialGradient(0,0,196,0,0,257);r.addColorStop(0,"#03111c00"),r.addColorStop(.27,"#092a3b8a"),r.addColorStop(.42,"#071925ba"),r.addColorStop(.75,"#0925388e"),r.addColorStop(1,"#07152400"),n.fillStyle=r,n.fillRect(-258,-258,516,516),gt(n,209,0,360,.72,"#55d6f68a"),gt(n,224,0,360,.86,"#65d9f35a"),gt(n,242,0,360,.85,"#66d5f764"),gt(n,255,0,360,.75,"#6ac0e032");for(let o=0;o<12;o++){let l=30*o;gt(n,213,l+1.4,27.2,2.1,"#2367888e"),gt(n,213,l+1.4,o%3?8.4:17.2,1.55,o%3?"#79dfff9a":"#97eeffee"),gt(n,246,l+2,26,1,"#3892b382"),gt(n,247,l+2.4,4.4,2.4,o%6===1?bs:"#42cce9af"),o%3!==0&&gt(n,248,l+20,7.5,1,"#caeaff67")}let s=i>270?1:2;for(let o=0;o<3;o++){n.beginPath();for(let l=0;l<360;l+=s){let c=l%10===0?2:l%5===0?1:0;if(o!==c)continue;let a=Math.cos(l*Oi),u=Math.sin(l*Oi),h=o===2?215:o===1?218:220.5;n.moveTo(h*a,h*u),n.lineTo(224*a,224*u)}n.strokeStyle=o===2?"#9eeeffd6":o===1?"#8bd3ef98":"#72bedb83",n.lineWidth=o===2?1.35:.82,n.stroke()}for(let o=0;o<24;o++){let l=o*15*Oi;if(o%2===0){let c=o%6===0;n.save(),n.rotate(l),tt(n,[[0,-239],[0,-253],[-2.5,-256]],c?"#ffbc6bc0":"#94dfff82",1.15),c&&(tt(n,[[-6,-238],[0,-229],[6,-238]],bs,1.55),tt(n,[[-9,-243],[-6,-240],[6,-240],[9,-243]],"#d7f9ffe0",.9)),n.restore()}else i>315&&(n.textAlign="center",n.textBaseline="middle",n.font=(i<390?10.5:9)+"px "+Lc,n.fillStyle="#9ce9ffb0",n.fillText(String(15*o).padStart(3,"0"),Math.sin(l)*233,-Math.cos(l)*233))}n.restore()}function Kd(n,e,t,i,r){let{bearing:s,lock:o,boot:l}=r,{side:c}=e;if(c<140)return;let a=s*.35,u=185+30*(1-Ot(l,.1,.62))-32*o;n.save(),n.scale(c/500,c/500);let h=1-Ot(l,.29,.72);n.rotate(.79+h*.35+Math.sin(a)*.055*(1-o));for(let m=0;m<4;m++){n.rotate(Ic/2);let g=m%2===0?bs:"#adf2ff";if(gt(n,u,-9,18,.8,g+"7d"),gt(n,u+3,-8,6,1.3,g),gt(n,u+3,2,6,1.3,g),tt(n,[[u+6,-4.5],[u-1,0],[u+6,4.5]],g,1.45),o>.02||h>.02){n.save(),n.globalAlpha=Math.max(h*.6,o);let v=72+20*(1-o);tt(n,[[v+8,-7],[v,-4],[v,4],[v+8,7]],g,1.5),n.fillStyle=g,n.fillRect(v+11,-.6,16,1.2),n.fillRect(v+29,-.6,4,1.2),n.restore()}}if(n.restore(),i.quality<.46)return;let d=s*12+110*l;n.save(),n.scale(c/500,c/500);for(let m=0;m<2;m++){let g=d+180*m;if(t.glow&&t.intensity){for(let v=0;v<6;v++)n.globalAlpha=(1-v/6)*Math.min(1,t.intensity)*.55,gt(n,258,g-5*(v+1),5,1.9,Oa);n.globalAlpha=1}gt(n,258,g-2,2.5,2,xs),n.save(),n.rotate(g*Oi),tt(n,[[251,0],[263,0],[266,3]],xs,1),n.restore()}n.restore()}function Jd(n,e,t,i){let{side:r}=e,{boot:s}=i,o=Ot(s,0,.78),l=1-Ot(s,.76,1);n.save(),n.scale(r/500,r/500),n.globalAlpha=l;for(let c=0;c<4;c++){let a=90*c-90,u=85*o;gt(n,252,a,85,3,"#3979a068"),gt(n,252,a,u,2.5,Oa),gt(n,252,a+u,1.2,4,xs),gt(n,144+29*o,a+83-u,u,.95,"#aff7ffc0")}t.simulatedMeters&&r>270&&e.cy<e.h*.45&&(n.textAlign="center",n.fillStyle="#031628f2",n.fillRect(-56,105,112,20),n.fillStyle=xs,n.font="11px "+Lc,n.fillText("ALIGN   "+String(Math.round(o*100)).padStart(3,"0")+"%",0,119)),n.restore()}function Nc(n,e,t,i,r){if(e.floating){if(!t.targeting||!t.reactor||e.w<330||e.h<190)return;let s=r.bearing*.65,o=e.w/2-23,l=(1-r.lock)*e.h*.14*Math.sin(s);n.save(),n.globalAlpha=.36+.34*r.lock;for(let c of[-1,1])n.save(),n.translate(c*o,c*l),n.scale(c,1),tt(n,[[2,-10],[-2,-6],[-2,6],[2,10]],e.light?"#005275":Oa,1.2),n.fillStyle=e.light?"#a4571f":bs,n.fillRect(-7,-1.25,3,2.5),n.restore();n.restore();return}t.reactor&&(t.targeting&&Kd(n,e,t,i,r),r.boot<1&&Jd(n,e,t,r))}var ki=Math.PI*2;function xt(n,e,t,i=1,r=0,s=ki){n.strokeStyle=t,n.lineWidth=i,n.beginPath(),n.arc(0,0,e,r,r+s),n.stroke()}function ka(n,e){n.save();let{side:t,light:i,floating:r}=e,s=i?"#00647e":"#b8f2ff",o=i?"#004776":"#36cfff",l=i?"#874b2d":"#ffac59";n.scale(t/500,t/500),r&&(n.globalAlpha=i?.05:.085);for(let c of[41,54,84,95,99,110,146,152,169,191])xt(n,c,o+"92",.8);for(let c=0;c<12;c++){n.rotate(ki/12);let a=c%3===1?l:s;if(!r){xt(n,129,"#0a3657",27,-.17,.34),xt(n,131,"#051829",38,.18,.164),xt(n,144,"#3f728d",3,.18,.164),xt(n,120,a+"db",3,.225,.076);for(let u=0;u<3;u++)xt(n,129+u*3,a+"8b",1,.238,.048);for(let u of[.19,.335])tt(n,[[111*Math.cos(u),111*Math.sin(u)],[144*Math.cos(u),144*Math.sin(u)]],o+"8e",.95)}xt(n,143,s+"b9",1.6,-.17,.34),xt(n,115,o,1.6,-.17,.34),xt(n,106,a+"de",3.2,.2,.12),xt(n,162,o+"a1",.9,-.14,.28),n.beginPath();for(let u=-7;u<=7;u++){let h=u*.023,d=Math.cos(h),m=Math.sin(h);n.moveTo(d*119,m*119),n.lineTo(d*140,m*140)}n.strokeStyle=o+"c8",n.lineWidth=1.15,n.stroke(),n.strokeStyle=s+"66",n.lineWidth=.75,n.beginPath();for(let u=-9;u<=9;u++){let h=u*.026,d=u%5===0?184:179;n.moveTo(Math.cos(h)*175,Math.sin(h)*175),n.lineTo(Math.cos(h)*d,Math.sin(h)*d)}n.stroke(),xt(n,186,a,1.2,-.052,.104)}n.restore()}function Uc(n,e,t,i){let{side:r,light:s,floating:o}=e,l=s?"#005275":"#69dfff",c=s?"#005275":"#d8f7ff",a=i.energy(t.ripple);n.save(),o&&(n.globalAlpha=s?.048:.08),n.scale(r/500,r/500),n.rotate(-i.spin*.065);for(let d=0;d<6;d++)n.rotate(ki/6),xt(n,197,l+"94",1.5,.04,.81),xt(n,197,c+"dd",2.2,.9,.038),xt(n,78,l+"74",1.1,.14,.62);n.rotate(i.spin*.28);for(let d=0;d<6;d++)n.rotate(ki/6),xt(n,63,c+"d0",2.7,.08,.64),xt(n,68,l+"bf",1,.08,.8),xt(n,63,d%3||o?l:"#ffad5e",2.7,.78,.12);let u=36+1.8*a;xt(n,u,c+"b8",1.5),n.strokeStyle=c+"88",n.lineWidth=.85;let h=i.quality>.65?8:4;for(let d=0;d<h;d++)n.beginPath(),n.ellipse(0,0,u,u*(.42+.06*Math.sin(i.pulse+2*d)),d*Math.PI/h,0,ki),n.stroke();n.restore()}function Fc(n){return Math.min(n.cx,n.w-n.cx,(n.stageWidth??n.w)*.5)-n.side*.56}function Er(n,e){return!n.floating&&e.simulatedMeters&&e.reactor&&n.cy<n.h*.45&&Fc(n)>218&&n.cy>120}function Oc(n){return{x:Math.round(n.cx-n.side*.56-Math.min(Fc(n)-30,304)),height:Math.round(Math.min(98,n.side*.226))}}function kc(n,e){let{x:t,height:i}=Oc(e);for(let r of[-1,1]){n.save(),n.translate(t-e.cx+70,r*i+10),n.scale(1,.48);let s=n.createRadialGradient(0,0,28,0,0,140);s.addColorStop(0,"#030a15ec"),s.addColorStop(.55,"#030a15c4"),s.addColorStop(1,"#030a1500"),n.fillStyle=s,n.fillRect(-140,-140,280,280),n.restore()}}var Ss='ui-monospace, "SFMono-Regular", Menlo, Consolas, monospace';function Zd(n,e,t,i){let r=i>.64?58:30;n.fillStyle="#215071";for(let s=0;s<19;s++)n.fillRect(8*s,12,1.2,1.2);n.beginPath();for(let s=0;s<=r;s++){let o=s/r,l=Math.sin(Math.PI*o)**2,c=(Math.sin(8*Math.PI*o-e*2)+.33*Math.sin(21*Math.PI*o+e))*l;n.lineTo(144*o,12-c*(8+2*t))}n.strokeStyle="#76dcff",n.lineWidth=1.02,n.stroke()}function $d(n,e,t,i){n.save(),n.translate(e,t),xt(n,4.5,i+"ac",.9),n.fillStyle=i,n.beginPath(),n.arc(0,0,1.8,0,ki),n.fill(),n.restore()}function Bc(n,e,t,i){let{time:r,boost:s,quality:o}=t,{cx:l,cy:c,side:a}=e,{bearing:u,lock:h,boot:d}=i,{x:m,height:g}=Oc(e),v=.911+.026*Math.sin(r*.48)+.012*s,p="#9ce6ff",f="#ffb566";n.save(),n.globalAlpha=Ot(d,.21,.79),n.translate(m,Math.round(c));let y=a*.513,M=i.lock>.5?f:p;for(let T of[-1,1]){let A=(.345+.045*Math.sin(.52*u+T))*(1-.12*h),C=l-m-y*Math.cos(A),I=T*y*Math.sin(A),S=T*g,b=C-Math.min(38,(C-156)*.53);if(tt(n,[[0,S],[b-Math.abs(S-I),S],[b,I],[C-5,I]],"#79d8fa80",.8),n.fillStyle=T<0?f:p,n.fillRect(0,S-1.1,18,2.2),n.fillRect(20,S-1.1,4,2.2),o>.52){let P=(r*.34+(T<0?.35:0))%1;n.fillStyle=p,n.fillRect(b+(C-6-b)*P,I-1,2,2)}$d(n,C,I,T<0?M:f)}n.translate(0,-g),n.textAlign="left",n.fillStyle="#9ddff8",n.font="10px "+Ss,n.fillText("01   FIELD  /  SIM",0,-11),n.font="23px "+Ss,n.fillStyle="#daefff",n.fillText((v*100).toFixed(1),0,30),n.font="11px "+Ss,n.fillStyle=p,n.fillText("%",63,29);let _=21;for(let T=0;T<_;T++)n.fillStyle=T/_>v?"#2a4c60":T>16?f:"#8cddf8",n.fillRect(83+T*3,18,1.48,10);n.translate(0,g*2),n.fillStyle="#9ddff8",n.font="10px "+Ss,n.fillText("02   FLUX   /  SIM",0,-11),n.translate(0,6),Zd(n,r,s,o),n.fillStyle="#83b8d1",n.fillText("COIL  "+String(1+Math.floor(r*1.3)%12).padStart(2,"0"),0,39),n.fillStyle="#b6e8ff",n.textAlign="right",n.fillText((3.18+.086*Math.cos(r*.7)+.025*s).toFixed(2)+" MW",144,39),n.restore()}var Ms=2*Math.PI,zc="#00e8ff";function sn(n,e,t,i){n.save(),n.globalAlpha=i;let r=n.createRadialGradient(0,0,0,0,0,e);r.addColorStop(0,t),r.addColorStop(1,t+"00"),n.fillStyle=r,n.fillRect(-e,-e,e*2,e*2),n.restore()}function Gn(n){let e=Math.sin(n*733.37+33.76)*13524.91;return e-Math.floor(e)}function Qd(n,e){let{w:t,h:i,side:r}=e,s=Math.max(e.cx,t-e.cx),o=Math.max(e.cy,i-e.cy),l=Math.max(34,r/15),c=[];n.save(),n.fillStyle="#54ceff2a";for(let a=0;a<=s;a+=l)for(let u of[-1,1])if(!(a===0&&u===-1)){tt(n,[[a*u,-o],[a*u,o]],"#469cce11",.7);for(let h=-Math.floor(o/l);h<=o/l;h++)n.fillRect(a*u-.65,h*l-.65,1.3,1.3)}for(let a=-Math.floor(o/l);a<=o/l;a++)tt(n,[[-s,a*l],[s,a*l]],"#469cce11",.7);for(let a of[-1,1])for(let u of[-1,1])for(let h=0;h<7;h++){let d=.08+h*.117+Gn(h+4)*.028,m=r*(.515+Gn(h)*.055),g=Math.cos(d)*m,v=Math.sin(d)*m,p=Math.min(t*.13,(s-g)*.39),f=g+p*(.85+Gn(h+13)*.45),y=p*.63,M=[[a*g,u*v],[a*f,u*v],[a*(f+y),u*(v+y)],[a*s,u*(v+y)]];if(tt(n,M,h%3?"#36bde318":"#36bde32e",.85),n.fillStyle="#4bd8ff77",n.fillRect(a*g-1,u*v-1,2,2),h%2===0&&c.push(M),p>46&&h%3===1){n.strokeStyle="#56dbff6b",n.beginPath(),n.arc(a*f,u*v,3.25,0,Ms),n.stroke(),n.fillStyle=h===4?"#ffa543aa":"#4cdaf390",n.fillRect(a*f-1,u*v-1,2,2);let _=f+y+16;for(let T=0;T<6;T++){let A=_+T*5;tt(n,[[a*A,u*(v+y+3)],[a*(A+3),u*(v+y+7)]],"#22cbff63",.95)}}}return n.restore(),c}function ef(n,e,t){n.save();let i=n.createRadialGradient(0,0,0,0,0,e/2);i.addColorStop(0,"#26cbff00"),i.addColorStop(.31,"#26cbff00"),i.addColorStop(.49,"#26cbff24"),i.addColorStop(.6,"#1ca2ee0b"),i.addColorStop(.68,"#26cbff00"),i.addColorStop(.74,"#23d6ff11"),i.addColorStop(.86,"#26cbff00"),n.globalAlpha=Math.min(1,t),n.fillStyle=i,n.fillRect(-e/2,-e/2,e,e),n.scale(1,.095),sn(n,e*.65,"#0086ff",t*.25),n.scale(1,.18),sn(n,e*.59,"#44ffff",t*.29),n.restore()}function Vc(n,e,t,i){let{w:r,h:s,side:o}=e,l=t.effects&&t.reactor,c=t.effects&&t.glow?t.intensity:0;if(n.save(),e.floating){n.clearRect(0,0,r,s),n.translate(e.cx,e.cy);let u=t.grid?Cc(n,e):[];return l&&i&&ka(n,e),n.restore(),u.map(Fa)}n.fillStyle="#030711",n.fillRect(0,0,r,s),n.translate(e.cx,e.cy),sn(n,o*1.06,"#003761",.37),c>0&&(t.depth&&l&&(n.save(),n.scale(1.13,.72),n.translate(-o*.26,-o*.32),sn(n,o*.54,"#0188ca",c*t.depth*.14),n.translate(o*.56,o*.64),sn(n,o*.33,"#ec8228",c*t.depth*.065),n.restore()),sn(n,o*.77,"#006498",c*.2),l&&(sn(n,o*.42,"#00b4ea",c*.18),sn(n,o*.15,zc,c*.56),sn(n,o*.08,"#b6ffff",Math.min(1,c*.88)),ef(n,o,c)));let a=t.grid?Qd(n,e):[];if(l&&Er(e,t)&&kc(n,e),l&&Dc(n,e,t),l&&i&&ka(n,e),t.effects&&t.scanlines){n.fillStyle="#4aaee409";for(let u=-e.cy;u<s-e.cy;u+=4)n.fillRect(-e.cx,u,r,1)}return n.restore(),a.map(Fa)}var tf=Array.from({length:204},(n,e)=>({x:Gn(e),y:Gn(e+180),speed:Gn(e+390),size:Gn(e+530),z:Gn(e+810)-.5}));function Hc(n,e,t,i,r,s,o,l){let{boost:c,quality:a}=r,{w:u,h,floating:d,light:m}=e;if(n.clearRect(0,0,u,h),n.save(),n.translate(e.cx,e.cy),t.reactor&&o&&Uc(n,e,t,r),!d&&t.reactor&&a>.46&&Rc(n,e,t,r),!d&&t.glow&&t.reactor&&t.intensity){let v=(.55+.42*Math.sin(r.pulse*1.35)+c*.12)*t.intensity;if(n.globalCompositeOperation="lighter",sn(n,e.side*(.145+.005*r.disturbance(t.ripple)),"#71ceff",v*.22),a>.58){let p=r.energy(t.ripple);sn(n,e.side*(.077+.005*p),"#dbf7ff",v*.19)}if(t.ripple&&t.pulse){let p=r.pulse*.35%1;n.beginPath(),n.strokeStyle="#91fbff",n.globalAlpha=.15*t.ripple*Math.sin(Math.PI*p)*t.intensity,n.arc(0,0,(.065+p*.2)*e.side,0,Ms),n.stroke(),n.globalAlpha=1}n.globalCompositeOperation="source-over"}if(t.particles){let v=r.density(t.density),p=r.drift;n.fillStyle=m?"#005975":"#92eaff";for(let f=0;f<v;f++){let y=tf[f],M=1+t.depth*y.z*.65,_=(4+11*y.speed)*M,T=Math.sin(p*.2+f)*12*M,A=d?(f%2?1:-1)*(u/2-6-y.x*Math.min(68,u*.085)-T*.18):y.x*u-e.cx+T,C=(1-(y.y+p*_/h)%1)*h-e.cy,I=(.48+y.size*.88)*M,S=(.38+Math.sin(p*y.speed*2+f)*.23)*(d?.52:1);if(n.globalAlpha=S,n.beginPath(),n.arc(A,C,I,0,Ms),n.fill(),t.glow&&a>.5&&(n.globalAlpha*=.14*t.intensity,n.beginPath(),n.arc(A,C,I*(2.65+Math.abs(1-M)*2.2),0,Ms),n.fill(),a>.75&&t.drift&&y.speed>.65&&M>1)){let b=_*(.27+c*.18);tt(n,[[A,C],[A-.7*Math.cos(p*.2+f),C+b]],m?"#005975":zc,1.2)}}n.globalAlpha=1}Ac(n,i,e,t,r),Nc(n,e,t,r,l),n.restore(),Er(e,t)&&Bc(n,e,r,l);let g=l.boot<1&&t.scanlines;Pc(n,e,t,r,s<=1?s:g?l.boot:s)}var uu=0,ml=1,hu=2;var gl=1,du=2,vn=3,Dn=0,Nt=1,en=2,Fn=0,vi=1,Si=2,vl=3,yl=4,fu=5,$n=100,pu=101,mu=102,gu=103,vu=104,yu=200,_u=201,xu=202,bu=203,js=204,qs=205,Su=206,Mu=207,wu=208,Eu=209,Tu=210,Au=211,Cu=212,Ru=213,Pu=214,_o=0,xo=1,bo=2,yi=3,So=4,Mo=5,wo=6,Eo=7,_l=0,Iu=1,Lu=2,On=0,Du=1,Nu=2,Uu=3,Fu=4,Ou=5,ku=6,Bu=7;var xl=300,Mi=301,wi=302,To=303,Ao=304,Jr=306,Xs=1e3,Zn=1001,Ys=1002,Qt=1003,zu=1004;var Zr=1005;var un=1006,Co=1007;var ri=1008;var yn=1009,bl=1010,Sl=1011,rr=1012,Ro=1013,si=1014,_n=1015,sr=1016,Po=1017,Io=1018,or=1020,Ml=35902,wl=35899,El=1021,Tl=1022,tn=1023,$i=1026,ar=1027,Al=1028,Lo=1029,Cl=1030,Do=1031;var No=1033,$r=33776,Qr=33777,es=33778,ts=33779,Uo=35840,Fo=35841,Oo=35842,ko=35843,Bo=36196,zo=37492,Vo=37496,Ho=37808,Go=37809,Wo=37810,jo=37811,qo=37812,Xo=37813,Yo=37814,Ko=37815,Jo=37816,Zo=37817,$o=37818,Qo=37819,ea=37820,ta=37821,na=36492,ia=36494,ra=36495,sa=36283,oa=36284,aa=36285,la=36286;var Lr=2300,Ks=2301,Ws=2302,cl=2400,ul=2401,hl=2402;var Vu=3200,Hu=3201;var Gu=0,Wu=1,kn="",jt="srgb",_i="srgb-linear",Dr="linear",nt="srgb";var gi=7680;var dl=519,ju=512,qu=513,Xu=514,Rl=515,Yu=516,Ku=517,Ju=518,Zu=519,fl=35044;var Pl="300 es",cn=2e3,Nr=2001;var Nn=class{addEventListener(e,t){this._listeners===void 0&&(this._listeners={});let i=this._listeners;i[e]===void 0&&(i[e]=[]),i[e].indexOf(t)===-1&&i[e].push(t)}hasEventListener(e,t){let i=this._listeners;return i===void 0?!1:i[e]!==void 0&&i[e].indexOf(t)!==-1}removeEventListener(e,t){let i=this._listeners;if(i===void 0)return;let r=i[e];if(r!==void 0){let s=r.indexOf(t);s!==-1&&r.splice(s,1)}}dispatchEvent(e){let t=this._listeners;if(t===void 0)return;let i=t[e.type];if(i!==void 0){e.target=this;let r=i.slice(0);for(let s=0,o=r.length;s<o;s++)r[s].call(this,e);e.target=null}}},Tt=["00","01","02","03","04","05","06","07","08","09","0a","0b","0c","0d","0e","0f","10","11","12","13","14","15","16","17","18","19","1a","1b","1c","1d","1e","1f","20","21","22","23","24","25","26","27","28","29","2a","2b","2c","2d","2e","2f","30","31","32","33","34","35","36","37","38","39","3a","3b","3c","3d","3e","3f","40","41","42","43","44","45","46","47","48","49","4a","4b","4c","4d","4e","4f","50","51","52","53","54","55","56","57","58","59","5a","5b","5c","5d","5e","5f","60","61","62","63","64","65","66","67","68","69","6a","6b","6c","6d","6e","6f","70","71","72","73","74","75","76","77","78","79","7a","7b","7c","7d","7e","7f","80","81","82","83","84","85","86","87","88","89","8a","8b","8c","8d","8e","8f","90","91","92","93","94","95","96","97","98","99","9a","9b","9c","9d","9e","9f","a0","a1","a2","a3","a4","a5","a6","a7","a8","a9","aa","ab","ac","ad","ae","af","b0","b1","b2","b3","b4","b5","b6","b7","b8","b9","ba","bb","bc","bd","be","bf","c0","c1","c2","c3","c4","c5","c6","c7","c8","c9","ca","cb","cc","cd","ce","cf","d0","d1","d2","d3","d4","d5","d6","d7","d8","d9","da","db","dc","dd","de","df","e0","e1","e2","e3","e4","e5","e6","e7","e8","e9","ea","eb","ec","ed","ee","ef","f0","f1","f2","f3","f4","f5","f6","f7","f8","f9","fa","fb","fc","fd","fe","ff"];var Ba=Math.PI/180,Js=180/Math.PI;function ns(){let n=Math.random()*4294967295|0,e=Math.random()*4294967295|0,t=Math.random()*4294967295|0,i=Math.random()*4294967295|0;return(Tt[n&255]+Tt[n>>8&255]+Tt[n>>16&255]+Tt[n>>24&255]+"-"+Tt[e&255]+Tt[e>>8&255]+"-"+Tt[e>>16&15|64]+Tt[e>>24&255]+"-"+Tt[t&63|128]+Tt[t>>8&255]+"-"+Tt[t>>16&255]+Tt[t>>24&255]+Tt[i&255]+Tt[i>>8&255]+Tt[i>>16&255]+Tt[i>>24&255]).toLowerCase()}function Ze(n,e,t){return Math.max(e,Math.min(t,n))}function nf(n,e){return(n%e+e)%e}function za(n,e,t){return(1-t)*n+t*e}function Tr(n,e){switch(e.constructor){case Float32Array:return n;case Uint32Array:return n/4294967295;case Uint16Array:return n/65535;case Uint8Array:return n/255;case Int32Array:return Math.max(n/2147483647,-1);case Int16Array:return Math.max(n/32767,-1);case Int8Array:return Math.max(n/127,-1);default:throw new Error("Invalid component type.")}}function kt(n,e){switch(e.constructor){case Float32Array:return n;case Uint32Array:return Math.round(n*4294967295);case Uint16Array:return Math.round(n*65535);case Uint8Array:return Math.round(n*255);case Int32Array:return Math.round(n*2147483647);case Int16Array:return Math.round(n*32767);case Int8Array:return Math.round(n*127);default:throw new Error("Invalid component type.")}}var it=class n{constructor(e=0,t=0){n.prototype.isVector2=!0,this.x=e,this.y=t}get width(){return this.x}set width(e){this.x=e}get height(){return this.y}set height(e){this.y=e}set(e,t){return this.x=e,this.y=t,this}setScalar(e){return this.x=e,this.y=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setComponent(e,t){switch(e){case 0:this.x=t;break;case 1:this.y=t;break;default:throw new Error("index is out of range: "+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;default:throw new Error("index is out of range: "+e)}}clone(){return new this.constructor(this.x,this.y)}copy(e){return this.x=e.x,this.y=e.y,this}add(e){return this.x+=e.x,this.y+=e.y,this}addScalar(e){return this.x+=e,this.y+=e,this}addVectors(e,t){return this.x=e.x+t.x,this.y=e.y+t.y,this}addScaledVector(e,t){return this.x+=e.x*t,this.y+=e.y*t,this}sub(e){return this.x-=e.x,this.y-=e.y,this}subScalar(e){return this.x-=e,this.y-=e,this}subVectors(e,t){return this.x=e.x-t.x,this.y=e.y-t.y,this}multiply(e){return this.x*=e.x,this.y*=e.y,this}multiplyScalar(e){return this.x*=e,this.y*=e,this}divide(e){return this.x/=e.x,this.y/=e.y,this}divideScalar(e){return this.multiplyScalar(1/e)}applyMatrix3(e){let t=this.x,i=this.y,r=e.elements;return this.x=r[0]*t+r[3]*i+r[6],this.y=r[1]*t+r[4]*i+r[7],this}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this}clamp(e,t){return this.x=Ze(this.x,e.x,t.x),this.y=Ze(this.y,e.y,t.y),this}clampScalar(e,t){return this.x=Ze(this.x,e,t),this.y=Ze(this.y,e,t),this}clampLength(e,t){let i=this.length();return this.divideScalar(i||1).multiplyScalar(Ze(i,e,t))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this}negate(){return this.x=-this.x,this.y=-this.y,this}dot(e){return this.x*e.x+this.y*e.y}cross(e){return this.x*e.y-this.y*e.x}lengthSq(){return this.x*this.x+this.y*this.y}length(){return Math.sqrt(this.x*this.x+this.y*this.y)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)}normalize(){return this.divideScalar(this.length()||1)}angle(){return Math.atan2(-this.y,-this.x)+Math.PI}angleTo(e){let t=Math.sqrt(this.lengthSq()*e.lengthSq());if(t===0)return Math.PI/2;let i=this.dot(e)/t;return Math.acos(Ze(i,-1,1))}distanceTo(e){return Math.sqrt(this.distanceToSquared(e))}distanceToSquared(e){let t=this.x-e.x,i=this.y-e.y;return t*t+i*i}manhattanDistanceTo(e){return Math.abs(this.x-e.x)+Math.abs(this.y-e.y)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,t){return this.x+=(e.x-this.x)*t,this.y+=(e.y-this.y)*t,this}lerpVectors(e,t,i){return this.x=e.x+(t.x-e.x)*i,this.y=e.y+(t.y-e.y)*i,this}equals(e){return e.x===this.x&&e.y===this.y}fromArray(e,t=0){return this.x=e[t],this.y=e[t+1],this}toArray(e=[],t=0){return e[t]=this.x,e[t+1]=this.y,e}fromBufferAttribute(e,t){return this.x=e.getX(t),this.y=e.getY(t),this}rotateAround(e,t){let i=Math.cos(t),r=Math.sin(t),s=this.x-e.x,o=this.y-e.y;return this.x=s*i-o*r+e.x,this.y=s*r+o*i+e.y,this}random(){return this.x=Math.random(),this.y=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y}},Un=class{constructor(e=0,t=0,i=0,r=1){this.isQuaternion=!0,this._x=e,this._y=t,this._z=i,this._w=r}static slerpFlat(e,t,i,r,s,o,l){let c=i[r+0],a=i[r+1],u=i[r+2],h=i[r+3],d=s[o+0],m=s[o+1],g=s[o+2],v=s[o+3];if(l===0){e[t+0]=c,e[t+1]=a,e[t+2]=u,e[t+3]=h;return}if(l===1){e[t+0]=d,e[t+1]=m,e[t+2]=g,e[t+3]=v;return}if(h!==v||c!==d||a!==m||u!==g){let p=1-l,f=c*d+a*m+u*g+h*v,y=f>=0?1:-1,M=1-f*f;if(M>Number.EPSILON){let T=Math.sqrt(M),A=Math.atan2(T,f*y);p=Math.sin(p*A)/T,l=Math.sin(l*A)/T}let _=l*y;if(c=c*p+d*_,a=a*p+m*_,u=u*p+g*_,h=h*p+v*_,p===1-l){let T=1/Math.sqrt(c*c+a*a+u*u+h*h);c*=T,a*=T,u*=T,h*=T}}e[t]=c,e[t+1]=a,e[t+2]=u,e[t+3]=h}static multiplyQuaternionsFlat(e,t,i,r,s,o){let l=i[r],c=i[r+1],a=i[r+2],u=i[r+3],h=s[o],d=s[o+1],m=s[o+2],g=s[o+3];return e[t]=l*g+u*h+c*m-a*d,e[t+1]=c*g+u*d+a*h-l*m,e[t+2]=a*g+u*m+l*d-c*h,e[t+3]=u*g-l*h-c*d-a*m,e}get x(){return this._x}set x(e){this._x=e,this._onChangeCallback()}get y(){return this._y}set y(e){this._y=e,this._onChangeCallback()}get z(){return this._z}set z(e){this._z=e,this._onChangeCallback()}get w(){return this._w}set w(e){this._w=e,this._onChangeCallback()}set(e,t,i,r){return this._x=e,this._y=t,this._z=i,this._w=r,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._w)}copy(e){return this._x=e.x,this._y=e.y,this._z=e.z,this._w=e.w,this._onChangeCallback(),this}setFromEuler(e,t=!0){let i=e._x,r=e._y,s=e._z,o=e._order,l=Math.cos,c=Math.sin,a=l(i/2),u=l(r/2),h=l(s/2),d=c(i/2),m=c(r/2),g=c(s/2);switch(o){case"XYZ":this._x=d*u*h+a*m*g,this._y=a*m*h-d*u*g,this._z=a*u*g+d*m*h,this._w=a*u*h-d*m*g;break;case"YXZ":this._x=d*u*h+a*m*g,this._y=a*m*h-d*u*g,this._z=a*u*g-d*m*h,this._w=a*u*h+d*m*g;break;case"ZXY":this._x=d*u*h-a*m*g,this._y=a*m*h+d*u*g,this._z=a*u*g+d*m*h,this._w=a*u*h-d*m*g;break;case"ZYX":this._x=d*u*h-a*m*g,this._y=a*m*h+d*u*g,this._z=a*u*g-d*m*h,this._w=a*u*h+d*m*g;break;case"YZX":this._x=d*u*h+a*m*g,this._y=a*m*h+d*u*g,this._z=a*u*g-d*m*h,this._w=a*u*h-d*m*g;break;case"XZY":this._x=d*u*h-a*m*g,this._y=a*m*h-d*u*g,this._z=a*u*g+d*m*h,this._w=a*u*h+d*m*g;break;default:console.warn("THREE.Quaternion: .setFromEuler() encountered an unknown order: "+o)}return t===!0&&this._onChangeCallback(),this}setFromAxisAngle(e,t){let i=t/2,r=Math.sin(i);return this._x=e.x*r,this._y=e.y*r,this._z=e.z*r,this._w=Math.cos(i),this._onChangeCallback(),this}setFromRotationMatrix(e){let t=e.elements,i=t[0],r=t[4],s=t[8],o=t[1],l=t[5],c=t[9],a=t[2],u=t[6],h=t[10],d=i+l+h;if(d>0){let m=.5/Math.sqrt(d+1);this._w=.25/m,this._x=(u-c)*m,this._y=(s-a)*m,this._z=(o-r)*m}else if(i>l&&i>h){let m=2*Math.sqrt(1+i-l-h);this._w=(u-c)/m,this._x=.25*m,this._y=(r+o)/m,this._z=(s+a)/m}else if(l>h){let m=2*Math.sqrt(1+l-i-h);this._w=(s-a)/m,this._x=(r+o)/m,this._y=.25*m,this._z=(c+u)/m}else{let m=2*Math.sqrt(1+h-i-l);this._w=(o-r)/m,this._x=(s+a)/m,this._y=(c+u)/m,this._z=.25*m}return this._onChangeCallback(),this}setFromUnitVectors(e,t){let i=e.dot(t)+1;return i<1e-8?(i=0,Math.abs(e.x)>Math.abs(e.z)?(this._x=-e.y,this._y=e.x,this._z=0,this._w=i):(this._x=0,this._y=-e.z,this._z=e.y,this._w=i)):(this._x=e.y*t.z-e.z*t.y,this._y=e.z*t.x-e.x*t.z,this._z=e.x*t.y-e.y*t.x,this._w=i),this.normalize()}angleTo(e){return 2*Math.acos(Math.abs(Ze(this.dot(e),-1,1)))}rotateTowards(e,t){let i=this.angleTo(e);if(i===0)return this;let r=Math.min(1,t/i);return this.slerp(e,r),this}identity(){return this.set(0,0,0,1)}invert(){return this.conjugate()}conjugate(){return this._x*=-1,this._y*=-1,this._z*=-1,this._onChangeCallback(),this}dot(e){return this._x*e._x+this._y*e._y+this._z*e._z+this._w*e._w}lengthSq(){return this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w}length(){return Math.sqrt(this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w)}normalize(){let e=this.length();return e===0?(this._x=0,this._y=0,this._z=0,this._w=1):(e=1/e,this._x=this._x*e,this._y=this._y*e,this._z=this._z*e,this._w=this._w*e),this._onChangeCallback(),this}multiply(e){return this.multiplyQuaternions(this,e)}premultiply(e){return this.multiplyQuaternions(e,this)}multiplyQuaternions(e,t){let i=e._x,r=e._y,s=e._z,o=e._w,l=t._x,c=t._y,a=t._z,u=t._w;return this._x=i*u+o*l+r*a-s*c,this._y=r*u+o*c+s*l-i*a,this._z=s*u+o*a+i*c-r*l,this._w=o*u-i*l-r*c-s*a,this._onChangeCallback(),this}slerp(e,t){if(t===0)return this;if(t===1)return this.copy(e);let i=this._x,r=this._y,s=this._z,o=this._w,l=o*e._w+i*e._x+r*e._y+s*e._z;if(l<0?(this._w=-e._w,this._x=-e._x,this._y=-e._y,this._z=-e._z,l=-l):this.copy(e),l>=1)return this._w=o,this._x=i,this._y=r,this._z=s,this;let c=1-l*l;if(c<=Number.EPSILON){let m=1-t;return this._w=m*o+t*this._w,this._x=m*i+t*this._x,this._y=m*r+t*this._y,this._z=m*s+t*this._z,this.normalize(),this}let a=Math.sqrt(c),u=Math.atan2(a,l),h=Math.sin((1-t)*u)/a,d=Math.sin(t*u)/a;return this._w=o*h+this._w*d,this._x=i*h+this._x*d,this._y=r*h+this._y*d,this._z=s*h+this._z*d,this._onChangeCallback(),this}slerpQuaternions(e,t,i){return this.copy(e).slerp(t,i)}random(){let e=2*Math.PI*Math.random(),t=2*Math.PI*Math.random(),i=Math.random(),r=Math.sqrt(1-i),s=Math.sqrt(i);return this.set(r*Math.sin(e),r*Math.cos(e),s*Math.sin(t),s*Math.cos(t))}equals(e){return e._x===this._x&&e._y===this._y&&e._z===this._z&&e._w===this._w}fromArray(e,t=0){return this._x=e[t],this._y=e[t+1],this._z=e[t+2],this._w=e[t+3],this._onChangeCallback(),this}toArray(e=[],t=0){return e[t]=this._x,e[t+1]=this._y,e[t+2]=this._z,e[t+3]=this._w,e}fromBufferAttribute(e,t){return this._x=e.getX(t),this._y=e.getY(t),this._z=e.getZ(t),this._w=e.getW(t),this._onChangeCallback(),this}toJSON(){return this.toArray()}_onChange(e){return this._onChangeCallback=e,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._w}},V=class n{constructor(e=0,t=0,i=0){n.prototype.isVector3=!0,this.x=e,this.y=t,this.z=i}set(e,t,i){return i===void 0&&(i=this.z),this.x=e,this.y=t,this.z=i,this}setScalar(e){return this.x=e,this.y=e,this.z=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setZ(e){return this.z=e,this}setComponent(e,t){switch(e){case 0:this.x=t;break;case 1:this.y=t;break;case 2:this.z=t;break;default:throw new Error("index is out of range: "+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;case 2:return this.z;default:throw new Error("index is out of range: "+e)}}clone(){return new this.constructor(this.x,this.y,this.z)}copy(e){return this.x=e.x,this.y=e.y,this.z=e.z,this}add(e){return this.x+=e.x,this.y+=e.y,this.z+=e.z,this}addScalar(e){return this.x+=e,this.y+=e,this.z+=e,this}addVectors(e,t){return this.x=e.x+t.x,this.y=e.y+t.y,this.z=e.z+t.z,this}addScaledVector(e,t){return this.x+=e.x*t,this.y+=e.y*t,this.z+=e.z*t,this}sub(e){return this.x-=e.x,this.y-=e.y,this.z-=e.z,this}subScalar(e){return this.x-=e,this.y-=e,this.z-=e,this}subVectors(e,t){return this.x=e.x-t.x,this.y=e.y-t.y,this.z=e.z-t.z,this}multiply(e){return this.x*=e.x,this.y*=e.y,this.z*=e.z,this}multiplyScalar(e){return this.x*=e,this.y*=e,this.z*=e,this}multiplyVectors(e,t){return this.x=e.x*t.x,this.y=e.y*t.y,this.z=e.z*t.z,this}applyEuler(e){return this.applyQuaternion(Gc.setFromEuler(e))}applyAxisAngle(e,t){return this.applyQuaternion(Gc.setFromAxisAngle(e,t))}applyMatrix3(e){let t=this.x,i=this.y,r=this.z,s=e.elements;return this.x=s[0]*t+s[3]*i+s[6]*r,this.y=s[1]*t+s[4]*i+s[7]*r,this.z=s[2]*t+s[5]*i+s[8]*r,this}applyNormalMatrix(e){return this.applyMatrix3(e).normalize()}applyMatrix4(e){let t=this.x,i=this.y,r=this.z,s=e.elements,o=1/(s[3]*t+s[7]*i+s[11]*r+s[15]);return this.x=(s[0]*t+s[4]*i+s[8]*r+s[12])*o,this.y=(s[1]*t+s[5]*i+s[9]*r+s[13])*o,this.z=(s[2]*t+s[6]*i+s[10]*r+s[14])*o,this}applyQuaternion(e){let t=this.x,i=this.y,r=this.z,s=e.x,o=e.y,l=e.z,c=e.w,a=2*(o*r-l*i),u=2*(l*t-s*r),h=2*(s*i-o*t);return this.x=t+c*a+o*h-l*u,this.y=i+c*u+l*a-s*h,this.z=r+c*h+s*u-o*a,this}project(e){return this.applyMatrix4(e.matrixWorldInverse).applyMatrix4(e.projectionMatrix)}unproject(e){return this.applyMatrix4(e.projectionMatrixInverse).applyMatrix4(e.matrixWorld)}transformDirection(e){let t=this.x,i=this.y,r=this.z,s=e.elements;return this.x=s[0]*t+s[4]*i+s[8]*r,this.y=s[1]*t+s[5]*i+s[9]*r,this.z=s[2]*t+s[6]*i+s[10]*r,this.normalize()}divide(e){return this.x/=e.x,this.y/=e.y,this.z/=e.z,this}divideScalar(e){return this.multiplyScalar(1/e)}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this.z=Math.min(this.z,e.z),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this.z=Math.max(this.z,e.z),this}clamp(e,t){return this.x=Ze(this.x,e.x,t.x),this.y=Ze(this.y,e.y,t.y),this.z=Ze(this.z,e.z,t.z),this}clampScalar(e,t){return this.x=Ze(this.x,e,t),this.y=Ze(this.y,e,t),this.z=Ze(this.z,e,t),this}clampLength(e,t){let i=this.length();return this.divideScalar(i||1).multiplyScalar(Ze(i,e,t))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this}dot(e){return this.x*e.x+this.y*e.y+this.z*e.z}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)}normalize(){return this.divideScalar(this.length()||1)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,t){return this.x+=(e.x-this.x)*t,this.y+=(e.y-this.y)*t,this.z+=(e.z-this.z)*t,this}lerpVectors(e,t,i){return this.x=e.x+(t.x-e.x)*i,this.y=e.y+(t.y-e.y)*i,this.z=e.z+(t.z-e.z)*i,this}cross(e){return this.crossVectors(this,e)}crossVectors(e,t){let i=e.x,r=e.y,s=e.z,o=t.x,l=t.y,c=t.z;return this.x=r*c-s*l,this.y=s*o-i*c,this.z=i*l-r*o,this}projectOnVector(e){let t=e.lengthSq();if(t===0)return this.set(0,0,0);let i=e.dot(this)/t;return this.copy(e).multiplyScalar(i)}projectOnPlane(e){return Va.copy(this).projectOnVector(e),this.sub(Va)}reflect(e){return this.sub(Va.copy(e).multiplyScalar(2*this.dot(e)))}angleTo(e){let t=Math.sqrt(this.lengthSq()*e.lengthSq());if(t===0)return Math.PI/2;let i=this.dot(e)/t;return Math.acos(Ze(i,-1,1))}distanceTo(e){return Math.sqrt(this.distanceToSquared(e))}distanceToSquared(e){let t=this.x-e.x,i=this.y-e.y,r=this.z-e.z;return t*t+i*i+r*r}manhattanDistanceTo(e){return Math.abs(this.x-e.x)+Math.abs(this.y-e.y)+Math.abs(this.z-e.z)}setFromSpherical(e){return this.setFromSphericalCoords(e.radius,e.phi,e.theta)}setFromSphericalCoords(e,t,i){let r=Math.sin(t)*e;return this.x=r*Math.sin(i),this.y=Math.cos(t)*e,this.z=r*Math.cos(i),this}setFromCylindrical(e){return this.setFromCylindricalCoords(e.radius,e.theta,e.y)}setFromCylindricalCoords(e,t,i){return this.x=e*Math.sin(t),this.y=i,this.z=e*Math.cos(t),this}setFromMatrixPosition(e){let t=e.elements;return this.x=t[12],this.y=t[13],this.z=t[14],this}setFromMatrixScale(e){let t=this.setFromMatrixColumn(e,0).length(),i=this.setFromMatrixColumn(e,1).length(),r=this.setFromMatrixColumn(e,2).length();return this.x=t,this.y=i,this.z=r,this}setFromMatrixColumn(e,t){return this.fromArray(e.elements,t*4)}setFromMatrix3Column(e,t){return this.fromArray(e.elements,t*3)}setFromEuler(e){return this.x=e._x,this.y=e._y,this.z=e._z,this}setFromColor(e){return this.x=e.r,this.y=e.g,this.z=e.b,this}equals(e){return e.x===this.x&&e.y===this.y&&e.z===this.z}fromArray(e,t=0){return this.x=e[t],this.y=e[t+1],this.z=e[t+2],this}toArray(e=[],t=0){return e[t]=this.x,e[t+1]=this.y,e[t+2]=this.z,e}fromBufferAttribute(e,t){return this.x=e.getX(t),this.y=e.getY(t),this.z=e.getZ(t),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this}randomDirection(){let e=Math.random()*Math.PI*2,t=Math.random()*2-1,i=Math.sqrt(1-t*t);return this.x=i*Math.cos(e),this.y=t,this.z=i*Math.sin(e),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z}},Va=new V,Gc=new Un,je=class n{constructor(e,t,i,r,s,o,l,c,a){n.prototype.isMatrix3=!0,this.elements=[1,0,0,0,1,0,0,0,1],e!==void 0&&this.set(e,t,i,r,s,o,l,c,a)}set(e,t,i,r,s,o,l,c,a){let u=this.elements;return u[0]=e,u[1]=r,u[2]=l,u[3]=t,u[4]=s,u[5]=c,u[6]=i,u[7]=o,u[8]=a,this}identity(){return this.set(1,0,0,0,1,0,0,0,1),this}copy(e){let t=this.elements,i=e.elements;return t[0]=i[0],t[1]=i[1],t[2]=i[2],t[3]=i[3],t[4]=i[4],t[5]=i[5],t[6]=i[6],t[7]=i[7],t[8]=i[8],this}extractBasis(e,t,i){return e.setFromMatrix3Column(this,0),t.setFromMatrix3Column(this,1),i.setFromMatrix3Column(this,2),this}setFromMatrix4(e){let t=e.elements;return this.set(t[0],t[4],t[8],t[1],t[5],t[9],t[2],t[6],t[10]),this}multiply(e){return this.multiplyMatrices(this,e)}premultiply(e){return this.multiplyMatrices(e,this)}multiplyMatrices(e,t){let i=e.elements,r=t.elements,s=this.elements,o=i[0],l=i[3],c=i[6],a=i[1],u=i[4],h=i[7],d=i[2],m=i[5],g=i[8],v=r[0],p=r[3],f=r[6],y=r[1],M=r[4],_=r[7],T=r[2],A=r[5],C=r[8];return s[0]=o*v+l*y+c*T,s[3]=o*p+l*M+c*A,s[6]=o*f+l*_+c*C,s[1]=a*v+u*y+h*T,s[4]=a*p+u*M+h*A,s[7]=a*f+u*_+h*C,s[2]=d*v+m*y+g*T,s[5]=d*p+m*M+g*A,s[8]=d*f+m*_+g*C,this}multiplyScalar(e){let t=this.elements;return t[0]*=e,t[3]*=e,t[6]*=e,t[1]*=e,t[4]*=e,t[7]*=e,t[2]*=e,t[5]*=e,t[8]*=e,this}determinant(){let e=this.elements,t=e[0],i=e[1],r=e[2],s=e[3],o=e[4],l=e[5],c=e[6],a=e[7],u=e[8];return t*o*u-t*l*a-i*s*u+i*l*c+r*s*a-r*o*c}invert(){let e=this.elements,t=e[0],i=e[1],r=e[2],s=e[3],o=e[4],l=e[5],c=e[6],a=e[7],u=e[8],h=u*o-l*a,d=l*c-u*s,m=a*s-o*c,g=t*h+i*d+r*m;if(g===0)return this.set(0,0,0,0,0,0,0,0,0);let v=1/g;return e[0]=h*v,e[1]=(r*a-u*i)*v,e[2]=(l*i-r*o)*v,e[3]=d*v,e[4]=(u*t-r*c)*v,e[5]=(r*s-l*t)*v,e[6]=m*v,e[7]=(i*c-a*t)*v,e[8]=(o*t-i*s)*v,this}transpose(){let e,t=this.elements;return e=t[1],t[1]=t[3],t[3]=e,e=t[2],t[2]=t[6],t[6]=e,e=t[5],t[5]=t[7],t[7]=e,this}getNormalMatrix(e){return this.setFromMatrix4(e).invert().transpose()}transposeIntoArray(e){let t=this.elements;return e[0]=t[0],e[1]=t[3],e[2]=t[6],e[3]=t[1],e[4]=t[4],e[5]=t[7],e[6]=t[2],e[7]=t[5],e[8]=t[8],this}setUvTransform(e,t,i,r,s,o,l){let c=Math.cos(s),a=Math.sin(s);return this.set(i*c,i*a,-i*(c*o+a*l)+o+e,-r*a,r*c,-r*(-a*o+c*l)+l+t,0,0,1),this}scale(e,t){return this.premultiply(Ha.makeScale(e,t)),this}rotate(e){return this.premultiply(Ha.makeRotation(-e)),this}translate(e,t){return this.premultiply(Ha.makeTranslation(e,t)),this}makeTranslation(e,t){return e.isVector2?this.set(1,0,e.x,0,1,e.y,0,0,1):this.set(1,0,e,0,1,t,0,0,1),this}makeRotation(e){let t=Math.cos(e),i=Math.sin(e);return this.set(t,-i,0,i,t,0,0,0,1),this}makeScale(e,t){return this.set(e,0,0,0,t,0,0,0,1),this}equals(e){let t=this.elements,i=e.elements;for(let r=0;r<9;r++)if(t[r]!==i[r])return!1;return!0}fromArray(e,t=0){for(let i=0;i<9;i++)this.elements[i]=e[i+t];return this}toArray(e=[],t=0){let i=this.elements;return e[t]=i[0],e[t+1]=i[1],e[t+2]=i[2],e[t+3]=i[3],e[t+4]=i[4],e[t+5]=i[5],e[t+6]=i[6],e[t+7]=i[7],e[t+8]=i[8],e}clone(){return new this.constructor().fromArray(this.elements)}},Ha=new je;function Il(n){for(let e=n.length-1;e>=0;--e)if(n[e]>=65535)return!0;return!1}function Ur(n){return document.createElementNS("http://www.w3.org/1999/xhtml",n)}function $u(){let n=Ur("canvas");return n.style.display="block",n}var Wc={};function Qi(n){n in Wc||(Wc[n]=!0,console.warn(n))}function Qu(n,e,t){return new Promise(function(i,r){function s(){switch(n.clientWaitSync(e,n.SYNC_FLUSH_COMMANDS_BIT,0)){case n.WAIT_FAILED:r();break;case n.TIMEOUT_EXPIRED:setTimeout(s,t);break;default:i()}}setTimeout(s,t)})}var jc=new je().set(.4123908,.3575843,.1804808,.212639,.7151687,.0721923,.0193308,.1191948,.9505322),qc=new je().set(3.2409699,-1.5373832,-.4986108,-.9692436,1.8759675,.0415551,.0556301,-.203977,1.0569715);function rf(){let n={enabled:!0,workingColorSpace:_i,spaces:{},convert:function(r,s,o){return this.enabled===!1||s===o||!s||!o||(this.spaces[s].transfer===nt&&(r.r=Ln(r.r),r.g=Ln(r.g),r.b=Ln(r.b)),this.spaces[s].primaries!==this.spaces[o].primaries&&(r.applyMatrix3(this.spaces[s].toXYZ),r.applyMatrix3(this.spaces[o].fromXYZ)),this.spaces[o].transfer===nt&&(r.r=Zi(r.r),r.g=Zi(r.g),r.b=Zi(r.b))),r},workingToColorSpace:function(r,s){return this.convert(r,this.workingColorSpace,s)},colorSpaceToWorking:function(r,s){return this.convert(r,s,this.workingColorSpace)},getPrimaries:function(r){return this.spaces[r].primaries},getTransfer:function(r){return r===kn?Dr:this.spaces[r].transfer},getToneMappingMode:function(r){return this.spaces[r].outputColorSpaceConfig.toneMappingMode||"standard"},getLuminanceCoefficients:function(r,s=this.workingColorSpace){return r.fromArray(this.spaces[s].luminanceCoefficients)},define:function(r){Object.assign(this.spaces,r)},_getMatrix:function(r,s,o){return r.copy(this.spaces[s].toXYZ).multiply(this.spaces[o].fromXYZ)},_getDrawingBufferColorSpace:function(r){return this.spaces[r].outputColorSpaceConfig.drawingBufferColorSpace},_getUnpackColorSpace:function(r=this.workingColorSpace){return this.spaces[r].workingColorSpaceConfig.unpackColorSpace},fromWorkingColorSpace:function(r,s){return Qi("THREE.ColorManagement: .fromWorkingColorSpace() has been renamed to .workingToColorSpace()."),n.workingToColorSpace(r,s)},toWorkingColorSpace:function(r,s){return Qi("THREE.ColorManagement: .toWorkingColorSpace() has been renamed to .colorSpaceToWorking()."),n.colorSpaceToWorking(r,s)}},e=[.64,.33,.3,.6,.15,.06],t=[.2126,.7152,.0722],i=[.3127,.329];return n.define({[_i]:{primaries:e,whitePoint:i,transfer:Dr,toXYZ:jc,fromXYZ:qc,luminanceCoefficients:t,workingColorSpaceConfig:{unpackColorSpace:jt},outputColorSpaceConfig:{drawingBufferColorSpace:jt}},[jt]:{primaries:e,whitePoint:i,transfer:nt,toXYZ:jc,fromXYZ:qc,luminanceCoefficients:t,outputColorSpaceConfig:{drawingBufferColorSpace:jt}}}),n}var $e=rf();function Ln(n){return n<.04045?n*.0773993808:Math.pow(n*.9478672986+.0521327014,2.4)}function Zi(n){return n<.0031308?n*12.92:1.055*Math.pow(n,.41666)-.055}var Bi,Zs=class{static getDataURL(e,t="image/png"){if(/^data:/i.test(e.src)||typeof HTMLCanvasElement>"u")return e.src;let i;if(e instanceof HTMLCanvasElement)i=e;else{Bi===void 0&&(Bi=Ur("canvas")),Bi.width=e.width,Bi.height=e.height;let r=Bi.getContext("2d");e instanceof ImageData?r.putImageData(e,0,0):r.drawImage(e,0,0,e.width,e.height),i=Bi}return i.toDataURL(t)}static sRGBToLinear(e){if(typeof HTMLImageElement<"u"&&e instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&e instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&e instanceof ImageBitmap){let t=Ur("canvas");t.width=e.width,t.height=e.height;let i=t.getContext("2d");i.drawImage(e,0,0,e.width,e.height);let r=i.getImageData(0,0,e.width,e.height),s=r.data;for(let o=0;o<s.length;o++)s[o]=Ln(s[o]/255)*255;return i.putImageData(r,0,0),t}else if(e.data){let t=e.data.slice(0);for(let i=0;i<t.length;i++)t instanceof Uint8Array||t instanceof Uint8ClampedArray?t[i]=Math.floor(Ln(t[i]/255)*255):t[i]=Ln(t[i]);return{data:t,width:e.width,height:e.height}}else return console.warn("THREE.ImageUtils.sRGBToLinear(): Unsupported image type. No color space conversion applied."),e}},sf=0,er=class{constructor(e=null){this.isSource=!0,Object.defineProperty(this,"id",{value:sf++}),this.uuid=ns(),this.data=e,this.dataReady=!0,this.version=0}getSize(e){let t=this.data;return typeof HTMLVideoElement<"u"&&t instanceof HTMLVideoElement?e.set(t.videoWidth,t.videoHeight,0):t instanceof VideoFrame?e.set(t.displayHeight,t.displayWidth,0):t!==null?e.set(t.width,t.height,t.depth||0):e.set(0,0,0),e}set needsUpdate(e){e===!0&&this.version++}toJSON(e){let t=e===void 0||typeof e=="string";if(!t&&e.images[this.uuid]!==void 0)return e.images[this.uuid];let i={uuid:this.uuid,url:""},r=this.data;if(r!==null){let s;if(Array.isArray(r)){s=[];for(let o=0,l=r.length;o<l;o++)r[o].isDataTexture?s.push(Ga(r[o].image)):s.push(Ga(r[o]))}else s=Ga(r);i.url=s}return t||(e.images[this.uuid]=i),i}};function Ga(n){return typeof HTMLImageElement<"u"&&n instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&n instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&n instanceof ImageBitmap?Zs.getDataURL(n):n.data?{data:Array.from(n.data),width:n.width,height:n.height,type:n.data.constructor.name}:(console.warn("THREE.Texture: Unable to serialize Texture."),{})}var of=0,Wa=new V,Xt=class n extends Nn{constructor(e=n.DEFAULT_IMAGE,t=n.DEFAULT_MAPPING,i=Zn,r=Zn,s=un,o=ri,l=tn,c=yn,a=n.DEFAULT_ANISOTROPY,u=kn){super(),this.isTexture=!0,Object.defineProperty(this,"id",{value:of++}),this.uuid=ns(),this.name="",this.source=new er(e),this.mipmaps=[],this.mapping=t,this.channel=0,this.wrapS=i,this.wrapT=r,this.magFilter=s,this.minFilter=o,this.anisotropy=a,this.format=l,this.internalFormat=null,this.type=c,this.offset=new it(0,0),this.repeat=new it(1,1),this.center=new it(0,0),this.rotation=0,this.matrixAutoUpdate=!0,this.matrix=new je,this.generateMipmaps=!0,this.premultiplyAlpha=!1,this.flipY=!0,this.unpackAlignment=4,this.colorSpace=u,this.userData={},this.updateRanges=[],this.version=0,this.onUpdate=null,this.renderTarget=null,this.isRenderTargetTexture=!1,this.isArrayTexture=!!(e&&e.depth&&e.depth>1),this.pmremVersion=0}get width(){return this.source.getSize(Wa).x}get height(){return this.source.getSize(Wa).y}get depth(){return this.source.getSize(Wa).z}get image(){return this.source.data}set image(e=null){this.source.data=e}updateMatrix(){this.matrix.setUvTransform(this.offset.x,this.offset.y,this.repeat.x,this.repeat.y,this.rotation,this.center.x,this.center.y)}addUpdateRange(e,t){this.updateRanges.push({start:e,count:t})}clearUpdateRanges(){this.updateRanges.length=0}clone(){return new this.constructor().copy(this)}copy(e){return this.name=e.name,this.source=e.source,this.mipmaps=e.mipmaps.slice(0),this.mapping=e.mapping,this.channel=e.channel,this.wrapS=e.wrapS,this.wrapT=e.wrapT,this.magFilter=e.magFilter,this.minFilter=e.minFilter,this.anisotropy=e.anisotropy,this.format=e.format,this.internalFormat=e.internalFormat,this.type=e.type,this.offset.copy(e.offset),this.repeat.copy(e.repeat),this.center.copy(e.center),this.rotation=e.rotation,this.matrixAutoUpdate=e.matrixAutoUpdate,this.matrix.copy(e.matrix),this.generateMipmaps=e.generateMipmaps,this.premultiplyAlpha=e.premultiplyAlpha,this.flipY=e.flipY,this.unpackAlignment=e.unpackAlignment,this.colorSpace=e.colorSpace,this.renderTarget=e.renderTarget,this.isRenderTargetTexture=e.isRenderTargetTexture,this.isArrayTexture=e.isArrayTexture,this.userData=JSON.parse(JSON.stringify(e.userData)),this.needsUpdate=!0,this}setValues(e){for(let t in e){let i=e[t];if(i===void 0){console.warn(`THREE.Texture.setValues(): parameter '${t}' has value of undefined.`);continue}let r=this[t];if(r===void 0){console.warn(`THREE.Texture.setValues(): property '${t}' does not exist.`);continue}r&&i&&r.isVector2&&i.isVector2||r&&i&&r.isVector3&&i.isVector3||r&&i&&r.isMatrix3&&i.isMatrix3?r.copy(i):this[t]=i}}toJSON(e){let t=e===void 0||typeof e=="string";if(!t&&e.textures[this.uuid]!==void 0)return e.textures[this.uuid];let i={metadata:{version:4.7,type:"Texture",generator:"Texture.toJSON"},uuid:this.uuid,name:this.name,image:this.source.toJSON(e).uuid,mapping:this.mapping,channel:this.channel,repeat:[this.repeat.x,this.repeat.y],offset:[this.offset.x,this.offset.y],center:[this.center.x,this.center.y],rotation:this.rotation,wrap:[this.wrapS,this.wrapT],format:this.format,internalFormat:this.internalFormat,type:this.type,colorSpace:this.colorSpace,minFilter:this.minFilter,magFilter:this.magFilter,anisotropy:this.anisotropy,flipY:this.flipY,generateMipmaps:this.generateMipmaps,premultiplyAlpha:this.premultiplyAlpha,unpackAlignment:this.unpackAlignment};return Object.keys(this.userData).length>0&&(i.userData=this.userData),t||(e.textures[this.uuid]=i),i}dispose(){this.dispatchEvent({type:"dispose"})}transformUv(e){if(this.mapping!==xl)return e;if(e.applyMatrix3(this.matrix),e.x<0||e.x>1)switch(this.wrapS){case Xs:e.x=e.x-Math.floor(e.x);break;case Zn:e.x=e.x<0?0:1;break;case Ys:Math.abs(Math.floor(e.x)%2)===1?e.x=Math.ceil(e.x)-e.x:e.x=e.x-Math.floor(e.x);break}if(e.y<0||e.y>1)switch(this.wrapT){case Xs:e.y=e.y-Math.floor(e.y);break;case Zn:e.y=e.y<0?0:1;break;case Ys:Math.abs(Math.floor(e.y)%2)===1?e.y=Math.ceil(e.y)-e.y:e.y=e.y-Math.floor(e.y);break}return this.flipY&&(e.y=1-e.y),e}set needsUpdate(e){e===!0&&(this.version++,this.source.needsUpdate=!0)}set needsPMREMUpdate(e){e===!0&&this.pmremVersion++}};Xt.DEFAULT_IMAGE=null;Xt.DEFAULT_MAPPING=xl;Xt.DEFAULT_ANISOTROPY=1;var pt=class n{constructor(e=0,t=0,i=0,r=1){n.prototype.isVector4=!0,this.x=e,this.y=t,this.z=i,this.w=r}get width(){return this.z}set width(e){this.z=e}get height(){return this.w}set height(e){this.w=e}set(e,t,i,r){return this.x=e,this.y=t,this.z=i,this.w=r,this}setScalar(e){return this.x=e,this.y=e,this.z=e,this.w=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setZ(e){return this.z=e,this}setW(e){return this.w=e,this}setComponent(e,t){switch(e){case 0:this.x=t;break;case 1:this.y=t;break;case 2:this.z=t;break;case 3:this.w=t;break;default:throw new Error("index is out of range: "+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;case 2:return this.z;case 3:return this.w;default:throw new Error("index is out of range: "+e)}}clone(){return new this.constructor(this.x,this.y,this.z,this.w)}copy(e){return this.x=e.x,this.y=e.y,this.z=e.z,this.w=e.w!==void 0?e.w:1,this}add(e){return this.x+=e.x,this.y+=e.y,this.z+=e.z,this.w+=e.w,this}addScalar(e){return this.x+=e,this.y+=e,this.z+=e,this.w+=e,this}addVectors(e,t){return this.x=e.x+t.x,this.y=e.y+t.y,this.z=e.z+t.z,this.w=e.w+t.w,this}addScaledVector(e,t){return this.x+=e.x*t,this.y+=e.y*t,this.z+=e.z*t,this.w+=e.w*t,this}sub(e){return this.x-=e.x,this.y-=e.y,this.z-=e.z,this.w-=e.w,this}subScalar(e){return this.x-=e,this.y-=e,this.z-=e,this.w-=e,this}subVectors(e,t){return this.x=e.x-t.x,this.y=e.y-t.y,this.z=e.z-t.z,this.w=e.w-t.w,this}multiply(e){return this.x*=e.x,this.y*=e.y,this.z*=e.z,this.w*=e.w,this}multiplyScalar(e){return this.x*=e,this.y*=e,this.z*=e,this.w*=e,this}applyMatrix4(e){let t=this.x,i=this.y,r=this.z,s=this.w,o=e.elements;return this.x=o[0]*t+o[4]*i+o[8]*r+o[12]*s,this.y=o[1]*t+o[5]*i+o[9]*r+o[13]*s,this.z=o[2]*t+o[6]*i+o[10]*r+o[14]*s,this.w=o[3]*t+o[7]*i+o[11]*r+o[15]*s,this}divide(e){return this.x/=e.x,this.y/=e.y,this.z/=e.z,this.w/=e.w,this}divideScalar(e){return this.multiplyScalar(1/e)}setAxisAngleFromQuaternion(e){this.w=2*Math.acos(e.w);let t=Math.sqrt(1-e.w*e.w);return t<1e-4?(this.x=1,this.y=0,this.z=0):(this.x=e.x/t,this.y=e.y/t,this.z=e.z/t),this}setAxisAngleFromRotationMatrix(e){let t,i,r,s,c=e.elements,a=c[0],u=c[4],h=c[8],d=c[1],m=c[5],g=c[9],v=c[2],p=c[6],f=c[10];if(Math.abs(u-d)<.01&&Math.abs(h-v)<.01&&Math.abs(g-p)<.01){if(Math.abs(u+d)<.1&&Math.abs(h+v)<.1&&Math.abs(g+p)<.1&&Math.abs(a+m+f-3)<.1)return this.set(1,0,0,0),this;t=Math.PI;let M=(a+1)/2,_=(m+1)/2,T=(f+1)/2,A=(u+d)/4,C=(h+v)/4,I=(g+p)/4;return M>_&&M>T?M<.01?(i=0,r=.707106781,s=.707106781):(i=Math.sqrt(M),r=A/i,s=C/i):_>T?_<.01?(i=.707106781,r=0,s=.707106781):(r=Math.sqrt(_),i=A/r,s=I/r):T<.01?(i=.707106781,r=.707106781,s=0):(s=Math.sqrt(T),i=C/s,r=I/s),this.set(i,r,s,t),this}let y=Math.sqrt((p-g)*(p-g)+(h-v)*(h-v)+(d-u)*(d-u));return Math.abs(y)<.001&&(y=1),this.x=(p-g)/y,this.y=(h-v)/y,this.z=(d-u)/y,this.w=Math.acos((a+m+f-1)/2),this}setFromMatrixPosition(e){let t=e.elements;return this.x=t[12],this.y=t[13],this.z=t[14],this.w=t[15],this}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this.z=Math.min(this.z,e.z),this.w=Math.min(this.w,e.w),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this.z=Math.max(this.z,e.z),this.w=Math.max(this.w,e.w),this}clamp(e,t){return this.x=Ze(this.x,e.x,t.x),this.y=Ze(this.y,e.y,t.y),this.z=Ze(this.z,e.z,t.z),this.w=Ze(this.w,e.w,t.w),this}clampScalar(e,t){return this.x=Ze(this.x,e,t),this.y=Ze(this.y,e,t),this.z=Ze(this.z,e,t),this.w=Ze(this.w,e,t),this}clampLength(e,t){let i=this.length();return this.divideScalar(i||1).multiplyScalar(Ze(i,e,t))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this.w=Math.floor(this.w),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this.w=Math.ceil(this.w),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this.w=Math.round(this.w),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this.w=Math.trunc(this.w),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this.w=-this.w,this}dot(e){return this.x*e.x+this.y*e.y+this.z*e.z+this.w*e.w}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)+Math.abs(this.w)}normalize(){return this.divideScalar(this.length()||1)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,t){return this.x+=(e.x-this.x)*t,this.y+=(e.y-this.y)*t,this.z+=(e.z-this.z)*t,this.w+=(e.w-this.w)*t,this}lerpVectors(e,t,i){return this.x=e.x+(t.x-e.x)*i,this.y=e.y+(t.y-e.y)*i,this.z=e.z+(t.z-e.z)*i,this.w=e.w+(t.w-e.w)*i,this}equals(e){return e.x===this.x&&e.y===this.y&&e.z===this.z&&e.w===this.w}fromArray(e,t=0){return this.x=e[t],this.y=e[t+1],this.z=e[t+2],this.w=e[t+3],this}toArray(e=[],t=0){return e[t]=this.x,e[t+1]=this.y,e[t+2]=this.z,e[t+3]=this.w,e}fromBufferAttribute(e,t){return this.x=e.getX(t),this.y=e.getY(t),this.z=e.getZ(t),this.w=e.getW(t),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this.w=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z,yield this.w}},$s=class extends Nn{constructor(e=1,t=1,i={}){super(),i=Object.assign({generateMipmaps:!1,internalFormat:null,minFilter:un,depthBuffer:!0,stencilBuffer:!1,resolveDepthBuffer:!0,resolveStencilBuffer:!0,depthTexture:null,samples:0,count:1,depth:1,multiview:!1},i),this.isRenderTarget=!0,this.width=e,this.height=t,this.depth=i.depth,this.scissor=new pt(0,0,e,t),this.scissorTest=!1,this.viewport=new pt(0,0,e,t);let r={width:e,height:t,depth:i.depth},s=new Xt(r);this.textures=[];let o=i.count;for(let l=0;l<o;l++)this.textures[l]=s.clone(),this.textures[l].isRenderTargetTexture=!0,this.textures[l].renderTarget=this;this._setTextureOptions(i),this.depthBuffer=i.depthBuffer,this.stencilBuffer=i.stencilBuffer,this.resolveDepthBuffer=i.resolveDepthBuffer,this.resolveStencilBuffer=i.resolveStencilBuffer,this._depthTexture=null,this.depthTexture=i.depthTexture,this.samples=i.samples,this.multiview=i.multiview}_setTextureOptions(e={}){let t={minFilter:un,generateMipmaps:!1,flipY:!1,internalFormat:null};e.mapping!==void 0&&(t.mapping=e.mapping),e.wrapS!==void 0&&(t.wrapS=e.wrapS),e.wrapT!==void 0&&(t.wrapT=e.wrapT),e.wrapR!==void 0&&(t.wrapR=e.wrapR),e.magFilter!==void 0&&(t.magFilter=e.magFilter),e.minFilter!==void 0&&(t.minFilter=e.minFilter),e.format!==void 0&&(t.format=e.format),e.type!==void 0&&(t.type=e.type),e.anisotropy!==void 0&&(t.anisotropy=e.anisotropy),e.colorSpace!==void 0&&(t.colorSpace=e.colorSpace),e.flipY!==void 0&&(t.flipY=e.flipY),e.generateMipmaps!==void 0&&(t.generateMipmaps=e.generateMipmaps),e.internalFormat!==void 0&&(t.internalFormat=e.internalFormat);for(let i=0;i<this.textures.length;i++)this.textures[i].setValues(t)}get texture(){return this.textures[0]}set texture(e){this.textures[0]=e}set depthTexture(e){this._depthTexture!==null&&(this._depthTexture.renderTarget=null),e!==null&&(e.renderTarget=this),this._depthTexture=e}get depthTexture(){return this._depthTexture}setSize(e,t,i=1){if(this.width!==e||this.height!==t||this.depth!==i){this.width=e,this.height=t,this.depth=i;for(let r=0,s=this.textures.length;r<s;r++)this.textures[r].image.width=e,this.textures[r].image.height=t,this.textures[r].image.depth=i,this.textures[r].isArrayTexture=this.textures[r].image.depth>1;this.dispose()}this.viewport.set(0,0,e,t),this.scissor.set(0,0,e,t)}clone(){return new this.constructor().copy(this)}copy(e){this.width=e.width,this.height=e.height,this.depth=e.depth,this.scissor.copy(e.scissor),this.scissorTest=e.scissorTest,this.viewport.copy(e.viewport),this.textures.length=0;for(let t=0,i=e.textures.length;t<i;t++){this.textures[t]=e.textures[t].clone(),this.textures[t].isRenderTargetTexture=!0,this.textures[t].renderTarget=this;let r=Object.assign({},e.textures[t].image);this.textures[t].source=new er(r)}return this.depthBuffer=e.depthBuffer,this.stencilBuffer=e.stencilBuffer,this.resolveDepthBuffer=e.resolveDepthBuffer,this.resolveStencilBuffer=e.resolveStencilBuffer,e.depthTexture!==null&&(this.depthTexture=e.depthTexture.clone()),this.samples=e.samples,this}dispose(){this.dispatchEvent({type:"dispose"})}},mn=class extends $s{constructor(e=1,t=1,i={}){super(e,t,i),this.isWebGLRenderTarget=!0}},Fr=class extends Xt{constructor(e=null,t=1,i=1,r=1){super(null),this.isDataArrayTexture=!0,this.image={data:e,width:t,height:i,depth:r},this.magFilter=Qt,this.minFilter=Qt,this.wrapR=Zn,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1,this.layerUpdates=new Set}addLayerUpdate(e){this.layerUpdates.add(e)}clearLayerUpdates(){this.layerUpdates.clear()}};var Qs=class extends Xt{constructor(e=null,t=1,i=1,r=1){super(null),this.isData3DTexture=!0,this.image={data:e,width:t,height:i,depth:r},this.magFilter=Qt,this.minFilter=Qt,this.wrapR=Zn,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}};var Qn=class{constructor(e=new V(1/0,1/0,1/0),t=new V(-1/0,-1/0,-1/0)){this.isBox3=!0,this.min=e,this.max=t}set(e,t){return this.min.copy(e),this.max.copy(t),this}setFromArray(e){this.makeEmpty();for(let t=0,i=e.length;t<i;t+=3)this.expandByPoint(on.fromArray(e,t));return this}setFromBufferAttribute(e){this.makeEmpty();for(let t=0,i=e.count;t<i;t++)this.expandByPoint(on.fromBufferAttribute(e,t));return this}setFromPoints(e){this.makeEmpty();for(let t=0,i=e.length;t<i;t++)this.expandByPoint(e[t]);return this}setFromCenterAndSize(e,t){let i=on.copy(t).multiplyScalar(.5);return this.min.copy(e).sub(i),this.max.copy(e).add(i),this}setFromObject(e,t=!1){return this.makeEmpty(),this.expandByObject(e,t)}clone(){return new this.constructor().copy(this)}copy(e){return this.min.copy(e.min),this.max.copy(e.max),this}makeEmpty(){return this.min.x=this.min.y=this.min.z=1/0,this.max.x=this.max.y=this.max.z=-1/0,this}isEmpty(){return this.max.x<this.min.x||this.max.y<this.min.y||this.max.z<this.min.z}getCenter(e){return this.isEmpty()?e.set(0,0,0):e.addVectors(this.min,this.max).multiplyScalar(.5)}getSize(e){return this.isEmpty()?e.set(0,0,0):e.subVectors(this.max,this.min)}expandByPoint(e){return this.min.min(e),this.max.max(e),this}expandByVector(e){return this.min.sub(e),this.max.add(e),this}expandByScalar(e){return this.min.addScalar(-e),this.max.addScalar(e),this}expandByObject(e,t=!1){e.updateWorldMatrix(!1,!1);let i=e.geometry;if(i!==void 0){let s=i.getAttribute("position");if(t===!0&&s!==void 0&&e.isInstancedMesh!==!0)for(let o=0,l=s.count;o<l;o++)e.isMesh===!0?e.getVertexPosition(o,on):on.fromBufferAttribute(s,o),on.applyMatrix4(e.matrixWorld),this.expandByPoint(on);else e.boundingBox!==void 0?(e.boundingBox===null&&e.computeBoundingBox(),ws.copy(e.boundingBox)):(i.boundingBox===null&&i.computeBoundingBox(),ws.copy(i.boundingBox)),ws.applyMatrix4(e.matrixWorld),this.union(ws)}let r=e.children;for(let s=0,o=r.length;s<o;s++)this.expandByObject(r[s],t);return this}containsPoint(e){return e.x>=this.min.x&&e.x<=this.max.x&&e.y>=this.min.y&&e.y<=this.max.y&&e.z>=this.min.z&&e.z<=this.max.z}containsBox(e){return this.min.x<=e.min.x&&e.max.x<=this.max.x&&this.min.y<=e.min.y&&e.max.y<=this.max.y&&this.min.z<=e.min.z&&e.max.z<=this.max.z}getParameter(e,t){return t.set((e.x-this.min.x)/(this.max.x-this.min.x),(e.y-this.min.y)/(this.max.y-this.min.y),(e.z-this.min.z)/(this.max.z-this.min.z))}intersectsBox(e){return e.max.x>=this.min.x&&e.min.x<=this.max.x&&e.max.y>=this.min.y&&e.min.y<=this.max.y&&e.max.z>=this.min.z&&e.min.z<=this.max.z}intersectsSphere(e){return this.clampPoint(e.center,on),on.distanceToSquared(e.center)<=e.radius*e.radius}intersectsPlane(e){let t,i;return e.normal.x>0?(t=e.normal.x*this.min.x,i=e.normal.x*this.max.x):(t=e.normal.x*this.max.x,i=e.normal.x*this.min.x),e.normal.y>0?(t+=e.normal.y*this.min.y,i+=e.normal.y*this.max.y):(t+=e.normal.y*this.max.y,i+=e.normal.y*this.min.y),e.normal.z>0?(t+=e.normal.z*this.min.z,i+=e.normal.z*this.max.z):(t+=e.normal.z*this.max.z,i+=e.normal.z*this.min.z),t<=-e.constant&&i>=-e.constant}intersectsTriangle(e){if(this.isEmpty())return!1;this.getCenter(Ar),Es.subVectors(this.max,Ar),zi.subVectors(e.a,Ar),Vi.subVectors(e.b,Ar),Hi.subVectors(e.c,Ar),Wn.subVectors(Vi,zi),jn.subVectors(Hi,Vi),di.subVectors(zi,Hi);let t=[0,-Wn.z,Wn.y,0,-jn.z,jn.y,0,-di.z,di.y,Wn.z,0,-Wn.x,jn.z,0,-jn.x,di.z,0,-di.x,-Wn.y,Wn.x,0,-jn.y,jn.x,0,-di.y,di.x,0];return!ja(t,zi,Vi,Hi,Es)||(t=[1,0,0,0,1,0,0,0,1],!ja(t,zi,Vi,Hi,Es))?!1:(Ts.crossVectors(Wn,jn),t=[Ts.x,Ts.y,Ts.z],ja(t,zi,Vi,Hi,Es))}clampPoint(e,t){return t.copy(e).clamp(this.min,this.max)}distanceToPoint(e){return this.clampPoint(e,on).distanceTo(e)}getBoundingSphere(e){return this.isEmpty()?e.makeEmpty():(this.getCenter(e.center),e.radius=this.getSize(on).length()*.5),e}intersect(e){return this.min.max(e.min),this.max.min(e.max),this.isEmpty()&&this.makeEmpty(),this}union(e){return this.min.min(e.min),this.max.max(e.max),this}applyMatrix4(e){return this.isEmpty()?this:(Tn[0].set(this.min.x,this.min.y,this.min.z).applyMatrix4(e),Tn[1].set(this.min.x,this.min.y,this.max.z).applyMatrix4(e),Tn[2].set(this.min.x,this.max.y,this.min.z).applyMatrix4(e),Tn[3].set(this.min.x,this.max.y,this.max.z).applyMatrix4(e),Tn[4].set(this.max.x,this.min.y,this.min.z).applyMatrix4(e),Tn[5].set(this.max.x,this.min.y,this.max.z).applyMatrix4(e),Tn[6].set(this.max.x,this.max.y,this.min.z).applyMatrix4(e),Tn[7].set(this.max.x,this.max.y,this.max.z).applyMatrix4(e),this.setFromPoints(Tn),this)}translate(e){return this.min.add(e),this.max.add(e),this}equals(e){return e.min.equals(this.min)&&e.max.equals(this.max)}toJSON(){return{min:this.min.toArray(),max:this.max.toArray()}}fromJSON(e){return this.min.fromArray(e.min),this.max.fromArray(e.max),this}},Tn=[new V,new V,new V,new V,new V,new V,new V,new V],on=new V,ws=new Qn,zi=new V,Vi=new V,Hi=new V,Wn=new V,jn=new V,di=new V,Ar=new V,Es=new V,Ts=new V,fi=new V;function ja(n,e,t,i,r){for(let s=0,o=n.length-3;s<=o;s+=3){fi.fromArray(n,s);let l=r.x*Math.abs(fi.x)+r.y*Math.abs(fi.y)+r.z*Math.abs(fi.z),c=e.dot(fi),a=t.dot(fi),u=i.dot(fi);if(Math.max(-Math.max(c,a,u),Math.min(c,a,u))>l)return!1}return!0}var af=new Qn,Cr=new V,qa=new V,xi=class{constructor(e=new V,t=-1){this.isSphere=!0,this.center=e,this.radius=t}set(e,t){return this.center.copy(e),this.radius=t,this}setFromPoints(e,t){let i=this.center;t!==void 0?i.copy(t):af.setFromPoints(e).getCenter(i);let r=0;for(let s=0,o=e.length;s<o;s++)r=Math.max(r,i.distanceToSquared(e[s]));return this.radius=Math.sqrt(r),this}copy(e){return this.center.copy(e.center),this.radius=e.radius,this}isEmpty(){return this.radius<0}makeEmpty(){return this.center.set(0,0,0),this.radius=-1,this}containsPoint(e){return e.distanceToSquared(this.center)<=this.radius*this.radius}distanceToPoint(e){return e.distanceTo(this.center)-this.radius}intersectsSphere(e){let t=this.radius+e.radius;return e.center.distanceToSquared(this.center)<=t*t}intersectsBox(e){return e.intersectsSphere(this)}intersectsPlane(e){return Math.abs(e.distanceToPoint(this.center))<=this.radius}clampPoint(e,t){let i=this.center.distanceToSquared(e);return t.copy(e),i>this.radius*this.radius&&(t.sub(this.center).normalize(),t.multiplyScalar(this.radius).add(this.center)),t}getBoundingBox(e){return this.isEmpty()?(e.makeEmpty(),e):(e.set(this.center,this.center),e.expandByScalar(this.radius),e)}applyMatrix4(e){return this.center.applyMatrix4(e),this.radius=this.radius*e.getMaxScaleOnAxis(),this}translate(e){return this.center.add(e),this}expandByPoint(e){if(this.isEmpty())return this.center.copy(e),this.radius=0,this;Cr.subVectors(e,this.center);let t=Cr.lengthSq();if(t>this.radius*this.radius){let i=Math.sqrt(t),r=(i-this.radius)*.5;this.center.addScaledVector(Cr,r/i),this.radius+=r}return this}union(e){return e.isEmpty()?this:this.isEmpty()?(this.copy(e),this):(this.center.equals(e.center)===!0?this.radius=Math.max(this.radius,e.radius):(qa.subVectors(e.center,this.center).setLength(e.radius),this.expandByPoint(Cr.copy(e.center).add(qa)),this.expandByPoint(Cr.copy(e.center).sub(qa))),this)}equals(e){return e.center.equals(this.center)&&e.radius===this.radius}clone(){return new this.constructor().copy(this)}toJSON(){return{radius:this.radius,center:this.center.toArray()}}fromJSON(e){return this.radius=e.radius,this.center.fromArray(e.center),this}},An=new V,Xa=new V,As=new V,qn=new V,Ya=new V,Cs=new V,Ka=new V,Or=class{constructor(e=new V,t=new V(0,0,-1)){this.origin=e,this.direction=t}set(e,t){return this.origin.copy(e),this.direction.copy(t),this}copy(e){return this.origin.copy(e.origin),this.direction.copy(e.direction),this}at(e,t){return t.copy(this.origin).addScaledVector(this.direction,e)}lookAt(e){return this.direction.copy(e).sub(this.origin).normalize(),this}recast(e){return this.origin.copy(this.at(e,An)),this}closestPointToPoint(e,t){t.subVectors(e,this.origin);let i=t.dot(this.direction);return i<0?t.copy(this.origin):t.copy(this.origin).addScaledVector(this.direction,i)}distanceToPoint(e){return Math.sqrt(this.distanceSqToPoint(e))}distanceSqToPoint(e){let t=An.subVectors(e,this.origin).dot(this.direction);return t<0?this.origin.distanceToSquared(e):(An.copy(this.origin).addScaledVector(this.direction,t),An.distanceToSquared(e))}distanceSqToSegment(e,t,i,r){Xa.copy(e).add(t).multiplyScalar(.5),As.copy(t).sub(e).normalize(),qn.copy(this.origin).sub(Xa);let s=e.distanceTo(t)*.5,o=-this.direction.dot(As),l=qn.dot(this.direction),c=-qn.dot(As),a=qn.lengthSq(),u=Math.abs(1-o*o),h,d,m,g;if(u>0)if(h=o*c-l,d=o*l-c,g=s*u,h>=0)if(d>=-g)if(d<=g){let v=1/u;h*=v,d*=v,m=h*(h+o*d+2*l)+d*(o*h+d+2*c)+a}else d=s,h=Math.max(0,-(o*d+l)),m=-h*h+d*(d+2*c)+a;else d=-s,h=Math.max(0,-(o*d+l)),m=-h*h+d*(d+2*c)+a;else d<=-g?(h=Math.max(0,-(-o*s+l)),d=h>0?-s:Math.min(Math.max(-s,-c),s),m=-h*h+d*(d+2*c)+a):d<=g?(h=0,d=Math.min(Math.max(-s,-c),s),m=d*(d+2*c)+a):(h=Math.max(0,-(o*s+l)),d=h>0?s:Math.min(Math.max(-s,-c),s),m=-h*h+d*(d+2*c)+a);else d=o>0?-s:s,h=Math.max(0,-(o*d+l)),m=-h*h+d*(d+2*c)+a;return i&&i.copy(this.origin).addScaledVector(this.direction,h),r&&r.copy(Xa).addScaledVector(As,d),m}intersectSphere(e,t){An.subVectors(e.center,this.origin);let i=An.dot(this.direction),r=An.dot(An)-i*i,s=e.radius*e.radius;if(r>s)return null;let o=Math.sqrt(s-r),l=i-o,c=i+o;return c<0?null:l<0?this.at(c,t):this.at(l,t)}intersectsSphere(e){return e.radius<0?!1:this.distanceSqToPoint(e.center)<=e.radius*e.radius}distanceToPlane(e){let t=e.normal.dot(this.direction);if(t===0)return e.distanceToPoint(this.origin)===0?0:null;let i=-(this.origin.dot(e.normal)+e.constant)/t;return i>=0?i:null}intersectPlane(e,t){let i=this.distanceToPlane(e);return i===null?null:this.at(i,t)}intersectsPlane(e){let t=e.distanceToPoint(this.origin);return t===0||e.normal.dot(this.direction)*t<0}intersectBox(e,t){let i,r,s,o,l,c,a=1/this.direction.x,u=1/this.direction.y,h=1/this.direction.z,d=this.origin;return a>=0?(i=(e.min.x-d.x)*a,r=(e.max.x-d.x)*a):(i=(e.max.x-d.x)*a,r=(e.min.x-d.x)*a),u>=0?(s=(e.min.y-d.y)*u,o=(e.max.y-d.y)*u):(s=(e.max.y-d.y)*u,o=(e.min.y-d.y)*u),i>o||s>r||((s>i||isNaN(i))&&(i=s),(o<r||isNaN(r))&&(r=o),h>=0?(l=(e.min.z-d.z)*h,c=(e.max.z-d.z)*h):(l=(e.max.z-d.z)*h,c=(e.min.z-d.z)*h),i>c||l>r)||((l>i||i!==i)&&(i=l),(c<r||r!==r)&&(r=c),r<0)?null:this.at(i>=0?i:r,t)}intersectsBox(e){return this.intersectBox(e,An)!==null}intersectTriangle(e,t,i,r,s){Ya.subVectors(t,e),Cs.subVectors(i,e),Ka.crossVectors(Ya,Cs);let o=this.direction.dot(Ka),l;if(o>0){if(r)return null;l=1}else if(o<0)l=-1,o=-o;else return null;qn.subVectors(this.origin,e);let c=l*this.direction.dot(Cs.crossVectors(qn,Cs));if(c<0)return null;let a=l*this.direction.dot(Ya.cross(qn));if(a<0||c+a>o)return null;let u=-l*qn.dot(Ka);return u<0?null:this.at(u/o,s)}applyMatrix4(e){return this.origin.applyMatrix4(e),this.direction.transformDirection(e),this}equals(e){return e.origin.equals(this.origin)&&e.direction.equals(this.direction)}clone(){return new this.constructor().copy(this)}},yt=class n{constructor(e,t,i,r,s,o,l,c,a,u,h,d,m,g,v,p){n.prototype.isMatrix4=!0,this.elements=[1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1],e!==void 0&&this.set(e,t,i,r,s,o,l,c,a,u,h,d,m,g,v,p)}set(e,t,i,r,s,o,l,c,a,u,h,d,m,g,v,p){let f=this.elements;return f[0]=e,f[4]=t,f[8]=i,f[12]=r,f[1]=s,f[5]=o,f[9]=l,f[13]=c,f[2]=a,f[6]=u,f[10]=h,f[14]=d,f[3]=m,f[7]=g,f[11]=v,f[15]=p,this}identity(){return this.set(1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1),this}clone(){return new n().fromArray(this.elements)}copy(e){let t=this.elements,i=e.elements;return t[0]=i[0],t[1]=i[1],t[2]=i[2],t[3]=i[3],t[4]=i[4],t[5]=i[5],t[6]=i[6],t[7]=i[7],t[8]=i[8],t[9]=i[9],t[10]=i[10],t[11]=i[11],t[12]=i[12],t[13]=i[13],t[14]=i[14],t[15]=i[15],this}copyPosition(e){let t=this.elements,i=e.elements;return t[12]=i[12],t[13]=i[13],t[14]=i[14],this}setFromMatrix3(e){let t=e.elements;return this.set(t[0],t[3],t[6],0,t[1],t[4],t[7],0,t[2],t[5],t[8],0,0,0,0,1),this}extractBasis(e,t,i){return e.setFromMatrixColumn(this,0),t.setFromMatrixColumn(this,1),i.setFromMatrixColumn(this,2),this}makeBasis(e,t,i){return this.set(e.x,t.x,i.x,0,e.y,t.y,i.y,0,e.z,t.z,i.z,0,0,0,0,1),this}extractRotation(e){let t=this.elements,i=e.elements,r=1/Gi.setFromMatrixColumn(e,0).length(),s=1/Gi.setFromMatrixColumn(e,1).length(),o=1/Gi.setFromMatrixColumn(e,2).length();return t[0]=i[0]*r,t[1]=i[1]*r,t[2]=i[2]*r,t[3]=0,t[4]=i[4]*s,t[5]=i[5]*s,t[6]=i[6]*s,t[7]=0,t[8]=i[8]*o,t[9]=i[9]*o,t[10]=i[10]*o,t[11]=0,t[12]=0,t[13]=0,t[14]=0,t[15]=1,this}makeRotationFromEuler(e){let t=this.elements,i=e.x,r=e.y,s=e.z,o=Math.cos(i),l=Math.sin(i),c=Math.cos(r),a=Math.sin(r),u=Math.cos(s),h=Math.sin(s);if(e.order==="XYZ"){let d=o*u,m=o*h,g=l*u,v=l*h;t[0]=c*u,t[4]=-c*h,t[8]=a,t[1]=m+g*a,t[5]=d-v*a,t[9]=-l*c,t[2]=v-d*a,t[6]=g+m*a,t[10]=o*c}else if(e.order==="YXZ"){let d=c*u,m=c*h,g=a*u,v=a*h;t[0]=d+v*l,t[4]=g*l-m,t[8]=o*a,t[1]=o*h,t[5]=o*u,t[9]=-l,t[2]=m*l-g,t[6]=v+d*l,t[10]=o*c}else if(e.order==="ZXY"){let d=c*u,m=c*h,g=a*u,v=a*h;t[0]=d-v*l,t[4]=-o*h,t[8]=g+m*l,t[1]=m+g*l,t[5]=o*u,t[9]=v-d*l,t[2]=-o*a,t[6]=l,t[10]=o*c}else if(e.order==="ZYX"){let d=o*u,m=o*h,g=l*u,v=l*h;t[0]=c*u,t[4]=g*a-m,t[8]=d*a+v,t[1]=c*h,t[5]=v*a+d,t[9]=m*a-g,t[2]=-a,t[6]=l*c,t[10]=o*c}else if(e.order==="YZX"){let d=o*c,m=o*a,g=l*c,v=l*a;t[0]=c*u,t[4]=v-d*h,t[8]=g*h+m,t[1]=h,t[5]=o*u,t[9]=-l*u,t[2]=-a*u,t[6]=m*h+g,t[10]=d-v*h}else if(e.order==="XZY"){let d=o*c,m=o*a,g=l*c,v=l*a;t[0]=c*u,t[4]=-h,t[8]=a*u,t[1]=d*h+v,t[5]=o*u,t[9]=m*h-g,t[2]=g*h-m,t[6]=l*u,t[10]=v*h+d}return t[3]=0,t[7]=0,t[11]=0,t[12]=0,t[13]=0,t[14]=0,t[15]=1,this}makeRotationFromQuaternion(e){return this.compose(lf,e,cf)}lookAt(e,t,i){let r=this.elements;return Gt.subVectors(e,t),Gt.lengthSq()===0&&(Gt.z=1),Gt.normalize(),Xn.crossVectors(i,Gt),Xn.lengthSq()===0&&(Math.abs(i.z)===1?Gt.x+=1e-4:Gt.z+=1e-4,Gt.normalize(),Xn.crossVectors(i,Gt)),Xn.normalize(),Rs.crossVectors(Gt,Xn),r[0]=Xn.x,r[4]=Rs.x,r[8]=Gt.x,r[1]=Xn.y,r[5]=Rs.y,r[9]=Gt.y,r[2]=Xn.z,r[6]=Rs.z,r[10]=Gt.z,this}multiply(e){return this.multiplyMatrices(this,e)}premultiply(e){return this.multiplyMatrices(e,this)}multiplyMatrices(e,t){let i=e.elements,r=t.elements,s=this.elements,o=i[0],l=i[4],c=i[8],a=i[12],u=i[1],h=i[5],d=i[9],m=i[13],g=i[2],v=i[6],p=i[10],f=i[14],y=i[3],M=i[7],_=i[11],T=i[15],A=r[0],C=r[4],I=r[8],S=r[12],b=r[1],P=r[5],F=r[9],k=r[13],H=r[2],O=r[6],W=r[10],$=r[14],z=r[3],ie=r[7],ge=r[11],q=r[15];return s[0]=o*A+l*b+c*H+a*z,s[4]=o*C+l*P+c*O+a*ie,s[8]=o*I+l*F+c*W+a*ge,s[12]=o*S+l*k+c*$+a*q,s[1]=u*A+h*b+d*H+m*z,s[5]=u*C+h*P+d*O+m*ie,s[9]=u*I+h*F+d*W+m*ge,s[13]=u*S+h*k+d*$+m*q,s[2]=g*A+v*b+p*H+f*z,s[6]=g*C+v*P+p*O+f*ie,s[10]=g*I+v*F+p*W+f*ge,s[14]=g*S+v*k+p*$+f*q,s[3]=y*A+M*b+_*H+T*z,s[7]=y*C+M*P+_*O+T*ie,s[11]=y*I+M*F+_*W+T*ge,s[15]=y*S+M*k+_*$+T*q,this}multiplyScalar(e){let t=this.elements;return t[0]*=e,t[4]*=e,t[8]*=e,t[12]*=e,t[1]*=e,t[5]*=e,t[9]*=e,t[13]*=e,t[2]*=e,t[6]*=e,t[10]*=e,t[14]*=e,t[3]*=e,t[7]*=e,t[11]*=e,t[15]*=e,this}determinant(){let e=this.elements,t=e[0],i=e[4],r=e[8],s=e[12],o=e[1],l=e[5],c=e[9],a=e[13],u=e[2],h=e[6],d=e[10],m=e[14],g=e[3],v=e[7],p=e[11],f=e[15];return g*(+s*c*h-r*a*h-s*l*d+i*a*d+r*l*m-i*c*m)+v*(+t*c*m-t*a*d+s*o*d-r*o*m+r*a*u-s*c*u)+p*(+t*a*h-t*l*m-s*o*h+i*o*m+s*l*u-i*a*u)+f*(-r*l*u-t*c*h+t*l*d+r*o*h-i*o*d+i*c*u)}transpose(){let e=this.elements,t;return t=e[1],e[1]=e[4],e[4]=t,t=e[2],e[2]=e[8],e[8]=t,t=e[6],e[6]=e[9],e[9]=t,t=e[3],e[3]=e[12],e[12]=t,t=e[7],e[7]=e[13],e[13]=t,t=e[11],e[11]=e[14],e[14]=t,this}setPosition(e,t,i){let r=this.elements;return e.isVector3?(r[12]=e.x,r[13]=e.y,r[14]=e.z):(r[12]=e,r[13]=t,r[14]=i),this}invert(){let e=this.elements,t=e[0],i=e[1],r=e[2],s=e[3],o=e[4],l=e[5],c=e[6],a=e[7],u=e[8],h=e[9],d=e[10],m=e[11],g=e[12],v=e[13],p=e[14],f=e[15],y=h*p*a-v*d*a+v*c*m-l*p*m-h*c*f+l*d*f,M=g*d*a-u*p*a-g*c*m+o*p*m+u*c*f-o*d*f,_=u*v*a-g*h*a+g*l*m-o*v*m-u*l*f+o*h*f,T=g*h*c-u*v*c-g*l*d+o*v*d+u*l*p-o*h*p,A=t*y+i*M+r*_+s*T;if(A===0)return this.set(0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0);let C=1/A;return e[0]=y*C,e[1]=(v*d*s-h*p*s-v*r*m+i*p*m+h*r*f-i*d*f)*C,e[2]=(l*p*s-v*c*s+v*r*a-i*p*a-l*r*f+i*c*f)*C,e[3]=(h*c*s-l*d*s-h*r*a+i*d*a+l*r*m-i*c*m)*C,e[4]=M*C,e[5]=(u*p*s-g*d*s+g*r*m-t*p*m-u*r*f+t*d*f)*C,e[6]=(g*c*s-o*p*s-g*r*a+t*p*a+o*r*f-t*c*f)*C,e[7]=(o*d*s-u*c*s+u*r*a-t*d*a-o*r*m+t*c*m)*C,e[8]=_*C,e[9]=(g*h*s-u*v*s-g*i*m+t*v*m+u*i*f-t*h*f)*C,e[10]=(o*v*s-g*l*s+g*i*a-t*v*a-o*i*f+t*l*f)*C,e[11]=(u*l*s-o*h*s-u*i*a+t*h*a+o*i*m-t*l*m)*C,e[12]=T*C,e[13]=(u*v*r-g*h*r+g*i*d-t*v*d-u*i*p+t*h*p)*C,e[14]=(g*l*r-o*v*r-g*i*c+t*v*c+o*i*p-t*l*p)*C,e[15]=(o*h*r-u*l*r+u*i*c-t*h*c-o*i*d+t*l*d)*C,this}scale(e){let t=this.elements,i=e.x,r=e.y,s=e.z;return t[0]*=i,t[4]*=r,t[8]*=s,t[1]*=i,t[5]*=r,t[9]*=s,t[2]*=i,t[6]*=r,t[10]*=s,t[3]*=i,t[7]*=r,t[11]*=s,this}getMaxScaleOnAxis(){let e=this.elements,t=e[0]*e[0]+e[1]*e[1]+e[2]*e[2],i=e[4]*e[4]+e[5]*e[5]+e[6]*e[6],r=e[8]*e[8]+e[9]*e[9]+e[10]*e[10];return Math.sqrt(Math.max(t,i,r))}makeTranslation(e,t,i){return e.isVector3?this.set(1,0,0,e.x,0,1,0,e.y,0,0,1,e.z,0,0,0,1):this.set(1,0,0,e,0,1,0,t,0,0,1,i,0,0,0,1),this}makeRotationX(e){let t=Math.cos(e),i=Math.sin(e);return this.set(1,0,0,0,0,t,-i,0,0,i,t,0,0,0,0,1),this}makeRotationY(e){let t=Math.cos(e),i=Math.sin(e);return this.set(t,0,i,0,0,1,0,0,-i,0,t,0,0,0,0,1),this}makeRotationZ(e){let t=Math.cos(e),i=Math.sin(e);return this.set(t,-i,0,0,i,t,0,0,0,0,1,0,0,0,0,1),this}makeRotationAxis(e,t){let i=Math.cos(t),r=Math.sin(t),s=1-i,o=e.x,l=e.y,c=e.z,a=s*o,u=s*l;return this.set(a*o+i,a*l-r*c,a*c+r*l,0,a*l+r*c,u*l+i,u*c-r*o,0,a*c-r*l,u*c+r*o,s*c*c+i,0,0,0,0,1),this}makeScale(e,t,i){return this.set(e,0,0,0,0,t,0,0,0,0,i,0,0,0,0,1),this}makeShear(e,t,i,r,s,o){return this.set(1,i,s,0,e,1,o,0,t,r,1,0,0,0,0,1),this}compose(e,t,i){let r=this.elements,s=t._x,o=t._y,l=t._z,c=t._w,a=s+s,u=o+o,h=l+l,d=s*a,m=s*u,g=s*h,v=o*u,p=o*h,f=l*h,y=c*a,M=c*u,_=c*h,T=i.x,A=i.y,C=i.z;return r[0]=(1-(v+f))*T,r[1]=(m+_)*T,r[2]=(g-M)*T,r[3]=0,r[4]=(m-_)*A,r[5]=(1-(d+f))*A,r[6]=(p+y)*A,r[7]=0,r[8]=(g+M)*C,r[9]=(p-y)*C,r[10]=(1-(d+v))*C,r[11]=0,r[12]=e.x,r[13]=e.y,r[14]=e.z,r[15]=1,this}decompose(e,t,i){let r=this.elements,s=Gi.set(r[0],r[1],r[2]).length(),o=Gi.set(r[4],r[5],r[6]).length(),l=Gi.set(r[8],r[9],r[10]).length();this.determinant()<0&&(s=-s),e.x=r[12],e.y=r[13],e.z=r[14],an.copy(this);let a=1/s,u=1/o,h=1/l;return an.elements[0]*=a,an.elements[1]*=a,an.elements[2]*=a,an.elements[4]*=u,an.elements[5]*=u,an.elements[6]*=u,an.elements[8]*=h,an.elements[9]*=h,an.elements[10]*=h,t.setFromRotationMatrix(an),i.x=s,i.y=o,i.z=l,this}makePerspective(e,t,i,r,s,o,l=cn,c=!1){let a=this.elements,u=2*s/(t-e),h=2*s/(i-r),d=(t+e)/(t-e),m=(i+r)/(i-r),g,v;if(c)g=s/(o-s),v=o*s/(o-s);else if(l===cn)g=-(o+s)/(o-s),v=-2*o*s/(o-s);else if(l===Nr)g=-o/(o-s),v=-o*s/(o-s);else throw new Error("THREE.Matrix4.makePerspective(): Invalid coordinate system: "+l);return a[0]=u,a[4]=0,a[8]=d,a[12]=0,a[1]=0,a[5]=h,a[9]=m,a[13]=0,a[2]=0,a[6]=0,a[10]=g,a[14]=v,a[3]=0,a[7]=0,a[11]=-1,a[15]=0,this}makeOrthographic(e,t,i,r,s,o,l=cn,c=!1){let a=this.elements,u=2/(t-e),h=2/(i-r),d=-(t+e)/(t-e),m=-(i+r)/(i-r),g,v;if(c)g=1/(o-s),v=o/(o-s);else if(l===cn)g=-2/(o-s),v=-(o+s)/(o-s);else if(l===Nr)g=-1/(o-s),v=-s/(o-s);else throw new Error("THREE.Matrix4.makeOrthographic(): Invalid coordinate system: "+l);return a[0]=u,a[4]=0,a[8]=0,a[12]=d,a[1]=0,a[5]=h,a[9]=0,a[13]=m,a[2]=0,a[6]=0,a[10]=g,a[14]=v,a[3]=0,a[7]=0,a[11]=0,a[15]=1,this}equals(e){let t=this.elements,i=e.elements;for(let r=0;r<16;r++)if(t[r]!==i[r])return!1;return!0}fromArray(e,t=0){for(let i=0;i<16;i++)this.elements[i]=e[i+t];return this}toArray(e=[],t=0){let i=this.elements;return e[t]=i[0],e[t+1]=i[1],e[t+2]=i[2],e[t+3]=i[3],e[t+4]=i[4],e[t+5]=i[5],e[t+6]=i[6],e[t+7]=i[7],e[t+8]=i[8],e[t+9]=i[9],e[t+10]=i[10],e[t+11]=i[11],e[t+12]=i[12],e[t+13]=i[13],e[t+14]=i[14],e[t+15]=i[15],e}},Gi=new V,an=new yt,lf=new V(0,0,0),cf=new V(1,1,1),Xn=new V,Rs=new V,Gt=new V,Xc=new yt,Yc=new Un,gn=class n{constructor(e=0,t=0,i=0,r=n.DEFAULT_ORDER){this.isEuler=!0,this._x=e,this._y=t,this._z=i,this._order=r}get x(){return this._x}set x(e){this._x=e,this._onChangeCallback()}get y(){return this._y}set y(e){this._y=e,this._onChangeCallback()}get z(){return this._z}set z(e){this._z=e,this._onChangeCallback()}get order(){return this._order}set order(e){this._order=e,this._onChangeCallback()}set(e,t,i,r=this._order){return this._x=e,this._y=t,this._z=i,this._order=r,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._order)}copy(e){return this._x=e._x,this._y=e._y,this._z=e._z,this._order=e._order,this._onChangeCallback(),this}setFromRotationMatrix(e,t=this._order,i=!0){let r=e.elements,s=r[0],o=r[4],l=r[8],c=r[1],a=r[5],u=r[9],h=r[2],d=r[6],m=r[10];switch(t){case"XYZ":this._y=Math.asin(Ze(l,-1,1)),Math.abs(l)<.9999999?(this._x=Math.atan2(-u,m),this._z=Math.atan2(-o,s)):(this._x=Math.atan2(d,a),this._z=0);break;case"YXZ":this._x=Math.asin(-Ze(u,-1,1)),Math.abs(u)<.9999999?(this._y=Math.atan2(l,m),this._z=Math.atan2(c,a)):(this._y=Math.atan2(-h,s),this._z=0);break;case"ZXY":this._x=Math.asin(Ze(d,-1,1)),Math.abs(d)<.9999999?(this._y=Math.atan2(-h,m),this._z=Math.atan2(-o,a)):(this._y=0,this._z=Math.atan2(c,s));break;case"ZYX":this._y=Math.asin(-Ze(h,-1,1)),Math.abs(h)<.9999999?(this._x=Math.atan2(d,m),this._z=Math.atan2(c,s)):(this._x=0,this._z=Math.atan2(-o,a));break;case"YZX":this._z=Math.asin(Ze(c,-1,1)),Math.abs(c)<.9999999?(this._x=Math.atan2(-u,a),this._y=Math.atan2(-h,s)):(this._x=0,this._y=Math.atan2(l,m));break;case"XZY":this._z=Math.asin(-Ze(o,-1,1)),Math.abs(o)<.9999999?(this._x=Math.atan2(d,a),this._y=Math.atan2(l,s)):(this._x=Math.atan2(-u,m),this._y=0);break;default:console.warn("THREE.Euler: .setFromRotationMatrix() encountered an unknown order: "+t)}return this._order=t,i===!0&&this._onChangeCallback(),this}setFromQuaternion(e,t,i){return Xc.makeRotationFromQuaternion(e),this.setFromRotationMatrix(Xc,t,i)}setFromVector3(e,t=this._order){return this.set(e.x,e.y,e.z,t)}reorder(e){return Yc.setFromEuler(this),this.setFromQuaternion(Yc,e)}equals(e){return e._x===this._x&&e._y===this._y&&e._z===this._z&&e._order===this._order}fromArray(e){return this._x=e[0],this._y=e[1],this._z=e[2],e[3]!==void 0&&(this._order=e[3]),this._onChangeCallback(),this}toArray(e=[],t=0){return e[t]=this._x,e[t+1]=this._y,e[t+2]=this._z,e[t+3]=this._order,e}_onChange(e){return this._onChangeCallback=e,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._order}};gn.DEFAULT_ORDER="XYZ";var kr=class{constructor(){this.mask=1}set(e){this.mask=(1<<e|0)>>>0}enable(e){this.mask|=1<<e|0}enableAll(){this.mask=-1}toggle(e){this.mask^=1<<e|0}disable(e){this.mask&=~(1<<e|0)}disableAll(){this.mask=0}test(e){return(this.mask&e.mask)!==0}isEnabled(e){return(this.mask&(1<<e|0))!==0}},uf=0,Kc=new V,Wi=new Un,Cn=new yt,Ps=new V,Rr=new V,hf=new V,df=new Un,Jc=new V(1,0,0),Zc=new V(0,1,0),$c=new V(0,0,1),Qc={type:"added"},ff={type:"removed"},ji={type:"childadded",child:null},Ja={type:"childremoved",child:null},Yt=class n extends Nn{constructor(){super(),this.isObject3D=!0,Object.defineProperty(this,"id",{value:uf++}),this.uuid=ns(),this.name="",this.type="Object3D",this.parent=null,this.children=[],this.up=n.DEFAULT_UP.clone();let e=new V,t=new gn,i=new Un,r=new V(1,1,1);function s(){i.setFromEuler(t,!1)}function o(){t.setFromQuaternion(i,void 0,!1)}t._onChange(s),i._onChange(o),Object.defineProperties(this,{position:{configurable:!0,enumerable:!0,value:e},rotation:{configurable:!0,enumerable:!0,value:t},quaternion:{configurable:!0,enumerable:!0,value:i},scale:{configurable:!0,enumerable:!0,value:r},modelViewMatrix:{value:new yt},normalMatrix:{value:new je}}),this.matrix=new yt,this.matrixWorld=new yt,this.matrixAutoUpdate=n.DEFAULT_MATRIX_AUTO_UPDATE,this.matrixWorldAutoUpdate=n.DEFAULT_MATRIX_WORLD_AUTO_UPDATE,this.matrixWorldNeedsUpdate=!1,this.layers=new kr,this.visible=!0,this.castShadow=!1,this.receiveShadow=!1,this.frustumCulled=!0,this.renderOrder=0,this.animations=[],this.customDepthMaterial=void 0,this.customDistanceMaterial=void 0,this.userData={}}onBeforeShadow(){}onAfterShadow(){}onBeforeRender(){}onAfterRender(){}applyMatrix4(e){this.matrixAutoUpdate&&this.updateMatrix(),this.matrix.premultiply(e),this.matrix.decompose(this.position,this.quaternion,this.scale)}applyQuaternion(e){return this.quaternion.premultiply(e),this}setRotationFromAxisAngle(e,t){this.quaternion.setFromAxisAngle(e,t)}setRotationFromEuler(e){this.quaternion.setFromEuler(e,!0)}setRotationFromMatrix(e){this.quaternion.setFromRotationMatrix(e)}setRotationFromQuaternion(e){this.quaternion.copy(e)}rotateOnAxis(e,t){return Wi.setFromAxisAngle(e,t),this.quaternion.multiply(Wi),this}rotateOnWorldAxis(e,t){return Wi.setFromAxisAngle(e,t),this.quaternion.premultiply(Wi),this}rotateX(e){return this.rotateOnAxis(Jc,e)}rotateY(e){return this.rotateOnAxis(Zc,e)}rotateZ(e){return this.rotateOnAxis($c,e)}translateOnAxis(e,t){return Kc.copy(e).applyQuaternion(this.quaternion),this.position.add(Kc.multiplyScalar(t)),this}translateX(e){return this.translateOnAxis(Jc,e)}translateY(e){return this.translateOnAxis(Zc,e)}translateZ(e){return this.translateOnAxis($c,e)}localToWorld(e){return this.updateWorldMatrix(!0,!1),e.applyMatrix4(this.matrixWorld)}worldToLocal(e){return this.updateWorldMatrix(!0,!1),e.applyMatrix4(Cn.copy(this.matrixWorld).invert())}lookAt(e,t,i){e.isVector3?Ps.copy(e):Ps.set(e,t,i);let r=this.parent;this.updateWorldMatrix(!0,!1),Rr.setFromMatrixPosition(this.matrixWorld),this.isCamera||this.isLight?Cn.lookAt(Rr,Ps,this.up):Cn.lookAt(Ps,Rr,this.up),this.quaternion.setFromRotationMatrix(Cn),r&&(Cn.extractRotation(r.matrixWorld),Wi.setFromRotationMatrix(Cn),this.quaternion.premultiply(Wi.invert()))}add(e){if(arguments.length>1){for(let t=0;t<arguments.length;t++)this.add(arguments[t]);return this}return e===this?(console.error("THREE.Object3D.add: object can't be added as a child of itself.",e),this):(e&&e.isObject3D?(e.removeFromParent(),e.parent=this,this.children.push(e),e.dispatchEvent(Qc),ji.child=e,this.dispatchEvent(ji),ji.child=null):console.error("THREE.Object3D.add: object not an instance of THREE.Object3D.",e),this)}remove(e){if(arguments.length>1){for(let i=0;i<arguments.length;i++)this.remove(arguments[i]);return this}let t=this.children.indexOf(e);return t!==-1&&(e.parent=null,this.children.splice(t,1),e.dispatchEvent(ff),Ja.child=e,this.dispatchEvent(Ja),Ja.child=null),this}removeFromParent(){let e=this.parent;return e!==null&&e.remove(this),this}clear(){return this.remove(...this.children)}attach(e){return this.updateWorldMatrix(!0,!1),Cn.copy(this.matrixWorld).invert(),e.parent!==null&&(e.parent.updateWorldMatrix(!0,!1),Cn.multiply(e.parent.matrixWorld)),e.applyMatrix4(Cn),e.removeFromParent(),e.parent=this,this.children.push(e),e.updateWorldMatrix(!1,!0),e.dispatchEvent(Qc),ji.child=e,this.dispatchEvent(ji),ji.child=null,this}getObjectById(e){return this.getObjectByProperty("id",e)}getObjectByName(e){return this.getObjectByProperty("name",e)}getObjectByProperty(e,t){if(this[e]===t)return this;for(let i=0,r=this.children.length;i<r;i++){let o=this.children[i].getObjectByProperty(e,t);if(o!==void 0)return o}}getObjectsByProperty(e,t,i=[]){this[e]===t&&i.push(this);let r=this.children;for(let s=0,o=r.length;s<o;s++)r[s].getObjectsByProperty(e,t,i);return i}getWorldPosition(e){return this.updateWorldMatrix(!0,!1),e.setFromMatrixPosition(this.matrixWorld)}getWorldQuaternion(e){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(Rr,e,hf),e}getWorldScale(e){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(Rr,df,e),e}getWorldDirection(e){this.updateWorldMatrix(!0,!1);let t=this.matrixWorld.elements;return e.set(t[8],t[9],t[10]).normalize()}raycast(){}traverse(e){e(this);let t=this.children;for(let i=0,r=t.length;i<r;i++)t[i].traverse(e)}traverseVisible(e){if(this.visible===!1)return;e(this);let t=this.children;for(let i=0,r=t.length;i<r;i++)t[i].traverseVisible(e)}traverseAncestors(e){let t=this.parent;t!==null&&(e(t),t.traverseAncestors(e))}updateMatrix(){this.matrix.compose(this.position,this.quaternion,this.scale),this.matrixWorldNeedsUpdate=!0}updateMatrixWorld(e){this.matrixAutoUpdate&&this.updateMatrix(),(this.matrixWorldNeedsUpdate||e)&&(this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),this.matrixWorldNeedsUpdate=!1,e=!0);let t=this.children;for(let i=0,r=t.length;i<r;i++)t[i].updateMatrixWorld(e)}updateWorldMatrix(e,t){let i=this.parent;if(e===!0&&i!==null&&i.updateWorldMatrix(!0,!1),this.matrixAutoUpdate&&this.updateMatrix(),this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),t===!0){let r=this.children;for(let s=0,o=r.length;s<o;s++)r[s].updateWorldMatrix(!1,!0)}}toJSON(e){let t=e===void 0||typeof e=="string",i={};t&&(e={geometries:{},materials:{},textures:{},images:{},shapes:{},skeletons:{},animations:{},nodes:{}},i.metadata={version:4.7,type:"Object",generator:"Object3D.toJSON"});let r={};r.uuid=this.uuid,r.type=this.type,this.name!==""&&(r.name=this.name),this.castShadow===!0&&(r.castShadow=!0),this.receiveShadow===!0&&(r.receiveShadow=!0),this.visible===!1&&(r.visible=!1),this.frustumCulled===!1&&(r.frustumCulled=!1),this.renderOrder!==0&&(r.renderOrder=this.renderOrder),Object.keys(this.userData).length>0&&(r.userData=this.userData),r.layers=this.layers.mask,r.matrix=this.matrix.toArray(),r.up=this.up.toArray(),this.matrixAutoUpdate===!1&&(r.matrixAutoUpdate=!1),this.isInstancedMesh&&(r.type="InstancedMesh",r.count=this.count,r.instanceMatrix=this.instanceMatrix.toJSON(),this.instanceColor!==null&&(r.instanceColor=this.instanceColor.toJSON())),this.isBatchedMesh&&(r.type="BatchedMesh",r.perObjectFrustumCulled=this.perObjectFrustumCulled,r.sortObjects=this.sortObjects,r.drawRanges=this._drawRanges,r.reservedRanges=this._reservedRanges,r.geometryInfo=this._geometryInfo.map(l=>({...l,boundingBox:l.boundingBox?l.boundingBox.toJSON():void 0,boundingSphere:l.boundingSphere?l.boundingSphere.toJSON():void 0})),r.instanceInfo=this._instanceInfo.map(l=>({...l})),r.availableInstanceIds=this._availableInstanceIds.slice(),r.availableGeometryIds=this._availableGeometryIds.slice(),r.nextIndexStart=this._nextIndexStart,r.nextVertexStart=this._nextVertexStart,r.geometryCount=this._geometryCount,r.maxInstanceCount=this._maxInstanceCount,r.maxVertexCount=this._maxVertexCount,r.maxIndexCount=this._maxIndexCount,r.geometryInitialized=this._geometryInitialized,r.matricesTexture=this._matricesTexture.toJSON(e),r.indirectTexture=this._indirectTexture.toJSON(e),this._colorsTexture!==null&&(r.colorsTexture=this._colorsTexture.toJSON(e)),this.boundingSphere!==null&&(r.boundingSphere=this.boundingSphere.toJSON()),this.boundingBox!==null&&(r.boundingBox=this.boundingBox.toJSON()));function s(l,c){return l[c.uuid]===void 0&&(l[c.uuid]=c.toJSON(e)),c.uuid}if(this.isScene)this.background&&(this.background.isColor?r.background=this.background.toJSON():this.background.isTexture&&(r.background=this.background.toJSON(e).uuid)),this.environment&&this.environment.isTexture&&this.environment.isRenderTargetTexture!==!0&&(r.environment=this.environment.toJSON(e).uuid);else if(this.isMesh||this.isLine||this.isPoints){r.geometry=s(e.geometries,this.geometry);let l=this.geometry.parameters;if(l!==void 0&&l.shapes!==void 0){let c=l.shapes;if(Array.isArray(c))for(let a=0,u=c.length;a<u;a++){let h=c[a];s(e.shapes,h)}else s(e.shapes,c)}}if(this.isSkinnedMesh&&(r.bindMode=this.bindMode,r.bindMatrix=this.bindMatrix.toArray(),this.skeleton!==void 0&&(s(e.skeletons,this.skeleton),r.skeleton=this.skeleton.uuid)),this.material!==void 0)if(Array.isArray(this.material)){let l=[];for(let c=0,a=this.material.length;c<a;c++)l.push(s(e.materials,this.material[c]));r.material=l}else r.material=s(e.materials,this.material);if(this.children.length>0){r.children=[];for(let l=0;l<this.children.length;l++)r.children.push(this.children[l].toJSON(e).object)}if(this.animations.length>0){r.animations=[];for(let l=0;l<this.animations.length;l++){let c=this.animations[l];r.animations.push(s(e.animations,c))}}if(t){let l=o(e.geometries),c=o(e.materials),a=o(e.textures),u=o(e.images),h=o(e.shapes),d=o(e.skeletons),m=o(e.animations),g=o(e.nodes);l.length>0&&(i.geometries=l),c.length>0&&(i.materials=c),a.length>0&&(i.textures=a),u.length>0&&(i.images=u),h.length>0&&(i.shapes=h),d.length>0&&(i.skeletons=d),m.length>0&&(i.animations=m),g.length>0&&(i.nodes=g)}return i.object=r,i;function o(l){let c=[];for(let a in l){let u=l[a];delete u.metadata,c.push(u)}return c}}clone(e){return new this.constructor().copy(this,e)}copy(e,t=!0){if(this.name=e.name,this.up.copy(e.up),this.position.copy(e.position),this.rotation.order=e.rotation.order,this.quaternion.copy(e.quaternion),this.scale.copy(e.scale),this.matrix.copy(e.matrix),this.matrixWorld.copy(e.matrixWorld),this.matrixAutoUpdate=e.matrixAutoUpdate,this.matrixWorldAutoUpdate=e.matrixWorldAutoUpdate,this.matrixWorldNeedsUpdate=e.matrixWorldNeedsUpdate,this.layers.mask=e.layers.mask,this.visible=e.visible,this.castShadow=e.castShadow,this.receiveShadow=e.receiveShadow,this.frustumCulled=e.frustumCulled,this.renderOrder=e.renderOrder,this.animations=e.animations.slice(),this.userData=JSON.parse(JSON.stringify(e.userData)),t===!0)for(let i=0;i<e.children.length;i++){let r=e.children[i];this.add(r.clone())}return this}};Yt.DEFAULT_UP=new V(0,1,0);Yt.DEFAULT_MATRIX_AUTO_UPDATE=!0;Yt.DEFAULT_MATRIX_WORLD_AUTO_UPDATE=!0;var ln=new V,Rn=new V,Za=new V,Pn=new V,qi=new V,Xi=new V,eu=new V,$a=new V,Qa=new V,el=new V,tl=new pt,nl=new pt,il=new pt,Jn=class n{constructor(e=new V,t=new V,i=new V){this.a=e,this.b=t,this.c=i}static getNormal(e,t,i,r){r.subVectors(i,t),ln.subVectors(e,t),r.cross(ln);let s=r.lengthSq();return s>0?r.multiplyScalar(1/Math.sqrt(s)):r.set(0,0,0)}static getBarycoord(e,t,i,r,s){ln.subVectors(r,t),Rn.subVectors(i,t),Za.subVectors(e,t);let o=ln.dot(ln),l=ln.dot(Rn),c=ln.dot(Za),a=Rn.dot(Rn),u=Rn.dot(Za),h=o*a-l*l;if(h===0)return s.set(0,0,0),null;let d=1/h,m=(a*c-l*u)*d,g=(o*u-l*c)*d;return s.set(1-m-g,g,m)}static containsPoint(e,t,i,r){return this.getBarycoord(e,t,i,r,Pn)===null?!1:Pn.x>=0&&Pn.y>=0&&Pn.x+Pn.y<=1}static getInterpolation(e,t,i,r,s,o,l,c){return this.getBarycoord(e,t,i,r,Pn)===null?(c.x=0,c.y=0,"z"in c&&(c.z=0),"w"in c&&(c.w=0),null):(c.setScalar(0),c.addScaledVector(s,Pn.x),c.addScaledVector(o,Pn.y),c.addScaledVector(l,Pn.z),c)}static getInterpolatedAttribute(e,t,i,r,s,o){return tl.setScalar(0),nl.setScalar(0),il.setScalar(0),tl.fromBufferAttribute(e,t),nl.fromBufferAttribute(e,i),il.fromBufferAttribute(e,r),o.setScalar(0),o.addScaledVector(tl,s.x),o.addScaledVector(nl,s.y),o.addScaledVector(il,s.z),o}static isFrontFacing(e,t,i,r){return ln.subVectors(i,t),Rn.subVectors(e,t),ln.cross(Rn).dot(r)<0}set(e,t,i){return this.a.copy(e),this.b.copy(t),this.c.copy(i),this}setFromPointsAndIndices(e,t,i,r){return this.a.copy(e[t]),this.b.copy(e[i]),this.c.copy(e[r]),this}setFromAttributeAndIndices(e,t,i,r){return this.a.fromBufferAttribute(e,t),this.b.fromBufferAttribute(e,i),this.c.fromBufferAttribute(e,r),this}clone(){return new this.constructor().copy(this)}copy(e){return this.a.copy(e.a),this.b.copy(e.b),this.c.copy(e.c),this}getArea(){return ln.subVectors(this.c,this.b),Rn.subVectors(this.a,this.b),ln.cross(Rn).length()*.5}getMidpoint(e){return e.addVectors(this.a,this.b).add(this.c).multiplyScalar(1/3)}getNormal(e){return n.getNormal(this.a,this.b,this.c,e)}getPlane(e){return e.setFromCoplanarPoints(this.a,this.b,this.c)}getBarycoord(e,t){return n.getBarycoord(e,this.a,this.b,this.c,t)}getInterpolation(e,t,i,r,s){return n.getInterpolation(e,this.a,this.b,this.c,t,i,r,s)}containsPoint(e){return n.containsPoint(e,this.a,this.b,this.c)}isFrontFacing(e){return n.isFrontFacing(this.a,this.b,this.c,e)}intersectsBox(e){return e.intersectsTriangle(this)}closestPointToPoint(e,t){let i=this.a,r=this.b,s=this.c,o,l;qi.subVectors(r,i),Xi.subVectors(s,i),$a.subVectors(e,i);let c=qi.dot($a),a=Xi.dot($a);if(c<=0&&a<=0)return t.copy(i);Qa.subVectors(e,r);let u=qi.dot(Qa),h=Xi.dot(Qa);if(u>=0&&h<=u)return t.copy(r);let d=c*h-u*a;if(d<=0&&c>=0&&u<=0)return o=c/(c-u),t.copy(i).addScaledVector(qi,o);el.subVectors(e,s);let m=qi.dot(el),g=Xi.dot(el);if(g>=0&&m<=g)return t.copy(s);let v=m*a-c*g;if(v<=0&&a>=0&&g<=0)return l=a/(a-g),t.copy(i).addScaledVector(Xi,l);let p=u*g-m*h;if(p<=0&&h-u>=0&&m-g>=0)return eu.subVectors(s,r),l=(h-u)/(h-u+(m-g)),t.copy(r).addScaledVector(eu,l);let f=1/(p+v+d);return o=v*f,l=d*f,t.copy(i).addScaledVector(qi,o).addScaledVector(Xi,l)}equals(e){return e.a.equals(this.a)&&e.b.equals(this.b)&&e.c.equals(this.c)}},eh={aliceblue:15792383,antiquewhite:16444375,aqua:65535,aquamarine:8388564,azure:15794175,beige:16119260,bisque:16770244,black:0,blanchedalmond:16772045,blue:255,blueviolet:9055202,brown:10824234,burlywood:14596231,cadetblue:6266528,chartreuse:8388352,chocolate:13789470,coral:16744272,cornflowerblue:6591981,cornsilk:16775388,crimson:14423100,cyan:65535,darkblue:139,darkcyan:35723,darkgoldenrod:12092939,darkgray:11119017,darkgreen:25600,darkgrey:11119017,darkkhaki:12433259,darkmagenta:9109643,darkolivegreen:5597999,darkorange:16747520,darkorchid:10040012,darkred:9109504,darksalmon:15308410,darkseagreen:9419919,darkslateblue:4734347,darkslategray:3100495,darkslategrey:3100495,darkturquoise:52945,darkviolet:9699539,deeppink:16716947,deepskyblue:49151,dimgray:6908265,dimgrey:6908265,dodgerblue:2003199,firebrick:11674146,floralwhite:16775920,forestgreen:2263842,fuchsia:16711935,gainsboro:14474460,ghostwhite:16316671,gold:16766720,goldenrod:14329120,gray:8421504,green:32768,greenyellow:11403055,grey:8421504,honeydew:15794160,hotpink:16738740,indianred:13458524,indigo:4915330,ivory:16777200,khaki:15787660,lavender:15132410,lavenderblush:16773365,lawngreen:8190976,lemonchiffon:16775885,lightblue:11393254,lightcoral:15761536,lightcyan:14745599,lightgoldenrodyellow:16448210,lightgray:13882323,lightgreen:9498256,lightgrey:13882323,lightpink:16758465,lightsalmon:16752762,lightseagreen:2142890,lightskyblue:8900346,lightslategray:7833753,lightslategrey:7833753,lightsteelblue:11584734,lightyellow:16777184,lime:65280,limegreen:3329330,linen:16445670,magenta:16711935,maroon:8388608,mediumaquamarine:6737322,mediumblue:205,mediumorchid:12211667,mediumpurple:9662683,mediumseagreen:3978097,mediumslateblue:8087790,mediumspringgreen:64154,mediumturquoise:4772300,mediumvioletred:13047173,midnightblue:1644912,mintcream:16121850,mistyrose:16770273,moccasin:16770229,navajowhite:16768685,navy:128,oldlace:16643558,olive:8421376,olivedrab:7048739,orange:16753920,orangered:16729344,orchid:14315734,palegoldenrod:15657130,palegreen:10025880,paleturquoise:11529966,palevioletred:14381203,papayawhip:16773077,peachpuff:16767673,peru:13468991,pink:16761035,plum:14524637,powderblue:11591910,purple:8388736,rebeccapurple:6697881,red:16711680,rosybrown:12357519,royalblue:4286945,saddlebrown:9127187,salmon:16416882,sandybrown:16032864,seagreen:3050327,seashell:16774638,sienna:10506797,silver:12632256,skyblue:8900331,slateblue:6970061,slategray:7372944,slategrey:7372944,snow:16775930,springgreen:65407,steelblue:4620980,tan:13808780,teal:32896,thistle:14204888,tomato:16737095,turquoise:4251856,violet:15631086,wheat:16113331,white:16777215,whitesmoke:16119285,yellow:16776960,yellowgreen:10145074},Yn={h:0,s:0,l:0},Is={h:0,s:0,l:0};function rl(n,e,t){return t<0&&(t+=1),t>1&&(t-=1),t<1/6?n+(e-n)*6*t:t<1/2?e:t<2/3?n+(e-n)*6*(2/3-t):n}var Xe=class{constructor(e,t,i){return this.isColor=!0,this.r=1,this.g=1,this.b=1,this.set(e,t,i)}set(e,t,i){if(t===void 0&&i===void 0){let r=e;r&&r.isColor?this.copy(r):typeof r=="number"?this.setHex(r):typeof r=="string"&&this.setStyle(r)}else this.setRGB(e,t,i);return this}setScalar(e){return this.r=e,this.g=e,this.b=e,this}setHex(e,t=jt){return e=Math.floor(e),this.r=(e>>16&255)/255,this.g=(e>>8&255)/255,this.b=(e&255)/255,$e.colorSpaceToWorking(this,t),this}setRGB(e,t,i,r=$e.workingColorSpace){return this.r=e,this.g=t,this.b=i,$e.colorSpaceToWorking(this,r),this}setHSL(e,t,i,r=$e.workingColorSpace){if(e=nf(e,1),t=Ze(t,0,1),i=Ze(i,0,1),t===0)this.r=this.g=this.b=i;else{let s=i<=.5?i*(1+t):i+t-i*t,o=2*i-s;this.r=rl(o,s,e+1/3),this.g=rl(o,s,e),this.b=rl(o,s,e-1/3)}return $e.colorSpaceToWorking(this,r),this}setStyle(e,t=jt){function i(s){s!==void 0&&parseFloat(s)<1&&console.warn("THREE.Color: Alpha component of "+e+" will be ignored.")}let r;if(r=/^(\w+)\(([^\)]*)\)/.exec(e)){let s,o=r[1],l=r[2];switch(o){case"rgb":case"rgba":if(s=/^\s*(\d+)\s*,\s*(\d+)\s*,\s*(\d+)\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(l))return i(s[4]),this.setRGB(Math.min(255,parseInt(s[1],10))/255,Math.min(255,parseInt(s[2],10))/255,Math.min(255,parseInt(s[3],10))/255,t);if(s=/^\s*(\d+)\%\s*,\s*(\d+)\%\s*,\s*(\d+)\%\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(l))return i(s[4]),this.setRGB(Math.min(100,parseInt(s[1],10))/100,Math.min(100,parseInt(s[2],10))/100,Math.min(100,parseInt(s[3],10))/100,t);break;case"hsl":case"hsla":if(s=/^\s*(\d*\.?\d+)\s*,\s*(\d*\.?\d+)\%\s*,\s*(\d*\.?\d+)\%\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(l))return i(s[4]),this.setHSL(parseFloat(s[1])/360,parseFloat(s[2])/100,parseFloat(s[3])/100,t);break;default:console.warn("THREE.Color: Unknown color model "+e)}}else if(r=/^\#([A-Fa-f\d]+)$/.exec(e)){let s=r[1],o=s.length;if(o===3)return this.setRGB(parseInt(s.charAt(0),16)/15,parseInt(s.charAt(1),16)/15,parseInt(s.charAt(2),16)/15,t);if(o===6)return this.setHex(parseInt(s,16),t);console.warn("THREE.Color: Invalid hex color "+e)}else if(e&&e.length>0)return this.setColorName(e,t);return this}setColorName(e,t=jt){let i=eh[e.toLowerCase()];return i!==void 0?this.setHex(i,t):console.warn("THREE.Color: Unknown color "+e),this}clone(){return new this.constructor(this.r,this.g,this.b)}copy(e){return this.r=e.r,this.g=e.g,this.b=e.b,this}copySRGBToLinear(e){return this.r=Ln(e.r),this.g=Ln(e.g),this.b=Ln(e.b),this}copyLinearToSRGB(e){return this.r=Zi(e.r),this.g=Zi(e.g),this.b=Zi(e.b),this}convertSRGBToLinear(){return this.copySRGBToLinear(this),this}convertLinearToSRGB(){return this.copyLinearToSRGB(this),this}getHex(e=jt){return $e.workingToColorSpace(At.copy(this),e),Math.round(Ze(At.r*255,0,255))*65536+Math.round(Ze(At.g*255,0,255))*256+Math.round(Ze(At.b*255,0,255))}getHexString(e=jt){return("000000"+this.getHex(e).toString(16)).slice(-6)}getHSL(e,t=$e.workingColorSpace){$e.workingToColorSpace(At.copy(this),t);let i=At.r,r=At.g,s=At.b,o=Math.max(i,r,s),l=Math.min(i,r,s),c,a,u=(l+o)/2;if(l===o)c=0,a=0;else{let h=o-l;switch(a=u<=.5?h/(o+l):h/(2-o-l),o){case i:c=(r-s)/h+(r<s?6:0);break;case r:c=(s-i)/h+2;break;case s:c=(i-r)/h+4;break}c/=6}return e.h=c,e.s=a,e.l=u,e}getRGB(e,t=$e.workingColorSpace){return $e.workingToColorSpace(At.copy(this),t),e.r=At.r,e.g=At.g,e.b=At.b,e}getStyle(e=jt){$e.workingToColorSpace(At.copy(this),e);let t=At.r,i=At.g,r=At.b;return e!==jt?`color(${e} ${t.toFixed(3)} ${i.toFixed(3)} ${r.toFixed(3)})`:`rgb(${Math.round(t*255)},${Math.round(i*255)},${Math.round(r*255)})`}offsetHSL(e,t,i){return this.getHSL(Yn),this.setHSL(Yn.h+e,Yn.s+t,Yn.l+i)}add(e){return this.r+=e.r,this.g+=e.g,this.b+=e.b,this}addColors(e,t){return this.r=e.r+t.r,this.g=e.g+t.g,this.b=e.b+t.b,this}addScalar(e){return this.r+=e,this.g+=e,this.b+=e,this}sub(e){return this.r=Math.max(0,this.r-e.r),this.g=Math.max(0,this.g-e.g),this.b=Math.max(0,this.b-e.b),this}multiply(e){return this.r*=e.r,this.g*=e.g,this.b*=e.b,this}multiplyScalar(e){return this.r*=e,this.g*=e,this.b*=e,this}lerp(e,t){return this.r+=(e.r-this.r)*t,this.g+=(e.g-this.g)*t,this.b+=(e.b-this.b)*t,this}lerpColors(e,t,i){return this.r=e.r+(t.r-e.r)*i,this.g=e.g+(t.g-e.g)*i,this.b=e.b+(t.b-e.b)*i,this}lerpHSL(e,t){this.getHSL(Yn),e.getHSL(Is);let i=za(Yn.h,Is.h,t),r=za(Yn.s,Is.s,t),s=za(Yn.l,Is.l,t);return this.setHSL(i,r,s),this}setFromVector3(e){return this.r=e.x,this.g=e.y,this.b=e.z,this}applyMatrix3(e){let t=this.r,i=this.g,r=this.b,s=e.elements;return this.r=s[0]*t+s[3]*i+s[6]*r,this.g=s[1]*t+s[4]*i+s[7]*r,this.b=s[2]*t+s[5]*i+s[8]*r,this}equals(e){return e.r===this.r&&e.g===this.g&&e.b===this.b}fromArray(e,t=0){return this.r=e[t],this.g=e[t+1],this.b=e[t+2],this}toArray(e=[],t=0){return e[t]=this.r,e[t+1]=this.g,e[t+2]=this.b,e}fromBufferAttribute(e,t){return this.r=e.getX(t),this.g=e.getY(t),this.b=e.getZ(t),this}toJSON(){return this.getHex()}*[Symbol.iterator](){yield this.r,yield this.g,yield this.b}},At=new Xe;Xe.NAMES=eh;var pf=0,ei=class extends Nn{constructor(){super(),this.isMaterial=!0,Object.defineProperty(this,"id",{value:pf++}),this.uuid=ns(),this.name="",this.type="Material",this.blending=vi,this.side=Dn,this.vertexColors=!1,this.opacity=1,this.transparent=!1,this.alphaHash=!1,this.blendSrc=js,this.blendDst=qs,this.blendEquation=$n,this.blendSrcAlpha=null,this.blendDstAlpha=null,this.blendEquationAlpha=null,this.blendColor=new Xe(0,0,0),this.blendAlpha=0,this.depthFunc=yi,this.depthTest=!0,this.depthWrite=!0,this.stencilWriteMask=255,this.stencilFunc=dl,this.stencilRef=0,this.stencilFuncMask=255,this.stencilFail=gi,this.stencilZFail=gi,this.stencilZPass=gi,this.stencilWrite=!1,this.clippingPlanes=null,this.clipIntersection=!1,this.clipShadows=!1,this.shadowSide=null,this.colorWrite=!0,this.precision=null,this.polygonOffset=!1,this.polygonOffsetFactor=0,this.polygonOffsetUnits=0,this.dithering=!1,this.alphaToCoverage=!1,this.premultipliedAlpha=!1,this.forceSinglePass=!1,this.allowOverride=!0,this.visible=!0,this.toneMapped=!0,this.userData={},this.version=0,this._alphaTest=0}get alphaTest(){return this._alphaTest}set alphaTest(e){this._alphaTest>0!=e>0&&this.version++,this._alphaTest=e}onBeforeRender(){}onBeforeCompile(){}customProgramCacheKey(){return this.onBeforeCompile.toString()}setValues(e){if(e!==void 0)for(let t in e){let i=e[t];if(i===void 0){console.warn(`THREE.Material: parameter '${t}' has value of undefined.`);continue}let r=this[t];if(r===void 0){console.warn(`THREE.Material: '${t}' is not a property of THREE.${this.type}.`);continue}r&&r.isColor?r.set(i):r&&r.isVector3&&i&&i.isVector3?r.copy(i):this[t]=i}}toJSON(e){let t=e===void 0||typeof e=="string";t&&(e={textures:{},images:{}});let i={metadata:{version:4.7,type:"Material",generator:"Material.toJSON"}};i.uuid=this.uuid,i.type=this.type,this.name!==""&&(i.name=this.name),this.color&&this.color.isColor&&(i.color=this.color.getHex()),this.roughness!==void 0&&(i.roughness=this.roughness),this.metalness!==void 0&&(i.metalness=this.metalness),this.sheen!==void 0&&(i.sheen=this.sheen),this.sheenColor&&this.sheenColor.isColor&&(i.sheenColor=this.sheenColor.getHex()),this.sheenRoughness!==void 0&&(i.sheenRoughness=this.sheenRoughness),this.emissive&&this.emissive.isColor&&(i.emissive=this.emissive.getHex()),this.emissiveIntensity!==void 0&&this.emissiveIntensity!==1&&(i.emissiveIntensity=this.emissiveIntensity),this.specular&&this.specular.isColor&&(i.specular=this.specular.getHex()),this.specularIntensity!==void 0&&(i.specularIntensity=this.specularIntensity),this.specularColor&&this.specularColor.isColor&&(i.specularColor=this.specularColor.getHex()),this.shininess!==void 0&&(i.shininess=this.shininess),this.clearcoat!==void 0&&(i.clearcoat=this.clearcoat),this.clearcoatRoughness!==void 0&&(i.clearcoatRoughness=this.clearcoatRoughness),this.clearcoatMap&&this.clearcoatMap.isTexture&&(i.clearcoatMap=this.clearcoatMap.toJSON(e).uuid),this.clearcoatRoughnessMap&&this.clearcoatRoughnessMap.isTexture&&(i.clearcoatRoughnessMap=this.clearcoatRoughnessMap.toJSON(e).uuid),this.clearcoatNormalMap&&this.clearcoatNormalMap.isTexture&&(i.clearcoatNormalMap=this.clearcoatNormalMap.toJSON(e).uuid,i.clearcoatNormalScale=this.clearcoatNormalScale.toArray()),this.sheenColorMap&&this.sheenColorMap.isTexture&&(i.sheenColorMap=this.sheenColorMap.toJSON(e).uuid),this.sheenRoughnessMap&&this.sheenRoughnessMap.isTexture&&(i.sheenRoughnessMap=this.sheenRoughnessMap.toJSON(e).uuid),this.dispersion!==void 0&&(i.dispersion=this.dispersion),this.iridescence!==void 0&&(i.iridescence=this.iridescence),this.iridescenceIOR!==void 0&&(i.iridescenceIOR=this.iridescenceIOR),this.iridescenceThicknessRange!==void 0&&(i.iridescenceThicknessRange=this.iridescenceThicknessRange),this.iridescenceMap&&this.iridescenceMap.isTexture&&(i.iridescenceMap=this.iridescenceMap.toJSON(e).uuid),this.iridescenceThicknessMap&&this.iridescenceThicknessMap.isTexture&&(i.iridescenceThicknessMap=this.iridescenceThicknessMap.toJSON(e).uuid),this.anisotropy!==void 0&&(i.anisotropy=this.anisotropy),this.anisotropyRotation!==void 0&&(i.anisotropyRotation=this.anisotropyRotation),this.anisotropyMap&&this.anisotropyMap.isTexture&&(i.anisotropyMap=this.anisotropyMap.toJSON(e).uuid),this.map&&this.map.isTexture&&(i.map=this.map.toJSON(e).uuid),this.matcap&&this.matcap.isTexture&&(i.matcap=this.matcap.toJSON(e).uuid),this.alphaMap&&this.alphaMap.isTexture&&(i.alphaMap=this.alphaMap.toJSON(e).uuid),this.lightMap&&this.lightMap.isTexture&&(i.lightMap=this.lightMap.toJSON(e).uuid,i.lightMapIntensity=this.lightMapIntensity),this.aoMap&&this.aoMap.isTexture&&(i.aoMap=this.aoMap.toJSON(e).uuid,i.aoMapIntensity=this.aoMapIntensity),this.bumpMap&&this.bumpMap.isTexture&&(i.bumpMap=this.bumpMap.toJSON(e).uuid,i.bumpScale=this.bumpScale),this.normalMap&&this.normalMap.isTexture&&(i.normalMap=this.normalMap.toJSON(e).uuid,i.normalMapType=this.normalMapType,i.normalScale=this.normalScale.toArray()),this.displacementMap&&this.displacementMap.isTexture&&(i.displacementMap=this.displacementMap.toJSON(e).uuid,i.displacementScale=this.displacementScale,i.displacementBias=this.displacementBias),this.roughnessMap&&this.roughnessMap.isTexture&&(i.roughnessMap=this.roughnessMap.toJSON(e).uuid),this.metalnessMap&&this.metalnessMap.isTexture&&(i.metalnessMap=this.metalnessMap.toJSON(e).uuid),this.emissiveMap&&this.emissiveMap.isTexture&&(i.emissiveMap=this.emissiveMap.toJSON(e).uuid),this.specularMap&&this.specularMap.isTexture&&(i.specularMap=this.specularMap.toJSON(e).uuid),this.specularIntensityMap&&this.specularIntensityMap.isTexture&&(i.specularIntensityMap=this.specularIntensityMap.toJSON(e).uuid),this.specularColorMap&&this.specularColorMap.isTexture&&(i.specularColorMap=this.specularColorMap.toJSON(e).uuid),this.envMap&&this.envMap.isTexture&&(i.envMap=this.envMap.toJSON(e).uuid,this.combine!==void 0&&(i.combine=this.combine)),this.envMapRotation!==void 0&&(i.envMapRotation=this.envMapRotation.toArray()),this.envMapIntensity!==void 0&&(i.envMapIntensity=this.envMapIntensity),this.reflectivity!==void 0&&(i.reflectivity=this.reflectivity),this.refractionRatio!==void 0&&(i.refractionRatio=this.refractionRatio),this.gradientMap&&this.gradientMap.isTexture&&(i.gradientMap=this.gradientMap.toJSON(e).uuid),this.transmission!==void 0&&(i.transmission=this.transmission),this.transmissionMap&&this.transmissionMap.isTexture&&(i.transmissionMap=this.transmissionMap.toJSON(e).uuid),this.thickness!==void 0&&(i.thickness=this.thickness),this.thicknessMap&&this.thicknessMap.isTexture&&(i.thicknessMap=this.thicknessMap.toJSON(e).uuid),this.attenuationDistance!==void 0&&this.attenuationDistance!==1/0&&(i.attenuationDistance=this.attenuationDistance),this.attenuationColor!==void 0&&(i.attenuationColor=this.attenuationColor.getHex()),this.size!==void 0&&(i.size=this.size),this.shadowSide!==null&&(i.shadowSide=this.shadowSide),this.sizeAttenuation!==void 0&&(i.sizeAttenuation=this.sizeAttenuation),this.blending!==vi&&(i.blending=this.blending),this.side!==Dn&&(i.side=this.side),this.vertexColors===!0&&(i.vertexColors=!0),this.opacity<1&&(i.opacity=this.opacity),this.transparent===!0&&(i.transparent=!0),this.blendSrc!==js&&(i.blendSrc=this.blendSrc),this.blendDst!==qs&&(i.blendDst=this.blendDst),this.blendEquation!==$n&&(i.blendEquation=this.blendEquation),this.blendSrcAlpha!==null&&(i.blendSrcAlpha=this.blendSrcAlpha),this.blendDstAlpha!==null&&(i.blendDstAlpha=this.blendDstAlpha),this.blendEquationAlpha!==null&&(i.blendEquationAlpha=this.blendEquationAlpha),this.blendColor&&this.blendColor.isColor&&(i.blendColor=this.blendColor.getHex()),this.blendAlpha!==0&&(i.blendAlpha=this.blendAlpha),this.depthFunc!==yi&&(i.depthFunc=this.depthFunc),this.depthTest===!1&&(i.depthTest=this.depthTest),this.depthWrite===!1&&(i.depthWrite=this.depthWrite),this.colorWrite===!1&&(i.colorWrite=this.colorWrite),this.stencilWriteMask!==255&&(i.stencilWriteMask=this.stencilWriteMask),this.stencilFunc!==dl&&(i.stencilFunc=this.stencilFunc),this.stencilRef!==0&&(i.stencilRef=this.stencilRef),this.stencilFuncMask!==255&&(i.stencilFuncMask=this.stencilFuncMask),this.stencilFail!==gi&&(i.stencilFail=this.stencilFail),this.stencilZFail!==gi&&(i.stencilZFail=this.stencilZFail),this.stencilZPass!==gi&&(i.stencilZPass=this.stencilZPass),this.stencilWrite===!0&&(i.stencilWrite=this.stencilWrite),this.rotation!==void 0&&this.rotation!==0&&(i.rotation=this.rotation),this.polygonOffset===!0&&(i.polygonOffset=!0),this.polygonOffsetFactor!==0&&(i.polygonOffsetFactor=this.polygonOffsetFactor),this.polygonOffsetUnits!==0&&(i.polygonOffsetUnits=this.polygonOffsetUnits),this.linewidth!==void 0&&this.linewidth!==1&&(i.linewidth=this.linewidth),this.dashSize!==void 0&&(i.dashSize=this.dashSize),this.gapSize!==void 0&&(i.gapSize=this.gapSize),this.scale!==void 0&&(i.scale=this.scale),this.dithering===!0&&(i.dithering=!0),this.alphaTest>0&&(i.alphaTest=this.alphaTest),this.alphaHash===!0&&(i.alphaHash=!0),this.alphaToCoverage===!0&&(i.alphaToCoverage=!0),this.premultipliedAlpha===!0&&(i.premultipliedAlpha=!0),this.forceSinglePass===!0&&(i.forceSinglePass=!0),this.wireframe===!0&&(i.wireframe=!0),this.wireframeLinewidth>1&&(i.wireframeLinewidth=this.wireframeLinewidth),this.wireframeLinecap!=="round"&&(i.wireframeLinecap=this.wireframeLinecap),this.wireframeLinejoin!=="round"&&(i.wireframeLinejoin=this.wireframeLinejoin),this.flatShading===!0&&(i.flatShading=!0),this.visible===!1&&(i.visible=!1),this.toneMapped===!1&&(i.toneMapped=!1),this.fog===!1&&(i.fog=!1),Object.keys(this.userData).length>0&&(i.userData=this.userData);function r(s){let o=[];for(let l in s){let c=s[l];delete c.metadata,o.push(c)}return o}if(t){let s=r(e.textures),o=r(e.images);s.length>0&&(i.textures=s),o.length>0&&(i.images=o)}return i}clone(){return new this.constructor().copy(this)}copy(e){this.name=e.name,this.blending=e.blending,this.side=e.side,this.vertexColors=e.vertexColors,this.opacity=e.opacity,this.transparent=e.transparent,this.blendSrc=e.blendSrc,this.blendDst=e.blendDst,this.blendEquation=e.blendEquation,this.blendSrcAlpha=e.blendSrcAlpha,this.blendDstAlpha=e.blendDstAlpha,this.blendEquationAlpha=e.blendEquationAlpha,this.blendColor.copy(e.blendColor),this.blendAlpha=e.blendAlpha,this.depthFunc=e.depthFunc,this.depthTest=e.depthTest,this.depthWrite=e.depthWrite,this.stencilWriteMask=e.stencilWriteMask,this.stencilFunc=e.stencilFunc,this.stencilRef=e.stencilRef,this.stencilFuncMask=e.stencilFuncMask,this.stencilFail=e.stencilFail,this.stencilZFail=e.stencilZFail,this.stencilZPass=e.stencilZPass,this.stencilWrite=e.stencilWrite;let t=e.clippingPlanes,i=null;if(t!==null){let r=t.length;i=new Array(r);for(let s=0;s!==r;++s)i[s]=t[s].clone()}return this.clippingPlanes=i,this.clipIntersection=e.clipIntersection,this.clipShadows=e.clipShadows,this.shadowSide=e.shadowSide,this.colorWrite=e.colorWrite,this.precision=e.precision,this.polygonOffset=e.polygonOffset,this.polygonOffsetFactor=e.polygonOffsetFactor,this.polygonOffsetUnits=e.polygonOffsetUnits,this.dithering=e.dithering,this.alphaTest=e.alphaTest,this.alphaHash=e.alphaHash,this.alphaToCoverage=e.alphaToCoverage,this.premultipliedAlpha=e.premultipliedAlpha,this.forceSinglePass=e.forceSinglePass,this.visible=e.visible,this.toneMapped=e.toneMapped,this.userData=JSON.parse(JSON.stringify(e.userData)),this}dispose(){this.dispatchEvent({type:"dispose"})}set needsUpdate(e){e===!0&&this.version++}},ti=class extends ei{constructor(e){super(),this.isMeshBasicMaterial=!0,this.type="MeshBasicMaterial",this.color=new Xe(16777215),this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.specularMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new gn,this.combine=_l,this.reflectivity=1,this.refractionRatio=.98,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.map=e.map,this.lightMap=e.lightMap,this.lightMapIntensity=e.lightMapIntensity,this.aoMap=e.aoMap,this.aoMapIntensity=e.aoMapIntensity,this.specularMap=e.specularMap,this.alphaMap=e.alphaMap,this.envMap=e.envMap,this.envMapRotation.copy(e.envMapRotation),this.combine=e.combine,this.reflectivity=e.reflectivity,this.refractionRatio=e.refractionRatio,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.wireframeLinecap=e.wireframeLinecap,this.wireframeLinejoin=e.wireframeLinejoin,this.fog=e.fog,this}};var vt=new V,Ls=new it,mf=0,qt=class{constructor(e,t,i=!1){if(Array.isArray(e))throw new TypeError("THREE.BufferAttribute: array should be a Typed Array.");this.isBufferAttribute=!0,Object.defineProperty(this,"id",{value:mf++}),this.name="",this.array=e,this.itemSize=t,this.count=e!==void 0?e.length/t:0,this.normalized=i,this.usage=fl,this.updateRanges=[],this.gpuType=_n,this.version=0}onUploadCallback(){}set needsUpdate(e){e===!0&&this.version++}setUsage(e){return this.usage=e,this}addUpdateRange(e,t){this.updateRanges.push({start:e,count:t})}clearUpdateRanges(){this.updateRanges.length=0}copy(e){return this.name=e.name,this.array=new e.array.constructor(e.array),this.itemSize=e.itemSize,this.count=e.count,this.normalized=e.normalized,this.usage=e.usage,this.gpuType=e.gpuType,this}copyAt(e,t,i){e*=this.itemSize,i*=t.itemSize;for(let r=0,s=this.itemSize;r<s;r++)this.array[e+r]=t.array[i+r];return this}copyArray(e){return this.array.set(e),this}applyMatrix3(e){if(this.itemSize===2)for(let t=0,i=this.count;t<i;t++)Ls.fromBufferAttribute(this,t),Ls.applyMatrix3(e),this.setXY(t,Ls.x,Ls.y);else if(this.itemSize===3)for(let t=0,i=this.count;t<i;t++)vt.fromBufferAttribute(this,t),vt.applyMatrix3(e),this.setXYZ(t,vt.x,vt.y,vt.z);return this}applyMatrix4(e){for(let t=0,i=this.count;t<i;t++)vt.fromBufferAttribute(this,t),vt.applyMatrix4(e),this.setXYZ(t,vt.x,vt.y,vt.z);return this}applyNormalMatrix(e){for(let t=0,i=this.count;t<i;t++)vt.fromBufferAttribute(this,t),vt.applyNormalMatrix(e),this.setXYZ(t,vt.x,vt.y,vt.z);return this}transformDirection(e){for(let t=0,i=this.count;t<i;t++)vt.fromBufferAttribute(this,t),vt.transformDirection(e),this.setXYZ(t,vt.x,vt.y,vt.z);return this}set(e,t=0){return this.array.set(e,t),this}getComponent(e,t){let i=this.array[e*this.itemSize+t];return this.normalized&&(i=Tr(i,this.array)),i}setComponent(e,t,i){return this.normalized&&(i=kt(i,this.array)),this.array[e*this.itemSize+t]=i,this}getX(e){let t=this.array[e*this.itemSize];return this.normalized&&(t=Tr(t,this.array)),t}setX(e,t){return this.normalized&&(t=kt(t,this.array)),this.array[e*this.itemSize]=t,this}getY(e){let t=this.array[e*this.itemSize+1];return this.normalized&&(t=Tr(t,this.array)),t}setY(e,t){return this.normalized&&(t=kt(t,this.array)),this.array[e*this.itemSize+1]=t,this}getZ(e){let t=this.array[e*this.itemSize+2];return this.normalized&&(t=Tr(t,this.array)),t}setZ(e,t){return this.normalized&&(t=kt(t,this.array)),this.array[e*this.itemSize+2]=t,this}getW(e){let t=this.array[e*this.itemSize+3];return this.normalized&&(t=Tr(t,this.array)),t}setW(e,t){return this.normalized&&(t=kt(t,this.array)),this.array[e*this.itemSize+3]=t,this}setXY(e,t,i){return e*=this.itemSize,this.normalized&&(t=kt(t,this.array),i=kt(i,this.array)),this.array[e+0]=t,this.array[e+1]=i,this}setXYZ(e,t,i,r){return e*=this.itemSize,this.normalized&&(t=kt(t,this.array),i=kt(i,this.array),r=kt(r,this.array)),this.array[e+0]=t,this.array[e+1]=i,this.array[e+2]=r,this}setXYZW(e,t,i,r,s){return e*=this.itemSize,this.normalized&&(t=kt(t,this.array),i=kt(i,this.array),r=kt(r,this.array),s=kt(s,this.array)),this.array[e+0]=t,this.array[e+1]=i,this.array[e+2]=r,this.array[e+3]=s,this}onUpload(e){return this.onUploadCallback=e,this}clone(){return new this.constructor(this.array,this.itemSize).copy(this)}toJSON(){let e={itemSize:this.itemSize,type:this.array.constructor.name,array:Array.from(this.array),normalized:this.normalized};return this.name!==""&&(e.name=this.name),this.usage!==fl&&(e.usage=this.usage),e}};var Br=class extends qt{constructor(e,t,i){super(new Uint16Array(e),t,i)}};var zr=class extends qt{constructor(e,t,i){super(new Uint32Array(e),t,i)}};var _t=class extends qt{constructor(e,t,i){super(new Float32Array(e),t,i)}},gf=0,$t=new yt,sl=new Yt,Yi=new V,Wt=new Qn,Pr=new Qn,wt=new V,Bt=class n extends Nn{constructor(){super(),this.isBufferGeometry=!0,Object.defineProperty(this,"id",{value:gf++}),this.uuid=ns(),this.name="",this.type="BufferGeometry",this.index=null,this.indirect=null,this.attributes={},this.morphAttributes={},this.morphTargetsRelative=!1,this.groups=[],this.boundingBox=null,this.boundingSphere=null,this.drawRange={start:0,count:1/0},this.userData={}}getIndex(){return this.index}setIndex(e){return Array.isArray(e)?this.index=new(Il(e)?zr:Br)(e,1):this.index=e,this}setIndirect(e){return this.indirect=e,this}getIndirect(){return this.indirect}getAttribute(e){return this.attributes[e]}setAttribute(e,t){return this.attributes[e]=t,this}deleteAttribute(e){return delete this.attributes[e],this}hasAttribute(e){return this.attributes[e]!==void 0}addGroup(e,t,i=0){this.groups.push({start:e,count:t,materialIndex:i})}clearGroups(){this.groups=[]}setDrawRange(e,t){this.drawRange.start=e,this.drawRange.count=t}applyMatrix4(e){let t=this.attributes.position;t!==void 0&&(t.applyMatrix4(e),t.needsUpdate=!0);let i=this.attributes.normal;if(i!==void 0){let s=new je().getNormalMatrix(e);i.applyNormalMatrix(s),i.needsUpdate=!0}let r=this.attributes.tangent;return r!==void 0&&(r.transformDirection(e),r.needsUpdate=!0),this.boundingBox!==null&&this.computeBoundingBox(),this.boundingSphere!==null&&this.computeBoundingSphere(),this}applyQuaternion(e){return $t.makeRotationFromQuaternion(e),this.applyMatrix4($t),this}rotateX(e){return $t.makeRotationX(e),this.applyMatrix4($t),this}rotateY(e){return $t.makeRotationY(e),this.applyMatrix4($t),this}rotateZ(e){return $t.makeRotationZ(e),this.applyMatrix4($t),this}translate(e,t,i){return $t.makeTranslation(e,t,i),this.applyMatrix4($t),this}scale(e,t,i){return $t.makeScale(e,t,i),this.applyMatrix4($t),this}lookAt(e){return sl.lookAt(e),sl.updateMatrix(),this.applyMatrix4(sl.matrix),this}center(){return this.computeBoundingBox(),this.boundingBox.getCenter(Yi).negate(),this.translate(Yi.x,Yi.y,Yi.z),this}setFromPoints(e){let t=this.getAttribute("position");if(t===void 0){let i=[];for(let r=0,s=e.length;r<s;r++){let o=e[r];i.push(o.x,o.y,o.z||0)}this.setAttribute("position",new _t(i,3))}else{let i=Math.min(e.length,t.count);for(let r=0;r<i;r++){let s=e[r];t.setXYZ(r,s.x,s.y,s.z||0)}e.length>t.count&&console.warn("THREE.BufferGeometry: Buffer size too small for points data. Use .dispose() and create a new geometry."),t.needsUpdate=!0}return this}computeBoundingBox(){this.boundingBox===null&&(this.boundingBox=new Qn);let e=this.attributes.position,t=this.morphAttributes.position;if(e&&e.isGLBufferAttribute){console.error("THREE.BufferGeometry.computeBoundingBox(): GLBufferAttribute requires a manual bounding box.",this),this.boundingBox.set(new V(-1/0,-1/0,-1/0),new V(1/0,1/0,1/0));return}if(e!==void 0){if(this.boundingBox.setFromBufferAttribute(e),t)for(let i=0,r=t.length;i<r;i++){let s=t[i];Wt.setFromBufferAttribute(s),this.morphTargetsRelative?(wt.addVectors(this.boundingBox.min,Wt.min),this.boundingBox.expandByPoint(wt),wt.addVectors(this.boundingBox.max,Wt.max),this.boundingBox.expandByPoint(wt)):(this.boundingBox.expandByPoint(Wt.min),this.boundingBox.expandByPoint(Wt.max))}}else this.boundingBox.makeEmpty();(isNaN(this.boundingBox.min.x)||isNaN(this.boundingBox.min.y)||isNaN(this.boundingBox.min.z))&&console.error('THREE.BufferGeometry.computeBoundingBox(): Computed min/max have NaN values. The "position" attribute is likely to have NaN values.',this)}computeBoundingSphere(){this.boundingSphere===null&&(this.boundingSphere=new xi);let e=this.attributes.position,t=this.morphAttributes.position;if(e&&e.isGLBufferAttribute){console.error("THREE.BufferGeometry.computeBoundingSphere(): GLBufferAttribute requires a manual bounding sphere.",this),this.boundingSphere.set(new V,1/0);return}if(e){let i=this.boundingSphere.center;if(Wt.setFromBufferAttribute(e),t)for(let s=0,o=t.length;s<o;s++){let l=t[s];Pr.setFromBufferAttribute(l),this.morphTargetsRelative?(wt.addVectors(Wt.min,Pr.min),Wt.expandByPoint(wt),wt.addVectors(Wt.max,Pr.max),Wt.expandByPoint(wt)):(Wt.expandByPoint(Pr.min),Wt.expandByPoint(Pr.max))}Wt.getCenter(i);let r=0;for(let s=0,o=e.count;s<o;s++)wt.fromBufferAttribute(e,s),r=Math.max(r,i.distanceToSquared(wt));if(t)for(let s=0,o=t.length;s<o;s++){let l=t[s],c=this.morphTargetsRelative;for(let a=0,u=l.count;a<u;a++)wt.fromBufferAttribute(l,a),c&&(Yi.fromBufferAttribute(e,a),wt.add(Yi)),r=Math.max(r,i.distanceToSquared(wt))}this.boundingSphere.radius=Math.sqrt(r),isNaN(this.boundingSphere.radius)&&console.error('THREE.BufferGeometry.computeBoundingSphere(): Computed radius is NaN. The "position" attribute is likely to have NaN values.',this)}}computeTangents(){let e=this.index,t=this.attributes;if(e===null||t.position===void 0||t.normal===void 0||t.uv===void 0){console.error("THREE.BufferGeometry: .computeTangents() failed. Missing required attributes (index, position, normal or uv)");return}let i=t.position,r=t.normal,s=t.uv;this.hasAttribute("tangent")===!1&&this.setAttribute("tangent",new qt(new Float32Array(4*i.count),4));let o=this.getAttribute("tangent"),l=[],c=[];for(let I=0;I<i.count;I++)l[I]=new V,c[I]=new V;let a=new V,u=new V,h=new V,d=new it,m=new it,g=new it,v=new V,p=new V;function f(I,S,b){a.fromBufferAttribute(i,I),u.fromBufferAttribute(i,S),h.fromBufferAttribute(i,b),d.fromBufferAttribute(s,I),m.fromBufferAttribute(s,S),g.fromBufferAttribute(s,b),u.sub(a),h.sub(a),m.sub(d),g.sub(d);let P=1/(m.x*g.y-g.x*m.y);isFinite(P)&&(v.copy(u).multiplyScalar(g.y).addScaledVector(h,-m.y).multiplyScalar(P),p.copy(h).multiplyScalar(m.x).addScaledVector(u,-g.x).multiplyScalar(P),l[I].add(v),l[S].add(v),l[b].add(v),c[I].add(p),c[S].add(p),c[b].add(p))}let y=this.groups;y.length===0&&(y=[{start:0,count:e.count}]);for(let I=0,S=y.length;I<S;++I){let b=y[I],P=b.start,F=b.count;for(let k=P,H=P+F;k<H;k+=3)f(e.getX(k+0),e.getX(k+1),e.getX(k+2))}let M=new V,_=new V,T=new V,A=new V;function C(I){T.fromBufferAttribute(r,I),A.copy(T);let S=l[I];M.copy(S),M.sub(T.multiplyScalar(T.dot(S))).normalize(),_.crossVectors(A,S);let P=_.dot(c[I])<0?-1:1;o.setXYZW(I,M.x,M.y,M.z,P)}for(let I=0,S=y.length;I<S;++I){let b=y[I],P=b.start,F=b.count;for(let k=P,H=P+F;k<H;k+=3)C(e.getX(k+0)),C(e.getX(k+1)),C(e.getX(k+2))}}computeVertexNormals(){let e=this.index,t=this.getAttribute("position");if(t!==void 0){let i=this.getAttribute("normal");if(i===void 0)i=new qt(new Float32Array(t.count*3),3),this.setAttribute("normal",i);else for(let d=0,m=i.count;d<m;d++)i.setXYZ(d,0,0,0);let r=new V,s=new V,o=new V,l=new V,c=new V,a=new V,u=new V,h=new V;if(e)for(let d=0,m=e.count;d<m;d+=3){let g=e.getX(d+0),v=e.getX(d+1),p=e.getX(d+2);r.fromBufferAttribute(t,g),s.fromBufferAttribute(t,v),o.fromBufferAttribute(t,p),u.subVectors(o,s),h.subVectors(r,s),u.cross(h),l.fromBufferAttribute(i,g),c.fromBufferAttribute(i,v),a.fromBufferAttribute(i,p),l.add(u),c.add(u),a.add(u),i.setXYZ(g,l.x,l.y,l.z),i.setXYZ(v,c.x,c.y,c.z),i.setXYZ(p,a.x,a.y,a.z)}else for(let d=0,m=t.count;d<m;d+=3)r.fromBufferAttribute(t,d+0),s.fromBufferAttribute(t,d+1),o.fromBufferAttribute(t,d+2),u.subVectors(o,s),h.subVectors(r,s),u.cross(h),i.setXYZ(d+0,u.x,u.y,u.z),i.setXYZ(d+1,u.x,u.y,u.z),i.setXYZ(d+2,u.x,u.y,u.z);this.normalizeNormals(),i.needsUpdate=!0}}normalizeNormals(){let e=this.attributes.normal;for(let t=0,i=e.count;t<i;t++)wt.fromBufferAttribute(e,t),wt.normalize(),e.setXYZ(t,wt.x,wt.y,wt.z)}toNonIndexed(){function e(l,c){let a=l.array,u=l.itemSize,h=l.normalized,d=new a.constructor(c.length*u),m=0,g=0;for(let v=0,p=c.length;v<p;v++){l.isInterleavedBufferAttribute?m=c[v]*l.data.stride+l.offset:m=c[v]*u;for(let f=0;f<u;f++)d[g++]=a[m++]}return new qt(d,u,h)}if(this.index===null)return console.warn("THREE.BufferGeometry.toNonIndexed(): BufferGeometry is already non-indexed."),this;let t=new n,i=this.index.array,r=this.attributes;for(let l in r){let c=r[l],a=e(c,i);t.setAttribute(l,a)}let s=this.morphAttributes;for(let l in s){let c=[],a=s[l];for(let u=0,h=a.length;u<h;u++){let d=a[u],m=e(d,i);c.push(m)}t.morphAttributes[l]=c}t.morphTargetsRelative=this.morphTargetsRelative;let o=this.groups;for(let l=0,c=o.length;l<c;l++){let a=o[l];t.addGroup(a.start,a.count,a.materialIndex)}return t}toJSON(){let e={metadata:{version:4.7,type:"BufferGeometry",generator:"BufferGeometry.toJSON"}};if(e.uuid=this.uuid,e.type=this.type,this.name!==""&&(e.name=this.name),Object.keys(this.userData).length>0&&(e.userData=this.userData),this.parameters!==void 0){let c=this.parameters;for(let a in c)c[a]!==void 0&&(e[a]=c[a]);return e}e.data={attributes:{}};let t=this.index;t!==null&&(e.data.index={type:t.array.constructor.name,array:Array.prototype.slice.call(t.array)});let i=this.attributes;for(let c in i){let a=i[c];e.data.attributes[c]=a.toJSON(e.data)}let r={},s=!1;for(let c in this.morphAttributes){let a=this.morphAttributes[c],u=[];for(let h=0,d=a.length;h<d;h++){let m=a[h];u.push(m.toJSON(e.data))}u.length>0&&(r[c]=u,s=!0)}s&&(e.data.morphAttributes=r,e.data.morphTargetsRelative=this.morphTargetsRelative);let o=this.groups;o.length>0&&(e.data.groups=JSON.parse(JSON.stringify(o)));let l=this.boundingSphere;return l!==null&&(e.data.boundingSphere=l.toJSON()),e}clone(){return new this.constructor().copy(this)}copy(e){this.index=null,this.attributes={},this.morphAttributes={},this.groups=[],this.boundingBox=null,this.boundingSphere=null;let t={};this.name=e.name;let i=e.index;i!==null&&this.setIndex(i.clone());let r=e.attributes;for(let a in r){let u=r[a];this.setAttribute(a,u.clone(t))}let s=e.morphAttributes;for(let a in s){let u=[],h=s[a];for(let d=0,m=h.length;d<m;d++)u.push(h[d].clone(t));this.morphAttributes[a]=u}this.morphTargetsRelative=e.morphTargetsRelative;let o=e.groups;for(let a=0,u=o.length;a<u;a++){let h=o[a];this.addGroup(h.start,h.count,h.materialIndex)}let l=e.boundingBox;l!==null&&(this.boundingBox=l.clone());let c=e.boundingSphere;return c!==null&&(this.boundingSphere=c.clone()),this.drawRange.start=e.drawRange.start,this.drawRange.count=e.drawRange.count,this.userData=e.userData,this}dispose(){this.dispatchEvent({type:"dispose"})}},tu=new yt,pi=new Or,Ds=new xi,nu=new V,Ns=new V,Us=new V,Fs=new V,ol=new V,Os=new V,iu=new V,ks=new V,Dt=class extends Yt{constructor(e=new Bt,t=new ti){super(),this.isMesh=!0,this.type="Mesh",this.geometry=e,this.material=t,this.morphTargetDictionary=void 0,this.morphTargetInfluences=void 0,this.count=1,this.updateMorphTargets()}copy(e,t){return super.copy(e,t),e.morphTargetInfluences!==void 0&&(this.morphTargetInfluences=e.morphTargetInfluences.slice()),e.morphTargetDictionary!==void 0&&(this.morphTargetDictionary=Object.assign({},e.morphTargetDictionary)),this.material=Array.isArray(e.material)?e.material.slice():e.material,this.geometry=e.geometry,this}updateMorphTargets(){let t=this.geometry.morphAttributes,i=Object.keys(t);if(i.length>0){let r=t[i[0]];if(r!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let s=0,o=r.length;s<o;s++){let l=r[s].name||String(s);this.morphTargetInfluences.push(0),this.morphTargetDictionary[l]=s}}}}getVertexPosition(e,t){let i=this.geometry,r=i.attributes.position,s=i.morphAttributes.position,o=i.morphTargetsRelative;t.fromBufferAttribute(r,e);let l=this.morphTargetInfluences;if(s&&l){Os.set(0,0,0);for(let c=0,a=s.length;c<a;c++){let u=l[c],h=s[c];u!==0&&(ol.fromBufferAttribute(h,e),o?Os.addScaledVector(ol,u):Os.addScaledVector(ol.sub(t),u))}t.add(Os)}return t}raycast(e,t){let i=this.geometry,r=this.material,s=this.matrixWorld;r!==void 0&&(i.boundingSphere===null&&i.computeBoundingSphere(),Ds.copy(i.boundingSphere),Ds.applyMatrix4(s),pi.copy(e.ray).recast(e.near),!(Ds.containsPoint(pi.origin)===!1&&(pi.intersectSphere(Ds,nu)===null||pi.origin.distanceToSquared(nu)>(e.far-e.near)**2))&&(tu.copy(s).invert(),pi.copy(e.ray).applyMatrix4(tu),!(i.boundingBox!==null&&pi.intersectsBox(i.boundingBox)===!1)&&this._computeIntersections(e,t,pi)))}_computeIntersections(e,t,i){let r,s=this.geometry,o=this.material,l=s.index,c=s.attributes.position,a=s.attributes.uv,u=s.attributes.uv1,h=s.attributes.normal,d=s.groups,m=s.drawRange;if(l!==null)if(Array.isArray(o))for(let g=0,v=d.length;g<v;g++){let p=d[g],f=o[p.materialIndex],y=Math.max(p.start,m.start),M=Math.min(l.count,Math.min(p.start+p.count,m.start+m.count));for(let _=y,T=M;_<T;_+=3){let A=l.getX(_),C=l.getX(_+1),I=l.getX(_+2);r=Bs(this,f,e,i,a,u,h,A,C,I),r&&(r.faceIndex=Math.floor(_/3),r.face.materialIndex=p.materialIndex,t.push(r))}}else{let g=Math.max(0,m.start),v=Math.min(l.count,m.start+m.count);for(let p=g,f=v;p<f;p+=3){let y=l.getX(p),M=l.getX(p+1),_=l.getX(p+2);r=Bs(this,o,e,i,a,u,h,y,M,_),r&&(r.faceIndex=Math.floor(p/3),t.push(r))}}else if(c!==void 0)if(Array.isArray(o))for(let g=0,v=d.length;g<v;g++){let p=d[g],f=o[p.materialIndex],y=Math.max(p.start,m.start),M=Math.min(c.count,Math.min(p.start+p.count,m.start+m.count));for(let _=y,T=M;_<T;_+=3){let A=_,C=_+1,I=_+2;r=Bs(this,f,e,i,a,u,h,A,C,I),r&&(r.faceIndex=Math.floor(_/3),r.face.materialIndex=p.materialIndex,t.push(r))}}else{let g=Math.max(0,m.start),v=Math.min(c.count,m.start+m.count);for(let p=g,f=v;p<f;p+=3){let y=p,M=p+1,_=p+2;r=Bs(this,o,e,i,a,u,h,y,M,_),r&&(r.faceIndex=Math.floor(p/3),t.push(r))}}}};function vf(n,e,t,i,r,s,o,l){let c;if(e.side===Nt?c=i.intersectTriangle(o,s,r,!0,l):c=i.intersectTriangle(r,s,o,e.side===Dn,l),c===null)return null;ks.copy(l),ks.applyMatrix4(n.matrixWorld);let a=t.ray.origin.distanceTo(ks);return a<t.near||a>t.far?null:{distance:a,point:ks.clone(),object:n}}function Bs(n,e,t,i,r,s,o,l,c,a){n.getVertexPosition(l,Ns),n.getVertexPosition(c,Us),n.getVertexPosition(a,Fs);let u=vf(n,e,t,i,Ns,Us,Fs,iu);if(u){let h=new V;Jn.getBarycoord(iu,Ns,Us,Fs,h),r&&(u.uv=Jn.getInterpolatedAttribute(r,l,c,a,h,new it)),s&&(u.uv1=Jn.getInterpolatedAttribute(s,l,c,a,h,new it)),o&&(u.normal=Jn.getInterpolatedAttribute(o,l,c,a,h,new V),u.normal.dot(i.direction)>0&&u.normal.multiplyScalar(-1));let d={a:l,b:c,c:a,normal:new V,materialIndex:0};Jn.getNormal(Ns,Us,Fs,d.normal),u.face=d,u.barycoord=h}return u}var tr=class n extends Bt{constructor(e=1,t=1,i=1,r=1,s=1,o=1){super(),this.type="BoxGeometry",this.parameters={width:e,height:t,depth:i,widthSegments:r,heightSegments:s,depthSegments:o};let l=this;r=Math.floor(r),s=Math.floor(s),o=Math.floor(o);let c=[],a=[],u=[],h=[],d=0,m=0;g("z","y","x",-1,-1,i,t,e,o,s,0),g("z","y","x",1,-1,i,t,-e,o,s,1),g("x","z","y",1,1,e,i,t,r,o,2),g("x","z","y",1,-1,e,i,-t,r,o,3),g("x","y","z",1,-1,e,t,i,r,s,4),g("x","y","z",-1,-1,e,t,-i,r,s,5),this.setIndex(c),this.setAttribute("position",new _t(a,3)),this.setAttribute("normal",new _t(u,3)),this.setAttribute("uv",new _t(h,2));function g(v,p,f,y,M,_,T,A,C,I,S){let b=_/C,P=T/I,F=_/2,k=T/2,H=A/2,O=C+1,W=I+1,$=0,z=0,ie=new V;for(let ge=0;ge<W;ge++){let q=ge*P-k;for(let oe=0;oe<O;oe++){let de=oe*b-F;ie[v]=de*y,ie[p]=q*M,ie[f]=H,a.push(ie.x,ie.y,ie.z),ie[v]=0,ie[p]=0,ie[f]=A>0?1:-1,u.push(ie.x,ie.y,ie.z),h.push(oe/C),h.push(1-ge/I),$+=1}}for(let ge=0;ge<I;ge++)for(let q=0;q<C;q++){let oe=d+q+O*ge,de=d+q+O*(ge+1),le=d+(q+1)+O*(ge+1),he=d+(q+1)+O*ge;c.push(oe,de,he),c.push(de,le,he),z+=6}l.addGroup(m,z,S),m+=z,d+=$}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new n(e.width,e.height,e.depth,e.widthSegments,e.heightSegments,e.depthSegments)}};function Ei(n){let e={};for(let t in n){e[t]={};for(let i in n[t]){let r=n[t][i];r&&(r.isColor||r.isMatrix3||r.isMatrix4||r.isVector2||r.isVector3||r.isVector4||r.isTexture||r.isQuaternion)?r.isRenderTargetTexture?(console.warn("UniformsUtils: Textures of render targets cannot be cloned via cloneUniforms() or mergeUniforms()."),e[t][i]=null):e[t][i]=r.clone():Array.isArray(r)?e[t][i]=r.slice():e[t][i]=r}}return e}function Rt(n){let e={};for(let t=0;t<n.length;t++){let i=Ei(n[t]);for(let r in i)e[r]=i[r]}return e}function yf(n){let e=[];for(let t=0;t<n.length;t++)e.push(n[t].clone());return e}function Ll(n){let e=n.getRenderTarget();return e===null?n.outputColorSpace:e.isXRRenderTarget===!0?e.texture.colorSpace:$e.workingColorSpace}var th={clone:Ei,merge:Rt},_f=`void main() {
	gl_Position = projectionMatrix * modelViewMatrix * vec4( position, 1.0 );
}`,xf=`void main() {
	gl_FragColor = vec4( 1.0, 0.0, 0.0, 1.0 );
}`,hn=class extends ei{constructor(e){super(),this.isShaderMaterial=!0,this.type="ShaderMaterial",this.defines={},this.uniforms={},this.uniformsGroups=[],this.vertexShader=_f,this.fragmentShader=xf,this.linewidth=1,this.wireframe=!1,this.wireframeLinewidth=1,this.fog=!1,this.lights=!1,this.clipping=!1,this.forceSinglePass=!0,this.extensions={clipCullDistance:!1,multiDraw:!1},this.defaultAttributeValues={color:[1,1,1],uv:[0,0],uv1:[0,0]},this.index0AttributeName=void 0,this.uniformsNeedUpdate=!1,this.glslVersion=null,e!==void 0&&this.setValues(e)}copy(e){return super.copy(e),this.fragmentShader=e.fragmentShader,this.vertexShader=e.vertexShader,this.uniforms=Ei(e.uniforms),this.uniformsGroups=yf(e.uniformsGroups),this.defines=Object.assign({},e.defines),this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.fog=e.fog,this.lights=e.lights,this.clipping=e.clipping,this.extensions=Object.assign({},e.extensions),this.glslVersion=e.glslVersion,this}toJSON(e){let t=super.toJSON(e);t.glslVersion=this.glslVersion,t.uniforms={};for(let r in this.uniforms){let o=this.uniforms[r].value;o&&o.isTexture?t.uniforms[r]={type:"t",value:o.toJSON(e).uuid}:o&&o.isColor?t.uniforms[r]={type:"c",value:o.getHex()}:o&&o.isVector2?t.uniforms[r]={type:"v2",value:o.toArray()}:o&&o.isVector3?t.uniforms[r]={type:"v3",value:o.toArray()}:o&&o.isVector4?t.uniforms[r]={type:"v4",value:o.toArray()}:o&&o.isMatrix3?t.uniforms[r]={type:"m3",value:o.toArray()}:o&&o.isMatrix4?t.uniforms[r]={type:"m4",value:o.toArray()}:t.uniforms[r]={value:o}}Object.keys(this.defines).length>0&&(t.defines=this.defines),t.vertexShader=this.vertexShader,t.fragmentShader=this.fragmentShader,t.lights=this.lights,t.clipping=this.clipping;let i={};for(let r in this.extensions)this.extensions[r]===!0&&(i[r]=!0);return Object.keys(i).length>0&&(t.extensions=i),t}},Vr=class extends Yt{constructor(){super(),this.isCamera=!0,this.type="Camera",this.matrixWorldInverse=new yt,this.projectionMatrix=new yt,this.projectionMatrixInverse=new yt,this.coordinateSystem=cn,this._reversedDepth=!1}get reversedDepth(){return this._reversedDepth}copy(e,t){return super.copy(e,t),this.matrixWorldInverse.copy(e.matrixWorldInverse),this.projectionMatrix.copy(e.projectionMatrix),this.projectionMatrixInverse.copy(e.projectionMatrixInverse),this.coordinateSystem=e.coordinateSystem,this}getWorldDirection(e){return super.getWorldDirection(e).negate()}updateMatrixWorld(e){super.updateMatrixWorld(e),this.matrixWorldInverse.copy(this.matrixWorld).invert()}updateWorldMatrix(e,t){super.updateWorldMatrix(e,t),this.matrixWorldInverse.copy(this.matrixWorld).invert()}clone(){return new this.constructor().copy(this)}},Kn=new V,ru=new it,su=new it,Ct=class extends Vr{constructor(e=50,t=1,i=.1,r=2e3){super(),this.isPerspectiveCamera=!0,this.type="PerspectiveCamera",this.fov=e,this.zoom=1,this.near=i,this.far=r,this.focus=10,this.aspect=t,this.view=null,this.filmGauge=35,this.filmOffset=0,this.updateProjectionMatrix()}copy(e,t){return super.copy(e,t),this.fov=e.fov,this.zoom=e.zoom,this.near=e.near,this.far=e.far,this.focus=e.focus,this.aspect=e.aspect,this.view=e.view===null?null:Object.assign({},e.view),this.filmGauge=e.filmGauge,this.filmOffset=e.filmOffset,this}setFocalLength(e){let t=.5*this.getFilmHeight()/e;this.fov=Js*2*Math.atan(t),this.updateProjectionMatrix()}getFocalLength(){let e=Math.tan(Ba*.5*this.fov);return .5*this.getFilmHeight()/e}getEffectiveFOV(){return Js*2*Math.atan(Math.tan(Ba*.5*this.fov)/this.zoom)}getFilmWidth(){return this.filmGauge*Math.min(this.aspect,1)}getFilmHeight(){return this.filmGauge/Math.max(this.aspect,1)}getViewBounds(e,t,i){Kn.set(-1,-1,.5).applyMatrix4(this.projectionMatrixInverse),t.set(Kn.x,Kn.y).multiplyScalar(-e/Kn.z),Kn.set(1,1,.5).applyMatrix4(this.projectionMatrixInverse),i.set(Kn.x,Kn.y).multiplyScalar(-e/Kn.z)}getViewSize(e,t){return this.getViewBounds(e,ru,su),t.subVectors(su,ru)}setViewOffset(e,t,i,r,s,o){this.aspect=e/t,this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=e,this.view.fullHeight=t,this.view.offsetX=i,this.view.offsetY=r,this.view.width=s,this.view.height=o,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){let e=this.near,t=e*Math.tan(Ba*.5*this.fov)/this.zoom,i=2*t,r=this.aspect*i,s=-.5*r,o=this.view;if(this.view!==null&&this.view.enabled){let c=o.fullWidth,a=o.fullHeight;s+=o.offsetX*r/c,t-=o.offsetY*i/a,r*=o.width/c,i*=o.height/a}let l=this.filmOffset;l!==0&&(s+=e*l/this.getFilmWidth()),this.projectionMatrix.makePerspective(s,s+r,t,t-i,e,this.far,this.coordinateSystem,this.reversedDepth),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(e){let t=super.toJSON(e);return t.object.fov=this.fov,t.object.zoom=this.zoom,t.object.near=this.near,t.object.far=this.far,t.object.focus=this.focus,t.object.aspect=this.aspect,this.view!==null&&(t.object.view=Object.assign({},this.view)),t.object.filmGauge=this.filmGauge,t.object.filmOffset=this.filmOffset,t}},Ki=-90,Ji=1,eo=class extends Yt{constructor(e,t,i){super(),this.type="CubeCamera",this.renderTarget=i,this.coordinateSystem=null,this.activeMipmapLevel=0;let r=new Ct(Ki,Ji,e,t);r.layers=this.layers,this.add(r);let s=new Ct(Ki,Ji,e,t);s.layers=this.layers,this.add(s);let o=new Ct(Ki,Ji,e,t);o.layers=this.layers,this.add(o);let l=new Ct(Ki,Ji,e,t);l.layers=this.layers,this.add(l);let c=new Ct(Ki,Ji,e,t);c.layers=this.layers,this.add(c);let a=new Ct(Ki,Ji,e,t);a.layers=this.layers,this.add(a)}updateCoordinateSystem(){let e=this.coordinateSystem,t=this.children.concat(),[i,r,s,o,l,c]=t;for(let a of t)this.remove(a);if(e===cn)i.up.set(0,1,0),i.lookAt(1,0,0),r.up.set(0,1,0),r.lookAt(-1,0,0),s.up.set(0,0,-1),s.lookAt(0,1,0),o.up.set(0,0,1),o.lookAt(0,-1,0),l.up.set(0,1,0),l.lookAt(0,0,1),c.up.set(0,1,0),c.lookAt(0,0,-1);else if(e===Nr)i.up.set(0,-1,0),i.lookAt(-1,0,0),r.up.set(0,-1,0),r.lookAt(1,0,0),s.up.set(0,0,1),s.lookAt(0,1,0),o.up.set(0,0,-1),o.lookAt(0,-1,0),l.up.set(0,-1,0),l.lookAt(0,0,1),c.up.set(0,-1,0),c.lookAt(0,0,-1);else throw new Error("THREE.CubeCamera.updateCoordinateSystem(): Invalid coordinate system: "+e);for(let a of t)this.add(a),a.updateMatrixWorld()}update(e,t){this.parent===null&&this.updateMatrixWorld();let{renderTarget:i,activeMipmapLevel:r}=this;this.coordinateSystem!==e.coordinateSystem&&(this.coordinateSystem=e.coordinateSystem,this.updateCoordinateSystem());let[s,o,l,c,a,u]=this.children,h=e.getRenderTarget(),d=e.getActiveCubeFace(),m=e.getActiveMipmapLevel(),g=e.xr.enabled;e.xr.enabled=!1;let v=i.texture.generateMipmaps;i.texture.generateMipmaps=!1,e.setRenderTarget(i,0,r),e.render(t,s),e.setRenderTarget(i,1,r),e.render(t,o),e.setRenderTarget(i,2,r),e.render(t,l),e.setRenderTarget(i,3,r),e.render(t,c),e.setRenderTarget(i,4,r),e.render(t,a),i.texture.generateMipmaps=v,e.setRenderTarget(i,5,r),e.render(t,u),e.setRenderTarget(h,d,m),e.xr.enabled=g,i.texture.needsPMREMUpdate=!0}},Hr=class extends Xt{constructor(e=[],t=Mi,i,r,s,o,l,c,a,u){super(e,t,i,r,s,o,l,c,a,u),this.isCubeTexture=!0,this.flipY=!1}get images(){return this.image}set images(e){this.image=e}},to=class extends mn{constructor(e=1,t={}){super(e,e,t),this.isWebGLCubeRenderTarget=!0;let i={width:e,height:e,depth:1},r=[i,i,i,i,i,i];this.texture=new Hr(r),this._setTextureOptions(t),this.texture.isRenderTargetTexture=!0}fromEquirectangularTexture(e,t){this.texture.type=t.type,this.texture.colorSpace=t.colorSpace,this.texture.generateMipmaps=t.generateMipmaps,this.texture.minFilter=t.minFilter,this.texture.magFilter=t.magFilter;let i={uniforms:{tEquirect:{value:null}},vertexShader:`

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
			`},r=new tr(5,5,5),s=new hn({name:"CubemapFromEquirect",uniforms:Ei(i.uniforms),vertexShader:i.vertexShader,fragmentShader:i.fragmentShader,side:Nt,blending:Fn});s.uniforms.tEquirect.value=t;let o=new Dt(r,s),l=t.minFilter;return t.minFilter===ri&&(t.minFilter=un),new eo(1,10,this).update(e,o),t.minFilter=l,o.geometry.dispose(),o.material.dispose(),this}clear(e,t=!0,i=!0,r=!0){let s=e.getRenderTarget();for(let o=0;o<6;o++)e.setRenderTarget(this,o),e.clear(t,i,r);e.setRenderTarget(s)}},In=class extends Yt{constructor(){super(),this.isGroup=!0,this.type="Group"}},bf={type:"move"},nr=class{constructor(){this._targetRay=null,this._grip=null,this._hand=null}getHandSpace(){return this._hand===null&&(this._hand=new In,this._hand.matrixAutoUpdate=!1,this._hand.visible=!1,this._hand.joints={},this._hand.inputState={pinching:!1}),this._hand}getTargetRaySpace(){return this._targetRay===null&&(this._targetRay=new In,this._targetRay.matrixAutoUpdate=!1,this._targetRay.visible=!1,this._targetRay.hasLinearVelocity=!1,this._targetRay.linearVelocity=new V,this._targetRay.hasAngularVelocity=!1,this._targetRay.angularVelocity=new V),this._targetRay}getGripSpace(){return this._grip===null&&(this._grip=new In,this._grip.matrixAutoUpdate=!1,this._grip.visible=!1,this._grip.hasLinearVelocity=!1,this._grip.linearVelocity=new V,this._grip.hasAngularVelocity=!1,this._grip.angularVelocity=new V),this._grip}dispatchEvent(e){return this._targetRay!==null&&this._targetRay.dispatchEvent(e),this._grip!==null&&this._grip.dispatchEvent(e),this._hand!==null&&this._hand.dispatchEvent(e),this}connect(e){if(e&&e.hand){let t=this._hand;if(t)for(let i of e.hand.values())this._getHandJoint(t,i)}return this.dispatchEvent({type:"connected",data:e}),this}disconnect(e){return this.dispatchEvent({type:"disconnected",data:e}),this._targetRay!==null&&(this._targetRay.visible=!1),this._grip!==null&&(this._grip.visible=!1),this._hand!==null&&(this._hand.visible=!1),this}update(e,t,i){let r=null,s=null,o=null,l=this._targetRay,c=this._grip,a=this._hand;if(e&&t.session.visibilityState!=="visible-blurred"){if(a&&e.hand){o=!0;for(let v of e.hand.values()){let p=t.getJointPose(v,i),f=this._getHandJoint(a,v);p!==null&&(f.matrix.fromArray(p.transform.matrix),f.matrix.decompose(f.position,f.rotation,f.scale),f.matrixWorldNeedsUpdate=!0,f.jointRadius=p.radius),f.visible=p!==null}let u=a.joints["index-finger-tip"],h=a.joints["thumb-tip"],d=u.position.distanceTo(h.position),m=.02,g=.005;a.inputState.pinching&&d>m+g?(a.inputState.pinching=!1,this.dispatchEvent({type:"pinchend",handedness:e.handedness,target:this})):!a.inputState.pinching&&d<=m-g&&(a.inputState.pinching=!0,this.dispatchEvent({type:"pinchstart",handedness:e.handedness,target:this}))}else c!==null&&e.gripSpace&&(s=t.getPose(e.gripSpace,i),s!==null&&(c.matrix.fromArray(s.transform.matrix),c.matrix.decompose(c.position,c.rotation,c.scale),c.matrixWorldNeedsUpdate=!0,s.linearVelocity?(c.hasLinearVelocity=!0,c.linearVelocity.copy(s.linearVelocity)):c.hasLinearVelocity=!1,s.angularVelocity?(c.hasAngularVelocity=!0,c.angularVelocity.copy(s.angularVelocity)):c.hasAngularVelocity=!1));l!==null&&(r=t.getPose(e.targetRaySpace,i),r===null&&s!==null&&(r=s),r!==null&&(l.matrix.fromArray(r.transform.matrix),l.matrix.decompose(l.position,l.rotation,l.scale),l.matrixWorldNeedsUpdate=!0,r.linearVelocity?(l.hasLinearVelocity=!0,l.linearVelocity.copy(r.linearVelocity)):l.hasLinearVelocity=!1,r.angularVelocity?(l.hasAngularVelocity=!0,l.angularVelocity.copy(r.angularVelocity)):l.hasAngularVelocity=!1,this.dispatchEvent(bf)))}return l!==null&&(l.visible=r!==null),c!==null&&(c.visible=s!==null),a!==null&&(a.visible=o!==null),this}_getHandJoint(e,t){if(e.joints[t.jointName]===void 0){let i=new In;i.matrixAutoUpdate=!1,i.visible=!1,e.joints[t.jointName]=i,e.add(i)}return e.joints[t.jointName]}};var Gr=class extends Yt{constructor(){super(),this.isScene=!0,this.type="Scene",this.background=null,this.environment=null,this.fog=null,this.backgroundBlurriness=0,this.backgroundIntensity=1,this.backgroundRotation=new gn,this.environmentIntensity=1,this.environmentRotation=new gn,this.overrideMaterial=null}copy(e,t){return super.copy(e,t),e.background!==null&&(this.background=e.background.clone()),e.environment!==null&&(this.environment=e.environment.clone()),e.fog!==null&&(this.fog=e.fog.clone()),this.backgroundBlurriness=e.backgroundBlurriness,this.backgroundIntensity=e.backgroundIntensity,this.backgroundRotation.copy(e.backgroundRotation),this.environmentIntensity=e.environmentIntensity,this.environmentRotation.copy(e.environmentRotation),e.overrideMaterial!==null&&(this.overrideMaterial=e.overrideMaterial.clone()),this.matrixAutoUpdate=e.matrixAutoUpdate,this}toJSON(e){let t=super.toJSON(e);return this.fog!==null&&(t.object.fog=this.fog.toJSON()),this.backgroundBlurriness>0&&(t.object.backgroundBlurriness=this.backgroundBlurriness),this.backgroundIntensity!==1&&(t.object.backgroundIntensity=this.backgroundIntensity),t.object.backgroundRotation=this.backgroundRotation.toArray(),this.environmentIntensity!==1&&(t.object.environmentIntensity=this.environmentIntensity),t.object.environmentRotation=this.environmentRotation.toArray(),t}};var al=new V,Sf=new V,Mf=new je,pn=class{constructor(e=new V(1,0,0),t=0){this.isPlane=!0,this.normal=e,this.constant=t}set(e,t){return this.normal.copy(e),this.constant=t,this}setComponents(e,t,i,r){return this.normal.set(e,t,i),this.constant=r,this}setFromNormalAndCoplanarPoint(e,t){return this.normal.copy(e),this.constant=-t.dot(this.normal),this}setFromCoplanarPoints(e,t,i){let r=al.subVectors(i,t).cross(Sf.subVectors(e,t)).normalize();return this.setFromNormalAndCoplanarPoint(r,e),this}copy(e){return this.normal.copy(e.normal),this.constant=e.constant,this}normalize(){let e=1/this.normal.length();return this.normal.multiplyScalar(e),this.constant*=e,this}negate(){return this.constant*=-1,this.normal.negate(),this}distanceToPoint(e){return this.normal.dot(e)+this.constant}distanceToSphere(e){return this.distanceToPoint(e.center)-e.radius}projectPoint(e,t){return t.copy(e).addScaledVector(this.normal,-this.distanceToPoint(e))}intersectLine(e,t){let i=e.delta(al),r=this.normal.dot(i);if(r===0)return this.distanceToPoint(e.start)===0?t.copy(e.start):null;let s=-(e.start.dot(this.normal)+this.constant)/r;return s<0||s>1?null:t.copy(e.start).addScaledVector(i,s)}intersectsLine(e){let t=this.distanceToPoint(e.start),i=this.distanceToPoint(e.end);return t<0&&i>0||i<0&&t>0}intersectsBox(e){return e.intersectsPlane(this)}intersectsSphere(e){return e.intersectsPlane(this)}coplanarPoint(e){return e.copy(this.normal).multiplyScalar(-this.constant)}applyMatrix4(e,t){let i=t||Mf.getNormalMatrix(e),r=this.coplanarPoint(al).applyMatrix4(e),s=this.normal.applyMatrix3(i).normalize();return this.constant=-r.dot(s),this}translate(e){return this.constant-=e.dot(this.normal),this}equals(e){return e.normal.equals(this.normal)&&e.constant===this.constant}clone(){return new this.constructor().copy(this)}},mi=new xi,wf=new it(.5,.5),zs=new V,Wr=class{constructor(e=new pn,t=new pn,i=new pn,r=new pn,s=new pn,o=new pn){this.planes=[e,t,i,r,s,o]}set(e,t,i,r,s,o){let l=this.planes;return l[0].copy(e),l[1].copy(t),l[2].copy(i),l[3].copy(r),l[4].copy(s),l[5].copy(o),this}copy(e){let t=this.planes;for(let i=0;i<6;i++)t[i].copy(e.planes[i]);return this}setFromProjectionMatrix(e,t=cn,i=!1){let r=this.planes,s=e.elements,o=s[0],l=s[1],c=s[2],a=s[3],u=s[4],h=s[5],d=s[6],m=s[7],g=s[8],v=s[9],p=s[10],f=s[11],y=s[12],M=s[13],_=s[14],T=s[15];if(r[0].setComponents(a-o,m-u,f-g,T-y).normalize(),r[1].setComponents(a+o,m+u,f+g,T+y).normalize(),r[2].setComponents(a+l,m+h,f+v,T+M).normalize(),r[3].setComponents(a-l,m-h,f-v,T-M).normalize(),i)r[4].setComponents(c,d,p,_).normalize(),r[5].setComponents(a-c,m-d,f-p,T-_).normalize();else if(r[4].setComponents(a-c,m-d,f-p,T-_).normalize(),t===cn)r[5].setComponents(a+c,m+d,f+p,T+_).normalize();else if(t===Nr)r[5].setComponents(c,d,p,_).normalize();else throw new Error("THREE.Frustum.setFromProjectionMatrix(): Invalid coordinate system: "+t);return this}intersectsObject(e){if(e.boundingSphere!==void 0)e.boundingSphere===null&&e.computeBoundingSphere(),mi.copy(e.boundingSphere).applyMatrix4(e.matrixWorld);else{let t=e.geometry;t.boundingSphere===null&&t.computeBoundingSphere(),mi.copy(t.boundingSphere).applyMatrix4(e.matrixWorld)}return this.intersectsSphere(mi)}intersectsSprite(e){mi.center.set(0,0,0);let t=wf.distanceTo(e.center);return mi.radius=.7071067811865476+t,mi.applyMatrix4(e.matrixWorld),this.intersectsSphere(mi)}intersectsSphere(e){let t=this.planes,i=e.center,r=-e.radius;for(let s=0;s<6;s++)if(t[s].distanceToPoint(i)<r)return!1;return!0}intersectsBox(e){let t=this.planes;for(let i=0;i<6;i++){let r=t[i];if(zs.x=r.normal.x>0?e.max.x:e.min.x,zs.y=r.normal.y>0?e.max.y:e.min.y,zs.z=r.normal.z>0?e.max.z:e.min.z,r.distanceToPoint(zs)<0)return!1}return!0}containsPoint(e){let t=this.planes;for(let i=0;i<6;i++)if(t[i].distanceToPoint(e)<0)return!1;return!0}clone(){return new this.constructor().copy(this)}};var ir=class extends ei{constructor(e){super(),this.isLineBasicMaterial=!0,this.type="LineBasicMaterial",this.color=new Xe(16777215),this.map=null,this.linewidth=1,this.linecap="round",this.linejoin="round",this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.map=e.map,this.linewidth=e.linewidth,this.linecap=e.linecap,this.linejoin=e.linejoin,this.fog=e.fog,this}},no=new V,io=new V,ou=new yt,Ir=new Or,Vs=new xi,ll=new V,au=new V,ro=class extends Yt{constructor(e=new Bt,t=new ir){super(),this.isLine=!0,this.type="Line",this.geometry=e,this.material=t,this.morphTargetDictionary=void 0,this.morphTargetInfluences=void 0,this.updateMorphTargets()}copy(e,t){return super.copy(e,t),this.material=Array.isArray(e.material)?e.material.slice():e.material,this.geometry=e.geometry,this}computeLineDistances(){let e=this.geometry;if(e.index===null){let t=e.attributes.position,i=[0];for(let r=1,s=t.count;r<s;r++)no.fromBufferAttribute(t,r-1),io.fromBufferAttribute(t,r),i[r]=i[r-1],i[r]+=no.distanceTo(io);e.setAttribute("lineDistance",new _t(i,1))}else console.warn("THREE.Line.computeLineDistances(): Computation only possible with non-indexed BufferGeometry.");return this}raycast(e,t){let i=this.geometry,r=this.matrixWorld,s=e.params.Line.threshold,o=i.drawRange;if(i.boundingSphere===null&&i.computeBoundingSphere(),Vs.copy(i.boundingSphere),Vs.applyMatrix4(r),Vs.radius+=s,e.ray.intersectsSphere(Vs)===!1)return;ou.copy(r).invert(),Ir.copy(e.ray).applyMatrix4(ou);let l=s/((this.scale.x+this.scale.y+this.scale.z)/3),c=l*l,a=this.isLineSegments?2:1,u=i.index,d=i.attributes.position;if(u!==null){let m=Math.max(0,o.start),g=Math.min(u.count,o.start+o.count);for(let v=m,p=g-1;v<p;v+=a){let f=u.getX(v),y=u.getX(v+1),M=Hs(this,e,Ir,c,f,y,v);M&&t.push(M)}if(this.isLineLoop){let v=u.getX(g-1),p=u.getX(m),f=Hs(this,e,Ir,c,v,p,g-1);f&&t.push(f)}}else{let m=Math.max(0,o.start),g=Math.min(d.count,o.start+o.count);for(let v=m,p=g-1;v<p;v+=a){let f=Hs(this,e,Ir,c,v,v+1,v);f&&t.push(f)}if(this.isLineLoop){let v=Hs(this,e,Ir,c,g-1,m,g-1);v&&t.push(v)}}}updateMorphTargets(){let t=this.geometry.morphAttributes,i=Object.keys(t);if(i.length>0){let r=t[i[0]];if(r!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let s=0,o=r.length;s<o;s++){let l=r[s].name||String(s);this.morphTargetInfluences.push(0),this.morphTargetDictionary[l]=s}}}}};function Hs(n,e,t,i,r,s,o){let l=n.geometry.attributes.position;if(no.fromBufferAttribute(l,r),io.fromBufferAttribute(l,s),t.distanceSqToSegment(no,io,ll,au)>i)return;ll.applyMatrix4(n.matrixWorld);let a=e.ray.origin.distanceTo(ll);if(!(a<e.near||a>e.far))return{distance:a,point:au.clone().applyMatrix4(n.matrixWorld),index:o,face:null,faceIndex:null,barycoord:null,object:n}}var lu=new V,cu=new V,jr=class extends ro{constructor(e,t){super(e,t),this.isLineSegments=!0,this.type="LineSegments"}computeLineDistances(){let e=this.geometry;if(e.index===null){let t=e.attributes.position,i=[];for(let r=0,s=t.count;r<s;r+=2)lu.fromBufferAttribute(t,r),cu.fromBufferAttribute(t,r+1),i[r]=r===0?0:i[r-1],i[r+1]=i[r]+lu.distanceTo(cu);e.setAttribute("lineDistance",new _t(i,1))}else console.warn("THREE.LineSegments.computeLineDistances(): Computation only possible with non-indexed BufferGeometry.");return this}};var qr=class extends Xt{constructor(e,t,i=si,r,s,o,l=Qt,c=Qt,a,u=$i,h=1){if(u!==$i&&u!==ar)throw new Error("DepthTexture format must be either THREE.DepthFormat or THREE.DepthStencilFormat");let d={width:e,height:t,depth:h};super(d,r,s,o,l,c,u,i,a),this.isDepthTexture=!0,this.flipY=!1,this.generateMipmaps=!1,this.compareFunction=null}copy(e){return super.copy(e),this.source=new er(Object.assign({},e.image)),this.compareFunction=e.compareFunction,this}toJSON(e){let t=super.toJSON(e);return this.compareFunction!==null&&(t.compareFunction=this.compareFunction),t}},Xr=class extends Xt{constructor(e=null){super(),this.sourceTexture=e,this.isExternalTexture=!0}copy(e){return super.copy(e),this.sourceTexture=e.sourceTexture,this}};var Yr=class n extends Bt{constructor(e=1,t=1,i=1,r=1){super(),this.type="PlaneGeometry",this.parameters={width:e,height:t,widthSegments:i,heightSegments:r};let s=e/2,o=t/2,l=Math.floor(i),c=Math.floor(r),a=l+1,u=c+1,h=e/l,d=t/c,m=[],g=[],v=[],p=[];for(let f=0;f<u;f++){let y=f*d-o;for(let M=0;M<a;M++){let _=M*h-s;g.push(_,-y,0),v.push(0,0,1),p.push(M/l),p.push(1-f/c)}}for(let f=0;f<c;f++)for(let y=0;y<l;y++){let M=y+a*f,_=y+a*(f+1),T=y+1+a*(f+1),A=y+1+a*f;m.push(M,_,A),m.push(_,T,A)}this.setIndex(m),this.setAttribute("position",new _t(g,3)),this.setAttribute("normal",new _t(v,3)),this.setAttribute("uv",new _t(p,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new n(e.width,e.height,e.widthSegments,e.heightSegments)}};var so=class extends ei{constructor(e){super(),this.isMeshDepthMaterial=!0,this.type="MeshDepthMaterial",this.depthPacking=Vu,this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.wireframe=!1,this.wireframeLinewidth=1,this.setValues(e)}copy(e){return super.copy(e),this.depthPacking=e.depthPacking,this.map=e.map,this.alphaMap=e.alphaMap,this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this}},oo=class extends ei{constructor(e){super(),this.isMeshDistanceMaterial=!0,this.type="MeshDistanceMaterial",this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.setValues(e)}copy(e){return super.copy(e),this.map=e.map,this.alphaMap=e.alphaMap,this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this}};function Gs(n,e){return!n||n.constructor===e?n:typeof e.BYTES_PER_ELEMENT=="number"?new e(n):Array.prototype.slice.call(n)}function Ef(n){return ArrayBuffer.isView(n)&&!(n instanceof DataView)}var bi=class{constructor(e,t,i,r){this.parameterPositions=e,this._cachedIndex=0,this.resultBuffer=r!==void 0?r:new t.constructor(i),this.sampleValues=t,this.valueSize=i,this.settings=null,this.DefaultSettings_={}}evaluate(e){let t=this.parameterPositions,i=this._cachedIndex,r=t[i],s=t[i-1];n:{e:{let o;t:{i:if(!(e<r)){for(let l=i+2;;){if(r===void 0){if(e<s)break i;return i=t.length,this._cachedIndex=i,this.copySampleValue_(i-1)}if(i===l)break;if(s=r,r=t[++i],e<r)break e}o=t.length;break t}if(!(e>=s)){let l=t[1];e<l&&(i=2,s=l);for(let c=i-2;;){if(s===void 0)return this._cachedIndex=0,this.copySampleValue_(0);if(i===c)break;if(r=s,s=t[--i-1],e>=s)break e}o=i,i=0;break t}break n}for(;i<o;){let l=i+o>>>1;e<t[l]?o=l:i=l+1}if(r=t[i],s=t[i-1],s===void 0)return this._cachedIndex=0,this.copySampleValue_(0);if(r===void 0)return i=t.length,this._cachedIndex=i,this.copySampleValue_(i-1)}this._cachedIndex=i,this.intervalChanged_(i,s,r)}return this.interpolate_(i,s,e,r)}getSettings_(){return this.settings||this.DefaultSettings_}copySampleValue_(e){let t=this.resultBuffer,i=this.sampleValues,r=this.valueSize,s=e*r;for(let o=0;o!==r;++o)t[o]=i[s+o];return t}interpolate_(){throw new Error("call to abstract method")}intervalChanged_(){}},ao=class extends bi{constructor(e,t,i,r){super(e,t,i,r),this._weightPrev=-0,this._offsetPrev=-0,this._weightNext=-0,this._offsetNext=-0,this.DefaultSettings_={endingStart:cl,endingEnd:cl}}intervalChanged_(e,t,i){let r=this.parameterPositions,s=e-2,o=e+1,l=r[s],c=r[o];if(l===void 0)switch(this.getSettings_().endingStart){case ul:s=e,l=2*t-i;break;case hl:s=r.length-2,l=t+r[s]-r[s+1];break;default:s=e,l=i}if(c===void 0)switch(this.getSettings_().endingEnd){case ul:o=e,c=2*i-t;break;case hl:o=1,c=i+r[1]-r[0];break;default:o=e-1,c=t}let a=(i-t)*.5,u=this.valueSize;this._weightPrev=a/(t-l),this._weightNext=a/(c-i),this._offsetPrev=s*u,this._offsetNext=o*u}interpolate_(e,t,i,r){let s=this.resultBuffer,o=this.sampleValues,l=this.valueSize,c=e*l,a=c-l,u=this._offsetPrev,h=this._offsetNext,d=this._weightPrev,m=this._weightNext,g=(i-t)/(r-t),v=g*g,p=v*g,f=-d*p+2*d*v-d*g,y=(1+d)*p+(-1.5-2*d)*v+(-.5+d)*g+1,M=(-1-m)*p+(1.5+m)*v+.5*g,_=m*p-m*v;for(let T=0;T!==l;++T)s[T]=f*o[u+T]+y*o[a+T]+M*o[c+T]+_*o[h+T];return s}},lo=class extends bi{constructor(e,t,i,r){super(e,t,i,r)}interpolate_(e,t,i,r){let s=this.resultBuffer,o=this.sampleValues,l=this.valueSize,c=e*l,a=c-l,u=(i-t)/(r-t),h=1-u;for(let d=0;d!==l;++d)s[d]=o[a+d]*h+o[c+d]*u;return s}},co=class extends bi{constructor(e,t,i,r){super(e,t,i,r)}interpolate_(e){return this.copySampleValue_(e-1)}},Kt=class{constructor(e,t,i,r){if(e===void 0)throw new Error("THREE.KeyframeTrack: track name is undefined");if(t===void 0||t.length===0)throw new Error("THREE.KeyframeTrack: no keyframes in track named "+e);this.name=e,this.times=Gs(t,this.TimeBufferType),this.values=Gs(i,this.ValueBufferType),this.setInterpolation(r||this.DefaultInterpolation)}static toJSON(e){let t=e.constructor,i;if(t.toJSON!==this.toJSON)i=t.toJSON(e);else{i={name:e.name,times:Gs(e.times,Array),values:Gs(e.values,Array)};let r=e.getInterpolation();r!==e.DefaultInterpolation&&(i.interpolation=r)}return i.type=e.ValueTypeName,i}InterpolantFactoryMethodDiscrete(e){return new co(this.times,this.values,this.getValueSize(),e)}InterpolantFactoryMethodLinear(e){return new lo(this.times,this.values,this.getValueSize(),e)}InterpolantFactoryMethodSmooth(e){return new ao(this.times,this.values,this.getValueSize(),e)}setInterpolation(e){let t;switch(e){case Lr:t=this.InterpolantFactoryMethodDiscrete;break;case Ks:t=this.InterpolantFactoryMethodLinear;break;case Ws:t=this.InterpolantFactoryMethodSmooth;break}if(t===void 0){let i="unsupported interpolation for "+this.ValueTypeName+" keyframe track named "+this.name;if(this.createInterpolant===void 0)if(e!==this.DefaultInterpolation)this.setInterpolation(this.DefaultInterpolation);else throw new Error(i);return console.warn("THREE.KeyframeTrack:",i),this}return this.createInterpolant=t,this}getInterpolation(){switch(this.createInterpolant){case this.InterpolantFactoryMethodDiscrete:return Lr;case this.InterpolantFactoryMethodLinear:return Ks;case this.InterpolantFactoryMethodSmooth:return Ws}}getValueSize(){return this.values.length/this.times.length}shift(e){if(e!==0){let t=this.times;for(let i=0,r=t.length;i!==r;++i)t[i]+=e}return this}scale(e){if(e!==1){let t=this.times;for(let i=0,r=t.length;i!==r;++i)t[i]*=e}return this}trim(e,t){let i=this.times,r=i.length,s=0,o=r-1;for(;s!==r&&i[s]<e;)++s;for(;o!==-1&&i[o]>t;)--o;if(++o,s!==0||o!==r){s>=o&&(o=Math.max(o,1),s=o-1);let l=this.getValueSize();this.times=i.slice(s,o),this.values=this.values.slice(s*l,o*l)}return this}validate(){let e=!0,t=this.getValueSize();t-Math.floor(t)!==0&&(console.error("THREE.KeyframeTrack: Invalid value size in track.",this),e=!1);let i=this.times,r=this.values,s=i.length;s===0&&(console.error("THREE.KeyframeTrack: Track is empty.",this),e=!1);let o=null;for(let l=0;l!==s;l++){let c=i[l];if(typeof c=="number"&&isNaN(c)){console.error("THREE.KeyframeTrack: Time is not a valid number.",this,l,c),e=!1;break}if(o!==null&&o>c){console.error("THREE.KeyframeTrack: Out of order keys.",this,l,c,o),e=!1;break}o=c}if(r!==void 0&&Ef(r))for(let l=0,c=r.length;l!==c;++l){let a=r[l];if(isNaN(a)){console.error("THREE.KeyframeTrack: Value is not a valid number.",this,l,a),e=!1;break}}return e}optimize(){let e=this.times.slice(),t=this.values.slice(),i=this.getValueSize(),r=this.getInterpolation()===Ws,s=e.length-1,o=1;for(let l=1;l<s;++l){let c=!1,a=e[l],u=e[l+1];if(a!==u&&(l!==1||a!==e[0]))if(r)c=!0;else{let h=l*i,d=h-i,m=h+i;for(let g=0;g!==i;++g){let v=t[h+g];if(v!==t[d+g]||v!==t[m+g]){c=!0;break}}}if(c){if(l!==o){e[o]=e[l];let h=l*i,d=o*i;for(let m=0;m!==i;++m)t[d+m]=t[h+m]}++o}}if(s>0){e[o]=e[s];for(let l=s*i,c=o*i,a=0;a!==i;++a)t[c+a]=t[l+a];++o}return o!==e.length?(this.times=e.slice(0,o),this.values=t.slice(0,o*i)):(this.times=e,this.values=t),this}clone(){let e=this.times.slice(),t=this.values.slice(),i=this.constructor,r=new i(this.name,e,t);return r.createInterpolant=this.createInterpolant,r}};Kt.prototype.ValueTypeName="";Kt.prototype.TimeBufferType=Float32Array;Kt.prototype.ValueBufferType=Float32Array;Kt.prototype.DefaultInterpolation=Ks;var ni=class extends Kt{constructor(e,t,i){super(e,t,i)}};ni.prototype.ValueTypeName="bool";ni.prototype.ValueBufferType=Array;ni.prototype.DefaultInterpolation=Lr;ni.prototype.InterpolantFactoryMethodLinear=void 0;ni.prototype.InterpolantFactoryMethodSmooth=void 0;var uo=class extends Kt{constructor(e,t,i,r){super(e,t,i,r)}};uo.prototype.ValueTypeName="color";var ho=class extends Kt{constructor(e,t,i,r){super(e,t,i,r)}};ho.prototype.ValueTypeName="number";var fo=class extends bi{constructor(e,t,i,r){super(e,t,i,r)}interpolate_(e,t,i,r){let s=this.resultBuffer,o=this.sampleValues,l=this.valueSize,c=(i-t)/(r-t),a=e*l;for(let u=a+l;a!==u;a+=4)Un.slerpFlat(s,0,o,a-l,o,a,c);return s}},Kr=class extends Kt{constructor(e,t,i,r){super(e,t,i,r)}InterpolantFactoryMethodLinear(e){return new fo(this.times,this.values,this.getValueSize(),e)}};Kr.prototype.ValueTypeName="quaternion";Kr.prototype.InterpolantFactoryMethodSmooth=void 0;var ii=class extends Kt{constructor(e,t,i){super(e,t,i)}};ii.prototype.ValueTypeName="string";ii.prototype.ValueBufferType=Array;ii.prototype.DefaultInterpolation=Lr;ii.prototype.InterpolantFactoryMethodLinear=void 0;ii.prototype.InterpolantFactoryMethodSmooth=void 0;var po=class extends Kt{constructor(e,t,i,r){super(e,t,i,r)}};po.prototype.ValueTypeName="vector";var mo=class{constructor(e,t,i){let r=this,s=!1,o=0,l=0,c,a=[];this.onStart=void 0,this.onLoad=e,this.onProgress=t,this.onError=i,this.abortController=new AbortController,this.itemStart=function(u){l++,s===!1&&r.onStart!==void 0&&r.onStart(u,o,l),s=!0},this.itemEnd=function(u){o++,r.onProgress!==void 0&&r.onProgress(u,o,l),o===l&&(s=!1,r.onLoad!==void 0&&r.onLoad())},this.itemError=function(u){r.onError!==void 0&&r.onError(u)},this.resolveURL=function(u){return c?c(u):u},this.setURLModifier=function(u){return c=u,this},this.addHandler=function(u,h){return a.push(u,h),this},this.removeHandler=function(u){let h=a.indexOf(u);return h!==-1&&a.splice(h,2),this},this.getHandler=function(u){for(let h=0,d=a.length;h<d;h+=2){let m=a[h],g=a[h+1];if(m.global&&(m.lastIndex=0),m.test(u))return g}return null},this.abort=function(){return this.abortController.abort(),this.abortController=new AbortController,this}}},nh=new mo,go=class{constructor(e){this.manager=e!==void 0?e:nh,this.crossOrigin="anonymous",this.withCredentials=!1,this.path="",this.resourcePath="",this.requestHeader={}}load(){}loadAsync(e,t){let i=this;return new Promise(function(r,s){i.load(e,r,t,s)})}parse(){}setCrossOrigin(e){return this.crossOrigin=e,this}setWithCredentials(e){return this.withCredentials=e,this}setPath(e){return this.path=e,this}setResourcePath(e){return this.resourcePath=e,this}setRequestHeader(e){return this.requestHeader=e,this}abort(){return this}};go.DEFAULT_MATERIAL_NAME="__DEFAULT";var vo=class extends Vr{constructor(e=-1,t=1,i=1,r=-1,s=.1,o=2e3){super(),this.isOrthographicCamera=!0,this.type="OrthographicCamera",this.zoom=1,this.view=null,this.left=e,this.right=t,this.top=i,this.bottom=r,this.near=s,this.far=o,this.updateProjectionMatrix()}copy(e,t){return super.copy(e,t),this.left=e.left,this.right=e.right,this.top=e.top,this.bottom=e.bottom,this.near=e.near,this.far=e.far,this.zoom=e.zoom,this.view=e.view===null?null:Object.assign({},e.view),this}setViewOffset(e,t,i,r,s,o){this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=e,this.view.fullHeight=t,this.view.offsetX=i,this.view.offsetY=r,this.view.width=s,this.view.height=o,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){let e=(this.right-this.left)/(2*this.zoom),t=(this.top-this.bottom)/(2*this.zoom),i=(this.right+this.left)/2,r=(this.top+this.bottom)/2,s=i-e,o=i+e,l=r+t,c=r-t;if(this.view!==null&&this.view.enabled){let a=(this.right-this.left)/this.view.fullWidth/this.zoom,u=(this.top-this.bottom)/this.view.fullHeight/this.zoom;s+=a*this.view.offsetX,o=s+a*this.view.width,l-=u*this.view.offsetY,c=l-u*this.view.height}this.projectionMatrix.makeOrthographic(s,o,l,c,this.near,this.far,this.coordinateSystem,this.reversedDepth),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(e){let t=super.toJSON(e);return t.object.zoom=this.zoom,t.object.left=this.left,t.object.right=this.right,t.object.top=this.top,t.object.bottom=this.bottom,t.object.near=this.near,t.object.far=this.far,this.view!==null&&(t.object.view=Object.assign({},this.view)),t}};var yo=class extends Ct{constructor(e=[]){super(),this.isArrayCamera=!0,this.isMultiViewCamera=!1,this.cameras=e}};var Dl="\\[\\]\\.:\\/",Tf=new RegExp("["+Dl+"]","g"),Nl="[^"+Dl+"]",Af="[^"+Dl.replace("\\.","")+"]",Cf=/((?:WC+[\/:])*)/.source.replace("WC",Nl),Rf=/(WCOD+)?/.source.replace("WCOD",Af),Pf=/(?:\.(WC+)(?:\[(.+)\])?)?/.source.replace("WC",Nl),If=/\.(WC+)(?:\[(.+)\])?/.source.replace("WC",Nl),Lf=new RegExp("^"+Cf+Rf+Pf+If+"$"),Df=["material","materials","bones","map"],pl=class{constructor(e,t,i){let r=i||ct.parseTrackName(t);this._targetGroup=e,this._bindings=e.subscribe_(t,r)}getValue(e,t){this.bind();let i=this._targetGroup.nCachedObjects_,r=this._bindings[i];r!==void 0&&r.getValue(e,t)}setValue(e,t){let i=this._bindings;for(let r=this._targetGroup.nCachedObjects_,s=i.length;r!==s;++r)i[r].setValue(e,t)}bind(){let e=this._bindings;for(let t=this._targetGroup.nCachedObjects_,i=e.length;t!==i;++t)e[t].bind()}unbind(){let e=this._bindings;for(let t=this._targetGroup.nCachedObjects_,i=e.length;t!==i;++t)e[t].unbind()}},ct=class n{constructor(e,t,i){this.path=t,this.parsedPath=i||n.parseTrackName(t),this.node=n.findNode(e,this.parsedPath.nodeName),this.rootNode=e,this.getValue=this._getValue_unbound,this.setValue=this._setValue_unbound}static create(e,t,i){return e&&e.isAnimationObjectGroup?new n.Composite(e,t,i):new n(e,t,i)}static sanitizeNodeName(e){return e.replace(/\s/g,"_").replace(Tf,"")}static parseTrackName(e){let t=Lf.exec(e);if(t===null)throw new Error("PropertyBinding: Cannot parse trackName: "+e);let i={nodeName:t[2],objectName:t[3],objectIndex:t[4],propertyName:t[5],propertyIndex:t[6]},r=i.nodeName&&i.nodeName.lastIndexOf(".");if(r!==void 0&&r!==-1){let s=i.nodeName.substring(r+1);Df.indexOf(s)!==-1&&(i.nodeName=i.nodeName.substring(0,r),i.objectName=s)}if(i.propertyName===null||i.propertyName.length===0)throw new Error("PropertyBinding: can not parse propertyName from trackName: "+e);return i}static findNode(e,t){if(t===void 0||t===""||t==="."||t===-1||t===e.name||t===e.uuid)return e;if(e.skeleton){let i=e.skeleton.getBoneByName(t);if(i!==void 0)return i}if(e.children){let i=function(s){for(let o=0;o<s.length;o++){let l=s[o];if(l.name===t||l.uuid===t)return l;let c=i(l.children);if(c)return c}return null},r=i(e.children);if(r)return r}return null}_getValue_unavailable(){}_setValue_unavailable(){}_getValue_direct(e,t){e[t]=this.targetObject[this.propertyName]}_getValue_array(e,t){let i=this.resolvedProperty;for(let r=0,s=i.length;r!==s;++r)e[t++]=i[r]}_getValue_arrayElement(e,t){e[t]=this.resolvedProperty[this.propertyIndex]}_getValue_toArray(e,t){this.resolvedProperty.toArray(e,t)}_setValue_direct(e,t){this.targetObject[this.propertyName]=e[t]}_setValue_direct_setNeedsUpdate(e,t){this.targetObject[this.propertyName]=e[t],this.targetObject.needsUpdate=!0}_setValue_direct_setMatrixWorldNeedsUpdate(e,t){this.targetObject[this.propertyName]=e[t],this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_array(e,t){let i=this.resolvedProperty;for(let r=0,s=i.length;r!==s;++r)i[r]=e[t++]}_setValue_array_setNeedsUpdate(e,t){let i=this.resolvedProperty;for(let r=0,s=i.length;r!==s;++r)i[r]=e[t++];this.targetObject.needsUpdate=!0}_setValue_array_setMatrixWorldNeedsUpdate(e,t){let i=this.resolvedProperty;for(let r=0,s=i.length;r!==s;++r)i[r]=e[t++];this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_arrayElement(e,t){this.resolvedProperty[this.propertyIndex]=e[t]}_setValue_arrayElement_setNeedsUpdate(e,t){this.resolvedProperty[this.propertyIndex]=e[t],this.targetObject.needsUpdate=!0}_setValue_arrayElement_setMatrixWorldNeedsUpdate(e,t){this.resolvedProperty[this.propertyIndex]=e[t],this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_fromArray(e,t){this.resolvedProperty.fromArray(e,t)}_setValue_fromArray_setNeedsUpdate(e,t){this.resolvedProperty.fromArray(e,t),this.targetObject.needsUpdate=!0}_setValue_fromArray_setMatrixWorldNeedsUpdate(e,t){this.resolvedProperty.fromArray(e,t),this.targetObject.matrixWorldNeedsUpdate=!0}_getValue_unbound(e,t){this.bind(),this.getValue(e,t)}_setValue_unbound(e,t){this.bind(),this.setValue(e,t)}bind(){let e=this.node,t=this.parsedPath,i=t.objectName,r=t.propertyName,s=t.propertyIndex;if(e||(e=n.findNode(this.rootNode,t.nodeName),this.node=e),this.getValue=this._getValue_unavailable,this.setValue=this._setValue_unavailable,!e){console.warn("THREE.PropertyBinding: No target node found for track: "+this.path+".");return}if(i){let a=t.objectIndex;switch(i){case"materials":if(!e.material){console.error("THREE.PropertyBinding: Can not bind to material as node does not have a material.",this);return}if(!e.material.materials){console.error("THREE.PropertyBinding: Can not bind to material.materials as node.material does not have a materials array.",this);return}e=e.material.materials;break;case"bones":if(!e.skeleton){console.error("THREE.PropertyBinding: Can not bind to bones as node does not have a skeleton.",this);return}e=e.skeleton.bones;for(let u=0;u<e.length;u++)if(e[u].name===a){a=u;break}break;case"map":if("map"in e){e=e.map;break}if(!e.material){console.error("THREE.PropertyBinding: Can not bind to material as node does not have a material.",this);return}if(!e.material.map){console.error("THREE.PropertyBinding: Can not bind to material.map as node.material does not have a map.",this);return}e=e.material.map;break;default:if(e[i]===void 0){console.error("THREE.PropertyBinding: Can not bind to objectName of node undefined.",this);return}e=e[i]}if(a!==void 0){if(e[a]===void 0){console.error("THREE.PropertyBinding: Trying to bind to objectIndex of objectName, but is undefined.",this,e);return}e=e[a]}}let o=e[r];if(o===void 0){let a=t.nodeName;console.error("THREE.PropertyBinding: Trying to update property for track: "+a+"."+r+" but it wasn't found.",e);return}let l=this.Versioning.None;this.targetObject=e,e.isMaterial===!0?l=this.Versioning.NeedsUpdate:e.isObject3D===!0&&(l=this.Versioning.MatrixWorldNeedsUpdate);let c=this.BindingType.Direct;if(s!==void 0){if(r==="morphTargetInfluences"){if(!e.geometry){console.error("THREE.PropertyBinding: Can not bind to morphTargetInfluences because node does not have a geometry.",this);return}if(!e.geometry.morphAttributes){console.error("THREE.PropertyBinding: Can not bind to morphTargetInfluences because node does not have a geometry.morphAttributes.",this);return}e.morphTargetDictionary[s]!==void 0&&(s=e.morphTargetDictionary[s])}c=this.BindingType.ArrayElement,this.resolvedProperty=o,this.propertyIndex=s}else o.fromArray!==void 0&&o.toArray!==void 0?(c=this.BindingType.HasFromToArray,this.resolvedProperty=o):Array.isArray(o)?(c=this.BindingType.EntireArray,this.resolvedProperty=o):this.propertyName=r;this.getValue=this.GetterByBindingType[c],this.setValue=this.SetterByBindingTypeAndVersioning[c][l]}unbind(){this.node=null,this.getValue=this._getValue_unbound,this.setValue=this._setValue_unbound}};ct.Composite=pl;ct.prototype.BindingType={Direct:0,EntireArray:1,ArrayElement:2,HasFromToArray:3};ct.prototype.Versioning={None:0,NeedsUpdate:1,MatrixWorldNeedsUpdate:2};ct.prototype.GetterByBindingType=[ct.prototype._getValue_direct,ct.prototype._getValue_array,ct.prototype._getValue_arrayElement,ct.prototype._getValue_toArray];ct.prototype.SetterByBindingTypeAndVersioning=[[ct.prototype._setValue_direct,ct.prototype._setValue_direct_setNeedsUpdate,ct.prototype._setValue_direct_setMatrixWorldNeedsUpdate],[ct.prototype._setValue_array,ct.prototype._setValue_array_setNeedsUpdate,ct.prototype._setValue_array_setMatrixWorldNeedsUpdate],[ct.prototype._setValue_arrayElement,ct.prototype._setValue_arrayElement_setNeedsUpdate,ct.prototype._setValue_arrayElement_setMatrixWorldNeedsUpdate],[ct.prototype._setValue_fromArray,ct.prototype._setValue_fromArray_setNeedsUpdate,ct.prototype._setValue_fromArray_setMatrixWorldNeedsUpdate]];var Ey=new Float32Array(1);function Ul(n,e,t,i){let r=Nf(i);switch(t){case El:return n*e;case Al:return n*e/r.components*r.byteLength;case Lo:return n*e/r.components*r.byteLength;case Cl:return n*e*2/r.components*r.byteLength;case Do:return n*e*2/r.components*r.byteLength;case Tl:return n*e*3/r.components*r.byteLength;case tn:return n*e*4/r.components*r.byteLength;case No:return n*e*4/r.components*r.byteLength;case $r:case Qr:return Math.floor((n+3)/4)*Math.floor((e+3)/4)*8;case es:case ts:return Math.floor((n+3)/4)*Math.floor((e+3)/4)*16;case Fo:case ko:return Math.max(n,16)*Math.max(e,8)/4;case Uo:case Oo:return Math.max(n,8)*Math.max(e,8)/2;case Bo:case zo:return Math.floor((n+3)/4)*Math.floor((e+3)/4)*8;case Vo:return Math.floor((n+3)/4)*Math.floor((e+3)/4)*16;case Ho:return Math.floor((n+3)/4)*Math.floor((e+3)/4)*16;case Go:return Math.floor((n+4)/5)*Math.floor((e+3)/4)*16;case Wo:return Math.floor((n+4)/5)*Math.floor((e+4)/5)*16;case jo:return Math.floor((n+5)/6)*Math.floor((e+4)/5)*16;case qo:return Math.floor((n+5)/6)*Math.floor((e+5)/6)*16;case Xo:return Math.floor((n+7)/8)*Math.floor((e+4)/5)*16;case Yo:return Math.floor((n+7)/8)*Math.floor((e+5)/6)*16;case Ko:return Math.floor((n+7)/8)*Math.floor((e+7)/8)*16;case Jo:return Math.floor((n+9)/10)*Math.floor((e+4)/5)*16;case Zo:return Math.floor((n+9)/10)*Math.floor((e+5)/6)*16;case $o:return Math.floor((n+9)/10)*Math.floor((e+7)/8)*16;case Qo:return Math.floor((n+9)/10)*Math.floor((e+9)/10)*16;case ea:return Math.floor((n+11)/12)*Math.floor((e+9)/10)*16;case ta:return Math.floor((n+11)/12)*Math.floor((e+11)/12)*16;case na:case ia:case ra:return Math.ceil(n/4)*Math.ceil(e/4)*16;case sa:case oa:return Math.ceil(n/4)*Math.ceil(e/4)*8;case aa:case la:return Math.ceil(n/4)*Math.ceil(e/4)*16}throw new Error(`Unable to determine texture byte length for ${t} format.`)}function Nf(n){switch(n){case yn:case bl:return{byteLength:1,components:1};case rr:case Sl:case sr:return{byteLength:2,components:1};case Po:case Io:return{byteLength:2,components:4};case si:case Ro:case _n:return{byteLength:4,components:1};case Ml:case wl:return{byteLength:4,components:3}}throw new Error(`Unknown texture type ${n}.`)}typeof window<"u"&&(__jarvisThreeMarker?console.warn("WARNING: Multiple instances of Three.js being imported."):__jarvisThreeMarker="180");function Th(){let n=null,e=!1,t=null,i=null;function r(s,o){t(s,o),i=n.requestAnimationFrame(r)}return{start:function(){e!==!0&&t!==null&&(i=n.requestAnimationFrame(r),e=!0)},stop:function(){n.cancelAnimationFrame(i),e=!1},setAnimationLoop:function(s){t=s},setContext:function(s){n=s}}}function Ff(n){let e=new WeakMap;function t(l,c){let a=l.array,u=l.usage,h=a.byteLength,d=n.createBuffer();n.bindBuffer(c,d),n.bufferData(c,a,u),l.onUploadCallback();let m;if(a instanceof Float32Array)m=n.FLOAT;else if(typeof Float16Array<"u"&&a instanceof Float16Array)m=n.HALF_FLOAT;else if(a instanceof Uint16Array)l.isFloat16BufferAttribute?m=n.HALF_FLOAT:m=n.UNSIGNED_SHORT;else if(a instanceof Int16Array)m=n.SHORT;else if(a instanceof Uint32Array)m=n.UNSIGNED_INT;else if(a instanceof Int32Array)m=n.INT;else if(a instanceof Int8Array)m=n.BYTE;else if(a instanceof Uint8Array)m=n.UNSIGNED_BYTE;else if(a instanceof Uint8ClampedArray)m=n.UNSIGNED_BYTE;else throw new Error("THREE.WebGLAttributes: Unsupported buffer data format: "+a);return{buffer:d,type:m,bytesPerElement:a.BYTES_PER_ELEMENT,version:l.version,size:h}}function i(l,c,a){let u=c.array,h=c.updateRanges;if(n.bindBuffer(a,l),h.length===0)n.bufferSubData(a,0,u);else{h.sort((m,g)=>m.start-g.start);let d=0;for(let m=1;m<h.length;m++){let g=h[d],v=h[m];v.start<=g.start+g.count+1?g.count=Math.max(g.count,v.start+v.count-g.start):(++d,h[d]=v)}h.length=d+1;for(let m=0,g=h.length;m<g;m++){let v=h[m];n.bufferSubData(a,v.start*u.BYTES_PER_ELEMENT,u,v.start,v.count)}c.clearUpdateRanges()}c.onUploadCallback()}function r(l){return l.isInterleavedBufferAttribute&&(l=l.data),e.get(l)}function s(l){l.isInterleavedBufferAttribute&&(l=l.data);let c=e.get(l);c&&(n.deleteBuffer(c.buffer),e.delete(l))}function o(l,c){if(l.isInterleavedBufferAttribute&&(l=l.data),l.isGLBufferAttribute){let u=e.get(l);(!u||u.version<l.version)&&e.set(l,{buffer:l.buffer,type:l.type,bytesPerElement:l.elementSize,version:l.version});return}let a=e.get(l);if(a===void 0)e.set(l,t(l,c));else if(a.version<l.version){if(a.size!==l.array.byteLength)throw new Error("THREE.WebGLAttributes: The size of the buffer attribute's array buffer does not match the original size. Resizing buffer attributes is not supported.");i(a.buffer,l,c),a.version=l.version}}return{get:r,remove:s,update:o}}var Of=`#ifdef USE_ALPHAHASH
	if ( diffuseColor.a < getAlphaHashThreshold( vPosition ) ) discard;
#endif`,kf=`#ifdef USE_ALPHAHASH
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
#endif`,Bf=`#ifdef USE_ALPHAMAP
	diffuseColor.a *= texture2D( alphaMap, vAlphaMapUv ).g;
#endif`,zf=`#ifdef USE_ALPHAMAP
	uniform sampler2D alphaMap;
#endif`,Vf=`#ifdef USE_ALPHATEST
	#ifdef ALPHA_TO_COVERAGE
	diffuseColor.a = smoothstep( alphaTest, alphaTest + fwidth( diffuseColor.a ), diffuseColor.a );
	if ( diffuseColor.a == 0.0 ) discard;
	#else
	if ( diffuseColor.a < alphaTest ) discard;
	#endif
#endif`,Hf=`#ifdef USE_ALPHATEST
	uniform float alphaTest;
#endif`,Gf=`#ifdef USE_AOMAP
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
#endif`,jf=`#ifdef USE_BATCHING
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
#endif`,qf=`#ifdef USE_BATCHING
	mat4 batchingMatrix = getBatchingMatrix( getIndirectIndex( gl_DrawID ) );
#endif`,Xf=`vec3 transformed = vec3( position );
#ifdef USE_ALPHAHASH
	vPosition = vec3( position );
#endif`,Yf=`vec3 objectNormal = vec3( normal );
#ifdef USE_TANGENT
	vec3 objectTangent = vec3( tangent.xyz );
#endif`,Kf=`float G_BlinnPhong_Implicit( ) {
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
} // validated`,Jf=`#ifdef USE_IRIDESCENCE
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
#endif`,Zf=`#ifdef USE_BUMPMAP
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
#endif`,$f=`#if NUM_CLIPPING_PLANES > 0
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
#endif`,Qf=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
	uniform vec4 clippingPlanes[ NUM_CLIPPING_PLANES ];
#endif`,ep=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
#endif`,tp=`#if NUM_CLIPPING_PLANES > 0
	vClipPosition = - mvPosition.xyz;
#endif`,np=`#if defined( USE_COLOR_ALPHA )
	diffuseColor *= vColor;
#elif defined( USE_COLOR )
	diffuseColor.rgb *= vColor;
#endif`,ip=`#if defined( USE_COLOR_ALPHA )
	varying vec4 vColor;
#elif defined( USE_COLOR )
	varying vec3 vColor;
#endif`,rp=`#if defined( USE_COLOR_ALPHA )
	varying vec4 vColor;
#elif defined( USE_COLOR ) || defined( USE_INSTANCING_COLOR ) || defined( USE_BATCHING_COLOR )
	varying vec3 vColor;
#endif`,sp=`#if defined( USE_COLOR_ALPHA )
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
#endif`,op=`#define PI 3.141592653589793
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
} // validated`,ap=`#ifdef ENVMAP_TYPE_CUBE_UV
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
#endif`,lp=`vec3 transformedNormal = objectNormal;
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
#endif`,cp=`#ifdef USE_DISPLACEMENTMAP
	uniform sampler2D displacementMap;
	uniform float displacementScale;
	uniform float displacementBias;
#endif`,up=`#ifdef USE_DISPLACEMENTMAP
	transformed += normalize( objectNormal ) * ( texture2D( displacementMap, vDisplacementMapUv ).x * displacementScale + displacementBias );
#endif`,hp=`#ifdef USE_EMISSIVEMAP
	vec4 emissiveColor = texture2D( emissiveMap, vEmissiveMapUv );
	#ifdef DECODE_VIDEO_TEXTURE_EMISSIVE
		emissiveColor = sRGBTransferEOTF( emissiveColor );
	#endif
	totalEmissiveRadiance *= emissiveColor.rgb;
#endif`,dp=`#ifdef USE_EMISSIVEMAP
	uniform sampler2D emissiveMap;
#endif`,fp="gl_FragColor = linearToOutputTexel( gl_FragColor );",pp=`vec4 LinearTransferOETF( in vec4 value ) {
	return value;
}
vec4 sRGBTransferEOTF( in vec4 value ) {
	return vec4( mix( pow( value.rgb * 0.9478672986 + vec3( 0.0521327014 ), vec3( 2.4 ) ), value.rgb * 0.0773993808, vec3( lessThanEqual( value.rgb, vec3( 0.04045 ) ) ) ), value.a );
}
vec4 sRGBTransferOETF( in vec4 value ) {
	return vec4( mix( pow( value.rgb, vec3( 0.41666 ) ) * 1.055 - vec3( 0.055 ), value.rgb * 12.92, vec3( lessThanEqual( value.rgb, vec3( 0.0031308 ) ) ) ), value.a );
}`,mp=`#ifdef USE_ENVMAP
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
#endif`,gp=`#ifdef USE_ENVMAP
	uniform float envMapIntensity;
	uniform float flipEnvMap;
	uniform mat3 envMapRotation;
	#ifdef ENVMAP_TYPE_CUBE
		uniform samplerCube envMap;
	#else
		uniform sampler2D envMap;
	#endif
	
#endif`,vp=`#ifdef USE_ENVMAP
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
#endif`,yp=`#ifdef USE_ENVMAP
	#if defined( USE_BUMPMAP ) || defined( USE_NORMALMAP ) || defined( PHONG ) || defined( LAMBERT )
		#define ENV_WORLDPOS
	#endif
	#ifdef ENV_WORLDPOS
		
		varying vec3 vWorldPosition;
	#else
		varying vec3 vReflect;
		uniform float refractionRatio;
	#endif
#endif`,_p=`#ifdef USE_ENVMAP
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
#endif`,xp=`#ifdef USE_FOG
	vFogDepth = - mvPosition.z;
#endif`,bp=`#ifdef USE_FOG
	varying float vFogDepth;
#endif`,Sp=`#ifdef USE_FOG
	#ifdef FOG_EXP2
		float fogFactor = 1.0 - exp( - fogDensity * fogDensity * vFogDepth * vFogDepth );
	#else
		float fogFactor = smoothstep( fogNear, fogFar, vFogDepth );
	#endif
	gl_FragColor.rgb = mix( gl_FragColor.rgb, fogColor, fogFactor );
#endif`,Mp=`#ifdef USE_FOG
	uniform vec3 fogColor;
	varying float vFogDepth;
	#ifdef FOG_EXP2
		uniform float fogDensity;
	#else
		uniform float fogNear;
		uniform float fogFar;
	#endif
#endif`,wp=`#ifdef USE_GRADIENTMAP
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
}`,Ep=`#ifdef USE_LIGHTMAP
	uniform sampler2D lightMap;
	uniform float lightMapIntensity;
#endif`,Tp=`LambertMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularStrength = specularStrength;`,Ap=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Lambert`,Cp=`uniform bool receiveShadow;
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
#endif`,Rp=`#ifdef USE_ENVMAP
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
#endif`,Pp=`ToonMaterial material;
material.diffuseColor = diffuseColor.rgb;`,Ip=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Toon`,Lp=`BlinnPhongMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularColor = specular;
material.specularShininess = shininess;
material.specularStrength = specularStrength;`,Dp=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_BlinnPhong`,Np=`PhysicalMaterial material;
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
#endif`,Up=`struct PhysicalMaterial {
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
}`,Fp=`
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
#endif`,Op=`#if defined( RE_IndirectDiffuse )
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
#endif`,kp=`#if defined( RE_IndirectDiffuse )
	RE_IndirectDiffuse( irradiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif
#if defined( RE_IndirectSpecular )
	RE_IndirectSpecular( radiance, iblIrradiance, clearcoatRadiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif`,Bp=`#if defined( USE_LOGARITHMIC_DEPTH_BUFFER )
	gl_FragDepth = vIsPerspective == 0.0 ? gl_FragCoord.z : log2( vFragDepth ) * logDepthBufFC * 0.5;
#endif`,zp=`#if defined( USE_LOGARITHMIC_DEPTH_BUFFER )
	uniform float logDepthBufFC;
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,Vp=`#ifdef USE_LOGARITHMIC_DEPTH_BUFFER
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,Hp=`#ifdef USE_LOGARITHMIC_DEPTH_BUFFER
	vFragDepth = 1.0 + gl_Position.w;
	vIsPerspective = float( isPerspectiveMatrix( projectionMatrix ) );
#endif`,Gp=`#ifdef USE_MAP
	vec4 sampledDiffuseColor = texture2D( map, vMapUv );
	#ifdef DECODE_VIDEO_TEXTURE
		sampledDiffuseColor = sRGBTransferEOTF( sampledDiffuseColor );
	#endif
	diffuseColor *= sampledDiffuseColor;
#endif`,Wp=`#ifdef USE_MAP
	uniform sampler2D map;
#endif`,jp=`#if defined( USE_MAP ) || defined( USE_ALPHAMAP )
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
#endif`,qp=`#if defined( USE_POINTS_UV )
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
#endif`,Xp=`float metalnessFactor = metalness;
#ifdef USE_METALNESSMAP
	vec4 texelMetalness = texture2D( metalnessMap, vMetalnessMapUv );
	metalnessFactor *= texelMetalness.b;
#endif`,Yp=`#ifdef USE_METALNESSMAP
	uniform sampler2D metalnessMap;
#endif`,Kp=`#ifdef USE_INSTANCING_MORPH
	float morphTargetInfluences[ MORPHTARGETS_COUNT ];
	float morphTargetBaseInfluence = texelFetch( morphTexture, ivec2( 0, gl_InstanceID ), 0 ).r;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		morphTargetInfluences[i] =  texelFetch( morphTexture, ivec2( i + 1, gl_InstanceID ), 0 ).r;
	}
#endif`,Jp=`#if defined( USE_MORPHCOLORS )
	vColor *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		#if defined( USE_COLOR_ALPHA )
			if ( morphTargetInfluences[ i ] != 0.0 ) vColor += getMorph( gl_VertexID, i, 2 ) * morphTargetInfluences[ i ];
		#elif defined( USE_COLOR )
			if ( morphTargetInfluences[ i ] != 0.0 ) vColor += getMorph( gl_VertexID, i, 2 ).rgb * morphTargetInfluences[ i ];
		#endif
	}
#endif`,Zp=`#ifdef USE_MORPHNORMALS
	objectNormal *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) objectNormal += getMorph( gl_VertexID, i, 1 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,$p=`#ifdef USE_MORPHTARGETS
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
#endif`,Qp=`#ifdef USE_MORPHTARGETS
	transformed *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) transformed += getMorph( gl_VertexID, i, 0 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,em=`float faceDirection = gl_FrontFacing ? 1.0 : - 1.0;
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
vec3 nonPerturbedNormal = normal;`,tm=`#ifdef USE_NORMALMAP_OBJECTSPACE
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
#endif`,nm=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,im=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,rm=`#ifndef FLAT_SHADED
	vNormal = normalize( transformedNormal );
	#ifdef USE_TANGENT
		vTangent = normalize( transformedTangent );
		vBitangent = normalize( cross( vNormal, vTangent ) * tangent.w );
	#endif
#endif`,sm=`#ifdef USE_NORMALMAP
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
#endif`,om=`#ifdef USE_CLEARCOAT
	vec3 clearcoatNormal = nonPerturbedNormal;
#endif`,am=`#ifdef USE_CLEARCOAT_NORMALMAP
	vec3 clearcoatMapN = texture2D( clearcoatNormalMap, vClearcoatNormalMapUv ).xyz * 2.0 - 1.0;
	clearcoatMapN.xy *= clearcoatNormalScale;
	clearcoatNormal = normalize( tbn2 * clearcoatMapN );
#endif`,lm=`#ifdef USE_CLEARCOATMAP
	uniform sampler2D clearcoatMap;
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	uniform sampler2D clearcoatNormalMap;
	uniform vec2 clearcoatNormalScale;
#endif
#ifdef USE_CLEARCOAT_ROUGHNESSMAP
	uniform sampler2D clearcoatRoughnessMap;
#endif`,cm=`#ifdef USE_IRIDESCENCEMAP
	uniform sampler2D iridescenceMap;
#endif
#ifdef USE_IRIDESCENCE_THICKNESSMAP
	uniform sampler2D iridescenceThicknessMap;
#endif`,um=`#ifdef OPAQUE
diffuseColor.a = 1.0;
#endif
#ifdef USE_TRANSMISSION
diffuseColor.a *= material.transmissionAlpha;
#endif
gl_FragColor = vec4( outgoingLight, diffuseColor.a );`,hm=`vec3 packNormalToRGB( const in vec3 normal ) {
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
}`,dm=`#ifdef PREMULTIPLIED_ALPHA
	gl_FragColor.rgb *= gl_FragColor.a;
#endif`,fm=`vec4 mvPosition = vec4( transformed, 1.0 );
#ifdef USE_BATCHING
	mvPosition = batchingMatrix * mvPosition;
#endif
#ifdef USE_INSTANCING
	mvPosition = instanceMatrix * mvPosition;
#endif
mvPosition = modelViewMatrix * mvPosition;
gl_Position = projectionMatrix * mvPosition;`,pm=`#ifdef DITHERING
	gl_FragColor.rgb = dithering( gl_FragColor.rgb );
#endif`,mm=`#ifdef DITHERING
	vec3 dithering( vec3 color ) {
		float grid_position = rand( gl_FragCoord.xy );
		vec3 dither_shift_RGB = vec3( 0.25 / 255.0, -0.25 / 255.0, 0.25 / 255.0 );
		dither_shift_RGB = mix( 2.0 * dither_shift_RGB, -2.0 * dither_shift_RGB, grid_position );
		return color + dither_shift_RGB;
	}
#endif`,gm=`float roughnessFactor = roughness;
#ifdef USE_ROUGHNESSMAP
	vec4 texelRoughness = texture2D( roughnessMap, vRoughnessMapUv );
	roughnessFactor *= texelRoughness.g;
#endif`,vm=`#ifdef USE_ROUGHNESSMAP
	uniform sampler2D roughnessMap;
#endif`,ym=`#if NUM_SPOT_LIGHT_COORDS > 0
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
#endif`,_m=`#if NUM_SPOT_LIGHT_COORDS > 0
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
#endif`,xm=`#if ( defined( USE_SHADOWMAP ) && ( NUM_DIR_LIGHT_SHADOWS > 0 || NUM_POINT_LIGHT_SHADOWS > 0 ) ) || ( NUM_SPOT_LIGHT_COORDS > 0 )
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
#endif`,bm=`float getShadowMask() {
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
}`,Sm=`#ifdef USE_SKINNING
	mat4 boneMatX = getBoneMatrix( skinIndex.x );
	mat4 boneMatY = getBoneMatrix( skinIndex.y );
	mat4 boneMatZ = getBoneMatrix( skinIndex.z );
	mat4 boneMatW = getBoneMatrix( skinIndex.w );
#endif`,Mm=`#ifdef USE_SKINNING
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
#endif`,wm=`#ifdef USE_SKINNING
	vec4 skinVertex = bindMatrix * vec4( transformed, 1.0 );
	vec4 skinned = vec4( 0.0 );
	skinned += boneMatX * skinVertex * skinWeight.x;
	skinned += boneMatY * skinVertex * skinWeight.y;
	skinned += boneMatZ * skinVertex * skinWeight.z;
	skinned += boneMatW * skinVertex * skinWeight.w;
	transformed = ( bindMatrixInverse * skinned ).xyz;
#endif`,Em=`#ifdef USE_SKINNING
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
#endif`,Tm=`float specularStrength;
#ifdef USE_SPECULARMAP
	vec4 texelSpecular = texture2D( specularMap, vSpecularMapUv );
	specularStrength = texelSpecular.r;
#else
	specularStrength = 1.0;
#endif`,Am=`#ifdef USE_SPECULARMAP
	uniform sampler2D specularMap;
#endif`,Cm=`#if defined( TONE_MAPPING )
	gl_FragColor.rgb = toneMapping( gl_FragColor.rgb );
#endif`,Rm=`#ifndef saturate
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
vec3 CustomToneMapping( vec3 color ) { return color; }`,Pm=`#ifdef USE_TRANSMISSION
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
#endif`,Im=`#ifdef USE_TRANSMISSION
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
#endif`,Lm=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,Dm=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,Nm=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,Um=`#if defined( USE_ENVMAP ) || defined( DISTANCE ) || defined ( USE_SHADOWMAP ) || defined ( USE_TRANSMISSION ) || NUM_SPOT_LIGHT_COORDS > 0
	vec4 worldPosition = vec4( transformed, 1.0 );
	#ifdef USE_BATCHING
		worldPosition = batchingMatrix * worldPosition;
	#endif
	#ifdef USE_INSTANCING
		worldPosition = instanceMatrix * worldPosition;
	#endif
	worldPosition = modelMatrix * worldPosition;
#endif`,Fm=`varying vec2 vUv;
uniform mat3 uvTransform;
void main() {
	vUv = ( uvTransform * vec3( uv, 1 ) ).xy;
	gl_Position = vec4( position.xy, 1.0, 1.0 );
}`,Om=`uniform sampler2D t2D;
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
}`,km=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,Bm=`#ifdef ENVMAP_TYPE_CUBE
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
}`,zm=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,Vm=`uniform samplerCube tCube;
uniform float tFlip;
uniform float opacity;
varying vec3 vWorldDirection;
void main() {
	vec4 texColor = textureCube( tCube, vec3( tFlip * vWorldDirection.x, vWorldDirection.yz ) );
	gl_FragColor = texColor;
	gl_FragColor.a *= opacity;
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,Hm=`#include <common>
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
}`,Gm=`#if DEPTH_PACKING == 3200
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
}`,Wm=`#define DISTANCE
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
}`,jm=`#define DISTANCE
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
}`,qm=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
}`,Xm=`uniform sampler2D tEquirect;
varying vec3 vWorldDirection;
#include <common>
void main() {
	vec3 direction = normalize( vWorldDirection );
	vec2 sampleUV = equirectUv( direction );
	gl_FragColor = texture2D( tEquirect, sampleUV );
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,Ym=`uniform float scale;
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
}`,Km=`uniform vec3 diffuse;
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
}`,Jm=`#include <common>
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
}`,Zm=`uniform vec3 diffuse;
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
}`,$m=`#define LAMBERT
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
}`,Qm=`#define LAMBERT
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
}`,eg=`#define MATCAP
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
}`,tg=`#define MATCAP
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
}`,ng=`#define NORMAL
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
}`,ig=`#define NORMAL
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
}`,rg=`#define PHONG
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
}`,sg=`#define PHONG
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
}`,og=`#define STANDARD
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
}`,ag=`#define STANDARD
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
}`,lg=`#define TOON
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
}`,cg=`#define TOON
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
}`,ug=`uniform float size;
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
}`,hg=`uniform vec3 diffuse;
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
}`,dg=`#include <common>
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
}`,fg=`uniform vec3 color;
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
}`,pg=`uniform float rotation;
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
}`,mg=`uniform vec3 diffuse;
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
}`,Ye={alphahash_fragment:Of,alphahash_pars_fragment:kf,alphamap_fragment:Bf,alphamap_pars_fragment:zf,alphatest_fragment:Vf,alphatest_pars_fragment:Hf,aomap_fragment:Gf,aomap_pars_fragment:Wf,batching_pars_vertex:jf,batching_vertex:qf,begin_vertex:Xf,beginnormal_vertex:Yf,bsdfs:Kf,iridescence_fragment:Jf,bumpmap_pars_fragment:Zf,clipping_planes_fragment:$f,clipping_planes_pars_fragment:Qf,clipping_planes_pars_vertex:ep,clipping_planes_vertex:tp,color_fragment:np,color_pars_fragment:ip,color_pars_vertex:rp,color_vertex:sp,common:op,cube_uv_reflection_fragment:ap,defaultnormal_vertex:lp,displacementmap_pars_vertex:cp,displacementmap_vertex:up,emissivemap_fragment:hp,emissivemap_pars_fragment:dp,colorspace_fragment:fp,colorspace_pars_fragment:pp,envmap_fragment:mp,envmap_common_pars_fragment:gp,envmap_pars_fragment:vp,envmap_pars_vertex:yp,envmap_physical_pars_fragment:Rp,envmap_vertex:_p,fog_vertex:xp,fog_pars_vertex:bp,fog_fragment:Sp,fog_pars_fragment:Mp,gradientmap_pars_fragment:wp,lightmap_pars_fragment:Ep,lights_lambert_fragment:Tp,lights_lambert_pars_fragment:Ap,lights_pars_begin:Cp,lights_toon_fragment:Pp,lights_toon_pars_fragment:Ip,lights_phong_fragment:Lp,lights_phong_pars_fragment:Dp,lights_physical_fragment:Np,lights_physical_pars_fragment:Up,lights_fragment_begin:Fp,lights_fragment_maps:Op,lights_fragment_end:kp,logdepthbuf_fragment:Bp,logdepthbuf_pars_fragment:zp,logdepthbuf_pars_vertex:Vp,logdepthbuf_vertex:Hp,map_fragment:Gp,map_pars_fragment:Wp,map_particle_fragment:jp,map_particle_pars_fragment:qp,metalnessmap_fragment:Xp,metalnessmap_pars_fragment:Yp,morphinstance_vertex:Kp,morphcolor_vertex:Jp,morphnormal_vertex:Zp,morphtarget_pars_vertex:$p,morphtarget_vertex:Qp,normal_fragment_begin:em,normal_fragment_maps:tm,normal_pars_fragment:nm,normal_pars_vertex:im,normal_vertex:rm,normalmap_pars_fragment:sm,clearcoat_normal_fragment_begin:om,clearcoat_normal_fragment_maps:am,clearcoat_pars_fragment:lm,iridescence_pars_fragment:cm,opaque_fragment:um,packing:hm,premultiplied_alpha_fragment:dm,project_vertex:fm,dithering_fragment:pm,dithering_pars_fragment:mm,roughnessmap_fragment:gm,roughnessmap_pars_fragment:vm,shadowmap_pars_fragment:ym,shadowmap_pars_vertex:_m,shadowmap_vertex:xm,shadowmask_pars_fragment:bm,skinbase_vertex:Sm,skinning_pars_vertex:Mm,skinning_vertex:wm,skinnormal_vertex:Em,specularmap_fragment:Tm,specularmap_pars_fragment:Am,tonemapping_fragment:Cm,tonemapping_pars_fragment:Rm,transmission_fragment:Pm,transmission_pars_fragment:Im,uv_pars_fragment:Lm,uv_pars_vertex:Dm,uv_vertex:Nm,worldpos_vertex:Um,background_vert:Fm,background_frag:Om,backgroundCube_vert:km,backgroundCube_frag:Bm,cube_vert:zm,cube_frag:Vm,depth_vert:Hm,depth_frag:Gm,distanceRGBA_vert:Wm,distanceRGBA_frag:jm,equirect_vert:qm,equirect_frag:Xm,linedashed_vert:Ym,linedashed_frag:Km,meshbasic_vert:Jm,meshbasic_frag:Zm,meshlambert_vert:$m,meshlambert_frag:Qm,meshmatcap_vert:eg,meshmatcap_frag:tg,meshnormal_vert:ng,meshnormal_frag:ig,meshphong_vert:rg,meshphong_frag:sg,meshphysical_vert:og,meshphysical_frag:ag,meshtoon_vert:lg,meshtoon_frag:cg,points_vert:ug,points_frag:hg,shadow_vert:dg,shadow_frag:fg,sprite_vert:pg,sprite_frag:mg},ye={common:{diffuse:{value:new Xe(16777215)},opacity:{value:1},map:{value:null},mapTransform:{value:new je},alphaMap:{value:null},alphaMapTransform:{value:new je},alphaTest:{value:0}},specularmap:{specularMap:{value:null},specularMapTransform:{value:new je}},envmap:{envMap:{value:null},envMapRotation:{value:new je},flipEnvMap:{value:-1},reflectivity:{value:1},ior:{value:1.5},refractionRatio:{value:.98}},aomap:{aoMap:{value:null},aoMapIntensity:{value:1},aoMapTransform:{value:new je}},lightmap:{lightMap:{value:null},lightMapIntensity:{value:1},lightMapTransform:{value:new je}},bumpmap:{bumpMap:{value:null},bumpMapTransform:{value:new je},bumpScale:{value:1}},normalmap:{normalMap:{value:null},normalMapTransform:{value:new je},normalScale:{value:new it(1,1)}},displacementmap:{displacementMap:{value:null},displacementMapTransform:{value:new je},displacementScale:{value:1},displacementBias:{value:0}},emissivemap:{emissiveMap:{value:null},emissiveMapTransform:{value:new je}},metalnessmap:{metalnessMap:{value:null},metalnessMapTransform:{value:new je}},roughnessmap:{roughnessMap:{value:null},roughnessMapTransform:{value:new je}},gradientmap:{gradientMap:{value:null}},fog:{fogDensity:{value:25e-5},fogNear:{value:1},fogFar:{value:2e3},fogColor:{value:new Xe(16777215)}},lights:{ambientLightColor:{value:[]},lightProbe:{value:[]},directionalLights:{value:[],properties:{direction:{},color:{}}},directionalLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},directionalShadowMap:{value:[]},directionalShadowMatrix:{value:[]},spotLights:{value:[],properties:{color:{},position:{},direction:{},distance:{},coneCos:{},penumbraCos:{},decay:{}}},spotLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},spotLightMap:{value:[]},spotShadowMap:{value:[]},spotLightMatrix:{value:[]},pointLights:{value:[],properties:{color:{},position:{},decay:{},distance:{}}},pointLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{},shadowCameraNear:{},shadowCameraFar:{}}},pointShadowMap:{value:[]},pointShadowMatrix:{value:[]},hemisphereLights:{value:[],properties:{direction:{},skyColor:{},groundColor:{}}},rectAreaLights:{value:[],properties:{color:{},position:{},width:{},height:{}}},ltc_1:{value:null},ltc_2:{value:null}},points:{diffuse:{value:new Xe(16777215)},opacity:{value:1},size:{value:1},scale:{value:1},map:{value:null},alphaMap:{value:null},alphaMapTransform:{value:new je},alphaTest:{value:0},uvTransform:{value:new je}},sprite:{diffuse:{value:new Xe(16777215)},opacity:{value:1},center:{value:new it(.5,.5)},rotation:{value:0},map:{value:null},mapTransform:{value:new je},alphaMap:{value:null},alphaMapTransform:{value:new je},alphaTest:{value:0}}},xn={basic:{uniforms:Rt([ye.common,ye.specularmap,ye.envmap,ye.aomap,ye.lightmap,ye.fog]),vertexShader:Ye.meshbasic_vert,fragmentShader:Ye.meshbasic_frag},lambert:{uniforms:Rt([ye.common,ye.specularmap,ye.envmap,ye.aomap,ye.lightmap,ye.emissivemap,ye.bumpmap,ye.normalmap,ye.displacementmap,ye.fog,ye.lights,{emissive:{value:new Xe(0)}}]),vertexShader:Ye.meshlambert_vert,fragmentShader:Ye.meshlambert_frag},phong:{uniforms:Rt([ye.common,ye.specularmap,ye.envmap,ye.aomap,ye.lightmap,ye.emissivemap,ye.bumpmap,ye.normalmap,ye.displacementmap,ye.fog,ye.lights,{emissive:{value:new Xe(0)},specular:{value:new Xe(1118481)},shininess:{value:30}}]),vertexShader:Ye.meshphong_vert,fragmentShader:Ye.meshphong_frag},standard:{uniforms:Rt([ye.common,ye.envmap,ye.aomap,ye.lightmap,ye.emissivemap,ye.bumpmap,ye.normalmap,ye.displacementmap,ye.roughnessmap,ye.metalnessmap,ye.fog,ye.lights,{emissive:{value:new Xe(0)},roughness:{value:1},metalness:{value:0},envMapIntensity:{value:1}}]),vertexShader:Ye.meshphysical_vert,fragmentShader:Ye.meshphysical_frag},toon:{uniforms:Rt([ye.common,ye.aomap,ye.lightmap,ye.emissivemap,ye.bumpmap,ye.normalmap,ye.displacementmap,ye.gradientmap,ye.fog,ye.lights,{emissive:{value:new Xe(0)}}]),vertexShader:Ye.meshtoon_vert,fragmentShader:Ye.meshtoon_frag},matcap:{uniforms:Rt([ye.common,ye.bumpmap,ye.normalmap,ye.displacementmap,ye.fog,{matcap:{value:null}}]),vertexShader:Ye.meshmatcap_vert,fragmentShader:Ye.meshmatcap_frag},points:{uniforms:Rt([ye.points,ye.fog]),vertexShader:Ye.points_vert,fragmentShader:Ye.points_frag},dashed:{uniforms:Rt([ye.common,ye.fog,{scale:{value:1},dashSize:{value:1},totalSize:{value:2}}]),vertexShader:Ye.linedashed_vert,fragmentShader:Ye.linedashed_frag},depth:{uniforms:Rt([ye.common,ye.displacementmap]),vertexShader:Ye.depth_vert,fragmentShader:Ye.depth_frag},normal:{uniforms:Rt([ye.common,ye.bumpmap,ye.normalmap,ye.displacementmap,{opacity:{value:1}}]),vertexShader:Ye.meshnormal_vert,fragmentShader:Ye.meshnormal_frag},sprite:{uniforms:Rt([ye.sprite,ye.fog]),vertexShader:Ye.sprite_vert,fragmentShader:Ye.sprite_frag},background:{uniforms:{uvTransform:{value:new je},t2D:{value:null},backgroundIntensity:{value:1}},vertexShader:Ye.background_vert,fragmentShader:Ye.background_frag},backgroundCube:{uniforms:{envMap:{value:null},flipEnvMap:{value:-1},backgroundBlurriness:{value:0},backgroundIntensity:{value:1},backgroundRotation:{value:new je}},vertexShader:Ye.backgroundCube_vert,fragmentShader:Ye.backgroundCube_frag},cube:{uniforms:{tCube:{value:null},tFlip:{value:-1},opacity:{value:1}},vertexShader:Ye.cube_vert,fragmentShader:Ye.cube_frag},equirect:{uniforms:{tEquirect:{value:null}},vertexShader:Ye.equirect_vert,fragmentShader:Ye.equirect_frag},distanceRGBA:{uniforms:Rt([ye.common,ye.displacementmap,{referencePosition:{value:new V},nearDistance:{value:1},farDistance:{value:1e3}}]),vertexShader:Ye.distanceRGBA_vert,fragmentShader:Ye.distanceRGBA_frag},shadow:{uniforms:Rt([ye.lights,ye.fog,{color:{value:new Xe(0)},opacity:{value:1}}]),vertexShader:Ye.shadow_vert,fragmentShader:Ye.shadow_frag}};xn.physical={uniforms:Rt([xn.standard.uniforms,{clearcoat:{value:0},clearcoatMap:{value:null},clearcoatMapTransform:{value:new je},clearcoatNormalMap:{value:null},clearcoatNormalMapTransform:{value:new je},clearcoatNormalScale:{value:new it(1,1)},clearcoatRoughness:{value:0},clearcoatRoughnessMap:{value:null},clearcoatRoughnessMapTransform:{value:new je},dispersion:{value:0},iridescence:{value:0},iridescenceMap:{value:null},iridescenceMapTransform:{value:new je},iridescenceIOR:{value:1.3},iridescenceThicknessMinimum:{value:100},iridescenceThicknessMaximum:{value:400},iridescenceThicknessMap:{value:null},iridescenceThicknessMapTransform:{value:new je},sheen:{value:0},sheenColor:{value:new Xe(0)},sheenColorMap:{value:null},sheenColorMapTransform:{value:new je},sheenRoughness:{value:1},sheenRoughnessMap:{value:null},sheenRoughnessMapTransform:{value:new je},transmission:{value:0},transmissionMap:{value:null},transmissionMapTransform:{value:new je},transmissionSamplerSize:{value:new it},transmissionSamplerMap:{value:null},thickness:{value:0},thicknessMap:{value:null},thicknessMapTransform:{value:new je},attenuationDistance:{value:0},attenuationColor:{value:new Xe(0)},specularColor:{value:new Xe(1,1,1)},specularColorMap:{value:null},specularColorMapTransform:{value:new je},specularIntensity:{value:1},specularIntensityMap:{value:null},specularIntensityMapTransform:{value:new je},anisotropyVector:{value:new it},anisotropyMap:{value:null},anisotropyMapTransform:{value:new je}}]),vertexShader:Ye.meshphysical_vert,fragmentShader:Ye.meshphysical_frag};var ca={r:0,b:0,g:0},Ti=new gn,gg=new yt;function vg(n,e,t,i,r,s,o){let l=new Xe(0),c=s===!0?0:1,a,u,h=null,d=0,m=null;function g(M){let _=M.isScene===!0?M.background:null;return _&&_.isTexture&&(_=(M.backgroundBlurriness>0?t:e).get(_)),_}function v(M){let _=!1,T=g(M);T===null?f(l,c):T&&T.isColor&&(f(T,1),_=!0);let A=n.xr.getEnvironmentBlendMode();A==="additive"?i.buffers.color.setClear(0,0,0,1,o):A==="alpha-blend"&&i.buffers.color.setClear(0,0,0,0,o),(n.autoClear||_)&&(i.buffers.depth.setTest(!0),i.buffers.depth.setMask(!0),i.buffers.color.setMask(!0),n.clear(n.autoClearColor,n.autoClearDepth,n.autoClearStencil))}function p(M,_){let T=g(_);T&&(T.isCubeTexture||T.mapping===Jr)?(u===void 0&&(u=new Dt(new tr(1,1,1),new hn({name:"BackgroundCubeMaterial",uniforms:Ei(xn.backgroundCube.uniforms),vertexShader:xn.backgroundCube.vertexShader,fragmentShader:xn.backgroundCube.fragmentShader,side:Nt,depthTest:!1,depthWrite:!1,fog:!1,allowOverride:!1})),u.geometry.deleteAttribute("normal"),u.geometry.deleteAttribute("uv"),u.onBeforeRender=function(A,C,I){this.matrixWorld.copyPosition(I.matrixWorld)},Object.defineProperty(u.material,"envMap",{get:function(){return this.uniforms.envMap.value}}),r.update(u)),Ti.copy(_.backgroundRotation),Ti.x*=-1,Ti.y*=-1,Ti.z*=-1,T.isCubeTexture&&T.isRenderTargetTexture===!1&&(Ti.y*=-1,Ti.z*=-1),u.material.uniforms.envMap.value=T,u.material.uniforms.flipEnvMap.value=T.isCubeTexture&&T.isRenderTargetTexture===!1?-1:1,u.material.uniforms.backgroundBlurriness.value=_.backgroundBlurriness,u.material.uniforms.backgroundIntensity.value=_.backgroundIntensity,u.material.uniforms.backgroundRotation.value.setFromMatrix4(gg.makeRotationFromEuler(Ti)),u.material.toneMapped=$e.getTransfer(T.colorSpace)!==nt,(h!==T||d!==T.version||m!==n.toneMapping)&&(u.material.needsUpdate=!0,h=T,d=T.version,m=n.toneMapping),u.layers.enableAll(),M.unshift(u,u.geometry,u.material,0,0,null)):T&&T.isTexture&&(a===void 0&&(a=new Dt(new Yr(2,2),new hn({name:"BackgroundMaterial",uniforms:Ei(xn.background.uniforms),vertexShader:xn.background.vertexShader,fragmentShader:xn.background.fragmentShader,side:Dn,depthTest:!1,depthWrite:!1,fog:!1,allowOverride:!1})),a.geometry.deleteAttribute("normal"),Object.defineProperty(a.material,"map",{get:function(){return this.uniforms.t2D.value}}),r.update(a)),a.material.uniforms.t2D.value=T,a.material.uniforms.backgroundIntensity.value=_.backgroundIntensity,a.material.toneMapped=$e.getTransfer(T.colorSpace)!==nt,T.matrixAutoUpdate===!0&&T.updateMatrix(),a.material.uniforms.uvTransform.value.copy(T.matrix),(h!==T||d!==T.version||m!==n.toneMapping)&&(a.material.needsUpdate=!0,h=T,d=T.version,m=n.toneMapping),a.layers.enableAll(),M.unshift(a,a.geometry,a.material,0,0,null))}function f(M,_){M.getRGB(ca,Ll(n)),i.buffers.color.setClear(ca.r,ca.g,ca.b,_,o)}function y(){u!==void 0&&(u.geometry.dispose(),u.material.dispose(),u=void 0),a!==void 0&&(a.geometry.dispose(),a.material.dispose(),a=void 0)}return{getClearColor:function(){return l},setClearColor:function(M,_=1){l.set(M),c=_,f(l,c)},getClearAlpha:function(){return c},setClearAlpha:function(M){c=M,f(l,c)},render:v,addToRenderList:p,dispose:y}}function yg(n,e){let t=n.getParameter(n.MAX_VERTEX_ATTRIBS),i={},r=d(null),s=r,o=!1;function l(b,P,F,k,H){let O=!1,W=h(k,F,P);s!==W&&(s=W,a(s.object)),O=m(b,k,F,H),O&&g(b,k,F,H),H!==null&&e.update(H,n.ELEMENT_ARRAY_BUFFER),(O||o)&&(o=!1,_(b,P,F,k),H!==null&&n.bindBuffer(n.ELEMENT_ARRAY_BUFFER,e.get(H).buffer))}function c(){return n.createVertexArray()}function a(b){return n.bindVertexArray(b)}function u(b){return n.deleteVertexArray(b)}function h(b,P,F){let k=F.wireframe===!0,H=i[b.id];H===void 0&&(H={},i[b.id]=H);let O=H[P.id];O===void 0&&(O={},H[P.id]=O);let W=O[k];return W===void 0&&(W=d(c()),O[k]=W),W}function d(b){let P=[],F=[],k=[];for(let H=0;H<t;H++)P[H]=0,F[H]=0,k[H]=0;return{geometry:null,program:null,wireframe:!1,newAttributes:P,enabledAttributes:F,attributeDivisors:k,object:b,attributes:{},index:null}}function m(b,P,F,k){let H=s.attributes,O=P.attributes,W=0,$=F.getAttributes();for(let z in $)if($[z].location>=0){let ge=H[z],q=O[z];if(q===void 0&&(z==="instanceMatrix"&&b.instanceMatrix&&(q=b.instanceMatrix),z==="instanceColor"&&b.instanceColor&&(q=b.instanceColor)),ge===void 0||ge.attribute!==q||q&&ge.data!==q.data)return!0;W++}return s.attributesNum!==W||s.index!==k}function g(b,P,F,k){let H={},O=P.attributes,W=0,$=F.getAttributes();for(let z in $)if($[z].location>=0){let ge=O[z];ge===void 0&&(z==="instanceMatrix"&&b.instanceMatrix&&(ge=b.instanceMatrix),z==="instanceColor"&&b.instanceColor&&(ge=b.instanceColor));let q={};q.attribute=ge,ge&&ge.data&&(q.data=ge.data),H[z]=q,W++}s.attributes=H,s.attributesNum=W,s.index=k}function v(){let b=s.newAttributes;for(let P=0,F=b.length;P<F;P++)b[P]=0}function p(b){f(b,0)}function f(b,P){let F=s.newAttributes,k=s.enabledAttributes,H=s.attributeDivisors;F[b]=1,k[b]===0&&(n.enableVertexAttribArray(b),k[b]=1),H[b]!==P&&(n.vertexAttribDivisor(b,P),H[b]=P)}function y(){let b=s.newAttributes,P=s.enabledAttributes;for(let F=0,k=P.length;F<k;F++)P[F]!==b[F]&&(n.disableVertexAttribArray(F),P[F]=0)}function M(b,P,F,k,H,O,W){W===!0?n.vertexAttribIPointer(b,P,F,H,O):n.vertexAttribPointer(b,P,F,k,H,O)}function _(b,P,F,k){v();let H=k.attributes,O=F.getAttributes(),W=P.defaultAttributeValues;for(let $ in O){let z=O[$];if(z.location>=0){let ie=H[$];if(ie===void 0&&($==="instanceMatrix"&&b.instanceMatrix&&(ie=b.instanceMatrix),$==="instanceColor"&&b.instanceColor&&(ie=b.instanceColor)),ie!==void 0){let ge=ie.normalized,q=ie.itemSize,oe=e.get(ie);if(oe===void 0)continue;let de=oe.buffer,le=oe.type,he=oe.bytesPerElement,B=le===n.INT||le===n.UNSIGNED_INT||ie.gpuType===Ro;if(ie.isInterleavedBufferAttribute){let X=ie.data,fe=X.stride,we=ie.offset;if(X.isInstancedInterleavedBuffer){for(let Se=0;Se<z.locationSize;Se++)f(z.location+Se,X.meshPerAttribute);b.isInstancedMesh!==!0&&k._maxInstanceCount===void 0&&(k._maxInstanceCount=X.meshPerAttribute*X.count)}else for(let Se=0;Se<z.locationSize;Se++)p(z.location+Se);n.bindBuffer(n.ARRAY_BUFFER,de);for(let Se=0;Se<z.locationSize;Se++)M(z.location+Se,q/z.locationSize,le,ge,fe*he,(we+q/z.locationSize*Se)*he,B)}else{if(ie.isInstancedBufferAttribute){for(let X=0;X<z.locationSize;X++)f(z.location+X,ie.meshPerAttribute);b.isInstancedMesh!==!0&&k._maxInstanceCount===void 0&&(k._maxInstanceCount=ie.meshPerAttribute*ie.count)}else for(let X=0;X<z.locationSize;X++)p(z.location+X);n.bindBuffer(n.ARRAY_BUFFER,de);for(let X=0;X<z.locationSize;X++)M(z.location+X,q/z.locationSize,le,ge,q*he,q/z.locationSize*X*he,B)}}else if(W!==void 0){let ge=W[$];if(ge!==void 0)switch(ge.length){case 2:n.vertexAttrib2fv(z.location,ge);break;case 3:n.vertexAttrib3fv(z.location,ge);break;case 4:n.vertexAttrib4fv(z.location,ge);break;default:n.vertexAttrib1fv(z.location,ge)}}}}y()}function T(){I();for(let b in i){let P=i[b];for(let F in P){let k=P[F];for(let H in k)u(k[H].object),delete k[H];delete P[F]}delete i[b]}}function A(b){if(i[b.id]===void 0)return;let P=i[b.id];for(let F in P){let k=P[F];for(let H in k)u(k[H].object),delete k[H];delete P[F]}delete i[b.id]}function C(b){for(let P in i){let F=i[P];if(F[b.id]===void 0)continue;let k=F[b.id];for(let H in k)u(k[H].object),delete k[H];delete F[b.id]}}function I(){S(),o=!0,s!==r&&(s=r,a(s.object))}function S(){r.geometry=null,r.program=null,r.wireframe=!1}return{setup:l,reset:I,resetDefaultState:S,dispose:T,releaseStatesOfGeometry:A,releaseStatesOfProgram:C,initAttributes:v,enableAttribute:p,disableUnusedAttributes:y}}function _g(n,e,t){let i;function r(a){i=a}function s(a,u){n.drawArrays(i,a,u),t.update(u,i,1)}function o(a,u,h){h!==0&&(n.drawArraysInstanced(i,a,u,h),t.update(u,i,h))}function l(a,u,h){if(h===0)return;e.get("WEBGL_multi_draw").multiDrawArraysWEBGL(i,a,0,u,0,h);let m=0;for(let g=0;g<h;g++)m+=u[g];t.update(m,i,1)}function c(a,u,h,d){if(h===0)return;let m=e.get("WEBGL_multi_draw");if(m===null)for(let g=0;g<a.length;g++)o(a[g],u[g],d[g]);else{m.multiDrawArraysInstancedWEBGL(i,a,0,u,0,d,0,h);let g=0;for(let v=0;v<h;v++)g+=u[v]*d[v];t.update(g,i,1)}}this.setMode=r,this.render=s,this.renderInstances=o,this.renderMultiDraw=l,this.renderMultiDrawInstances=c}function xg(n,e,t,i){let r;function s(){if(r!==void 0)return r;if(e.has("EXT_texture_filter_anisotropic")===!0){let C=e.get("EXT_texture_filter_anisotropic");r=n.getParameter(C.MAX_TEXTURE_MAX_ANISOTROPY_EXT)}else r=0;return r}function o(C){return!(C!==tn&&i.convert(C)!==n.getParameter(n.IMPLEMENTATION_COLOR_READ_FORMAT))}function l(C){let I=C===sr&&(e.has("EXT_color_buffer_half_float")||e.has("EXT_color_buffer_float"));return!(C!==yn&&i.convert(C)!==n.getParameter(n.IMPLEMENTATION_COLOR_READ_TYPE)&&C!==_n&&!I)}function c(C){if(C==="highp"){if(n.getShaderPrecisionFormat(n.VERTEX_SHADER,n.HIGH_FLOAT).precision>0&&n.getShaderPrecisionFormat(n.FRAGMENT_SHADER,n.HIGH_FLOAT).precision>0)return"highp";C="mediump"}return C==="mediump"&&n.getShaderPrecisionFormat(n.VERTEX_SHADER,n.MEDIUM_FLOAT).precision>0&&n.getShaderPrecisionFormat(n.FRAGMENT_SHADER,n.MEDIUM_FLOAT).precision>0?"mediump":"lowp"}let a=t.precision!==void 0?t.precision:"highp",u=c(a);u!==a&&(console.warn("THREE.WebGLRenderer:",a,"not supported, using",u,"instead."),a=u);let h=t.logarithmicDepthBuffer===!0,d=t.reversedDepthBuffer===!0&&e.has("EXT_clip_control"),m=n.getParameter(n.MAX_TEXTURE_IMAGE_UNITS),g=n.getParameter(n.MAX_VERTEX_TEXTURE_IMAGE_UNITS),v=n.getParameter(n.MAX_TEXTURE_SIZE),p=n.getParameter(n.MAX_CUBE_MAP_TEXTURE_SIZE),f=n.getParameter(n.MAX_VERTEX_ATTRIBS),y=n.getParameter(n.MAX_VERTEX_UNIFORM_VECTORS),M=n.getParameter(n.MAX_VARYING_VECTORS),_=n.getParameter(n.MAX_FRAGMENT_UNIFORM_VECTORS),T=g>0,A=n.getParameter(n.MAX_SAMPLES);return{isWebGL2:!0,getMaxAnisotropy:s,getMaxPrecision:c,textureFormatReadable:o,textureTypeReadable:l,precision:a,logarithmicDepthBuffer:h,reversedDepthBuffer:d,maxTextures:m,maxVertexTextures:g,maxTextureSize:v,maxCubemapSize:p,maxAttributes:f,maxVertexUniforms:y,maxVaryings:M,maxFragmentUniforms:_,vertexTextures:T,maxSamples:A}}function bg(n){let e=this,t=null,i=0,r=!1,s=!1,o=new pn,l=new je,c={value:null,needsUpdate:!1};this.uniform=c,this.numPlanes=0,this.numIntersection=0,this.init=function(h,d){let m=h.length!==0||d||i!==0||r;return r=d,i=h.length,m},this.beginShadows=function(){s=!0,u(null)},this.endShadows=function(){s=!1},this.setGlobalState=function(h,d){t=u(h,d,0)},this.setState=function(h,d,m){let g=h.clippingPlanes,v=h.clipIntersection,p=h.clipShadows,f=n.get(h);if(!r||g===null||g.length===0||s&&!p)s?u(null):a();else{let y=s?0:i,M=y*4,_=f.clippingState||null;c.value=_,_=u(g,d,M,m);for(let T=0;T!==M;++T)_[T]=t[T];f.clippingState=_,this.numIntersection=v?this.numPlanes:0,this.numPlanes+=y}};function a(){c.value!==t&&(c.value=t,c.needsUpdate=i>0),e.numPlanes=i,e.numIntersection=0}function u(h,d,m,g){let v=h!==null?h.length:0,p=null;if(v!==0){if(p=c.value,g!==!0||p===null){let f=m+v*4,y=d.matrixWorldInverse;l.getNormalMatrix(y),(p===null||p.length<f)&&(p=new Float32Array(f));for(let M=0,_=m;M!==v;++M,_+=4)o.copy(h[M]).applyMatrix4(y,l),o.normal.toArray(p,_),p[_+3]=o.constant}c.value=p,c.needsUpdate=!0}return e.numPlanes=v,e.numIntersection=0,p}}function Sg(n){let e=new WeakMap;function t(o,l){return l===To?o.mapping=Mi:l===Ao&&(o.mapping=wi),o}function i(o){if(o&&o.isTexture){let l=o.mapping;if(l===To||l===Ao)if(e.has(o)){let c=e.get(o).texture;return t(c,o.mapping)}else{let c=o.image;if(c&&c.height>0){let a=new to(c.height);return a.fromEquirectangularTexture(n,o),e.set(o,a),o.addEventListener("dispose",r),t(a.texture,o.mapping)}else return null}}return o}function r(o){let l=o.target;l.removeEventListener("dispose",r);let c=e.get(l);c!==void 0&&(e.delete(l),c.dispose())}function s(){e=new WeakMap}return{get:i,dispose:s}}var cr=4,ih=[.125,.215,.35,.446,.526,.582],Ri=20,Fl=new vo,rh=new Xe,Ol=null,kl=0,Bl=0,zl=!1,Ci=(1+Math.sqrt(5))/2,lr=1/Ci,sh=[new V(-Ci,lr,0),new V(Ci,lr,0),new V(-lr,0,Ci),new V(lr,0,Ci),new V(0,Ci,-lr),new V(0,Ci,lr),new V(-1,1,-1),new V(1,1,-1),new V(-1,1,1),new V(1,1,1)],Mg=new V,da=class{constructor(e){this._renderer=e,this._pingPongRenderTarget=null,this._lodMax=0,this._cubeSize=0,this._lodPlanes=[],this._sizeLods=[],this._sigmas=[],this._blurMaterial=null,this._cubemapMaterial=null,this._equirectMaterial=null,this._compileMaterial(this._blurMaterial)}fromScene(e,t=0,i=.1,r=100,s={}){let{size:o=256,position:l=Mg}=s;Ol=this._renderer.getRenderTarget(),kl=this._renderer.getActiveCubeFace(),Bl=this._renderer.getActiveMipmapLevel(),zl=this._renderer.xr.enabled,this._renderer.xr.enabled=!1,this._setSize(o);let c=this._allocateTargets();return c.depthBuffer=!0,this._sceneToCubeUV(e,i,r,c,l),t>0&&this._blur(c,0,0,t),this._applyPMREM(c),this._cleanup(c),c}fromEquirectangular(e,t=null){return this._fromTexture(e,t)}fromCubemap(e,t=null){return this._fromTexture(e,t)}compileCubemapShader(){this._cubemapMaterial===null&&(this._cubemapMaterial=lh(),this._compileMaterial(this._cubemapMaterial))}compileEquirectangularShader(){this._equirectMaterial===null&&(this._equirectMaterial=ah(),this._compileMaterial(this._equirectMaterial))}dispose(){this._dispose(),this._cubemapMaterial!==null&&this._cubemapMaterial.dispose(),this._equirectMaterial!==null&&this._equirectMaterial.dispose()}_setSize(e){this._lodMax=Math.floor(Math.log2(e)),this._cubeSize=Math.pow(2,this._lodMax)}_dispose(){this._blurMaterial!==null&&this._blurMaterial.dispose(),this._pingPongRenderTarget!==null&&this._pingPongRenderTarget.dispose();for(let e=0;e<this._lodPlanes.length;e++)this._lodPlanes[e].dispose()}_cleanup(e){this._renderer.setRenderTarget(Ol,kl,Bl),this._renderer.xr.enabled=zl,e.scissorTest=!1,ua(e,0,0,e.width,e.height)}_fromTexture(e,t){e.mapping===Mi||e.mapping===wi?this._setSize(e.image.length===0?16:e.image[0].width||e.image[0].image.width):this._setSize(e.image.width/4),Ol=this._renderer.getRenderTarget(),kl=this._renderer.getActiveCubeFace(),Bl=this._renderer.getActiveMipmapLevel(),zl=this._renderer.xr.enabled,this._renderer.xr.enabled=!1;let i=t||this._allocateTargets();return this._textureToCubeUV(e,i),this._applyPMREM(i),this._cleanup(i),i}_allocateTargets(){let e=3*Math.max(this._cubeSize,112),t=4*this._cubeSize,i={magFilter:un,minFilter:un,generateMipmaps:!1,type:sr,format:tn,colorSpace:_i,depthBuffer:!1},r=oh(e,t,i);if(this._pingPongRenderTarget===null||this._pingPongRenderTarget.width!==e||this._pingPongRenderTarget.height!==t){this._pingPongRenderTarget!==null&&this._dispose(),this._pingPongRenderTarget=oh(e,t,i);let{_lodMax:s}=this;({sizeLods:this._sizeLods,lodPlanes:this._lodPlanes,sigmas:this._sigmas}=wg(s)),this._blurMaterial=Eg(s,e,t)}return r}_compileMaterial(e){let t=new Dt(this._lodPlanes[0],e);this._renderer.compile(t,Fl)}_sceneToCubeUV(e,t,i,r,s){let c=new Ct(90,1,t,i),a=[1,-1,1,1,1,1],u=[1,1,1,-1,-1,-1],h=this._renderer,d=h.autoClear,m=h.toneMapping;h.getClearColor(rh),h.toneMapping=On,h.autoClear=!1,h.state.buffers.depth.getReversed()&&(h.setRenderTarget(r),h.clearDepth(),h.setRenderTarget(null));let v=new ti({name:"PMREM.Background",side:Nt,depthWrite:!1,depthTest:!1}),p=new Dt(new tr,v),f=!1,y=e.background;y?y.isColor&&(v.color.copy(y),e.background=null,f=!0):(v.color.copy(rh),f=!0);for(let M=0;M<6;M++){let _=M%3;_===0?(c.up.set(0,a[M],0),c.position.set(s.x,s.y,s.z),c.lookAt(s.x+u[M],s.y,s.z)):_===1?(c.up.set(0,0,a[M]),c.position.set(s.x,s.y,s.z),c.lookAt(s.x,s.y+u[M],s.z)):(c.up.set(0,a[M],0),c.position.set(s.x,s.y,s.z),c.lookAt(s.x,s.y,s.z+u[M]));let T=this._cubeSize;ua(r,_*T,M>2?T:0,T,T),h.setRenderTarget(r),f&&h.render(p,c),h.render(e,c)}p.geometry.dispose(),p.material.dispose(),h.toneMapping=m,h.autoClear=d,e.background=y}_textureToCubeUV(e,t){let i=this._renderer,r=e.mapping===Mi||e.mapping===wi;r?(this._cubemapMaterial===null&&(this._cubemapMaterial=lh()),this._cubemapMaterial.uniforms.flipEnvMap.value=e.isRenderTargetTexture===!1?-1:1):this._equirectMaterial===null&&(this._equirectMaterial=ah());let s=r?this._cubemapMaterial:this._equirectMaterial,o=new Dt(this._lodPlanes[0],s),l=s.uniforms;l.envMap.value=e;let c=this._cubeSize;ua(t,0,0,3*c,2*c),i.setRenderTarget(t),i.render(o,Fl)}_applyPMREM(e){let t=this._renderer,i=t.autoClear;t.autoClear=!1;let r=this._lodPlanes.length;for(let s=1;s<r;s++){let o=Math.sqrt(this._sigmas[s]*this._sigmas[s]-this._sigmas[s-1]*this._sigmas[s-1]),l=sh[(r-s-1)%sh.length];this._blur(e,s-1,s,o,l)}t.autoClear=i}_blur(e,t,i,r,s){let o=this._pingPongRenderTarget;this._halfBlur(e,o,t,i,r,"latitudinal",s),this._halfBlur(o,e,i,i,r,"longitudinal",s)}_halfBlur(e,t,i,r,s,o,l){let c=this._renderer,a=this._blurMaterial;o!=="latitudinal"&&o!=="longitudinal"&&console.error("blur direction must be either latitudinal or longitudinal!");let u=3,h=new Dt(this._lodPlanes[r],a),d=a.uniforms,m=this._sizeLods[i]-1,g=isFinite(s)?Math.PI/(2*m):2*Math.PI/(2*Ri-1),v=s/g,p=isFinite(s)?1+Math.floor(u*v):Ri;p>Ri&&console.warn(`sigmaRadians, ${s}, is too large and will clip, as it requested ${p} samples when the maximum is set to ${Ri}`);let f=[],y=0;for(let C=0;C<Ri;++C){let I=C/v,S=Math.exp(-I*I/2);f.push(S),C===0?y+=S:C<p&&(y+=2*S)}for(let C=0;C<f.length;C++)f[C]=f[C]/y;d.envMap.value=e.texture,d.samples.value=p,d.weights.value=f,d.latitudinal.value=o==="latitudinal",l&&(d.poleAxis.value=l);let{_lodMax:M}=this;d.dTheta.value=g,d.mipInt.value=M-i;let _=this._sizeLods[r],T=3*_*(r>M-cr?r-M+cr:0),A=4*(this._cubeSize-_);ua(t,T,A,3*_,2*_),c.setRenderTarget(t),c.render(h,Fl)}};function wg(n){let e=[],t=[],i=[],r=n,s=n-cr+1+ih.length;for(let o=0;o<s;o++){let l=Math.pow(2,r);t.push(l);let c=1/l;o>n-cr?c=ih[o-n+cr-1]:o===0&&(c=0),i.push(c);let a=1/(l-2),u=-a,h=1+a,d=[u,u,h,u,h,h,u,u,h,h,u,h],m=6,g=6,v=3,p=2,f=1,y=new Float32Array(v*g*m),M=new Float32Array(p*g*m),_=new Float32Array(f*g*m);for(let A=0;A<m;A++){let C=A%3*2/3-1,I=A>2?0:-1,S=[C,I,0,C+2/3,I,0,C+2/3,I+1,0,C,I,0,C+2/3,I+1,0,C,I+1,0];y.set(S,v*g*A),M.set(d,p*g*A);let b=[A,A,A,A,A,A];_.set(b,f*g*A)}let T=new Bt;T.setAttribute("position",new qt(y,v)),T.setAttribute("uv",new qt(M,p)),T.setAttribute("faceIndex",new qt(_,f)),e.push(T),r>cr&&r--}return{lodPlanes:e,sizeLods:t,sigmas:i}}function oh(n,e,t){let i=new mn(n,e,t);return i.texture.mapping=Jr,i.texture.name="PMREM.cubeUv",i.scissorTest=!0,i}function ua(n,e,t,i,r){n.viewport.set(e,t,i,r),n.scissor.set(e,t,i,r)}function Eg(n,e,t){let i=new Float32Array(Ri),r=new V(0,1,0);return new hn({name:"SphericalGaussianBlur",defines:{n:Ri,CUBEUV_TEXEL_WIDTH:1/e,CUBEUV_TEXEL_HEIGHT:1/t,CUBEUV_MAX_MIP:`${n}.0`},uniforms:{envMap:{value:null},samples:{value:1},weights:{value:i},latitudinal:{value:!1},dTheta:{value:0},mipInt:{value:0},poleAxis:{value:r}},vertexShader:Jl(),fragmentShader:`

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
		`,blending:Fn,depthTest:!1,depthWrite:!1})}function ah(){return new hn({name:"EquirectangularToCubeUV",uniforms:{envMap:{value:null}},vertexShader:Jl(),fragmentShader:`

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
		`,blending:Fn,depthTest:!1,depthWrite:!1})}function lh(){return new hn({name:"CubemapToCubeUV",uniforms:{envMap:{value:null},flipEnvMap:{value:-1}},vertexShader:Jl(),fragmentShader:`

			precision mediump float;
			precision mediump int;

			uniform float flipEnvMap;

			varying vec3 vOutputDirection;

			uniform samplerCube envMap;

			void main() {

				gl_FragColor = textureCube( envMap, vec3( flipEnvMap * vOutputDirection.x, vOutputDirection.yz ) );

			}
		`,blending:Fn,depthTest:!1,depthWrite:!1})}function Jl(){return`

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
	`}function Tg(n){let e=new WeakMap,t=null;function i(l){if(l&&l.isTexture){let c=l.mapping,a=c===To||c===Ao,u=c===Mi||c===wi;if(a||u){let h=e.get(l),d=h!==void 0?h.texture.pmremVersion:0;if(l.isRenderTargetTexture&&l.pmremVersion!==d)return t===null&&(t=new da(n)),h=a?t.fromEquirectangular(l,h):t.fromCubemap(l,h),h.texture.pmremVersion=l.pmremVersion,e.set(l,h),h.texture;if(h!==void 0)return h.texture;{let m=l.image;return a&&m&&m.height>0||u&&m&&r(m)?(t===null&&(t=new da(n)),h=a?t.fromEquirectangular(l):t.fromCubemap(l),h.texture.pmremVersion=l.pmremVersion,e.set(l,h),l.addEventListener("dispose",s),h.texture):null}}}return l}function r(l){let c=0,a=6;for(let u=0;u<a;u++)l[u]!==void 0&&c++;return c===a}function s(l){let c=l.target;c.removeEventListener("dispose",s);let a=e.get(c);a!==void 0&&(e.delete(c),a.dispose())}function o(){e=new WeakMap,t!==null&&(t.dispose(),t=null)}return{get:i,dispose:o}}function Ag(n){let e={};function t(i){if(e[i]!==void 0)return e[i];let r;switch(i){case"WEBGL_depth_texture":r=n.getExtension("WEBGL_depth_texture")||n.getExtension("MOZ_WEBGL_depth_texture")||n.getExtension("WEBKIT_WEBGL_depth_texture");break;case"EXT_texture_filter_anisotropic":r=n.getExtension("EXT_texture_filter_anisotropic")||n.getExtension("MOZ_EXT_texture_filter_anisotropic")||n.getExtension("WEBKIT_EXT_texture_filter_anisotropic");break;case"WEBGL_compressed_texture_s3tc":r=n.getExtension("WEBGL_compressed_texture_s3tc")||n.getExtension("MOZ_WEBGL_compressed_texture_s3tc")||n.getExtension("WEBKIT_WEBGL_compressed_texture_s3tc");break;case"WEBGL_compressed_texture_pvrtc":r=n.getExtension("WEBGL_compressed_texture_pvrtc")||n.getExtension("WEBKIT_WEBGL_compressed_texture_pvrtc");break;default:r=n.getExtension(i)}return e[i]=r,r}return{has:function(i){return t(i)!==null},init:function(){t("EXT_color_buffer_float"),t("WEBGL_clip_cull_distance"),t("OES_texture_float_linear"),t("EXT_color_buffer_half_float"),t("WEBGL_multisampled_render_to_texture"),t("WEBGL_render_shared_exponent")},get:function(i){let r=t(i);return r===null&&Qi("THREE.WebGLRenderer: "+i+" extension not supported."),r}}}function Cg(n,e,t,i){let r={},s=new WeakMap;function o(h){let d=h.target;d.index!==null&&e.remove(d.index);for(let g in d.attributes)e.remove(d.attributes[g]);d.removeEventListener("dispose",o),delete r[d.id];let m=s.get(d);m&&(e.remove(m),s.delete(d)),i.releaseStatesOfGeometry(d),d.isInstancedBufferGeometry===!0&&delete d._maxInstanceCount,t.memory.geometries--}function l(h,d){return r[d.id]===!0||(d.addEventListener("dispose",o),r[d.id]=!0,t.memory.geometries++),d}function c(h){let d=h.attributes;for(let m in d)e.update(d[m],n.ARRAY_BUFFER)}function a(h){let d=[],m=h.index,g=h.attributes.position,v=0;if(m!==null){let y=m.array;v=m.version;for(let M=0,_=y.length;M<_;M+=3){let T=y[M+0],A=y[M+1],C=y[M+2];d.push(T,A,A,C,C,T)}}else if(g!==void 0){let y=g.array;v=g.version;for(let M=0,_=y.length/3-1;M<_;M+=3){let T=M+0,A=M+1,C=M+2;d.push(T,A,A,C,C,T)}}else return;let p=new(Il(d)?zr:Br)(d,1);p.version=v;let f=s.get(h);f&&e.remove(f),s.set(h,p)}function u(h){let d=s.get(h);if(d){let m=h.index;m!==null&&d.version<m.version&&a(h)}else a(h);return s.get(h)}return{get:l,update:c,getWireframeAttribute:u}}function Rg(n,e,t){let i;function r(d){i=d}let s,o;function l(d){s=d.type,o=d.bytesPerElement}function c(d,m){n.drawElements(i,m,s,d*o),t.update(m,i,1)}function a(d,m,g){g!==0&&(n.drawElementsInstanced(i,m,s,d*o,g),t.update(m,i,g))}function u(d,m,g){if(g===0)return;e.get("WEBGL_multi_draw").multiDrawElementsWEBGL(i,m,0,s,d,0,g);let p=0;for(let f=0;f<g;f++)p+=m[f];t.update(p,i,1)}function h(d,m,g,v){if(g===0)return;let p=e.get("WEBGL_multi_draw");if(p===null)for(let f=0;f<d.length;f++)a(d[f]/o,m[f],v[f]);else{p.multiDrawElementsInstancedWEBGL(i,m,0,s,d,0,v,0,g);let f=0;for(let y=0;y<g;y++)f+=m[y]*v[y];t.update(f,i,1)}}this.setMode=r,this.setIndex=l,this.render=c,this.renderInstances=a,this.renderMultiDraw=u,this.renderMultiDrawInstances=h}function Pg(n){let e={geometries:0,textures:0},t={frame:0,calls:0,triangles:0,points:0,lines:0};function i(s,o,l){switch(t.calls++,o){case n.TRIANGLES:t.triangles+=l*(s/3);break;case n.LINES:t.lines+=l*(s/2);break;case n.LINE_STRIP:t.lines+=l*(s-1);break;case n.LINE_LOOP:t.lines+=l*s;break;case n.POINTS:t.points+=l*s;break;default:console.error("THREE.WebGLInfo: Unknown draw mode:",o);break}}function r(){t.calls=0,t.triangles=0,t.points=0,t.lines=0}return{memory:e,render:t,programs:null,autoReset:!0,reset:r,update:i}}function Ig(n,e,t){let i=new WeakMap,r=new pt;function s(o,l,c){let a=o.morphTargetInfluences,u=l.morphAttributes.position||l.morphAttributes.normal||l.morphAttributes.color,h=u!==void 0?u.length:0,d=i.get(l);if(d===void 0||d.count!==h){let S=function(){C.dispose(),i.delete(l),l.removeEventListener("dispose",S)};d!==void 0&&d.texture.dispose();let m=l.morphAttributes.position!==void 0,g=l.morphAttributes.normal!==void 0,v=l.morphAttributes.color!==void 0,p=l.morphAttributes.position||[],f=l.morphAttributes.normal||[],y=l.morphAttributes.color||[],M=0;m===!0&&(M=1),g===!0&&(M=2),v===!0&&(M=3);let _=l.attributes.position.count*M,T=1;_>e.maxTextureSize&&(T=Math.ceil(_/e.maxTextureSize),_=e.maxTextureSize);let A=new Float32Array(_*T*4*h),C=new Fr(A,_,T,h);C.type=_n,C.needsUpdate=!0;let I=M*4;for(let b=0;b<h;b++){let P=p[b],F=f[b],k=y[b],H=_*T*4*b;for(let O=0;O<P.count;O++){let W=O*I;m===!0&&(r.fromBufferAttribute(P,O),A[H+W+0]=r.x,A[H+W+1]=r.y,A[H+W+2]=r.z,A[H+W+3]=0),g===!0&&(r.fromBufferAttribute(F,O),A[H+W+4]=r.x,A[H+W+5]=r.y,A[H+W+6]=r.z,A[H+W+7]=0),v===!0&&(r.fromBufferAttribute(k,O),A[H+W+8]=r.x,A[H+W+9]=r.y,A[H+W+10]=r.z,A[H+W+11]=k.itemSize===4?r.w:1)}}d={count:h,texture:C,size:new it(_,T)},i.set(l,d),l.addEventListener("dispose",S)}if(o.isInstancedMesh===!0&&o.morphTexture!==null)c.getUniforms().setValue(n,"morphTexture",o.morphTexture,t);else{let m=0;for(let v=0;v<a.length;v++)m+=a[v];let g=l.morphTargetsRelative?1:1-m;c.getUniforms().setValue(n,"morphTargetBaseInfluence",g),c.getUniforms().setValue(n,"morphTargetInfluences",a)}c.getUniforms().setValue(n,"morphTargetsTexture",d.texture,t),c.getUniforms().setValue(n,"morphTargetsTextureSize",d.size)}return{update:s}}function Lg(n,e,t,i){let r=new WeakMap;function s(c){let a=i.render.frame,u=c.geometry,h=e.get(c,u);if(r.get(h)!==a&&(e.update(h),r.set(h,a)),c.isInstancedMesh&&(c.hasEventListener("dispose",l)===!1&&c.addEventListener("dispose",l),r.get(c)!==a&&(t.update(c.instanceMatrix,n.ARRAY_BUFFER),c.instanceColor!==null&&t.update(c.instanceColor,n.ARRAY_BUFFER),r.set(c,a))),c.isSkinnedMesh){let d=c.skeleton;r.get(d)!==a&&(d.update(),r.set(d,a))}return h}function o(){r=new WeakMap}function l(c){let a=c.target;a.removeEventListener("dispose",l),t.remove(a.instanceMatrix),a.instanceColor!==null&&t.remove(a.instanceColor)}return{update:s,dispose:o}}var Ah=new Xt,ch=new qr(1,1),Ch=new Fr,Rh=new Qs,Ph=new Hr,uh=[],hh=[],dh=new Float32Array(16),fh=new Float32Array(9),ph=new Float32Array(4);function hr(n,e,t){let i=n[0];if(i<=0||i>0)return n;let r=e*t,s=uh[r];if(s===void 0&&(s=new Float32Array(r),uh[r]=s),e!==0){i.toArray(s,0);for(let o=1,l=0;o!==e;++o)l+=t,n[o].toArray(s,l)}return s}function bt(n,e){if(n.length!==e.length)return!1;for(let t=0,i=n.length;t<i;t++)if(n[t]!==e[t])return!1;return!0}function St(n,e){for(let t=0,i=e.length;t<i;t++)n[t]=e[t]}function pa(n,e){let t=hh[e];t===void 0&&(t=new Int32Array(e),hh[e]=t);for(let i=0;i!==e;++i)t[i]=n.allocateTextureUnit();return t}function Dg(n,e){let t=this.cache;t[0]!==e&&(n.uniform1f(this.addr,e),t[0]=e)}function Ng(n,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y)&&(n.uniform2f(this.addr,e.x,e.y),t[0]=e.x,t[1]=e.y);else{if(bt(t,e))return;n.uniform2fv(this.addr,e),St(t,e)}}function Ug(n,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z)&&(n.uniform3f(this.addr,e.x,e.y,e.z),t[0]=e.x,t[1]=e.y,t[2]=e.z);else if(e.r!==void 0)(t[0]!==e.r||t[1]!==e.g||t[2]!==e.b)&&(n.uniform3f(this.addr,e.r,e.g,e.b),t[0]=e.r,t[1]=e.g,t[2]=e.b);else{if(bt(t,e))return;n.uniform3fv(this.addr,e),St(t,e)}}function Fg(n,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z||t[3]!==e.w)&&(n.uniform4f(this.addr,e.x,e.y,e.z,e.w),t[0]=e.x,t[1]=e.y,t[2]=e.z,t[3]=e.w);else{if(bt(t,e))return;n.uniform4fv(this.addr,e),St(t,e)}}function Og(n,e){let t=this.cache,i=e.elements;if(i===void 0){if(bt(t,e))return;n.uniformMatrix2fv(this.addr,!1,e),St(t,e)}else{if(bt(t,i))return;ph.set(i),n.uniformMatrix2fv(this.addr,!1,ph),St(t,i)}}function kg(n,e){let t=this.cache,i=e.elements;if(i===void 0){if(bt(t,e))return;n.uniformMatrix3fv(this.addr,!1,e),St(t,e)}else{if(bt(t,i))return;fh.set(i),n.uniformMatrix3fv(this.addr,!1,fh),St(t,i)}}function Bg(n,e){let t=this.cache,i=e.elements;if(i===void 0){if(bt(t,e))return;n.uniformMatrix4fv(this.addr,!1,e),St(t,e)}else{if(bt(t,i))return;dh.set(i),n.uniformMatrix4fv(this.addr,!1,dh),St(t,i)}}function zg(n,e){let t=this.cache;t[0]!==e&&(n.uniform1i(this.addr,e),t[0]=e)}function Vg(n,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y)&&(n.uniform2i(this.addr,e.x,e.y),t[0]=e.x,t[1]=e.y);else{if(bt(t,e))return;n.uniform2iv(this.addr,e),St(t,e)}}function Hg(n,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z)&&(n.uniform3i(this.addr,e.x,e.y,e.z),t[0]=e.x,t[1]=e.y,t[2]=e.z);else{if(bt(t,e))return;n.uniform3iv(this.addr,e),St(t,e)}}function Gg(n,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z||t[3]!==e.w)&&(n.uniform4i(this.addr,e.x,e.y,e.z,e.w),t[0]=e.x,t[1]=e.y,t[2]=e.z,t[3]=e.w);else{if(bt(t,e))return;n.uniform4iv(this.addr,e),St(t,e)}}function Wg(n,e){let t=this.cache;t[0]!==e&&(n.uniform1ui(this.addr,e),t[0]=e)}function jg(n,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y)&&(n.uniform2ui(this.addr,e.x,e.y),t[0]=e.x,t[1]=e.y);else{if(bt(t,e))return;n.uniform2uiv(this.addr,e),St(t,e)}}function qg(n,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z)&&(n.uniform3ui(this.addr,e.x,e.y,e.z),t[0]=e.x,t[1]=e.y,t[2]=e.z);else{if(bt(t,e))return;n.uniform3uiv(this.addr,e),St(t,e)}}function Xg(n,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z||t[3]!==e.w)&&(n.uniform4ui(this.addr,e.x,e.y,e.z,e.w),t[0]=e.x,t[1]=e.y,t[2]=e.z,t[3]=e.w);else{if(bt(t,e))return;n.uniform4uiv(this.addr,e),St(t,e)}}function Yg(n,e,t){let i=this.cache,r=t.allocateTextureUnit();i[0]!==r&&(n.uniform1i(this.addr,r),i[0]=r);let s;this.type===n.SAMPLER_2D_SHADOW?(ch.compareFunction=Rl,s=ch):s=Ah,t.setTexture2D(e||s,r)}function Kg(n,e,t){let i=this.cache,r=t.allocateTextureUnit();i[0]!==r&&(n.uniform1i(this.addr,r),i[0]=r),t.setTexture3D(e||Rh,r)}function Jg(n,e,t){let i=this.cache,r=t.allocateTextureUnit();i[0]!==r&&(n.uniform1i(this.addr,r),i[0]=r),t.setTextureCube(e||Ph,r)}function Zg(n,e,t){let i=this.cache,r=t.allocateTextureUnit();i[0]!==r&&(n.uniform1i(this.addr,r),i[0]=r),t.setTexture2DArray(e||Ch,r)}function $g(n){switch(n){case 5126:return Dg;case 35664:return Ng;case 35665:return Ug;case 35666:return Fg;case 35674:return Og;case 35675:return kg;case 35676:return Bg;case 5124:case 35670:return zg;case 35667:case 35671:return Vg;case 35668:case 35672:return Hg;case 35669:case 35673:return Gg;case 5125:return Wg;case 36294:return jg;case 36295:return qg;case 36296:return Xg;case 35678:case 36198:case 36298:case 36306:case 35682:return Yg;case 35679:case 36299:case 36307:return Kg;case 35680:case 36300:case 36308:case 36293:return Jg;case 36289:case 36303:case 36311:case 36292:return Zg}}function Qg(n,e){n.uniform1fv(this.addr,e)}function e0(n,e){let t=hr(e,this.size,2);n.uniform2fv(this.addr,t)}function t0(n,e){let t=hr(e,this.size,3);n.uniform3fv(this.addr,t)}function n0(n,e){let t=hr(e,this.size,4);n.uniform4fv(this.addr,t)}function i0(n,e){let t=hr(e,this.size,4);n.uniformMatrix2fv(this.addr,!1,t)}function r0(n,e){let t=hr(e,this.size,9);n.uniformMatrix3fv(this.addr,!1,t)}function s0(n,e){let t=hr(e,this.size,16);n.uniformMatrix4fv(this.addr,!1,t)}function o0(n,e){n.uniform1iv(this.addr,e)}function a0(n,e){n.uniform2iv(this.addr,e)}function l0(n,e){n.uniform3iv(this.addr,e)}function c0(n,e){n.uniform4iv(this.addr,e)}function u0(n,e){n.uniform1uiv(this.addr,e)}function h0(n,e){n.uniform2uiv(this.addr,e)}function d0(n,e){n.uniform3uiv(this.addr,e)}function f0(n,e){n.uniform4uiv(this.addr,e)}function p0(n,e,t){let i=this.cache,r=e.length,s=pa(t,r);bt(i,s)||(n.uniform1iv(this.addr,s),St(i,s));for(let o=0;o!==r;++o)t.setTexture2D(e[o]||Ah,s[o])}function m0(n,e,t){let i=this.cache,r=e.length,s=pa(t,r);bt(i,s)||(n.uniform1iv(this.addr,s),St(i,s));for(let o=0;o!==r;++o)t.setTexture3D(e[o]||Rh,s[o])}function g0(n,e,t){let i=this.cache,r=e.length,s=pa(t,r);bt(i,s)||(n.uniform1iv(this.addr,s),St(i,s));for(let o=0;o!==r;++o)t.setTextureCube(e[o]||Ph,s[o])}function v0(n,e,t){let i=this.cache,r=e.length,s=pa(t,r);bt(i,s)||(n.uniform1iv(this.addr,s),St(i,s));for(let o=0;o!==r;++o)t.setTexture2DArray(e[o]||Ch,s[o])}function y0(n){switch(n){case 5126:return Qg;case 35664:return e0;case 35665:return t0;case 35666:return n0;case 35674:return i0;case 35675:return r0;case 35676:return s0;case 5124:case 35670:return o0;case 35667:case 35671:return a0;case 35668:case 35672:return l0;case 35669:case 35673:return c0;case 5125:return u0;case 36294:return h0;case 36295:return d0;case 36296:return f0;case 35678:case 36198:case 36298:case 36306:case 35682:return p0;case 35679:case 36299:case 36307:return m0;case 35680:case 36300:case 36308:case 36293:return g0;case 36289:case 36303:case 36311:case 36292:return v0}}var Hl=class{constructor(e,t,i){this.id=e,this.addr=i,this.cache=[],this.type=t.type,this.setValue=$g(t.type)}},Gl=class{constructor(e,t,i){this.id=e,this.addr=i,this.cache=[],this.type=t.type,this.size=t.size,this.setValue=y0(t.type)}},Wl=class{constructor(e){this.id=e,this.seq=[],this.map={}}setValue(e,t,i){let r=this.seq;for(let s=0,o=r.length;s!==o;++s){let l=r[s];l.setValue(e,t[l.id],i)}}},Vl=/(\w+)(\])?(\[|\.)?/g;function mh(n,e){n.seq.push(e),n.map[e.id]=e}function _0(n,e,t){let i=n.name,r=i.length;for(Vl.lastIndex=0;;){let s=Vl.exec(i),o=Vl.lastIndex,l=s[1],c=s[2]==="]",a=s[3];if(c&&(l=l|0),a===void 0||a==="["&&o+2===r){mh(t,a===void 0?new Hl(l,n,e):new Gl(l,n,e));break}else{let h=t.map[l];h===void 0&&(h=new Wl(l),mh(t,h)),t=h}}}var ur=class{constructor(e,t){this.seq=[],this.map={};let i=e.getProgramParameter(t,e.ACTIVE_UNIFORMS);for(let r=0;r<i;++r){let s=e.getActiveUniform(t,r),o=e.getUniformLocation(t,s.name);_0(s,o,this)}}setValue(e,t,i,r){let s=this.map[t];s!==void 0&&s.setValue(e,i,r)}setOptional(e,t,i){let r=t[i];r!==void 0&&this.setValue(e,i,r)}static upload(e,t,i,r){for(let s=0,o=t.length;s!==o;++s){let l=t[s],c=i[l.id];c.needsUpdate!==!1&&l.setValue(e,c.value,r)}}static seqWithValue(e,t){let i=[];for(let r=0,s=e.length;r!==s;++r){let o=e[r];o.id in t&&i.push(o)}return i}};function gh(n,e,t){let i=n.createShader(e);return n.shaderSource(i,t),n.compileShader(i),i}var x0=37297,b0=0;function S0(n,e){let t=n.split(`
`),i=[],r=Math.max(e-6,0),s=Math.min(e+6,t.length);for(let o=r;o<s;o++){let l=o+1;i.push(`${l===e?">":" "} ${l}: ${t[o]}`)}return i.join(`
`)}var vh=new je;function M0(n){$e._getMatrix(vh,$e.workingColorSpace,n);let e=`mat3( ${vh.elements.map(t=>t.toFixed(4))} )`;switch($e.getTransfer(n)){case Dr:return[e,"LinearTransferOETF"];case nt:return[e,"sRGBTransferOETF"];default:return console.warn("THREE.WebGLProgram: Unsupported color space: ",n),[e,"LinearTransferOETF"]}}function yh(n,e,t){let i=n.getShaderParameter(e,n.COMPILE_STATUS),s=(n.getShaderInfoLog(e)||"").trim();if(i&&s==="")return"";let o=/ERROR: 0:(\d+)/.exec(s);if(o){let l=parseInt(o[1]);return t.toUpperCase()+`

`+s+`

`+S0(n.getShaderSource(e),l)}else return s}function w0(n,e){let t=M0(e);return[`vec4 ${n}( vec4 value ) {`,`	return ${t[1]}( vec4( value.rgb * ${t[0]}, value.a ) );`,"}"].join(`
`)}function E0(n,e){let t;switch(e){case Du:t="Linear";break;case Nu:t="Reinhard";break;case Uu:t="Cineon";break;case Fu:t="ACESFilmic";break;case ku:t="AgX";break;case Bu:t="Neutral";break;case Ou:t="Custom";break;default:console.warn("THREE.WebGLProgram: Unsupported toneMapping:",e),t="Linear"}return"vec3 "+n+"( vec3 color ) { return "+t+"ToneMapping( color ); }"}var ha=new V;function T0(){$e.getLuminanceCoefficients(ha);let n=ha.x.toFixed(4),e=ha.y.toFixed(4),t=ha.z.toFixed(4);return["float luminance( const in vec3 rgb ) {",`	const vec3 weights = vec3( ${n}, ${e}, ${t} );`,"	return dot( weights, rgb );","}"].join(`
`)}function A0(n){return[n.extensionClipCullDistance?"#extension GL_ANGLE_clip_cull_distance : require":"",n.extensionMultiDraw?"#extension GL_ANGLE_multi_draw : require":""].filter(is).join(`
`)}function C0(n){let e=[];for(let t in n){let i=n[t];i!==!1&&e.push("#define "+t+" "+i)}return e.join(`
`)}function R0(n,e){let t={},i=n.getProgramParameter(e,n.ACTIVE_ATTRIBUTES);for(let r=0;r<i;r++){let s=n.getActiveAttrib(e,r),o=s.name,l=1;s.type===n.FLOAT_MAT2&&(l=2),s.type===n.FLOAT_MAT3&&(l=3),s.type===n.FLOAT_MAT4&&(l=4),t[o]={type:s.type,location:n.getAttribLocation(e,o),locationSize:l}}return t}function is(n){return n!==""}function _h(n,e){let t=e.numSpotLightShadows+e.numSpotLightMaps-e.numSpotLightShadowsWithMaps;return n.replace(/NUM_DIR_LIGHTS/g,e.numDirLights).replace(/NUM_SPOT_LIGHTS/g,e.numSpotLights).replace(/NUM_SPOT_LIGHT_MAPS/g,e.numSpotLightMaps).replace(/NUM_SPOT_LIGHT_COORDS/g,t).replace(/NUM_RECT_AREA_LIGHTS/g,e.numRectAreaLights).replace(/NUM_POINT_LIGHTS/g,e.numPointLights).replace(/NUM_HEMI_LIGHTS/g,e.numHemiLights).replace(/NUM_DIR_LIGHT_SHADOWS/g,e.numDirLightShadows).replace(/NUM_SPOT_LIGHT_SHADOWS_WITH_MAPS/g,e.numSpotLightShadowsWithMaps).replace(/NUM_SPOT_LIGHT_SHADOWS/g,e.numSpotLightShadows).replace(/NUM_POINT_LIGHT_SHADOWS/g,e.numPointLightShadows)}function xh(n,e){return n.replace(/NUM_CLIPPING_PLANES/g,e.numClippingPlanes).replace(/UNION_CLIPPING_PLANES/g,e.numClippingPlanes-e.numClipIntersection)}var P0=/^[ \t]*#include +<([\w\d./]+)>/gm;function jl(n){return n.replace(P0,L0)}var I0=new Map;function L0(n,e){let t=Ye[e];if(t===void 0){let i=I0.get(e);if(i!==void 0)t=Ye[i],console.warn('THREE.WebGLRenderer: Shader chunk "%s" has been deprecated. Use "%s" instead.',e,i);else throw new Error("Can not resolve #include <"+e+">")}return jl(t)}var D0=/#pragma unroll_loop_start\s+for\s*\(\s*int\s+i\s*=\s*(\d+)\s*;\s*i\s*<\s*(\d+)\s*;\s*i\s*\+\+\s*\)\s*{([\s\S]+?)}\s+#pragma unroll_loop_end/g;function bh(n){return n.replace(D0,N0)}function N0(n,e,t,i){let r="";for(let s=parseInt(e);s<parseInt(t);s++)r+=i.replace(/\[\s*i\s*\]/g,"[ "+s+" ]").replace(/UNROLLED_LOOP_INDEX/g,s);return r}function Sh(n){let e=`precision ${n.precision} float;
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
#define LOW_PRECISION`),e}function U0(n){let e="SHADOWMAP_TYPE_BASIC";return n.shadowMapType===gl?e="SHADOWMAP_TYPE_PCF":n.shadowMapType===du?e="SHADOWMAP_TYPE_PCF_SOFT":n.shadowMapType===vn&&(e="SHADOWMAP_TYPE_VSM"),e}function F0(n){let e="ENVMAP_TYPE_CUBE";if(n.envMap)switch(n.envMapMode){case Mi:case wi:e="ENVMAP_TYPE_CUBE";break;case Jr:e="ENVMAP_TYPE_CUBE_UV";break}return e}function O0(n){let e="ENVMAP_MODE_REFLECTION";if(n.envMap)switch(n.envMapMode){case wi:e="ENVMAP_MODE_REFRACTION";break}return e}function k0(n){let e="ENVMAP_BLENDING_NONE";if(n.envMap)switch(n.combine){case _l:e="ENVMAP_BLENDING_MULTIPLY";break;case Iu:e="ENVMAP_BLENDING_MIX";break;case Lu:e="ENVMAP_BLENDING_ADD";break}return e}function B0(n){let e=n.envMapCubeUVHeight;if(e===null)return null;let t=Math.log2(e)-2,i=1/e;return{texelWidth:1/(3*Math.max(Math.pow(2,t),112)),texelHeight:i,maxMip:t}}function z0(n,e,t,i){let r=n.getContext(),s=t.defines,o=t.vertexShader,l=t.fragmentShader,c=U0(t),a=F0(t),u=O0(t),h=k0(t),d=B0(t),m=A0(t),g=C0(s),v=r.createProgram(),p,f,y=t.glslVersion?"#version "+t.glslVersion+`
`:"";t.isRawShaderMaterial?(p=["#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,g].filter(is).join(`
`),p.length>0&&(p+=`
`),f=["#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,g].filter(is).join(`
`),f.length>0&&(f+=`
`)):(p=[Sh(t),"#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,g,t.extensionClipCullDistance?"#define USE_CLIP_DISTANCE":"",t.batching?"#define USE_BATCHING":"",t.batchingColor?"#define USE_BATCHING_COLOR":"",t.instancing?"#define USE_INSTANCING":"",t.instancingColor?"#define USE_INSTANCING_COLOR":"",t.instancingMorph?"#define USE_INSTANCING_MORPH":"",t.useFog&&t.fog?"#define USE_FOG":"",t.useFog&&t.fogExp2?"#define FOG_EXP2":"",t.map?"#define USE_MAP":"",t.envMap?"#define USE_ENVMAP":"",t.envMap?"#define "+u:"",t.lightMap?"#define USE_LIGHTMAP":"",t.aoMap?"#define USE_AOMAP":"",t.bumpMap?"#define USE_BUMPMAP":"",t.normalMap?"#define USE_NORMALMAP":"",t.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",t.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",t.displacementMap?"#define USE_DISPLACEMENTMAP":"",t.emissiveMap?"#define USE_EMISSIVEMAP":"",t.anisotropy?"#define USE_ANISOTROPY":"",t.anisotropyMap?"#define USE_ANISOTROPYMAP":"",t.clearcoatMap?"#define USE_CLEARCOATMAP":"",t.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",t.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",t.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",t.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",t.specularMap?"#define USE_SPECULARMAP":"",t.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",t.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",t.roughnessMap?"#define USE_ROUGHNESSMAP":"",t.metalnessMap?"#define USE_METALNESSMAP":"",t.alphaMap?"#define USE_ALPHAMAP":"",t.alphaHash?"#define USE_ALPHAHASH":"",t.transmission?"#define USE_TRANSMISSION":"",t.transmissionMap?"#define USE_TRANSMISSIONMAP":"",t.thicknessMap?"#define USE_THICKNESSMAP":"",t.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",t.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",t.mapUv?"#define MAP_UV "+t.mapUv:"",t.alphaMapUv?"#define ALPHAMAP_UV "+t.alphaMapUv:"",t.lightMapUv?"#define LIGHTMAP_UV "+t.lightMapUv:"",t.aoMapUv?"#define AOMAP_UV "+t.aoMapUv:"",t.emissiveMapUv?"#define EMISSIVEMAP_UV "+t.emissiveMapUv:"",t.bumpMapUv?"#define BUMPMAP_UV "+t.bumpMapUv:"",t.normalMapUv?"#define NORMALMAP_UV "+t.normalMapUv:"",t.displacementMapUv?"#define DISPLACEMENTMAP_UV "+t.displacementMapUv:"",t.metalnessMapUv?"#define METALNESSMAP_UV "+t.metalnessMapUv:"",t.roughnessMapUv?"#define ROUGHNESSMAP_UV "+t.roughnessMapUv:"",t.anisotropyMapUv?"#define ANISOTROPYMAP_UV "+t.anisotropyMapUv:"",t.clearcoatMapUv?"#define CLEARCOATMAP_UV "+t.clearcoatMapUv:"",t.clearcoatNormalMapUv?"#define CLEARCOAT_NORMALMAP_UV "+t.clearcoatNormalMapUv:"",t.clearcoatRoughnessMapUv?"#define CLEARCOAT_ROUGHNESSMAP_UV "+t.clearcoatRoughnessMapUv:"",t.iridescenceMapUv?"#define IRIDESCENCEMAP_UV "+t.iridescenceMapUv:"",t.iridescenceThicknessMapUv?"#define IRIDESCENCE_THICKNESSMAP_UV "+t.iridescenceThicknessMapUv:"",t.sheenColorMapUv?"#define SHEEN_COLORMAP_UV "+t.sheenColorMapUv:"",t.sheenRoughnessMapUv?"#define SHEEN_ROUGHNESSMAP_UV "+t.sheenRoughnessMapUv:"",t.specularMapUv?"#define SPECULARMAP_UV "+t.specularMapUv:"",t.specularColorMapUv?"#define SPECULAR_COLORMAP_UV "+t.specularColorMapUv:"",t.specularIntensityMapUv?"#define SPECULAR_INTENSITYMAP_UV "+t.specularIntensityMapUv:"",t.transmissionMapUv?"#define TRANSMISSIONMAP_UV "+t.transmissionMapUv:"",t.thicknessMapUv?"#define THICKNESSMAP_UV "+t.thicknessMapUv:"",t.vertexTangents&&t.flatShading===!1?"#define USE_TANGENT":"",t.vertexColors?"#define USE_COLOR":"",t.vertexAlphas?"#define USE_COLOR_ALPHA":"",t.vertexUv1s?"#define USE_UV1":"",t.vertexUv2s?"#define USE_UV2":"",t.vertexUv3s?"#define USE_UV3":"",t.pointsUvs?"#define USE_POINTS_UV":"",t.flatShading?"#define FLAT_SHADED":"",t.skinning?"#define USE_SKINNING":"",t.morphTargets?"#define USE_MORPHTARGETS":"",t.morphNormals&&t.flatShading===!1?"#define USE_MORPHNORMALS":"",t.morphColors?"#define USE_MORPHCOLORS":"",t.morphTargetsCount>0?"#define MORPHTARGETS_TEXTURE_STRIDE "+t.morphTextureStride:"",t.morphTargetsCount>0?"#define MORPHTARGETS_COUNT "+t.morphTargetsCount:"",t.doubleSided?"#define DOUBLE_SIDED":"",t.flipSided?"#define FLIP_SIDED":"",t.shadowMapEnabled?"#define USE_SHADOWMAP":"",t.shadowMapEnabled?"#define "+c:"",t.sizeAttenuation?"#define USE_SIZEATTENUATION":"",t.numLightProbes>0?"#define USE_LIGHT_PROBES":"",t.logarithmicDepthBuffer?"#define USE_LOGARITHMIC_DEPTH_BUFFER":"",t.reversedDepthBuffer?"#define USE_REVERSED_DEPTH_BUFFER":"","uniform mat4 modelMatrix;","uniform mat4 modelViewMatrix;","uniform mat4 projectionMatrix;","uniform mat4 viewMatrix;","uniform mat3 normalMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;","#ifdef USE_INSTANCING","	attribute mat4 instanceMatrix;","#endif","#ifdef USE_INSTANCING_COLOR","	attribute vec3 instanceColor;","#endif","#ifdef USE_INSTANCING_MORPH","	uniform sampler2D morphTexture;","#endif","attribute vec3 position;","attribute vec3 normal;","attribute vec2 uv;","#ifdef USE_UV1","	attribute vec2 uv1;","#endif","#ifdef USE_UV2","	attribute vec2 uv2;","#endif","#ifdef USE_UV3","	attribute vec2 uv3;","#endif","#ifdef USE_TANGENT","	attribute vec4 tangent;","#endif","#if defined( USE_COLOR_ALPHA )","	attribute vec4 color;","#elif defined( USE_COLOR )","	attribute vec3 color;","#endif","#ifdef USE_SKINNING","	attribute vec4 skinIndex;","	attribute vec4 skinWeight;","#endif",`
`].filter(is).join(`
`),f=[Sh(t),"#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,g,t.useFog&&t.fog?"#define USE_FOG":"",t.useFog&&t.fogExp2?"#define FOG_EXP2":"",t.alphaToCoverage?"#define ALPHA_TO_COVERAGE":"",t.map?"#define USE_MAP":"",t.matcap?"#define USE_MATCAP":"",t.envMap?"#define USE_ENVMAP":"",t.envMap?"#define "+a:"",t.envMap?"#define "+u:"",t.envMap?"#define "+h:"",d?"#define CUBEUV_TEXEL_WIDTH "+d.texelWidth:"",d?"#define CUBEUV_TEXEL_HEIGHT "+d.texelHeight:"",d?"#define CUBEUV_MAX_MIP "+d.maxMip+".0":"",t.lightMap?"#define USE_LIGHTMAP":"",t.aoMap?"#define USE_AOMAP":"",t.bumpMap?"#define USE_BUMPMAP":"",t.normalMap?"#define USE_NORMALMAP":"",t.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",t.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",t.emissiveMap?"#define USE_EMISSIVEMAP":"",t.anisotropy?"#define USE_ANISOTROPY":"",t.anisotropyMap?"#define USE_ANISOTROPYMAP":"",t.clearcoat?"#define USE_CLEARCOAT":"",t.clearcoatMap?"#define USE_CLEARCOATMAP":"",t.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",t.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",t.dispersion?"#define USE_DISPERSION":"",t.iridescence?"#define USE_IRIDESCENCE":"",t.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",t.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",t.specularMap?"#define USE_SPECULARMAP":"",t.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",t.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",t.roughnessMap?"#define USE_ROUGHNESSMAP":"",t.metalnessMap?"#define USE_METALNESSMAP":"",t.alphaMap?"#define USE_ALPHAMAP":"",t.alphaTest?"#define USE_ALPHATEST":"",t.alphaHash?"#define USE_ALPHAHASH":"",t.sheen?"#define USE_SHEEN":"",t.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",t.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",t.transmission?"#define USE_TRANSMISSION":"",t.transmissionMap?"#define USE_TRANSMISSIONMAP":"",t.thicknessMap?"#define USE_THICKNESSMAP":"",t.vertexTangents&&t.flatShading===!1?"#define USE_TANGENT":"",t.vertexColors||t.instancingColor||t.batchingColor?"#define USE_COLOR":"",t.vertexAlphas?"#define USE_COLOR_ALPHA":"",t.vertexUv1s?"#define USE_UV1":"",t.vertexUv2s?"#define USE_UV2":"",t.vertexUv3s?"#define USE_UV3":"",t.pointsUvs?"#define USE_POINTS_UV":"",t.gradientMap?"#define USE_GRADIENTMAP":"",t.flatShading?"#define FLAT_SHADED":"",t.doubleSided?"#define DOUBLE_SIDED":"",t.flipSided?"#define FLIP_SIDED":"",t.shadowMapEnabled?"#define USE_SHADOWMAP":"",t.shadowMapEnabled?"#define "+c:"",t.premultipliedAlpha?"#define PREMULTIPLIED_ALPHA":"",t.numLightProbes>0?"#define USE_LIGHT_PROBES":"",t.decodeVideoTexture?"#define DECODE_VIDEO_TEXTURE":"",t.decodeVideoTextureEmissive?"#define DECODE_VIDEO_TEXTURE_EMISSIVE":"",t.logarithmicDepthBuffer?"#define USE_LOGARITHMIC_DEPTH_BUFFER":"",t.reversedDepthBuffer?"#define USE_REVERSED_DEPTH_BUFFER":"","uniform mat4 viewMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;",t.toneMapping!==On?"#define TONE_MAPPING":"",t.toneMapping!==On?Ye.tonemapping_pars_fragment:"",t.toneMapping!==On?E0("toneMapping",t.toneMapping):"",t.dithering?"#define DITHERING":"",t.opaque?"#define OPAQUE":"",Ye.colorspace_pars_fragment,w0("linearToOutputTexel",t.outputColorSpace),T0(),t.useDepthPacking?"#define DEPTH_PACKING "+t.depthPacking:"",`
`].filter(is).join(`
`)),o=jl(o),o=_h(o,t),o=xh(o,t),l=jl(l),l=_h(l,t),l=xh(l,t),o=bh(o),l=bh(l),t.isRawShaderMaterial!==!0&&(y=`#version 300 es
`,p=[m,"#define attribute in","#define varying out","#define texture2D texture"].join(`
`)+`
`+p,f=["#define varying in",t.glslVersion===Pl?"":"layout(location = 0) out highp vec4 pc_fragColor;",t.glslVersion===Pl?"":"#define gl_FragColor pc_fragColor","#define gl_FragDepthEXT gl_FragDepth","#define texture2D texture","#define textureCube texture","#define texture2DProj textureProj","#define texture2DLodEXT textureLod","#define texture2DProjLodEXT textureProjLod","#define textureCubeLodEXT textureLod","#define texture2DGradEXT textureGrad","#define texture2DProjGradEXT textureProjGrad","#define textureCubeGradEXT textureGrad"].join(`
`)+`
`+f);let M=y+p+o,_=y+f+l,T=gh(r,r.VERTEX_SHADER,M),A=gh(r,r.FRAGMENT_SHADER,_);r.attachShader(v,T),r.attachShader(v,A),t.index0AttributeName!==void 0?r.bindAttribLocation(v,0,t.index0AttributeName):t.morphTargets===!0&&r.bindAttribLocation(v,0,"position"),r.linkProgram(v);function C(P){if(n.debug.checkShaderErrors){let F=r.getProgramInfoLog(v)||"",k=r.getShaderInfoLog(T)||"",H=r.getShaderInfoLog(A)||"",O=F.trim(),W=k.trim(),$=H.trim(),z=!0,ie=!0;if(r.getProgramParameter(v,r.LINK_STATUS)===!1)if(z=!1,typeof n.debug.onShaderError=="function")n.debug.onShaderError(r,v,T,A);else{let ge=yh(r,T,"vertex"),q=yh(r,A,"fragment");console.error("THREE.WebGLProgram: Shader Error "+r.getError()+" - VALIDATE_STATUS "+r.getProgramParameter(v,r.VALIDATE_STATUS)+`

Material Name: `+P.name+`
Material Type: `+P.type+`

Program Info Log: `+O+`
`+ge+`
`+q)}else O!==""?console.warn("THREE.WebGLProgram: Program Info Log:",O):(W===""||$==="")&&(ie=!1);ie&&(P.diagnostics={runnable:z,programLog:O,vertexShader:{log:W,prefix:p},fragmentShader:{log:$,prefix:f}})}r.deleteShader(T),r.deleteShader(A),I=new ur(r,v),S=R0(r,v)}let I;this.getUniforms=function(){return I===void 0&&C(this),I};let S;this.getAttributes=function(){return S===void 0&&C(this),S};let b=t.rendererExtensionParallelShaderCompile===!1;return this.isReady=function(){return b===!1&&(b=r.getProgramParameter(v,x0)),b},this.destroy=function(){i.releaseStatesOfProgram(this),r.deleteProgram(v),this.program=void 0},this.type=t.shaderType,this.name=t.shaderName,this.id=b0++,this.cacheKey=e,this.usedTimes=1,this.program=v,this.vertexShader=T,this.fragmentShader=A,this}var V0=0,ql=class{constructor(){this.shaderCache=new Map,this.materialCache=new Map}update(e){let t=e.vertexShader,i=e.fragmentShader,r=this._getShaderStage(t),s=this._getShaderStage(i),o=this._getShaderCacheForMaterial(e);return o.has(r)===!1&&(o.add(r),r.usedTimes++),o.has(s)===!1&&(o.add(s),s.usedTimes++),this}remove(e){let t=this.materialCache.get(e);for(let i of t)i.usedTimes--,i.usedTimes===0&&this.shaderCache.delete(i.code);return this.materialCache.delete(e),this}getVertexShaderID(e){return this._getShaderStage(e.vertexShader).id}getFragmentShaderID(e){return this._getShaderStage(e.fragmentShader).id}dispose(){this.shaderCache.clear(),this.materialCache.clear()}_getShaderCacheForMaterial(e){let t=this.materialCache,i=t.get(e);return i===void 0&&(i=new Set,t.set(e,i)),i}_getShaderStage(e){let t=this.shaderCache,i=t.get(e);return i===void 0&&(i=new Xl(e),t.set(e,i)),i}},Xl=class{constructor(e){this.id=V0++,this.code=e,this.usedTimes=0}};function H0(n,e,t,i,r,s,o){let l=new kr,c=new ql,a=new Set,u=[],h=r.logarithmicDepthBuffer,d=r.vertexTextures,m=r.precision,g={MeshDepthMaterial:"depth",MeshDistanceMaterial:"distanceRGBA",MeshNormalMaterial:"normal",MeshBasicMaterial:"basic",MeshLambertMaterial:"lambert",MeshPhongMaterial:"phong",MeshToonMaterial:"toon",MeshStandardMaterial:"physical",MeshPhysicalMaterial:"physical",MeshMatcapMaterial:"matcap",LineBasicMaterial:"basic",LineDashedMaterial:"dashed",PointsMaterial:"points",ShadowMaterial:"shadow",SpriteMaterial:"sprite"};function v(S){return a.add(S),S===0?"uv":`uv${S}`}function p(S,b,P,F,k){let H=F.fog,O=k.geometry,W=S.isMeshStandardMaterial?F.environment:null,$=(S.isMeshStandardMaterial?t:e).get(S.envMap||W),z=$&&$.mapping===Jr?$.image.height:null,ie=g[S.type];S.precision!==null&&(m=r.getMaxPrecision(S.precision),m!==S.precision&&console.warn("THREE.WebGLProgram.getParameters:",S.precision,"not supported, using",m,"instead."));let ge=O.morphAttributes.position||O.morphAttributes.normal||O.morphAttributes.color,q=ge!==void 0?ge.length:0,oe=0;O.morphAttributes.position!==void 0&&(oe=1),O.morphAttributes.normal!==void 0&&(oe=2),O.morphAttributes.color!==void 0&&(oe=3);let de,le,he,B;if(ie){let et=xn[ie];de=et.vertexShader,le=et.fragmentShader}else de=S.vertexShader,le=S.fragmentShader,c.update(S),he=c.getVertexShaderID(S),B=c.getFragmentShaderID(S);let X=n.getRenderTarget(),fe=n.state.buffers.depth.getReversed(),we=k.isInstancedMesh===!0,Se=k.isBatchedMesh===!0,He=!!S.map,Ke=!!S.matcap,R=!!$,Be=!!S.aoMap,Ae=!!S.lightMap,Le=!!S.bumpMap,ne=!!S.normalMap,Oe=!!S.displacementMap,ae=!!S.emissiveMap,Ue=!!S.metalnessMap,Y=!!S.roughnessMap,ve=S.anisotropy>0,E=S.clearcoat>0,x=S.dispersion>0,N=S.iridescence>0,J=S.sheen>0,te=S.transmission>0,K=ve&&!!S.anisotropyMap,De=E&&!!S.clearcoatMap,pe=E&&!!S.clearcoatNormalMap,Re=E&&!!S.clearcoatRoughnessMap,Pe=N&&!!S.iridescenceMap,ce=N&&!!S.iridescenceThicknessMap,be=J&&!!S.sheenColorMap,ze=J&&!!S.sheenRoughnessMap,Ie=!!S.specularMap,_e=!!S.specularColorMap,qe=!!S.specularIntensityMap,L=te&&!!S.transmissionMap,ue=te&&!!S.thicknessMap,me=!!S.gradientMap,Ee=!!S.alphaMap,re=S.alphaTest>0,ee=!!S.alphaHash,Ce=!!S.extensions,We=On;S.toneMapped&&(X===null||X.isXRRenderTarget===!0)&&(We=n.toneMapping);let at={shaderID:ie,shaderType:S.type,shaderName:S.name,vertexShader:de,fragmentShader:le,defines:S.defines,customVertexShaderID:he,customFragmentShaderID:B,isRawShaderMaterial:S.isRawShaderMaterial===!0,glslVersion:S.glslVersion,precision:m,batching:Se,batchingColor:Se&&k._colorsTexture!==null,instancing:we,instancingColor:we&&k.instanceColor!==null,instancingMorph:we&&k.morphTexture!==null,supportsVertexTextures:d,outputColorSpace:X===null?n.outputColorSpace:X.isXRRenderTarget===!0?X.texture.colorSpace:_i,alphaToCoverage:!!S.alphaToCoverage,map:He,matcap:Ke,envMap:R,envMapMode:R&&$.mapping,envMapCubeUVHeight:z,aoMap:Be,lightMap:Ae,bumpMap:Le,normalMap:ne,displacementMap:d&&Oe,emissiveMap:ae,normalMapObjectSpace:ne&&S.normalMapType===Wu,normalMapTangentSpace:ne&&S.normalMapType===Gu,metalnessMap:Ue,roughnessMap:Y,anisotropy:ve,anisotropyMap:K,clearcoat:E,clearcoatMap:De,clearcoatNormalMap:pe,clearcoatRoughnessMap:Re,dispersion:x,iridescence:N,iridescenceMap:Pe,iridescenceThicknessMap:ce,sheen:J,sheenColorMap:be,sheenRoughnessMap:ze,specularMap:Ie,specularColorMap:_e,specularIntensityMap:qe,transmission:te,transmissionMap:L,thicknessMap:ue,gradientMap:me,opaque:S.transparent===!1&&S.blending===vi&&S.alphaToCoverage===!1,alphaMap:Ee,alphaTest:re,alphaHash:ee,combine:S.combine,mapUv:He&&v(S.map.channel),aoMapUv:Be&&v(S.aoMap.channel),lightMapUv:Ae&&v(S.lightMap.channel),bumpMapUv:Le&&v(S.bumpMap.channel),normalMapUv:ne&&v(S.normalMap.channel),displacementMapUv:Oe&&v(S.displacementMap.channel),emissiveMapUv:ae&&v(S.emissiveMap.channel),metalnessMapUv:Ue&&v(S.metalnessMap.channel),roughnessMapUv:Y&&v(S.roughnessMap.channel),anisotropyMapUv:K&&v(S.anisotropyMap.channel),clearcoatMapUv:De&&v(S.clearcoatMap.channel),clearcoatNormalMapUv:pe&&v(S.clearcoatNormalMap.channel),clearcoatRoughnessMapUv:Re&&v(S.clearcoatRoughnessMap.channel),iridescenceMapUv:Pe&&v(S.iridescenceMap.channel),iridescenceThicknessMapUv:ce&&v(S.iridescenceThicknessMap.channel),sheenColorMapUv:be&&v(S.sheenColorMap.channel),sheenRoughnessMapUv:ze&&v(S.sheenRoughnessMap.channel),specularMapUv:Ie&&v(S.specularMap.channel),specularColorMapUv:_e&&v(S.specularColorMap.channel),specularIntensityMapUv:qe&&v(S.specularIntensityMap.channel),transmissionMapUv:L&&v(S.transmissionMap.channel),thicknessMapUv:ue&&v(S.thicknessMap.channel),alphaMapUv:Ee&&v(S.alphaMap.channel),vertexTangents:!!O.attributes.tangent&&(ne||ve),vertexColors:S.vertexColors,vertexAlphas:S.vertexColors===!0&&!!O.attributes.color&&O.attributes.color.itemSize===4,pointsUvs:k.isPoints===!0&&!!O.attributes.uv&&(He||Ee),fog:!!H,useFog:S.fog===!0,fogExp2:!!H&&H.isFogExp2,flatShading:S.flatShading===!0&&S.wireframe===!1,sizeAttenuation:S.sizeAttenuation===!0,logarithmicDepthBuffer:h,reversedDepthBuffer:fe,skinning:k.isSkinnedMesh===!0,morphTargets:O.morphAttributes.position!==void 0,morphNormals:O.morphAttributes.normal!==void 0,morphColors:O.morphAttributes.color!==void 0,morphTargetsCount:q,morphTextureStride:oe,numDirLights:b.directional.length,numPointLights:b.point.length,numSpotLights:b.spot.length,numSpotLightMaps:b.spotLightMap.length,numRectAreaLights:b.rectArea.length,numHemiLights:b.hemi.length,numDirLightShadows:b.directionalShadowMap.length,numPointLightShadows:b.pointShadowMap.length,numSpotLightShadows:b.spotShadowMap.length,numSpotLightShadowsWithMaps:b.numSpotLightShadowsWithMaps,numLightProbes:b.numLightProbes,numClippingPlanes:o.numPlanes,numClipIntersection:o.numIntersection,dithering:S.dithering,shadowMapEnabled:n.shadowMap.enabled&&P.length>0,shadowMapType:n.shadowMap.type,toneMapping:We,decodeVideoTexture:He&&S.map.isVideoTexture===!0&&$e.getTransfer(S.map.colorSpace)===nt,decodeVideoTextureEmissive:ae&&S.emissiveMap.isVideoTexture===!0&&$e.getTransfer(S.emissiveMap.colorSpace)===nt,premultipliedAlpha:S.premultipliedAlpha,doubleSided:S.side===en,flipSided:S.side===Nt,useDepthPacking:S.depthPacking>=0,depthPacking:S.depthPacking||0,index0AttributeName:S.index0AttributeName,extensionClipCullDistance:Ce&&S.extensions.clipCullDistance===!0&&i.has("WEBGL_clip_cull_distance"),extensionMultiDraw:(Ce&&S.extensions.multiDraw===!0||Se)&&i.has("WEBGL_multi_draw"),rendererExtensionParallelShaderCompile:i.has("KHR_parallel_shader_compile"),customProgramCacheKey:S.customProgramCacheKey()};return at.vertexUv1s=a.has(1),at.vertexUv2s=a.has(2),at.vertexUv3s=a.has(3),a.clear(),at}function f(S){let b=[];if(S.shaderID?b.push(S.shaderID):(b.push(S.customVertexShaderID),b.push(S.customFragmentShaderID)),S.defines!==void 0)for(let P in S.defines)b.push(P),b.push(S.defines[P]);return S.isRawShaderMaterial===!1&&(y(b,S),M(b,S),b.push(n.outputColorSpace)),b.push(S.customProgramCacheKey),b.join()}function y(S,b){S.push(b.precision),S.push(b.outputColorSpace),S.push(b.envMapMode),S.push(b.envMapCubeUVHeight),S.push(b.mapUv),S.push(b.alphaMapUv),S.push(b.lightMapUv),S.push(b.aoMapUv),S.push(b.bumpMapUv),S.push(b.normalMapUv),S.push(b.displacementMapUv),S.push(b.emissiveMapUv),S.push(b.metalnessMapUv),S.push(b.roughnessMapUv),S.push(b.anisotropyMapUv),S.push(b.clearcoatMapUv),S.push(b.clearcoatNormalMapUv),S.push(b.clearcoatRoughnessMapUv),S.push(b.iridescenceMapUv),S.push(b.iridescenceThicknessMapUv),S.push(b.sheenColorMapUv),S.push(b.sheenRoughnessMapUv),S.push(b.specularMapUv),S.push(b.specularColorMapUv),S.push(b.specularIntensityMapUv),S.push(b.transmissionMapUv),S.push(b.thicknessMapUv),S.push(b.combine),S.push(b.fogExp2),S.push(b.sizeAttenuation),S.push(b.morphTargetsCount),S.push(b.morphAttributeCount),S.push(b.numDirLights),S.push(b.numPointLights),S.push(b.numSpotLights),S.push(b.numSpotLightMaps),S.push(b.numHemiLights),S.push(b.numRectAreaLights),S.push(b.numDirLightShadows),S.push(b.numPointLightShadows),S.push(b.numSpotLightShadows),S.push(b.numSpotLightShadowsWithMaps),S.push(b.numLightProbes),S.push(b.shadowMapType),S.push(b.toneMapping),S.push(b.numClippingPlanes),S.push(b.numClipIntersection),S.push(b.depthPacking)}function M(S,b){l.disableAll(),b.supportsVertexTextures&&l.enable(0),b.instancing&&l.enable(1),b.instancingColor&&l.enable(2),b.instancingMorph&&l.enable(3),b.matcap&&l.enable(4),b.envMap&&l.enable(5),b.normalMapObjectSpace&&l.enable(6),b.normalMapTangentSpace&&l.enable(7),b.clearcoat&&l.enable(8),b.iridescence&&l.enable(9),b.alphaTest&&l.enable(10),b.vertexColors&&l.enable(11),b.vertexAlphas&&l.enable(12),b.vertexUv1s&&l.enable(13),b.vertexUv2s&&l.enable(14),b.vertexUv3s&&l.enable(15),b.vertexTangents&&l.enable(16),b.anisotropy&&l.enable(17),b.alphaHash&&l.enable(18),b.batching&&l.enable(19),b.dispersion&&l.enable(20),b.batchingColor&&l.enable(21),b.gradientMap&&l.enable(22),S.push(l.mask),l.disableAll(),b.fog&&l.enable(0),b.useFog&&l.enable(1),b.flatShading&&l.enable(2),b.logarithmicDepthBuffer&&l.enable(3),b.reversedDepthBuffer&&l.enable(4),b.skinning&&l.enable(5),b.morphTargets&&l.enable(6),b.morphNormals&&l.enable(7),b.morphColors&&l.enable(8),b.premultipliedAlpha&&l.enable(9),b.shadowMapEnabled&&l.enable(10),b.doubleSided&&l.enable(11),b.flipSided&&l.enable(12),b.useDepthPacking&&l.enable(13),b.dithering&&l.enable(14),b.transmission&&l.enable(15),b.sheen&&l.enable(16),b.opaque&&l.enable(17),b.pointsUvs&&l.enable(18),b.decodeVideoTexture&&l.enable(19),b.decodeVideoTextureEmissive&&l.enable(20),b.alphaToCoverage&&l.enable(21),S.push(l.mask)}function _(S){let b=g[S.type],P;if(b){let F=xn[b];P=th.clone(F.uniforms)}else P=S.uniforms;return P}function T(S,b){let P;for(let F=0,k=u.length;F<k;F++){let H=u[F];if(H.cacheKey===b){P=H,++P.usedTimes;break}}return P===void 0&&(P=new z0(n,b,S,s),u.push(P)),P}function A(S){if(--S.usedTimes===0){let b=u.indexOf(S);u[b]=u[u.length-1],u.pop(),S.destroy()}}function C(S){c.remove(S)}function I(){c.dispose()}return{getParameters:p,getProgramCacheKey:f,getUniforms:_,acquireProgram:T,releaseProgram:A,releaseShaderCache:C,programs:u,dispose:I}}function G0(){let n=new WeakMap;function e(o){return n.has(o)}function t(o){let l=n.get(o);return l===void 0&&(l={},n.set(o,l)),l}function i(o){n.delete(o)}function r(o,l,c){n.get(o)[l]=c}function s(){n=new WeakMap}return{has:e,get:t,remove:i,update:r,dispose:s}}function W0(n,e){return n.groupOrder!==e.groupOrder?n.groupOrder-e.groupOrder:n.renderOrder!==e.renderOrder?n.renderOrder-e.renderOrder:n.material.id!==e.material.id?n.material.id-e.material.id:n.z!==e.z?n.z-e.z:n.id-e.id}function Mh(n,e){return n.groupOrder!==e.groupOrder?n.groupOrder-e.groupOrder:n.renderOrder!==e.renderOrder?n.renderOrder-e.renderOrder:n.z!==e.z?e.z-n.z:n.id-e.id}function wh(){let n=[],e=0,t=[],i=[],r=[];function s(){e=0,t.length=0,i.length=0,r.length=0}function o(h,d,m,g,v,p){let f=n[e];return f===void 0?(f={id:h.id,object:h,geometry:d,material:m,groupOrder:g,renderOrder:h.renderOrder,z:v,group:p},n[e]=f):(f.id=h.id,f.object=h,f.geometry=d,f.material=m,f.groupOrder=g,f.renderOrder=h.renderOrder,f.z=v,f.group=p),e++,f}function l(h,d,m,g,v,p){let f=o(h,d,m,g,v,p);m.transmission>0?i.push(f):m.transparent===!0?r.push(f):t.push(f)}function c(h,d,m,g,v,p){let f=o(h,d,m,g,v,p);m.transmission>0?i.unshift(f):m.transparent===!0?r.unshift(f):t.unshift(f)}function a(h,d){t.length>1&&t.sort(h||W0),i.length>1&&i.sort(d||Mh),r.length>1&&r.sort(d||Mh)}function u(){for(let h=e,d=n.length;h<d;h++){let m=n[h];if(m.id===null)break;m.id=null,m.object=null,m.geometry=null,m.material=null,m.group=null}}return{opaque:t,transmissive:i,transparent:r,init:s,push:l,unshift:c,finish:u,sort:a}}function j0(){let n=new WeakMap;function e(i,r){let s=n.get(i),o;return s===void 0?(o=new wh,n.set(i,[o])):r>=s.length?(o=new wh,s.push(o)):o=s[r],o}function t(){n=new WeakMap}return{get:e,dispose:t}}function q0(){let n={};return{get:function(e){if(n[e.id]!==void 0)return n[e.id];let t;switch(e.type){case"DirectionalLight":t={direction:new V,color:new Xe};break;case"SpotLight":t={position:new V,direction:new V,color:new Xe,distance:0,coneCos:0,penumbraCos:0,decay:0};break;case"PointLight":t={position:new V,color:new Xe,distance:0,decay:0};break;case"HemisphereLight":t={direction:new V,skyColor:new Xe,groundColor:new Xe};break;case"RectAreaLight":t={color:new Xe,position:new V,halfWidth:new V,halfHeight:new V};break}return n[e.id]=t,t}}}function X0(){let n={};return{get:function(e){if(n[e.id]!==void 0)return n[e.id];let t;switch(e.type){case"DirectionalLight":t={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new it};break;case"SpotLight":t={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new it};break;case"PointLight":t={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new it,shadowCameraNear:1,shadowCameraFar:1e3};break}return n[e.id]=t,t}}}var Y0=0;function K0(n,e){return(e.castShadow?2:0)-(n.castShadow?2:0)+(e.map?1:0)-(n.map?1:0)}function J0(n){let e=new q0,t=X0(),i={version:0,hash:{directionalLength:-1,pointLength:-1,spotLength:-1,rectAreaLength:-1,hemiLength:-1,numDirectionalShadows:-1,numPointShadows:-1,numSpotShadows:-1,numSpotMaps:-1,numLightProbes:-1},ambient:[0,0,0],probe:[],directional:[],directionalShadow:[],directionalShadowMap:[],directionalShadowMatrix:[],spot:[],spotLightMap:[],spotShadow:[],spotShadowMap:[],spotLightMatrix:[],rectArea:[],rectAreaLTC1:null,rectAreaLTC2:null,point:[],pointShadow:[],pointShadowMap:[],pointShadowMatrix:[],hemi:[],numSpotLightShadowsWithMaps:0,numLightProbes:0};for(let a=0;a<9;a++)i.probe.push(new V);let r=new V,s=new yt,o=new yt;function l(a){let u=0,h=0,d=0;for(let S=0;S<9;S++)i.probe[S].set(0,0,0);let m=0,g=0,v=0,p=0,f=0,y=0,M=0,_=0,T=0,A=0,C=0;a.sort(K0);for(let S=0,b=a.length;S<b;S++){let P=a[S],F=P.color,k=P.intensity,H=P.distance,O=P.shadow&&P.shadow.map?P.shadow.map.texture:null;if(P.isAmbientLight)u+=F.r*k,h+=F.g*k,d+=F.b*k;else if(P.isLightProbe){for(let W=0;W<9;W++)i.probe[W].addScaledVector(P.sh.coefficients[W],k);C++}else if(P.isDirectionalLight){let W=e.get(P);if(W.color.copy(P.color).multiplyScalar(P.intensity),P.castShadow){let $=P.shadow,z=t.get(P);z.shadowIntensity=$.intensity,z.shadowBias=$.bias,z.shadowNormalBias=$.normalBias,z.shadowRadius=$.radius,z.shadowMapSize=$.mapSize,i.directionalShadow[m]=z,i.directionalShadowMap[m]=O,i.directionalShadowMatrix[m]=P.shadow.matrix,y++}i.directional[m]=W,m++}else if(P.isSpotLight){let W=e.get(P);W.position.setFromMatrixPosition(P.matrixWorld),W.color.copy(F).multiplyScalar(k),W.distance=H,W.coneCos=Math.cos(P.angle),W.penumbraCos=Math.cos(P.angle*(1-P.penumbra)),W.decay=P.decay,i.spot[v]=W;let $=P.shadow;if(P.map&&(i.spotLightMap[T]=P.map,T++,$.updateMatrices(P),P.castShadow&&A++),i.spotLightMatrix[v]=$.matrix,P.castShadow){let z=t.get(P);z.shadowIntensity=$.intensity,z.shadowBias=$.bias,z.shadowNormalBias=$.normalBias,z.shadowRadius=$.radius,z.shadowMapSize=$.mapSize,i.spotShadow[v]=z,i.spotShadowMap[v]=O,_++}v++}else if(P.isRectAreaLight){let W=e.get(P);W.color.copy(F).multiplyScalar(k),W.halfWidth.set(P.width*.5,0,0),W.halfHeight.set(0,P.height*.5,0),i.rectArea[p]=W,p++}else if(P.isPointLight){let W=e.get(P);if(W.color.copy(P.color).multiplyScalar(P.intensity),W.distance=P.distance,W.decay=P.decay,P.castShadow){let $=P.shadow,z=t.get(P);z.shadowIntensity=$.intensity,z.shadowBias=$.bias,z.shadowNormalBias=$.normalBias,z.shadowRadius=$.radius,z.shadowMapSize=$.mapSize,z.shadowCameraNear=$.camera.near,z.shadowCameraFar=$.camera.far,i.pointShadow[g]=z,i.pointShadowMap[g]=O,i.pointShadowMatrix[g]=P.shadow.matrix,M++}i.point[g]=W,g++}else if(P.isHemisphereLight){let W=e.get(P);W.skyColor.copy(P.color).multiplyScalar(k),W.groundColor.copy(P.groundColor).multiplyScalar(k),i.hemi[f]=W,f++}}p>0&&(n.has("OES_texture_float_linear")===!0?(i.rectAreaLTC1=ye.LTC_FLOAT_1,i.rectAreaLTC2=ye.LTC_FLOAT_2):(i.rectAreaLTC1=ye.LTC_HALF_1,i.rectAreaLTC2=ye.LTC_HALF_2)),i.ambient[0]=u,i.ambient[1]=h,i.ambient[2]=d;let I=i.hash;(I.directionalLength!==m||I.pointLength!==g||I.spotLength!==v||I.rectAreaLength!==p||I.hemiLength!==f||I.numDirectionalShadows!==y||I.numPointShadows!==M||I.numSpotShadows!==_||I.numSpotMaps!==T||I.numLightProbes!==C)&&(i.directional.length=m,i.spot.length=v,i.rectArea.length=p,i.point.length=g,i.hemi.length=f,i.directionalShadow.length=y,i.directionalShadowMap.length=y,i.pointShadow.length=M,i.pointShadowMap.length=M,i.spotShadow.length=_,i.spotShadowMap.length=_,i.directionalShadowMatrix.length=y,i.pointShadowMatrix.length=M,i.spotLightMatrix.length=_+T-A,i.spotLightMap.length=T,i.numSpotLightShadowsWithMaps=A,i.numLightProbes=C,I.directionalLength=m,I.pointLength=g,I.spotLength=v,I.rectAreaLength=p,I.hemiLength=f,I.numDirectionalShadows=y,I.numPointShadows=M,I.numSpotShadows=_,I.numSpotMaps=T,I.numLightProbes=C,i.version=Y0++)}function c(a,u){let h=0,d=0,m=0,g=0,v=0,p=u.matrixWorldInverse;for(let f=0,y=a.length;f<y;f++){let M=a[f];if(M.isDirectionalLight){let _=i.directional[h];_.direction.setFromMatrixPosition(M.matrixWorld),r.setFromMatrixPosition(M.target.matrixWorld),_.direction.sub(r),_.direction.transformDirection(p),h++}else if(M.isSpotLight){let _=i.spot[m];_.position.setFromMatrixPosition(M.matrixWorld),_.position.applyMatrix4(p),_.direction.setFromMatrixPosition(M.matrixWorld),r.setFromMatrixPosition(M.target.matrixWorld),_.direction.sub(r),_.direction.transformDirection(p),m++}else if(M.isRectAreaLight){let _=i.rectArea[g];_.position.setFromMatrixPosition(M.matrixWorld),_.position.applyMatrix4(p),o.identity(),s.copy(M.matrixWorld),s.premultiply(p),o.extractRotation(s),_.halfWidth.set(M.width*.5,0,0),_.halfHeight.set(0,M.height*.5,0),_.halfWidth.applyMatrix4(o),_.halfHeight.applyMatrix4(o),g++}else if(M.isPointLight){let _=i.point[d];_.position.setFromMatrixPosition(M.matrixWorld),_.position.applyMatrix4(p),d++}else if(M.isHemisphereLight){let _=i.hemi[v];_.direction.setFromMatrixPosition(M.matrixWorld),_.direction.transformDirection(p),v++}}}return{setup:l,setupView:c,state:i}}function Eh(n){let e=new J0(n),t=[],i=[];function r(u){a.camera=u,t.length=0,i.length=0}function s(u){t.push(u)}function o(u){i.push(u)}function l(){e.setup(t)}function c(u){e.setupView(t,u)}let a={lightsArray:t,shadowsArray:i,camera:null,lights:e,transmissionRenderTarget:{}};return{init:r,state:a,setupLights:l,setupLightsView:c,pushLight:s,pushShadow:o}}function Z0(n){let e=new WeakMap;function t(r,s=0){let o=e.get(r),l;return o===void 0?(l=new Eh(n),e.set(r,[l])):s>=o.length?(l=new Eh(n),o.push(l)):l=o[s],l}function i(){e=new WeakMap}return{get:t,dispose:i}}var $0=`void main() {
	gl_Position = vec4( position, 1.0 );
}`,Q0=`uniform sampler2D shadow_pass;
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
}`;function ev(n,e,t){let i=new Wr,r=new it,s=new it,o=new pt,l=new so({depthPacking:Hu}),c=new oo,a={},u=t.maxTextureSize,h={[Dn]:Nt,[Nt]:Dn,[en]:en},d=new hn({defines:{VSM_SAMPLES:8},uniforms:{shadow_pass:{value:null},resolution:{value:new it},radius:{value:4}},vertexShader:$0,fragmentShader:Q0}),m=d.clone();m.defines.HORIZONTAL_PASS=1;let g=new Bt;g.setAttribute("position",new qt(new Float32Array([-1,-1,.5,3,-1,.5,-1,3,.5]),3));let v=new Dt(g,d),p=this;this.enabled=!1,this.autoUpdate=!0,this.needsUpdate=!1,this.type=gl;let f=this.type;this.render=function(A,C,I){if(p.enabled===!1||p.autoUpdate===!1&&p.needsUpdate===!1||A.length===0)return;let S=n.getRenderTarget(),b=n.getActiveCubeFace(),P=n.getActiveMipmapLevel(),F=n.state;F.setBlending(Fn),F.buffers.depth.getReversed()===!0?F.buffers.color.setClear(0,0,0,0):F.buffers.color.setClear(1,1,1,1),F.buffers.depth.setTest(!0),F.setScissorTest(!1);let k=f!==vn&&this.type===vn,H=f===vn&&this.type!==vn;for(let O=0,W=A.length;O<W;O++){let $=A[O],z=$.shadow;if(z===void 0){console.warn("THREE.WebGLShadowMap:",$,"has no shadow.");continue}if(z.autoUpdate===!1&&z.needsUpdate===!1)continue;r.copy(z.mapSize);let ie=z.getFrameExtents();if(r.multiply(ie),s.copy(z.mapSize),(r.x>u||r.y>u)&&(r.x>u&&(s.x=Math.floor(u/ie.x),r.x=s.x*ie.x,z.mapSize.x=s.x),r.y>u&&(s.y=Math.floor(u/ie.y),r.y=s.y*ie.y,z.mapSize.y=s.y)),z.map===null||k===!0||H===!0){let q=this.type!==vn?{minFilter:Qt,magFilter:Qt}:{};z.map!==null&&z.map.dispose(),z.map=new mn(r.x,r.y,q),z.map.texture.name=$.name+".shadowMap",z.camera.updateProjectionMatrix()}n.setRenderTarget(z.map),n.clear();let ge=z.getViewportCount();for(let q=0;q<ge;q++){let oe=z.getViewport(q);o.set(s.x*oe.x,s.y*oe.y,s.x*oe.z,s.y*oe.w),F.viewport(o),z.updateMatrices($,q),i=z.getFrustum(),_(C,I,z.camera,$,this.type)}z.isPointLightShadow!==!0&&this.type===vn&&y(z,I),z.needsUpdate=!1}f=this.type,p.needsUpdate=!1,n.setRenderTarget(S,b,P)};function y(A,C){let I=e.update(v);d.defines.VSM_SAMPLES!==A.blurSamples&&(d.defines.VSM_SAMPLES=A.blurSamples,m.defines.VSM_SAMPLES=A.blurSamples,d.needsUpdate=!0,m.needsUpdate=!0),A.mapPass===null&&(A.mapPass=new mn(r.x,r.y)),d.uniforms.shadow_pass.value=A.map.texture,d.uniforms.resolution.value=A.mapSize,d.uniforms.radius.value=A.radius,n.setRenderTarget(A.mapPass),n.clear(),n.renderBufferDirect(C,null,I,d,v,null),m.uniforms.shadow_pass.value=A.mapPass.texture,m.uniforms.resolution.value=A.mapSize,m.uniforms.radius.value=A.radius,n.setRenderTarget(A.map),n.clear(),n.renderBufferDirect(C,null,I,m,v,null)}function M(A,C,I,S){let b=null,P=I.isPointLight===!0?A.customDistanceMaterial:A.customDepthMaterial;if(P!==void 0)b=P;else if(b=I.isPointLight===!0?c:l,n.localClippingEnabled&&C.clipShadows===!0&&Array.isArray(C.clippingPlanes)&&C.clippingPlanes.length!==0||C.displacementMap&&C.displacementScale!==0||C.alphaMap&&C.alphaTest>0||C.map&&C.alphaTest>0||C.alphaToCoverage===!0){let F=b.uuid,k=C.uuid,H=a[F];H===void 0&&(H={},a[F]=H);let O=H[k];O===void 0&&(O=b.clone(),H[k]=O,C.addEventListener("dispose",T)),b=O}if(b.visible=C.visible,b.wireframe=C.wireframe,S===vn?b.side=C.shadowSide!==null?C.shadowSide:C.side:b.side=C.shadowSide!==null?C.shadowSide:h[C.side],b.alphaMap=C.alphaMap,b.alphaTest=C.alphaToCoverage===!0?.5:C.alphaTest,b.map=C.map,b.clipShadows=C.clipShadows,b.clippingPlanes=C.clippingPlanes,b.clipIntersection=C.clipIntersection,b.displacementMap=C.displacementMap,b.displacementScale=C.displacementScale,b.displacementBias=C.displacementBias,b.wireframeLinewidth=C.wireframeLinewidth,b.linewidth=C.linewidth,I.isPointLight===!0&&b.isMeshDistanceMaterial===!0){let F=n.properties.get(b);F.light=I}return b}function _(A,C,I,S,b){if(A.visible===!1)return;if(A.layers.test(C.layers)&&(A.isMesh||A.isLine||A.isPoints)&&(A.castShadow||A.receiveShadow&&b===vn)&&(!A.frustumCulled||i.intersectsObject(A))){A.modelViewMatrix.multiplyMatrices(I.matrixWorldInverse,A.matrixWorld);let k=e.update(A),H=A.material;if(Array.isArray(H)){let O=k.groups;for(let W=0,$=O.length;W<$;W++){let z=O[W],ie=H[z.materialIndex];if(ie&&ie.visible){let ge=M(A,ie,S,b);A.onBeforeShadow(n,A,C,I,k,ge,z),n.renderBufferDirect(I,null,k,ge,A,z),A.onAfterShadow(n,A,C,I,k,ge,z)}}}else if(H.visible){let O=M(A,H,S,b);A.onBeforeShadow(n,A,C,I,k,O,null),n.renderBufferDirect(I,null,k,O,A,null),A.onAfterShadow(n,A,C,I,k,O,null)}}let F=A.children;for(let k=0,H=F.length;k<H;k++)_(F[k],C,I,S,b)}function T(A){A.target.removeEventListener("dispose",T);for(let I in a){let S=a[I],b=A.target.uuid;b in S&&(S[b].dispose(),delete S[b])}}}var tv={[_o]:xo,[bo]:wo,[So]:Eo,[yi]:Mo,[xo]:_o,[wo]:bo,[Eo]:So,[Mo]:yi};function nv(n,e){function t(){let L=!1,ue=new pt,me=null,Ee=new pt(0,0,0,0);return{setMask:function(re){me!==re&&!L&&(n.colorMask(re,re,re,re),me=re)},setLocked:function(re){L=re},setClear:function(re,ee,Ce,We,at){at===!0&&(re*=We,ee*=We,Ce*=We),ue.set(re,ee,Ce,We),Ee.equals(ue)===!1&&(n.clearColor(re,ee,Ce,We),Ee.copy(ue))},reset:function(){L=!1,me=null,Ee.set(-1,0,0,0)}}}function i(){let L=!1,ue=!1,me=null,Ee=null,re=null;return{setReversed:function(ee){if(ue!==ee){let Ce=e.get("EXT_clip_control");ee?Ce.clipControlEXT(Ce.LOWER_LEFT_EXT,Ce.ZERO_TO_ONE_EXT):Ce.clipControlEXT(Ce.LOWER_LEFT_EXT,Ce.NEGATIVE_ONE_TO_ONE_EXT),ue=ee;let We=re;re=null,this.setClear(We)}},getReversed:function(){return ue},setTest:function(ee){ee?X(n.DEPTH_TEST):fe(n.DEPTH_TEST)},setMask:function(ee){me!==ee&&!L&&(n.depthMask(ee),me=ee)},setFunc:function(ee){if(ue&&(ee=tv[ee]),Ee!==ee){switch(ee){case _o:n.depthFunc(n.NEVER);break;case xo:n.depthFunc(n.ALWAYS);break;case bo:n.depthFunc(n.LESS);break;case yi:n.depthFunc(n.LEQUAL);break;case So:n.depthFunc(n.EQUAL);break;case Mo:n.depthFunc(n.GEQUAL);break;case wo:n.depthFunc(n.GREATER);break;case Eo:n.depthFunc(n.NOTEQUAL);break;default:n.depthFunc(n.LEQUAL)}Ee=ee}},setLocked:function(ee){L=ee},setClear:function(ee){re!==ee&&(ue&&(ee=1-ee),n.clearDepth(ee),re=ee)},reset:function(){L=!1,me=null,Ee=null,re=null,ue=!1}}}function r(){let L=!1,ue=null,me=null,Ee=null,re=null,ee=null,Ce=null,We=null,at=null;return{setTest:function(et){L||(et?X(n.STENCIL_TEST):fe(n.STENCIL_TEST))},setMask:function(et){ue!==et&&!L&&(n.stencilMask(et),ue=et)},setFunc:function(et,wn,fn){(me!==et||Ee!==wn||re!==fn)&&(n.stencilFunc(et,wn,fn),me=et,Ee=wn,re=fn)},setOp:function(et,wn,fn){(ee!==et||Ce!==wn||We!==fn)&&(n.stencilOp(et,wn,fn),ee=et,Ce=wn,We=fn)},setLocked:function(et){L=et},setClear:function(et){at!==et&&(n.clearStencil(et),at=et)},reset:function(){L=!1,ue=null,me=null,Ee=null,re=null,ee=null,Ce=null,We=null,at=null}}}let s=new t,o=new i,l=new r,c=new WeakMap,a=new WeakMap,u={},h={},d=new WeakMap,m=[],g=null,v=!1,p=null,f=null,y=null,M=null,_=null,T=null,A=null,C=new Xe(0,0,0),I=0,S=!1,b=null,P=null,F=null,k=null,H=null,O=n.getParameter(n.MAX_COMBINED_TEXTURE_IMAGE_UNITS),W=!1,$=0,z=n.getParameter(n.VERSION);z.indexOf("WebGL")!==-1?($=parseFloat(/^WebGL (\d)/.exec(z)[1]),W=$>=1):z.indexOf("OpenGL ES")!==-1&&($=parseFloat(/^OpenGL ES (\d)/.exec(z)[1]),W=$>=2);let ie=null,ge={},q=n.getParameter(n.SCISSOR_BOX),oe=n.getParameter(n.VIEWPORT),de=new pt().fromArray(q),le=new pt().fromArray(oe);function he(L,ue,me,Ee){let re=new Uint8Array(4),ee=n.createTexture();n.bindTexture(L,ee),n.texParameteri(L,n.TEXTURE_MIN_FILTER,n.NEAREST),n.texParameteri(L,n.TEXTURE_MAG_FILTER,n.NEAREST);for(let Ce=0;Ce<me;Ce++)L===n.TEXTURE_3D||L===n.TEXTURE_2D_ARRAY?n.texImage3D(ue,0,n.RGBA,1,1,Ee,0,n.RGBA,n.UNSIGNED_BYTE,re):n.texImage2D(ue+Ce,0,n.RGBA,1,1,0,n.RGBA,n.UNSIGNED_BYTE,re);return ee}let B={};B[n.TEXTURE_2D]=he(n.TEXTURE_2D,n.TEXTURE_2D,1),B[n.TEXTURE_CUBE_MAP]=he(n.TEXTURE_CUBE_MAP,n.TEXTURE_CUBE_MAP_POSITIVE_X,6),B[n.TEXTURE_2D_ARRAY]=he(n.TEXTURE_2D_ARRAY,n.TEXTURE_2D_ARRAY,1,1),B[n.TEXTURE_3D]=he(n.TEXTURE_3D,n.TEXTURE_3D,1,1),s.setClear(0,0,0,1),o.setClear(1),l.setClear(0),X(n.DEPTH_TEST),o.setFunc(yi),Le(!1),ne(ml),X(n.CULL_FACE),Be(Fn);function X(L){u[L]!==!0&&(n.enable(L),u[L]=!0)}function fe(L){u[L]!==!1&&(n.disable(L),u[L]=!1)}function we(L,ue){return h[L]!==ue?(n.bindFramebuffer(L,ue),h[L]=ue,L===n.DRAW_FRAMEBUFFER&&(h[n.FRAMEBUFFER]=ue),L===n.FRAMEBUFFER&&(h[n.DRAW_FRAMEBUFFER]=ue),!0):!1}function Se(L,ue){let me=m,Ee=!1;if(L){me=d.get(ue),me===void 0&&(me=[],d.set(ue,me));let re=L.textures;if(me.length!==re.length||me[0]!==n.COLOR_ATTACHMENT0){for(let ee=0,Ce=re.length;ee<Ce;ee++)me[ee]=n.COLOR_ATTACHMENT0+ee;me.length=re.length,Ee=!0}}else me[0]!==n.BACK&&(me[0]=n.BACK,Ee=!0);Ee&&n.drawBuffers(me)}function He(L){return g!==L?(n.useProgram(L),g=L,!0):!1}let Ke={[$n]:n.FUNC_ADD,[pu]:n.FUNC_SUBTRACT,[mu]:n.FUNC_REVERSE_SUBTRACT};Ke[gu]=n.MIN,Ke[vu]=n.MAX;let R={[yu]:n.ZERO,[_u]:n.ONE,[xu]:n.SRC_COLOR,[js]:n.SRC_ALPHA,[Tu]:n.SRC_ALPHA_SATURATE,[wu]:n.DST_COLOR,[Su]:n.DST_ALPHA,[bu]:n.ONE_MINUS_SRC_COLOR,[qs]:n.ONE_MINUS_SRC_ALPHA,[Eu]:n.ONE_MINUS_DST_COLOR,[Mu]:n.ONE_MINUS_DST_ALPHA,[Au]:n.CONSTANT_COLOR,[Cu]:n.ONE_MINUS_CONSTANT_COLOR,[Ru]:n.CONSTANT_ALPHA,[Pu]:n.ONE_MINUS_CONSTANT_ALPHA};function Be(L,ue,me,Ee,re,ee,Ce,We,at,et){if(L===Fn){v===!0&&(fe(n.BLEND),v=!1);return}if(v===!1&&(X(n.BLEND),v=!0),L!==fu){if(L!==p||et!==S){if((f!==$n||_!==$n)&&(n.blendEquation(n.FUNC_ADD),f=$n,_=$n),et)switch(L){case vi:n.blendFuncSeparate(n.ONE,n.ONE_MINUS_SRC_ALPHA,n.ONE,n.ONE_MINUS_SRC_ALPHA);break;case Si:n.blendFunc(n.ONE,n.ONE);break;case vl:n.blendFuncSeparate(n.ZERO,n.ONE_MINUS_SRC_COLOR,n.ZERO,n.ONE);break;case yl:n.blendFuncSeparate(n.DST_COLOR,n.ONE_MINUS_SRC_ALPHA,n.ZERO,n.ONE);break;default:console.error("THREE.WebGLState: Invalid blending: ",L);break}else switch(L){case vi:n.blendFuncSeparate(n.SRC_ALPHA,n.ONE_MINUS_SRC_ALPHA,n.ONE,n.ONE_MINUS_SRC_ALPHA);break;case Si:n.blendFuncSeparate(n.SRC_ALPHA,n.ONE,n.ONE,n.ONE);break;case vl:console.error("THREE.WebGLState: SubtractiveBlending requires material.premultipliedAlpha = true");break;case yl:console.error("THREE.WebGLState: MultiplyBlending requires material.premultipliedAlpha = true");break;default:console.error("THREE.WebGLState: Invalid blending: ",L);break}y=null,M=null,T=null,A=null,C.set(0,0,0),I=0,p=L,S=et}return}re=re||ue,ee=ee||me,Ce=Ce||Ee,(ue!==f||re!==_)&&(n.blendEquationSeparate(Ke[ue],Ke[re]),f=ue,_=re),(me!==y||Ee!==M||ee!==T||Ce!==A)&&(n.blendFuncSeparate(R[me],R[Ee],R[ee],R[Ce]),y=me,M=Ee,T=ee,A=Ce),(We.equals(C)===!1||at!==I)&&(n.blendColor(We.r,We.g,We.b,at),C.copy(We),I=at),p=L,S=!1}function Ae(L,ue){L.side===en?fe(n.CULL_FACE):X(n.CULL_FACE);let me=L.side===Nt;ue&&(me=!me),Le(me),L.blending===vi&&L.transparent===!1?Be(Fn):Be(L.blending,L.blendEquation,L.blendSrc,L.blendDst,L.blendEquationAlpha,L.blendSrcAlpha,L.blendDstAlpha,L.blendColor,L.blendAlpha,L.premultipliedAlpha),o.setFunc(L.depthFunc),o.setTest(L.depthTest),o.setMask(L.depthWrite),s.setMask(L.colorWrite);let Ee=L.stencilWrite;l.setTest(Ee),Ee&&(l.setMask(L.stencilWriteMask),l.setFunc(L.stencilFunc,L.stencilRef,L.stencilFuncMask),l.setOp(L.stencilFail,L.stencilZFail,L.stencilZPass)),ae(L.polygonOffset,L.polygonOffsetFactor,L.polygonOffsetUnits),L.alphaToCoverage===!0?X(n.SAMPLE_ALPHA_TO_COVERAGE):fe(n.SAMPLE_ALPHA_TO_COVERAGE)}function Le(L){b!==L&&(L?n.frontFace(n.CW):n.frontFace(n.CCW),b=L)}function ne(L){L!==uu?(X(n.CULL_FACE),L!==P&&(L===ml?n.cullFace(n.BACK):L===hu?n.cullFace(n.FRONT):n.cullFace(n.FRONT_AND_BACK))):fe(n.CULL_FACE),P=L}function Oe(L){L!==F&&(W&&n.lineWidth(L),F=L)}function ae(L,ue,me){L?(X(n.POLYGON_OFFSET_FILL),(k!==ue||H!==me)&&(n.polygonOffset(ue,me),k=ue,H=me)):fe(n.POLYGON_OFFSET_FILL)}function Ue(L){L?X(n.SCISSOR_TEST):fe(n.SCISSOR_TEST)}function Y(L){L===void 0&&(L=n.TEXTURE0+O-1),ie!==L&&(n.activeTexture(L),ie=L)}function ve(L,ue,me){me===void 0&&(ie===null?me=n.TEXTURE0+O-1:me=ie);let Ee=ge[me];Ee===void 0&&(Ee={type:void 0,texture:void 0},ge[me]=Ee),(Ee.type!==L||Ee.texture!==ue)&&(ie!==me&&(n.activeTexture(me),ie=me),n.bindTexture(L,ue||B[L]),Ee.type=L,Ee.texture=ue)}function E(){let L=ge[ie];L!==void 0&&L.type!==void 0&&(n.bindTexture(L.type,null),L.type=void 0,L.texture=void 0)}function x(){try{n.compressedTexImage2D(...arguments)}catch(L){console.error("THREE.WebGLState:",L)}}function N(){try{n.compressedTexImage3D(...arguments)}catch(L){console.error("THREE.WebGLState:",L)}}function J(){try{n.texSubImage2D(...arguments)}catch(L){console.error("THREE.WebGLState:",L)}}function te(){try{n.texSubImage3D(...arguments)}catch(L){console.error("THREE.WebGLState:",L)}}function K(){try{n.compressedTexSubImage2D(...arguments)}catch(L){console.error("THREE.WebGLState:",L)}}function De(){try{n.compressedTexSubImage3D(...arguments)}catch(L){console.error("THREE.WebGLState:",L)}}function pe(){try{n.texStorage2D(...arguments)}catch(L){console.error("THREE.WebGLState:",L)}}function Re(){try{n.texStorage3D(...arguments)}catch(L){console.error("THREE.WebGLState:",L)}}function Pe(){try{n.texImage2D(...arguments)}catch(L){console.error("THREE.WebGLState:",L)}}function ce(){try{n.texImage3D(...arguments)}catch(L){console.error("THREE.WebGLState:",L)}}function be(L){de.equals(L)===!1&&(n.scissor(L.x,L.y,L.z,L.w),de.copy(L))}function ze(L){le.equals(L)===!1&&(n.viewport(L.x,L.y,L.z,L.w),le.copy(L))}function Ie(L,ue){let me=a.get(ue);me===void 0&&(me=new WeakMap,a.set(ue,me));let Ee=me.get(L);Ee===void 0&&(Ee=n.getUniformBlockIndex(ue,L.name),me.set(L,Ee))}function _e(L,ue){let Ee=a.get(ue).get(L);c.get(ue)!==Ee&&(n.uniformBlockBinding(ue,Ee,L.__bindingPointIndex),c.set(ue,Ee))}function qe(){n.disable(n.BLEND),n.disable(n.CULL_FACE),n.disable(n.DEPTH_TEST),n.disable(n.POLYGON_OFFSET_FILL),n.disable(n.SCISSOR_TEST),n.disable(n.STENCIL_TEST),n.disable(n.SAMPLE_ALPHA_TO_COVERAGE),n.blendEquation(n.FUNC_ADD),n.blendFunc(n.ONE,n.ZERO),n.blendFuncSeparate(n.ONE,n.ZERO,n.ONE,n.ZERO),n.blendColor(0,0,0,0),n.colorMask(!0,!0,!0,!0),n.clearColor(0,0,0,0),n.depthMask(!0),n.depthFunc(n.LESS),o.setReversed(!1),n.clearDepth(1),n.stencilMask(4294967295),n.stencilFunc(n.ALWAYS,0,4294967295),n.stencilOp(n.KEEP,n.KEEP,n.KEEP),n.clearStencil(0),n.cullFace(n.BACK),n.frontFace(n.CCW),n.polygonOffset(0,0),n.activeTexture(n.TEXTURE0),n.bindFramebuffer(n.FRAMEBUFFER,null),n.bindFramebuffer(n.DRAW_FRAMEBUFFER,null),n.bindFramebuffer(n.READ_FRAMEBUFFER,null),n.useProgram(null),n.lineWidth(1),n.scissor(0,0,n.canvas.width,n.canvas.height),n.viewport(0,0,n.canvas.width,n.canvas.height),u={},ie=null,ge={},h={},d=new WeakMap,m=[],g=null,v=!1,p=null,f=null,y=null,M=null,_=null,T=null,A=null,C=new Xe(0,0,0),I=0,S=!1,b=null,P=null,F=null,k=null,H=null,de.set(0,0,n.canvas.width,n.canvas.height),le.set(0,0,n.canvas.width,n.canvas.height),s.reset(),o.reset(),l.reset()}return{buffers:{color:s,depth:o,stencil:l},enable:X,disable:fe,bindFramebuffer:we,drawBuffers:Se,useProgram:He,setBlending:Be,setMaterial:Ae,setFlipSided:Le,setCullFace:ne,setLineWidth:Oe,setPolygonOffset:ae,setScissorTest:Ue,activeTexture:Y,bindTexture:ve,unbindTexture:E,compressedTexImage2D:x,compressedTexImage3D:N,texImage2D:Pe,texImage3D:ce,updateUBOMapping:Ie,uniformBlockBinding:_e,texStorage2D:pe,texStorage3D:Re,texSubImage2D:J,texSubImage3D:te,compressedTexSubImage2D:K,compressedTexSubImage3D:De,scissor:be,viewport:ze,reset:qe}}function iv(n,e,t,i,r,s,o){let l=e.has("WEBGL_multisampled_render_to_texture")?e.get("WEBGL_multisampled_render_to_texture"):null,c=typeof navigator>"u"?!1:/OculusBrowser/g.test(navigator.userAgent),a=new it,u=new WeakMap,h,d=new WeakMap,m=!1;try{m=typeof OffscreenCanvas<"u"&&new OffscreenCanvas(1,1).getContext("2d")!==null}catch{}function g(E,x){return m?new OffscreenCanvas(E,x):Ur("canvas")}function v(E,x,N){let J=1,te=ve(E);if((te.width>N||te.height>N)&&(J=N/Math.max(te.width,te.height)),J<1)if(typeof HTMLImageElement<"u"&&E instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&E instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&E instanceof ImageBitmap||typeof VideoFrame<"u"&&E instanceof VideoFrame){let K=Math.floor(J*te.width),De=Math.floor(J*te.height);h===void 0&&(h=g(K,De));let pe=x?g(K,De):h;return pe.width=K,pe.height=De,pe.getContext("2d").drawImage(E,0,0,K,De),console.warn("THREE.WebGLRenderer: Texture has been resized from ("+te.width+"x"+te.height+") to ("+K+"x"+De+")."),pe}else return"data"in E&&console.warn("THREE.WebGLRenderer: Image in DataTexture is too big ("+te.width+"x"+te.height+")."),E;return E}function p(E){return E.generateMipmaps}function f(E){n.generateMipmap(E)}function y(E){return E.isWebGLCubeRenderTarget?n.TEXTURE_CUBE_MAP:E.isWebGL3DRenderTarget?n.TEXTURE_3D:E.isWebGLArrayRenderTarget||E.isCompressedArrayTexture?n.TEXTURE_2D_ARRAY:n.TEXTURE_2D}function M(E,x,N,J,te=!1){if(E!==null){if(n[E]!==void 0)return n[E];console.warn("THREE.WebGLRenderer: Attempt to use non-existing WebGL internal format '"+E+"'")}let K=x;if(x===n.RED&&(N===n.FLOAT&&(K=n.R32F),N===n.HALF_FLOAT&&(K=n.R16F),N===n.UNSIGNED_BYTE&&(K=n.R8)),x===n.RED_INTEGER&&(N===n.UNSIGNED_BYTE&&(K=n.R8UI),N===n.UNSIGNED_SHORT&&(K=n.R16UI),N===n.UNSIGNED_INT&&(K=n.R32UI),N===n.BYTE&&(K=n.R8I),N===n.SHORT&&(K=n.R16I),N===n.INT&&(K=n.R32I)),x===n.RG&&(N===n.FLOAT&&(K=n.RG32F),N===n.HALF_FLOAT&&(K=n.RG16F),N===n.UNSIGNED_BYTE&&(K=n.RG8)),x===n.RG_INTEGER&&(N===n.UNSIGNED_BYTE&&(K=n.RG8UI),N===n.UNSIGNED_SHORT&&(K=n.RG16UI),N===n.UNSIGNED_INT&&(K=n.RG32UI),N===n.BYTE&&(K=n.RG8I),N===n.SHORT&&(K=n.RG16I),N===n.INT&&(K=n.RG32I)),x===n.RGB_INTEGER&&(N===n.UNSIGNED_BYTE&&(K=n.RGB8UI),N===n.UNSIGNED_SHORT&&(K=n.RGB16UI),N===n.UNSIGNED_INT&&(K=n.RGB32UI),N===n.BYTE&&(K=n.RGB8I),N===n.SHORT&&(K=n.RGB16I),N===n.INT&&(K=n.RGB32I)),x===n.RGBA_INTEGER&&(N===n.UNSIGNED_BYTE&&(K=n.RGBA8UI),N===n.UNSIGNED_SHORT&&(K=n.RGBA16UI),N===n.UNSIGNED_INT&&(K=n.RGBA32UI),N===n.BYTE&&(K=n.RGBA8I),N===n.SHORT&&(K=n.RGBA16I),N===n.INT&&(K=n.RGBA32I)),x===n.RGB&&(N===n.UNSIGNED_INT_5_9_9_9_REV&&(K=n.RGB9_E5),N===n.UNSIGNED_INT_10F_11F_11F_REV&&(K=n.R11F_G11F_B10F)),x===n.RGBA){let De=te?Dr:$e.getTransfer(J);N===n.FLOAT&&(K=n.RGBA32F),N===n.HALF_FLOAT&&(K=n.RGBA16F),N===n.UNSIGNED_BYTE&&(K=De===nt?n.SRGB8_ALPHA8:n.RGBA8),N===n.UNSIGNED_SHORT_4_4_4_4&&(K=n.RGBA4),N===n.UNSIGNED_SHORT_5_5_5_1&&(K=n.RGB5_A1)}return(K===n.R16F||K===n.R32F||K===n.RG16F||K===n.RG32F||K===n.RGBA16F||K===n.RGBA32F)&&e.get("EXT_color_buffer_float"),K}function _(E,x){let N;return E?x===null||x===si||x===or?N=n.DEPTH24_STENCIL8:x===_n?N=n.DEPTH32F_STENCIL8:x===rr&&(N=n.DEPTH24_STENCIL8,console.warn("DepthTexture: 16 bit depth attachment is not supported with stencil. Using 24-bit attachment.")):x===null||x===si||x===or?N=n.DEPTH_COMPONENT24:x===_n?N=n.DEPTH_COMPONENT32F:x===rr&&(N=n.DEPTH_COMPONENT16),N}function T(E,x){return p(E)===!0||E.isFramebufferTexture&&E.minFilter!==Qt&&E.minFilter!==un?Math.log2(Math.max(x.width,x.height))+1:E.mipmaps!==void 0&&E.mipmaps.length>0?E.mipmaps.length:E.isCompressedTexture&&Array.isArray(E.image)?x.mipmaps.length:1}function A(E){let x=E.target;x.removeEventListener("dispose",A),I(x),x.isVideoTexture&&u.delete(x)}function C(E){let x=E.target;x.removeEventListener("dispose",C),b(x)}function I(E){let x=i.get(E);if(x.__webglInit===void 0)return;let N=E.source,J=d.get(N);if(J){let te=J[x.__cacheKey];te.usedTimes--,te.usedTimes===0&&S(E),Object.keys(J).length===0&&d.delete(N)}i.remove(E)}function S(E){let x=i.get(E);n.deleteTexture(x.__webglTexture);let N=E.source,J=d.get(N);delete J[x.__cacheKey],o.memory.textures--}function b(E){let x=i.get(E);if(E.depthTexture&&(E.depthTexture.dispose(),i.remove(E.depthTexture)),E.isWebGLCubeRenderTarget)for(let J=0;J<6;J++){if(Array.isArray(x.__webglFramebuffer[J]))for(let te=0;te<x.__webglFramebuffer[J].length;te++)n.deleteFramebuffer(x.__webglFramebuffer[J][te]);else n.deleteFramebuffer(x.__webglFramebuffer[J]);x.__webglDepthbuffer&&n.deleteRenderbuffer(x.__webglDepthbuffer[J])}else{if(Array.isArray(x.__webglFramebuffer))for(let J=0;J<x.__webglFramebuffer.length;J++)n.deleteFramebuffer(x.__webglFramebuffer[J]);else n.deleteFramebuffer(x.__webglFramebuffer);if(x.__webglDepthbuffer&&n.deleteRenderbuffer(x.__webglDepthbuffer),x.__webglMultisampledFramebuffer&&n.deleteFramebuffer(x.__webglMultisampledFramebuffer),x.__webglColorRenderbuffer)for(let J=0;J<x.__webglColorRenderbuffer.length;J++)x.__webglColorRenderbuffer[J]&&n.deleteRenderbuffer(x.__webglColorRenderbuffer[J]);x.__webglDepthRenderbuffer&&n.deleteRenderbuffer(x.__webglDepthRenderbuffer)}let N=E.textures;for(let J=0,te=N.length;J<te;J++){let K=i.get(N[J]);K.__webglTexture&&(n.deleteTexture(K.__webglTexture),o.memory.textures--),i.remove(N[J])}i.remove(E)}let P=0;function F(){P=0}function k(){let E=P;return E>=r.maxTextures&&console.warn("THREE.WebGLTextures: Trying to use "+E+" texture units while this GPU supports only "+r.maxTextures),P+=1,E}function H(E){let x=[];return x.push(E.wrapS),x.push(E.wrapT),x.push(E.wrapR||0),x.push(E.magFilter),x.push(E.minFilter),x.push(E.anisotropy),x.push(E.internalFormat),x.push(E.format),x.push(E.type),x.push(E.generateMipmaps),x.push(E.premultiplyAlpha),x.push(E.flipY),x.push(E.unpackAlignment),x.push(E.colorSpace),x.join()}function O(E,x){let N=i.get(E);if(E.isVideoTexture&&Ue(E),E.isRenderTargetTexture===!1&&E.isExternalTexture!==!0&&E.version>0&&N.__version!==E.version){let J=E.image;if(J===null)console.warn("THREE.WebGLRenderer: Texture marked for update but no image data found.");else if(J.complete===!1)console.warn("THREE.WebGLRenderer: Texture marked for update but image is incomplete");else{B(N,E,x);return}}else E.isExternalTexture&&(N.__webglTexture=E.sourceTexture?E.sourceTexture:null);t.bindTexture(n.TEXTURE_2D,N.__webglTexture,n.TEXTURE0+x)}function W(E,x){let N=i.get(E);if(E.isRenderTargetTexture===!1&&E.version>0&&N.__version!==E.version){B(N,E,x);return}t.bindTexture(n.TEXTURE_2D_ARRAY,N.__webglTexture,n.TEXTURE0+x)}function $(E,x){let N=i.get(E);if(E.isRenderTargetTexture===!1&&E.version>0&&N.__version!==E.version){B(N,E,x);return}t.bindTexture(n.TEXTURE_3D,N.__webglTexture,n.TEXTURE0+x)}function z(E,x){let N=i.get(E);if(E.version>0&&N.__version!==E.version){X(N,E,x);return}t.bindTexture(n.TEXTURE_CUBE_MAP,N.__webglTexture,n.TEXTURE0+x)}let ie={[Xs]:n.REPEAT,[Zn]:n.CLAMP_TO_EDGE,[Ys]:n.MIRRORED_REPEAT},ge={[Qt]:n.NEAREST,[zu]:n.NEAREST_MIPMAP_NEAREST,[Zr]:n.NEAREST_MIPMAP_LINEAR,[un]:n.LINEAR,[Co]:n.LINEAR_MIPMAP_NEAREST,[ri]:n.LINEAR_MIPMAP_LINEAR},q={[ju]:n.NEVER,[Zu]:n.ALWAYS,[qu]:n.LESS,[Rl]:n.LEQUAL,[Xu]:n.EQUAL,[Ju]:n.GEQUAL,[Yu]:n.GREATER,[Ku]:n.NOTEQUAL};function oe(E,x){if(x.type===_n&&e.has("OES_texture_float_linear")===!1&&(x.magFilter===un||x.magFilter===Co||x.magFilter===Zr||x.magFilter===ri||x.minFilter===un||x.minFilter===Co||x.minFilter===Zr||x.minFilter===ri)&&console.warn("THREE.WebGLRenderer: Unable to use linear filtering with floating point textures. OES_texture_float_linear not supported on this device."),n.texParameteri(E,n.TEXTURE_WRAP_S,ie[x.wrapS]),n.texParameteri(E,n.TEXTURE_WRAP_T,ie[x.wrapT]),(E===n.TEXTURE_3D||E===n.TEXTURE_2D_ARRAY)&&n.texParameteri(E,n.TEXTURE_WRAP_R,ie[x.wrapR]),n.texParameteri(E,n.TEXTURE_MAG_FILTER,ge[x.magFilter]),n.texParameteri(E,n.TEXTURE_MIN_FILTER,ge[x.minFilter]),x.compareFunction&&(n.texParameteri(E,n.TEXTURE_COMPARE_MODE,n.COMPARE_REF_TO_TEXTURE),n.texParameteri(E,n.TEXTURE_COMPARE_FUNC,q[x.compareFunction])),e.has("EXT_texture_filter_anisotropic")===!0){if(x.magFilter===Qt||x.minFilter!==Zr&&x.minFilter!==ri||x.type===_n&&e.has("OES_texture_float_linear")===!1)return;if(x.anisotropy>1||i.get(x).__currentAnisotropy){let N=e.get("EXT_texture_filter_anisotropic");n.texParameterf(E,N.TEXTURE_MAX_ANISOTROPY_EXT,Math.min(x.anisotropy,r.getMaxAnisotropy())),i.get(x).__currentAnisotropy=x.anisotropy}}}function de(E,x){let N=!1;E.__webglInit===void 0&&(E.__webglInit=!0,x.addEventListener("dispose",A));let J=x.source,te=d.get(J);te===void 0&&(te={},d.set(J,te));let K=H(x);if(K!==E.__cacheKey){te[K]===void 0&&(te[K]={texture:n.createTexture(),usedTimes:0},o.memory.textures++,N=!0),te[K].usedTimes++;let De=te[E.__cacheKey];De!==void 0&&(te[E.__cacheKey].usedTimes--,De.usedTimes===0&&S(x)),E.__cacheKey=K,E.__webglTexture=te[K].texture}return N}function le(E,x,N){return Math.floor(Math.floor(E/N)/x)}function he(E,x,N,J){let K=E.updateRanges;if(K.length===0)t.texSubImage2D(n.TEXTURE_2D,0,0,0,x.width,x.height,N,J,x.data);else{K.sort((ce,be)=>ce.start-be.start);let De=0;for(let ce=1;ce<K.length;ce++){let be=K[De],ze=K[ce],Ie=be.start+be.count,_e=le(ze.start,x.width,4),qe=le(be.start,x.width,4);ze.start<=Ie+1&&_e===qe&&le(ze.start+ze.count-1,x.width,4)===_e?be.count=Math.max(be.count,ze.start+ze.count-be.start):(++De,K[De]=ze)}K.length=De+1;let pe=n.getParameter(n.UNPACK_ROW_LENGTH),Re=n.getParameter(n.UNPACK_SKIP_PIXELS),Pe=n.getParameter(n.UNPACK_SKIP_ROWS);n.pixelStorei(n.UNPACK_ROW_LENGTH,x.width);for(let ce=0,be=K.length;ce<be;ce++){let ze=K[ce],Ie=Math.floor(ze.start/4),_e=Math.ceil(ze.count/4),qe=Ie%x.width,L=Math.floor(Ie/x.width),ue=_e,me=1;n.pixelStorei(n.UNPACK_SKIP_PIXELS,qe),n.pixelStorei(n.UNPACK_SKIP_ROWS,L),t.texSubImage2D(n.TEXTURE_2D,0,qe,L,ue,me,N,J,x.data)}E.clearUpdateRanges(),n.pixelStorei(n.UNPACK_ROW_LENGTH,pe),n.pixelStorei(n.UNPACK_SKIP_PIXELS,Re),n.pixelStorei(n.UNPACK_SKIP_ROWS,Pe)}}function B(E,x,N){let J=n.TEXTURE_2D;(x.isDataArrayTexture||x.isCompressedArrayTexture)&&(J=n.TEXTURE_2D_ARRAY),x.isData3DTexture&&(J=n.TEXTURE_3D);let te=de(E,x),K=x.source;t.bindTexture(J,E.__webglTexture,n.TEXTURE0+N);let De=i.get(K);if(K.version!==De.__version||te===!0){t.activeTexture(n.TEXTURE0+N);let pe=$e.getPrimaries($e.workingColorSpace),Re=x.colorSpace===kn?null:$e.getPrimaries(x.colorSpace),Pe=x.colorSpace===kn||pe===Re?n.NONE:n.BROWSER_DEFAULT_WEBGL;n.pixelStorei(n.UNPACK_FLIP_Y_WEBGL,x.flipY),n.pixelStorei(n.UNPACK_PREMULTIPLY_ALPHA_WEBGL,x.premultiplyAlpha),n.pixelStorei(n.UNPACK_ALIGNMENT,x.unpackAlignment),n.pixelStorei(n.UNPACK_COLORSPACE_CONVERSION_WEBGL,Pe);let ce=v(x.image,!1,r.maxTextureSize);ce=Y(x,ce);let be=s.convert(x.format,x.colorSpace),ze=s.convert(x.type),Ie=M(x.internalFormat,be,ze,x.colorSpace,x.isVideoTexture);oe(J,x);let _e,qe=x.mipmaps,L=x.isVideoTexture!==!0,ue=De.__version===void 0||te===!0,me=K.dataReady,Ee=T(x,ce);if(x.isDepthTexture)Ie=_(x.format===ar,x.type),ue&&(L?t.texStorage2D(n.TEXTURE_2D,1,Ie,ce.width,ce.height):t.texImage2D(n.TEXTURE_2D,0,Ie,ce.width,ce.height,0,be,ze,null));else if(x.isDataTexture)if(qe.length>0){L&&ue&&t.texStorage2D(n.TEXTURE_2D,Ee,Ie,qe[0].width,qe[0].height);for(let re=0,ee=qe.length;re<ee;re++)_e=qe[re],L?me&&t.texSubImage2D(n.TEXTURE_2D,re,0,0,_e.width,_e.height,be,ze,_e.data):t.texImage2D(n.TEXTURE_2D,re,Ie,_e.width,_e.height,0,be,ze,_e.data);x.generateMipmaps=!1}else L?(ue&&t.texStorage2D(n.TEXTURE_2D,Ee,Ie,ce.width,ce.height),me&&he(x,ce,be,ze)):t.texImage2D(n.TEXTURE_2D,0,Ie,ce.width,ce.height,0,be,ze,ce.data);else if(x.isCompressedTexture)if(x.isCompressedArrayTexture){L&&ue&&t.texStorage3D(n.TEXTURE_2D_ARRAY,Ee,Ie,qe[0].width,qe[0].height,ce.depth);for(let re=0,ee=qe.length;re<ee;re++)if(_e=qe[re],x.format!==tn)if(be!==null)if(L){if(me)if(x.layerUpdates.size>0){let Ce=Ul(_e.width,_e.height,x.format,x.type);for(let We of x.layerUpdates){let at=_e.data.subarray(We*Ce/_e.data.BYTES_PER_ELEMENT,(We+1)*Ce/_e.data.BYTES_PER_ELEMENT);t.compressedTexSubImage3D(n.TEXTURE_2D_ARRAY,re,0,0,We,_e.width,_e.height,1,be,at)}x.clearLayerUpdates()}else t.compressedTexSubImage3D(n.TEXTURE_2D_ARRAY,re,0,0,0,_e.width,_e.height,ce.depth,be,_e.data)}else t.compressedTexImage3D(n.TEXTURE_2D_ARRAY,re,Ie,_e.width,_e.height,ce.depth,0,_e.data,0,0);else console.warn("THREE.WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()");else L?me&&t.texSubImage3D(n.TEXTURE_2D_ARRAY,re,0,0,0,_e.width,_e.height,ce.depth,be,ze,_e.data):t.texImage3D(n.TEXTURE_2D_ARRAY,re,Ie,_e.width,_e.height,ce.depth,0,be,ze,_e.data)}else{L&&ue&&t.texStorage2D(n.TEXTURE_2D,Ee,Ie,qe[0].width,qe[0].height);for(let re=0,ee=qe.length;re<ee;re++)_e=qe[re],x.format!==tn?be!==null?L?me&&t.compressedTexSubImage2D(n.TEXTURE_2D,re,0,0,_e.width,_e.height,be,_e.data):t.compressedTexImage2D(n.TEXTURE_2D,re,Ie,_e.width,_e.height,0,_e.data):console.warn("THREE.WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()"):L?me&&t.texSubImage2D(n.TEXTURE_2D,re,0,0,_e.width,_e.height,be,ze,_e.data):t.texImage2D(n.TEXTURE_2D,re,Ie,_e.width,_e.height,0,be,ze,_e.data)}else if(x.isDataArrayTexture)if(L){if(ue&&t.texStorage3D(n.TEXTURE_2D_ARRAY,Ee,Ie,ce.width,ce.height,ce.depth),me)if(x.layerUpdates.size>0){let re=Ul(ce.width,ce.height,x.format,x.type);for(let ee of x.layerUpdates){let Ce=ce.data.subarray(ee*re/ce.data.BYTES_PER_ELEMENT,(ee+1)*re/ce.data.BYTES_PER_ELEMENT);t.texSubImage3D(n.TEXTURE_2D_ARRAY,0,0,0,ee,ce.width,ce.height,1,be,ze,Ce)}x.clearLayerUpdates()}else t.texSubImage3D(n.TEXTURE_2D_ARRAY,0,0,0,0,ce.width,ce.height,ce.depth,be,ze,ce.data)}else t.texImage3D(n.TEXTURE_2D_ARRAY,0,Ie,ce.width,ce.height,ce.depth,0,be,ze,ce.data);else if(x.isData3DTexture)L?(ue&&t.texStorage3D(n.TEXTURE_3D,Ee,Ie,ce.width,ce.height,ce.depth),me&&t.texSubImage3D(n.TEXTURE_3D,0,0,0,0,ce.width,ce.height,ce.depth,be,ze,ce.data)):t.texImage3D(n.TEXTURE_3D,0,Ie,ce.width,ce.height,ce.depth,0,be,ze,ce.data);else if(x.isFramebufferTexture){if(ue)if(L)t.texStorage2D(n.TEXTURE_2D,Ee,Ie,ce.width,ce.height);else{let re=ce.width,ee=ce.height;for(let Ce=0;Ce<Ee;Ce++)t.texImage2D(n.TEXTURE_2D,Ce,Ie,re,ee,0,be,ze,null),re>>=1,ee>>=1}}else if(qe.length>0){if(L&&ue){let re=ve(qe[0]);t.texStorage2D(n.TEXTURE_2D,Ee,Ie,re.width,re.height)}for(let re=0,ee=qe.length;re<ee;re++)_e=qe[re],L?me&&t.texSubImage2D(n.TEXTURE_2D,re,0,0,be,ze,_e):t.texImage2D(n.TEXTURE_2D,re,Ie,be,ze,_e);x.generateMipmaps=!1}else if(L){if(ue){let re=ve(ce);t.texStorage2D(n.TEXTURE_2D,Ee,Ie,re.width,re.height)}me&&t.texSubImage2D(n.TEXTURE_2D,0,0,0,be,ze,ce)}else t.texImage2D(n.TEXTURE_2D,0,Ie,be,ze,ce);p(x)&&f(J),De.__version=K.version,x.onUpdate&&x.onUpdate(x)}E.__version=x.version}function X(E,x,N){if(x.image.length!==6)return;let J=de(E,x),te=x.source;t.bindTexture(n.TEXTURE_CUBE_MAP,E.__webglTexture,n.TEXTURE0+N);let K=i.get(te);if(te.version!==K.__version||J===!0){t.activeTexture(n.TEXTURE0+N);let De=$e.getPrimaries($e.workingColorSpace),pe=x.colorSpace===kn?null:$e.getPrimaries(x.colorSpace),Re=x.colorSpace===kn||De===pe?n.NONE:n.BROWSER_DEFAULT_WEBGL;n.pixelStorei(n.UNPACK_FLIP_Y_WEBGL,x.flipY),n.pixelStorei(n.UNPACK_PREMULTIPLY_ALPHA_WEBGL,x.premultiplyAlpha),n.pixelStorei(n.UNPACK_ALIGNMENT,x.unpackAlignment),n.pixelStorei(n.UNPACK_COLORSPACE_CONVERSION_WEBGL,Re);let Pe=x.isCompressedTexture||x.image[0].isCompressedTexture,ce=x.image[0]&&x.image[0].isDataTexture,be=[];for(let ee=0;ee<6;ee++)!Pe&&!ce?be[ee]=v(x.image[ee],!0,r.maxCubemapSize):be[ee]=ce?x.image[ee].image:x.image[ee],be[ee]=Y(x,be[ee]);let ze=be[0],Ie=s.convert(x.format,x.colorSpace),_e=s.convert(x.type),qe=M(x.internalFormat,Ie,_e,x.colorSpace),L=x.isVideoTexture!==!0,ue=K.__version===void 0||J===!0,me=te.dataReady,Ee=T(x,ze);oe(n.TEXTURE_CUBE_MAP,x);let re;if(Pe){L&&ue&&t.texStorage2D(n.TEXTURE_CUBE_MAP,Ee,qe,ze.width,ze.height);for(let ee=0;ee<6;ee++){re=be[ee].mipmaps;for(let Ce=0;Ce<re.length;Ce++){let We=re[Ce];x.format!==tn?Ie!==null?L?me&&t.compressedTexSubImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+ee,Ce,0,0,We.width,We.height,Ie,We.data):t.compressedTexImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+ee,Ce,qe,We.width,We.height,0,We.data):console.warn("THREE.WebGLRenderer: Attempt to load unsupported compressed texture format in .setTextureCube()"):L?me&&t.texSubImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+ee,Ce,0,0,We.width,We.height,Ie,_e,We.data):t.texImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+ee,Ce,qe,We.width,We.height,0,Ie,_e,We.data)}}}else{if(re=x.mipmaps,L&&ue){re.length>0&&Ee++;let ee=ve(be[0]);t.texStorage2D(n.TEXTURE_CUBE_MAP,Ee,qe,ee.width,ee.height)}for(let ee=0;ee<6;ee++)if(ce){L?me&&t.texSubImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+ee,0,0,0,be[ee].width,be[ee].height,Ie,_e,be[ee].data):t.texImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+ee,0,qe,be[ee].width,be[ee].height,0,Ie,_e,be[ee].data);for(let Ce=0;Ce<re.length;Ce++){let at=re[Ce].image[ee].image;L?me&&t.texSubImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+ee,Ce+1,0,0,at.width,at.height,Ie,_e,at.data):t.texImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+ee,Ce+1,qe,at.width,at.height,0,Ie,_e,at.data)}}else{L?me&&t.texSubImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+ee,0,0,0,Ie,_e,be[ee]):t.texImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+ee,0,qe,Ie,_e,be[ee]);for(let Ce=0;Ce<re.length;Ce++){let We=re[Ce];L?me&&t.texSubImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+ee,Ce+1,0,0,Ie,_e,We.image[ee]):t.texImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+ee,Ce+1,qe,Ie,_e,We.image[ee])}}}p(x)&&f(n.TEXTURE_CUBE_MAP),K.__version=te.version,x.onUpdate&&x.onUpdate(x)}E.__version=x.version}function fe(E,x,N,J,te,K){let De=s.convert(N.format,N.colorSpace),pe=s.convert(N.type),Re=M(N.internalFormat,De,pe,N.colorSpace),Pe=i.get(x),ce=i.get(N);if(ce.__renderTarget=x,!Pe.__hasExternalTextures){let be=Math.max(1,x.width>>K),ze=Math.max(1,x.height>>K);te===n.TEXTURE_3D||te===n.TEXTURE_2D_ARRAY?t.texImage3D(te,K,Re,be,ze,x.depth,0,De,pe,null):t.texImage2D(te,K,Re,be,ze,0,De,pe,null)}t.bindFramebuffer(n.FRAMEBUFFER,E),ae(x)?l.framebufferTexture2DMultisampleEXT(n.FRAMEBUFFER,J,te,ce.__webglTexture,0,Oe(x)):(te===n.TEXTURE_2D||te>=n.TEXTURE_CUBE_MAP_POSITIVE_X&&te<=n.TEXTURE_CUBE_MAP_NEGATIVE_Z)&&n.framebufferTexture2D(n.FRAMEBUFFER,J,te,ce.__webglTexture,K),t.bindFramebuffer(n.FRAMEBUFFER,null)}function we(E,x,N){if(n.bindRenderbuffer(n.RENDERBUFFER,E),x.depthBuffer){let J=x.depthTexture,te=J&&J.isDepthTexture?J.type:null,K=_(x.stencilBuffer,te),De=x.stencilBuffer?n.DEPTH_STENCIL_ATTACHMENT:n.DEPTH_ATTACHMENT,pe=Oe(x);ae(x)?l.renderbufferStorageMultisampleEXT(n.RENDERBUFFER,pe,K,x.width,x.height):N?n.renderbufferStorageMultisample(n.RENDERBUFFER,pe,K,x.width,x.height):n.renderbufferStorage(n.RENDERBUFFER,K,x.width,x.height),n.framebufferRenderbuffer(n.FRAMEBUFFER,De,n.RENDERBUFFER,E)}else{let J=x.textures;for(let te=0;te<J.length;te++){let K=J[te],De=s.convert(K.format,K.colorSpace),pe=s.convert(K.type),Re=M(K.internalFormat,De,pe,K.colorSpace),Pe=Oe(x);N&&ae(x)===!1?n.renderbufferStorageMultisample(n.RENDERBUFFER,Pe,Re,x.width,x.height):ae(x)?l.renderbufferStorageMultisampleEXT(n.RENDERBUFFER,Pe,Re,x.width,x.height):n.renderbufferStorage(n.RENDERBUFFER,Re,x.width,x.height)}}n.bindRenderbuffer(n.RENDERBUFFER,null)}function Se(E,x){if(x&&x.isWebGLCubeRenderTarget)throw new Error("Depth Texture with cube render targets is not supported");if(t.bindFramebuffer(n.FRAMEBUFFER,E),!(x.depthTexture&&x.depthTexture.isDepthTexture))throw new Error("renderTarget.depthTexture must be an instance of THREE.DepthTexture");let J=i.get(x.depthTexture);J.__renderTarget=x,(!J.__webglTexture||x.depthTexture.image.width!==x.width||x.depthTexture.image.height!==x.height)&&(x.depthTexture.image.width=x.width,x.depthTexture.image.height=x.height,x.depthTexture.needsUpdate=!0),O(x.depthTexture,0);let te=J.__webglTexture,K=Oe(x);if(x.depthTexture.format===$i)ae(x)?l.framebufferTexture2DMultisampleEXT(n.FRAMEBUFFER,n.DEPTH_ATTACHMENT,n.TEXTURE_2D,te,0,K):n.framebufferTexture2D(n.FRAMEBUFFER,n.DEPTH_ATTACHMENT,n.TEXTURE_2D,te,0);else if(x.depthTexture.format===ar)ae(x)?l.framebufferTexture2DMultisampleEXT(n.FRAMEBUFFER,n.DEPTH_STENCIL_ATTACHMENT,n.TEXTURE_2D,te,0,K):n.framebufferTexture2D(n.FRAMEBUFFER,n.DEPTH_STENCIL_ATTACHMENT,n.TEXTURE_2D,te,0);else throw new Error("Unknown depthTexture format")}function He(E){let x=i.get(E),N=E.isWebGLCubeRenderTarget===!0;if(x.__boundDepthTexture!==E.depthTexture){let J=E.depthTexture;if(x.__depthDisposeCallback&&x.__depthDisposeCallback(),J){let te=()=>{delete x.__boundDepthTexture,delete x.__depthDisposeCallback,J.removeEventListener("dispose",te)};J.addEventListener("dispose",te),x.__depthDisposeCallback=te}x.__boundDepthTexture=J}if(E.depthTexture&&!x.__autoAllocateDepthBuffer){if(N)throw new Error("target.depthTexture not supported in Cube render targets");let J=E.texture.mipmaps;J&&J.length>0?Se(x.__webglFramebuffer[0],E):Se(x.__webglFramebuffer,E)}else if(N){x.__webglDepthbuffer=[];for(let J=0;J<6;J++)if(t.bindFramebuffer(n.FRAMEBUFFER,x.__webglFramebuffer[J]),x.__webglDepthbuffer[J]===void 0)x.__webglDepthbuffer[J]=n.createRenderbuffer(),we(x.__webglDepthbuffer[J],E,!1);else{let te=E.stencilBuffer?n.DEPTH_STENCIL_ATTACHMENT:n.DEPTH_ATTACHMENT,K=x.__webglDepthbuffer[J];n.bindRenderbuffer(n.RENDERBUFFER,K),n.framebufferRenderbuffer(n.FRAMEBUFFER,te,n.RENDERBUFFER,K)}}else{let J=E.texture.mipmaps;if(J&&J.length>0?t.bindFramebuffer(n.FRAMEBUFFER,x.__webglFramebuffer[0]):t.bindFramebuffer(n.FRAMEBUFFER,x.__webglFramebuffer),x.__webglDepthbuffer===void 0)x.__webglDepthbuffer=n.createRenderbuffer(),we(x.__webglDepthbuffer,E,!1);else{let te=E.stencilBuffer?n.DEPTH_STENCIL_ATTACHMENT:n.DEPTH_ATTACHMENT,K=x.__webglDepthbuffer;n.bindRenderbuffer(n.RENDERBUFFER,K),n.framebufferRenderbuffer(n.FRAMEBUFFER,te,n.RENDERBUFFER,K)}}t.bindFramebuffer(n.FRAMEBUFFER,null)}function Ke(E,x,N){let J=i.get(E);x!==void 0&&fe(J.__webglFramebuffer,E,E.texture,n.COLOR_ATTACHMENT0,n.TEXTURE_2D,0),N!==void 0&&He(E)}function R(E){let x=E.texture,N=i.get(E),J=i.get(x);E.addEventListener("dispose",C);let te=E.textures,K=E.isWebGLCubeRenderTarget===!0,De=te.length>1;if(De||(J.__webglTexture===void 0&&(J.__webglTexture=n.createTexture()),J.__version=x.version,o.memory.textures++),K){N.__webglFramebuffer=[];for(let pe=0;pe<6;pe++)if(x.mipmaps&&x.mipmaps.length>0){N.__webglFramebuffer[pe]=[];for(let Re=0;Re<x.mipmaps.length;Re++)N.__webglFramebuffer[pe][Re]=n.createFramebuffer()}else N.__webglFramebuffer[pe]=n.createFramebuffer()}else{if(x.mipmaps&&x.mipmaps.length>0){N.__webglFramebuffer=[];for(let pe=0;pe<x.mipmaps.length;pe++)N.__webglFramebuffer[pe]=n.createFramebuffer()}else N.__webglFramebuffer=n.createFramebuffer();if(De)for(let pe=0,Re=te.length;pe<Re;pe++){let Pe=i.get(te[pe]);Pe.__webglTexture===void 0&&(Pe.__webglTexture=n.createTexture(),o.memory.textures++)}if(E.samples>0&&ae(E)===!1){N.__webglMultisampledFramebuffer=n.createFramebuffer(),N.__webglColorRenderbuffer=[],t.bindFramebuffer(n.FRAMEBUFFER,N.__webglMultisampledFramebuffer);for(let pe=0;pe<te.length;pe++){let Re=te[pe];N.__webglColorRenderbuffer[pe]=n.createRenderbuffer(),n.bindRenderbuffer(n.RENDERBUFFER,N.__webglColorRenderbuffer[pe]);let Pe=s.convert(Re.format,Re.colorSpace),ce=s.convert(Re.type),be=M(Re.internalFormat,Pe,ce,Re.colorSpace,E.isXRRenderTarget===!0),ze=Oe(E);n.renderbufferStorageMultisample(n.RENDERBUFFER,ze,be,E.width,E.height),n.framebufferRenderbuffer(n.FRAMEBUFFER,n.COLOR_ATTACHMENT0+pe,n.RENDERBUFFER,N.__webglColorRenderbuffer[pe])}n.bindRenderbuffer(n.RENDERBUFFER,null),E.depthBuffer&&(N.__webglDepthRenderbuffer=n.createRenderbuffer(),we(N.__webglDepthRenderbuffer,E,!0)),t.bindFramebuffer(n.FRAMEBUFFER,null)}}if(K){t.bindTexture(n.TEXTURE_CUBE_MAP,J.__webglTexture),oe(n.TEXTURE_CUBE_MAP,x);for(let pe=0;pe<6;pe++)if(x.mipmaps&&x.mipmaps.length>0)for(let Re=0;Re<x.mipmaps.length;Re++)fe(N.__webglFramebuffer[pe][Re],E,x,n.COLOR_ATTACHMENT0,n.TEXTURE_CUBE_MAP_POSITIVE_X+pe,Re);else fe(N.__webglFramebuffer[pe],E,x,n.COLOR_ATTACHMENT0,n.TEXTURE_CUBE_MAP_POSITIVE_X+pe,0);p(x)&&f(n.TEXTURE_CUBE_MAP),t.unbindTexture()}else if(De){for(let pe=0,Re=te.length;pe<Re;pe++){let Pe=te[pe],ce=i.get(Pe),be=n.TEXTURE_2D;(E.isWebGL3DRenderTarget||E.isWebGLArrayRenderTarget)&&(be=E.isWebGL3DRenderTarget?n.TEXTURE_3D:n.TEXTURE_2D_ARRAY),t.bindTexture(be,ce.__webglTexture),oe(be,Pe),fe(N.__webglFramebuffer,E,Pe,n.COLOR_ATTACHMENT0+pe,be,0),p(Pe)&&f(be)}t.unbindTexture()}else{let pe=n.TEXTURE_2D;if((E.isWebGL3DRenderTarget||E.isWebGLArrayRenderTarget)&&(pe=E.isWebGL3DRenderTarget?n.TEXTURE_3D:n.TEXTURE_2D_ARRAY),t.bindTexture(pe,J.__webglTexture),oe(pe,x),x.mipmaps&&x.mipmaps.length>0)for(let Re=0;Re<x.mipmaps.length;Re++)fe(N.__webglFramebuffer[Re],E,x,n.COLOR_ATTACHMENT0,pe,Re);else fe(N.__webglFramebuffer,E,x,n.COLOR_ATTACHMENT0,pe,0);p(x)&&f(pe),t.unbindTexture()}E.depthBuffer&&He(E)}function Be(E){let x=E.textures;for(let N=0,J=x.length;N<J;N++){let te=x[N];if(p(te)){let K=y(E),De=i.get(te).__webglTexture;t.bindTexture(K,De),f(K),t.unbindTexture()}}}let Ae=[],Le=[];function ne(E){if(E.samples>0){if(ae(E)===!1){let x=E.textures,N=E.width,J=E.height,te=n.COLOR_BUFFER_BIT,K=E.stencilBuffer?n.DEPTH_STENCIL_ATTACHMENT:n.DEPTH_ATTACHMENT,De=i.get(E),pe=x.length>1;if(pe)for(let Pe=0;Pe<x.length;Pe++)t.bindFramebuffer(n.FRAMEBUFFER,De.__webglMultisampledFramebuffer),n.framebufferRenderbuffer(n.FRAMEBUFFER,n.COLOR_ATTACHMENT0+Pe,n.RENDERBUFFER,null),t.bindFramebuffer(n.FRAMEBUFFER,De.__webglFramebuffer),n.framebufferTexture2D(n.DRAW_FRAMEBUFFER,n.COLOR_ATTACHMENT0+Pe,n.TEXTURE_2D,null,0);t.bindFramebuffer(n.READ_FRAMEBUFFER,De.__webglMultisampledFramebuffer);let Re=E.texture.mipmaps;Re&&Re.length>0?t.bindFramebuffer(n.DRAW_FRAMEBUFFER,De.__webglFramebuffer[0]):t.bindFramebuffer(n.DRAW_FRAMEBUFFER,De.__webglFramebuffer);for(let Pe=0;Pe<x.length;Pe++){if(E.resolveDepthBuffer&&(E.depthBuffer&&(te|=n.DEPTH_BUFFER_BIT),E.stencilBuffer&&E.resolveStencilBuffer&&(te|=n.STENCIL_BUFFER_BIT)),pe){n.framebufferRenderbuffer(n.READ_FRAMEBUFFER,n.COLOR_ATTACHMENT0,n.RENDERBUFFER,De.__webglColorRenderbuffer[Pe]);let ce=i.get(x[Pe]).__webglTexture;n.framebufferTexture2D(n.DRAW_FRAMEBUFFER,n.COLOR_ATTACHMENT0,n.TEXTURE_2D,ce,0)}n.blitFramebuffer(0,0,N,J,0,0,N,J,te,n.NEAREST),c===!0&&(Ae.length=0,Le.length=0,Ae.push(n.COLOR_ATTACHMENT0+Pe),E.depthBuffer&&E.resolveDepthBuffer===!1&&(Ae.push(K),Le.push(K),n.invalidateFramebuffer(n.DRAW_FRAMEBUFFER,Le)),n.invalidateFramebuffer(n.READ_FRAMEBUFFER,Ae))}if(t.bindFramebuffer(n.READ_FRAMEBUFFER,null),t.bindFramebuffer(n.DRAW_FRAMEBUFFER,null),pe)for(let Pe=0;Pe<x.length;Pe++){t.bindFramebuffer(n.FRAMEBUFFER,De.__webglMultisampledFramebuffer),n.framebufferRenderbuffer(n.FRAMEBUFFER,n.COLOR_ATTACHMENT0+Pe,n.RENDERBUFFER,De.__webglColorRenderbuffer[Pe]);let ce=i.get(x[Pe]).__webglTexture;t.bindFramebuffer(n.FRAMEBUFFER,De.__webglFramebuffer),n.framebufferTexture2D(n.DRAW_FRAMEBUFFER,n.COLOR_ATTACHMENT0+Pe,n.TEXTURE_2D,ce,0)}t.bindFramebuffer(n.DRAW_FRAMEBUFFER,De.__webglMultisampledFramebuffer)}else if(E.depthBuffer&&E.resolveDepthBuffer===!1&&c){let x=E.stencilBuffer?n.DEPTH_STENCIL_ATTACHMENT:n.DEPTH_ATTACHMENT;n.invalidateFramebuffer(n.DRAW_FRAMEBUFFER,[x])}}}function Oe(E){return Math.min(r.maxSamples,E.samples)}function ae(E){let x=i.get(E);return E.samples>0&&e.has("WEBGL_multisampled_render_to_texture")===!0&&x.__useRenderToTexture!==!1}function Ue(E){let x=o.render.frame;u.get(E)!==x&&(u.set(E,x),E.update())}function Y(E,x){let N=E.colorSpace,J=E.format,te=E.type;return E.isCompressedTexture===!0||E.isVideoTexture===!0||N!==_i&&N!==kn&&($e.getTransfer(N)===nt?(J!==tn||te!==yn)&&console.warn("THREE.WebGLTextures: sRGB encoded textures have to use RGBAFormat and UnsignedByteType."):console.error("THREE.WebGLTextures: Unsupported texture color space:",N)),x}function ve(E){return typeof HTMLImageElement<"u"&&E instanceof HTMLImageElement?(a.width=E.naturalWidth||E.width,a.height=E.naturalHeight||E.height):typeof VideoFrame<"u"&&E instanceof VideoFrame?(a.width=E.displayWidth,a.height=E.displayHeight):(a.width=E.width,a.height=E.height),a}this.allocateTextureUnit=k,this.resetTextureUnits=F,this.setTexture2D=O,this.setTexture2DArray=W,this.setTexture3D=$,this.setTextureCube=z,this.rebindTextures=Ke,this.setupRenderTarget=R,this.updateRenderTargetMipmap=Be,this.updateMultisampleRenderTarget=ne,this.setupDepthRenderbuffer=He,this.setupFrameBufferTexture=fe,this.useMultisampledRTT=ae}function rv(n,e){function t(i,r=kn){let s,o=$e.getTransfer(r);if(i===yn)return n.UNSIGNED_BYTE;if(i===Po)return n.UNSIGNED_SHORT_4_4_4_4;if(i===Io)return n.UNSIGNED_SHORT_5_5_5_1;if(i===Ml)return n.UNSIGNED_INT_5_9_9_9_REV;if(i===wl)return n.UNSIGNED_INT_10F_11F_11F_REV;if(i===bl)return n.BYTE;if(i===Sl)return n.SHORT;if(i===rr)return n.UNSIGNED_SHORT;if(i===Ro)return n.INT;if(i===si)return n.UNSIGNED_INT;if(i===_n)return n.FLOAT;if(i===sr)return n.HALF_FLOAT;if(i===El)return n.ALPHA;if(i===Tl)return n.RGB;if(i===tn)return n.RGBA;if(i===$i)return n.DEPTH_COMPONENT;if(i===ar)return n.DEPTH_STENCIL;if(i===Al)return n.RED;if(i===Lo)return n.RED_INTEGER;if(i===Cl)return n.RG;if(i===Do)return n.RG_INTEGER;if(i===No)return n.RGBA_INTEGER;if(i===$r||i===Qr||i===es||i===ts)if(o===nt)if(s=e.get("WEBGL_compressed_texture_s3tc_srgb"),s!==null){if(i===$r)return s.COMPRESSED_SRGB_S3TC_DXT1_EXT;if(i===Qr)return s.COMPRESSED_SRGB_ALPHA_S3TC_DXT1_EXT;if(i===es)return s.COMPRESSED_SRGB_ALPHA_S3TC_DXT3_EXT;if(i===ts)return s.COMPRESSED_SRGB_ALPHA_S3TC_DXT5_EXT}else return null;else if(s=e.get("WEBGL_compressed_texture_s3tc"),s!==null){if(i===$r)return s.COMPRESSED_RGB_S3TC_DXT1_EXT;if(i===Qr)return s.COMPRESSED_RGBA_S3TC_DXT1_EXT;if(i===es)return s.COMPRESSED_RGBA_S3TC_DXT3_EXT;if(i===ts)return s.COMPRESSED_RGBA_S3TC_DXT5_EXT}else return null;if(i===Uo||i===Fo||i===Oo||i===ko)if(s=e.get("WEBGL_compressed_texture_pvrtc"),s!==null){if(i===Uo)return s.COMPRESSED_RGB_PVRTC_4BPPV1_IMG;if(i===Fo)return s.COMPRESSED_RGB_PVRTC_2BPPV1_IMG;if(i===Oo)return s.COMPRESSED_RGBA_PVRTC_4BPPV1_IMG;if(i===ko)return s.COMPRESSED_RGBA_PVRTC_2BPPV1_IMG}else return null;if(i===Bo||i===zo||i===Vo)if(s=e.get("WEBGL_compressed_texture_etc"),s!==null){if(i===Bo||i===zo)return o===nt?s.COMPRESSED_SRGB8_ETC2:s.COMPRESSED_RGB8_ETC2;if(i===Vo)return o===nt?s.COMPRESSED_SRGB8_ALPHA8_ETC2_EAC:s.COMPRESSED_RGBA8_ETC2_EAC}else return null;if(i===Ho||i===Go||i===Wo||i===jo||i===qo||i===Xo||i===Yo||i===Ko||i===Jo||i===Zo||i===$o||i===Qo||i===ea||i===ta)if(s=e.get("WEBGL_compressed_texture_astc"),s!==null){if(i===Ho)return o===nt?s.COMPRESSED_SRGB8_ALPHA8_ASTC_4x4_KHR:s.COMPRESSED_RGBA_ASTC_4x4_KHR;if(i===Go)return o===nt?s.COMPRESSED_SRGB8_ALPHA8_ASTC_5x4_KHR:s.COMPRESSED_RGBA_ASTC_5x4_KHR;if(i===Wo)return o===nt?s.COMPRESSED_SRGB8_ALPHA8_ASTC_5x5_KHR:s.COMPRESSED_RGBA_ASTC_5x5_KHR;if(i===jo)return o===nt?s.COMPRESSED_SRGB8_ALPHA8_ASTC_6x5_KHR:s.COMPRESSED_RGBA_ASTC_6x5_KHR;if(i===qo)return o===nt?s.COMPRESSED_SRGB8_ALPHA8_ASTC_6x6_KHR:s.COMPRESSED_RGBA_ASTC_6x6_KHR;if(i===Xo)return o===nt?s.COMPRESSED_SRGB8_ALPHA8_ASTC_8x5_KHR:s.COMPRESSED_RGBA_ASTC_8x5_KHR;if(i===Yo)return o===nt?s.COMPRESSED_SRGB8_ALPHA8_ASTC_8x6_KHR:s.COMPRESSED_RGBA_ASTC_8x6_KHR;if(i===Ko)return o===nt?s.COMPRESSED_SRGB8_ALPHA8_ASTC_8x8_KHR:s.COMPRESSED_RGBA_ASTC_8x8_KHR;if(i===Jo)return o===nt?s.COMPRESSED_SRGB8_ALPHA8_ASTC_10x5_KHR:s.COMPRESSED_RGBA_ASTC_10x5_KHR;if(i===Zo)return o===nt?s.COMPRESSED_SRGB8_ALPHA8_ASTC_10x6_KHR:s.COMPRESSED_RGBA_ASTC_10x6_KHR;if(i===$o)return o===nt?s.COMPRESSED_SRGB8_ALPHA8_ASTC_10x8_KHR:s.COMPRESSED_RGBA_ASTC_10x8_KHR;if(i===Qo)return o===nt?s.COMPRESSED_SRGB8_ALPHA8_ASTC_10x10_KHR:s.COMPRESSED_RGBA_ASTC_10x10_KHR;if(i===ea)return o===nt?s.COMPRESSED_SRGB8_ALPHA8_ASTC_12x10_KHR:s.COMPRESSED_RGBA_ASTC_12x10_KHR;if(i===ta)return o===nt?s.COMPRESSED_SRGB8_ALPHA8_ASTC_12x12_KHR:s.COMPRESSED_RGBA_ASTC_12x12_KHR}else return null;if(i===na||i===ia||i===ra)if(s=e.get("EXT_texture_compression_bptc"),s!==null){if(i===na)return o===nt?s.COMPRESSED_SRGB_ALPHA_BPTC_UNORM_EXT:s.COMPRESSED_RGBA_BPTC_UNORM_EXT;if(i===ia)return s.COMPRESSED_RGB_BPTC_SIGNED_FLOAT_EXT;if(i===ra)return s.COMPRESSED_RGB_BPTC_UNSIGNED_FLOAT_EXT}else return null;if(i===sa||i===oa||i===aa||i===la)if(s=e.get("EXT_texture_compression_rgtc"),s!==null){if(i===sa)return s.COMPRESSED_RED_RGTC1_EXT;if(i===oa)return s.COMPRESSED_SIGNED_RED_RGTC1_EXT;if(i===aa)return s.COMPRESSED_RED_GREEN_RGTC2_EXT;if(i===la)return s.COMPRESSED_SIGNED_RED_GREEN_RGTC2_EXT}else return null;return i===or?n.UNSIGNED_INT_24_8:n[i]!==void 0?n[i]:null}return{convert:t}}var sv=`
void main() {

	gl_Position = vec4( position, 1.0 );

}`,ov=`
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

}`,Yl=class{constructor(){this.texture=null,this.mesh=null,this.depthNear=0,this.depthFar=0}init(e,t){if(this.texture===null){let i=new Xr(e.texture);(e.depthNear!==t.depthNear||e.depthFar!==t.depthFar)&&(this.depthNear=e.depthNear,this.depthFar=e.depthFar),this.texture=i}}getMesh(e){if(this.texture!==null&&this.mesh===null){let t=e.cameras[0].viewport,i=new hn({vertexShader:sv,fragmentShader:ov,uniforms:{depthColor:{value:this.texture},depthWidth:{value:t.z},depthHeight:{value:t.w}}});this.mesh=new Dt(new Yr(20,20),i)}return this.mesh}reset(){this.texture=null,this.mesh=null}getDepthTexture(){return this.texture}},Kl=class extends Nn{constructor(e,t){super();let i=this,r=null,s=1,o=null,l="local-floor",c=1,a=null,u=null,h=null,d=null,m=null,g=null,v=typeof XRWebGLBinding<"u",p=new Yl,f={},y=t.getContextAttributes(),M=null,_=null,T=[],A=[],C=new it,I=null,S=new Ct;S.viewport=new pt;let b=new Ct;b.viewport=new pt;let P=[S,b],F=new yo,k=null,H=null;this.cameraAutoUpdate=!0,this.enabled=!1,this.isPresenting=!1,this.getController=function(B){let X=T[B];return X===void 0&&(X=new nr,T[B]=X),X.getTargetRaySpace()},this.getControllerGrip=function(B){let X=T[B];return X===void 0&&(X=new nr,T[B]=X),X.getGripSpace()},this.getHand=function(B){let X=T[B];return X===void 0&&(X=new nr,T[B]=X),X.getHandSpace()};function O(B){let X=A.indexOf(B.inputSource);if(X===-1)return;let fe=T[X];fe!==void 0&&(fe.update(B.inputSource,B.frame,a||o),fe.dispatchEvent({type:B.type,data:B.inputSource}))}function W(){r.removeEventListener("select",O),r.removeEventListener("selectstart",O),r.removeEventListener("selectend",O),r.removeEventListener("squeeze",O),r.removeEventListener("squeezestart",O),r.removeEventListener("squeezeend",O),r.removeEventListener("end",W),r.removeEventListener("inputsourceschange",$);for(let B=0;B<T.length;B++){let X=A[B];X!==null&&(A[B]=null,T[B].disconnect(X))}k=null,H=null,p.reset();for(let B in f)delete f[B];e.setRenderTarget(M),m=null,d=null,h=null,r=null,_=null,he.stop(),i.isPresenting=!1,e.setPixelRatio(I),e.setSize(C.width,C.height,!1),i.dispatchEvent({type:"sessionend"})}this.setFramebufferScaleFactor=function(B){s=B,i.isPresenting===!0&&console.warn("THREE.WebXRManager: Cannot change framebuffer scale while presenting.")},this.setReferenceSpaceType=function(B){l=B,i.isPresenting===!0&&console.warn("THREE.WebXRManager: Cannot change reference space type while presenting.")},this.getReferenceSpace=function(){return a||o},this.setReferenceSpace=function(B){a=B},this.getBaseLayer=function(){return d!==null?d:m},this.getBinding=function(){return h===null&&v&&(h=new XRWebGLBinding(r,t)),h},this.getFrame=function(){return g},this.getSession=function(){return r},this.setSession=async function(B){if(r=B,r!==null){if(M=e.getRenderTarget(),r.addEventListener("select",O),r.addEventListener("selectstart",O),r.addEventListener("selectend",O),r.addEventListener("squeeze",O),r.addEventListener("squeezestart",O),r.addEventListener("squeezeend",O),r.addEventListener("end",W),r.addEventListener("inputsourceschange",$),y.xrCompatible!==!0&&await t.makeXRCompatible(),I=e.getPixelRatio(),e.getSize(C),v&&"createProjectionLayer"in XRWebGLBinding.prototype){let fe=null,we=null,Se=null;y.depth&&(Se=y.stencil?t.DEPTH24_STENCIL8:t.DEPTH_COMPONENT24,fe=y.stencil?ar:$i,we=y.stencil?or:si);let He={colorFormat:t.RGBA8,depthFormat:Se,scaleFactor:s};h=this.getBinding(),d=h.createProjectionLayer(He),r.updateRenderState({layers:[d]}),e.setPixelRatio(1),e.setSize(d.textureWidth,d.textureHeight,!1),_=new mn(d.textureWidth,d.textureHeight,{format:tn,type:yn,depthTexture:new qr(d.textureWidth,d.textureHeight,we,void 0,void 0,void 0,void 0,void 0,void 0,fe),stencilBuffer:y.stencil,colorSpace:e.outputColorSpace,samples:y.antialias?4:0,resolveDepthBuffer:d.ignoreDepthValues===!1,resolveStencilBuffer:d.ignoreDepthValues===!1})}else{let fe={antialias:y.antialias,alpha:!0,depth:y.depth,stencil:y.stencil,framebufferScaleFactor:s};m=new XRWebGLLayer(r,t,fe),r.updateRenderState({baseLayer:m}),e.setPixelRatio(1),e.setSize(m.framebufferWidth,m.framebufferHeight,!1),_=new mn(m.framebufferWidth,m.framebufferHeight,{format:tn,type:yn,colorSpace:e.outputColorSpace,stencilBuffer:y.stencil,resolveDepthBuffer:m.ignoreDepthValues===!1,resolveStencilBuffer:m.ignoreDepthValues===!1})}_.isXRRenderTarget=!0,this.setFoveation(c),a=null,o=await r.requestReferenceSpace(l),he.setContext(r),he.start(),i.isPresenting=!0,i.dispatchEvent({type:"sessionstart"})}},this.getEnvironmentBlendMode=function(){if(r!==null)return r.environmentBlendMode},this.getDepthTexture=function(){return p.getDepthTexture()};function $(B){for(let X=0;X<B.removed.length;X++){let fe=B.removed[X],we=A.indexOf(fe);we>=0&&(A[we]=null,T[we].disconnect(fe))}for(let X=0;X<B.added.length;X++){let fe=B.added[X],we=A.indexOf(fe);if(we===-1){for(let He=0;He<T.length;He++)if(He>=A.length){A.push(fe),we=He;break}else if(A[He]===null){A[He]=fe,we=He;break}if(we===-1)break}let Se=T[we];Se&&Se.connect(fe)}}let z=new V,ie=new V;function ge(B,X,fe){z.setFromMatrixPosition(X.matrixWorld),ie.setFromMatrixPosition(fe.matrixWorld);let we=z.distanceTo(ie),Se=X.projectionMatrix.elements,He=fe.projectionMatrix.elements,Ke=Se[14]/(Se[10]-1),R=Se[14]/(Se[10]+1),Be=(Se[9]+1)/Se[5],Ae=(Se[9]-1)/Se[5],Le=(Se[8]-1)/Se[0],ne=(He[8]+1)/He[0],Oe=Ke*Le,ae=Ke*ne,Ue=we/(-Le+ne),Y=Ue*-Le;if(X.matrixWorld.decompose(B.position,B.quaternion,B.scale),B.translateX(Y),B.translateZ(Ue),B.matrixWorld.compose(B.position,B.quaternion,B.scale),B.matrixWorldInverse.copy(B.matrixWorld).invert(),Se[10]===-1)B.projectionMatrix.copy(X.projectionMatrix),B.projectionMatrixInverse.copy(X.projectionMatrixInverse);else{let ve=Ke+Ue,E=R+Ue,x=Oe-Y,N=ae+(we-Y),J=Be*R/E*ve,te=Ae*R/E*ve;B.projectionMatrix.makePerspective(x,N,J,te,ve,E),B.projectionMatrixInverse.copy(B.projectionMatrix).invert()}}function q(B,X){X===null?B.matrixWorld.copy(B.matrix):B.matrixWorld.multiplyMatrices(X.matrixWorld,B.matrix),B.matrixWorldInverse.copy(B.matrixWorld).invert()}this.updateCamera=function(B){if(r===null)return;let X=B.near,fe=B.far;p.texture!==null&&(p.depthNear>0&&(X=p.depthNear),p.depthFar>0&&(fe=p.depthFar)),F.near=b.near=S.near=X,F.far=b.far=S.far=fe,(k!==F.near||H!==F.far)&&(r.updateRenderState({depthNear:F.near,depthFar:F.far}),k=F.near,H=F.far),F.layers.mask=B.layers.mask|6,S.layers.mask=F.layers.mask&3,b.layers.mask=F.layers.mask&5;let we=B.parent,Se=F.cameras;q(F,we);for(let He=0;He<Se.length;He++)q(Se[He],we);Se.length===2?ge(F,S,b):F.projectionMatrix.copy(S.projectionMatrix),oe(B,F,we)};function oe(B,X,fe){fe===null?B.matrix.copy(X.matrixWorld):(B.matrix.copy(fe.matrixWorld),B.matrix.invert(),B.matrix.multiply(X.matrixWorld)),B.matrix.decompose(B.position,B.quaternion,B.scale),B.updateMatrixWorld(!0),B.projectionMatrix.copy(X.projectionMatrix),B.projectionMatrixInverse.copy(X.projectionMatrixInverse),B.isPerspectiveCamera&&(B.fov=Js*2*Math.atan(1/B.projectionMatrix.elements[5]),B.zoom=1)}this.getCamera=function(){return F},this.getFoveation=function(){if(!(d===null&&m===null))return c},this.setFoveation=function(B){c=B,d!==null&&(d.fixedFoveation=B),m!==null&&m.fixedFoveation!==void 0&&(m.fixedFoveation=B)},this.hasDepthSensing=function(){return p.texture!==null},this.getDepthSensingMesh=function(){return p.getMesh(F)},this.getCameraTexture=function(B){return f[B]};let de=null;function le(B,X){if(u=X.getViewerPose(a||o),g=X,u!==null){let fe=u.views;m!==null&&(e.setRenderTargetFramebuffer(_,m.framebuffer),e.setRenderTarget(_));let we=!1;fe.length!==F.cameras.length&&(F.cameras.length=0,we=!0);for(let R=0;R<fe.length;R++){let Be=fe[R],Ae=null;if(m!==null)Ae=m.getViewport(Be);else{let ne=h.getViewSubImage(d,Be);Ae=ne.viewport,R===0&&(e.setRenderTargetTextures(_,ne.colorTexture,ne.depthStencilTexture),e.setRenderTarget(_))}let Le=P[R];Le===void 0&&(Le=new Ct,Le.layers.enable(R),Le.viewport=new pt,P[R]=Le),Le.matrix.fromArray(Be.transform.matrix),Le.matrix.decompose(Le.position,Le.quaternion,Le.scale),Le.projectionMatrix.fromArray(Be.projectionMatrix),Le.projectionMatrixInverse.copy(Le.projectionMatrix).invert(),Le.viewport.set(Ae.x,Ae.y,Ae.width,Ae.height),R===0&&(F.matrix.copy(Le.matrix),F.matrix.decompose(F.position,F.quaternion,F.scale)),we===!0&&F.cameras.push(Le)}let Se=r.enabledFeatures;if(Se&&Se.includes("depth-sensing")&&r.depthUsage=="gpu-optimized"&&v){h=i.getBinding();let R=h.getDepthInformation(fe[0]);R&&R.isValid&&R.texture&&p.init(R,r.renderState)}if(Se&&Se.includes("camera-access")&&v){e.state.unbindTexture(),h=i.getBinding();for(let R=0;R<fe.length;R++){let Be=fe[R].camera;if(Be){let Ae=f[Be];Ae||(Ae=new Xr,f[Be]=Ae);let Le=h.getCameraImage(Be);Ae.sourceTexture=Le}}}}for(let fe=0;fe<T.length;fe++){let we=A[fe],Se=T[fe];we!==null&&Se!==void 0&&Se.update(we,X,a||o)}de&&de(B,X),X.detectedPlanes&&i.dispatchEvent({type:"planesdetected",data:X}),g=null}let he=new Th;he.setAnimationLoop(le),this.setAnimationLoop=function(B){de=B},this.dispose=function(){}}},Ai=new gn,av=new yt;function lv(n,e){function t(p,f){p.matrixAutoUpdate===!0&&p.updateMatrix(),f.value.copy(p.matrix)}function i(p,f){f.color.getRGB(p.fogColor.value,Ll(n)),f.isFog?(p.fogNear.value=f.near,p.fogFar.value=f.far):f.isFogExp2&&(p.fogDensity.value=f.density)}function r(p,f,y,M,_){f.isMeshBasicMaterial||f.isMeshLambertMaterial?s(p,f):f.isMeshToonMaterial?(s(p,f),h(p,f)):f.isMeshPhongMaterial?(s(p,f),u(p,f)):f.isMeshStandardMaterial?(s(p,f),d(p,f),f.isMeshPhysicalMaterial&&m(p,f,_)):f.isMeshMatcapMaterial?(s(p,f),g(p,f)):f.isMeshDepthMaterial?s(p,f):f.isMeshDistanceMaterial?(s(p,f),v(p,f)):f.isMeshNormalMaterial?s(p,f):f.isLineBasicMaterial?(o(p,f),f.isLineDashedMaterial&&l(p,f)):f.isPointsMaterial?c(p,f,y,M):f.isSpriteMaterial?a(p,f):f.isShadowMaterial?(p.color.value.copy(f.color),p.opacity.value=f.opacity):f.isShaderMaterial&&(f.uniformsNeedUpdate=!1)}function s(p,f){p.opacity.value=f.opacity,f.color&&p.diffuse.value.copy(f.color),f.emissive&&p.emissive.value.copy(f.emissive).multiplyScalar(f.emissiveIntensity),f.map&&(p.map.value=f.map,t(f.map,p.mapTransform)),f.alphaMap&&(p.alphaMap.value=f.alphaMap,t(f.alphaMap,p.alphaMapTransform)),f.bumpMap&&(p.bumpMap.value=f.bumpMap,t(f.bumpMap,p.bumpMapTransform),p.bumpScale.value=f.bumpScale,f.side===Nt&&(p.bumpScale.value*=-1)),f.normalMap&&(p.normalMap.value=f.normalMap,t(f.normalMap,p.normalMapTransform),p.normalScale.value.copy(f.normalScale),f.side===Nt&&p.normalScale.value.negate()),f.displacementMap&&(p.displacementMap.value=f.displacementMap,t(f.displacementMap,p.displacementMapTransform),p.displacementScale.value=f.displacementScale,p.displacementBias.value=f.displacementBias),f.emissiveMap&&(p.emissiveMap.value=f.emissiveMap,t(f.emissiveMap,p.emissiveMapTransform)),f.specularMap&&(p.specularMap.value=f.specularMap,t(f.specularMap,p.specularMapTransform)),f.alphaTest>0&&(p.alphaTest.value=f.alphaTest);let y=e.get(f),M=y.envMap,_=y.envMapRotation;M&&(p.envMap.value=M,Ai.copy(_),Ai.x*=-1,Ai.y*=-1,Ai.z*=-1,M.isCubeTexture&&M.isRenderTargetTexture===!1&&(Ai.y*=-1,Ai.z*=-1),p.envMapRotation.value.setFromMatrix4(av.makeRotationFromEuler(Ai)),p.flipEnvMap.value=M.isCubeTexture&&M.isRenderTargetTexture===!1?-1:1,p.reflectivity.value=f.reflectivity,p.ior.value=f.ior,p.refractionRatio.value=f.refractionRatio),f.lightMap&&(p.lightMap.value=f.lightMap,p.lightMapIntensity.value=f.lightMapIntensity,t(f.lightMap,p.lightMapTransform)),f.aoMap&&(p.aoMap.value=f.aoMap,p.aoMapIntensity.value=f.aoMapIntensity,t(f.aoMap,p.aoMapTransform))}function o(p,f){p.diffuse.value.copy(f.color),p.opacity.value=f.opacity,f.map&&(p.map.value=f.map,t(f.map,p.mapTransform))}function l(p,f){p.dashSize.value=f.dashSize,p.totalSize.value=f.dashSize+f.gapSize,p.scale.value=f.scale}function c(p,f,y,M){p.diffuse.value.copy(f.color),p.opacity.value=f.opacity,p.size.value=f.size*y,p.scale.value=M*.5,f.map&&(p.map.value=f.map,t(f.map,p.uvTransform)),f.alphaMap&&(p.alphaMap.value=f.alphaMap,t(f.alphaMap,p.alphaMapTransform)),f.alphaTest>0&&(p.alphaTest.value=f.alphaTest)}function a(p,f){p.diffuse.value.copy(f.color),p.opacity.value=f.opacity,p.rotation.value=f.rotation,f.map&&(p.map.value=f.map,t(f.map,p.mapTransform)),f.alphaMap&&(p.alphaMap.value=f.alphaMap,t(f.alphaMap,p.alphaMapTransform)),f.alphaTest>0&&(p.alphaTest.value=f.alphaTest)}function u(p,f){p.specular.value.copy(f.specular),p.shininess.value=Math.max(f.shininess,1e-4)}function h(p,f){f.gradientMap&&(p.gradientMap.value=f.gradientMap)}function d(p,f){p.metalness.value=f.metalness,f.metalnessMap&&(p.metalnessMap.value=f.metalnessMap,t(f.metalnessMap,p.metalnessMapTransform)),p.roughness.value=f.roughness,f.roughnessMap&&(p.roughnessMap.value=f.roughnessMap,t(f.roughnessMap,p.roughnessMapTransform)),f.envMap&&(p.envMapIntensity.value=f.envMapIntensity)}function m(p,f,y){p.ior.value=f.ior,f.sheen>0&&(p.sheenColor.value.copy(f.sheenColor).multiplyScalar(f.sheen),p.sheenRoughness.value=f.sheenRoughness,f.sheenColorMap&&(p.sheenColorMap.value=f.sheenColorMap,t(f.sheenColorMap,p.sheenColorMapTransform)),f.sheenRoughnessMap&&(p.sheenRoughnessMap.value=f.sheenRoughnessMap,t(f.sheenRoughnessMap,p.sheenRoughnessMapTransform))),f.clearcoat>0&&(p.clearcoat.value=f.clearcoat,p.clearcoatRoughness.value=f.clearcoatRoughness,f.clearcoatMap&&(p.clearcoatMap.value=f.clearcoatMap,t(f.clearcoatMap,p.clearcoatMapTransform)),f.clearcoatRoughnessMap&&(p.clearcoatRoughnessMap.value=f.clearcoatRoughnessMap,t(f.clearcoatRoughnessMap,p.clearcoatRoughnessMapTransform)),f.clearcoatNormalMap&&(p.clearcoatNormalMap.value=f.clearcoatNormalMap,t(f.clearcoatNormalMap,p.clearcoatNormalMapTransform),p.clearcoatNormalScale.value.copy(f.clearcoatNormalScale),f.side===Nt&&p.clearcoatNormalScale.value.negate())),f.dispersion>0&&(p.dispersion.value=f.dispersion),f.iridescence>0&&(p.iridescence.value=f.iridescence,p.iridescenceIOR.value=f.iridescenceIOR,p.iridescenceThicknessMinimum.value=f.iridescenceThicknessRange[0],p.iridescenceThicknessMaximum.value=f.iridescenceThicknessRange[1],f.iridescenceMap&&(p.iridescenceMap.value=f.iridescenceMap,t(f.iridescenceMap,p.iridescenceMapTransform)),f.iridescenceThicknessMap&&(p.iridescenceThicknessMap.value=f.iridescenceThicknessMap,t(f.iridescenceThicknessMap,p.iridescenceThicknessMapTransform))),f.transmission>0&&(p.transmission.value=f.transmission,p.transmissionSamplerMap.value=y.texture,p.transmissionSamplerSize.value.set(y.width,y.height),f.transmissionMap&&(p.transmissionMap.value=f.transmissionMap,t(f.transmissionMap,p.transmissionMapTransform)),p.thickness.value=f.thickness,f.thicknessMap&&(p.thicknessMap.value=f.thicknessMap,t(f.thicknessMap,p.thicknessMapTransform)),p.attenuationDistance.value=f.attenuationDistance,p.attenuationColor.value.copy(f.attenuationColor)),f.anisotropy>0&&(p.anisotropyVector.value.set(f.anisotropy*Math.cos(f.anisotropyRotation),f.anisotropy*Math.sin(f.anisotropyRotation)),f.anisotropyMap&&(p.anisotropyMap.value=f.anisotropyMap,t(f.anisotropyMap,p.anisotropyMapTransform))),p.specularIntensity.value=f.specularIntensity,p.specularColor.value.copy(f.specularColor),f.specularColorMap&&(p.specularColorMap.value=f.specularColorMap,t(f.specularColorMap,p.specularColorMapTransform)),f.specularIntensityMap&&(p.specularIntensityMap.value=f.specularIntensityMap,t(f.specularIntensityMap,p.specularIntensityMapTransform))}function g(p,f){f.matcap&&(p.matcap.value=f.matcap)}function v(p,f){let y=e.get(f).light;p.referencePosition.value.setFromMatrixPosition(y.matrixWorld),p.nearDistance.value=y.shadow.camera.near,p.farDistance.value=y.shadow.camera.far}return{refreshFogUniforms:i,refreshMaterialUniforms:r}}function cv(n,e,t,i){let r={},s={},o=[],l=n.getParameter(n.MAX_UNIFORM_BUFFER_BINDINGS);function c(y,M){let _=M.program;i.uniformBlockBinding(y,_)}function a(y,M){let _=r[y.id];_===void 0&&(g(y),_=u(y),r[y.id]=_,y.addEventListener("dispose",p));let T=M.program;i.updateUBOMapping(y,T);let A=e.render.frame;s[y.id]!==A&&(d(y),s[y.id]=A)}function u(y){let M=h();y.__bindingPointIndex=M;let _=n.createBuffer(),T=y.__size,A=y.usage;return n.bindBuffer(n.UNIFORM_BUFFER,_),n.bufferData(n.UNIFORM_BUFFER,T,A),n.bindBuffer(n.UNIFORM_BUFFER,null),n.bindBufferBase(n.UNIFORM_BUFFER,M,_),_}function h(){for(let y=0;y<l;y++)if(o.indexOf(y)===-1)return o.push(y),y;return console.error("THREE.WebGLRenderer: Maximum number of simultaneously usable uniforms groups reached."),0}function d(y){let M=r[y.id],_=y.uniforms,T=y.__cache;n.bindBuffer(n.UNIFORM_BUFFER,M);for(let A=0,C=_.length;A<C;A++){let I=Array.isArray(_[A])?_[A]:[_[A]];for(let S=0,b=I.length;S<b;S++){let P=I[S];if(m(P,A,S,T)===!0){let F=P.__offset,k=Array.isArray(P.value)?P.value:[P.value],H=0;for(let O=0;O<k.length;O++){let W=k[O],$=v(W);typeof W=="number"||typeof W=="boolean"?(P.__data[0]=W,n.bufferSubData(n.UNIFORM_BUFFER,F+H,P.__data)):W.isMatrix3?(P.__data[0]=W.elements[0],P.__data[1]=W.elements[1],P.__data[2]=W.elements[2],P.__data[3]=0,P.__data[4]=W.elements[3],P.__data[5]=W.elements[4],P.__data[6]=W.elements[5],P.__data[7]=0,P.__data[8]=W.elements[6],P.__data[9]=W.elements[7],P.__data[10]=W.elements[8],P.__data[11]=0):(W.toArray(P.__data,H),H+=$.storage/Float32Array.BYTES_PER_ELEMENT)}n.bufferSubData(n.UNIFORM_BUFFER,F,P.__data)}}}n.bindBuffer(n.UNIFORM_BUFFER,null)}function m(y,M,_,T){let A=y.value,C=M+"_"+_;if(T[C]===void 0)return typeof A=="number"||typeof A=="boolean"?T[C]=A:T[C]=A.clone(),!0;{let I=T[C];if(typeof A=="number"||typeof A=="boolean"){if(I!==A)return T[C]=A,!0}else if(I.equals(A)===!1)return I.copy(A),!0}return!1}function g(y){let M=y.uniforms,_=0,T=16;for(let C=0,I=M.length;C<I;C++){let S=Array.isArray(M[C])?M[C]:[M[C]];for(let b=0,P=S.length;b<P;b++){let F=S[b],k=Array.isArray(F.value)?F.value:[F.value];for(let H=0,O=k.length;H<O;H++){let W=k[H],$=v(W),z=_%T,ie=z%$.boundary,ge=z+ie;_+=ie,ge!==0&&T-ge<$.storage&&(_+=T-ge),F.__data=new Float32Array($.storage/Float32Array.BYTES_PER_ELEMENT),F.__offset=_,_+=$.storage}}}let A=_%T;return A>0&&(_+=T-A),y.__size=_,y.__cache={},this}function v(y){let M={boundary:0,storage:0};return typeof y=="number"||typeof y=="boolean"?(M.boundary=4,M.storage=4):y.isVector2?(M.boundary=8,M.storage=8):y.isVector3||y.isColor?(M.boundary=16,M.storage=12):y.isVector4?(M.boundary=16,M.storage=16):y.isMatrix3?(M.boundary=48,M.storage=48):y.isMatrix4?(M.boundary=64,M.storage=64):y.isTexture?console.warn("THREE.WebGLRenderer: Texture samplers can not be part of an uniforms group."):console.warn("THREE.WebGLRenderer: Unsupported uniform value type.",y),M}function p(y){let M=y.target;M.removeEventListener("dispose",p);let _=o.indexOf(M.__bindingPointIndex);o.splice(_,1),n.deleteBuffer(r[M.id]),delete r[M.id],delete s[M.id]}function f(){for(let y in r)n.deleteBuffer(r[y]);o=[],r={},s={}}return{bind:c,update:a,dispose:f}}var fa=class{constructor(e={}){let{canvas:t=$u(),context:i=null,depth:r=!0,stencil:s=!1,alpha:o=!1,antialias:l=!1,premultipliedAlpha:c=!0,preserveDrawingBuffer:a=!1,powerPreference:u="default",failIfMajorPerformanceCaveat:h=!1,reversedDepthBuffer:d=!1}=e;this.isWebGLRenderer=!0;let m;if(i!==null){if(typeof WebGLRenderingContext<"u"&&i instanceof WebGLRenderingContext)throw new Error("THREE.WebGLRenderer: WebGL 1 is not supported since r163.");m=i.getContextAttributes().alpha}else m=o;let g=new Uint32Array(4),v=new Int32Array(4),p=null,f=null,y=[],M=[];this.domElement=t,this.debug={checkShaderErrors:!0,onShaderError:null},this.autoClear=!0,this.autoClearColor=!0,this.autoClearDepth=!0,this.autoClearStencil=!0,this.sortObjects=!0,this.clippingPlanes=[],this.localClippingEnabled=!1,this.toneMapping=On,this.toneMappingExposure=1,this.transmissionResolutionScale=1;let _=this,T=!1;this._outputColorSpace=jt;let A=0,C=0,I=null,S=-1,b=null,P=new pt,F=new pt,k=null,H=new Xe(0),O=0,W=t.width,$=t.height,z=1,ie=null,ge=null,q=new pt(0,0,W,$),oe=new pt(0,0,W,$),de=!1,le=new Wr,he=!1,B=!1,X=new yt,fe=new V,we=new pt,Se={background:null,fog:null,environment:null,overrideMaterial:null,isScene:!0},He=!1;function Ke(){return I===null?z:1}let R=i;function Be(w,D){return t.getContext(w,D)}try{let w={alpha:!0,depth:r,stencil:s,antialias:l,premultipliedAlpha:c,preserveDrawingBuffer:a,powerPreference:u,failIfMajorPerformanceCaveat:h};if("setAttribute"in t&&t.setAttribute("data-engine",`three.js r${"180"}`),t.addEventListener("webglcontextlost",me,!1),t.addEventListener("webglcontextrestored",Ee,!1),t.addEventListener("webglcontextcreationerror",re,!1),R===null){let D="webgl2";if(R=Be(D,w),R===null)throw Be(D)?new Error("Error creating WebGL context with your selected attributes."):new Error("Error creating WebGL context.")}}catch(w){throw console.error("THREE.WebGLRenderer: "+w.message),w}let Ae,Le,ne,Oe,ae,Ue,Y,ve,E,x,N,J,te,K,De,pe,Re,Pe,ce,be,ze,Ie,_e,qe;function L(){Ae=new Ag(R),Ae.init(),Ie=new rv(R,Ae),Le=new xg(R,Ae,e,Ie),ne=new nv(R,Ae),Le.reversedDepthBuffer&&d&&ne.buffers.depth.setReversed(!0),Oe=new Pg(R),ae=new G0,Ue=new iv(R,Ae,ne,ae,Le,Ie,Oe),Y=new Sg(_),ve=new Tg(_),E=new Ff(R),_e=new yg(R,E),x=new Cg(R,E,Oe,_e),N=new Lg(R,x,E,Oe),ce=new Ig(R,Le,Ue),pe=new bg(ae),J=new H0(_,Y,ve,Ae,Le,_e,pe),te=new lv(_,ae),K=new j0,De=new Z0(Ae),Pe=new vg(_,Y,ve,ne,N,m,c),Re=new ev(_,N,Le),qe=new cv(R,Oe,Le,ne),be=new _g(R,Ae,Oe),ze=new Rg(R,Ae,Oe),Oe.programs=J.programs,_.capabilities=Le,_.extensions=Ae,_.properties=ae,_.renderLists=K,_.shadowMap=Re,_.state=ne,_.info=Oe}L();let ue=new Kl(_,R);this.xr=ue,this.getContext=function(){return R},this.getContextAttributes=function(){return R.getContextAttributes()},this.forceContextLoss=function(){let w=Ae.get("WEBGL_lose_context");w&&w.loseContext()},this.forceContextRestore=function(){let w=Ae.get("WEBGL_lose_context");w&&w.restoreContext()},this.getPixelRatio=function(){return z},this.setPixelRatio=function(w){w!==void 0&&(z=w,this.setSize(W,$,!1))},this.getSize=function(w){return w.set(W,$)},this.setSize=function(w,D,G=!0){if(ue.isPresenting){console.warn("THREE.WebGLRenderer: Can't change size while VR device is presenting.");return}W=w,$=D,t.width=Math.floor(w*z),t.height=Math.floor(D*z),G===!0&&(t.style.width=w+"px",t.style.height=D+"px"),this.setViewport(0,0,w,D)},this.getDrawingBufferSize=function(w){return w.set(W*z,$*z).floor()},this.setDrawingBufferSize=function(w,D,G){W=w,$=D,z=G,t.width=Math.floor(w*G),t.height=Math.floor(D*G),this.setViewport(0,0,w,D)},this.getCurrentViewport=function(w){return w.copy(P)},this.getViewport=function(w){return w.copy(q)},this.setViewport=function(w,D,G,j){w.isVector4?q.set(w.x,w.y,w.z,w.w):q.set(w,D,G,j),ne.viewport(P.copy(q).multiplyScalar(z).round())},this.getScissor=function(w){return w.copy(oe)},this.setScissor=function(w,D,G,j){w.isVector4?oe.set(w.x,w.y,w.z,w.w):oe.set(w,D,G,j),ne.scissor(F.copy(oe).multiplyScalar(z).round())},this.getScissorTest=function(){return de},this.setScissorTest=function(w){ne.setScissorTest(de=w)},this.setOpaqueSort=function(w){ie=w},this.setTransparentSort=function(w){ge=w},this.getClearColor=function(w){return w.copy(Pe.getClearColor())},this.setClearColor=function(){Pe.setClearColor(...arguments)},this.getClearAlpha=function(){return Pe.getClearAlpha()},this.setClearAlpha=function(){Pe.setClearAlpha(...arguments)},this.clear=function(w=!0,D=!0,G=!0){let j=0;if(w){let U=!1;if(I!==null){let se=I.texture.format;U=se===No||se===Do||se===Lo}if(U){let se=I.texture.type,xe=se===yn||se===si||se===rr||se===or||se===Po||se===Io,Te=Pe.getClearColor(),Me=Pe.getClearAlpha(),ke=Te.r,Ve=Te.g,Ne=Te.b;xe?(g[0]=ke,g[1]=Ve,g[2]=Ne,g[3]=Me,R.clearBufferuiv(R.COLOR,0,g)):(v[0]=ke,v[1]=Ve,v[2]=Ne,v[3]=Me,R.clearBufferiv(R.COLOR,0,v))}else j|=R.COLOR_BUFFER_BIT}D&&(j|=R.DEPTH_BUFFER_BIT),G&&(j|=R.STENCIL_BUFFER_BIT,this.state.buffers.stencil.setMask(4294967295)),R.clear(j)},this.clearColor=function(){this.clear(!0,!1,!1)},this.clearDepth=function(){this.clear(!1,!0,!1)},this.clearStencil=function(){this.clear(!1,!1,!0)},this.dispose=function(){t.removeEventListener("webglcontextlost",me,!1),t.removeEventListener("webglcontextrestored",Ee,!1),t.removeEventListener("webglcontextcreationerror",re,!1),Pe.dispose(),K.dispose(),De.dispose(),ae.dispose(),Y.dispose(),ve.dispose(),N.dispose(),_e.dispose(),qe.dispose(),J.dispose(),ue.dispose(),ue.removeEventListener("sessionstart",fn),ue.removeEventListener("sessionend",xc),ui.stop()};function me(w){w.preventDefault(),console.log("THREE.WebGLRenderer: Context Lost."),T=!0}function Ee(){console.log("THREE.WebGLRenderer: Context Restored."),T=!1;let w=Oe.autoReset,D=Re.enabled,G=Re.autoUpdate,j=Re.needsUpdate,U=Re.type;L(),Oe.autoReset=w,Re.enabled=D,Re.autoUpdate=G,Re.needsUpdate=j,Re.type=U}function re(w){console.error("THREE.WebGLRenderer: A WebGL context could not be created. Reason: ",w.statusMessage)}function ee(w){let D=w.target;D.removeEventListener("dispose",ee),Ce(D)}function Ce(w){We(w),ae.remove(w)}function We(w){let D=ae.get(w).programs;D!==void 0&&(D.forEach(function(G){J.releaseProgram(G)}),w.isShaderMaterial&&J.releaseShaderCache(w))}this.renderBufferDirect=function(w,D,G,j,U,se){D===null&&(D=Se);let xe=U.isMesh&&U.matrixWorld.determinant()<0,Te=Nd(w,D,G,j,U);ne.setMaterial(j,xe);let Me=G.index,ke=1;if(j.wireframe===!0){if(Me=x.getWireframeAttribute(G),Me===void 0)return;ke=2}let Ve=G.drawRange,Ne=G.attributes.position,Je=Ve.start*ke,rt=(Ve.start+Ve.count)*ke;se!==null&&(Je=Math.max(Je,se.start*ke),rt=Math.min(rt,(se.start+se.count)*ke)),Me!==null?(Je=Math.max(Je,0),rt=Math.min(rt,Me.count)):Ne!=null&&(Je=Math.max(Je,0),rt=Math.min(rt,Ne.count));let ft=rt-Je;if(ft<0||ft===1/0)return;_e.setup(U,j,Te,G,Me);let lt,st=be;if(Me!==null&&(lt=E.get(Me),st=ze,st.setIndex(lt)),U.isMesh)j.wireframe===!0?(ne.setLineWidth(j.wireframeLinewidth*Ke()),st.setMode(R.LINES)):st.setMode(R.TRIANGLES);else if(U.isLine){let Fe=j.linewidth;Fe===void 0&&(Fe=1),ne.setLineWidth(Fe*Ke()),U.isLineSegments?st.setMode(R.LINES):U.isLineLoop?st.setMode(R.LINE_LOOP):st.setMode(R.LINE_STRIP)}else U.isPoints?st.setMode(R.POINTS):U.isSprite&&st.setMode(R.TRIANGLES);if(U.isBatchedMesh)if(U._multiDrawInstances!==null)Qi("THREE.WebGLRenderer: renderMultiDrawInstances has been deprecated and will be removed in r184. Append to renderMultiDraw arguments and use indirection."),st.renderMultiDrawInstances(U._multiDrawStarts,U._multiDrawCounts,U._multiDrawCount,U._multiDrawInstances);else if(Ae.get("WEBGL_multi_draw"))st.renderMultiDraw(U._multiDrawStarts,U._multiDrawCounts,U._multiDrawCount);else{let Fe=U._multiDrawStarts,ut=U._multiDrawCounts,Qe=U._multiDrawCount,Vt=Me?E.get(Me).bytesPerElement:1,Fi=ae.get(j).currentProgram.getUniforms();for(let Ht=0;Ht<Qe;Ht++)Fi.setValue(R,"_gl_DrawID",Ht),st.render(Fe[Ht]/Vt,ut[Ht])}else if(U.isInstancedMesh)st.renderInstances(Je,ft,U.count);else if(G.isInstancedBufferGeometry){let Fe=G._maxInstanceCount!==void 0?G._maxInstanceCount:1/0,ut=Math.min(G.instanceCount,Fe);st.renderInstances(Je,ft,ut)}else st.render(Je,ft)};function at(w,D,G){w.transparent===!0&&w.side===en&&w.forceSinglePass===!1?(w.side=Nt,w.needsUpdate=!0,hs(w,D,G),w.side=Dn,w.needsUpdate=!0,hs(w,D,G),w.side=en):hs(w,D,G)}this.compile=function(w,D,G=null){G===null&&(G=w),f=De.get(G),f.init(D),M.push(f),G.traverseVisible(function(U){U.isLight&&U.layers.test(D.layers)&&(f.pushLight(U),U.castShadow&&f.pushShadow(U))}),w!==G&&w.traverseVisible(function(U){U.isLight&&U.layers.test(D.layers)&&(f.pushLight(U),U.castShadow&&f.pushShadow(U))}),f.setupLights();let j=new Set;return w.traverse(function(U){if(!(U.isMesh||U.isPoints||U.isLine||U.isSprite))return;let se=U.material;if(se)if(Array.isArray(se))for(let xe=0;xe<se.length;xe++){let Te=se[xe];at(Te,G,U),j.add(Te)}else at(se,G,U),j.add(se)}),f=M.pop(),j},this.compileAsync=function(w,D,G=null){let j=this.compile(w,D,G);return new Promise(U=>{function se(){if(j.forEach(function(xe){ae.get(xe).currentProgram.isReady()&&j.delete(xe)}),j.size===0){U(w);return}setTimeout(se,10)}Ae.get("KHR_parallel_shader_compile")!==null?se():setTimeout(se,10)})};let et=null;function wn(w){et&&et(w)}function fn(){ui.stop()}function xc(){ui.start()}let ui=new Th;ui.setAnimationLoop(wn),typeof self<"u"&&ui.setContext(self),this.setAnimationLoop=function(w){et=w,ue.setAnimationLoop(w),w===null?ui.stop():ui.start()},ue.addEventListener("sessionstart",fn),ue.addEventListener("sessionend",xc),this.render=function(w,D){if(D!==void 0&&D.isCamera!==!0){console.error("THREE.WebGLRenderer.render: camera is not an instance of THREE.Camera.");return}if(T===!0)return;if(w.matrixWorldAutoUpdate===!0&&w.updateMatrixWorld(),D.parent===null&&D.matrixWorldAutoUpdate===!0&&D.updateMatrixWorld(),ue.enabled===!0&&ue.isPresenting===!0&&(ue.cameraAutoUpdate===!0&&ue.updateCamera(D),D=ue.getCamera()),w.isScene===!0&&w.onBeforeRender(_,w,D,I),f=De.get(w,M.length),f.init(D),M.push(f),X.multiplyMatrices(D.projectionMatrix,D.matrixWorldInverse),le.setFromProjectionMatrix(X,cn,D.reversedDepth),B=this.localClippingEnabled,he=pe.init(this.clippingPlanes,B),p=K.get(w,y.length),p.init(),y.push(p),ue.enabled===!0&&ue.isPresenting===!0){let se=_.xr.getDepthSensingMesh();se!==null&&Na(se,D,-1/0,_.sortObjects)}Na(w,D,0,_.sortObjects),p.finish(),_.sortObjects===!0&&p.sort(ie,ge),He=ue.enabled===!1||ue.isPresenting===!1||ue.hasDepthSensing()===!1,He&&Pe.addToRenderList(p,w),this.info.render.frame++,he===!0&&pe.beginShadows();let G=f.state.shadowsArray;Re.render(G,w,D),he===!0&&pe.endShadows(),this.info.autoReset===!0&&this.info.reset();let j=p.opaque,U=p.transmissive;if(f.setupLights(),D.isArrayCamera){let se=D.cameras;if(U.length>0)for(let xe=0,Te=se.length;xe<Te;xe++){let Me=se[xe];Sc(j,U,w,Me)}He&&Pe.render(w);for(let xe=0,Te=se.length;xe<Te;xe++){let Me=se[xe];bc(p,w,Me,Me.viewport)}}else U.length>0&&Sc(j,U,w,D),He&&Pe.render(w),bc(p,w,D);I!==null&&C===0&&(Ue.updateMultisampleRenderTarget(I),Ue.updateRenderTargetMipmap(I)),w.isScene===!0&&w.onAfterRender(_,w,D),_e.resetDefaultState(),S=-1,b=null,M.pop(),M.length>0?(f=M[M.length-1],he===!0&&pe.setGlobalState(_.clippingPlanes,f.state.camera)):f=null,y.pop(),y.length>0?p=y[y.length-1]:p=null};function Na(w,D,G,j){if(w.visible===!1)return;if(w.layers.test(D.layers)){if(w.isGroup)G=w.renderOrder;else if(w.isLOD)w.autoUpdate===!0&&w.update(D);else if(w.isLight)f.pushLight(w),w.castShadow&&f.pushShadow(w);else if(w.isSprite){if(!w.frustumCulled||le.intersectsSprite(w)){j&&we.setFromMatrixPosition(w.matrixWorld).applyMatrix4(X);let xe=N.update(w),Te=w.material;Te.visible&&p.push(w,xe,Te,G,we.z,null)}}else if((w.isMesh||w.isLine||w.isPoints)&&(!w.frustumCulled||le.intersectsObject(w))){let xe=N.update(w),Te=w.material;if(j&&(w.boundingSphere!==void 0?(w.boundingSphere===null&&w.computeBoundingSphere(),we.copy(w.boundingSphere.center)):(xe.boundingSphere===null&&xe.computeBoundingSphere(),we.copy(xe.boundingSphere.center)),we.applyMatrix4(w.matrixWorld).applyMatrix4(X)),Array.isArray(Te)){let Me=xe.groups;for(let ke=0,Ve=Me.length;ke<Ve;ke++){let Ne=Me[ke],Je=Te[Ne.materialIndex];Je&&Je.visible&&p.push(w,xe,Je,G,we.z,Ne)}}else Te.visible&&p.push(w,xe,Te,G,we.z,null)}}let se=w.children;for(let xe=0,Te=se.length;xe<Te;xe++)Na(se[xe],D,G,j)}function bc(w,D,G,j){let U=w.opaque,se=w.transmissive,xe=w.transparent;f.setupLightsView(G),he===!0&&pe.setGlobalState(_.clippingPlanes,G),j&&ne.viewport(P.copy(j)),U.length>0&&us(U,D,G),se.length>0&&us(se,D,G),xe.length>0&&us(xe,D,G),ne.buffers.depth.setTest(!0),ne.buffers.depth.setMask(!0),ne.buffers.color.setMask(!0),ne.setPolygonOffset(!1)}function Sc(w,D,G,j){if((G.isScene===!0?G.overrideMaterial:null)!==null)return;f.state.transmissionRenderTarget[j.id]===void 0&&(f.state.transmissionRenderTarget[j.id]=new mn(1,1,{generateMipmaps:!0,type:Ae.has("EXT_color_buffer_half_float")||Ae.has("EXT_color_buffer_float")?sr:yn,minFilter:ri,samples:4,stencilBuffer:s,resolveDepthBuffer:!1,resolveStencilBuffer:!1,colorSpace:$e.workingColorSpace}));let se=f.state.transmissionRenderTarget[j.id],xe=j.viewport||P;se.setSize(xe.z*_.transmissionResolutionScale,xe.w*_.transmissionResolutionScale);let Te=_.getRenderTarget(),Me=_.getActiveCubeFace(),ke=_.getActiveMipmapLevel();_.setRenderTarget(se),_.getClearColor(H),O=_.getClearAlpha(),O<1&&_.setClearColor(16777215,.5),_.clear(),He&&Pe.render(G);let Ve=_.toneMapping;_.toneMapping=On;let Ne=j.viewport;if(j.viewport!==void 0&&(j.viewport=void 0),f.setupLightsView(j),he===!0&&pe.setGlobalState(_.clippingPlanes,j),us(w,G,j),Ue.updateMultisampleRenderTarget(se),Ue.updateRenderTargetMipmap(se),Ae.has("WEBGL_multisampled_render_to_texture")===!1){let Je=!1;for(let rt=0,ft=D.length;rt<ft;rt++){let lt=D[rt],st=lt.object,Fe=lt.geometry,ut=lt.material,Qe=lt.group;if(ut.side===en&&st.layers.test(j.layers)){let Vt=ut.side;ut.side=Nt,ut.needsUpdate=!0,Mc(st,G,j,Fe,ut,Qe),ut.side=Vt,ut.needsUpdate=!0,Je=!0}}Je===!0&&(Ue.updateMultisampleRenderTarget(se),Ue.updateRenderTargetMipmap(se))}_.setRenderTarget(Te,Me,ke),_.setClearColor(H,O),Ne!==void 0&&(j.viewport=Ne),_.toneMapping=Ve}function us(w,D,G){let j=D.isScene===!0?D.overrideMaterial:null;for(let U=0,se=w.length;U<se;U++){let xe=w[U],Te=xe.object,Me=xe.geometry,ke=xe.group,Ve=xe.material;Ve.allowOverride===!0&&j!==null&&(Ve=j),Te.layers.test(G.layers)&&Mc(Te,D,G,Me,Ve,ke)}}function Mc(w,D,G,j,U,se){w.onBeforeRender(_,D,G,j,U,se),w.modelViewMatrix.multiplyMatrices(G.matrixWorldInverse,w.matrixWorld),w.normalMatrix.getNormalMatrix(w.modelViewMatrix),U.onBeforeRender(_,D,G,j,w,se),U.transparent===!0&&U.side===en&&U.forceSinglePass===!1?(U.side=Nt,U.needsUpdate=!0,_.renderBufferDirect(G,D,j,U,w,se),U.side=Dn,U.needsUpdate=!0,_.renderBufferDirect(G,D,j,U,w,se),U.side=en):_.renderBufferDirect(G,D,j,U,w,se),w.onAfterRender(_,D,G,j,U,se)}function hs(w,D,G){D.isScene!==!0&&(D=Se);let j=ae.get(w),U=f.state.lights,se=f.state.shadowsArray,xe=U.state.version,Te=J.getParameters(w,U.state,se,D,G),Me=J.getProgramCacheKey(Te),ke=j.programs;j.environment=w.isMeshStandardMaterial?D.environment:null,j.fog=D.fog,j.envMap=(w.isMeshStandardMaterial?ve:Y).get(w.envMap||j.environment),j.envMapRotation=j.environment!==null&&w.envMap===null?D.environmentRotation:w.envMapRotation,ke===void 0&&(w.addEventListener("dispose",ee),ke=new Map,j.programs=ke);let Ve=ke.get(Me);if(Ve!==void 0){if(j.currentProgram===Ve&&j.lightsStateVersion===xe)return Ec(w,Te),Ve}else Te.uniforms=J.getUniforms(w),w.onBeforeCompile(Te,_),Ve=J.acquireProgram(Te,Me),ke.set(Me,Ve),j.uniforms=Te.uniforms;let Ne=j.uniforms;return(!w.isShaderMaterial&&!w.isRawShaderMaterial||w.clipping===!0)&&(Ne.clippingPlanes=pe.uniform),Ec(w,Te),j.needsLights=Fd(w),j.lightsStateVersion=xe,j.needsLights&&(Ne.ambientLightColor.value=U.state.ambient,Ne.lightProbe.value=U.state.probe,Ne.directionalLights.value=U.state.directional,Ne.directionalLightShadows.value=U.state.directionalShadow,Ne.spotLights.value=U.state.spot,Ne.spotLightShadows.value=U.state.spotShadow,Ne.rectAreaLights.value=U.state.rectArea,Ne.ltc_1.value=U.state.rectAreaLTC1,Ne.ltc_2.value=U.state.rectAreaLTC2,Ne.pointLights.value=U.state.point,Ne.pointLightShadows.value=U.state.pointShadow,Ne.hemisphereLights.value=U.state.hemi,Ne.directionalShadowMap.value=U.state.directionalShadowMap,Ne.directionalShadowMatrix.value=U.state.directionalShadowMatrix,Ne.spotShadowMap.value=U.state.spotShadowMap,Ne.spotLightMatrix.value=U.state.spotLightMatrix,Ne.spotLightMap.value=U.state.spotLightMap,Ne.pointShadowMap.value=U.state.pointShadowMap,Ne.pointShadowMatrix.value=U.state.pointShadowMatrix),j.currentProgram=Ve,j.uniformsList=null,Ve}function wc(w){if(w.uniformsList===null){let D=w.currentProgram.getUniforms();w.uniformsList=ur.seqWithValue(D.seq,w.uniforms)}return w.uniformsList}function Ec(w,D){let G=ae.get(w);G.outputColorSpace=D.outputColorSpace,G.batching=D.batching,G.batchingColor=D.batchingColor,G.instancing=D.instancing,G.instancingColor=D.instancingColor,G.instancingMorph=D.instancingMorph,G.skinning=D.skinning,G.morphTargets=D.morphTargets,G.morphNormals=D.morphNormals,G.morphColors=D.morphColors,G.morphTargetsCount=D.morphTargetsCount,G.numClippingPlanes=D.numClippingPlanes,G.numIntersection=D.numClipIntersection,G.vertexAlphas=D.vertexAlphas,G.vertexTangents=D.vertexTangents,G.toneMapping=D.toneMapping}function Nd(w,D,G,j,U){D.isScene!==!0&&(D=Se),Ue.resetTextureUnits();let se=D.fog,xe=j.isMeshStandardMaterial?D.environment:null,Te=I===null?_.outputColorSpace:I.isXRRenderTarget===!0?I.texture.colorSpace:_i,Me=(j.isMeshStandardMaterial?ve:Y).get(j.envMap||xe),ke=j.vertexColors===!0&&!!G.attributes.color&&G.attributes.color.itemSize===4,Ve=!!G.attributes.tangent&&(!!j.normalMap||j.anisotropy>0),Ne=!!G.morphAttributes.position,Je=!!G.morphAttributes.normal,rt=!!G.morphAttributes.color,ft=On;j.toneMapped&&(I===null||I.isXRRenderTarget===!0)&&(ft=_.toneMapping);let lt=G.morphAttributes.position||G.morphAttributes.normal||G.morphAttributes.color,st=lt!==void 0?lt.length:0,Fe=ae.get(j),ut=f.state.lights;if(he===!0&&(B===!0||w!==b)){let Lt=w===b&&j.id===S;pe.setState(j,w,Lt)}let Qe=!1;j.version===Fe.__version?(Fe.needsLights&&Fe.lightsStateVersion!==ut.state.version||Fe.outputColorSpace!==Te||U.isBatchedMesh&&Fe.batching===!1||!U.isBatchedMesh&&Fe.batching===!0||U.isBatchedMesh&&Fe.batchingColor===!0&&U.colorTexture===null||U.isBatchedMesh&&Fe.batchingColor===!1&&U.colorTexture!==null||U.isInstancedMesh&&Fe.instancing===!1||!U.isInstancedMesh&&Fe.instancing===!0||U.isSkinnedMesh&&Fe.skinning===!1||!U.isSkinnedMesh&&Fe.skinning===!0||U.isInstancedMesh&&Fe.instancingColor===!0&&U.instanceColor===null||U.isInstancedMesh&&Fe.instancingColor===!1&&U.instanceColor!==null||U.isInstancedMesh&&Fe.instancingMorph===!0&&U.morphTexture===null||U.isInstancedMesh&&Fe.instancingMorph===!1&&U.morphTexture!==null||Fe.envMap!==Me||j.fog===!0&&Fe.fog!==se||Fe.numClippingPlanes!==void 0&&(Fe.numClippingPlanes!==pe.numPlanes||Fe.numIntersection!==pe.numIntersection)||Fe.vertexAlphas!==ke||Fe.vertexTangents!==Ve||Fe.morphTargets!==Ne||Fe.morphNormals!==Je||Fe.morphColors!==rt||Fe.toneMapping!==ft||Fe.morphTargetsCount!==st)&&(Qe=!0):(Qe=!0,Fe.__version=j.version);let Vt=Fe.currentProgram;Qe===!0&&(Vt=hs(j,D,U));let Fi=!1,Ht=!1,Mr=!1,ht=Vt.getUniforms(),Jt=Fe.uniforms;if(ne.useProgram(Vt.program)&&(Fi=!0,Ht=!0,Mr=!0),j.id!==S&&(S=j.id,Ht=!0),Fi||b!==w){ne.buffers.depth.getReversed()&&w.reversedDepth!==!0&&(w._reversedDepth=!0,w.updateProjectionMatrix()),ht.setValue(R,"projectionMatrix",w.projectionMatrix),ht.setValue(R,"viewMatrix",w.matrixWorldInverse);let Ft=ht.map.cameraPosition;Ft!==void 0&&Ft.setValue(R,fe.setFromMatrixPosition(w.matrixWorld)),Le.logarithmicDepthBuffer&&ht.setValue(R,"logDepthBufFC",2/(Math.log(w.far+1)/Math.LN2)),(j.isMeshPhongMaterial||j.isMeshToonMaterial||j.isMeshLambertMaterial||j.isMeshBasicMaterial||j.isMeshStandardMaterial||j.isShaderMaterial)&&ht.setValue(R,"isOrthographic",w.isOrthographicCamera===!0),b!==w&&(b=w,Ht=!0,Mr=!0)}if(U.isSkinnedMesh){ht.setOptional(R,U,"bindMatrix"),ht.setOptional(R,U,"bindMatrixInverse");let Lt=U.skeleton;Lt&&(Lt.boneTexture===null&&Lt.computeBoneTexture(),ht.setValue(R,"boneTexture",Lt.boneTexture,Ue))}U.isBatchedMesh&&(ht.setOptional(R,U,"batchingTexture"),ht.setValue(R,"batchingTexture",U._matricesTexture,Ue),ht.setOptional(R,U,"batchingIdTexture"),ht.setValue(R,"batchingIdTexture",U._indirectTexture,Ue),ht.setOptional(R,U,"batchingColorTexture"),U._colorsTexture!==null&&ht.setValue(R,"batchingColorTexture",U._colorsTexture,Ue));let Zt=G.morphAttributes;if((Zt.position!==void 0||Zt.normal!==void 0||Zt.color!==void 0)&&ce.update(U,G,Vt),(Ht||Fe.receiveShadow!==U.receiveShadow)&&(Fe.receiveShadow=U.receiveShadow,ht.setValue(R,"receiveShadow",U.receiveShadow)),j.isMeshGouraudMaterial&&j.envMap!==null&&(Jt.envMap.value=Me,Jt.flipEnvMap.value=Me.isCubeTexture&&Me.isRenderTargetTexture===!1?-1:1),j.isMeshStandardMaterial&&j.envMap===null&&D.environment!==null&&(Jt.envMapIntensity.value=D.environmentIntensity),Ht&&(ht.setValue(R,"toneMappingExposure",_.toneMappingExposure),Fe.needsLights&&Ud(Jt,Mr),se&&j.fog===!0&&te.refreshFogUniforms(Jt,se),te.refreshMaterialUniforms(Jt,j,z,$,f.state.transmissionRenderTarget[w.id]),ur.upload(R,wc(Fe),Jt,Ue)),j.isShaderMaterial&&j.uniformsNeedUpdate===!0&&(ur.upload(R,wc(Fe),Jt,Ue),j.uniformsNeedUpdate=!1),j.isSpriteMaterial&&ht.setValue(R,"center",U.center),ht.setValue(R,"modelViewMatrix",U.modelViewMatrix),ht.setValue(R,"normalMatrix",U.normalMatrix),ht.setValue(R,"modelMatrix",U.matrixWorld),j.isShaderMaterial||j.isRawShaderMaterial){let Lt=j.uniformsGroups;for(let Ft=0,Ua=Lt.length;Ft<Ua;Ft++){let hi=Lt[Ft];qe.update(hi,Vt),qe.bind(hi,Vt)}}return Vt}function Ud(w,D){w.ambientLightColor.needsUpdate=D,w.lightProbe.needsUpdate=D,w.directionalLights.needsUpdate=D,w.directionalLightShadows.needsUpdate=D,w.pointLights.needsUpdate=D,w.pointLightShadows.needsUpdate=D,w.spotLights.needsUpdate=D,w.spotLightShadows.needsUpdate=D,w.rectAreaLights.needsUpdate=D,w.hemisphereLights.needsUpdate=D}function Fd(w){return w.isMeshLambertMaterial||w.isMeshToonMaterial||w.isMeshPhongMaterial||w.isMeshStandardMaterial||w.isShadowMaterial||w.isShaderMaterial&&w.lights===!0}this.getActiveCubeFace=function(){return A},this.getActiveMipmapLevel=function(){return C},this.getRenderTarget=function(){return I},this.setRenderTargetTextures=function(w,D,G){let j=ae.get(w);j.__autoAllocateDepthBuffer=w.resolveDepthBuffer===!1,j.__autoAllocateDepthBuffer===!1&&(j.__useRenderToTexture=!1),ae.get(w.texture).__webglTexture=D,ae.get(w.depthTexture).__webglTexture=j.__autoAllocateDepthBuffer?void 0:G,j.__hasExternalTextures=!0},this.setRenderTargetFramebuffer=function(w,D){let G=ae.get(w);G.__webglFramebuffer=D,G.__useDefaultFramebuffer=D===void 0};let Od=R.createFramebuffer();this.setRenderTarget=function(w,D=0,G=0){I=w,A=D,C=G;let j=!0,U=null,se=!1,xe=!1;if(w){let Me=ae.get(w);if(Me.__useDefaultFramebuffer!==void 0)ne.bindFramebuffer(R.FRAMEBUFFER,null),j=!1;else if(Me.__webglFramebuffer===void 0)Ue.setupRenderTarget(w);else if(Me.__hasExternalTextures)Ue.rebindTextures(w,ae.get(w.texture).__webglTexture,ae.get(w.depthTexture).__webglTexture);else if(w.depthBuffer){let Ne=w.depthTexture;if(Me.__boundDepthTexture!==Ne){if(Ne!==null&&ae.has(Ne)&&(w.width!==Ne.image.width||w.height!==Ne.image.height))throw new Error("WebGLRenderTarget: Attached DepthTexture is initialized to the incorrect size.");Ue.setupDepthRenderbuffer(w)}}let ke=w.texture;(ke.isData3DTexture||ke.isDataArrayTexture||ke.isCompressedArrayTexture)&&(xe=!0);let Ve=ae.get(w).__webglFramebuffer;w.isWebGLCubeRenderTarget?(Array.isArray(Ve[D])?U=Ve[D][G]:U=Ve[D],se=!0):w.samples>0&&Ue.useMultisampledRTT(w)===!1?U=ae.get(w).__webglMultisampledFramebuffer:Array.isArray(Ve)?U=Ve[G]:U=Ve,P.copy(w.viewport),F.copy(w.scissor),k=w.scissorTest}else P.copy(q).multiplyScalar(z).floor(),F.copy(oe).multiplyScalar(z).floor(),k=de;if(G!==0&&(U=Od),ne.bindFramebuffer(R.FRAMEBUFFER,U)&&j&&ne.drawBuffers(w,U),ne.viewport(P),ne.scissor(F),ne.setScissorTest(k),se){let Me=ae.get(w.texture);R.framebufferTexture2D(R.FRAMEBUFFER,R.COLOR_ATTACHMENT0,R.TEXTURE_CUBE_MAP_POSITIVE_X+D,Me.__webglTexture,G)}else if(xe){let Me=D;for(let ke=0;ke<w.textures.length;ke++){let Ve=ae.get(w.textures[ke]);R.framebufferTextureLayer(R.FRAMEBUFFER,R.COLOR_ATTACHMENT0+ke,Ve.__webglTexture,G,Me)}}else if(w!==null&&G!==0){let Me=ae.get(w.texture);R.framebufferTexture2D(R.FRAMEBUFFER,R.COLOR_ATTACHMENT0,R.TEXTURE_2D,Me.__webglTexture,G)}S=-1},this.readRenderTargetPixels=function(w,D,G,j,U,se,xe,Te=0){if(!(w&&w.isWebGLRenderTarget)){console.error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");return}let Me=ae.get(w).__webglFramebuffer;if(w.isWebGLCubeRenderTarget&&xe!==void 0&&(Me=Me[xe]),Me){ne.bindFramebuffer(R.FRAMEBUFFER,Me);try{let ke=w.textures[Te],Ve=ke.format,Ne=ke.type;if(!Le.textureFormatReadable(Ve)){console.error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not in RGBA or implementation defined format.");return}if(!Le.textureTypeReadable(Ne)){console.error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not in UnsignedByteType or implementation defined type.");return}D>=0&&D<=w.width-j&&G>=0&&G<=w.height-U&&(w.textures.length>1&&R.readBuffer(R.COLOR_ATTACHMENT0+Te),R.readPixels(D,G,j,U,Ie.convert(Ve),Ie.convert(Ne),se))}finally{let ke=I!==null?ae.get(I).__webglFramebuffer:null;ne.bindFramebuffer(R.FRAMEBUFFER,ke)}}},this.readRenderTargetPixelsAsync=async function(w,D,G,j,U,se,xe,Te=0){if(!(w&&w.isWebGLRenderTarget))throw new Error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");let Me=ae.get(w).__webglFramebuffer;if(w.isWebGLCubeRenderTarget&&xe!==void 0&&(Me=Me[xe]),Me)if(D>=0&&D<=w.width-j&&G>=0&&G<=w.height-U){ne.bindFramebuffer(R.FRAMEBUFFER,Me);let ke=w.textures[Te],Ve=ke.format,Ne=ke.type;if(!Le.textureFormatReadable(Ve))throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in RGBA or implementation defined format.");if(!Le.textureTypeReadable(Ne))throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in UnsignedByteType or implementation defined type.");let Je=R.createBuffer();R.bindBuffer(R.PIXEL_PACK_BUFFER,Je),R.bufferData(R.PIXEL_PACK_BUFFER,se.byteLength,R.STREAM_READ),w.textures.length>1&&R.readBuffer(R.COLOR_ATTACHMENT0+Te),R.readPixels(D,G,j,U,Ie.convert(Ve),Ie.convert(Ne),0);let rt=I!==null?ae.get(I).__webglFramebuffer:null;ne.bindFramebuffer(R.FRAMEBUFFER,rt);let ft=R.fenceSync(R.SYNC_GPU_COMMANDS_COMPLETE,0);return R.flush(),await Qu(R,ft,4),R.bindBuffer(R.PIXEL_PACK_BUFFER,Je),R.getBufferSubData(R.PIXEL_PACK_BUFFER,0,se),R.deleteBuffer(Je),R.deleteSync(ft),se}else throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: requested read bounds are out of range.")},this.copyFramebufferToTexture=function(w,D=null,G=0){let j=Math.pow(2,-G),U=Math.floor(w.image.width*j),se=Math.floor(w.image.height*j),xe=D!==null?D.x:0,Te=D!==null?D.y:0;Ue.setTexture2D(w,0),R.copyTexSubImage2D(R.TEXTURE_2D,G,0,0,xe,Te,U,se),ne.unbindTexture()};let kd=R.createFramebuffer(),Bd=R.createFramebuffer();this.copyTextureToTexture=function(w,D,G=null,j=null,U=0,se=null){se===null&&(U!==0?(Qi("WebGLRenderer: copyTextureToTexture function signature has changed to support src and dst mipmap levels."),se=U,U=0):se=0);let xe,Te,Me,ke,Ve,Ne,Je,rt,ft,lt=w.isCompressedTexture?w.mipmaps[se]:w.image;if(G!==null)xe=G.max.x-G.min.x,Te=G.max.y-G.min.y,Me=G.isBox3?G.max.z-G.min.z:1,ke=G.min.x,Ve=G.min.y,Ne=G.isBox3?G.min.z:0;else{let Zt=Math.pow(2,-U);xe=Math.floor(lt.width*Zt),Te=Math.floor(lt.height*Zt),w.isDataArrayTexture?Me=lt.depth:w.isData3DTexture?Me=Math.floor(lt.depth*Zt):Me=1,ke=0,Ve=0,Ne=0}j!==null?(Je=j.x,rt=j.y,ft=j.z):(Je=0,rt=0,ft=0);let st=Ie.convert(D.format),Fe=Ie.convert(D.type),ut;D.isData3DTexture?(Ue.setTexture3D(D,0),ut=R.TEXTURE_3D):D.isDataArrayTexture||D.isCompressedArrayTexture?(Ue.setTexture2DArray(D,0),ut=R.TEXTURE_2D_ARRAY):(Ue.setTexture2D(D,0),ut=R.TEXTURE_2D),R.pixelStorei(R.UNPACK_FLIP_Y_WEBGL,D.flipY),R.pixelStorei(R.UNPACK_PREMULTIPLY_ALPHA_WEBGL,D.premultiplyAlpha),R.pixelStorei(R.UNPACK_ALIGNMENT,D.unpackAlignment);let Qe=R.getParameter(R.UNPACK_ROW_LENGTH),Vt=R.getParameter(R.UNPACK_IMAGE_HEIGHT),Fi=R.getParameter(R.UNPACK_SKIP_PIXELS),Ht=R.getParameter(R.UNPACK_SKIP_ROWS),Mr=R.getParameter(R.UNPACK_SKIP_IMAGES);R.pixelStorei(R.UNPACK_ROW_LENGTH,lt.width),R.pixelStorei(R.UNPACK_IMAGE_HEIGHT,lt.height),R.pixelStorei(R.UNPACK_SKIP_PIXELS,ke),R.pixelStorei(R.UNPACK_SKIP_ROWS,Ve),R.pixelStorei(R.UNPACK_SKIP_IMAGES,Ne);let ht=w.isDataArrayTexture||w.isData3DTexture,Jt=D.isDataArrayTexture||D.isData3DTexture;if(w.isDepthTexture){let Zt=ae.get(w),Lt=ae.get(D),Ft=ae.get(Zt.__renderTarget),Ua=ae.get(Lt.__renderTarget);ne.bindFramebuffer(R.READ_FRAMEBUFFER,Ft.__webglFramebuffer),ne.bindFramebuffer(R.DRAW_FRAMEBUFFER,Ua.__webglFramebuffer);for(let hi=0;hi<Me;hi++)ht&&(R.framebufferTextureLayer(R.READ_FRAMEBUFFER,R.COLOR_ATTACHMENT0,ae.get(w).__webglTexture,U,Ne+hi),R.framebufferTextureLayer(R.DRAW_FRAMEBUFFER,R.COLOR_ATTACHMENT0,ae.get(D).__webglTexture,se,ft+hi)),R.blitFramebuffer(ke,Ve,xe,Te,Je,rt,xe,Te,R.DEPTH_BUFFER_BIT,R.NEAREST);ne.bindFramebuffer(R.READ_FRAMEBUFFER,null),ne.bindFramebuffer(R.DRAW_FRAMEBUFFER,null)}else if(U!==0||w.isRenderTargetTexture||ae.has(w)){let Zt=ae.get(w),Lt=ae.get(D);ne.bindFramebuffer(R.READ_FRAMEBUFFER,kd),ne.bindFramebuffer(R.DRAW_FRAMEBUFFER,Bd);for(let Ft=0;Ft<Me;Ft++)ht?R.framebufferTextureLayer(R.READ_FRAMEBUFFER,R.COLOR_ATTACHMENT0,Zt.__webglTexture,U,Ne+Ft):R.framebufferTexture2D(R.READ_FRAMEBUFFER,R.COLOR_ATTACHMENT0,R.TEXTURE_2D,Zt.__webglTexture,U),Jt?R.framebufferTextureLayer(R.DRAW_FRAMEBUFFER,R.COLOR_ATTACHMENT0,Lt.__webglTexture,se,ft+Ft):R.framebufferTexture2D(R.DRAW_FRAMEBUFFER,R.COLOR_ATTACHMENT0,R.TEXTURE_2D,Lt.__webglTexture,se),U!==0?R.blitFramebuffer(ke,Ve,xe,Te,Je,rt,xe,Te,R.COLOR_BUFFER_BIT,R.NEAREST):Jt?R.copyTexSubImage3D(ut,se,Je,rt,ft+Ft,ke,Ve,xe,Te):R.copyTexSubImage2D(ut,se,Je,rt,ke,Ve,xe,Te);ne.bindFramebuffer(R.READ_FRAMEBUFFER,null),ne.bindFramebuffer(R.DRAW_FRAMEBUFFER,null)}else Jt?w.isDataTexture||w.isData3DTexture?R.texSubImage3D(ut,se,Je,rt,ft,xe,Te,Me,st,Fe,lt.data):D.isCompressedArrayTexture?R.compressedTexSubImage3D(ut,se,Je,rt,ft,xe,Te,Me,st,lt.data):R.texSubImage3D(ut,se,Je,rt,ft,xe,Te,Me,st,Fe,lt):w.isDataTexture?R.texSubImage2D(R.TEXTURE_2D,se,Je,rt,xe,Te,st,Fe,lt.data):w.isCompressedTexture?R.compressedTexSubImage2D(R.TEXTURE_2D,se,Je,rt,lt.width,lt.height,st,lt.data):R.texSubImage2D(R.TEXTURE_2D,se,Je,rt,xe,Te,st,Fe,lt);R.pixelStorei(R.UNPACK_ROW_LENGTH,Qe),R.pixelStorei(R.UNPACK_IMAGE_HEIGHT,Vt),R.pixelStorei(R.UNPACK_SKIP_PIXELS,Fi),R.pixelStorei(R.UNPACK_SKIP_ROWS,Ht),R.pixelStorei(R.UNPACK_SKIP_IMAGES,Mr),se===0&&D.generateMipmaps&&R.generateMipmap(ut),ne.unbindTexture()},this.initRenderTarget=function(w){ae.get(w).__webglFramebuffer===void 0&&Ue.setupRenderTarget(w)},this.initTexture=function(w){w.isCubeTexture?Ue.setTextureCube(w,0):w.isData3DTexture?Ue.setTexture3D(w,0):w.isDataArrayTexture||w.isCompressedArrayTexture?Ue.setTexture2DArray(w,0):Ue.setTexture2D(w,0),ne.unbindTexture()},this.resetState=function(){A=0,C=0,I=null,ne.reset(),_e.reset()}}get coordinateSystem(){return cn}get outputColorSpace(){return this._outputColorSpace}set outputColorSpace(e){this._outputColorSpace=e;let t=this.getContext();t.drawingBufferColorSpace=$e._getDrawingBufferColorSpace(e),t.unpackColorSpace=$e._getUnpackColorSpace()}};var ma=Math.PI*2;function Ih(){let n=[],e=[],t=new Xe,i=([o,l,c],a)=>{let u=Math.cos(a),h=Math.sin(a);n.push(o*u,o*h,l);let d=.52+.26*h+.56*Math.pow(Math.abs(.83*u-.5578*h),10);t.setHex(c).multiplyScalar(d),e.push(t.r,t.g,t.b)};function r(o,l,c,...a){for(let u=1;u<=c;u++){let h=o+(l-o)*(u-1)/c,d=o+(l-o)*u/c;for(let m=1;m<a.length;m++){let g=a[m-1],v=a[m];i(g,h),i(v,h),i(v,d),i(v,d),i(g,d),i(g,h)}}}r(0,ma,108,[43,5,463653],[44,7,3637144],[45,7,1457496],[46,4,200998],[72,4,336181],[74,1,1335430]);for(let o=0;o<12;o++){let l=o*ma/12;r(l-.148,l+.148,8,[49,9,1786195],[52,14,1073538],[63,14,471371],[67,14,1663883],[70,9,865104]);let c=l+ma/24;r(c-.087,c+.087,5,[44,6,530737],[48,13,2441825],[50,15,5153211],[52,15,797508],[56,12,135973],[67,12,1058625],[70,15,4612981],[73,13,1519691],[76,3,600388]),r(c-.05,c+.05,4,[55,13,270644],[66,13,400687]);let a=o%3===1?16755788:5303039;r(c-.037,c+.037,4,[56,13.5,a],[58,13.5,a]),r(c-.027,c+.027,4,[59,13.5,a],[60,13.5,1651793]);for(let u of[-1,1]){let h=c+u*.077;r(h-.004,h+.004,1,[51,15.1,8903935],[62,13,1662322],[69,15.1,870495])}}let s=new Bt;return s.setAttribute("position",new _t(n,3)),s.setAttribute("color",new _t(e,3)),new Dt(s,new ti({vertexColors:!0,side:en,toneMapped:!1}))}function Lh(){let n=[],e=[],t=[],i=[[0,16187391,1],[3.5,14810623,1],[6.5,8120831,.91],[11,49151,.44],[15,30975,.14],[16.5,9894655,.2],[18,513791,.37],[20,554729,.12],[29,834559,.03],[38,622335,0]],r=56;for(let o=0;o<i.length;o++){let[l,c,a]=i[o],u=new Xe(c);for(let h=0;h<r;h++){let d=ma*h/r,m=o*r+h,g=o*r+(h+1)%r;n.push(l*Math.cos(d),l*Math.sin(d),0),e.push(u.r,u.g,u.b,a),o&&t.push(m-r,m,g,g,g-r,m-r)}}let s=new Bt;return s.setAttribute("position",new _t(n,3)),s.setAttribute("color",new _t(e,4)),s.setIndex(t),new Dt(s,new ti({transparent:!0,vertexColors:!0,blending:Si,depthWrite:!1,toneMapped:!1}))}var nn=Math.PI*2,Pt=new Xe("#31dfff"),Bn=new Xe("#bcefff"),Zl=new Xe("#ff9522"),Pi=new Xe("#338cef"),mt=(n,e,t)=>[n*Math.cos(e),n*Math.sin(e),t],Ii=class{positions=[];colours=[];line(e,t,i,r=1){this.positions.push(...e,...t);for(let s=0;s<2;s++)this.colours.push(i.r*r,i.g*r,i.b*r)}arc(e,t,i,r,s=0,o=nn){let l=Math.max(2,Math.ceil(o*Math.sqrt(e)*3.2)),c=mt(e,s,t);for(let a=1;a<=l;a++){let u=mt(e,s+o*a/l,t);this.line(c,u,i,r),c=u}}band(e,t,i,r,s,o,l){for(let c=0;c<i;c+=.26)this.arc(e+c,t,r,s,o,l)}mesh(e){let t=new Bt;return t.setAttribute("position",new _t(this.positions,3)),t.setAttribute("color",new _t(this.colours,3)),new jr(t,e)}};function uv(){let n=new Ii,e=[[48,5],[48,12],[52,16],[67,16],[70,13],[70,-4],[65,-9],[53,-9],[48,-4],[48,5]];for(let t=0;t<12;t++){let i=nn*t/12,r=.153;for(let l=-7;l<=7;l++){let c=i+r*l/7;for(let a=1;a<e.length;a++){let[u,h]=e[a-1],[d,m]=e[a],g=h+m>20;n.line(mt(u,c,h),mt(d,c+.006,m),g?Math.abs(l)===7?Bn:Pt:Pi,g?.46:.095)}}for(let[l,c]of e)n.arc(l,c,Pt,c>0?.2:.04,i-r,r*2);n.band(51,16,1.3,Bn,.6,i-r,r*2),n.band(64,16,.9,Pt,.38,i-r,r*2);let s=i+nn/24,o=t%3===1?Zl:Pt;n.band(56,14,1.75,o,.58,s-.043,.086);for(let l of[-1,1]){let c=s+l*.06;n.line(mt(51,c,16),mt(55,c,14),Bn,.58),n.line(mt(55,c,14),mt(67,c,14),Pt,.32),n.line(mt(67,c,14),mt(70,c,16),Bn,.68)}for(let l=0;l<3;l++)n.arc(62+l*1.75,14,o,.45,s-.03,.06);for(let l of[-.066,.066])n.line(mt(45,s+l,6),mt(76,s+l,1),Pt,.28)}for(let t=0;t<3;t++)n.arc(47,-6+t*5,Pt,.34),n.arc(72,-8+t*6,Pi,.34);return n}function hv(){let n=new Ii;for(let e of[74,77,83,90,91])n.arc(e,-2,Pt,.25);for(let e=0;e<240;e++){let t=nn*e/240,i=e%10===0;n.line(mt(78,t,0),mt(i?85:80,t,0),i?Bn:Pt,i?.62:.26),i&&n.line(mt(88,t,1),mt(87,t-.04,-13),Pi,.4)}for(let e=0;e<8;e++){let t=nn*e/8;n.band(86,1,1,Pt,.45,t+.05,.55),n.arc(87,-13,Pi,.45,t,.6),n.arc(94,1,Pt,.19,t+.08,.68),n.band(86,1,2,e%2?Pt:Zl,.72,t+.625,.072)}return n}function dv(){let n=new Ii;for(let e of[23,26,32,35,39,43])n.arc(e,9,Pt,.7);n.arc(37,-7,Pi,.5);for(let e=0;e<120;e++){let t=nn*e/120;n.line(mt(38,t,9),mt(44,t+.035,5),Pt,e%10===0?1:.46),n.line(mt(37,t,-7),mt(31,t+.18,10),Pi,.12)}for(let e=0;e<6;e++){let t=nn*e/6;n.band(28,11,2.1,Bn,.6,t,.75),n.band(28,11,2.1,e%3===0?Zl:Pt,.57,t+.8,.115)}return n}function fv(){let n=new Ii,e=(t,i)=>mt(17*Math.cos(t),i,17*Math.sin(t));for(let t=-5;t<=5;t++){let i=t*Math.PI/12;t%2===0&&n.arc(17*Math.cos(i),17*Math.sin(i),Pt,.37);for(let r=0;r<16;r++){let s=nn*(r+t*.5)/16;for(let o of[-1,1])n.line(e(i,s),e(i+Math.PI/12,s+o*nn/32),Bn,.39)}}return n.band(19,0,1.3,Bn,.68,0,nn),n}function pv(){let n=new Ii;for(let e=0;e<3;e++){let t=nn*e/3;for(let i of[0,.8]){let r=o=>mt(20.8+i+1.65*Math.cos(3*o+t),o,6.7*Math.sin(3*o+t)),s=r(0);for(let o=1;o<=144;o++){let l=nn*o/144,c=r(l);n.line(s,c,i?Pi:Bn,(i?.16:.38)*(1+.7*Math.sin(2*l+t))),s=c}}}return n}function Dh(n){let e=n.getContext("webgl2",{alpha:!0,antialias:!0,powerPreference:"low-power"});if(!e)throw new Error("WebGL2 unavailable");let t;try{return t=new fa({canvas:n,context:e,alpha:!0,antialias:!0}),t.debug.onShaderError=()=>{throw new Error("Shader compilation failed")},mv(t)}catch(i){throw t?.dispose(),e.isContextLost()||e.getExtension("WEBGL_lose_context")?.loseContext(),i}}function mv(n){let e=new Gr,t=new Ct(36,1,180,530);t.position.z=360;let i=new ir({transparent:!0,vertexColors:!0,depthWrite:!1,blending:Si,toneMapped:!1}),r=new In,s=uv().mesh(i),o=Ih();s.add(o);let l=Lh(),c=hv().mesh(i),a=dv().mesh(i),u=fv().mesh(i),h=i.clone(),d=pv().mesh(h),m=[s,c,a,u,d,l];return r.add(...m),e.add(r),{resize(g,v){let p=Math.min(1280,Math.max(1,Math.round(g*v)));n.setSize(p,p,!1)},draw(g,v,p,f){let y=g.spin,M=1-Ot(f.boot,.09,.82),_=Ot(f.boot,.05,.95),T=f.lock,A=v.depth,C=v.glow?v.intensity:0,I=g.disturbance(v.ripple),S=g.energy(v.ripple);o.visible=!p,l.visible=!p&&C>0,l.position.z=9*A+3.2*I,l.scale.setScalar((1+.032*I+.16*T)*(.46+.54*_)),l.material.opacity=Math.min(1,C*(1.09+.1*S+.25*T)),d.visible=C>0&&g.quality>.53,d.visible&&(d.rotation.set(-.15+S*.054,.16+I*.054,-.34*y),d.scale.setScalar(1+.025*S),d.position.z=9*A+2*I,h.color.setHex(p?26246:15334143),h.opacity=Math.min(1,C*(.58+.11*S)*g.quality)),c.position.z=-10*A+S-25*M,s.position.z=.75*S-12*M,s.scale.setScalar(1+.002*I),a.position.z=5*A-1.8*I+12*M+T*2.2,u.position.z=10*A+3.2*I,u.scale.set(1+.022*I,1+.024*I,1+.036*S),a.scale.setScalar(1-.004*I),c.rotation.y=.07*A*Math.cos(y*.6),a.rotation.x=.018*I,i.color.setHex(p?22898:16777215),r.rotation.x=.17+.065*A+.09*Math.sin(y*.32)+.27*M,r.rotation.y=-.15-.05*A+.11*Math.sin(y*.25),s.rotation.z=y*.028-.18*M,c.rotation.z=-y*.084+.95*M,a.rotation.z=y*.17-1.4*M+.04*T,u.rotation.set(.7+.02*I,y*.29,.16-.035*S),i.opacity=Math.min(1,.5+(.4+.028*I+.08*T)*C)*(.2+.8*_),n.render(e,t)},dispose(){for(let g of m)g.geometry.dispose();o.geometry.dispose(),o.material.dispose(),l.material.dispose(),i.dispose(),h.dispose(),n.dispose(),n.getContext().isContextLost()||n.forceContextLoss()}}}var $l={position:"absolute",inset:0,width:"100%",height:"100%",pointerEvents:"none"},Ql="全息画布不可用，请检查浏览器或桌面端的图形设置。",gv="三维反应堆不可用，已切换到二维仪表。关闭再开启三维可重试。",Nh=["pointerdown","pointermove","wheel","keydown"];function vv(n,e,t,i){let{settings:r,scan:s,onFailure:o,onDegrade:l}=i,c=!!i.streaming,a=!!i.overlay,u=a&&!!i.light,h=null,d=null,m=[],g={w:0,h:0,side:0,cx:0,cy:0,floating:a,light:u},v=a?null:n.parentElement?.querySelector("[data-jv-zone]"),p=null,f=null,y=!1,M=1,_=1,T,A,C=new ms,I=new _s;r.bootSequence&&I.start();let S=-1/0,b=!0,P=!0,F=!1,k=!1,H=document.hasFocus(),O=new ps,W=window.matchMedia("(prefers-reduced-motion: reduce)"),$=new ResizeObserver(fe);function z(){if(!f)return;f.removeEventListener("webglcontextlost",de),f.remove(),f=null;let ne=p;p=null;try{ne?.dispose()}catch{}}function ie(){T!==void 0&&cancelAnimationFrame(T),A!==void 0&&window.clearTimeout(A),T=A=void 0}function ge(){if(!k){k=!0,ie(),$.disconnect(),window.removeEventListener("resize",fe),window.removeEventListener("blur",Ke),window.removeEventListener("focus",R),window.removeEventListener("pointerdown",Se,!0);for(let ne of Nh)window.removeEventListener(ne,we,!0);document.removeEventListener("visibilitychange",Be),W.removeEventListener("change",Ae),e.removeEventListener("contextlost",de),t.removeEventListener("contextlost",de),z(),e.width=t.width=1,h=d=null}}function q(ne){k||(ge(),o(ne))}function oe(){if(!(k||y)){y=!0,z(),b=!0,n.dataset.jvRenderer="2d";try{l?.(gv)}catch{}}}function de(ne){if(ne.type!=="webglcontextlost")return q(Ql);oe(),X()}function le(){f=document.createElement("canvas"),f.style.cssText="position:absolute;left:50%;top:50%;transform:translate(-50%,-50%);pointer-events:none",f.addEventListener("webglcontextlost",de),p=Dh(f),n.insertBefore(f,t),n.dataset.jvRenderer="webgl"}function he(){let ne=n.clientWidth,Oe=n.clientHeight,ae=a?void 0:v?.getBoundingClientRect(),Ue=ne,Y=ne/2,ve=Oe/2,E=Math.min(Oe*.68,ne*.65);if(ae?.width&&ae.height){let N=n.getBoundingClientRect();if(N.width&&N.height&&ae.height<N.height){let J=ne/N.width,te=Oe/N.height;Y=(ae.left-N.left+ae.width/2)*J,ve=(ae.top-N.top+ae.height/2)*te,Ue=ae.width*J,E=Math.min(ae.height*te*.87,Ue*.65)}}if(g={w:ne,h:Oe,side:E,cx:Y,cy:ve,stageWidth:Ue,floating:a,light:u},!ne||!Oe)return;let x=Math.min(1.5,Math.sqrt(33e5/(ne*Oe)),4096/Math.max(ne,Oe));if(e.style.opacity=t.style.opacity=a&&ne<660?"0.38":"1",h??=e.getContext("2d",{alpha:!0}),d??=t.getContext("2d"),!h||!d)return q(Ql);for(let[N,J]of[[e,h],[t,d]]){let te=N===e?x:Math.min(1,x),K=N===t&&!r.effects;N.width=K?1:Math.max(1,Math.round(ne*te)),N.height=K?1:Math.max(1,Math.round(Oe*te)),J.setTransform(te,0,0,te,0,0)}if(r.effects&&r.reactor&&!y)try{p||le(),p&&f&&(f.style.left=Y+"px",f.style.top=ve+"px",f.style.width=f.style.height=E+"px",f.style.opacity=a?u?"0.055":"0.085":"1",M=a?Math.min(1,x):x,_=O.quality,p.resize(E,M*Math.sqrt(_)))}catch{oe()}P=!1,b=!0}function B(){A=void 0,!(k||document.hidden||!H&&F||T!==void 0)&&(T=requestAnimationFrame(Le))}function X(){b=!0,ie(),B()}function fe(){P=!0,X()}function we(){H&&r.adaptive&&O.activity(performance.now())&&(ie(),B())}function Se(){!H||document.hidden||W.matches||!r.effects||!r.motion||!r.click||!r.targeting||!r.reactor||(I.target(),ie(),B())}function He(){I.finish(),ie(),O.pause(),S=-1/0}function Ke(){H=!1,He(),F||B()}function R(){H=!0,He(),O.activity(performance.now()),X()}function Be(){document.hidden?He():document.hasFocus()?R():Ke()}function Ae(){He(),X()}function Le(ne){if(T=void 0,!(k||document.hidden||!H&&F))try{if(P&&he(),k||!g.w||!g.h||!h||!d)return;let Oe=H&&r.effects&&r.motion&&!W.matches,ae=O.tick(ne,r,b);if(ae!==null){let ve=I.active;if(Oe?(C.advance(ae,r,c,O.quality),I.step(ae,r)):(I.finish(),S=-1/0),p&&(b||ve||r.spin>0||r.pulse&&r.ripple))try{_!==O.quality&&(_=O.quality,p.resize(g.side,M*Math.sqrt(_))),p.draw(C,r,u,I)}catch{oe()}b&&(m=Vc(h,g,r,y),b=!1),r.effects&&Hc(d,g,r,m,C,(C.time-S)*r.scanSpeed/.95,y,I),F=!0}let Ue=I.active||(p||y)&&(r.spin||r.targeting&&r.reticleSpeed||Er(g,r)||(!a&&r.glow||r.ripple)&&r.pulse)||r.scanlines||r.particles&&r.density&&r.drift||r.grid&&r.flow||(C.time-S)*r.scanSpeed<=.95;if(!Oe||!Ue){O.pause();return}let Y=O.sleep(performance.now());Y>=8?A=window.setTimeout(B,Y):B()}catch{q(Ql)}}$.observe(n),v&&$.observe(v),window.addEventListener("resize",fe),window.addEventListener("blur",Ke),window.addEventListener("focus",R),window.addEventListener("pointerdown",Se,{capture:!0,passive:!0});for(let ne of Nh)window.addEventListener(ne,we,{capture:!0,passive:!0});return document.addEventListener("visibilitychange",Be),W.addEventListener("change",Ae),e.addEventListener("contextlost",de),t.addEventListener("contextlost",de),B(),{update(ne){if(k)return;let Oe=r;r=ne.settings,o=ne.onFailure,l=ne.onDegrade,!Oe.bootSequence&&r.bootSequence&&r.effects&&r.motion&&H&&!document.hidden&&!W.matches&&I.start();let ae=Oe.effects&&Oe.reactor,Ue=r.effects&&r.reactor;ae&&!Ue&&(z(),y=!1,delete n.dataset.jvRenderer);let Y=a!==!!ne.overlay||u!==(!!ne.overlay&&!!ne.light);a=!!ne.overlay,u=a&&!!ne.light;let ve=c!==!!ne.streaming;c=!!ne.streaming;let E=s!==ne.scan;(E||ve)&&H&&!document.hidden&&r.effects&&(E&&(S=C.time,r.targeting&&r.reactor&&I.target()),we(),ie(),B()),s=ne.scan,Y||Ue!==ae||r.effects!==Oe.effects?fe():Oe!==r&&X()},dispose:ge}}function yv(n){let e=(0,It.useRef)(null),t=(0,It.useRef)(null),i=(0,It.useRef)(null),r=(0,It.useRef)(void 0);return(0,It.useLayoutEffect)(()=>{let s=vv(e.current,t.current,i.current,n);return r.current=s,()=>{s.dispose(),r.current=void 0}},[]),(0,It.useLayoutEffect)(()=>r.current?.update(n),[n.settings,n.scan,n.onFailure,n.onDegrade,n.overlay,n.light,n.streaming]),It.default.createElement("div",{"aria-hidden":"true","data-jarvis-hud":"",ref:e,style:{...$l,position:n.overlay?"fixed":"absolute",overflow:"hidden",background:n.overlay?"transparent":"#030711",contain:"strict"}},It.default.createElement("canvas",{ref:t,style:$l}),It.default.createElement("canvas",{ref:i,style:$l}))}function Uh(n){let[e,t]=(0,It.useState)(()=>window.matchMedia("(forced-colors: active)").matches);return(0,It.useLayoutEffect)(()=>{let i=window.matchMedia("(forced-colors: active)"),r=()=>t(i.matches);return r(),i.addEventListener("change",r),()=>i.removeEventListener("change",r)},[]),!e&&n.settings.enabled&&n.settings.hud?It.default.createElement(yv,{...n}):null}function ga(n,e=Date.now()){let t=typeof matchMedia=="function"&&matchMedia("(prefers-reduced-motion: reduce)").matches;return!n.effects||!n.motion||t?64:Math.floor(e/1e3*n.speed*n.scanSpeed%100)}var _v=/^[。！？!?…；;."'”’）)」』】\]]+/u,xv=/(?:^|\s)(?:(?:mr|mrs|ms|dr|prof|st|sr|jr|vs|etc|e\.g|i\.e)|(?:[A-Za-z]\.)*[A-Za-z])\.$/i;function bv(n,e,t){let i=n[e+1];if(i&&/[\da-z_]/i.test(i))return!1;let r=n.slice(0,e+1);return!i&&!t&&/\d\.$/.test(r)?!1:!xv.test(r)}function Sv(n,e){let t=0,i=0,r=0,s=!1;for(let o of n){if(++i>140)break;if(o==="."&&!bv(n,t,e)){t++;continue}if(/[。？！!?…；;\n.]/u.test(o)){let l=t+o.length,c=_v.exec(n.slice(l,l+8))?.[0]??"";return l+c.length}if(t+=o.length,/\p{Script=Han}/u.test(o)&&(s=!0),/[\s，,、:：]/u.test(o)&&!(/[, :]/.test(o)&&/\d/.test(n[t-2]??"")&&(!n[t]||/\d/.test(n[t])))&&(r=t,/[，,、:：]/u.test(o))){let c=n.slice(t,t+24).trimStart();if((s?/^[A-Za-z]?[a-z]{2,}/.test(c):/^\p{Script=Han}/u.test(c)&&/[a-z]{2}/i.test(n.slice(0,t)))||i>=(s?18:45))return t}}return e&&t===n.length?t:i<140?0:r>=t/2?r:(/[\uD800-\uDBFF]/.test(n[t-1])&&t--,t)}var oi=class{constructor(e="stream",t){this.purpose=e;this.completion=t}text="";cursor=0;sealed=!1;monitorUntil;announced=!1;lastVolume;voicePins=new Map;get localOnly(){return this.purpose==="local"||this.purpose==="wake"}get pending(){return this.cursor<this.text.length}append(e){return this.sealed||this.text.length+e.length>65536?!1:(this.text+=this.text?e:e.trimStart(),!0)}finish(e){if(this.sealed||e.length>65536||!e.trim())return!1;let t=e.trimStart(),i=this.text.slice(0,this.cursor).trimEnd();return t.startsWith(i)?(this.text=t.slice(i.length),this.cursor=0,this.sealed=!0,!0):!1}shift(){for(;this.cursor<this.text.length;){let e=this.text.slice(this.cursor),t=Sv(e,this.sealed);if(!t)return;let i=e.slice(0,t).trim();if(this.cursor+=t,i&&!/^[\s\p{P}]+$/u.test(i))return i}}clear(){this.text="",this.cursor=0,this.sealed=!0,this.lastVolume=void 0,this.voicePins.clear()}};function Mv(n,e){return/\p{Script=Han}/u.test(n)?"zh-CN":/[a-z]{2,}/i.test(n)?"en-GB":e}function va(n,e,t,i){return Number.isFinite(n)?Math.min(t,Math.max(e,n)):i}function Fh(n,e,t){let i=Mv(n,e.language),r=i==="en-GB",s=va(r?e.rateEn:e.rate,.5,2,.95),o=va(r?e.pitchEn:e.pitch,.5,1.5,.9),l=va(r?e.pauseEn:e.pause,0,800,0),c=n.trimEnd().replace(/["'”’）)」』】\]]+$/u,""),a=/[。.!！？?…]$/u.test(c)?1:/[；;:：]$/u.test(c)?.65:/[,，、]$/u.test(c)?.4:0,u=va(e.volume,0,1,0),h=u;if(e.adaptiveVolume){let d=/[！!]{2}|\b[A-Z]{5,}\b/u.test(n),m=n.length>=(r?90:40),g=u*(1-(d?.12:0)-(m?.05:0));h=t===void 0?g:Math.min(u,t*.4+g*.6)}return{language:i,rate:s,pitch:o,volume:h,pause:Math.round(l*a)}}var wv={boot:[315,980,1560,.205,.058],lock:[1380,1695,680,.126,.048],command:[805,1555,1305,.095,.049],wake:[540,1290,1715,.105,.066],scan:[1490,930,260,.165,.038],confirm:[780,1325,1165,.088,.05],break:[950,360,165,.07,.057]},Ev=.012,bn=class{constructor(e){this.signal=e;if(e.aborted){this.ready=Promise.resolve(),this.close();return}e.addEventListener("abort",()=>{this.analyser=void 0,this.samples.fill(128),this.stopPlayback?this.stopPlayback():this.close()},{once:!0}),this.ready=this.context.state==="suspended"?this.context.resume().catch(()=>{}):Promise.resolve()}context=new AudioContext;analyser;stopPlayback;ready;samples=new Uint8Array(1024);close(){try{this.context.close().catch(()=>{})}catch{}}get running(){return!this.signal.aborted&&this.context.state==="running"}microphone(e){let t=this.context.createAnalyser();t.fftSize=this.samples.length;let i=this.context.createMediaStreamSource(e);i.connect(t),this.signal.addEventListener("abort",()=>{i.disconnect(),t.disconnect()},{once:!0}),this.analyser=t}sample(){return!this.analyser||!this.running?!1:(this.analyser.getByteTimeDomainData(this.samples),!0)}rms(){if(!this.sample())return 0;let e=0;for(let t of this.samples)e+=((t-128)/128)**2;return Math.sqrt(e/this.samples.length)}read(e){if(!this.sample()){e.fill(128);return}let t=this.samples.length/e.length;for(let i=0;i<e.length;i++)e[i]=this.samples[Math.floor(i*t)]}chirp(e,t="wake",i="soft"){if(!(e>0)||!this.running)return!1;let[r,s,o,l,c]=wv[t],a=i==="clear",u=a?1.08:.82,h=this.context,d=h.createOscillator(),m=h.createGain(),g=h.currentTime;d.type=a?"triangle":"sine",d.frequency.setValueAtTime(r*u,g),d.frequency.exponentialRampToValueAtTime(s*u,g+l*.32),d.frequency.exponentialRampToValueAtTime(o*u,g+l*.9),m.gain.setValueAtTime(0,g),m.gain.linearRampToValueAtTime(c*Math.min(1,e)*(a?1:.65),g+.006),m.gain.exponentialRampToValueAtTime(1e-5,g+l),d.connect(m).connect(h.destination);let v=()=>{d.onended=null,d.disconnect(),m.disconnect(),this.signal.removeEventListener("abort",v)};return d.onended=v,this.signal.addEventListener("abort",v,{once:!0}),d.start(g),d.stop(g+l+.005),!0}async play(e,t,i){if(e.size===0||e.size>16*1024*1024)throw new Error("Invalid audio length");this.signal.throwIfAborted(),this.running||await this.ready,this.signal.throwIfAborted();let r=await this.context.decodeAudioData(await e.arrayBuffer());if(this.signal.throwIfAborted(),this.context.state!=="running")throw new Error("Audio suspended");let s=this.context.createBufferSource(),o=this.context.createGain();s.buffer=r,o.gain.value=t,s.connect(o).connect(this.context.destination);let l=()=>{this.stopPlayback=void 0,s.onended=null,s.disconnect(),o.disconnect()};s.onended=()=>{this.signal.aborted||(l(),i())},this.stopPlayback=()=>{s.onended=null;let c=window,a,u=!1,h=()=>{if(!u){u=!0,clearTimeout(a),c.removeEventListener("pagehide",h),s.removeEventListener?.("ended",h);try{l()}finally{this.close()}}};if(this.context.state!=="running"||document.hidden)return h();try{let d=this.context.currentTime,m=d+Ev;o.gain.setValueAtTime(o.gain.value,d),o.gain.linearRampToValueAtTime(0,m),s.addEventListener("ended",h,{once:!0}),c.addEventListener("pagehide",h,{once:!0}),a=setTimeout(h,40),s.stop(m)}catch{h()}};try{s.start()}catch(c){throw l(),c}}};function Oh(){return typeof MediaRecorder=="function"&&typeof OfflineAudioContext=="function"}function Tv(n){let e=Math.min(n.length,24e4);if(n.sampleRate!==16e3||!(e>0)||!n.numberOfChannels||n.numberOfChannels>8)throw new Error("Unsupported microphone buffer");let t=new Uint8Array(44+e*2),i=new DataView(t.buffer),r=(a,u)=>t.set(new TextEncoder().encode(u),a),s=(a,u)=>i.setUint16(a,u,!0),o=(a,u)=>i.setUint32(a,u,!0);r(0,"RIFF"),o(4,t.length-8),r(8,"WAVE"),r(12,"fmt "),o(16,16),s(20,1),s(22,1),o(24,16e3),o(28,16e3*2),s(32,2),s(34,16),r(36,"data"),o(40,e*2);let l=Array.from({length:n.numberOfChannels},(a,u)=>n.getChannelData(u));for(let a=0;a<e;a++){let u=0;for(let d of l)u+=d[a];let h=Math.max(-1,Math.min(1,u/l.length));i.setInt16(44+a*2,Math.round(h*(h<0?32768:32767)),!0)}let c=new Blob([t],{type:"audio/wav"});return t.fill(0),c}async function Av(n,e){e.throwIfAborted();let t=await new Blob(n).arrayBuffer();n.length=0,e.throwIfAborted();let r=await new OfflineAudioContext(1,1,16e3).decodeAudioData(t);try{return e.throwIfAborted(),Tv(r)}finally{for(let s=0;s<r.numberOfChannels;s++)r.getChannelData(s).fill(0)}}function kh(n,e,t){e.throwIfAborted();let i=new MediaRecorder(n),r=[],s=0,o=!1,l=!1,c=!1;function a(){c||(c=!0,t())}let u,h,d=new Promise((f,y)=>{u=f,h=y});function m(){l=!0,i.onstop=i.ondataavailable=i.onerror=null,e.removeEventListener("abort",g),clearTimeout(p),a()}function g(){if(!l){m(),r.length=0;try{i.state!=="inactive"&&i.stop()}catch{}h(new Error("Microphone recording stopped"))}}function v(){if(!(l||o||e.aborted)){o=!0;try{i.stop(),a()}catch{g()}}}let p=setTimeout(v,15*1e3);e.addEventListener("abort",g,{once:!0}),i.ondataavailable=f=>{if(!(l||e.aborted||!f.data.size)){if(s+=f.data.size,s>4194304)return g();r.push(f.data)}},i.onerror=g,i.onstop=()=>{if(!l){if(!o||e.aborted||!r.length)return g();m(),u(Av(r,e))}};try{i.start(250)}catch{g()}return{finish:v,completed:d}}function ec(n,e,t){let i=e?"远程":"本机";switch(n&&typeof n=="object"&&"name"in n?n.name:""){case"MissingModelError":return`${i}${t}模型未就绪，请检查模型配置`;case"PairingError":return"语音服务配对失效，请重新连接";case"ServiceUnavailableError":return"本机语音服务未连接，请检查服务后重试";case"TimeoutError":return`${i}${t}超时，请手动重试`;case"EngineError":return`${i}${t}引擎不可用，请检查配置`;default:return`${i}${t}失败，请检查语音服务后重试`}}function _a(){try{return window.isSecureContext===!0&&typeof navigator.mediaDevices?.getUserMedia=="function"}catch{return!1}}function ss(n){return!n||typeof n!="object"||!("name"in n)?!1:["NotAllowedError","PermissionDeniedError","SecurityError"].includes(String(n.name))}function os(n){switch(n&&typeof n=="object"&&"name"in n?n.name:""){case"DevicesNotFoundError":case"NotFoundError":return"未找到麦克风，请连接设备并手动重试";case"TrackStartError":case"NotReadableError":return"麦克风可能被占用或不可用，请检查设备后重试";case"OverconstrainedError":case"ConstraintNotSatisfiedError":return"设备不支持当前采音设置，请检查降噪选项";case"NotSupportedError":return"当前宿主不支持采音，请改用键盘输入";case"InvalidStateError":return"当前页面未激活，请回到前台重试";case"AbortError":return"采音启动中断，请检查设备后重试";case"PendingMicrophone":return"仍在等待上次麦克风授权，请处理后手动重试";default:return"无法启动麦克风，请检查默认输入设备后重试"}}var ya=class{pending=!1;async acquire(e,t,i){if(e.aborted)return;if(this.pending)throw new DOMException("Microphone permission pending","PendingMicrophone");let r=navigator.mediaDevices;this.pending=!0;let s;try{s=await r.getUserMedia({audio:{echoCancellation:!0,autoGainControl:!1,noiseSuppression:t},video:!1})}finally{this.pending=!1}let o=s.getAudioTracks()[0],l=!1,c=()=>{l||(l=!0,e.removeEventListener("abort",c),r.removeEventListener?.("devicechange",u),o&&(o.onended=o.onmute=null),s.getTracks().forEach(h=>h.stop()))},a=h=>{l||e.aborted||(c(),i(h))},u=()=>a("媒体设备已变化，请检查默认麦克风并手动重试");if(e.aborted)return c();if(!o||o.readyState!=="live")throw c(),new DOMException("No live microphone track","NotFoundError");return e.addEventListener("abort",c,{once:!0}),o.onended=()=>a("麦克风音轨已断开，请检查设备和权限后重试"),o.onmute=()=>a("麦克风信号已中断，请检查静音和输入设备后重试"),r.addEventListener?.("devicechange",u),{stream:s,track:o,stop:c}}},tc=class{threshold;constructor(e=.055){this.threshold=zh(e)}floor=.001;consecutive=0;bridged=!1;push(e){if(!Number.isFinite(e)||e<0||e>1)return this.consecutive=0,this.bridged=!1,!1;let t=Math.max(this.threshold,Math.min(this.floor*2.8,this.threshold*1.6));return e>=t?this.consecutive++:!this.bridged&&this.consecutive>=2&&e>=t*.68?this.bridged=!0:(this.floor=Math.min(.06,this.floor*.94+e*.06),this.consecutive=0,this.bridged=!1),this.consecutive>=5}};async function Bh(n,e,t,i,r,s){let{mic:o,noiseSuppression:l,threshold:c,limitMs:a}=e;if(n.aborted||!(a>0))return;let u=new AbortController,h=u.signal,d=()=>u.abort();n.addEventListener("abort",d,{once:!0});let m=setTimeout(d,Math.min(a,9e4)),g;h.addEventListener("abort",()=>{clearTimeout(m),clearInterval(g),n.removeEventListener("abort",d),n.aborted||i()},{once:!0});let v=!1;try{let p=new bn(h);if(p.running||await p.ready,!p.running){d(),n.aborted||s("音频上下文不可用，未开启打断");return}v=!0;let f=await o.acquire(h,l,M=>{d(),n.aborted||s(M)});if(v=!1,h.aborted||!f)return;p.microphone(f.stream);let y=new tc(c);g=setInterval(()=>{if(!p.running)return d();y.push(p.rms())&&(d(),t())},40),i(p)}catch(p){if(h.aborted)return;d(),v&&ss(p)?r():s(v?os(p):"未能启动打断检测，请手动重试")}}function zh(n){return Number.isFinite(n)?Math.min(.2,Math.max(.01,n)):.055}var rs=class{threshold;silence;frames=0;lastSound;get started(){return this.lastSound!==void 0}constructor(e,t){this.threshold=zh(e),this.silence=Number.isFinite(t)?Math.min(2500,Math.max(400,t)):950}push(e,t){if(!Number.isFinite(t)||!Number.isFinite(e)||e<0||e>1)return this.frames=0,!1;let i=this.lastSound===void 0?this.threshold:this.threshold*.82;return e>=i?(++this.frames>=3||this.lastSound!==void 0)&&(this.lastSound=t):this.frames=0,this.lastSound!==void 0&&t-this.lastSound>=this.silence}};function xa(n){let[e,...t]=n.trim().toLowerCase().replace(/_/g,"-").split("-"),i=t.find(r=>/^[a-z]{2}$/.test(r));return{code:e==="cmn"?"zh":e,region:i==="uk"?"gb":i,simplified:t.includes("hans")}}function Vh(n,e,t){if(typeof n?.lang!="string"||!n.lang.trim()||n.localService!==!0&&!(t===!0&&n.localService===!1))return-1;let i=xa(n.lang),r=xa(e);if(i.code!==r.code)return-1;let s=i.region===r.region||r.region==="cn"&&i.simplified&&!i.region,o=/\b(daniel|george|oliver|ryan|arthur|male|kangkang|yunxi|yunyang)\b|康康|云希|云扬/i.test(n.name);return(n.localService?100:0)+(s?20:0)+(o?2:0)}function dr(n,e,t){let i,r=-1;for(let s of n){let o=Vh(s,e,t);o>r&&(i=s,r=o)}return i}function nc(n,e,t){try{let i=(n?.getVoices()??[]).map(s=>({voice:s,weight:Vh(s,e,t)})).filter(({voice:s,weight:o})=>o>=0&&typeof s.voiceURI=="string"&&s.voiceURI.trim()).sort((s,o)=>o.weight-s.weight),r=new Set;return i.filter(({voice:s})=>r.has(s.voiceURI)?!1:(r.add(s.voiceURI),!0)).map(({voice:s})=>s)}catch{return[]}}function fr(n){return JSON.stringify([n.voiceURI,n.name,n.lang,n.localService])}function Cv(n,e){let{language:t,primary:i,chosen:r,alternate:s,localOnly:o,allowCloud:l}=e,c=r?n.filter(u=>u.voiceURI===r):n;if(t===i)return r&&!c.length?void 0:dr(c,t,!!r&&!o&&l===!0)??(o?dr(n,t,!1):void 0);let a=s?n.filter(u=>u.voiceURI===s):n;if(!(s&&!a.length))return dr(a,t,!1)??dr(n,t,!1)??dr(c,i,!1)}function Hh(n){switch(n){case"voice-unavailable":case"language-unavailable":return"音色或语言已不可用，请刷新音色后重选";case"audio-busy":return"音频输出已被占用，请稍后手动试听";case"audio-hardware":return"音频输出不可用，请检查扬声器后重试";case"not-allowed":return"播放被宿主限制，请回到前台手动试听";case"network":return"语音服务连接失败，未切换服务";case"interrupted":case"canceled":return"朗读被中断，请手动重试";default:return"系统语音播放失败，请重新选择音色"}}function Gh(n,e,t,i,r,s,o){let{chosen:l,language:c,primary:a,localOnly:u}=e,h=!1,d=[],m=()=>{h=!0,d.forEach(clearTimeout),n.removeEventListener?.("voiceschanged",v),i.removeEventListener("abort",m)},g=p=>{m(),i.aborted||o(p)};function v(){if(!(h||i.aborted))try{let p=n.getVoices(),f=t?p.find(y=>fr(y)===t):Cv(p,e);if(f){m(),r(f);return}if(t)return g("当前音色已变化，已停止朗读，请刷新音色后重试");if(c===a&&l&&p.some(y=>y.voiceURI===l))return g("所选音色不符合当前语言或隐私设置，请重新选择");if(u&&!l&&p.some(y=>typeof y.lang=="string"&&xa(y.lang).code===xa(c).code))return g("没有可用的本地应答音色")}catch{g("无法读取系统音色，请手动刷新")}}if(v(),!(h||i.aborted)&&(s(),!i.aborted)){i.addEventListener("abort",m,{once:!0}),n.addEventListener?.("voiceschanged",v);for(let p of[160,480,1100,2300,3500])d.push(setTimeout(v,p));d.push(setTimeout(()=>g(l?"所选音色不可用，请刷新音色或重新选择":"未找到可用的本地音色，请检查系统音色后手动重试"),4e3))}}async function ba(n,e,t=!1,i=!1){try{let r=n.SpeechRecognition??n.webkitSpeechRecognition;if(!r)return{status:"unsupported"};let s=new r;s.lang=e,s.continuous=t,s.interimResults=!1;let o="unsupported";if(typeof s.processLocally=="boolean"&&r.available){let l=await r.available({langs:[e],processLocally:!0});if(l==="available")return s.processLocally=!0,s.processLocally===!0?{status:"available",route:{recognizer:s,local:!0}}:{status:"unknown"};if(l!=="downloadable"&&l!=="downloading"&&l!=="unavailable")return{status:"unknown"};o=l}return!t&&i===!0?{status:o,route:{recognizer:s,local:!1}}:{status:o}}catch(r){let s=r&&typeof r=="object"&&"name"in r?r.name:"";return{status:s==="NotAllowedError"||s==="SecurityError"?"blocked":"unknown"}}}function Sa(n,e=!1){let t=e?"可用键盘输入":"可用 DSH 原生输入";return{available:"本地识别可用，尚未开启麦克风",downloadable:"语言包尚未就绪，请手动准备后重试",downloading:"语言包正在准备，完成后请重新检查",unavailable:`当前语言不支持离线识别，${t}`,unsupported:`当前环境不支持可验证的离线识别，${t}`,blocked:`本地识别被宿主策略限制，${t}`,unknown:"无法确认本地识别能力，请手动重试"}[n]}function qh(n){switch(n){case"audio-capture":return"采音中断，请检查默认输入设备后重试";case"no-speech":return"没有听到语音，请检查麦克风后重试";case"language-not-supported":return"当前语言不可用，请重新检查语言包";case"service-not-allowed":return"识别服务被宿主限制，请改用键盘输入";case"network":return"识别服务连接失败，已停止，请手动重试";case"aborted":return"识别已中断，请手动重试";default:return"识别服务不可用，请手动重试"}}function ic(n,e){if(typeof n!="number"||!Number.isFinite(n)||n>1)return!1;let t=Number.isFinite(e)?Math.max(0,Math.min(1,e)):.5;return n>=(95-60*t)/100}function as(n){let e=/^(?:(?:hey[，,。.!！\s-]+|嘿[，,。.!！\s-]*))?(?:jarvis(?![a-z0-9_'’])|贾维斯|賈維斯)[，,：:。.!！?？\s-]*/i.exec(n.trim());return e?n.trim().slice(e[0].length).trim():void 0}var Wh={hud:"hud",界面:"hud",全息界面:"hud",平视显示器:"hud",reactor:"reactor","3dreactor":"reactor","3d":"reactor",反应堆:"reactor","3d反应堆":"reactor",电弧反应堆:"reactor",glow:"glow",发光:"glow",光晕:"glow",发光效果:"glow"};function rc(n){let e=n.toLowerCase().replace(/[\s，,。.!！?？-]/g,""),t=/^(?:请)?(开启|打开|显示|关闭|隐藏|turnon|turnoff|enable|disable|show|hide)(?:the)?(.+)$/.exec(e);if(!t)return;let[,i,r]=t;if(!r||!i||!Object.hasOwn(Wh,r))return;let s=Wh[r],o=/^(开启|打开|显示|turnon|enable|show)$/.test(i);return{[s]:o}}var jh={status:/^(?:报告(?:系统)?状态|(?:系统)?状态报告|系统状态|report(?:system)?status|(?:system)?status(?:report)?)$/,progress:/^(?:报告)?扫描进度$|^(?:report)?scanprogress$/,scan:/^(?:开始|启动|执行|模拟|运行)(?:模拟)?扫描$|^(?:start|run|begin)(?:a)?(?:simulated)?scan$/,hello:/^(?:你好|您好|hello|hi)$/,louder:/^(?:调高|提高|增大)音量$|^volumeup$/,quieter:/^(?:调低|降低|减小)音量$|^volumedown$/,mute:/^(?:静音|关闭播报声音|mute)$/,unmute:/^(?:取消静音|解除静音|恢复播报声音|unmute)$/};function sc(n,e){let t=n.toLowerCase().replace(/[\s，,。.!！?？-]/g,"").replace(/^(请|please)/,"");return Object.keys(jh).find(i=>(i!=="hello"||e)&&jh[i].test(t))}function oc(n){let e=n.toLowerCase().replace(/[\s，,。.!！?？-]/g,"").replace(/^(请|please)/,"");if(/^(?:(?:切换|选择|更换|打开)(?:当前)?模型(?:菜单|列表)?|(?:switch|choose|change|select|open)(?:the)?model(?:menu|list)?)$/.test(e))return"model";if(/^(?:截图|截屏|屏幕截图|保存截图|(?:take|save)?(?:a)?screenshot|capturescreen)$/.test(e))return"screenshot";if(/^(?:向|往)?上(?:滚动?|翻页?)$|^scrollup$/.test(e))return"scrollUp";if(/^(?:向|往)?下(?:滚动?|翻页?)$|^scrolldown$/.test(e))return"scrollDown";if(/^(?:滚动到|滚到|回到|跳到|返回)(?:顶部|最上面|开头)$|^(?:scrollto|goto)(?:the)?top$/.test(e))return"top";if(/^(?:滚动到|滚到|回到|跳到|返回)(?:底部|最下面|末尾)$|^(?:scrollto|goto)(?:the)?bottom$/.test(e))return"bottom";if(/^发送(?:当前|上屏|输入框中的?)?(?:草稿|输入框内容|内容)$|^send(?:the|current)?draft$/.test(e))return"sendDraft";if(/^清空(?:当前)?(?:会话|对话|聊天|聊天记录)$|^clear(?:the|current)?(?:conversation|chat|session)$/.test(e))return"clear"}var dn={phase:"idle",message:"待机",draft:"",wave:"none"};function Ma(n){return[n.enabled,n.voice,n.language,n.autoSend,n.autoRead,n.streamRead,n.vad,n.vadSilence,n.vadThreshold,n.listenAfterBreak,n.offlineAsr,n.remoteAsr,n.cloudAsr,n.cloudTts,n.tts,n.rate,n.rateEn,n.pitch,n.pitchEn,n.pause,n.pauseEn,n.adaptiveVolume,n.localReply,n.cueStyle,n.volume,n.systemVoice,n.wakeSensitivity,n.noiseSuppression,n.bargeIn,n.sound].join("|")}function Xh(){return!document.hidden&&document.hasFocus()}var wa=class{constructor(e){this.io=e;this.preferences=Ma(e.settings()),window.addEventListener("blur",this.stop),window.addEventListener("pagehide",this.stop),document.addEventListener("visibilitychange",this.visibility)}state=dn;operation;graph;timer;preferences;selectedServices=new Map;disposed=!1;tone;voiceScan=!1;mic=new ya;meter;finishCapture;queue;queueTimer;reading=!1;streamBlocked=!1;gapUntil=0;pauseTimer;finished=!1;explicitStream=!1;visibility=()=>{document.hidden&&this.stop()};sync(){let e=this.io.settings();!e.enabled||!e.voice||e.tts!=="system"?this.selectedServices.clear():this.selectedServices.get(e.language)?.uri!==e.systemVoice&&this.selectedServices.delete(e.language);let t=Ma(e);(t!==this.preferences||this.io.settings().muted&&this.queue)&&(this.preferences=t,this.stop())}set(e,t,i="none",r="",s=!1,o={}){this.disposed||(this.state={phase:e,message:t,wave:i,draft:r,...o,...s?{reviewAction:!0}:{}},this.io.update(this.state))}scanTone(){this.effectTone("scan")}confirmTone(){this.effectTone("confirm")}bootTone(){this.effectTone("boot")}lockTone(){this.effectTone("lock")}commandTone(){this.effectTone("command")}breakTone(){this.effectTone("break")}effectTone(e){let t=this.io.settings();if(this.disposed||!t.enabled||t.sound!==!0||!t.volume||!Xh()||this.voiceScan||this.tone||["wake","listening","speaking","starting"].includes(this.state.phase))return;let i=this.tone=new AbortController,r=setTimeout(()=>i.abort(),250);i.signal.addEventListener("abort",()=>{clearTimeout(r),this.tone=void 0},{once:!0});try{let s=new bn(i.signal);s.running?s.chirp(t.volume,e,t.cueStyle):s.ready.then(()=>{s.chirp(t.volume,e,t.cueStyle)||i.abort()}).catch(()=>i.abort())}catch{i.abort()}}wakeCue(e,t){this.io.event?.("wake"),this.voiceScan=!0;try{this.io.scan()}finally{this.voiceScan=!1}if(t.sound!==!0)return!1;try{return e.chirp(t.volume,"wake",t.cueStyle)}catch{return!1}}release(){clearTimeout(this.timer),this.timer=void 0,this.finishCapture=void 0,this.tone?.abort(),this.operation?.abort(),this.operation=void 0,this.graph=void 0,this.meter=void 0}stop=()=>{this.queue&&this.dropQueue(!0),this.release(),(this.state.phase!=="idle"||this.state.message!==dn.message)&&this.set("idle",dn.message)};fail(e){this.queue&&this.dropQueue(!0),this.release(),this.set("error",e),this.io.event?.("fault")}denied(){let e="麦克风未授权，已停止语音";this.fail(e),this.io.fallback?.(e)}timeout(e,t="操作超时，语音已停止"){clearTimeout(this.timer),this.timer=setTimeout(()=>this.fail(t),e)}allowed(){let e=this.io.settings();return!this.disposed&&e.enabled&&e.voice&&Xh()}begin(e=!1){return!e&&this.queue&&this.dropQueue(!0),this.release(),this.preferences=Ma(this.io.settings()),this.operation=new AbortController,this.operation.signal}current(e){return!e.aborted&&this.allowed()&&this.preferences===Ma(this.io.settings())}async checkLocal(){if(!this.allowed())return this.fail("请在前台启用语音交互");if(!["idle","error"].includes(this.state.phase)||this.queue)return;if(!window.isSecureContext)return this.fail("本地语音需要可信的安全上下文");let e=this.begin();this.set("starting","检查离线识别能力"),this.timeout(6e3,"能力检查超时，请手动重试");let t=await ba(window,this.io.settings().language);this.current(e)&&(this.release(),this.set(t.route?.local?"idle":"error",Sa(t.status,this.io.web)))}async installLanguage(){if(!this.allowed())return this.fail("请在前台启用语音交互");let e=window,t=this.begin();this.set("starting","浏览器正在准备语言包"),this.timeout(12e4);try{let i=e.SpeechRecognition??e.webkitSpeechRecognition;if(!i?.install||!i.available)return this.fail("浏览器不支持安装本地语言包");let r=await i.install({langs:[this.io.settings().language],processLocally:!0});if(!this.current(t))return;if(!r)return this.fail("未能安装语言包，请检查浏览器和语言支持");let s=await ba(e,this.io.settings().language);if(!this.current(t))return;this.release(),s.route?.local?this.set("idle","本地语言包已就绪，请手动开始听写"):this.fail(Sa(s.status,this.io.web))}catch{t.aborted||this.fail("无法安装语言包，请检查浏览器权限和网络")}}async testMic(){if(!this.allowed())return this.fail("请在前台启用语音交互");if(!["idle","error"].includes(this.state.phase)||this.queue)return;if(!_a())return this.fail("麦克风接口不可用，请检查安全上下文和宿主权限");let e=this.begin();this.set("starting","等待麦克风授权 · 仅测电平"),this.timeout(15e3,"麦克风授权超时，请手动重试");let t=!1;try{let i=this.graph=new bn(e);if(i.running||await i.ready,!this.current(e))return;if(!i.running)return this.fail("音频分析不可用，请手动重试");t=!0;let r=await this.mic.acquire(e,this.io.settings().noiseSuppression===!0,l=>{e.aborted||this.fail(l)});if(t=!1,!r)return;if(!this.current(e))return r.stop();i.microphone(r.stream);let s=()=>{if(!this.current(e)||!i.running)return this.stop();this.set("listening","正在测试麦克风 · 5 秒后自动停止","live","",!1,{micLevel:i.rms()})},o=setInterval(s,100);e.addEventListener("abort",()=>clearInterval(o),{once:!0}),clearTimeout(this.timer),this.timer=setTimeout(()=>{e.aborted||(this.release(),this.set("idle","测试结束，麦克风已关闭"))},5e3),s()}catch(i){if(e.aborted)return;if(t&&ss(i))return this.denied();this.fail(t?os(i):"无法测试麦克风，请检查设备")}}finishRecording(){if(!this.allowed())return this.stop();this.state.recording&&this.finishCapture?.()}useLocalService(e,t){return e.offlineAsr||t&&e.remoteAsr&&this.io.pairedLocalAsr?.()===!0}async recordInstruction(e,t,i,r,s){let o=s?this.io.remoteRecognize:this.io.offlineRecognize;if(!o)return this.fail("语音服务尚未连接，请检查配对和模型配置");if(!Oh())return this.fail("宿主不支持本机录音，请改用键盘输入");let l=this.begin();this.set("starting",s?"远程听写 · 将向服务商发送录音":"本机听写 · 等待麦克风授权"),this.timeout(2e4,"麦克风授权超时，请手动重试");let c=!1;try{let a=this.graph=new bn(l);if(a.running||await a.ready,!this.current(l))return;if(!a.running)return this.fail("音频输入未就绪，请手动重试");c=!0;let u=await this.mic.acquire(l,e.noiseSuppression===!0,_=>{l.aborted||this.fail(_)});if(c=!1,!u)return;if(!this.current(l))return u.stop();a.microphone(u.stream);let h=!t&&!r&&!i&&this.wakeCue(a,e),d=performance.now()+(h?180:0),m=e.vadThreshold*(t?1.5-e.wakeSensitivity:1),g=new rs(m,e.vadSilence),v,p=!1,f=!1,y=()=>{p||(p=!0,clearInterval(v),u.stop(),this.finishCapture=void 0,!l.aborted&&(this.set("starting","麦克风已关闭 · 正在准备转写"),this.timeout(6e3,"录音处理超时，请重试")))},M=kh(u.stream,l,y);p||(this.finishCapture=()=>{if(!this.current(l))return this.stop();f=!0,M.finish()},v=setInterval(()=>{if(!this.current(l))return this.stop();if(!a.running)return this.fail("音频采集已中断，请手动重试");let _=performance.now();_>=d&&g.push(a.rms(),_)&&e.vad&&M.finish()},40),this.set(t?"wake":"listening",t?"本机单句唤醒 · 请说 Hey Jarvis":s?"远程听写 · 结束后发送录音":"本机听写 · 请说一条指令","live","",!1,{recording:!0}),this.timeout(16e3,"录音超时，已取消")),M.completed.then(async _=>{if(!this.current(l))return;if(!f&&!g.started)return this.fail("没有检测到语音，录音已丢弃");let T=this.io.settings();if(s?!T.remoteAsr||T.offlineAsr||t||i||r:!this.useLocalService(T,t||i||r))return this.stop();if(this.set("starting",s?"远程服务转写中":"本机服务转写中"),!this.current(l))return;this.timeout(9e4,"转写超时，已取消");let A=await o(_,e.language,l);if(!this.current(l))return;let C=typeof A?.text=="string"?A.text.trim():"";if(!C||C.length>8192)return this.fail("未识别到有效指令，请手动重试");if(!t)return this.accept(C,i);let I=as(C);if(I===void 0||A.confidence!==void 0&&!ic(A.confidence,e.wakeSensitivity))return this.fail("未检测到明确的 Hey Jarvis，已结束监听");let S=this.wakeCue(a,e);clearTimeout(this.timer);let b=()=>{if(this.current(l)){if(I)return this.accept(I,!1);if(e.localReply&&!e.muted&&e.volume>0)return this.playCompleted(e.language==="en-GB"?"Ready.":"我在。","wake");this.listen(!1,!1,"silent")}};S?this.timer=setTimeout(b,125):b()}).catch(_=>{l.aborted||this.fail(ec(_,s,"听写"))})}catch(a){if(l.aborted)return;if(c&&ss(a))return this.denied();this.fail(c?os(a):"本机录音不可用，请检查宿主支持")}}start(e=!1){return this.listen(e,!1)}async listen(e,t,i=!1){if(this.disposed)return;if(!this.allowed())return this.fail("请在前台启用语音交互");if(!_a())return this.fail("麦克风接口不可用，请检查安全上下文和宿主权限");let r=this.io.settings();if(i&&(!r.panel||r.collapsed||i===!0&&(!r.localReply||r.muted)))return this.stop();if(t&&(!r.bargeIn||!r.listenAfterBreak||!r.panel||r.collapsed))return this.stop();let s=r.remoteAsr===!0&&!r.offlineAsr&&!e&&!t&&!i;if(this.useLocalService(r,e||t||!!i)||s)return this.recordInstruction(r,e,t,!!i,s);let o=this.begin();this.set("starting",t?"已打断 · 检查本地语音":"检查本地语音支持"),this.timeout(3e4,"启动超时，请检查麦克风授权并手动重试");let l=!1;try{let c=this.graph=new bn(o),{route:a,status:u}=await ba(window,r.language,e,!t&&!i&&r.cloudAsr);if(!this.current(o))return;if(!a)return this.fail((t?"已打断 · ":"")+Sa(u,this.io.web));let{recognizer:h,local:d}=a;this.set("starting",d?"本地识别 · 等待麦克风授权":"浏览器识别 · 可能上传录音"),l=!0;let m=await this.mic.acquire(o,r.noiseSuppression===!0,M=>{o.aborted||this.fail(M)});if(l=!1,!m)return;if(!this.current(o))return m.stop();let g=!1,v,p=()=>{if(!g){g=!0,clearInterval(v),h.onresult=h.onend=h.onerror=null;try{h.abort()}catch{}m.stop()}};o.addEventListener("abort",p,{once:!0}),c.microphone(m.stream);let f=e,y=M=>{if(!r.vad||!h.stop||g||o.aborted)return;let _=new rs(r.vadThreshold,r.vadSilence),T=performance.now()+(M?180:0);v=setInterval(()=>{let A=performance.now();if(!(g||o.aborted||A<T||!c.running)&&_.push(c.rms(),A)){clearInterval(v),this.set("listening","已检测到停顿 · 等待转写"),this.timeout(3e3);try{h.stop?.(),m.stop()}catch{g||this.fail("识别未完成，请重试")}}},40)};if(h.onresult=M=>{if(g||!this.current(o))return;let _=!1,T=!1;for(let A=M.resultIndex;A<M.results.length;A++){let C=M.results[A];if(!C?.isFinal)continue;let I=C[0]?.transcript,S=typeof I=="string"?I.trim():void 0;if(!S)continue;if(f){if(C[0]?.confidence!==void 0&&!ic(C[0].confidence,r.wakeSensitivity)||(S=as(S),S===void 0))continue;if(f=!1,T=this.wakeCue(c,r),this.set("listening","已唤醒 · 请说指令","live"),this.timeout(15e3),!S){_=r.localReply===!0&&!r.muted&&r.volume>0,_||y(T);continue}}p();let b=S;clearTimeout(this.timer),T?this.timer=setTimeout(()=>{this.current(o)&&this.accept(b,t)},125):this.accept(b,t);return}if(_){p(),clearTimeout(this.timer),this.set("starting","已唤醒 · 准备本地应答");let A=()=>{this.current(o)&&this.playCompleted(r.language==="en-GB"?"Ready.":"我在。","wake")};T?this.timer=setTimeout(A,125):A()}},h.onerror=M=>{if(!(o.aborted||g)){if(M.error==="not-allowed")return this.denied();this.fail(qh(M.error))}},h.onend=()=>{!g&&!o.aborted&&this.fail(f?"监听已结束，未检测到唤醒词":"未识别到指令，请手动重试")},d?h.processLocally!==!0:e||t||i||r.cloudAsr!==!0)return this.fail("识别模式不可用，已停止");if(h.start(m.track),g||!this.current(o))return;e||y(!t&&!i&&this.wakeCue(c,r)),this.set(e?"wake":"listening",t?"已打断 · 请说一条指令（仅本地）":e?"本地监听 · 请说 Hey Jarvis":d?"本地识别 · 请说指令":"浏览器识别 · 可能上传录音","live"),this.timeout(e?12e4:15e3)}catch(c){if(o.aborted)return;if(l&&ss(c))return this.denied();if(l)return this.fail(os(c));this.fail(t?"已打断朗读，本地识别不可用":"无法启动识别，请检查音轨支持与麦克风权限")}}acknowledge(e,t=!0){if(!this.allowed())return;this.set("idle",e);let i=this.io.settings();i.localReply&&!i.muted&&i.volume>0?this.playCompleted(e,"local",e):t&&this.confirmTone()}report(e=!1){if(!this.allowed()||["starting","listening","wake","confirm","sending"].includes(this.state.phase))return;this.stop();let t=this.io.settings(),i=ga(t),r=t.language==="en-GB",s=r?t.hud?"Display on, ":"Display off, ":t.hud?"界面已开启，":"界面已关闭，",o=r?`simulated scan at ${i} percent.`:`模拟扫描进度百分之${i}。`;this.io.event?.("report"),this.acknowledge((e?"":s)+o)}localAction(e){let t=this.io.settings(),i=t.language==="en-GB";if(e==="hello")return this.acknowledge(i?"Hello, I am ready.":"你好，随时可以开始。");if(e==="status"||e==="progress")return this.set("idle",dn.message),this.report(e==="progress");if(e==="scan"){this.set("idle",dn.message),this.io.scan();let o=t.hud&&t.effects&&t.motion;return this.acknowledge(i?o?"Simulated scan started.":"Scan effects are off.":o?"已启动模拟扫描。":"扫描特效已关闭。",!1)}if(e==="mute"||e==="unmute"){let o=e==="mute";return this.io.patch({muted:o}),this.acknowledge(i?o?"Speech muted.":"Speech restored.":o?"播报已静音。":"播报声音已恢复。")}let r=e==="louder"?10:-10,s=Math.min(100,Math.max(0,Math.round(t.volume*100)+r));this.io.patch({volume:s/100}),this.acknowledge(i?`Volume at ${s} percent.`:`音量百分之${s}。`)}applyAction(e,t,i){if(i)return this.localAction(i);if(e){if(!this.io.command)return this.fail("此版本未提供该语音操作");this.set("idle","已请求界面操作"),this.commandTone(),this.io.command(e)}else t?(this.io.patch(t),this.acknowledge(this.io.settings().language==="en-GB"?"Display updated.":"已调整显示设置。")):this.fail("无法确认该界面操作")}accept(e,t){this.queue&&this.dropQueue(!0),this.release(),this.io.event?.("command");let i=as(e)??e,r=oc(i),s=rc(i),o=sc(i,this.io.settings().localReply);r||s||o?t?(this.set("confirm","核对后执行界面操作","none",e,!0),this.commandTone(),this.timeout(6e4)):this.applyAction(r,s,o):!this.io.web&&!t&&this.io.settings().autoSend===!0?this.dispatch(e):(this.set("confirm",this.io.web?"核对后填入网页输入框，不自动发送":"确认后发送给当前会话","none",e),this.commandTone(),this.timeout(6e4))}async confirm(){if(this.state.phase==="confirm"){if(!this.allowed())return this.stop();if(this.state.reviewAction){let e=as(this.state.draft)??this.state.draft;this.release(),this.applyAction(oc(e),rc(e),sc(e,this.io.settings().localReply));return}await this.dispatch(this.state.draft)}}async dispatch(e){if(!this.allowed())return this.stop();let t=this.begin();this.set("sending",this.io.web?"正在填入网页输入框":"正在提交给 DSH"),this.timeout(6e4);let i=!1;try{i=await this.io.send(e)}catch{}this.current(t)&&(this.release(),i?(this.set("idle",this.io.web?"已填入网页输入框，尚未发送":"已交给 DSH"),this.confirmTone()):this.fail(this.io.web?"无法填入，请检查网页输入框":"DSH 未确认发送，请检查当前会话"))}dropQueue(e){clearTimeout(this.queueTimer),clearTimeout(this.pauseTimer),this.queueTimer=this.pauseTimer=void 0,this.gapUntil=0,this.queue?.clear(),this.queue=void 0,this.reading=!1,this.streamBlocked=e}beginStream(){this.disposed||(this.queue?.purpose==="reply"&&this.stop(),this.cancelStream(),this.explicitStream=!0,this.finished=!1,this.canStream()&&(this.streamBlocked=!1,this.queue=new oi,this.boundQueue()))}cancelStream(){if(this.streamBlocked=!0,this.queue?.purpose!=="stream")return;let e=this.reading;this.dropQueue(!0),e&&this.stop()}canStream(){let e=this.io.settings();return this.allowed()&&!e.muted&&e.volume>0&&(!this.queue||this.queue.purpose==="stream")&&e.autoRead===!0&&e.streamRead===!0&&!["confirm","listening"].includes(this.state.phase)&&(this.state.phase!=="starting"||this.reading)}boundQueue(){clearTimeout(this.queueTimer),this.queueTimer=setTimeout(()=>this.cancelStream(),12e4)}stream(e){if(!(!e||this.disposed||this.streamBlocked||this.finished&&(this.explicitStream||this.queue))){if(!this.canStream())return this.cancelStream();if(this.finished=!1,this.queue??=new oi,!this.queue.append(e))return this.cancelStream();this.boundQueue(),this.pump()}}finish(e){if(!(this.disposed||this.finished)){if(this.finished=!0,this.streamBlocked||!this.canStream()||!e.trim()){this.cancelStream(),this.explicitStream||(this.streamBlocked=!1);return}if(this.queue??=new oi,clearTimeout(this.queueTimer),!this.queue.finish(e))return this.cancelStream();this.pump()}}pump(){let e=this.queue;if(!e||this.pauseTimer||this.reading&&this.operation)return;let t=this.io.settings();if(!this.allowed()||t.muted||e.purpose==="reply"&&!t.autoRead||e.localOnly&&!t.localReply||e.purpose==="stream"&&!this.canStream())return this.stop();let i=this.gapUntil-performance.now();if(i>0&&e.pending){this.set("speaking","句间停顿"),this.pauseTimer=setTimeout(()=>{this.pauseTimer=void 0,this.queue===e&&this.pump()},Math.ceil(i));return}let r=e.shift();if(r){this.reading=!0;let s=Fh(r,t,e.lastVolume);e.lastVolume=s.volume,this.speak(r,s)}else if(e.sealed){let s=this.reading;this.dropQueue(e.purpose!=="stream"&&this.streamBlocked),s&&(this.release(),e.purpose==="wake"?this.listen(!1,!1,!0):this.set("idle",e.completion??dn.message))}else this.reading&&this.set("speaking","等待下一句")}spoken(e,t){if(!e.aborted){if(!this.reading||!this.current(e))return this.stop();this.release(),this.gapUntil=performance.now()+t,this.pump()}}playCompleted(e,t,i){if(this.stop(),!this.allowed()||this.io.settings().muted)return;let r=new oi(t,i);if(!r.finish(e))return this.fail("内容过长或为空，未朗读");this.queue=r,this.pump()}reply(e){let t=this.io.settings();!this.allowed()||t.muted||!(t.volume>0)||!t.autoRead||!e.trim()||this.queue?.purpose==="wake"||["confirm","listening","starting"].includes(this.state.phase)||this.playCompleted(e,"reply")}preview(){if(!this.allowed())return this.fail("请先启用语音交互");let e=this.io.settings();if(e.muted)return this.fail("播报已静音");if(!(e.volume>0))return this.fail("音量为零，请调高后试听");this.playCompleted(e.language==="en-GB"?"Voice ready, how may I help?":"系统已就绪，有什么可以帮你？","preview")}speak(e,t){let i=this.io.settings(),r=this.begin(!0);if(i.muted||!(i.volume>0)||!this.queue)return this.stop();let s;try{this.queue.localOnly&&(s=this.io.localClip?.(e))}catch{return this.fail("无法读取本地短答")}if(s||i.tts==="bridge"||i.tts==="offline"||i.tts==="remote"&&!this.queue.localOnly){if(!s&&this.io.web&&i.tts==="bridge")return this.fail("网页模式未提供外部合成适配器");this.speakLocal(e,r,i,t,s);return}let o=t.language,l=this.queue;try{let c=window.speechSynthesis;if(!c||typeof c.getVoices!="function"||typeof c.speak!="function"||typeof c.cancel!="function"||typeof window.SpeechSynthesisUtterance!="function")return this.fail("当前环境不支持系统播报，请检查本机语音服务");if(c.speaking||c.pending||c.paused)return this.fail("系统语音正在被占用");Gh(c,{language:o,primary:i.language,chosen:i.systemVoice,alternate:o===i.language?void 0:this.io.voiceFor?.(o),localOnly:l.localOnly,allowCloud:i.cloudTts},l.voicePins.get(o),r,a=>{if(!(!this.current(r)||l!==this.queue)){if(o===i.language&&i.systemVoice&&a.voiceURI===i.systemVoice){let u=this.selectedServices.get(o);if(u?.uri===i.systemVoice&&u.local!==a.localService){this.fail("所选音色的服务类型已变化，请切回自动后重新选择");return}this.selectedServices.set(o,{uri:i.systemVoice,local:a.localService})}l.voicePins.set(o,fr(a)),this.speakSystem(c,a,e,i,r,t)}},()=>this.set("starting","等待系统载入音色"),a=>this.fail(a))}catch{r.aborted||this.fail("无法获取系统音色，请手动刷新")}}onPlayback(e,t){!this.current(e)||!this.queue||(this.queue.announced||(this.queue.announced=!0,this.io.event?.("speak")),this.queue.localOnly||this.watchInterruption(e,t))}watchInterruption(e,t){if(t.bargeIn!==!0||!t.panel||t.collapsed||!this.current(e)||!_a())return;let i=performance.now();this.queue&&this.reading&&(this.queue.monitorUntil??=i+9e4);let r=this.queue?.monitorUntil===void 0?9e4:this.queue.monitorUntil-i,s=this.state.message;Bh(e,{mic:this.mic,noiseSuppression:t.noiseSuppression===!0,threshold:t.vadThreshold,limitMs:r},()=>{if(this.current(e)&&(this.stop(),this.io.event?.("interrupt"),this.io.interrupted?.(),this.effectTone("break"),!(!t.listenAfterBreak||!t.bargeIn||!t.panel||t.collapsed))){if(!this.tone){this.listen(!1,!0);return}this.set("starting","已打断 · 准备本地听写"),this.timer=setTimeout(()=>{this.allowed()?this.listen(!1,!0):this.stop()},90)}},o=>{this.current(e)&&(this.meter=o,this.set("speaking",o?s+" · 麦克风开启":s,o?"live":"simulated"))},()=>{e.aborted||this.denied()},o=>{e.aborted||this.fail(o)})}speakSystem(e,t,i,r,s,o){if(!this.current(s)||this.io.settings().muted)return this.stop();let l=!this.queue?.localOnly&&o.language===r.language&&r.cloudTts===!0&&!!r.systemVoice&&t.voiceURI===r.systemVoice;try{let c=t.localService,a=fr(t),u=()=>{try{return e.getVoices().some(v=>fr(v)===a)}catch{return!1}};if(e.speaking||e.pending||e.paused)return this.fail("系统语音正在被占用");let h=new window.SpeechSynthesisUtterance(i);h.voice=t,h.lang=t.lang,h.pitch=o.pitch,h.rate=o.rate,h.volume=o.volume;let d=!1,m=!1,g=()=>{m&&!s.aborted&&!u()&&this.fail("当前音色已移除或发生变化，请刷新音色后重试")};if(s.addEventListener("abort",()=>{if(e.removeEventListener?.("voiceschanged",g),h.onstart=h.onpause=h.onend=h.onerror=null,m)try{e.cancel()}catch{}},{once:!0}),h.onstart=()=>{d||!m||!this.current(s)||(d=!0,this.onPlayback(s,r))},h.onpause=()=>{m&&r.bargeIn&&this.stop()},h.onend=()=>{m&&(m=!1,queueMicrotask(()=>this.spoken(s,o.pause)))},h.onerror=v=>{m&&(m=!1,s.aborted||this.fail(Hh(v?.error)))},this.set("speaking",c?"本地系统音色":"远程系统音色 · 可能上传文字","simulated"),this.timeout(this.queue?.purpose==="wake"?8e3:9e4),!this.current(s)||this.io.settings().muted)return this.stop();if(!h.voice||fr(h.voice)!==a||h.voice.localService!==c||c!==!0&&!(c===!1&&l&&this.io.settings().cloudTts===!0))return this.fail("系统音色未通过隐私检查");if(!u())return this.fail("系统音色已变化，请手动刷新");e.addEventListener?.("voiceschanged",g),m=!0,e.speak(h)}catch{s.aborted||this.fail("系统语音播放失败，请检查音色")}}async speakLocal(e,t,i,r,s){let o=i.tts==="remote"&&!s,l=o||i.tts==="offline"&&!s;this.set("starting",s?"准备本地短答":o?"远程合成 · 将发送朗读文字":"本地语音合成中"),this.timeout(this.queue?.purpose==="wake"?8e3:9e4);try{let c=this.graph=new bn(t);if(c.running||await c.ready,t.aborted)return;if(!this.current(t)||this.io.settings().muted)return this.stop();if(!c.running)return this.fail("无法启用音频播放，请回到前台手动试听");let a=s;if(!a){let u=o?this.io.remoteSpeak:i.tts==="offline"?this.io.offlineSpeak:this.io.bridge;if(!u||this.io.settings().tts!==i.tts||this.io.web&&i.tts==="bridge")return this.fail("语音服务未连接，请检查配对和模型配置");if(o&&(!this.queue||this.queue.localOnly||i.tts!=="remote"))return this.stop();a=await u(e,{language:r.language,rate:r.rate,pitch:r.pitch,volume:r.volume,signal:t})}if(!this.current(t)||(await c.play(a,r.volume,()=>this.spoken(t,r.pause)),!this.current(t)))return;this.set("speaking",s?"本地短答":o?"远程合成":"本地合成","simulated"),this.onPlayback(t,i)}catch(c){t.aborted||this.fail(s?"本地短答播放失败":l?ec(c,o,"播报"):"本地语音合成或播放失败")}}samples(e){if(this.state.wave==="live"&&this.meter)return this.meter.read(e);if(this.state.wave==="live"&&this.graph)return this.graph.read(e);if(this.state.wave!=="simulated"){e.fill(128);return}let t=performance.now()*this.io.settings().speed/1e3;for(let i=0;i<e.length;i++){let r=i/e.length;e[i]=128+46*Math.sin(Math.PI*r)*(1+.6*Math.cos(t*13))*Math.sin(39*r-t*15)}}dispose(){this.disposed||(window.removeEventListener("blur",this.stop),window.removeEventListener("pagehide",this.stop),document.removeEventListener("visibilitychange",this.visibility),this.stop(),this.selectedServices.clear(),this.disposed=!0)}};var Mt=En(require("react"),1);var rn=["hudKey","speakKey","wakeKey","muteKey","optionsKey"],Li={hudKey:"切换 HUD 背景",speakKey:"语音输入 / 停止",wakeKey:"唤醒 Jarvis",muteKey:"静音 / 恢复朗读",optionsKey:"打开设置"},Ea={windows:"Windows",mac:"macOS",classic:"通用"};function Yh(n){return/^(?:darwin|mac)/i.test(n??"")?"mac":/^win/i.test(n??"")?"windows":"classic"}function Kh(n){if(n)return Yh(n);try{let e=navigator;return Yh(e.userAgentData?.platform||e.platform)}catch{return"classic"}}var Sn=(n,e)=>n==="auto"?e:n;function ai(n){let e=n==="mac"?"Ctrl+Meta+":n==="windows"?"Ctrl+Alt+":"Alt+Shift+";return{hudKey:e+"H",speakKey:e+"J",wakeKey:e+(n==="classic"?"W":"U"),muteKey:e+"M",optionsKey:e+"L"}}function ls(n){return!(n.ctrlKey||n.metaKey||n.altKey)||!/^(Key[A-Z]|Digit[0-9])$/.test(n.code)?"":[n.ctrlKey&&"Ctrl",n.metaKey&&"Meta",n.altKey&&"Alt",n.shiftKey&&"Shift",n.code.slice(-1)].filter(Boolean).join("+")}var ac=n=>typeof n=="string"&&(n===""||/^(?=Ctrl|Meta|Alt)(Ctrl\+)?(Meta\+)?(Alt\+)?(Shift\+)?[A-Z0-9]$/.test(n));function Jh(n){let e=rn.map(t=>n[t]).filter(Boolean);return new Set(e).size!==e.length}function pr(n,e,t=!1){if(!n)return"未设置";if(e!=="mac")return n.replace("Meta+",e==="windows"?"Win+":"Meta+");let i=n.split("+"),r=t?["Control","Option","Shift","Command"]:["⌃","⌥","⇧","⌘"];return[...["Ctrl","Alt","Shift","Meta"].flatMap((s,o)=>i.includes(s)?[r[o]]:[]),i.at(-1)].join(t?" + ":"")}function Zh(n,e){if(!n?.describeBinding||!e)return!1;let t=e.split("+"),i=t.pop();try{return!!n.describeBinding({code:(/[0-9]/.test(i)?"Digit":"Key")+i,modifiers:t.map(r=>r==="Ctrl"?"control":r.toLowerCase())}).conflicts.length}catch{return!0}}function Di(n,e,t){if(n==="")return"";if(!ac(n))return"请选择组合键。";let i=n.split("+");return i.length<3?"请按两个修饰键，加一个字母或数字。":e==="windows"&&i.includes("Meta")?"请避开 Windows 徽标键。":/^(?:Ctrl|Meta)\+Shift\+[ABCDGHJLMNOPQRTUVWYZ]$/.test(n)||/^Meta\+Alt\+[HIJLMNUW]$/.test(n)||/^Ctrl\+Meta\+[FQ]$/.test(n)||/^Ctrl\+Alt\+[WR]$/.test(n)?"此组合可能被系统或浏览器占用。":t?.(n)?"此组合已分配给 DSH。":""}function Ta(n){return n.isComposing||n.keyCode===229||n.key==="Process"||n.key==="Dead"||n.getModifierState?.("AltGraph")}function $h(n){return n.some(e=>e instanceof Element&&(e instanceof HTMLElement&&e.isContentEditable||e.matches("input,textarea,select,[contenteditable]:not([contenteditable=false]),[role=textbox],[role=searchbox],[role=combobox],[role=dialog],[role=menu],[role=listbox],dialog,.xterm,[data-menu-popup],[data-jv-capture],.jv-settings,.cm-editor,.monaco-editor")))}var li={offlineAsr:!1,remoteAsr:!1,systemVoice:"",localReply:!1,streamRead:!1,listenAfterBreak:!1,voice:!1,bargeIn:!1,cloudAsr:!1,cloudTts:!1,autoSend:!1,autoRead:!1},zn={bootSequence:!0,targeting:!0,bootDuration:1800,reticleSpeed:1,scanEcho:.8,interference:.35,panelDuration:230,depth:1,ripple:1,focusGlow:1,streamBoost:1,effects:!0,grid:!0,particles:!0,scanlines:!0,glow:!0,reactor:!0,motion:!0,hover:!0,click:!0,replyScan:!0,stream:!0,simulatedMeters:!0,spin:.74,drift:1,flow:1,pulse:.78,interactionSpeed:1,intensity:.74,density:42,scanSpeed:.85,opacity:.82,speed:1,fps:60},mr={...zn,reticleSpeed:1.35,scanEcho:1.25,interference:.65,panelDuration:280,depth:1.65,ripple:1.45,focusGlow:1.32,streamBoost:1.65,spin:1.24,drift:1.25,flow:1.55,pulse:1.14,intensity:1.18,density:95,scanSpeed:1.1},gr={...zn,bootSequence:!1,targeting:!1,scanEcho:0,interference:0,panelDuration:0,effects:!1,reactor:!1,particles:!1,glow:!1,scanlines:!1,hover:!1,click:!1,replyScan:!1,stream:!1,motion:!1,fps:30},lc={rate:.95,pitch:.9,pause:120,rateEn:.9,pitchEn:.85,pauseEn:150,adaptiveVolume:!0,volume:.8},Qh={...zn,...li,bootSound:!1,radial:!0,journal:!1,journalFolded:!1,muted:!1,cueStyle:"soft",pageAccess:!1,snap:14,grouped:!1,ghost:!1,vad:!0,vadThreshold:.055,vadSilence:950,enabled:!0,hud:!0,panel:!0,adaptive:!0,diagnostics:!1,instrumentsFolded:!1,sound:!0,wakeSensitivity:.5,noiseSuppression:!0,collapsed:!1,language:"zh-CN",...lc,tts:"system",keyProfile:"auto",...ai("classic")},Aa={bootDuration:[600,4e3,50],reticleSpeed:[0,2,.05],panelDuration:[0,600,10],scanEcho:[0,2,.05],interference:[0,2,.05],rateEn:[.5,2,.05],pitch:[.5,1.5,.05],pitchEn:[.5,1.5,.05],pause:[0,800,10],pauseEn:[0,800,10],depth:[0,2,.05],ripple:[0,2,.05],focusGlow:[0,2,.05],streamBoost:[0,2,.05],snap:[0,40,1],vadThreshold:[.01,.2,.005],vadSilence:[400,2500,50],wakeSensitivity:[0,1,.01],spin:[0,2,.05],drift:[0,2,.05],flow:[0,2,.05],pulse:[0,2,.05],interactionSpeed:[.25,2,.05],intensity:[0,1.5,.01],density:[0,120,1],scanSpeed:[.2,3,.05],opacity:[.4,1,.01],speed:[.2,2,.05],rate:[.5,2,.05],volume:[0,1,.01]},cs="dsh.jarvis.visual.v1",ed=["bootSequence","targeting","reticleSpeed","bootDuration","bootSound","radial","keyProfile","panelDuration","journal","journalFolded","scanEcho","interference","cueStyle","muted","rateEn","pitch","pitchEn","pause","pauseEn","adaptiveVolume","snap","grouped","ghost","depth","ripple","focusGlow","streamBoost","vad","vadThreshold","vadSilence","enabled","hud","adaptive","diagnostics","instrumentsFolded","sound","wakeSensitivity","noiseSuppression","panel","collapsed","effects","grid","particles","scanlines","glow","reactor","motion","hover","click","replyScan","stream","intensity","density","scanSpeed","opacity","speed","fps","simulatedMeters","spin","drift","flow","pulse","interactionSpeed","language","rate","volume"];function vr(n,e="classic"){let t=ai(Sn(n.keyProfile,e));return JSON.stringify(Object.fromEntries([...ed,...rn.filter(i=>n[i]!==t[i])].map(i=>[i,n[i]])))}function yr(n,e="classic"){let t={...Qh,...ai(e)};try{let i=JSON.parse(n??"{}");if(!i||typeof i!="object")return t;!Object.hasOwn(i,"simulatedMeters")&&typeof i.telemetry=="boolean"&&(i.simulatedMeters=i.telemetry);for(let c of ed){let a=i[c];if(typeof a=="boolean"&&typeof t[c]=="boolean"&&Object.assign(t,{[c]:a}),c==="language"&&(a==="zh-CN"||a==="en-GB")&&(t.language=a),c==="cueStyle"&&(a==="soft"||a==="clear")&&(t.cueStyle=a),c==="fps"&&(a===30||a===60)&&(t.fps=a),c in Aa&&typeof a=="number"&&Number.isFinite(a)){let[u,h]=Aa[c];Object.assign(t,{[c]:Math.min(h,Math.max(u,c==="density"?Math.round(a):a))})}}(i.keyProfile==="windows"||i.keyProfile==="mac"||i.keyProfile==="classic")&&(t.keyProfile=i.keyProfile);let r=ai(Sn(t.keyProfile,e));Object.assign(t,r);let s=new Set;for(let c of rn){let a=i[c];!Object.hasOwn(i,"keyProfile")&&a===Qh[c]||ac(a)&&(t[c]=a,s.add(c))}let o=[...s].filter(c=>t[c]&&[...s].some(a=>a!==c&&t[a]===t[c]));for(let c of o)t[c]=r[c],s.delete(c);let l=new Set;for(let c of[...s,...rn.filter(a=>!s.has(a))]){let a=t[c];a&&(l.has(a)?t[c]="":l.add(a))}}catch{}return t}function td({runtime:n,state:{settings:e},close:t}){let[i,r]=(0,Mt.useState)(0),s=(0,Mt.useRef)(null),o=[["扫描","SCAN",n.scan],["电影","FILM",()=>n.patch(zn)],["超感","PLUS",()=>n.patch(mr)],["性能","ECO",()=>n.patch(gr)],["日志","LOG",()=>n.patch({journal:!e.journal}),e.journal],["仪表","DATA",()=>n.patch({diagnostics:!e.diagnostics}),e.diagnostics],["核心","CORE",()=>n.patch({reactor:!e.reactor}),e.reactor],["静音","MUTE",()=>n.patch({muted:!e.muted}),e.muted]];function l(c){s.current?.querySelectorAll("button")[c]?.focus({preventScroll:!0})}return(0,Mt.useEffect)(()=>{l(0)},[]),Mt.default.createElement("div",{className:"jv-orbit",role:"group","aria-label":"环形快捷操作",ref:s,onKeyDown:c=>{if(c.key==="Escape"){c.preventDefault(),c.stopPropagation(),t();return}let a=["ArrowRight","ArrowDown"].includes(c.key)?1:["ArrowLeft","ArrowUp"].includes(c.key)?-1:0;if(!a)return;c.preventDefault(),c.stopPropagation();let u=Array.from(s.current.querySelectorAll("button")).indexOf(c.target);l((u+a+8)%8)}},Mt.default.createElement("svg",{viewBox:"-110 -110 220 220",fill:"none",stroke:"currentColor",strokeWidth:".8","aria-hidden":"true"},Mt.default.createElement("circle",{r:"103",strokeDasharray:"1 3.045",strokeWidth:"4"}),Mt.default.createElement("circle",{r:"97",strokeDasharray:"45 31.184"}),Mt.default.createElement("circle",{r:"48",strokeDasharray:"2 1.77"}),Mt.default.createElement("circle",{r:"41",stroke:"#f4b66d",strokeDasharray:"24 40.4"}),o.map(([,c],a)=>Mt.default.createElement("g",{key:c,transform:"rotate("+a*45+")"},Mt.default.createElement("path",{d:"M-18 -50 L-30 -84 Q0 -96 30 -84 L18 -50 Q0 -56 -18 -50Z",fill:i===a?"#16688773":"#0847632d",stroke:i===a?"#89f6ff":"#28637a"}),Mt.default.createElement("path",{d:"M0 -92v-7",stroke:i===a?"#ffb465":"#4caece"})))),o.map(([c,a,u,h],d)=>Mt.default.createElement("button",{type:"button",key:a,"aria-pressed":h,style:{left:50+32.2*Math.sin(d*Math.PI/4)+"%",top:50-32.2*Math.cos(d*Math.PI/4)+"%"},onMouseEnter:()=>r(d),onFocus:()=>r(d),onClick:()=>{u(),t()}},c)),Mt.default.createElement("button",{className:"jv-center",type:"button","aria-label":"返回主面板",onClick:t},Mt.default.createElement("small",null,o[i][1]),"返回"))}var Q=En(require("react"),1);var _r={native:["P02","Windows 语音检测完成"],paired:["P01","本机服务已配对"],mic:["A02","听写通道已开启"],meter:["A03","电平检查已开始"],lock:["S02","模拟目标已锁定"],wake:["A01","唤醒已确认"],command:["C01","指令已接收"],speak:["V01","开始播报"],interrupt:["V02","播报已中断"],report:["R01","模拟状态已更新"],fault:["F01","语音暂不可用"],scan:["S01","模拟扫描已启动"],flat:["G01","切换二维显示"],mute:["V03","已静音"],unmute:["V04","播报已恢复"]};function cc(n,e,t=new Date){if(!Object.hasOwn(_r,e))return n;let i=t.toTimeString().slice(0,8);return n[0]?.time===i&&n[0].kind===e?n:[{kind:e,time:i,id:1+(n[0]?.id??0)},...n.slice(0,31)]}var Da=require("react");var hc=["console","instruments","journal"];function nd(n,e){let t=Math.max(0,e?.offsetLeft??0),i=Math.max(0,e?.offsetTop??0);return{x:t,y:i,width:Math.max(0,Math.min(n.width-t,e?.width??n.width)),height:Math.max(0,Math.min(n.height-i,e?.height??n.height))}}function Pa(n){return Math.max(n.height<420?8:62,n.clearance??0)}var uc="dsh.jarvis.layout.v1",Ca=n=>Math.max(0,Math.min(1,n));function Rv(n){let e={};try{let t=JSON.parse(n||"{}");for(let i of hc){let r=t?.[i];Number.isFinite(r?.x)&&Number.isFinite(r?.y)&&(e[i]={x:Ca(r.x),y:Ca(r.y)})}}catch{}return e}function id(n){try{return Rv((n??localStorage).getItem(uc))}catch{return{}}}function xr(n,e){try{Object.keys(n).length?(e??localStorage).setItem(uc,JSON.stringify(n)):(e??localStorage).removeItem(uc)}catch{}}function dc(n,e,t){return{x:Ca(n.x/Math.max(1,t.width-e.width)),y:Ca(n.y/Math.max(1,t.height-e.height))}}function Pv(n,e,t=8){return n.x<e.x+e.width+t&&n.x+n.width+t>e.x&&n.y<e.y+e.height+t&&n.y+n.height+t>e.y}function Ra(n,e,t,i,r){let s=t.width-e.width,o=t.height-e.height,l=Pa(t);if(![s,o,l].every(Number.isFinite)||s<16||o<l+8||e.width<1||e.height<1)return;let c=Math.min(s-8,Math.max(8,r?r.x*s:s-22)),a=Math.min(o-8,Math.max(l,r?r.y*o:n==="console"?78:n==="instruments"?355:570)),u=(_,T)=>({x:_,y:T,...e}),h=_=>!i.some(T=>Pv(_,T)),d=u(c,a);if(h(d))return d;let m=new Set([c,8,s-8]),g=new Set([a,l,o-8]);for(let _ of i.slice(0,64)){for(let T of[_.x-e.width-8,_.x+_.width+8])T>=8&&T<=s-8&&m.add(T);for(let T of[_.y-e.height-8,_.y+_.height+8])T>=l&&T<=o-8&&g.add(T)}let v=_=>(T,A)=>Math.abs(T-_)-Math.abs(A-_),p=[...m].sort(v(c)).slice(0,32),f=[...g].sort(v(a)).slice(0,32),y,M=1/0;for(let _ of p)for(let T of f){let A=(_-c)**2+(T-a)**2;if(A>=M)break;let C=u(_,T);h(C)&&(y=C,M=A)}return y}function rd(n,e,t,i,r){if(!i)return n;let s=[8,t.width-e.width-8],o=[Pa(t),t.height-e.height-8];r&&(s.push(r.x,r.x+r.width-e.width,r.x-e.width-8,r.x+r.width+8),o.push(r.y,r.y+r.height-e.height,r.y-e.height-8,r.y+r.height+8));function l(c,a){let u=a.reduce((h,d)=>Math.abs(d-c)<Math.abs(h-c)?d:h);return Math.abs(c-u)<=i?u:c}return{x:l(n.x,s),y:l(n.y,o)}}function sd(n,e,t,i,r,s=!0){let o=Ra(n,e,t,i,r);if(o||!s||n!=="console")return o;for(let l of[210,168,122]){if(l>=e.height)continue;let c=Ra(n,{width:e.width,height:l},t,i,r);if(c)return c}}function fc(n){let e=[],t=0,i=0;for(let r of n)e.push(t),t+=r.height+8,i=Math.max(i,r.width);return{size:{width:i,height:Math.max(0,t-8)},offsets:e}}var Ni='[role="dialog"],[role="alertdialog"],[aria-modal="true"],dialog[open],[role="menu"],[role="listbox"],[data-menu-popup]'+(typeof CSS<"u"&&CSS.supports("selector(:popover-open)")?",[popover]:popover-open":"");function od(n){let e=document.documentElement,t=nd({width:Math.min(innerWidth,e.clientWidth||innerWidth),height:document.compatMode==="CSS1Compat"?Math.min(innerHeight,e.clientHeight||innerHeight):innerHeight},window.visualViewport),i=n&&getComputedStyle(n).getPropertyValue("--dsh-frame-top-clearance").trim();return{...t,clearance:i?.endsWith("px")&&Number.isFinite(parseFloat(i))?parseFloat(i)*(n?.currentCSSZoom||1)+8:void 0}}function Mn(n){let e={x:0,y:0,width:innerWidth,height:innerHeight};return[...document.querySelectorAll(Ni)].some(t=>!n?.contains(t)&&!!ld(t,e))}var Ia="[contenteditable]:not([contenteditable=false]),[data-composer-card],textarea,[role=textbox],[role=searchbox],[role=combobox]",ad=Ia+",iframe,input:not([type=hidden]),select,button,a[href],summary,[role=button],[role=menuitem],[role=switch],[role=slider],[aria-haspopup],[data-approval]";function La(n,e){let{x:t,y:i,width:r,height:s}=n.getBoundingClientRect();return{x:t-e.x,y:i-e.y,width:r,height:s}}function ld(n,e){let t=La(n,e),{x:i,y:r,width:s,height:o}=t;if(!(!s||!o||i+s<=0||r+o<=0||i>=e.width||r>=e.height)&&getComputedStyle(n).visibility==="visible")return t}function cd(n,e,t,i){let r=(0,Da.useRef)(null);return(0,Da.useLayoutEffect)(()=>{if(!r.current||!e)return;let s=r.current,o=id(n.storage),l=0,c=0,a=0,u=!1,h,d=!1,m=new ResizeObserver(()=>f(!0)),g=new Set;function v(){try{p()}catch{n.fallback("窗口布局不可用，已恢复原生界面。")}}function p(){if(l=0,a=performance.now(),!s.isConnected)return;let q=s.querySelectorAll("[data-jv-panel]"),oe=od(n.web?void 0:s),de=Mn(s)||n.web&&n.snapshot().quick;h&&(de||!s.contains(h.grip))&&S();let le=new Set([document.documentElement,...q]),he=q[0]?.currentCSSZoom||1;function B(R,Be){let Ae=Math.max(0,Be/he)+"px";s.style.getPropertyValue(R)!==Ae&&s.style.setProperty(R,Ae)}B("--jv-max-width",oe.width-20),B("--jv-max-height",oe.height-Pa(oe)-10);for(let R of s.querySelectorAll(".jv-body"))le.add(R);let X=[];if(!de)for(let R of document.querySelectorAll(ad)){if(!n.web&&R.closest(".jv"))continue;let Be=ld(R,oe);Be&&(X.push(Be),R.matches(Ia)&&le.add(R))}for(let R of g)le.has(R)||(m.unobserve(R),g.delete(R));for(let R of le)g.has(R)||(m.observe(R),g.add(R));let fe=Array.from(q,R=>{let{width:Be,height:Ae}=R.getBoundingClientRect(),Le=R.dataset.jvPanel==="console"?R.scrollHeight-R.clientHeight:0;return{width:Be,height:Ae+Math.max(0,Le)*he}}),{size:we,offsets:Se}=fc(fe),He=q[0]?.dataset.jvPanel,Ke=!de&&i&&q.length>1?Ra(He,we,oe,X,o[He]):void 0;u=!!Ke;for(let[R,Be]of q.entries()){let Ae=Be.dataset.jvPanel,{width:Le,height:ne}=fe[R],Oe={width:Le,height:ne},ae=de?void 0:Ke?{...Oe,x:Ke.x,y:Ke.y+Se[R]}:sd(Ae,Oe,oe,X,o[Ae],!Be.hasAttribute("data-live"));if(Be.style.visibility=ae?"visible":"hidden",Be.toggleAttribute("inert",!ae),!ae){Ae==="console"&&["starting","listening","wake","confirm","speaking"].includes(n.snapshot().voice.phase)&&(!n.scope.querySelector(".jv-settings")||!["starting","speaking"].includes(n.snapshot().voice.phase)&&n.snapshot().voice.micLevel===void 0)&&n.stop();continue}Be.toggleAttribute("data-compact",ae.height<ne),ae.height<ne?Be.style.setProperty("--jv-fit-height",ae.height/he+"px"):Be.style.removeProperty("--jv-fit-height"),Be.style.left=(ae.x+oe.x)/he+"px",Be.style.top=(ae.y+oe.y)/he+"px",Be.style.right="auto",X.push(ae)}}function f(q=!1){if(l||document.hidden)return;let oe=q?0:110-(performance.now()-a);oe<=0?(clearTimeout(c),c=0,l=requestAnimationFrame(v)):c||(c=window.setTimeout(()=>{c=0,f(!0)},oe))}let y=new MutationObserver(q=>{let oe=!1;for(let de of q){let le=de.target;if(le instanceof Element){if(le===s){if(de.type==="childList")return f(!0);continue}if(de.attributeName==="data-live"&&s.contains(le))return f(!0);if(!le.closest(".jv,[data-jv-back]")){if(de.type==="attributes"){if(le===document.body||le===document.documentElement||le.matches(Ni)||le.matches(Ia)||de.attributeName==="aria-expanded")return f(!0);if((de.attributeName==="class"||de.attributeName==="style")&&!le.matches(ad)&&!le.querySelector(Ni))continue;oe=!0}else for(let he of[...de.addedNodes,...de.removedNodes])if(he instanceof Element){if(he.matches(Ni)||he.matches(Ia)||he.querySelector(Ni))return f(!0);oe=!0}}}}oe&&f()});y.observe(document.body,{subtree:!0,childList:!0,attributes:!0,attributeFilter:["style","class","data-live","open","hidden","aria-expanded","aria-hidden","role"]}),y.observe(document.documentElement,{attributes:!0,attributeFilter:["style","class"]}),n.web&&y.observe(s,{subtree:!0,childList:!0,attributes:!0,attributeFilter:["data-live"]});function M(q){let oe=q.target instanceof Element?q.target.closest(".jv-grip"):null,de=oe?.closest("[data-jv-panel]");if(oe&&de)return{g:oe,panel:de,id:de.dataset.jvPanel}}function _(q){let oe=od(n.web?void 0:s),de=[...s.querySelectorAll("[data-jv-panel]:not([inert])")],le=u?de[0]:q;if(!le||!de.includes(q))return;let he=La(le,oe),B=de.find(X=>X!==le);return{id:le.dataset.jvPanel,area:oe,box:he,peer:!u&&B?La(B,oe):void 0,size:u?fc(de.map(X=>La(X,oe))).size:he}}function T(q){let oe=M(q);if(!oe||!q.isPrimary||q.button!==0||q.ctrlKey||h)return;let de=_(oe.panel);if(de){try{oe.g.setPointerCapture(q.pointerId)}catch{return}s.dataset.dragging="true",h={id:de.id,grip:oe.g,previous:o[de.id],pointer:q.pointerId,dx:q.clientX-de.area.x-de.box.x,dy:q.clientY-de.area.y-de.box.y,startX:q.clientX,startY:q.clientY}}}function A(q){if(!h||h.pointer!==q.pointerId||!d&&Math.hypot(q.clientX-h.startX,q.clientY-h.startY)<3)return;let oe=M(q),de=oe&&_(oe.panel);if(!de||de.id!==h.id)return S();let{area:le,size:he,peer:B}=de,X=rd({x:q.clientX-le.x-h.dx,y:q.clientY-le.y-h.dy},he,le,n.snapshot().settings.snap,B);o[h.id]=dc(X,he,le),d=!0,f(!0)}function C(q){if(!h)return;let{id:oe,previous:de,grip:le,pointer:he}=h;h=void 0,delete s.dataset.dragging,le.hasPointerCapture(he)&&le.releasePointerCapture(he),d&&(d=!1,q?xr(o,n.storage):(de?o[oe]=de:delete o[oe],f(!0)))}function I(q){h&&h.pointer===q.pointerId&&C(q.type==="pointerup")}function S(){C(!1)}function b(q){let oe=M(q);if(oe){if(delete o[oe.id],u)for(let de of hc)delete o[de];xr(o,n.storage),f(!0)}}function P(q){let oe=M(q);if(!oe||q.target!==oe.g||q.isComposing||q.metaKey||q.ctrlKey||q.altKey||h)return;let de=_(oe.panel);if(!de)return;let{id:le,box:he,size:B,area:X}=de,fe=q.shiftKey?32:8,we=q.key==="ArrowLeft"?-fe:q.key==="ArrowRight"?fe:0,Se=q.key==="ArrowUp"?-fe:q.key==="ArrowDown"?fe:0;if(!(!we&&!Se&&q.key!=="Home")){if(q.preventDefault(),q.stopPropagation(),q.key==="Home")return b(q);o[le]=dc({x:he.x+we,y:he.y+Se},B,X),xr(o,n.storage),f(!0)}}function F(){f(!0)}function k(){S(),F()}let H=new AbortController,O={signal:H.signal};s.addEventListener("pointerdown",T,O),s.addEventListener("pointermove",A,O),s.addEventListener("pointerup",I,O),s.addEventListener("pointercancel",I,O),s.addEventListener("lostpointercapture",I,O),s.addEventListener("keydown",P,O),s.addEventListener("dblclick",b,O);let W=n.subscribe(()=>{n.web&&n.snapshot().quick!==$&&($=n.snapshot().quick,f(!0))}),$=n.snapshot().quick;window.addEventListener("resize",k,O),window.visualViewport?.addEventListener("resize",k,O),window.visualViewport?.addEventListener("scroll",k,O),window.addEventListener("blur",S,O),window.addEventListener("pageshow",F,O),window.addEventListener("scroll",F,{...O,capture:!0,passive:!0}),window.addEventListener("focus",F,O),document.addEventListener("visibilitychange",k,O),document.addEventListener("toggle",F,{...O,capture:!0});function z(q){q.target instanceof Element&&!q.target.closest(".jv")&&(q.target.closest(Ni)||q.target.querySelector(Ni)||s.querySelector("[inert]"))&&f(!0)}for(let q of["transitionend","transitioncancel","animationend","animationcancel"])document.addEventListener(q,z,{...O,capture:!0});let ie=()=>{clearTimeout(ge),ge=window.setTimeout(F,460)},ge=0;return window.addEventListener("resize",ie,O),ie(),v(),()=>{clearTimeout(ge),S(),W(),H.abort(),m.disconnect(),y.disconnect(),cancelAnimationFrame(l),clearTimeout(c)}},[n,e,t,i]),r}var Et=En(require("react"),1),Iv={pair:["连接本机语音服务？","仅向 127.0.0.1:17861 发送本次配对码和空状态请求。请确认服务由你本人启动。选择离线引擎后，听写音频或朗读文字将交给该本机进程。不会自动启用云端。"],remoteAsr:["允许 API 云端听写？","普通听写会通过本机服务将音频发送给你配置的第三方识别服务，可能留存录音并计费。仅本次授权，唤醒与打断后的听写仍限本地。"],remoteTts:["允许 API 云端合成？","试听和朗读文本将经本机服务发送给你配置的第三方合成服务，可能被留存并计费。授权自动朗读后新回复、流式分句也可能外发。"],model:["打开模型选择器？","仅尝试打开当前会话的原生模型菜单。宿主可能联网加载模型列表。请手动核对模型及费用后选择。"],screenshot:["截取一帧并保存到本机？","浏览器将请求你选择要截取的窗口或屏幕。图像可能包含敏感信息。只保存一张 PNG，不申请系统音频，不发送到聊天或云端。若宿主不支持，请使用系统截图键。"],localReply:["启用本地简短应答？","唤醒、指令和模拟报告可使用本机音色或已授权的本地适配器播报。旁人可能听到。单独说唤醒词后，播完短答会再打开一次本地麦克风接收指令。不会为应答自动改用云端音色。"],cloudAsr:["允许云端识别？","本地识别不可用时，普通听写的音频可能传给浏览器的识别服务商，服务商可能留存录音。唤醒始终限本地。"],cloudTts:["允许云端播报？","授权后还需手选远程音色，自动优选始终只用本地音色。使用远程系统音色时，试听文本或助手回复正文可能传给语音服务商。若同时启用自动朗读，新回复或尚未完成的分句也可能被发送。"],bargeIn:["允许说话打断？","每次朗读时会短暂使用麦克风检测音量，包括自动朗读。检测在本机完成，可能被环境声触发。结束后停止采集。打断后继续听写需另行授权。"],pageAccess:["允许适配当前聊天页面？","仅在这个页面观察新消息的角色和状态。只有开启朗读才提取新助手正文。可在核对后填入草稿或操作原生按钮。网站能看到填入的内容，可能自动保存或联网。关闭适配、切换地址或卸载后失效。"],streamRead:["边生成边朗读？","分句可能不完整，后续修订无法撤回已经发出的声音。若另行授权云端音色，生成中的正文片段也可能发给服务商。"],listenAfterBreak:["打断后开始本地听写？","检测到足够大的声音会中止播报，随即新开一次限时本地识别。请在提示后说出指令。环境噪音也可能误触发。听写不使用云端且需核对后再提交。"],fill:["填入当前网页？","确认后会将核对过的文字放入当前网页的空输入框。网页可能立即保存、处理或上传草稿。扩展不会自动按发送。"],sendDraft:["发送页面上现有的草稿？","请先在原页面核对文字、附件和当前会话。确认后将点击宿主的发送按钮，可能调用在线模型、工具或其他服务。"],clear:["打开空白对话？","只尝试操作当前网站或 DSH 的新建会话控件。会离开当前页面，旧记录会保留。如有未保存内容请取消。"],autoRead:["自动朗读新回复？","插件会处理新回复的助手正文，周围的人可能听到内容。若另行允许云端音色，正文可能传给语音服务商。"],autoSend:["跳过发送确认？","普通识别结果将直接交给 DSH，可能发送到远程模型并触发工具。误识别的旁人说话也可能被提交。"],bridge:["使用外部合成适配器？","适配器会收到朗读文本。插件无法核实它是否在本机推理或记录数据。仅在你已确认该提供方可信时继续。"],install:["下载语言包？","浏览器可能连接语言包服务并传出语言选择、IP 地址等请求信息。拒绝下载不会开启云端识别。"],send:["交给当前 DSH 会话？","核对过的语音文本将由 DSH 处理。若使用远程主机或在线模型，文本可能离开本机，也可能触发工具。"]};function pc({item:n,close:e}){let t=(0,Et.useRef)(null),i=(0,Et.useRef)(location.href),[r,s]=Iv[n.risk];return(0,Et.useLayoutEffect)(()=>{let o=t.current;if(typeof o.showModal!="function"){e();return}return o.showModal(),window.addEventListener("blur",e),()=>{window.removeEventListener("blur",e),o.close()}},[n.risk]),Et.default.createElement("dialog",{className:"jv jv-notice","aria-label":r,ref:t,onCancel:e},Et.default.createElement("small",null,"J.A.R.V.I.S.　/　隐私确认"),Et.default.createElement("h3",null,r),Et.default.createElement("p",null,s),Et.default.createElement("p",null,["install","send","sendDraft","clear","fill","model","screenshot"].includes(n.risk)?"仅执行这一次。":n.risk==="pageAccess"?"仅授权当前页面。":"仅对当前窗口的本次启用生效，关闭语音或刷新后失效。"),Et.default.createElement("footer",null,Et.default.createElement("button",{type:"button",autoFocus:!0,onClick:e},"取消"),Et.default.createElement("button",{type:"button",onClick:o=>{!o.isTrusted||document.hidden||!document.hasFocus()||(t.current?.close(),i.current===location.href&&n.accept(),e())}},"我已了解，继续")))}function br(n=!0){let[e,t]=(0,Et.useState)();return(0,Et.useLayoutEffect)(()=>{n||t(void 0)},[n]),{ask:(r,s)=>t({risk:r,accept:s}),dialog:e?Et.default.createElement(pc,{item:e,close:()=>t(void 0)}):null}}var Lv={offline:"未连接会话",idle:"等待输入",busy:"处理中",streaming:"正在回复"},Dv={muted:"M3 9h4l5-4v14l-5-4H3zM16 9l6 6M22 9l-6 6",speaker:"M3 9h4l5-4v14l-5-4H3zM16 9q3 3 0 6M19 6q6 6 0 12",journal:"M3 5h18v14H3zM7 9h2m3 0h5M7 13h2m3 0h5",menu:"M3 6h12m4 0h2M3 18h2m4 0h12M3 12h4m4 0h10M15 4v4M7 16v4M9 10v4",fold:"M5 12h14",close:"M5 5l14 14M5 19L19 5",mic:"M9 5a3 3 0 0 1 6 0v6a3 3 0 1 1-6 0zM5 10a7 7 0 1 0 14 0M12 17v4M9 21h6",stop:"M6 6h12v12H6z",listen:"M12 4v16M8 8v8M4 10v4M16 7v10M20 10v4",core:"M4 12a8 8 0 1 0 16 0 8 8 0 1 0-16 0M8 10h8l-4 6zM12 1v3M12 20v3M1 12h3M20 12h3",ok:"M4 12l5 5L20 6"};function Vn({name:n}){return Q.default.createElement("svg",{viewBox:"0 0 24 24",width:"16",height:"16",fill:"none",stroke:"currentColor",strokeWidth:"1.6",strokeLinecap:"round",strokeLinejoin:"round","aria-hidden":"true"},Q.default.createElement("path",{d:Dv[n]}))}function Nv({runtime:n,state:{settings:e,voice:t}}){let i=(0,Q.useRef)(null);return(0,Q.useEffect)(()=>{let r=i.current?.getContext("2d");if(!r)return;let s=new Uint8Array(128),o=0;function l(){if(r){r.clearRect(0,0,456,52),n.voice.samples(s);for(let c=0;c<76;c++){let a=Math.abs(s[Math.floor(c*128/76)]-128),u=Math.min(48,Math.max(2,a*1.4));r.fillStyle=t.wave==="none"?c%8?"#23617b":"#63a3ba":"#44eeff";let h=t.wave==="none"&&c%8===0?6:u;r.fillRect(c*6,26-h/2,3,h)}}}return l(),t.wave!=="none"&&e.effects&&e.motion&&!matchMedia("(prefers-reduced-motion: reduce)").matches&&(o=window.setInterval(l,1e3/30)),()=>clearInterval(o)},[n,t.wave,e.effects,e.motion]),Q.default.createElement("canvas",{"aria-hidden":"true",ref:i,width:"456",height:"52"})}function Uv(n){let{runtime:e,state:{settings:t,voice:i,status:r,quick:s}}=n,o=br(i.phase==="confirm"),[l,c]=(0,Q.useState)(()=>new Date),[a,u]=(0,Q.useState)(()=>window.innerWidth<1120),[h,d]=(0,Q.useState)(!1),m=!["idle","error"].includes(i.phase),g=!(s&&!e.web)&&!m&&i.phase!=="error"&&(t.collapsed||a&&!h),[v,p]=(0,Q.useState)(!1),f=(0,Q.useRef)(null),y=t.radial&&v&&!m&&!g&&!s;(0,Q.useEffect)(()=>{y||p(!1)},[y]);let M=ga(t,l.getTime());(0,Q.useEffect)(()=>{let b=()=>u(innerWidth<1120);return window.addEventListener("resize",b),()=>window.removeEventListener("resize",b)},[]),(0,Q.useEffect)(()=>{if(g)return;let b=window.setInterval(()=>{!document.hidden&&document.hasFocus()&&c(new Date)},1e3);return()=>clearInterval(b)},[g]);let _=l.toTimeString().slice(0,8),T={menu:"optionsKey",mic:"speakKey",listen:"wakeKey",muted:"muteKey",speaker:"muteKey",stop:"speakKey"},A=Sn(t.keyProfile,e.device),C=(b,P,F,k=!1)=>{let H=T[b],O=H?t[H]:"",W=O&&!k&&!Di(O,A,e.claimed);return Q.default.createElement("button",{type:"button",title:W?P+" · "+pr(O,A):P,"aria-label":P,"aria-keyshortcuts":W?O.replace("Ctrl","Control"):void 0,onClick:F,disabled:k},Q.default.createElement(Vn,{name:b}))},I=i.phase==="confirm"?i.reviewAction?"核对后执行界面操作":e.web?"核对后填入网页":"核对后发送到当前会话":t.voice?!m&&n.state.notice||e.windowsDesktop()&&(n.state.pairing||i.phase==="idle"&&i.message===dn.message)&&n.state.pairMessage||i.message:"语音未启用",S=n.state.pending;return Q.default.createElement(Q.default.Fragment,null,S&&Q.default.createElement(pc,{item:{risk:S.kind,accept:()=>e.resolveCommand(S,!0)},close:()=>e.resolveCommand(S,!1)}),i.phase==="confirm"&&o.dialog,Q.default.createElement("aside",{"data-jv-os":e.device,"data-jv-panel":"console","data-live":m||void 0,"data-ghost":t.ghost&&!m||void 0,className:"jv jv-panel"+(g?" jv-mini":""),"aria-label":"J.A.R.V.I.S. 状态"},g?C("core","展开全息面板",()=>{d(!0),e.patch({collapsed:!1})}):Q.default.createElement(Q.default.Fragment,null,Q.default.createElement("header",null,Q.default.createElement("div",{className:"jv-grip",tabIndex:0,role:"group","aria-label":"移动面板，方向键微调，按住 Shift 加快，Home 复位",title:"拖动面板，双击复位"},Q.default.createElement(Vn,{name:"core"})," J.A.R.V.I.S."),t.voice&&C(t.muted?"muted":"speaker",t.muted?"恢复朗读":"静音朗读",()=>e.patch({muted:!t.muted})),C("menu","界面设置",e.toggleQuick),C("fold","折叠并停止语音",()=>{d(!1),e.patch({collapsed:!0})}),C("close","隐藏面板并关闭语音",()=>e.patch({panel:!1}))),Q.default.createElement("div",{className:"jv-body"},Q.default.createElement("div",{className:"jv-line"},Q.default.createElement("time",null,_),t.radial&&Q.default.createElement("button",{type:"button","aria-label":"环形菜单",title:"环形菜单",ref:f,className:"jv-dial","aria-expanded":y,disabled:m,onClick:()=>{s&&e.toggleQuick(),p(!y)}},Q.default.createElement("svg",{viewBox:"0 0 26 26",fill:"none",stroke:"currentColor",width:"23",height:"23","aria-hidden":"true"},Q.default.createElement("circle",{cx:"13",cy:"13",r:"10",strokeDasharray:"5 2.854",strokeWidth:"2.3"}),Q.default.createElement("circle",{cx:"13",cy:"13",r:"6.5",strokeDasharray:"1 1.55"}),Q.default.createElement("circle",{cx:"13",cy:"13",r:"2.2",fill:"currentColor"}))),Q.default.createElement("span",{className:"jv-status"},e.web&&r==="offline"?t.pageAccess?"等候新消息":"仅叠加显示":Lv[r])),y?Q.default.createElement(td,{...n,close:()=>{p(!1),f.current?.focus({preventScroll:!0})}}):Q.default.createElement(Q.default.Fragment,null,Q.default.createElement("div",{className:"jv-line jv-micro"},Q.default.createElement("span",null,Q.default.createElement("i",{className:"jv-spectrum","aria-hidden":"true"}),"SCAN　/　模拟"),Q.default.createElement("b",null,String(M).padStart(2,"0")," %")),Q.default.createElement("div",{className:"jv-meter"},Q.default.createElement("div",{style:{width:M+"%"}})),Q.default.createElement(Nv,{...n}),Q.default.createElement("div",{className:"jv-line jv-micro"},Q.default.createElement("span",null,i.wave==="live"?"LIVE / 实时波形":i.wave==="simulated"?"SYNTH / 模拟波形":"AUDIO / 待机"),Q.default.createElement("span",null,t.cloudAsr||t.cloudTts||t.remoteAsr||t.tts==="remote"?"CLOUD ALLOWED":t.tts==="bridge"?"VOICE BRIDGE":"LOCAL ONLY"))),n.state.alert&&Q.default.createElement("div",{role:"status",className:"jv-advice"},n.state.alert,Q.default.createElement("button",{onClick:e.dismiss,"aria-label":"收起提示"},Q.default.createElement(Vn,{name:"close"}))),Q.default.createElement("div",{className:"jv-line jv-command"},Q.default.createElement("span",{role:"status"},I),m?Q.default.createElement(Q.default.Fragment,null,i.phase==="confirm"&&i.reviewAction&&C("ok","确认操作",()=>{e.snapshot().voice===i&&e.voice.confirm()}),i.phase==="confirm"&&!i.reviewAction&&C("ok",e.web?"核对并填入":"确认发送",()=>o.ask(e.web?"fill":"send",()=>{e.snapshot().voice===i&&e.voice.confirm()})),i.recording&&C("ok","结束并转写",()=>e.voice.finishRecording()),C("stop","停止或取消",e.stop)):t.voice?Q.default.createElement(Q.default.Fragment,null,C("listen","监听唤醒词 Jarvis",()=>e.start(!0),n.state.pairing),C("mic","单次语音输入",()=>e.start(),n.state.pairing)):Q.default.createElement("button",{type:"button",onClick:()=>e.patch({voice:!0})},"启用语音")),i.phase==="confirm"&&Q.default.createElement("div",{className:"jv-draft"},i.draft),s&&!e.web&&Q.default.createElement("div",{className:"jv-quick"},Q.default.createElement("div",{className:"jv-line"},Q.default.createElement("button",{onClick:()=>e.patch(zn)},"电影"),Q.default.createElement("button",{onClick:()=>e.patch(mr)},"超感"),Q.default.createElement("button",{onClick:()=>e.patch(gr)},"性能"),Q.default.createElement("button",{onClick:()=>e.patch({hud:!t.hud})},t.hud?"关":"开","背景")),t.voice&&Q.default.createElement("button",{onClick:()=>e.patch({voice:!1})},"关闭语音"),Q.default.createElement("span",null,"完整选项在设置 → J.A.R.V.I.S."))))))}function Fv({runtime:n,state:{settings:e}}){let[t,i]=(0,Q.useState)(0);(0,Q.useEffect)(()=>{if(e.instrumentsFolded||!e.motion||!e.effects||matchMedia("(prefers-reduced-motion: reduce)").matches)return;let s=window.setInterval(()=>{!document.hidden&&document.hasFocus()&&i(o=>(o+1)%120)},1e3);return()=>clearInterval(s)},[e.instrumentsFolded,e.effects,e.motion]);let r=Array.from({length:56},(s,o)=>{let l=(o+t)*Math.PI/12;return o*4+","+(21+10*Math.sin(l)+3*Math.cos(3*l)).toFixed(1)}).join(" ");return Q.default.createElement("aside",{"data-jv-os":n.device,"data-ghost":e.ghost||void 0,className:"jv jv-panel jv-instruments","data-jv-panel":"instruments","aria-label":"反应堆模拟仪表"},Q.default.createElement("header",null,Q.default.createElement("div",{className:"jv-grip",tabIndex:0,role:"group","aria-label":"移动面板，方向键微调，按住 Shift 加快，Home 复位",title:"拖动面板，双击复位"},Q.default.createElement(Vn,{name:"core"}),"ARC　/　模拟"),Q.default.createElement("button",{"aria-label":e.instrumentsFolded?"展开仪表":"折叠仪表",onClick:()=>n.patch({instrumentsFolded:!e.instrumentsFolded})},Q.default.createElement(Vn,{name:e.instrumentsFolded?"listen":"fold"})),Q.default.createElement("button",{"aria-label":"隐藏仪表",onClick:()=>n.patch({diagnostics:!1})},Q.default.createElement(Vn,{name:"close"}))),!e.instrumentsFolded&&Q.default.createElement("div",{className:"jv-body"},Q.default.createElement("div",{className:"jv-line"},Q.default.createElement("span",{className:"jv-micro"},"COIL　/　07"),Q.default.createElement("b",null,(97+1.6*Math.sin(t*Math.PI/12)).toFixed(1)," %")),Q.default.createElement("svg",{"aria-hidden":"true",width:"100%",viewBox:"0 0 220 42",fill:"none"},Q.default.createElement("path",{stroke:"#20607a",strokeDasharray:"2 4",d:"M0 21H220M0 6H220M0 36H220"}),Q.default.createElement("polyline",{points:r,stroke:"#00e8ff",strokeWidth:"1.4"})),Q.default.createElement("div",{className:"jv-line jv-micro"},Q.default.createElement("span",null,"模拟信号"),Q.default.createElement("button",{disabled:!e.hud||!e.effects||!e.motion,onClick:n.scan},"扫描"))))}function Ov({runtime:n,state:{settings:e,journal:t}}){return Q.default.createElement("aside",{"data-jv-os":n.device,className:"jv jv-panel jv-journal","data-jv-panel":"journal","data-ghost":e.ghost||void 0,"aria-label":"状态日志"},Q.default.createElement("header",null,Q.default.createElement("div",{className:"jv-grip",tabIndex:0,role:"group","aria-label":"移动面板，方向键微调，按住 Shift 加快，Home 复位",title:"拖动面板，双击复位"},Q.default.createElement(Vn,{name:"journal"}),"LOG　/　事件"),Q.default.createElement("button",{"aria-label":e.journalFolded?"展开日志":"折叠日志",onClick:()=>n.patch({journalFolded:!e.journalFolded})},Q.default.createElement(Vn,{name:e.journalFolded?"listen":"fold"})),Q.default.createElement("button",{"aria-label":"关闭并清空日志",onClick:()=>n.patch({journal:!1})},Q.default.createElement(Vn,{name:"close"}))),!e.journalFolded&&Q.default.createElement("div",{className:"jv-body"},t.length===0?Q.default.createElement("p",null,"待命。尚无事件。"):Q.default.createElement("ol",{"aria-label":"最近事件"},t.map(i=>Q.default.createElement("li",{key:i.id},Q.default.createElement("time",null,i.time),Q.default.createElement("b",null,_r[i.kind][0]),Q.default.createElement("span",null,_r[i.kind][1])))),Q.default.createElement("div",{className:"jv-line jv-micro"},Q.default.createElement("span",null,"仅本次　/　",t.length," · 32"),Q.default.createElement("button",{onClick:n.clearJournal,disabled:!t.length},"清空日志"))))}function ud(n){let{settings:e,layoutRevision:t}=n.state,i=cd(n.runtime,e.enabled,t,e.grouped);return Q.default.createElement("div",{ref:i,"data-jv-panels":"","data-motion":e.motion&&e.effects&&e.panelDuration>0||void 0,style:{"--jv-panel-ms":e.panelDuration/(e.speed*e.interactionSpeed)+"ms"}},e.panel&&Q.default.createElement(Uv,{...n}),e.diagnostics&&Q.default.createElement(Fv,{...n}),e.journal&&Q.default.createElement(Ov,{...n}))}var Ge=En(require("react"),1);function hd({runtime:n,state:e}){let{settings:t,service:i,voice:r}=e,s=(0,Ge.useRef)(null),o=br(t.voice),l=["idle","error"].includes(r.phase),c=!!i,a=n.windowsDesktop(),u=c&&!i.native,h=t.offlineAsr?"offline":t.remoteAsr?"remote":"system",d=Math.max(0,Math.min(r.micLevel??0,1));function m(){o.ask("pair",()=>{let v="";if(n.web){try{v=window.prompt("输入本人启动的本机语音服务配对码。请勿输入 API 密钥。")?.trim()??""}catch{return}if(!v)return}else s.current&&(v=s.current.value.trim(),s.current.value="");n.pair(v)})}let g=Ge.default.createElement(Ge.default.Fragment,null,Ge.default.createElement("div",{className:"jv-line"},!(u||e.pairing)&&!n.web&&Ge.default.createElement("input",{type:"password","aria-label":"本机配对码",ref:s,placeholder:"本机配对码（仅本次）",autoComplete:"off",spellCheck:!1,maxLength:48,onKeyDown:v=>v.stopPropagation()}),u||e.pairing?Ge.default.createElement("button",{type:"button",onClick:n.disconnect},u?"断开本机服务":"取消连接"):Ge.default.createElement("button",{type:"button",onClick:m},"连接本机服务")),Ge.default.createElement("p",{role:"status"},!a&&e.pairMessage||"可选。服务仅在手动配对后接收请求。请勿输入 API 密钥。",Ge.default.createElement("br",null),"当前来源　",location.origin));return Ge.default.createElement("div",{className:"jv-lab"},o.dialog,Ge.default.createElement("div",{className:"jv-line"},Ge.default.createElement("h3",null,"语音调试"),Ge.default.createElement("small",null,"VOICE   /   ",i?.native?"WINDOWS":c?"PAIRED":"STANDBY")),Ge.default.createElement("p",null,a?"启用时仅检测本机语音组件，无需配对，不会打开麦克风。":"先测试电平，再试听。"," ","仅测试电平时不会录制或转写。"),Ge.default.createElement("div",{className:"jv-line"},Ge.default.createElement("button",{type:"button",disabled:!l,onClick:n.testMic},"测试电平"),Ge.default.createElement("div",{className:"jv-gain",role:"meter","aria-label":"麦克风电平","aria-valuenow":d,"aria-valuemin":0,"aria-valuemax":1},Ge.default.createElement("i",{style:{width:Math.sqrt(d)*100+"%"}}),Ge.default.createElement("b",{style:{left:Math.sqrt(t.vadThreshold)*100+"%"}})),Ge.default.createElement("output",null,r.micLevel===void 0?"—":d.toFixed(3)," RMS"),Ge.default.createElement("button",{type:"button",disabled:l,onClick:n.stop},"停止测试")),a?Ge.default.createElement(Ge.default.Fragment,null,Ge.default.createElement("div",{className:"jv-line"},Ge.default.createElement("strong",null,"Windows 离线语音"),Ge.default.createElement("button",{type:"button",disabled:!l||e.pairing,onClick:()=>void n.checkWindows()},u?"切回 Windows 语音":"重新检测")),Ge.default.createElement("p",{role:"status"},e.pairMessage||"点击重新检测，使用内置语音通道。"),Ge.default.createElement("details",null,Ge.default.createElement("summary",null,"高级 · 自选模型和云端 API"),g)):g,c&&Ge.default.createElement("div",{className:"jv-line"},Ge.default.createElement("label",null,"识别引擎",Ge.default.createElement("select",{value:h,onChange:v=>{v.target.value==="remote"?o.ask("remoteAsr",()=>{n.snapshot().service===i&&n.patch({remoteAsr:!0})}):n.patch({offlineAsr:v.target.value==="offline",remoteAsr:!1,cloudAsr:!1})}},Ge.default.createElement("option",{value:"system"},"浏览器 Web Speech"),i.asr&&(!i.native||i.native.asr.includes(t.language))&&Ge.default.createElement("option",{value:"offline"},i.native?"Windows 离线":"本机 · "+i.asr),i.remoteAsr&&Ge.default.createElement("option",{value:"remote"},"API 云端识别"))),Ge.default.createElement("small",null,"本机合成",i.native?i.native.tts.includes(t.language)?"Windows 离线":"缺少音色":i.tts??"未配置")),Ge.default.createElement("p",null,!a&&"系统识别检查只检测 Web Speech。","在主面板点麦克风，讲话后等待静音或点勾结束转写。方块键取消。"),Ge.default.createElement("div",{"aria-live":"polite"},r.message),Ge.default.createElement("details",null,Ge.default.createElement("summary",null,"诊断日志 · 仅当前窗口"),Ge.default.createElement("ol",null,e.audioLog?.map(v=>Ge.default.createElement("li",{key:v.id},v.time,"　",_r[v.kind].join("　")))),Ge.default.createElement("button",{type:"button",onClick:n.clearAudioLog},"清空诊断日志")))}var ot=En(require("react"),1);function dd({runtime:n,state:{settings:e}}){let[t,i]=(0,ot.useState)(),[r,s]=(0,ot.useState)(""),o=Sn(e.keyProfile,n.device),[l,c]=(0,ot.useState)(!1),a=ai(o);function u(m=""){i(void 0),c(!1),s(m)}(0,ot.useEffect)(()=>{let m=()=>u();return window.addEventListener("blur",m),()=>window.removeEventListener("blur",m)},[]);function h(m,g){if(g&&rn.some(p=>p!==m&&e[p]===g))return s("此组合已用于另一项操作。");let v=Di(g,o,n.claimed);if(v)return s(v);n.patch({[m]:g}),u(g?"已设置 · "+Li[m]+"　"+pr(g,o):"已取消绑定 · "+Li[m])}function d(m){let g=ai(Sn(m,n.device));for(let v of rn)e[v]!==a[v]&&(g[v]=e[v]);if(Jh(g))return s("自定义按键和新方案冲突。请先取消冲突绑定，或恢复本组默认值。");n.patch({keyProfile:m,...g}),u("已切换方案。保留已修改或取消的绑定。")}return ot.default.createElement("section",{"aria-label":"桌面快捷键"},ot.default.createElement("div",{className:"jv-line"},ot.default.createElement("h3",{tabIndex:-1,className:"jv-hotkeys"},"快捷键"),ot.default.createElement("label",{className:"jv-line"},"按键方案",ot.default.createElement("select",{value:e.keyProfile,onChange:m=>d(m.currentTarget.value)},ot.default.createElement("option",{value:"auto"},"跟随系统 · ",Ea[n.device]),ot.default.createElement("option",{value:"windows"},"Windows"),ot.default.createElement("option",{value:"mac"},"macOS"),ot.default.createElement("option",{value:"classic"},"通用 · 旧版")))),ot.default.createElement("p",null,o==="mac"?"⌃ Control　⌥ Option　⇧ Shift　⌘ Command。":o==="windows"?"请使用左 Alt，右 Alt 可能用于输入特殊字符。":"默认使用 Alt + Shift。","仅在前台非编辑区响应。语音输入与唤醒需先启用语音。"),ot.default.createElement("div",{className:"jv-keys"},rn.map(m=>{let g=e[m],v=t===m,p=Di(g,o,n.claimed);return ot.default.createElement("div",{className:"jv-key-row",key:m},ot.default.createElement("span",null,Li[m]),ot.default.createElement("button",{type:"button","data-jv-capture":m,className:"jv-shortcut","aria-label":"设置"+Li[m]+"快捷键",title:pr(g,o,!0),"aria-pressed":v,onClick:f=>{f.isTrusted&&(f.currentTarget.focus(),v?u():(i(m),s("按组合键，Esc 取消。")))},onBlur:()=>{v&&u()},onKeyUp:f=>{f.code==="AltRight"&&c(!1)},onKeyDown:f=>{if(!v||!f.isTrusted)return;if(f.key==="Tab"){u();return}if(f.code==="AltRight"&&c(!0),Ta(f.nativeEvent)||f.repeat)return;if(f.stopPropagation(),f.key==="Escape"){f.preventDefault(),u("已取消录制。");return}if(["Meta","Control","Alt","Shift"].includes(f.key))return;if(l&&o==="windows"){s("请使用左 Alt。");return}let y=ls(f);if(!y){f.preventDefault(),s("请同时按两个修饰键和字母或数字。");return}f.preventDefault(),h(m,y)}},ot.default.createElement("kbd",{className:"jv-keycap"},v?"等待按键…":pr(g,o))),ot.default.createElement("button",{type:"button",disabled:!g,"aria-label":"取消绑定"+Li[m],onClick:()=>h(m,"")},"清除"),ot.default.createElement("button",{type:"button",disabled:g===a[m],"aria-label":"还原"+Li[m],onClick:()=>h(m,a[m])},"还原"),p&&ot.default.createElement("small",{role:"status"},p," 已暂停该项，请重新设置。"))})),ot.default.createElement("p",{role:"status"},r||"点按键位开始录制。系统或网页拦截的组合键可能无法送达，请换一组。"),ot.default.createElement("button",{type:"button",onClick:()=>{n.patch(a),u("已恢复当前方案的默认按键。")}},"恢复本组默认值"))}var Z=En(require("react"),1);var zt=En(require("react"),1);var fd={"zh-CN":["我在。","你好，随时可以开始。","已调整显示设置。","已启动模拟扫描。","扫描特效已关闭。","播报声音已恢复。"],"en-GB":["Ready.","Hello, I am ready.","Display updated.","Simulated scan started.","Scan effects are off.","Speech restored."]};var Bv=new Set(Object.values(fd).flat()),mc=12*1024*1024,pd=1024*1024;function zv(n){if(typeof n!="string"||n.length>Math.ceil(pd/3)*4||n.length%4||!/^[A-Za-z0-9+/]+={0,2}$/.test(n))throw Error();let e=atob(n);if(e.length<=44||e.length>pd||e.length%2||e.slice(0,4)!=="RIFF"||e.slice(8,16)!=="WAVEfmt "||e.slice(36,40)!=="data")throw Error();let t=Uint8Array.from(e,l=>l.charCodeAt(0)),i=new DataView(t.buffer),r=l=>i.getUint16(l,!0),s=l=>i.getUint32(l,!0),o=s(24);if(s(4)!==t.length-8||s(16)!==16||r(20)!==1||r(22)!==1||o<8e3||o>48e3||s(28)!==o*2||r(32)!==2||r(34)!==16||s(40)!==t.length-44||s(40)>o*16)throw Error();return new Blob([t],{type:"audio/wav"})}function md(n){if(n.length>mc)throw Error();let e=JSON.parse(n);if(e?.version!==1||Object.keys(e).length!==2||typeof e.clips!="object"||!e.clips||Array.isArray(e.clips))throw Error();let t=new Map;for(let[i,r]of Object.entries(e.clips)){if(!Bv.has(i))throw Error();t.set(i,zv(r))}if(!t.size)throw Error();return t}function gd({runtime:n,state:e}){let[t,i]=(0,zt.useState)(""),r=(0,zt.useRef)(null);return zt.default.createElement("div",{className:"jv-pack"},zt.default.createElement("p",null,"Piper / Coqui · 本地短应答包"),zt.default.createElement("p",null,"仅处理你手动选择的 .jvpack。限 12 MiB，仅留在内存。固定短答优先用本地录制的成品，动态文字仍交给所选语音引擎。"),zt.default.createElement("input",{hidden:!0,type:"file",accept:".jvpack",ref:r,onChange:async s=>{let o=s.currentTarget,l=o.files?.[0];if(o.value="",!(!s.nativeEvent.isTrusted||!l||!e.settings.localReply))try{if(l.size>mc||!l.name.endsWith(".jvpack"))throw Error();let c=md(await l.text());if(r.current!==o||!o.isConnected||!n.snapshot().settings.localReply)return;n.loadClips(c),i("")}catch{i("无法读取。请检查应答包格式和大小。")}}}),zt.default.createElement("div",{className:"jv-line"},zt.default.createElement("button",{type:"button",onClick:s=>{s.isTrusted&&r.current?.click()}},"选择本地应答包"),zt.default.createElement("span",null,e.clipCount," 条"),zt.default.createElement("button",{disabled:!e.clipCount,onClick:()=>{n.loadClips(new Map),i("")}},"移除应答包")),t&&zt.default.createElement("p",{role:"status"},t))}var Vv=[["hud","HUD 背景"],["bootSequence","启动自检序列"],["targeting","目标锁定与标线"],["radial","环形快捷菜单"],["bootSound","首次交互时播放开机音"],["panel","悬浮面板"],["diagnostics","独立仪表面板"],["journal","状态日志面板"],["grouped","组合拖动面板"],["ghost","闲置面板半隐"],["adaptive","空闲自动降帧"],["sound","本地提示与扫描音"],["effects","特效总开关"],["motion","动态效果"],["reactor","三维反应堆"],["grid","电路网格"],["scanlines","周期扫描线"],["particles","粒子"],["glow","光晕"],["click","点击脉冲"],["hover","悬浮流光"],["stream","流式入场"],["replyScan","回复扫描"],["simulatedMeters","模拟仪表"]],Hv={bootDuration:"开机序列 · ms",reticleSpeed:"目标锁定速度",scanEcho:"扫描残影",interference:"微弱干扰",panelDuration:"面板过渡 · ms",pitch:"中文音高",pitchEn:"英文音高",rateEn:"英文语速",pause:"中文句间停顿 · ms",pauseEn:"英文句间停顿 · ms",depth:"动态景深",ripple:"三维扰动",focusGlow:"扫描焦点",streamBoost:"回复联动",snap:"吸附距离 · px",vadThreshold:"发声阈值 · RMS",vadSilence:"静音端点 · ms",wakeSensitivity:"唤醒灵敏度",spin:"反应堆转速",drift:"粒子速度",flow:"电路流速",pulse:"光晕频率",interactionSpeed:"交互动效速度",intensity:"光晕强度",density:"粒子数量",scanSpeed:"扫描速度",opacity:"面板不透明度",speed:"动画速度",rate:"中文语速",volume:"音量"};function vd({runtime:n,state:e}){let{settings:t,voice:i,failure:r,alert:s}=e,o=br(),[l,c]=(0,Z.useState)(""),[a,u]=(0,Z.useState)(""),[h,d]=(0,Z.useState)([]),[m,g]=(0,Z.useState)(0);(0,Z.useEffect)(()=>{let y;try{t.voice&&t.tts==="system"&&(y=window.speechSynthesis)}catch{}let M=()=>d(nc(y,t.language,t.cloudTts));return M(),y?.addEventListener?.("voiceschanged",M),()=>y?.removeEventListener?.("voiceschanged",M)},[t.voice,t.language,t.cloudTts,t.tts,m]);let v=(y,M)=>{let _=y.currentTarget.closest(".jv-settings")?.querySelector(M);_?.focus({preventScroll:!0}),_?.scrollIntoView({block:"start"})},p=(y,M,_=!1)=>Z.default.createElement("label",{className:"jv-toggle",key:y},M,Z.default.createElement("input",{type:"checkbox",checked:t[y],disabled:_,onChange:T=>{let A=T.currentTarget.checked;A&&(y==="cloudTts"||y==="cloudAsr"||y==="autoRead"||y==="autoSend"||y==="bargeIn"||y==="streamRead"||y==="listenAfterBreak"||y==="localReply"||y==="pageAccess")?o.ask(y,()=>{(n.snapshot().settings.voice||y==="pageAccess"&&n.web&&n.snapshot().settings.enabled)&&n.patch({[y]:!0})}):n.patch({[y]:A})}})),f=y=>{let[M,_,T]=Aa[y];return Z.default.createElement("label",{key:y,className:"jv-slide"},Hv[y],Z.default.createElement("output",null,t[y].toFixed(["bootDuration","snap","density","vadSilence","panelDuration","pause","pauseEn"].includes(y)?0:y==="vadThreshold"?3:2)),Z.default.createElement("input",{type:"range",value:t[y],min:M,max:_,step:T,onChange:A=>n.patch({[y]:A.currentTarget.valueAsNumber})}))};return Z.default.createElement("section",{className:"jv jv-settings","data-jv-os":n.device,"aria-label":"J.A.R.V.I.S. 设置"},o.dialog,s&&Z.default.createElement("p",{role:"alert"},s," ",Z.default.createElement("button",{onClick:n.dismiss},"收起提示")),r&&Z.default.createElement("p",{role:"alert"},r," 已停用皮肤。可先选性能模式，再重新启用。"),Z.default.createElement("header",null,Z.default.createElement("div",null,Z.default.createElement("small",null,"J.A.R.V.I.S.   /   HUD · 1.5 · ",Ea[n.device]),Z.default.createElement("h2",null,n.web?"网页全息叠加":"全息界面")),p("enabled","启用皮肤")),Z.default.createElement("nav",{className:"jv-line","aria-label":"设置导航"},Z.default.createElement("button",{type:"button",onClick:y=>v(y,"[data-jv-style]")},"外观"),Z.default.createElement("button",{type:"button",onClick:y=>v(y,"[data-jv-speech]")},"语音与权限"),Z.default.createElement("button",{type:"button",onClick:y=>v(y,".jv-hotkeys")},"快捷键"),Z.default.createElement("button",{type:"button",onClick:y=>v(y,"summary")},"配置备份")),n.web&&Z.default.createElement("section",null,Z.default.createElement("div",{className:"jv-line"},Z.default.createElement("h3",null,"页面适配"),p("pageAccess","允许当前页面适配",!t.enabled)),Z.default.createElement("p",null,["chatgpt.com","chat.openai.com"].includes(location.hostname)?"ChatGPT":"通用语义标签"," · 默认仅叠加。授权后只跟踪接下来新一轮的助手消息，朗读还需单独开启。切换页面地址后请重新授权。网页结构不匹配时请手动操作。")),Z.default.createElement("section",null,Z.default.createElement("div",{className:"jv-line"},Z.default.createElement("h3",{tabIndex:-1,"data-jv-style":""},"外观与动效"),Z.default.createElement("button",{onClick:()=>n.patch(zn)},"电影模式"),Z.default.createElement("button",{onClick:()=>n.patch(mr)},"超感模式"),Z.default.createElement("button",{onClick:()=>n.patch(gr)},"性能模式")),Z.default.createElement("p",null,"电影模式降低转速与光晕，侧重阅读。超感模式增强景深和扫描残影。性能模式保留静态网格。视觉预设不会开启语音或联网。"),Z.default.createElement("div",{className:"jv-grid"},Vv.map(([y,M])=>p(y,M))),Z.default.createElement("div",{className:"jv-grid jv-ranges"},["bootDuration","reticleSpeed","scanEcho","interference","panelDuration","depth","ripple","focusGlow","streamBoost","snap","intensity","density","scanSpeed","opacity","speed","spin","drift","flow","pulse","interactionSpeed"].map(f),Z.default.createElement("label",{className:"jv-line"},"目标帧率",Z.default.createElement("select",{value:t.fps,onChange:y=>n.patch({fps:y.target.value==="30"?30:60})},Z.default.createElement("option",null,"30"),Z.default.createElement("option",null,"60")))),Z.default.createElement("p",null,"窗口失焦时暂停动效。开启自适应后，空闲时降至 12 帧。双击标题可复位单块面板，位置只保存在此浏览器。"),t.journal&&Z.default.createElement("p",null,"状态日志仅在当前窗口内存中保留最近 32 条时间与事件类型。关闭日志或切换会话会清空内容。"),Z.default.createElement("button",{onClick:n.resetLayout},"复位全部面板"),Z.default.createElement("button",{onClick:n.scan},"预览全屏扫描"),Z.default.createElement("button",{onClick:()=>n.patch({panel:!0,collapsed:!1})},"展开面板")),Z.default.createElement("section",null,Z.default.createElement("div",{className:"jv-line"},Z.default.createElement("h3",null,"本地提示音"),Z.default.createElement("label",{className:"jv-line"},"音效风格",Z.default.createElement("select",{value:t.cueStyle,onChange:y=>n.patch({cueStyle:y.target.value==="clear"?"clear":"soft"})},Z.default.createElement("option",{value:"soft"},"柔和 · Soft"),Z.default.createElement("option",{value:"clear"},"清晰 · Clear"))),Z.default.createElement("button",{disabled:!t.enabled||!t.sound,onClick:()=>n.voice.confirmTone()},"试听确认音")),Z.default.createElement("div",{className:"jv-line"},[["开机","bootTone"],["锁定","lockTone"],["指令","commandTone"],["打断","breakTone"],["扫描","scanTone"]].map(([y,M])=>Z.default.createElement("button",{key:M,type:"button",disabled:!t.enabled||!t.sound,onClick:()=>n.voice[M]()},"试听",y,"音"))),Z.default.createElement("p",null,"唤醒、扫描、执行和打断音均在本机合成。关闭「本地提示与扫描音」可单独关闭提示音。"),Z.default.createElement("div",{className:"jv-grid"},f("volume"),p("muted","静音朗读"))),Z.default.createElement("section",null,Z.default.createElement("div",{className:"jv-line"},Z.default.createElement("h3",{tabIndex:-1,"data-jv-speech":""},"语音交互"),p("voice","本次启用",!t.enabled)),Z.default.createElement("p",null,n.device==="mac"?"系统设置 → 隐私与安全性 → 麦克风。":n.device==="windows"?"设置 → 隐私和安全性 → 麦克风，允许桌面应用访问。":"请在系统隐私设置中允许麦克风访问。",n.web?"允许浏览器及当前站点访问。":"桌面版检查 DSH 的权限，WebUI 检查浏览器与站点权限。","更换音频设备后请重新开始听写。"),n.web?Z.default.createElement("p",null,"网页输入须逐条确认。请只在信任的页面使用麦克风。扩展不会请求自动发送，也不会访问网站内部接口。"):Z.default.createElement(Z.default.Fragment,null,Z.default.createElement("p",null,n.windowsDesktop()?"勾选「本次启用」即可检测 Windows 语音，无需下载附加包。下方 DSH 原生语音为另一项可选功能，自动模式可能使用云端。":"DSH 原生输入由宿主管理。请先指定 SenseVoice 本地模型，自动模式可能使用云端。皮肤不会替你开始录音。"),Z.default.createElement("button",{onClick:()=>{n.openNative()||u("请在 DSH 插件管理中查找「语音输入」。")}},"前往 DSH 原生语音")),t.voice&&Z.default.createElement(Z.default.Fragment,null,Z.default.createElement(hd,{runtime:n,state:e}),Z.default.createElement("div",{className:"jv-grid"},Z.default.createElement("label",{className:"jv-line"},"语言",Z.default.createElement("select",{value:t.language,onChange:y=>n.patch({language:y.target.value==="zh-CN"?"zh-CN":"en-GB"})},Z.default.createElement("option",{value:"zh-CN"},"中文"),Z.default.createElement("option",{value:"en-GB"},"English · UK"))),Z.default.createElement("label",{className:"jv-line"},"音源",Z.default.createElement("select",{value:t.tts,onChange:y=>{y.target.value==="offline"?n.patch({tts:"offline"}):y.target.value==="remote"?o.ask("remoteTts",()=>{n.snapshot().service===e.service&&n.patch({tts:"remote"})}):y.target.value==="bridge"?o.ask("bridge",()=>{n.hasBridge()&&n.patch({tts:"bridge"})}):n.patch({tts:"system"})}},Z.default.createElement("option",{value:"system"},"系统优选"),e.service?.tts&&(!e.service.native||e.service.native.tts.includes(t.language))&&Z.default.createElement("option",{value:"offline"},e.service.native?"Windows 离线":"本机 · "+e.service.tts),e.service?.remoteTts&&Z.default.createElement("option",{value:"remote"},"API 云端合成"),!n.web&&Z.default.createElement("option",{value:"bridge",disabled:!n.hasBridge()},"Piper / Coqui 桥接",n.hasBridge()?"":"（未接入）"))),f("wakeSensitivity"),p("noiseSuppression","麦克风降噪"),p("vad","语音端点检测"),f("vadThreshold"),f("vadSilence"),p("bargeIn","说话打断朗读"),p("listenAfterBreak","打断后本地听写",!t.bargeIn),p("localReply","本地简短应答"),p("adaptiveVolume","自动平衡语句音量"),p("autoRead","自动朗读新回复",n.web&&!t.pageAccess),p("streamRead","边生成边朗读",!t.autoRead),!n.web&&p("autoSend","跳过确认并自动发送")),t.localReply&&Z.default.createElement(gd,{runtime:n,state:e}),Z.default.createElement("div",{className:"jv-tuning"},Z.default.createElement("div",{className:"jv-line"},Z.default.createElement("h3",null,t.language==="zh-CN"?"中文 · 沉静":"English · UK"),Z.default.createElement("button",{onClick:()=>n.patch(lc)},"恢复双语预设")),Z.default.createElement("div",{className:"jv-grid jv-ranges"},t.language==="zh-CN"?["rate","pitch","pause"].map(f):["rateEn","pitchEn","pauseEn"].map(f)),Z.default.createElement("p",null,"语言切换时各自保留调校值。声音名称仅在本次启用中保留，音高与语速受所选引擎支持程度限制。自动平衡只会轻微降低较强语句的音量。"),t.tts==="system"&&Z.default.createElement("label",{className:"jv-line"},"本次系统音色",Z.default.createElement("select",{value:t.systemVoice,onChange:y=>n.patch({systemVoice:y.target.value}),style:{maxWidth:"100%"}},Z.default.createElement("option",{value:""},"自动优选本地音色"),t.systemVoice&&!h.some(y=>y.voiceURI===t.systemVoice)&&Z.default.createElement("option",{disabled:!0,value:t.systemVoice},"此前音色不可用，请刷新或重选"),h.map((y,M)=>Z.default.createElement("option",{key:M,value:y.voiceURI},y.localService?"本地":"云端"," · ",y.name," (",y.lang,")"))))),Z.default.createElement("p",null,"灵敏度越高，Web Speech 唤醒所需置信度越低，本机服务唤醒所需的音量也越低。发声阈值越高，越不易被噪音触发。端点检测在说话后持续静音时提前收音。打断后请等提示再说下一句。只在前台按次启动，失焦即停止。",n.web?"页面适配关闭时仍可控制皮肤。":"自动发送可能触发 DSH 工具操作。"),t.tts==="system"&&Z.default.createElement("div",{className:"jv-line"},Z.default.createElement("button",{type:"button",onClick:()=>g(y=>y+1)},"刷新音色"),Z.default.createElement("span",null,h.some(y=>y.localService)?"本地音色可用":"暂无匹配的本地音色，请检查系统语音包。")),Z.default.createElement("button",{type:"button",onClick:()=>void n.voice.checkLocal()},n.windowsDesktop()?"检测 Web Speech":"检查本地识别"),Z.default.createElement("button",{disabled:t.muted||e.pairing,onClick:()=>n.voice.preview()},"试听"),Z.default.createElement("button",{disabled:e.pairing,onClick:()=>n.voice.report()},"模拟状态汇报"),Z.default.createElement("button",{onClick:n.stop},"停止"),!t.offlineAsr&&Z.default.createElement("button",{onClick:()=>o.ask("install",()=>void n.voice.installLanguage())},"准备本地语言包（可能联网）"),Z.default.createElement("p",{role:"status"},i.message),Z.default.createElement("div",{className:"jv-risk"},Z.default.createElement("b",null,"浏览器云端权限 · 仅本次"),Z.default.createElement("p",null,"默认只使用本地语音。授权后浏览器可能传出音频或文本。自动优选只使用本地音色，授权后还需手选云端音色。唤醒始终限本地。刷新后授权失效。"),Z.default.createElement("div",{className:"jv-grid"},p("cloudAsr","允许云端识别",t.remoteAsr||t.offlineAsr),p("cloudTts","允许云端播报",t.tts!=="system"))))),Z.default.createElement(dd,{runtime:n,state:e}),Z.default.createElement("section",null,Z.default.createElement("details",null,Z.default.createElement("summary",null,"本机配置备份与恢复"),Z.default.createElement("p",null,"可把下方偏好 JSON 保存到 private/preferences.local.json。恢复时仅粘贴普通偏好。不要填写密钥、路径或音色。权限不会导出或导入。"),Z.default.createElement("textarea",{"aria-label":"本机偏好 JSON",rows:4,maxLength:8192,spellCheck:!1,autoComplete:"off",value:l,onChange:y=>c(y.currentTarget.value)}),Z.default.createElement("button",{onClick:()=>c(vr(t,n.device))},"显示当前配置"),Z.default.createElement("button",{onClick:()=>{try{let y=JSON.parse(l);if(!y||typeof y!="object"||Array.isArray(y)||!Object.keys(JSON.parse(vr(t,n.device))).some(M=>Object.hasOwn(y,M)))throw Error();n.patch(yr(l,n.device)),c(""),u("已导入本机偏好，语音授权已关闭。")}catch{u("配置格式无效，未进行更改。")}}},"应用并关闭语音")),Z.default.createElement("p",{role:"status"},a),Z.default.createElement("button",{onClick:()=>{c(""),n.reset(),u("已清除本地偏好并关闭语音。")}},"清除偏好并恢复默认值")))}var Gv='[data-conversation-content][data-conversation-variant="main"]',Wv='[data-chat-flow] [data-chat-flow-kind="assistant-step"] div[data-streaming="true"]',yd="p,li,h1,h2,h3,h4,h5,h6",gc='[hidden],[inert],[aria-hidden="true"],[contenteditable="true"],[role="button"],button,form,details,pre,[data-conversation-variant="embedded"],[data-chat-group-part="reasoning"],[data-turn-process-hidden],[data-turn-process-inline],[data-variant="think"],[data-markdown-variant="compact"],[data-reasoning],[data-tool],[data-message-author-role="tool"],[data-role="tool"],[data-message-role="tool"],[data-message-author-role="user"],[data-message-role="user"],[data-role="user"]';function jv(n,e,t,i,r,s,o){let l=Math.min(2,e.streamBoost),c="linear-gradient(90deg, transparent, rgba(0,232,255,"+.13*l+") 55%, rgba(156,247,255,"+.46*l+") 90%, transparent)",u="radial-gradient(ellipse at 72% 50%, rgba(0,220,255,"+(e.glow?Math.min(.18,.078*l*e.intensity):0)+"), transparent 75%)",h=Math.min(t,Math.max(70,t*.52)),d=Math.max(.15,e.interactionSpeed*e.speed),m=[];for(let g=0;g<s;g++){let v=r+(g+.64)*i;for(let p of[0,1]){let f=p?t:-h*1.5;m.push({offset:(g+p)/s,backgroundImage:c+", "+u,backgroundRepeat:"no-repeat",backgroundOrigin:"border-box",backgroundSize:h+"px 1px, "+h*1.5+"px "+i+"px",backgroundPosition:f+"px "+Math.round(v)+"px, "+(f-h*.45)+"px "+(v-i/2)+"px"})}}return n.animate(m,{id:"jarvis-line-entrance",duration:Math.min(1900,Math.max(180,Math.min(1350,480*s)/d)),delay:Math.min(240,o*78/d),easing:"linear"})}function qv(n,e){let t=matchMedia("(prefers-reduced-motion: reduce), (forced-colors: active)"),i=new Map,r=new Set,s=new WeakMap,o,l,c,a=0,u=!1,h=!1;function d(_){return!u&&!document.hidden&&document.hasFocus()&&!t.matches&&_.enabled&&_.effects&&_.motion&&_.stream&&_.hud&&_.streamBoost>0}function m(_){let T=i.get(_);T&&(T.onfinish=null,i.delete(_),T.cancel())}function g(){l?.disconnect(),c?.disconnect(),l=c=o=void 0,window.removeEventListener("blur",g),document.removeEventListener("visibilitychange",g),t.removeEventListener("change",g),a&&cancelAnimationFrame(a),a=0,h=!1;for(let _ of i.keys())m(_);r.clear(),s=new WeakMap}function v({root:_,selector:T,direct:A}){let C=new Set,I=_.querySelectorAll(T),S=b=>{if(b.closest(gc)||b.querySelector(yd))return;let P=C.values().next().value;C.size>=6&&P&&C.delete(P),C.add(b)};for(let b of I.length?I:A?[_]:[]){if(b.closest(gc))continue;let P=b.querySelectorAll(yd);A!==void 0&&!P.length&&!b.querySelector(gc+",code,svg,img,video")&&S(b);for(let F=Math.max(0,P.length-6);F<P.length;F++)S(P[F])}for(let b of r)C.has(b)||(c?.unobserve(b),m(b));for(let b of C)r.has(b)||c?.observe(b);r.clear();for(let b of C)r.add(b)}function p(){a=0;try{let _=n();if(!o?.root.isConnected||!d(_))return g();h&&v(o),h=!1;let T=0;for(let A of r){if(i.has(A))continue;let C=A.getBoundingClientRect();if(!A.isConnected||!C.width||!C.height)continue;let I=getComputedStyle(A);if(I.visibility!=="visible"||I.backgroundImage!=="none"||I.backgroundClip==="text")continue;let S=parseFloat(I.lineHeight)||parseFloat(I.fontSize)*1.45;if(!Number.isFinite(S)||S<=0)continue;let b=parseFloat(I.paddingTop)+parseFloat(I.borderTopWidth),P=parseFloat(I.paddingBottom)+parseFloat(I.borderBottomWidth),F=Math.max(1,Math.round((C.height-b-P)/S)),k=s.get(A);if(s.set(A,{width:C.width,rows:F}),k&&Math.abs(k.width-C.width)>1)continue;let H=Math.min(F,Math.ceil((innerHeight-C.top-b)/S)),O=Math.max(k?.rows??0,H-6,Math.floor((-C.top-b)/S));if(H<=O||C.right<=0||C.left>=innerWidth)continue;let W=jv(A,_,C.width,S,b+S*O,H-O,T++);i.set(A,W),W.onfinish=()=>{i.get(A)===W&&(i.delete(A),f())}}}catch{g()}}function f(){o&&!a&&(a=requestAnimationFrame(p))}function y(){h=!0,f()}function M(){try{if(!d(n())||!Element.prototype.animate)return g();let _=e();if(!_?.root.isConnected)return g();if(_.root===o?.root)return y();g(),o=_,c=new ResizeObserver(f),l=new MutationObserver(y),l.observe(_.root,{subtree:!0,childList:!0,attributeFilter:["data-streaming","hidden","aria-hidden","inert"]}),window.addEventListener("blur",g),document.addEventListener("visibilitychange",g),t.addEventListener("change",g),y()}catch{g()}}return{start:M,stop:g,dispose(){u=!0,g()}}}function _d(n){return qv(n,()=>{let e=document.querySelectorAll(Gv);if(e.length===1)return{root:e[0],selector:Wv}})}var Xv=new Set(["turn/start","step/start","assistant/live-chunk","assistant/message","assistant/attempt","turn/end"]),Sr=()=>{};function Ui(n){return typeof n=="object"&&n!==null}function Yv(n){if(!Ui(n)||n.interrupted===!0)return"";let e=n.message;if(!Ui(e)||e.role!=="assistant"||!Array.isArray(e.content))return"";let t=[];for(let i of e.content){if(!Ui(i)||typeof i.type=="string"&&i.type.startsWith("tool-"))return"";i.type==="text"&&typeof i.text=="string"&&t.push(i.text)}return t.join(`
`).trim()}function xd(n,e){let t=new Set,i,r=Sr,s,o=!1,l=Sr;function c(p){return!o&&i===p&&p.main()&&n.sessions.binding(p.id)===p.binding}function a(p){if(!c(p))return!1;let f=p.binding.session.getSnapshot();return f.sessionId===p.id&&f.openState==="open"&&!f.removed&&f.subagent===null}function u(p){let{session:f,eventSource:y}=p.binding,M=y.getSnapshot().revision,_=a(p),T,A,C,I=!1,S=!1,b=!1,P=!1,F=!1,k=!1,H;function O(){k=!0,H=void 0,!(!P&&!F)&&(P=F=!1,e.cancelStream?.())}function W(le){O(),A=le,C=void 0,k=!1}function $(){T=void 0,I=S=b=!1,W()}function z(le=!1){F&&(le||!e.canRead()||!e.canStream?.())&&O(),S&&(le||!e.canRead()||b&&!e.canStream?.())&&(S=b=!1,O())}l=z;function ie(){if(i!==p)return;let le=a(p);if(le!==_&&(_=le,s?.abort(),s=void 0,e.onSwitch()),!le){$(),e.status("offline");return}z();let he=f.getSnapshot();e.status(I?"streaming":he.running||he.awaitingFirstTurn||T!==void 0?"busy":"idle")}function ge(le){if(!b||typeof le.attemptId!="string"||!le.attemptId||typeof le.step!="number"||A!==void 0&&A!==le.step||(C!==void 0&&C!==le.attemptId&&W(le.step),k||H))return;A=le.step,C=le.attemptId;let he=le.chunk;if(!Ui(he))return;if(he.type==="tool-call-delta"||he.type==="block-start"&&he.blockType==="tool-call"){O();return}if(he.type==="finish"&&(!Ui(he.reason)||he.reason.kind!=="stop")){O();return}if(he.type!=="text-delta")return;let B=he.text;typeof B!="string"||!B||(P||(P=!0,e.beginStream?.()),P&&e.stream?.(B))}function q(le){let{event:he}=le,{type:B}=he;if(!Xv.has(B))return;let X=he.data;if(!(!Ui(X)||typeof X.turn!="number")){if(B==="turn/start"){$(),T=X.turn,S=e.canRead(),b=S&&!!e.stream&&!!e.finish&&!!e.cancelStream&&e.canStream?.()===!0,ie();return}if(T===X.turn){if(z(),B==="step/start")W(typeof X.step=="number"?X.step:void 0);else if(B==="assistant/attempt")W(A);else if(B==="assistant/live-chunk"||B==="assistant/message"){if(I||(I=!0,ie(),e.scan()),!S)return;if(B==="assistant/live-chunk"){le.type==="transient"&&ge(X);return}if(k||he.surfaceOp!=="append"||X.interrupted===!0||A!==void 0&&X.step!==A){O();return}H=new WeakRef(X)}else if(B==="turn/end"){let fe=S&&H&&Ui(X.reason)&&X.reason.kind==="completed"?Yv(H.deref()):"",we=P;if(fe&&(P=!1),$(),ie(),!fe)return;if(!a(p)||!e.canRead()||we&&!e.canStream?.()){we&&e.cancelStream?.();return}we?(F=!0,e.finish?.(fe)):e.read(fe)}}}}let oe=y.subscribe(()=>{if(!a(p)){$();return}let le=y.getSnapshot();if(le.revision<=M)return;le.revision!==M+1&&$(),M=le.revision;let{change:he}=le;if(he.kind==="replace"&&($(),ie()),he.kind==="append")for(let B of he.entries)q(B);if(he.kind==="settle-assistant"){if(he.attemptId&&C&&he.attemptId!==C)return;he.entry?q(he.entry):!H&&C&&O()}}),de=f.subscribe(ie);return ie(),()=>{l=Sr,oe(),de(),$()}}function h(){let p=[...t].filter(y=>y.main()),f=p.length===1?p[0]:void 0;f!==i&&(i=void 0,r(),r=Sr,s?.abort(),s=void 0,e.onSwitch(),i=f,f?r=u(f):e.status("offline"))}function d(p,f){if(o||!p)return Sr;let y=n.sessions?.binding?.(p),M=n.sessions?.retainInfo?.(p);if(!y?.eventSource||y.sessionId!==p||!M)return Sr;let _={id:p,binding:y,canPrompt:f,main:()=>(M.getSnapshot().retainedBy.mainView??0)>0,release:M.subscribe(h)};return t.add(_),h(),()=>{t.delete(_)&&(_.release(),h())}}async function m(p){let f=i;if(!f?.canPrompt||s||!p.trim())return!1;let y=new AbortController;try{if(!a(f)||e.blocked?.(f.id))return!1;s=y;let M=await f.binding.session.prompt([{type:"text",text:p}],"queue",y.signal);return!y.signal.aborted&&M.ok&&M.value?.accepted===!0}catch{return!1}finally{s===y&&(s=void 0)}}function g(){o=!0;for(let p of t)p.release();t.clear(),h()}function v(){let p=i;try{return p?.canPrompt&&a(p)&&!s&&!e.blocked?.(p.id)?p.id:void 0}catch{return}}return{bind:d,send:m,dispose:g,activeId:v,syncAccess:p=>l(p)}}var Kv="dsh-jarvis-hud";function Jv(n){let e=(v,p=n.opacity)=>"rgba("+v+","+Math.min(1,p).toFixed(3)+")",t=n.hud?"rgba(3,7,17,.075)":"#030711",i=e("5,20,36"),r=e("9,30,49",.55+n.opacity*.44),s=e("7,24,41",.96),o="#83a1b7",l="#dcf4ff",c="#00e8ff",a="#78e6fc",u="#1646619c",h="#28607d8a",d={};function m(v,p,f="--dsw-alias-"){for(let y of p.split(" "))d[f+y]=v}m(t,"bg-base"),m(i,"bg-layer-1 bg-module-platform"),m(r,"bg-layer-2 card-fill settings-card-fill button-elevated-fill button-tool-bar-fill markdown-code-block"),m("#0d2a43","bg-layer-3 card-tile-fill markdown-inline-code markdown-code-block-banner turn-trigger-bg"),m(s,"bg-overlay hovercard-bg menu-group-header-fill tooltip-bg toast-bg button-floating-fill bg-document-preview"),m("#0206119a","bg-mask-1 bg-mask-2 bg-mask-drop"),m("#08243d","bg-skeleton button-primary-dimmed"),m(l,"label-primary label-primary-bluish hovercard-label-primary toast-label tooltip-label"),m("#abc9db","label-secondary label-primary-dimmed hovercard-label-secondary menu-icon"),m(o,"label-tertiary label-caption label-dimmed hovercard-label-tertiary state-idle-primary"),m("#03101b","label-primary-foreground label-on-color label-primary-inverted brand-primary-invert"),m(c,"brand-primary brand-primary-new-colorprimary-new-color border-selected appearance-selected-border button-primary-fill button-ghost-active-border trajectory-accent"),m(a,"brand-text link button-primary-hover toast-action"),m("#a9ecff","button-contrast-fill switch-thumb"),m("#287493","border-l1"),m("#26506e","border-l2 border-l2-darkmode-thin"),m(h,"border-l3 border-l4 settings-card-stroke"),m("#125470ac","interactive-bg-active interactive-bg-hover-accent bg-multi-select appearance-selected-fill button-ghost-active-fill"),m(u,"interactive-bg-hover button-info-fill button-tool-bar-hover button-ghost-active-hover turn-trigger-bg-hover"),m("#18435c","button-info-hover button-floating-hover interactive-bg-hover-solid card-fill-hover"),m("#104564","state-business-tertiary"),m("#5fdeff","state-business-primary"),m("#ffb463","state-warn-primary state-warn-label"),m("#ff8893","state-error-primary"),m("#58ead3","state-success-primary state-done-primary"),m("#24759299","scrollbar-bg-l1 scrollbar-bg-l2"),m("#47c4e8","scrollbar-hover-l1 scrollbar-hover-l2");let g="--dsw-specific-";return m(e("4,17,33",n.opacity*.93),"sidebar-fill sidebar-glass-fill sidebar-glass-collapsed-fill",g),m("#08162899","sidebar-tint sidebar-wash-bottom sidebar-wash-top",g),m("#124865b5","sidebar-nav-item-active sidebar-glass-hover sidebar-glass-collapsed-hover bubble-highlight",g),m(c,"sidebar-nav-item-active-accent",g),m(r,"input-major login-input bubble",g),m(s,"menu selector tip",g),d["--dsw-font-family"]='ui-monospace, "SFMono-Regular", Menlo, "Cascadia Mono", Consolas, "PingFang SC", "Microsoft YaHei UI", "Microsoft YaHei", system-ui, sans-serif',d["--ds-font-family-code"]='ui-monospace, "SFMono-Regular", Menlo, "Cascadia Mono", Consolas, monospace',d["--jv-opacity"]=String(n.opacity),d["--jv-speed"]=String(n.speed*n.interactionSpeed),d["--jv-glow"]=String(n.effects&&n.glow?n.intensity:0),Object.fromEntries(Object.entries(d).map(([v,p])=>[v,{light:p,dark:p}]))}function bd(n){let e="",t;return{update(i){let r=JSON.stringify([i.enabled,i.hud,i.opacity,i.effects,i.intensity,i.glow,i.speed,i.interactionSpeed]);if(r===e)return;let s=t;t=i.enabled?n.overrideTokens(Kv,Jv(i)):void 0,s?.(),e=r},dispose(){t?.(),t=void 0,e=""}}}var Zv=["发送消息","Send message","メッセージを送信","Enviar mensaje","Envoyer le message","Nachricht senden","Отправить сообщение","Enviar mensagem"],$v=["新建会话","New session","新規セッション","Nueva sesión","Nouvelle séance","Neue Sitzung","Новая сессия","Nova sessão"],Sd=(n,e="")=>n.map(t=>'button[type="button"][aria-label="'+t+'"]'+e).join(","),Qv=Sd(Zv,'[aria-busy="false"]:not([data-sending])'),ey=Sd($v);function Md(n){if(!n.isConnected||n.closest('[hidden],[inert],[aria-hidden="true"]'))return!1;let{x:e,y:t,width:i,height:r}=n.getBoundingClientRect();if(!i||!r||e+i<=0||t+r<=0||e>=innerWidth||t>=innerHeight)return!1;let s=getComputedStyle(n);return s.visibility==="visible"&&s.opacity!=="0"&&s.pointerEvents!=="none"}function ci(n,e){let t=[...n.querySelectorAll(e)].filter(Md);return t.length===1?t[0]:void 0}function vc(n){if(!n||n.disabled||n.matches(':disabled,[aria-disabled="true"]'))return!1;let e=n.getBoundingClientRect(),t=document.elementFromPoint(e.x+e.width/2,e.y+e.height/2);return!t||!n.contains(t)?!1:(n.click(),!0)}function wd(n,e){try{if(document.hidden||!document.hasFocus()||Mn())return!1;let t=ci(document,'[data-conversation-content][data-conversation-variant="main"]'),i=t?.dataset.conversationSession;if(!t||!i||e!==void 0&&e!==i)return!1;let r=ci(t,"[data-conversation-scroll]");if(!r||r.closest("[data-conversation-content]")!==t||n==="screenshot")return!1;if(n==="model"){if(!e)return!1;let h=ci(r,"[data-composer-card]");if(!h||h.dataset.composerSession!==void 0&&h.dataset.composerSession!==i)return!1;let d=ci(h,["请选择模型","选择模型","Select model"].map(m=>'button[type="button"][aria-haspopup="menu"][aria-expanded="false"][aria-label^="'+m+'"]:not([aria-busy="true"])').join(","));return vc(d)}if(n!=="sendDraft"&&n!=="clear"){let h=r.scrollHeight-r.clientHeight;if(h<=0)return!1;let d=Math.round(r.clientHeight*.8),m={top:0,bottom:h,scrollUp:Math.max(0,r.scrollTop-d),scrollDown:Math.min(h,r.scrollTop+d)}[n];return!Number.isFinite(m)||Math.abs(r.scrollTop-m)<1?!1:(r.scrollTo({top:m,behavior:"instant"}),!0)}if(!e)return!1;let s=ci(r,"[data-composer-card]");if(!s||s.closest("[data-conversation-content]")!==t||s.dataset.composerSession!==void 0&&s.dataset.composerSession!==i)return!1;let o=ci(s,'[data-composer-input][contenteditable="true"][data-phase="plain"]');if(!o||o.matches('[aria-disabled="true"]')||s.querySelector("[data-composer-command]"))return!1;let l=ci(s,Qv);if(!l)return!1;let c=!!o.closest("[data-input-scroll]")?.querySelector("[data-composer-placeholder]");if(n==="sendDraft")return!c&&vc(l);if(!c||!l.disabled||s.querySelector("[data-composer-chip],[data-composer-quote]"))return!1;let a=ci(document,"[data-sidebar-scrollport]")?.parentElement?.parentElement;if(!a?.querySelector("[data-sidebar-toggle]"))return!1;let u=[...a.querySelectorAll(ey)].filter(h=>!h.closest("[data-window-drag],[data-sidebar-scrollport]")&&Md(h));return u.length===1&&vc(u[0])}catch{return!1}}var ty="http://127.0.0.1:17861";function Ut(n){return Object.assign(new Error(n),{name:n})}function Td(n){return n?.name==="PairingError"?"授权失败。请检查本次配对码及本机服务允许的来源。":n?.name==="TimeoutError"?"本机服务超时，请检查模型状态。":"未连接。请启动本机服务，检查来源白名单及本地网络访问权限。"}var Ed={401:"PairingError",403:"PairingError",503:"MissingModelError",504:"TimeoutError",502:"EngineError",422:"EngineError",429:"EngineError"},Hn=()=>new DOMException("Cancelled","AbortError");function Ad(n,e){let t=!1,i="",r,s=new AbortController;function o(){s.abort(),s=new AbortController,t=!1,i="",r=void 0}async function l(d,m,g){let v=t;if(g.aborted||(v?!e?.()||d.startsWith("remote/"):!i))throw Hn();let p=s.signal,f=new AbortController,y=()=>f.abort();p.addEventListener("abort",y),g.addEventListener("abort",y);let M=setTimeout(y,d==="status"?v?15e3:4500:9e4);try{let _=v?"/api/jarvis-hud/windows/"+d:ty+"/v1/"+d,T=await fetch(_,{method:"POST",mode:v?"same-origin":"cors",redirect:"error",cache:"no-store",credentials:v?"same-origin":"omit",referrerPolicy:"no-referrer",headers:v?{"Content-Type":"application/json","X-Jarvis-Voice":"1"}:{"Content-Type":"application/json",Authorization:"Bearer "+i},body:JSON.stringify(m),signal:f.signal});if(!T.ok)throw Ut(Ed[T.status]||"ServiceUnavailableError");let A=d.endsWith("tts"),C=T.headers.get("content-type")?.split(";")[0].trim(),I=A?8*1024*1024:65536;if(!T.body||C!==(A?"audio/wav":"application/json")||Number(T.headers.get("content-length"))>I)throw Ut("EngineError");let S=T.body.getReader(),b=[],P=0;for(;;){let F=await S.read();if(F.done)break;if(P+=F.value.byteLength,P>I)throw S.cancel().catch(()=>{}),Ut("EngineError");b.push(new Uint8Array(F.value))}if(f.signal.aborted)throw Hn();return new Blob(b,{type:C})}catch(_){throw g.aborted||p.aborted?Hn():f.signal.aborted?Ut("TimeoutError"):Ut([...Object.values(Ed),"ServiceUnavailableError"].includes(_?.name)?_.name:"ServiceUnavailableError")}finally{clearTimeout(M),g.removeEventListener("abort",y),p.removeEventListener("abort",y)}}async function c(){if(o(),!e?.())throw Ut("ServiceUnavailableError");t=!0;let d=s.signal;try{let m=JSON.parse(await(await l("status",{},d)).text());if(d.aborted||!e())throw Hn();let g=p=>{if(!Array.isArray(p))throw Ut("EngineError");return["zh-CN","en-GB"].filter(f=>p.includes(f))},v={asr:g(m.asr),tts:g(m.tts)};return r={asr:v.asr.length?"windows":null,tts:v.tts.length?"windows":null,native:v,remoteAsr:!1,remoteTts:!1},r}catch(m){throw d.aborted||o(),m}}async function a(d){o();let m=s.signal;if(!/^[A-Za-z0-9_-]{43}$/.test(d))throw Ut("PairingError");i=d;try{let g=JSON.parse(await(await l("status",{},m)).text());if(m.aborted)throw Hn();if(![null,"whisper.cpp","faster-whisper","sensevoice","windows"].includes(g.asr)||![null,"piper","windows"].includes(g.tts))throw Ut("EngineError");return r={asr:g.asr,tts:g.tts,remoteAsr:g.remoteAsr===!0,remoteTts:g.remoteTts===!0},r}catch(g){throw m.aborted||o(),g}}return{windows:c,pair:a,disconnect:o,recognize:d=>async(m,g,v)=>{let p=s.signal;if(!(d==="remote"?r?.remoteAsr:r?.asr)||r?.native&&!r.native.asr.includes(g))throw Ut("MissingModelError");if(m.size>1e6)throw Ut("EngineError");let f=new Uint8Array(await m.arrayBuffer()),y="";for(let _=0;_<f.length;_+=8192)y+=String.fromCharCode(...f.subarray(_,_+8192));if(p.aborted||v.aborted||!n("asr",d))throw Hn();let M=JSON.parse(await(await l(d==="remote"?"remote/asr":"asr",{audio:btoa(y),language:g},v)).text());if(v.aborted||p.aborted||!n("asr",d))throw Hn();if(typeof M.text!="string"||M.text.length>8192)throw Ut("EngineError");return{text:M.text.trim()}},speak:d=>async(m,{language:g,rate:v,signal:p})=>{if(!(d==="remote"?r?.remoteTts:r?.tts)||r?.native&&!r.native.tts.some(y=>y===g))throw Ut("MissingModelError");if(!n("tts",d)||p.aborted)throw Hn();let f=await l(d==="remote"?"remote/tts":"tts",{text:m,language:g,rate:v},p);if(p.aborted||!n("tts",d))throw Hn();return f}}}async function Cd(n){if(n.aborted||document.hidden||!document.hasFocus())throw Error();let e=await navigator.mediaDevices.getDisplayMedia({video:!0,audio:!1}),t=document.createElement("video"),i=()=>{for(let s of e.getTracks())s.stop();t.srcObject=null};n.addEventListener("abort",i,{once:!0});let r;try{if(n.aborted)throw Error();t.muted=!0,t.srcObject=e,await Promise.race([t.play(),new Promise((a,u)=>{r=setTimeout(()=>u(Error()),4e3)})]);let s=t.videoWidth,o=t.videoHeight;if(n.aborted||!s||!o||s*o>34e6)throw Error();let l=document.createElement("canvas");l.width=s,l.height=o;let c=l.getContext("2d");if(!c)throw Error();return c.drawImage(t,0,0),i(),await new Promise((a,u)=>l.toBlob(h=>h&&!n.aborted?a(h):u(Error()),"image/png"))}finally{clearTimeout(r),n.removeEventListener("abort",i),i()}}function Rd(n){let e=URL.createObjectURL(n);try{let t=document.createElement("a");t.href=e,t.download="JARVIS-"+Date.now()+".png",t.rel="noopener",t.click()}finally{setTimeout(()=>URL.revokeObjectURL(e),5e3)}}function Pd(n){let{web:e,scope:t,storage:i,layer:r}=n,s=()=>{try{return n.shortcuts?.()}catch{return}},o=Kh(s()?.platform||(e?void 0:document.documentElement.dataset.platform)),l=()=>!e&&o==="windows"&&n.windowsDesktop?.()===!0,c=Y=>Zh(s(),Y),a;try{a=yr(i.getItem(cs),o)}catch{a=yr(null,o)}let u={settings:a,voice:dn,status:"offline",scan:0,quick:!1,layoutRevision:0,clipCount:0,alert:"",journal:[],failure:""},h,d=!1,m=new Map,g=new Map,v=new Set;function p(Y){if(!d){u={...u,...Y};for(let ve of v)ve()}}let f=Ad((Y,ve)=>d||!a.enabled||!a.voice||!a.panel||document.hidden||!document.hasFocus()?!1:Y==="tts"?a.tts===ve&&!a.muted:ve==="offline"?a.offlineAsr||a.remoteAsr&&!!u.service?.asr:a.remoteAsr,l),y=0;function M(){++y,f.disconnect(),p({service:void 0,pairing:!1,pairMessage:""})}function _(){M(),Ke({offlineAsr:!1,remoteAsr:!1,...a.tts==="offline"||a.tts==="remote"?{tts:"system"}:{}})}function T(Y,ve){return{offlineAsr:Y.asr.includes(ve),remoteAsr:!1,cloudAsr:!1,cloudTts:!1,tts:Y.tts.includes(ve)?"offline":"system"}}function A(Y,ve){let{offlineAsr:E,tts:x}=T(Y,ve);if(E&&x==="offline")return"Windows 本机语音已就绪";let N=!E&&x==="system"?"识别和朗读":E?"朗读":"识别";return"Windows 缺少"+(ve==="zh-CN"?"中文":"英文")+N+"组件。请切换语言，或在 Windows 语言选项中添加语音组件后重新检测。"}async function C(){if(!l()||!a.enabled||!a.voice||d||!document.hasFocus()||document.hidden||u.pairing)return;q(),_();let Y=y;p({pairing:!0,pairMessage:"正在检测 Windows 离线语音…"});try{let ve=await f.windows();if(Y!==y||d||!a.voice)return;if(!ve.native)throw new Error("Unsupported voice provider");if(document.hidden||!document.hasFocus()){M();return}p({service:ve,pairing:!1}),Ke(T(ve.native,a.language)),P("native")}catch{if(Y!==y||d)return;p({pairing:!1,pairMessage:"Windows 语音检测失败。请从托盘完全退出并重启 DSH，再检查系统语音组件和 PowerShell 权限。"}),P("fault")}}async function I(Y){if(!a.enabled||!a.voice||d||!document.hasFocus()||document.hidden)return;_();let ve=y;p({pairing:!0,pairMessage:"正在核对本机服务…"});try{let E=await f.pair(Y);if(ve!==y||!a.voice||d)return;p({service:E,pairing:!1,pairMessage:"配对成功。状态仅表示已配置，请分别试听和听写。"}),Ke({offlineAsr:!!E.asr,cloudAsr:!1,cloudTts:!1,tts:E.tts?"offline":"system"}),P("paired")}catch(E){!d&&ve===y&&(p({pairing:!1,pairMessage:Td(E)}),P("fault"))}}let S;function b(){S?.abort(),S=void 0}function P(Y){!d&&a.enabled&&a.voice&&p({audioLog:cc(u.audioLog??[],Y).slice(0,8)}),!d&&a.enabled&&a.journal&&p({journal:cc(u.journal,Y)})}function F(){p({journal:[]})}function k(Y){d||!a.enabled||(h="graphics",p({alert:Y}),P("flat"))}function H(){d||!a.enabled||(Ke({voice:!1}),h="microphone",p({alert:"麦克风未获授权。已关闭语音，界面与键盘仍可使用。"}),P("fault"))}let O;function W(){a.enabled&&a.hud&&a.effects&&a.motion&&!document.hidden&&document.hasFocus()&&(P("scan"),p({scan:u.scan+1}),a.sound&&$.scanTone(),clearTimeout(O),a.targeting&&(O=setTimeout(()=>{d||!a.enabled||!a.hud||!a.effects||!a.motion||!a.targeting||document.hidden||!document.hasFocus()||(P("lock"),a.sound&&$.lockTone())},380/(a.speed*a.interactionSpeed))))}let $=new wa({web:e,command:ie,interrupted:()=>z.syncAccess(!0),settings:()=>a,patch:Ke,scan:W,send:Y=>a.enabled&&a.voice&&!a.collapsed&&a.panel&&(!e||a.pageAccess)&&z.send(Y),fallback:H,voiceFor:Y=>g.get(Y),localClip:Y=>a.enabled&&a.voice&&a.localReply&&!a.muted?m.get(Y):void 0,event:P,update:Y=>p({voice:Y}),pairedLocalAsr:()=>!!u.service?.asr,offlineRecognize:f.recognize("offline"),remoteRecognize:f.recognize("remote"),offlineSpeak:f.speak("offline"),remoteSpeak:f.speak("remote"),bridge:n.bridge}),z=n.connect({status:Y=>p({status:Y}),scan:()=>{a.replyScan&&W()},canRead:()=>a.enabled&&a.voice&&a.panel&&!a.collapsed&&a.autoRead&&!a.muted&&!document.hidden&&document.hasFocus()&&!Mn()&&!(e&&u.quick)&&!!t.querySelector("[data-jv-panel=console]:not([inert])"),canStream:()=>a.streamRead,beginStream:()=>$.beginStream(),stream:Y=>$.stream(Y),finish:Y=>$.finish(Y),cancelStream:()=>$.cancelStream(),read:Y=>$.reply(Y),onSwitch:()=>{$.stop(),p({pending:void 0,notice:"",journal:[],audioLog:void 0})}},()=>a,()=>Ke({...li,pageAccess:!1}));function ie(Y){if(Y==="screenshot"&&a.enabled&&a.voice&&!Mn()&&document.hasFocus()&&!document.hidden){p({pending:{kind:Y,target:location.href},notice:""});return}let ve=z.activeId();if(!ve||!a.voice||!a.enabled||e&&!a.pageAccess||!document.hasFocus()||Mn()){p({notice:e?"请先允许当前页面适配，并关闭弹窗。":"当前会话不可操作。"});return}p(Y==="sendDraft"||Y==="clear"||Y==="model"?{pending:{kind:Y,target:ve},notice:""}:{notice:n.action(Y,ve)?"":"未找到可滚动的对话区。"})}function ge(Y,ve){if(Y===u.pending&&(p({pending:void 0}),!!ve)){if(Y.kind==="screenshot"){if(d||!a.enabled||!a.voice||Y.target!==location.href||document.hidden||!document.hasFocus())return;b();let E=S=new AbortController,x=()=>!d&&!E.signal.aborted&&a.enabled&&a.voice&&Y.target===location.href;Cd(E.signal).then(N=>{x()&&(Rd(N),p({notice:"已请求在本机保存一帧。"}))}).catch(()=>{x()&&p({notice:"未截图。可用 "+(o==="mac"?"⇧⌘4":o==="windows"?"Win + Shift + S":"系统截图工具")+"。"})});return}requestAnimationFrame(()=>{d||!document.hasFocus()||document.hidden||Mn()||!a.enabled||!a.voice||e&&(!a.pageAccess||u.quick)||z.activeId()!==Y.target||p({notice:n.action(Y.kind,Y.target)?"已交给当前页面处理。":"未找到唯一且可用的原生控件，未执行。"})})}}function q(){$.stop(),z.syncAccess(!0),p({pending:void 0,notice:""})}function oe(){document.hidden&&we()}let de=!1,le=!1,he=!1;function B(){de=!0}function X(){de=!1}function fe(Y){Y.code==="AltRight"&&(he=!1)}function we(){u.pairing&&M(),clearTimeout(O),de=le=he=!1,ne(),q()}function Se(Y){if(!(d||!a.enabled)){a={...a,...li,enabled:!1,pageAccess:!1,tts:"system"},M(),b(),g.clear(),m.clear(),ne(),$.sync(),z.syncAccess(!0),r.dispose();try{i.setItem(cs,vr(a,o))}catch{}p({settings:a,quick:e,pending:void 0,audioLog:void 0,failure:Y,clipCount:0,alert:"",journal:[]})}}function He(){xr({},i),p({layoutRevision:u.layoutRevision+1})}function Ke(Y){if(d)return;let ve=a;a={...a,...Y};let E=u.service?.native;E&&a.language!==ve.language&&Object.assign(a,T(E,a.language)),Y.cloudAsr&&(a.offlineAsr=!1,a.remoteAsr=!1),Y.offlineAsr&&(a.cloudAsr=!1,a.remoteAsr=!1),Y.remoteAsr&&(a.cloudAsr=!1,a.offlineAsr=!1),(!u.service?.asr||E&&!E.asr.includes(a.language))&&(a.offlineAsr=!1),u.service?.remoteAsr||(a.remoteAsr=!1),(a.tts==="remote"&&!u.service?.remoteTts||a.tts==="offline"&&(!u.service?.tts||E&&!E.tts.includes(a.language)))&&(a.tts="system"),a.tts!=="system"&&(a.cloudTts=!1),Y.cloudTts!==void 0||Y.tts!==void 0?(g.clear(),a.systemVoice=""):Y.language&&Y.language!==ve.language&&(g.set(ve.language,ve.systemVoice),a.systemVoice=g.get(a.language)??""),a.enabled||(a.pageAccess=!1),e&&(a.autoSend=!1,a.pageAccess||(a.autoRead=!1),ve.pageAccess&&!a.pageAccess&&Object.assign(a,li)),a.autoRead||(a.streamRead=!1),a.bargeIn||(a.listenAfterBreak=!1),(!a.voice||!a.enabled)&&(a={...a,...li,tts:"system"}),Y.voice===!0&&(a.collapsed=!1),(Y.collapsed||!a.enabled||!a.panel)&&b(),a.voice&&!a.panel&&(Y.panel===!1?Object.assign(a,li,{tts:"system"}):a.panel=!0),a.voice||((u.service||u.pairing||u.pairMessage)&&M(),b(),g.clear()),a.localReply||m.clear(),(!a.panel||a.collapsed||!a.voice||ve.autoRead&&!a.autoRead||ve.streamRead&&!a.streamRead)&&$.stop(),z.syncAccess(),(!a.enabled||!a.effects||!a.hud||!a.motion||!a.click)&&ne(),$.sync();try{r.update(a)}catch{Se("主题接口异常，已恢复原生界面。");return}try{i.setItem(cs,vr(a,o))}catch{}p({settings:a,pairMessage:a.voice&&E?A(E,a.language):u.pairMessage,audioLog:a.voice?u.audioLog:void 0,clipCount:m.size,failure:a.enabled?"":u.failure,alert:!a.enabled||Y.voice===!0&&h==="microphone"||Y.reactor===!1&&h==="graphics"?"":u.alert,journal:!a.enabled||!a.journal?[]:u.journal,pending:a.enabled&&a.panel&&!a.collapsed&&a.voice?u.pending:void 0,notice:a.voice?u.notice:"",quick:u.quick&&(e||a.enabled&&a.panel&&!a.collapsed)}),!ve.voice&&a.voice&&l()&&C(),ve.muted!==a.muted&&P(a.muted?"mute":"unmute")}function R(Y=!1){u.pairing||!a.enabled||!a.voice||Mn()||e&&u.quick||!t.querySelector("[data-jv-panel=console]:not([inert])")||((a.collapsed||!a.panel)&&Ke({panel:!0,collapsed:!1}),q(),P("mic"),$.start(Y))}function Be(Y){if(!a.enabled||!Y.isTrusted||document.hidden||!document.hasFocus())return;Y.code==="AltRight"&&(he=!0);let ve=le;if(le=Y.key==="Dead",Y.defaultPrevented||Y.repeat||de||ve||Ta(Y)||o==="windows"&&he)return;let E=ls(Y);if(!(!E||!rn.some(x=>a[x]===E)||$h(Y.composedPath())||u.quick||u.pending||t.querySelector("dialog.jv-notice[open]")||Mn()||Di(E,Sn(a.keyProfile,o),c))){if(E===a.optionsKey){Y.preventDefault(),Ue();return}if(E===a.muteKey){Y.preventDefault(),Ke({muted:!a.muted});return}if(E===a.wakeKey&&a.voice){Y.preventDefault(),u.voice.phase==="wake"?q():R(!0);return}E===a.hudKey&&(Y.preventDefault(),Ke({hud:!a.hud})),E===a.speakKey&&a.voice&&(Y.preventDefault(),["idle","error"].includes(u.voice.phase)?R():q())}}let Ae=new Set;function Le(Y){if(!a.enabled||document.hidden||!document.hasFocus()||!a.hud||!a.effects||!a.motion||!a.click||!Y.isPrimary||Y.button!==0||matchMedia("(prefers-reduced-motion: reduce), (forced-colors: active)").matches||Ae.size>=5)return;let ve=document.createElement("div");ve.setAttribute("aria-hidden","true"),ve.style.cssText="pointer-events:none;position:fixed;z-index:30;box-sizing:border-box;width:54px;height:54px;border:1px solid #5beaff;border-radius:50%;left:"+(Y.clientX-27)+"px;top:"+(Y.clientY-27)+"px",(e?t:document.body).append(ve),Ae.add(ve);let E=ve.animate([{opacity:.86,transform:"scale(.1)"},{opacity:0,transform:"scale(1.5)"}],{duration:490/(a.speed*a.interactionSpeed),easing:"ease-out"});E.oncancel=E.onfinish=()=>{ve.remove(),Ae.delete(ve)}}function ne(){for(let Y of Ae)Y.getAnimations().forEach(ve=>ve.cancel()),Y.remove();Ae.clear()}function Oe(Y){!Y.isTrusted||!a.enabled||document.hidden||!document.hasFocus()||(window.removeEventListener("pointerdown",Oe),a.bootSequence&&a.bootSound&&a.effects&&a.hud&&$.bootTone())}function ae(){d||(clearTimeout(O),d=!0,b(),M(),window.removeEventListener("pointerdown",Oe),window.removeEventListener("blur",we),document.removeEventListener("visibilitychange",oe),window.removeEventListener("keydown",Be),window.removeEventListener("keyup",fe,!0),window.removeEventListener("compositionstart",B,!0),window.removeEventListener("compositionend",X,!0),window.removeEventListener("pagehide",we),window.removeEventListener("pointerdown",Le),ne(),v.clear(),g.clear(),m.clear(),u={...u,clipCount:0,journal:[],pending:void 0,service:void 0,audioLog:void 0,voice:dn,settings:{...a,...li,pageAccess:!1}},$.dispose(),z.dispose(),r.dispose())}try{r.update(a),window.addEventListener("pointerdown",Oe,{passive:!0}),window.addEventListener("blur",we),document.addEventListener("visibilitychange",oe),window.addEventListener("keydown",Be),window.addEventListener("keyup",fe,!0),window.addEventListener("compositionstart",B,!0),window.addEventListener("compositionend",X,!0),window.addEventListener("pagehide",we),window.addEventListener("pointerdown",Le,{passive:!0})}catch(Y){throw ae(),Y}function Ue(){q(),!n.openSettings?.()&&(!e&&(!a.panel||a.collapsed)&&Ke({panel:!0,collapsed:!1}),p({quick:!u.quick}))}return{device:o,windowsDesktop:l,checkWindows:C,claimed:c,snapshot:()=>u,subscribe(Y){return v.add(Y),()=>{v.delete(Y)}},patch:Ke,fallback:Se,loadClips(Y){d||!a.enabled||!a.voice||!a.localReply||(q(),m.clear(),m=Y,p({clipCount:m.size}))},clearJournal:F,pair:I,disconnect:_,testMic(){P("meter"),$.testMic()},clearAudioLog:()=>p({audioLog:[]}),degrade:k,dismiss:()=>p({alert:""}),resetLayout:He,voice:$,session:z,start:R,scan:W,dispose:ae,web:e,scope:t,storage:i,resolveCommand:ge,stop:q,toggleQuick:Ue,hasBridge:()=>!!n.hasBridge?.(),openNative:()=>!!n.openNative?.(),reset(){p({alert:"",journal:[]}),$.stop(),He(),Ke(yr(null,o));try{i.removeItem(cs)}catch{}}}}function Id(n){let e=Pd({web:!1,windowsDesktop:()=>window.top===window.self&&location.origin==="dsh-app://app",shortcuts:()=>n.get("shortcuts"),scope:document,layer:bd(n.theme),storage:{getItem:o=>localStorage.getItem(o),setItem:(o,l)=>localStorage.setItem(o,l),removeItem:o=>localStorage.removeItem(o)},connect:o=>xd(n,{...o,blocked:l=>n.get("conversation")?.blocks.storeFor(l).getSnapshot()!==void 0}),action:wd,bridge:async(o,l)=>{let c=n.get("jarvisLocalVoice");if(!c)throw Error("Local voice bridge unavailable");return c.synthesize(o,l)},hasBridge:()=>!!n.get("jarvisLocalVoice"),openSettings(){let o=n.get("settingsNavigation");return o?(o.open({section:"jarvis-hud"}),!0):!1},openNative(){let o=n.get("pluginNavigation");return o?(o.openBundle("@deepseek-ai/dsh-experimental-voice-input-bundle"),!0):!1}}),t=_d(()=>e.snapshot().settings),i=e.snapshot(),r=e.subscribe(()=>{let o=e.snapshot();o.status===i.status&&o.settings===i.settings||(i=o,o.status==="streaming"&&o.settings.enabled?t.start():t.stop())}),s=e.dispose;return e.dispose=()=>{r(),t.dispose(),s()},e}var Ld=`/* This sheet exists only during the enabled lifetime. No generated class names or DOM rewrites. */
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
`;var yc=`.jv {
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
.jv-lab {
  border-block: 1px solid #32728d87;
  background: linear-gradient(108deg, #0d405446, #09223624);
  padding: 16px;
  display: grid;
  gap: 12px;
  font-family: var(--jv-ui);
}
.jv-lab small,
.jv-lab output,
.jv-lab ol {
  font: 12px/1.6 var(--jv-mono);
  color: #8bd8e7;
}
.jv-lab input[type='password'] {
  font: 13px var(--jv-ui);
  margin: 0;
  flex: 1;
  min-width: 0;
  max-width: 100%;
  border: 1px solid #226583;
  border-radius: 4px;
  padding: 8px;
  background-color: #061423;
  color: #d8f8ff;
}
.jv-lab ol {
  list-style: none;
  padding: 0;
}
.jv-gain {
  position: relative;
  height: 14px;
  background: #0b3249;
  flex: 1;
  min-width: 74px;
}
.jv-gain i {
  display: block;
  background: linear-gradient(90deg, #1276aa, #69faff);
  height: 100%;
  mask-image: repeating-linear-gradient(90deg, black 0px 4px, transparent 4px 6px);
}
.jv-gain b {
  position: absolute;
  top: -3px;
  bottom: -3px;
  border-left: 1px solid #ffb461;
}
/* Instrument bezels and narrow-band highlights. Leave the text channel clear. */
.jv-panel:not(.jv-mini) {
  border-color: #27648298;
  border-top-color: #508aa6;
  border-radius: 4px 12px 4px 12px;
  background:
    linear-gradient(115deg, #10436140, transparent 38%),
    linear-gradient(180deg, #0b314436 0 40px, transparent 40px),
    rgba(3, 15, 29, calc(0.39 + 0.59 * var(--jv-opacity)));
}
.jv-panel:not(.jv-mini)::before {
  pointer-events: none;
  left: 6%;
  width: 88%;
  background: linear-gradient(
    90deg,
    #9ceaff 0 18%,
    transparent 18% 20%,
    #57aace 20% 23%,
    transparent 23% 90%,
    #f6ac65 90% 94%,
    transparent 94%
  );
  box-shadow: none;
}
.jv-panel .jv-body button.jv-dial,
.jv-orbit button {
  border: none;
  padding: 0;
  background: none;
  color: #72d4ec;
}
.jv-body .jv-dial:hover,
.jv-body .jv-dial[aria-expanded='true'] {
  color: #ffd09a;
}
.jv-panel .jv-body > div:first-child {
  gap: 4px;
  flex-wrap: wrap;
}
.jv-panel time {
  font-size: 21px;
  font-weight: 400;
  letter-spacing: 0.03em;
  color: #e0f9ff;
}
.jv-spectrum {
  display: inline-block;
  margin-right: 7px;
  width: 17px;
  height: 8px;
  background: repeating-linear-gradient(115deg, #5faec8 0 2px, transparent 2px 4px);
}
.jv-orbit {
  aspect-ratio: 1;
  position: relative;
  width: 100%;
  max-width: 226px;
  margin-inline: auto;
  color: #439abc;
  isolation: isolate;
}
.jv-orbit svg {
  width: 100%;
  height: 100%;
  position: absolute;
  inset: 0;
  pointer-events: none;
  z-index: -1;
}
.jv-orbit button {
  position: absolute;
  transform: translate(-50%, -50%);
  width: 19%;
  font-size: 12px;
  color: #c1e9f7;
}
.jv-orbit button[aria-pressed='true'] {
  color: #ffc181;
}
.jv-orbit button:hover {
  color: white;
}
.jv-orbit button.jv-center {
  display: grid;
  gap: 1px;
  top: 50%;
  left: 50%;
  width: 30%;
  height: 30%;
  border: 1px solid #257499;
  border-radius: 50%;
  background: radial-gradient(#0a324a, #061c30);
}
.jv-orbit .jv-center small {
  color: #f2b072;
  letter-spacing: 0.12em;
  font: 10px var(--jv-mono);
  align-self: end;
}
@media (prefers-reduced-motion: no-preference) {
  :is([data-jv-fx], [data-fx]) .jv-orbit svg {
    animation: jv-orbit-lock calc(0.26s / var(--jv-speed, 1)) ease-out both;
  }
  @keyframes jv-orbit-lock {
    from {
      opacity: 0.3;
      transform: scale(0.91) rotate(-12deg);
    }
  }
}
`;var ry="jarvis-hud",sy=["slots","theme","sessions"],_c=class extends dt.default.Component{state={broken:!1};static getDerivedStateFromError(){return{broken:!0}}componentDidCatch(){this.props.failure("界面组件异常，已恢复原生主题。")}render(){return this.state.broken?null:this.props.children}};function oy(n){try{ay(n)}catch{console.warn("[J.A.R.V.I.S.] Client initialization stopped. Native controls remain available.")}}function ay(n){let e=Id(n),t=[];try{let a=function(g){return function(p){let{settings:f}=c();return dt.default.createElement(_c,{key:String(f.enabled),failure:e.fallback},dt.default.createElement(g,{...p}))}},u=function(){let{settings:g,scan:v,status:p}=c();return!g.enabled||!g.hud?null:(0,Dd.createPortal)(dt.default.createElement("div",{"data-jv-back":"","aria-hidden":"true",style:{position:"fixed",inset:0,zIndex:-1,pointerEvents:"none"}},dt.default.createElement("div",{"data-jv-zone":""}),dt.default.createElement(Uh,{streaming:p==="streaming",settings:g,scan:v,onFailure:e.fallback,onDegrade:e.degrade})),document.body)},h=function(){let g=c(),{settings:v}=g;if(!v.enabled)return null;let p=v.effects&&v.motion;return dt.default.createElement(dt.default.Fragment,null,dt.default.createElement("style",{"data-jv-theme":""},Ld),dt.default.createElement("style",null,yc),dt.default.createElement("span",{hidden:!0,"data-jv-core":v.hud&&v.effects&&v.reactor||void 0,"data-jv-fx":v.effects||void 0,"data-jv-stream":p&&v.stream||void 0,"data-jv-hover":p&&v.hover||void 0}),(v.panel||v.diagnostics||v.journal)&&dt.default.createElement(ud,{runtime:e,state:g}))},d=function({sessionId:g,useAccess:v}){let{settings:{enabled:p}}=c(),f=v("session/prompt")===!0;return(0,dt.useLayoutEffect)(()=>p&&g?e.session.bind(g,f):void 0,[p,g,f]),null},m=function(){return dt.default.createElement(dt.default.Fragment,null,dt.default.createElement("style",null,yc),dt.default.createElement(vd,{runtime:e,state:c()}))};var i=a,r=u,s=h,o=d,l=m;n.effect(()=>e.dispose,"jarvis: visual and voice lifetime");let c=()=>(0,dt.useSyncExternalStore)(e.subscribe,e.snapshot);t.push(n.slots.inject("shell.overlay",function*(){let g=n.slots.spec("shell.background");g||(yield n.slots.register({name:"shell.overlay",id:"jarvis.backplane",order:-100,children:{"shell.background":{kind:"list",scope:"root"}}},a(function({renderSlot:p}){return dt.default.createElement(dt.default.Fragment,null,p("shell.background",{}))}))),!g||g.kind==="list"&&g.scope==="root"?yield n.slots.inject("shell.background",()=>n.slots.register({name:"shell.background",id:"jarvis.reactor"},a(u))):yield n.slots.register({name:"shell.overlay",id:"jarvis.fallback"},a(u)),yield n.slots.register({name:"shell.overlay",id:"jarvis.panel",order:5},a(h))})),t.push(n.slots.inject("conversation.input.overlay",()=>n.slots.register({name:"conversation.input.overlay",id:"jarvis.session"},a(d)))),t.push(n.slots.inject("settings.section",()=>n.slots.register({name:"settings.section",id:"jarvis-hud",label:"J.A.R.V.I.S.",order:55},a(m))))}catch(c){for(let a of t.reverse())try{a()}catch{}throw e.dispose(),c}}
return module.exports;}});
