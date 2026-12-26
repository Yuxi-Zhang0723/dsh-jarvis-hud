window.__ModuleLoader__.load({id:"dsh-jarvis-hud",factory:(require)=>{let __jarvisThreeMarker;const module={exports:{}};const exports=module.exports;
"use strict";var zd=Object.create;var ds=Object.defineProperty;var Vd=Object.getOwnPropertyDescriptor;var Hd=Object.getOwnPropertyNames;var Gd=Object.getPrototypeOf,Wd=Object.prototype.hasOwnProperty;var jd=(n,e)=>{for(var t in e)ds(n,t,{get:e[t],enumerable:!0})},Tc=(n,e,t,i)=>{if(e&&typeof e=="object"||typeof e=="function")for(let r of Hd(e))!Wd.call(n,r)&&r!==t&&ds(n,r,{get:()=>e[r],enumerable:!(i=Vd(e,r))||i.enumerable});return n};var wn=(n,e,t)=>(t=n!=null?zd(Gd(n)):{},Tc(e||!n||!n.__esModule?ds(t,"default",{value:n,enumerable:!0}):t,n)),qd=n=>Tc(ds({},"__esModule",{value:!0}),n);var ly={};jd(ly,{apply:()=>oy,inject:()=>sy,name:()=>ry});module.exports=qd(ly);var dt=wn(require("react"),1),Dd=require("react-dom");var It=wn(require("react"),1);var fs=[60,30,20,12],ps=class{previous;deadline=0;activeAt;step=0;pressure=0;stable=0;ceiling=0;adaptive=!1;idle=!1;get fps(){return this.idle?12:fs[this.step]}get quality(){return!this.adaptive||this.fps===this.ceiling?1:this.fps===30?.8:this.fps===20?.6:.38}pause(){this.previous=void 0,this.deadline=this.pressure=this.stable=0}activity(e){return this.activeAt=e,this.idle?(this.idle=!1,this.pause(),!0):!1}sleep(e){return Math.max(0,Math.floor(this.deadline-e-1e3/60))}tick(e,t,i=!1){(this.ceiling!==t.fps||this.adaptive!==t.adaptive)&&(this.pause(),this.ceiling=t.fps,this.adaptive=t.adaptive,this.step=fs.indexOf(t.fps),this.activeAt=e),this.activeAt??=e;let r=t.adaptive&&e-this.activeAt>=15e3;if(r!==this.idle&&(this.idle=r,this.pressure=this.stable=0),!i&&e+.75<this.deadline)return null;let s=this.previous===void 0?0:Math.max(0,e-this.previous);if(this.previous=e,t.adaptive&&!r&&!i&&s>0){let a=s>1e3/this.fps*1.4;this.pressure=Math.max(0,this.pressure+(a?2:-1)),this.stable=a?0:this.stable+s,(this.pressure>=12||this.stable>=8e3)&&(this.step=this.pressure>=12?Math.min(fs.length-1,this.step+1):Math.max(fs.indexOf(t.fps),this.step-1),this.pressure=this.stable=0)}let o=1e3/this.fps,l=i?0:Math.max(0,e-(this.deadline||e));return this.deadline=e+o-Math.min(l,o/2),Math.min(100,s)/1e3}},ms=class{time=0;spin=0;pulse=0;drift=0;flow=0;boost=0;quality=1;advance(e,t,i,r=1){e>0&&(this.quality+=(this.quality-r)*Math.expm1(-e*3));let s=e*t.speed;if(s<=0)return;let o=i?t.streamBoost:0,l=o>this.boost?5:2.5,a=(this.boost-o)*Math.expm1(-l*s),c=Math.max(0,o*s-a/l);this.boost+=a,this.time+=s,this.spin+=(s+.18*c)*t.spin,this.pulse+=(s+.25*c)*t.pulse,this.drift+=(s+.38*c)*t.drift,this.flow+=(s+.85*c)*t.flow}density(e){return Math.min(204,Math.round(e*(1+this.boost*.35)*this.quality))}energy(e){return e*(Math.sin(this.pulse*.94)+.17*Math.sin(this.pulse*2.82))*.8}disturbance(e){let t=this.pulse;return e*(.72*Math.sin(1.35*t)+.28*Math.sin(3.1*t))*(1+this.boost*.16)}};function Fa(n,e){let t=new Path2D,i=0,r=e%4===1?[...n].reverse():n;for(let[s,[o,l]]of r.entries())if(!s)t.moveTo(o,l);else{let[a,c]=r[s-1];i+=Math.hypot(o-a,l-c),t.lineTo(o,l)}return{path:t,length:i,delay:e*.61803398875%1}}function Ac(n,e,t,i,r){let{floating:s,light:o}=t,{quality:l,flow:a,boost:c}=r;n.save(),n.lineCap="round";for(let[u,{path:f,length:m,delay:g}]of e.entries()){let E=function(T,A,P,b,S=_){let I=Math.max(0,p-A),O=p-T-I;O<=0||(n.lineDashOffset=-I,n.globalAlpha=Math.min(1,b*y),n.strokeStyle=S,n.lineWidth=P,n.setLineDash([O,v]),n.stroke(f))};var h=E;let v=m*1.53+94,p=(a*(s?27:62)+g*v)%v;if(p>m||!m)continue;let y=Math.sin(p/m*Math.PI)**.58*(s?.44:.84),M=Math.min(m*.17,(s?15:37)*(1+.4*c)),_=u%7?o?"#00688c":"#18dbff":o?"#b5570c":"#ffb460";i.glow&&l>.6&&E(0,M*.67,3.6,.13*i.intensity),l>.52&&(E(.42*M,M,1,.35),E(1.12*M,1.24*M,.9,.4)),E(0,.42*M,1.2,.88),E(0,2,1.85,1,o?_:"#cefbff")}n.restore()}var wr=2*Math.PI,ys=n=>n?"#006284":"#62d5ff",vs=n=>n?"#ae5200":"#ff9522";function et(n,e,t,i=1){n.strokeStyle=t,n.lineWidth=i,n.beginPath();for(let[r,s]of e)n.lineTo(r,s);n.stroke()}function Cc(n,e){let{w:t,h:i,light:r}=e,s=[],o=ys(r),l=t/2-9,a=i/2-9;if(l<58||a<65)return s;let c=Math.min(29,t*.036);for(let h of[-1,1])for(let u of[-1,1]){n.save(),n.scale(h,u),n.translate(-l,-a);let f=Math.min(l*.67,340),m=Math.min(.28*f,76);et(n,[[0,42],[0,11],[11,0],[m,0],[m+6,6],[f,6]],o+"4d",.9),et(n,[[13,5],[m-5,5]],o+"95",1.6),et(n,[[f-26,6],[f-12,6]],vs(r)+"94",1.6);for(let g=0;g<10;g++)n.fillStyle=o+"52",n.fillRect(4,24+g*5,g%3?3:6,.8);for(let g=0;g<3;g++){let v=a*(.26+.072*g),p=1+g*4,d=[[p,v],[p,a*.57+g*5],[c+p,a*.57+g*5+c],[c+p,a*.79+g*10]];et(n,d,o+(g?"2c":"52"),.8),g===1&&(s.push(d.map(([y,M])=>[(y-l)*h,(M-a)*u])),n.strokeStyle=o+"62",n.beginPath(),n.arc(c+p,a*.79+g*10,2,0,wr),n.stroke())}n.restore()}for(let h of[-1,1])n.save(),n.scale(h,1),n.translate(-l,0),et(n,[[1,-46],[1,-19],[6,-14],[6,14],[1,19],[1,46]],o+"66"),et(n,[[10,-5],[15,0],[10,5]],vs(r)+"bc",1.5),n.restore();return s}function Rc(n,e,t,i){let{side:r}=e;if(!t.depth||r<180)return;n.save(),n.globalAlpha=Math.min(1,t.depth*(.68+i.boost*.13))*i.quality,n.scale(r/500,r/500);let s=i.spin,o=t.depth*3.5;n.translate(o*Math.sin(s*.32),o*Math.cos(s*.29)),n.rotate(-s*.025);for(let l=0;l<6;l++){n.rotate(wr/6),n.beginPath(),n.arc(266,0,1,0,wr),n.fillStyle="#93fcffbf",n.fill(),n.strokeStyle="#36cce97a",n.lineWidth=.65,n.beginPath(),n.arc(0,0,266,0,.32),n.stroke(),et(n,[[266,0],[271,4],[271,11]],"#36cce97a",.75);for(let a=0;a<5;a++){let c=a*.026+.4,h=a===0?272:268,u=Math.cos(c),f=Math.sin(c);et(n,[[u*263,f*263],[u*h,f*h]],a===0?"#ff9f45b4":"#7bdcee70")}}n.restore()}var gs=Array.from({length:256},(n,e)=>{let t=Math.sin(62.351*e+.42)*3729.65;return t-Math.floor(t)});function Xd(n,e,t,i,r,s){let{w:o,light:l,floating:a}=e,{quality:c}=i,h=ys(l),u=r.interference*c*(a?.36:1),f=a?s?.18:.06:s?.75:.22,m=l?h:"#c4edff",g=Math.floor(i.time*r.scanSpeed*12);if(n.save(),r.scanEcho>0){let v=c<.55?1:c<.76?2:3,p=(s?6:3.5)*(.75+.35*r.scanEcho);for(let d=1;d<=v;d++)n.globalAlpha=Math.min(.45,f*r.scanEcho*.64*Math.exp(-.6*d)),n.fillStyle=h,n.fillRect(0,t-d*p,o,.74)}if(n.globalAlpha=f,n.fillStyle=m,!u||c<.46)n.fillRect(0,t,o,s?1.25:.82);else{let v=Math.min(Math.ceil(o/15),Math.ceil(98*c));n.beginPath(),n.moveTo(0,t);for(let p=1;p<=v;p++){let d=o*p/v,y=.45*p-.62*i.time*r.scanSpeed,M=gs[p+g&255]-.5,_=u*(Math.sin(y)*.65+M*1.5);n.lineTo(d,t+_)}n.strokeStyle=m,n.lineWidth=s?1.25:.82,n.stroke(),n.fillStyle=h;for(let p=0;p<v*.82;p++){let d=g*7+3*p&255,y=gs[d],M=gs[d+1&255],_=gs[d+2&255];n.globalAlpha=Math.min(.4,f*u*(1-M)*.57),n.fillRect(o*y,t-3-M*(s?30:16),(1+_**6*30)*u,.85)}}n.restore()}function Yd(n,e,t,i,r,s){let{w:o,h:l,cx:a,cy:c,side:h,floating:u,light:f}=e,m=Math.sin(Math.PI*s),g=ys(f);if(n.save(),!u&&t.reactor&&t.scanEcho&&i.quality>.5){let v=Math.hypot(Math.max(a,o-a),Math.max(c,l-c)),p=h*.115+(v-h*.115)*(s*(1.55-.55*s));n.save(),n.translate(a,c),n.rotate(s*.18),n.globalAlpha=m*.21*t.scanEcho,n.lineWidth=.9,n.strokeStyle=g,n.beginPath(),n.arc(0,0,p,0,wr),n.stroke(),i.quality>.74&&(n.setLineDash([.9,5.5]),n.beginPath(),n.arc(0,0,Math.max(1,p-6),0,wr),n.stroke()),n.restore()}if(t.targeting)for(let v of[-1,1]){n.save(),n.translate(o/2+v*(o/2-13),r),n.scale(-v,1),n.globalAlpha=m*(u?.34:.9),et(n,[[0,-19],[0,-7],[7,0],[0,7],[0,19]],g,1.15),et(n,[[11,-3],[14,0],[11,3]],vs(f),1.3),n.fillStyle=g;for(let p=0;p<9;p++)n.globalAlpha*=.81,n.fillRect(0,-23-p*5,p%4?3:8,.9);n.restore()}n.restore()}function Pc(n,e,t,i,r){let{w:s,h:o,cx:l,cy:a,side:c,light:h,floating:u}=e,f=r>=0&&r<=1;if(!t.scanlines&&!f)return;let m=f?r:i.time*t.scanSpeed/8%1,g=o*(f?.19:.07),v=m*(o+g),p=ys(h),d=n.createLinearGradient(0,v-g,0,v);d.addColorStop(0,p+"00"),d.addColorStop(.78,p+(u?f?"05":"01":f?"16":"04")),d.addColorStop(1,p+(u?f?"0c":"03":f?"33":"0d")),n.fillStyle=d,n.fillRect(0,v-g,s,g),Xd(n,e,v,i,t,f),f&&Yd(n,e,t,i,v,m);let y=c*.525,M=v-a,_=!u&&t.reactor&&Math.abs(M)<y;if(!t.focusGlow||!_&&!u&&!f)return;let E=_?Math.sqrt(y*y-M*M):s/2-19,A=(!u&&t.reactor?Math.min(1,Math.abs(Math.abs(M)-y)/24):1)*Math.min(1,t.focusGlow*(f?.99:.67));for(let P of[-1,1]){if(n.save(),n.translate((_?l:s/2)+P*E,v),n.scale(P,1),t.glow&&t.intensity&&i.quality>.44){n.save(),n.scale(u?1.45:3.4,.55);let b=n.createRadialGradient(0,0,0,0,0,21);b.addColorStop(0,p+"df"),b.addColorStop(.25,p+"65"),b.addColorStop(1,p+"00"),n.globalAlpha=Math.min(1,A*t.intensity*t.focusGlow),n.fillStyle=b,n.fillRect(-21,-21,42,42),n.restore()}if(!t.targeting){n.restore();continue}if(t.scanEcho&&!u&&i.quality>.54){n.save(),n.globalAlpha=A*t.scanEcho*.23,n.strokeStyle=p,n.lineWidth=.7,n.beginPath(),n.arc(0,0,15,-Math.PI*.39,Math.PI*.39),n.stroke(),n.fillStyle=p;for(let b=0;b<5;b++)n.fillRect(17+4*b,-.65,b===0?3:1.5,1.3);n.restore()}n.globalAlpha=A,n.fillStyle=h?p:"#f1ffff",n.fillRect(-2.6,-1.1,5.2,2.2),et(n,[[3,-6],[8,-6],[11,-3],[11,3],[8,6],[3,6]],p,1.15),et(n,[[-4,-4],[-8,0],[-4,4]],vs(h),1.35),n.restore()}}function Ft(n,e,t){let i=Math.max(0,Math.min(1,(n-e)/(t-e)));return i*i*(3-2*i)}var _s=class{boot=1;acquire=1;lock=0;bearing=0;get active(){return this.boot<1||this.acquire<1}start(){this.boot=0}target(){this.acquire=0}finish(){this.boot=this.acquire=1,this.lock=0}step(e,t){if(!t.bootSequence||t.bootDuration<=0?this.boot=1:this.boot=Math.min(1,this.boot+e*1e3/t.bootDuration),!t.targeting){this.acquire=1,this.lock=0;return}this.bearing+=e*t.speed*t.reticleSpeed,this.acquire=Math.min(1,this.acquire+e*t.speed*t.interactionSpeed/.92),this.lock=Math.max(Ft(this.boot,.29,.64)*(1-Ft(this.boot,.79,1)),Ft(this.acquire,0,.2)*(1-Ft(this.acquire,.44,1)))}};var Ic=Math.PI,Oi=Ic/180,Oa="#51d8ff",xs="#cff7ff",bs="#ffad54",Lc='ui-monospace, "SFMono-Regular", Menlo, Consolas, monospace';function gt(n,e,t,i,r,s){n.strokeStyle=s,n.lineWidth=r,n.beginPath(),n.arc(0,0,e,t*Oi,(t+i)*Oi),n.stroke()}function Dc(n,e,t){let{side:i}=e;if(n.save(),n.scale(i/500,i/500),t.depth&&i>240){n.save(),n.globalAlpha=Math.min(1,.6*t.depth);for(let o of[-1,1])n.save(),n.rotate(o*.215),n.scale(1.45,.64),gt(n,232,0,360,1,"#49baff3b"),gt(n,236,5,50,.65,"#49baff40"),gt(n,236,185,50,.65,"#49baff40"),n.restore();n.restore()}let r=n.createRadialGradient(0,0,196,0,0,257);r.addColorStop(0,"#03111c00"),r.addColorStop(.27,"#092a3b8a"),r.addColorStop(.42,"#071925ba"),r.addColorStop(.75,"#0925388e"),r.addColorStop(1,"#07152400"),n.fillStyle=r,n.fillRect(-258,-258,516,516),gt(n,209,0,360,.72,"#55d6f68a"),gt(n,224,0,360,.86,"#65d9f35a"),gt(n,242,0,360,.85,"#66d5f764"),gt(n,255,0,360,.75,"#6ac0e032");for(let o=0;o<12;o++){let l=30*o;gt(n,213,l+1.4,27.2,2.1,"#2367888e"),gt(n,213,l+1.4,o%3?8.4:17.2,1.55,o%3?"#79dfff9a":"#97eeffee"),gt(n,246,l+2,26,1,"#3892b382"),gt(n,247,l+2.4,4.4,2.4,o%6===1?bs:"#42cce9af"),o%3!==0&&gt(n,248,l+20,7.5,1,"#caeaff67")}let s=i>270?1:2;for(let o=0;o<3;o++){n.beginPath();for(let l=0;l<360;l+=s){let a=l%10===0?2:l%5===0?1:0;if(o!==a)continue;let c=Math.cos(l*Oi),h=Math.sin(l*Oi),u=o===2?215:o===1?218:220.5;n.moveTo(u*c,u*h),n.lineTo(224*c,224*h)}n.strokeStyle=o===2?"#9eeeffd6":o===1?"#8bd3ef98":"#72bedb83",n.lineWidth=o===2?1.35:.82,n.stroke()}for(let o=0;o<24;o++){let l=o*15*Oi;if(o%2===0){let a=o%6===0;n.save(),n.rotate(l),et(n,[[0,-239],[0,-253],[-2.5,-256]],a?"#ffbc6bc0":"#94dfff82",1.15),a&&(et(n,[[-6,-238],[0,-229],[6,-238]],bs,1.55),et(n,[[-9,-243],[-6,-240],[6,-240],[9,-243]],"#d7f9ffe0",.9)),n.restore()}else i>315&&(n.textAlign="center",n.textBaseline="middle",n.font=(i<390?10.5:9)+"px "+Lc,n.fillStyle="#9ce9ffb0",n.fillText(String(15*o).padStart(3,"0"),Math.sin(l)*233,-Math.cos(l)*233))}n.restore()}function Kd(n,e,t,i,r){let{bearing:s,lock:o,boot:l}=r,{side:a}=e;if(a<140)return;let c=s*.35,h=185+30*(1-Ft(l,.1,.62))-32*o;n.save(),n.scale(a/500,a/500);let u=1-Ft(l,.29,.72);n.rotate(.79+u*.35+Math.sin(c)*.055*(1-o));for(let m=0;m<4;m++){n.rotate(Ic/2);let g=m%2===0?bs:"#adf2ff";if(gt(n,h,-9,18,.8,g+"7d"),gt(n,h+3,-8,6,1.3,g),gt(n,h+3,2,6,1.3,g),et(n,[[h+6,-4.5],[h-1,0],[h+6,4.5]],g,1.45),o>.02||u>.02){n.save(),n.globalAlpha=Math.max(u*.6,o);let v=72+20*(1-o);et(n,[[v+8,-7],[v,-4],[v,4],[v+8,7]],g,1.5),n.fillStyle=g,n.fillRect(v+11,-.6,16,1.2),n.fillRect(v+29,-.6,4,1.2),n.restore()}}if(n.restore(),i.quality<.46)return;let f=s*12+110*l;n.save(),n.scale(a/500,a/500);for(let m=0;m<2;m++){let g=f+180*m;if(t.glow&&t.intensity){for(let v=0;v<6;v++)n.globalAlpha=(1-v/6)*Math.min(1,t.intensity)*.55,gt(n,258,g-5*(v+1),5,1.9,Oa);n.globalAlpha=1}gt(n,258,g-2,2.5,2,xs),n.save(),n.rotate(g*Oi),et(n,[[251,0],[263,0],[266,3]],xs,1),n.restore()}n.restore()}function Zd(n,e,t,i){let{side:r}=e,{boot:s}=i,o=Ft(s,0,.78),l=1-Ft(s,.76,1);n.save(),n.scale(r/500,r/500),n.globalAlpha=l;for(let a=0;a<4;a++){let c=90*a-90,h=85*o;gt(n,252,c,85,3,"#3979a068"),gt(n,252,c,h,2.5,Oa),gt(n,252,c+h,1.2,4,xs),gt(n,144+29*o,c+83-h,h,.95,"#aff7ffc0")}t.simulatedMeters&&r>270&&e.cy<e.h*.45&&(n.textAlign="center",n.fillStyle="#031628f2",n.fillRect(-56,105,112,20),n.fillStyle=xs,n.font="11px "+Lc,n.fillText("ALIGN   "+String(Math.round(o*100)).padStart(3,"0")+"%",0,119)),n.restore()}function Nc(n,e,t,i,r){if(e.floating){if(!t.targeting||!t.reactor||e.w<330||e.h<190)return;let s=r.bearing*.65,o=e.w/2-23,l=(1-r.lock)*e.h*.14*Math.sin(s);n.save(),n.globalAlpha=.36+.34*r.lock;for(let a of[-1,1])n.save(),n.translate(a*o,a*l),n.scale(a,1),et(n,[[2,-10],[-2,-6],[-2,6],[2,10]],e.light?"#005275":Oa,1.2),n.fillStyle=e.light?"#a4571f":bs,n.fillRect(-7,-1.25,3,2.5),n.restore();n.restore();return}t.reactor&&(t.targeting&&Kd(n,e,t,i,r),r.boot<1&&Zd(n,e,t,r))}var ki=Math.PI*2;function xt(n,e,t,i=1,r=0,s=ki){n.strokeStyle=t,n.lineWidth=i,n.beginPath(),n.arc(0,0,e,r,r+s),n.stroke()}function ka(n,e){n.save();let{side:t,light:i,floating:r}=e,s=i?"#00647e":"#b8f2ff",o=i?"#004776":"#36cfff",l=i?"#874b2d":"#ffac59";n.scale(t/500,t/500),r&&(n.globalAlpha=i?.05:.085);for(let a of[41,54,84,95,99,110,146,152,169,191])xt(n,a,o+"92",.8);for(let a=0;a<12;a++){n.rotate(ki/12);let c=a%3===1?l:s;if(!r){xt(n,129,"#0a3657",27,-.17,.34),xt(n,131,"#051829",38,.18,.164),xt(n,144,"#3f728d",3,.18,.164),xt(n,120,c+"db",3,.225,.076);for(let h=0;h<3;h++)xt(n,129+h*3,c+"8b",1,.238,.048);for(let h of[.19,.335])et(n,[[111*Math.cos(h),111*Math.sin(h)],[144*Math.cos(h),144*Math.sin(h)]],o+"8e",.95)}xt(n,143,s+"b9",1.6,-.17,.34),xt(n,115,o,1.6,-.17,.34),xt(n,106,c+"de",3.2,.2,.12),xt(n,162,o+"a1",.9,-.14,.28),n.beginPath();for(let h=-7;h<=7;h++){let u=h*.023,f=Math.cos(u),m=Math.sin(u);n.moveTo(f*119,m*119),n.lineTo(f*140,m*140)}n.strokeStyle=o+"c8",n.lineWidth=1.15,n.stroke(),n.strokeStyle=s+"66",n.lineWidth=.75,n.beginPath();for(let h=-9;h<=9;h++){let u=h*.026,f=h%5===0?184:179;n.moveTo(Math.cos(u)*175,Math.sin(u)*175),n.lineTo(Math.cos(u)*f,Math.sin(u)*f)}n.stroke(),xt(n,186,c,1.2,-.052,.104)}n.restore()}function Uc(n,e,t,i){let{side:r,light:s,floating:o}=e,l=s?"#005275":"#69dfff",a=s?"#005275":"#d8f7ff",c=i.energy(t.ripple);n.save(),o&&(n.globalAlpha=s?.048:.08),n.scale(r/500,r/500),n.rotate(-i.spin*.065);for(let f=0;f<6;f++)n.rotate(ki/6),xt(n,197,l+"94",1.5,.04,.81),xt(n,197,a+"dd",2.2,.9,.038),xt(n,78,l+"74",1.1,.14,.62);n.rotate(i.spin*.28);for(let f=0;f<6;f++)n.rotate(ki/6),xt(n,63,a+"d0",2.7,.08,.64),xt(n,68,l+"bf",1,.08,.8),xt(n,63,f%3||o?l:"#ffad5e",2.7,.78,.12);let h=36+1.8*c;xt(n,h,a+"b8",1.5),n.strokeStyle=a+"88",n.lineWidth=.85;let u=i.quality>.65?8:4;for(let f=0;f<u;f++)n.beginPath(),n.ellipse(0,0,h,h*(.42+.06*Math.sin(i.pulse+2*f)),f*Math.PI/u,0,ki),n.stroke();n.restore()}function Fc(n){return Math.min(n.cx,n.w-n.cx,(n.stageWidth??n.w)*.5)-n.side*.56}function Er(n,e){return!n.floating&&e.simulatedMeters&&e.reactor&&n.cy<n.h*.45&&Fc(n)>218&&n.cy>120}function Oc(n){return{x:Math.round(n.cx-n.side*.56-Math.min(Fc(n)-30,304)),height:Math.round(Math.min(98,n.side*.226))}}function kc(n,e){let{x:t,height:i}=Oc(e);for(let r of[-1,1]){n.save(),n.translate(t-e.cx+70,r*i+10),n.scale(1,.48);let s=n.createRadialGradient(0,0,28,0,0,140);s.addColorStop(0,"#030a15ec"),s.addColorStop(.55,"#030a15c4"),s.addColorStop(1,"#030a1500"),n.fillStyle=s,n.fillRect(-140,-140,280,280),n.restore()}}var Ss='ui-monospace, "SFMono-Regular", Menlo, Consolas, monospace';function Jd(n,e,t,i){let r=i>.64?58:30;n.fillStyle="#215071";for(let s=0;s<19;s++)n.fillRect(8*s,12,1.2,1.2);n.beginPath();for(let s=0;s<=r;s++){let o=s/r,l=Math.sin(Math.PI*o)**2,a=(Math.sin(8*Math.PI*o-e*2)+.33*Math.sin(21*Math.PI*o+e))*l;n.lineTo(144*o,12-a*(8+2*t))}n.strokeStyle="#76dcff",n.lineWidth=1.02,n.stroke()}function $d(n,e,t,i){n.save(),n.translate(e,t),xt(n,4.5,i+"ac",.9),n.fillStyle=i,n.beginPath(),n.arc(0,0,1.8,0,ki),n.fill(),n.restore()}function Bc(n,e,t,i){let{time:r,boost:s,quality:o}=t,{cx:l,cy:a,side:c}=e,{bearing:h,lock:u,boot:f}=i,{x:m,height:g}=Oc(e),v=.911+.026*Math.sin(r*.48)+.012*s,p="#9ce6ff",d="#ffb566";n.save(),n.globalAlpha=Ft(f,.21,.79),n.translate(m,Math.round(a));let y=c*.513,M=i.lock>.5?d:p;for(let E of[-1,1]){let T=(.345+.045*Math.sin(.52*h+E))*(1-.12*u),A=l-m-y*Math.cos(T),P=E*y*Math.sin(T),b=E*g,S=A-Math.min(38,(A-156)*.53);if(et(n,[[0,b],[S-Math.abs(b-P),b],[S,P],[A-5,P]],"#79d8fa80",.8),n.fillStyle=E<0?d:p,n.fillRect(0,b-1.1,18,2.2),n.fillRect(20,b-1.1,4,2.2),o>.52){let I=(r*.34+(E<0?.35:0))%1;n.fillStyle=p,n.fillRect(S+(A-6-S)*I,P-1,2,2)}$d(n,A,P,E<0?M:d)}n.translate(0,-g),n.textAlign="left",n.fillStyle="#9ddff8",n.font="10px "+Ss,n.fillText("01   FIELD  /  SIM",0,-11),n.font="23px "+Ss,n.fillStyle="#daefff",n.fillText((v*100).toFixed(1),0,30),n.font="11px "+Ss,n.fillStyle=p,n.fillText("%",63,29);let _=21;for(let E=0;E<_;E++)n.fillStyle=E/_>v?"#2a4c60":E>16?d:"#8cddf8",n.fillRect(83+E*3,18,1.48,10);n.translate(0,g*2),n.fillStyle="#9ddff8",n.font="10px "+Ss,n.fillText("02   FLUX   /  SIM",0,-11),n.translate(0,6),Jd(n,r,s,o),n.fillStyle="#83b8d1",n.fillText("COIL  "+String(1+Math.floor(r*1.3)%12).padStart(2,"0"),0,39),n.fillStyle="#b6e8ff",n.textAlign="right",n.fillText((3.18+.086*Math.cos(r*.7)+.025*s).toFixed(2)+" MW",144,39),n.restore()}var Ms=2*Math.PI,zc="#00e8ff";function rn(n,e,t,i){n.save(),n.globalAlpha=i;let r=n.createRadialGradient(0,0,0,0,0,e);r.addColorStop(0,t),r.addColorStop(1,t+"00"),n.fillStyle=r,n.fillRect(-e,-e,e*2,e*2),n.restore()}function Hn(n){let e=Math.sin(n*733.37+33.76)*13524.91;return e-Math.floor(e)}function Qd(n,e){let{w:t,h:i,side:r}=e,s=Math.max(e.cx,t-e.cx),o=Math.max(e.cy,i-e.cy),l=Math.max(34,r/15),a=[];n.save(),n.fillStyle="#54ceff2a";for(let c=0;c<=s;c+=l)for(let h of[-1,1])if(!(c===0&&h===-1)){et(n,[[c*h,-o],[c*h,o]],"#469cce11",.7);for(let u=-Math.floor(o/l);u<=o/l;u++)n.fillRect(c*h-.65,u*l-.65,1.3,1.3)}for(let c=-Math.floor(o/l);c<=o/l;c++)et(n,[[-s,c*l],[s,c*l]],"#469cce11",.7);for(let c of[-1,1])for(let h of[-1,1])for(let u=0;u<7;u++){let f=.08+u*.117+Hn(u+4)*.028,m=r*(.515+Hn(u)*.055),g=Math.cos(f)*m,v=Math.sin(f)*m,p=Math.min(t*.13,(s-g)*.39),d=g+p*(.85+Hn(u+13)*.45),y=p*.63,M=[[c*g,h*v],[c*d,h*v],[c*(d+y),h*(v+y)],[c*s,h*(v+y)]];if(et(n,M,u%3?"#36bde318":"#36bde32e",.85),n.fillStyle="#4bd8ff77",n.fillRect(c*g-1,h*v-1,2,2),u%2===0&&a.push(M),p>46&&u%3===1){n.strokeStyle="#56dbff6b",n.beginPath(),n.arc(c*d,h*v,3.25,0,Ms),n.stroke(),n.fillStyle=u===4?"#ffa543aa":"#4cdaf390",n.fillRect(c*d-1,h*v-1,2,2);let _=d+y+16;for(let E=0;E<6;E++){let T=_+E*5;et(n,[[c*T,h*(v+y+3)],[c*(T+3),h*(v+y+7)]],"#22cbff63",.95)}}}return n.restore(),a}function ef(n,e,t){n.save();let i=n.createRadialGradient(0,0,0,0,0,e/2);i.addColorStop(0,"#26cbff00"),i.addColorStop(.31,"#26cbff00"),i.addColorStop(.49,"#26cbff24"),i.addColorStop(.6,"#1ca2ee0b"),i.addColorStop(.68,"#26cbff00"),i.addColorStop(.74,"#23d6ff11"),i.addColorStop(.86,"#26cbff00"),n.globalAlpha=Math.min(1,t),n.fillStyle=i,n.fillRect(-e/2,-e/2,e,e),n.scale(1,.095),rn(n,e*.65,"#0086ff",t*.25),n.scale(1,.18),rn(n,e*.59,"#44ffff",t*.29),n.restore()}function Vc(n,e,t,i){let{w:r,h:s,side:o}=e,l=t.effects&&t.reactor,a=t.effects&&t.glow?t.intensity:0;if(n.save(),e.floating){n.clearRect(0,0,r,s),n.translate(e.cx,e.cy);let h=t.grid?Cc(n,e):[];return l&&i&&ka(n,e),n.restore(),h.map(Fa)}n.fillStyle="#030711",n.fillRect(0,0,r,s),n.translate(e.cx,e.cy),rn(n,o*1.06,"#003761",.37),a>0&&(t.depth&&l&&(n.save(),n.scale(1.13,.72),n.translate(-o*.26,-o*.32),rn(n,o*.54,"#0188ca",a*t.depth*.14),n.translate(o*.56,o*.64),rn(n,o*.33,"#ec8228",a*t.depth*.065),n.restore()),rn(n,o*.77,"#006498",a*.2),l&&(rn(n,o*.42,"#00b4ea",a*.18),rn(n,o*.15,zc,a*.56),rn(n,o*.08,"#b6ffff",Math.min(1,a*.88)),ef(n,o,a)));let c=t.grid?Qd(n,e):[];if(l&&Er(e,t)&&kc(n,e),l&&Dc(n,e,t),l&&i&&ka(n,e),t.effects&&t.scanlines){n.fillStyle="#4aaee409";for(let h=-e.cy;h<s-e.cy;h+=4)n.fillRect(-e.cx,h,r,1)}return n.restore(),c.map(Fa)}var tf=Array.from({length:204},(n,e)=>({x:Hn(e),y:Hn(e+180),speed:Hn(e+390),size:Hn(e+530),z:Hn(e+810)-.5}));function Hc(n,e,t,i,r,s,o,l){let{boost:a,quality:c}=r,{w:h,h:u,floating:f,light:m}=e;if(n.clearRect(0,0,h,u),n.save(),n.translate(e.cx,e.cy),t.reactor&&o&&Uc(n,e,t,r),!f&&t.reactor&&c>.46&&Rc(n,e,t,r),!f&&t.glow&&t.reactor&&t.intensity){let v=(.55+.42*Math.sin(r.pulse*1.35)+a*.12)*t.intensity;if(n.globalCompositeOperation="lighter",rn(n,e.side*(.145+.005*r.disturbance(t.ripple)),"#71ceff",v*.22),c>.58){let p=r.energy(t.ripple);rn(n,e.side*(.077+.005*p),"#dbf7ff",v*.19)}if(t.ripple&&t.pulse){let p=r.pulse*.35%1;n.beginPath(),n.strokeStyle="#91fbff",n.globalAlpha=.15*t.ripple*Math.sin(Math.PI*p)*t.intensity,n.arc(0,0,(.065+p*.2)*e.side,0,Ms),n.stroke(),n.globalAlpha=1}n.globalCompositeOperation="source-over"}if(t.particles){let v=r.density(t.density),p=r.drift;n.fillStyle=m?"#005975":"#92eaff";for(let d=0;d<v;d++){let y=tf[d],M=1+t.depth*y.z*.65,_=(4+11*y.speed)*M,E=Math.sin(p*.2+d)*12*M,T=f?(d%2?1:-1)*(h/2-6-y.x*Math.min(68,h*.085)-E*.18):y.x*h-e.cx+E,A=(1-(y.y+p*_/u)%1)*u-e.cy,P=(.48+y.size*.88)*M,b=(.38+Math.sin(p*y.speed*2+d)*.23)*(f?.52:1);if(n.globalAlpha=b,n.beginPath(),n.arc(T,A,P,0,Ms),n.fill(),t.glow&&c>.5&&(n.globalAlpha*=.14*t.intensity,n.beginPath(),n.arc(T,A,P*(2.65+Math.abs(1-M)*2.2),0,Ms),n.fill(),c>.75&&t.drift&&y.speed>.65&&M>1)){let S=_*(.27+a*.18);et(n,[[T,A],[T-.7*Math.cos(p*.2+d),A+S]],m?"#005975":zc,1.2)}}n.globalAlpha=1}Ac(n,i,e,t,r),Nc(n,e,t,r,l),n.restore(),Er(e,t)&&Bc(n,e,r,l);let g=l.boot<1&&t.scanlines;Pc(n,e,t,r,s<=1?s:g?l.boot:s)}var uu=0,ml=1,hu=2;var gl=1,du=2,gn=3,Ln=0,Nt=1,Qt=2,Un=0,vi=1,Si=2,vl=3,yl=4,fu=5,Jn=100,pu=101,mu=102,gu=103,vu=104,yu=200,_u=201,xu=202,bu=203,js=204,qs=205,Su=206,Mu=207,wu=208,Eu=209,Tu=210,Au=211,Cu=212,Ru=213,Pu=214,_o=0,xo=1,bo=2,yi=3,So=4,Mo=5,wo=6,Eo=7,_l=0,Iu=1,Lu=2,Fn=0,Du=1,Nu=2,Uu=3,Fu=4,Ou=5,ku=6,Bu=7;var xl=300,Mi=301,wi=302,To=303,Ao=304,Zr=306,Xs=1e3,Zn=1001,Ys=1002,$t=1003,zu=1004;var Jr=1005;var cn=1006,Co=1007;var ii=1008;var vn=1009,bl=1010,Sl=1011,rr=1012,Ro=1013,ri=1014,yn=1015,sr=1016,Po=1017,Io=1018,or=1020,Ml=35902,wl=35899,El=1021,Tl=1022,en=1023,$i=1026,ar=1027,Al=1028,Lo=1029,Cl=1030,Do=1031;var No=1033,$r=33776,Qr=33777,es=33778,ts=33779,Uo=35840,Fo=35841,Oo=35842,ko=35843,Bo=36196,zo=37492,Vo=37496,Ho=37808,Go=37809,Wo=37810,jo=37811,qo=37812,Xo=37813,Yo=37814,Ko=37815,Zo=37816,Jo=37817,$o=37818,Qo=37819,ea=37820,ta=37821,na=36492,ia=36494,ra=36495,sa=36283,oa=36284,aa=36285,la=36286;var Lr=2300,Ks=2301,Ws=2302,cl=2400,ul=2401,hl=2402;var Vu=3200,Hu=3201;var Gu=0,Wu=1,On="",Wt="srgb",_i="srgb-linear",Dr="linear",tt="srgb";var gi=7680;var dl=519,ju=512,qu=513,Xu=514,Rl=515,Yu=516,Ku=517,Zu=518,Ju=519,fl=35044;var Pl="300 es",ln=2e3,Nr=2001;var Dn=class{addEventListener(e,t){this._listeners===void 0&&(this._listeners={});let i=this._listeners;i[e]===void 0&&(i[e]=[]),i[e].indexOf(t)===-1&&i[e].push(t)}hasEventListener(e,t){let i=this._listeners;return i===void 0?!1:i[e]!==void 0&&i[e].indexOf(t)!==-1}removeEventListener(e,t){let i=this._listeners;if(i===void 0)return;let r=i[e];if(r!==void 0){let s=r.indexOf(t);s!==-1&&r.splice(s,1)}}dispatchEvent(e){let t=this._listeners;if(t===void 0)return;let i=t[e.type];if(i!==void 0){e.target=this;let r=i.slice(0);for(let s=0,o=r.length;s<o;s++)r[s].call(this,e);e.target=null}}},Tt=["00","01","02","03","04","05","06","07","08","09","0a","0b","0c","0d","0e","0f","10","11","12","13","14","15","16","17","18","19","1a","1b","1c","1d","1e","1f","20","21","22","23","24","25","26","27","28","29","2a","2b","2c","2d","2e","2f","30","31","32","33","34","35","36","37","38","39","3a","3b","3c","3d","3e","3f","40","41","42","43","44","45","46","47","48","49","4a","4b","4c","4d","4e","4f","50","51","52","53","54","55","56","57","58","59","5a","5b","5c","5d","5e","5f","60","61","62","63","64","65","66","67","68","69","6a","6b","6c","6d","6e","6f","70","71","72","73","74","75","76","77","78","79","7a","7b","7c","7d","7e","7f","80","81","82","83","84","85","86","87","88","89","8a","8b","8c","8d","8e","8f","90","91","92","93","94","95","96","97","98","99","9a","9b","9c","9d","9e","9f","a0","a1","a2","a3","a4","a5","a6","a7","a8","a9","aa","ab","ac","ad","ae","af","b0","b1","b2","b3","b4","b5","b6","b7","b8","b9","ba","bb","bc","bd","be","bf","c0","c1","c2","c3","c4","c5","c6","c7","c8","c9","ca","cb","cc","cd","ce","cf","d0","d1","d2","d3","d4","d5","d6","d7","d8","d9","da","db","dc","dd","de","df","e0","e1","e2","e3","e4","e5","e6","e7","e8","e9","ea","eb","ec","ed","ee","ef","f0","f1","f2","f3","f4","f5","f6","f7","f8","f9","fa","fb","fc","fd","fe","ff"];var Ba=Math.PI/180,Zs=180/Math.PI;function ns(){let n=Math.random()*4294967295|0,e=Math.random()*4294967295|0,t=Math.random()*4294967295|0,i=Math.random()*4294967295|0;return(Tt[n&255]+Tt[n>>8&255]+Tt[n>>16&255]+Tt[n>>24&255]+"-"+Tt[e&255]+Tt[e>>8&255]+"-"+Tt[e>>16&15|64]+Tt[e>>24&255]+"-"+Tt[t&63|128]+Tt[t>>8&255]+"-"+Tt[t>>16&255]+Tt[t>>24&255]+Tt[i&255]+Tt[i>>8&255]+Tt[i>>16&255]+Tt[i>>24&255]).toLowerCase()}function Xe(n,e,t){return Math.max(e,Math.min(t,n))}function nf(n,e){return(n%e+e)%e}function za(n,e,t){return(1-t)*n+t*e}function Tr(n,e){switch(e.constructor){case Float32Array:return n;case Uint32Array:return n/4294967295;case Uint16Array:return n/65535;case Uint8Array:return n/255;case Int32Array:return Math.max(n/2147483647,-1);case Int16Array:return Math.max(n/32767,-1);case Int8Array:return Math.max(n/127,-1);default:throw new Error("Invalid component type.")}}function Ot(n,e){switch(e.constructor){case Float32Array:return n;case Uint32Array:return Math.round(n*4294967295);case Uint16Array:return Math.round(n*65535);case Uint8Array:return Math.round(n*255);case Int32Array:return Math.round(n*2147483647);case Int16Array:return Math.round(n*32767);case Int8Array:return Math.round(n*127);default:throw new Error("Invalid component type.")}}var nt=class n{constructor(e=0,t=0){n.prototype.isVector2=!0,this.x=e,this.y=t}get width(){return this.x}set width(e){this.x=e}get height(){return this.y}set height(e){this.y=e}set(e,t){return this.x=e,this.y=t,this}setScalar(e){return this.x=e,this.y=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setComponent(e,t){switch(e){case 0:this.x=t;break;case 1:this.y=t;break;default:throw new Error("index is out of range: "+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;default:throw new Error("index is out of range: "+e)}}clone(){return new this.constructor(this.x,this.y)}copy(e){return this.x=e.x,this.y=e.y,this}add(e){return this.x+=e.x,this.y+=e.y,this}addScalar(e){return this.x+=e,this.y+=e,this}addVectors(e,t){return this.x=e.x+t.x,this.y=e.y+t.y,this}addScaledVector(e,t){return this.x+=e.x*t,this.y+=e.y*t,this}sub(e){return this.x-=e.x,this.y-=e.y,this}subScalar(e){return this.x-=e,this.y-=e,this}subVectors(e,t){return this.x=e.x-t.x,this.y=e.y-t.y,this}multiply(e){return this.x*=e.x,this.y*=e.y,this}multiplyScalar(e){return this.x*=e,this.y*=e,this}divide(e){return this.x/=e.x,this.y/=e.y,this}divideScalar(e){return this.multiplyScalar(1/e)}applyMatrix3(e){let t=this.x,i=this.y,r=e.elements;return this.x=r[0]*t+r[3]*i+r[6],this.y=r[1]*t+r[4]*i+r[7],this}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this}clamp(e,t){return this.x=Xe(this.x,e.x,t.x),this.y=Xe(this.y,e.y,t.y),this}clampScalar(e,t){return this.x=Xe(this.x,e,t),this.y=Xe(this.y,e,t),this}clampLength(e,t){let i=this.length();return this.divideScalar(i||1).multiplyScalar(Xe(i,e,t))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this}negate(){return this.x=-this.x,this.y=-this.y,this}dot(e){return this.x*e.x+this.y*e.y}cross(e){return this.x*e.y-this.y*e.x}lengthSq(){return this.x*this.x+this.y*this.y}length(){return Math.sqrt(this.x*this.x+this.y*this.y)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)}normalize(){return this.divideScalar(this.length()||1)}angle(){return Math.atan2(-this.y,-this.x)+Math.PI}angleTo(e){let t=Math.sqrt(this.lengthSq()*e.lengthSq());if(t===0)return Math.PI/2;let i=this.dot(e)/t;return Math.acos(Xe(i,-1,1))}distanceTo(e){return Math.sqrt(this.distanceToSquared(e))}distanceToSquared(e){let t=this.x-e.x,i=this.y-e.y;return t*t+i*i}manhattanDistanceTo(e){return Math.abs(this.x-e.x)+Math.abs(this.y-e.y)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,t){return this.x+=(e.x-this.x)*t,this.y+=(e.y-this.y)*t,this}lerpVectors(e,t,i){return this.x=e.x+(t.x-e.x)*i,this.y=e.y+(t.y-e.y)*i,this}equals(e){return e.x===this.x&&e.y===this.y}fromArray(e,t=0){return this.x=e[t],this.y=e[t+1],this}toArray(e=[],t=0){return e[t]=this.x,e[t+1]=this.y,e}fromBufferAttribute(e,t){return this.x=e.getX(t),this.y=e.getY(t),this}rotateAround(e,t){let i=Math.cos(t),r=Math.sin(t),s=this.x-e.x,o=this.y-e.y;return this.x=s*i-o*r+e.x,this.y=s*r+o*i+e.y,this}random(){return this.x=Math.random(),this.y=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y}},Nn=class{constructor(e=0,t=0,i=0,r=1){this.isQuaternion=!0,this._x=e,this._y=t,this._z=i,this._w=r}static slerpFlat(e,t,i,r,s,o,l){let a=i[r+0],c=i[r+1],h=i[r+2],u=i[r+3],f=s[o+0],m=s[o+1],g=s[o+2],v=s[o+3];if(l===0){e[t+0]=a,e[t+1]=c,e[t+2]=h,e[t+3]=u;return}if(l===1){e[t+0]=f,e[t+1]=m,e[t+2]=g,e[t+3]=v;return}if(u!==v||a!==f||c!==m||h!==g){let p=1-l,d=a*f+c*m+h*g+u*v,y=d>=0?1:-1,M=1-d*d;if(M>Number.EPSILON){let E=Math.sqrt(M),T=Math.atan2(E,d*y);p=Math.sin(p*T)/E,l=Math.sin(l*T)/E}let _=l*y;if(a=a*p+f*_,c=c*p+m*_,h=h*p+g*_,u=u*p+v*_,p===1-l){let E=1/Math.sqrt(a*a+c*c+h*h+u*u);a*=E,c*=E,h*=E,u*=E}}e[t]=a,e[t+1]=c,e[t+2]=h,e[t+3]=u}static multiplyQuaternionsFlat(e,t,i,r,s,o){let l=i[r],a=i[r+1],c=i[r+2],h=i[r+3],u=s[o],f=s[o+1],m=s[o+2],g=s[o+3];return e[t]=l*g+h*u+a*m-c*f,e[t+1]=a*g+h*f+c*u-l*m,e[t+2]=c*g+h*m+l*f-a*u,e[t+3]=h*g-l*u-a*f-c*m,e}get x(){return this._x}set x(e){this._x=e,this._onChangeCallback()}get y(){return this._y}set y(e){this._y=e,this._onChangeCallback()}get z(){return this._z}set z(e){this._z=e,this._onChangeCallback()}get w(){return this._w}set w(e){this._w=e,this._onChangeCallback()}set(e,t,i,r){return this._x=e,this._y=t,this._z=i,this._w=r,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._w)}copy(e){return this._x=e.x,this._y=e.y,this._z=e.z,this._w=e.w,this._onChangeCallback(),this}setFromEuler(e,t=!0){let i=e._x,r=e._y,s=e._z,o=e._order,l=Math.cos,a=Math.sin,c=l(i/2),h=l(r/2),u=l(s/2),f=a(i/2),m=a(r/2),g=a(s/2);switch(o){case"XYZ":this._x=f*h*u+c*m*g,this._y=c*m*u-f*h*g,this._z=c*h*g+f*m*u,this._w=c*h*u-f*m*g;break;case"YXZ":this._x=f*h*u+c*m*g,this._y=c*m*u-f*h*g,this._z=c*h*g-f*m*u,this._w=c*h*u+f*m*g;break;case"ZXY":this._x=f*h*u-c*m*g,this._y=c*m*u+f*h*g,this._z=c*h*g+f*m*u,this._w=c*h*u-f*m*g;break;case"ZYX":this._x=f*h*u-c*m*g,this._y=c*m*u+f*h*g,this._z=c*h*g-f*m*u,this._w=c*h*u+f*m*g;break;case"YZX":this._x=f*h*u+c*m*g,this._y=c*m*u+f*h*g,this._z=c*h*g-f*m*u,this._w=c*h*u-f*m*g;break;case"XZY":this._x=f*h*u-c*m*g,this._y=c*m*u-f*h*g,this._z=c*h*g+f*m*u,this._w=c*h*u+f*m*g;break;default:console.warn("THREE.Quaternion: .setFromEuler() encountered an unknown order: "+o)}return t===!0&&this._onChangeCallback(),this}setFromAxisAngle(e,t){let i=t/2,r=Math.sin(i);return this._x=e.x*r,this._y=e.y*r,this._z=e.z*r,this._w=Math.cos(i),this._onChangeCallback(),this}setFromRotationMatrix(e){let t=e.elements,i=t[0],r=t[4],s=t[8],o=t[1],l=t[5],a=t[9],c=t[2],h=t[6],u=t[10],f=i+l+u;if(f>0){let m=.5/Math.sqrt(f+1);this._w=.25/m,this._x=(h-a)*m,this._y=(s-c)*m,this._z=(o-r)*m}else if(i>l&&i>u){let m=2*Math.sqrt(1+i-l-u);this._w=(h-a)/m,this._x=.25*m,this._y=(r+o)/m,this._z=(s+c)/m}else if(l>u){let m=2*Math.sqrt(1+l-i-u);this._w=(s-c)/m,this._x=(r+o)/m,this._y=.25*m,this._z=(a+h)/m}else{let m=2*Math.sqrt(1+u-i-l);this._w=(o-r)/m,this._x=(s+c)/m,this._y=(a+h)/m,this._z=.25*m}return this._onChangeCallback(),this}setFromUnitVectors(e,t){let i=e.dot(t)+1;return i<1e-8?(i=0,Math.abs(e.x)>Math.abs(e.z)?(this._x=-e.y,this._y=e.x,this._z=0,this._w=i):(this._x=0,this._y=-e.z,this._z=e.y,this._w=i)):(this._x=e.y*t.z-e.z*t.y,this._y=e.z*t.x-e.x*t.z,this._z=e.x*t.y-e.y*t.x,this._w=i),this.normalize()}angleTo(e){return 2*Math.acos(Math.abs(Xe(this.dot(e),-1,1)))}rotateTowards(e,t){let i=this.angleTo(e);if(i===0)return this;let r=Math.min(1,t/i);return this.slerp(e,r),this}identity(){return this.set(0,0,0,1)}invert(){return this.conjugate()}conjugate(){return this._x*=-1,this._y*=-1,this._z*=-1,this._onChangeCallback(),this}dot(e){return this._x*e._x+this._y*e._y+this._z*e._z+this._w*e._w}lengthSq(){return this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w}length(){return Math.sqrt(this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w)}normalize(){let e=this.length();return e===0?(this._x=0,this._y=0,this._z=0,this._w=1):(e=1/e,this._x=this._x*e,this._y=this._y*e,this._z=this._z*e,this._w=this._w*e),this._onChangeCallback(),this}multiply(e){return this.multiplyQuaternions(this,e)}premultiply(e){return this.multiplyQuaternions(e,this)}multiplyQuaternions(e,t){let i=e._x,r=e._y,s=e._z,o=e._w,l=t._x,a=t._y,c=t._z,h=t._w;return this._x=i*h+o*l+r*c-s*a,this._y=r*h+o*a+s*l-i*c,this._z=s*h+o*c+i*a-r*l,this._w=o*h-i*l-r*a-s*c,this._onChangeCallback(),this}slerp(e,t){if(t===0)return this;if(t===1)return this.copy(e);let i=this._x,r=this._y,s=this._z,o=this._w,l=o*e._w+i*e._x+r*e._y+s*e._z;if(l<0?(this._w=-e._w,this._x=-e._x,this._y=-e._y,this._z=-e._z,l=-l):this.copy(e),l>=1)return this._w=o,this._x=i,this._y=r,this._z=s,this;let a=1-l*l;if(a<=Number.EPSILON){let m=1-t;return this._w=m*o+t*this._w,this._x=m*i+t*this._x,this._y=m*r+t*this._y,this._z=m*s+t*this._z,this.normalize(),this}let c=Math.sqrt(a),h=Math.atan2(c,l),u=Math.sin((1-t)*h)/c,f=Math.sin(t*h)/c;return this._w=o*u+this._w*f,this._x=i*u+this._x*f,this._y=r*u+this._y*f,this._z=s*u+this._z*f,this._onChangeCallback(),this}slerpQuaternions(e,t,i){return this.copy(e).slerp(t,i)}random(){let e=2*Math.PI*Math.random(),t=2*Math.PI*Math.random(),i=Math.random(),r=Math.sqrt(1-i),s=Math.sqrt(i);return this.set(r*Math.sin(e),r*Math.cos(e),s*Math.sin(t),s*Math.cos(t))}equals(e){return e._x===this._x&&e._y===this._y&&e._z===this._z&&e._w===this._w}fromArray(e,t=0){return this._x=e[t],this._y=e[t+1],this._z=e[t+2],this._w=e[t+3],this._onChangeCallback(),this}toArray(e=[],t=0){return e[t]=this._x,e[t+1]=this._y,e[t+2]=this._z,e[t+3]=this._w,e}fromBufferAttribute(e,t){return this._x=e.getX(t),this._y=e.getY(t),this._z=e.getZ(t),this._w=e.getW(t),this._onChangeCallback(),this}toJSON(){return this.toArray()}_onChange(e){return this._onChangeCallback=e,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._w}},H=class n{constructor(e=0,t=0,i=0){n.prototype.isVector3=!0,this.x=e,this.y=t,this.z=i}set(e,t,i){return i===void 0&&(i=this.z),this.x=e,this.y=t,this.z=i,this}setScalar(e){return this.x=e,this.y=e,this.z=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setZ(e){return this.z=e,this}setComponent(e,t){switch(e){case 0:this.x=t;break;case 1:this.y=t;break;case 2:this.z=t;break;default:throw new Error("index is out of range: "+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;case 2:return this.z;default:throw new Error("index is out of range: "+e)}}clone(){return new this.constructor(this.x,this.y,this.z)}copy(e){return this.x=e.x,this.y=e.y,this.z=e.z,this}add(e){return this.x+=e.x,this.y+=e.y,this.z+=e.z,this}addScalar(e){return this.x+=e,this.y+=e,this.z+=e,this}addVectors(e,t){return this.x=e.x+t.x,this.y=e.y+t.y,this.z=e.z+t.z,this}addScaledVector(e,t){return this.x+=e.x*t,this.y+=e.y*t,this.z+=e.z*t,this}sub(e){return this.x-=e.x,this.y-=e.y,this.z-=e.z,this}subScalar(e){return this.x-=e,this.y-=e,this.z-=e,this}subVectors(e,t){return this.x=e.x-t.x,this.y=e.y-t.y,this.z=e.z-t.z,this}multiply(e){return this.x*=e.x,this.y*=e.y,this.z*=e.z,this}multiplyScalar(e){return this.x*=e,this.y*=e,this.z*=e,this}multiplyVectors(e,t){return this.x=e.x*t.x,this.y=e.y*t.y,this.z=e.z*t.z,this}applyEuler(e){return this.applyQuaternion(Gc.setFromEuler(e))}applyAxisAngle(e,t){return this.applyQuaternion(Gc.setFromAxisAngle(e,t))}applyMatrix3(e){let t=this.x,i=this.y,r=this.z,s=e.elements;return this.x=s[0]*t+s[3]*i+s[6]*r,this.y=s[1]*t+s[4]*i+s[7]*r,this.z=s[2]*t+s[5]*i+s[8]*r,this}applyNormalMatrix(e){return this.applyMatrix3(e).normalize()}applyMatrix4(e){let t=this.x,i=this.y,r=this.z,s=e.elements,o=1/(s[3]*t+s[7]*i+s[11]*r+s[15]);return this.x=(s[0]*t+s[4]*i+s[8]*r+s[12])*o,this.y=(s[1]*t+s[5]*i+s[9]*r+s[13])*o,this.z=(s[2]*t+s[6]*i+s[10]*r+s[14])*o,this}applyQuaternion(e){let t=this.x,i=this.y,r=this.z,s=e.x,o=e.y,l=e.z,a=e.w,c=2*(o*r-l*i),h=2*(l*t-s*r),u=2*(s*i-o*t);return this.x=t+a*c+o*u-l*h,this.y=i+a*h+l*c-s*u,this.z=r+a*u+s*h-o*c,this}project(e){return this.applyMatrix4(e.matrixWorldInverse).applyMatrix4(e.projectionMatrix)}unproject(e){return this.applyMatrix4(e.projectionMatrixInverse).applyMatrix4(e.matrixWorld)}transformDirection(e){let t=this.x,i=this.y,r=this.z,s=e.elements;return this.x=s[0]*t+s[4]*i+s[8]*r,this.y=s[1]*t+s[5]*i+s[9]*r,this.z=s[2]*t+s[6]*i+s[10]*r,this.normalize()}divide(e){return this.x/=e.x,this.y/=e.y,this.z/=e.z,this}divideScalar(e){return this.multiplyScalar(1/e)}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this.z=Math.min(this.z,e.z),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this.z=Math.max(this.z,e.z),this}clamp(e,t){return this.x=Xe(this.x,e.x,t.x),this.y=Xe(this.y,e.y,t.y),this.z=Xe(this.z,e.z,t.z),this}clampScalar(e,t){return this.x=Xe(this.x,e,t),this.y=Xe(this.y,e,t),this.z=Xe(this.z,e,t),this}clampLength(e,t){let i=this.length();return this.divideScalar(i||1).multiplyScalar(Xe(i,e,t))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this}dot(e){return this.x*e.x+this.y*e.y+this.z*e.z}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)}normalize(){return this.divideScalar(this.length()||1)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,t){return this.x+=(e.x-this.x)*t,this.y+=(e.y-this.y)*t,this.z+=(e.z-this.z)*t,this}lerpVectors(e,t,i){return this.x=e.x+(t.x-e.x)*i,this.y=e.y+(t.y-e.y)*i,this.z=e.z+(t.z-e.z)*i,this}cross(e){return this.crossVectors(this,e)}crossVectors(e,t){let i=e.x,r=e.y,s=e.z,o=t.x,l=t.y,a=t.z;return this.x=r*a-s*l,this.y=s*o-i*a,this.z=i*l-r*o,this}projectOnVector(e){let t=e.lengthSq();if(t===0)return this.set(0,0,0);let i=e.dot(this)/t;return this.copy(e).multiplyScalar(i)}projectOnPlane(e){return Va.copy(this).projectOnVector(e),this.sub(Va)}reflect(e){return this.sub(Va.copy(e).multiplyScalar(2*this.dot(e)))}angleTo(e){let t=Math.sqrt(this.lengthSq()*e.lengthSq());if(t===0)return Math.PI/2;let i=this.dot(e)/t;return Math.acos(Xe(i,-1,1))}distanceTo(e){return Math.sqrt(this.distanceToSquared(e))}distanceToSquared(e){let t=this.x-e.x,i=this.y-e.y,r=this.z-e.z;return t*t+i*i+r*r}manhattanDistanceTo(e){return Math.abs(this.x-e.x)+Math.abs(this.y-e.y)+Math.abs(this.z-e.z)}setFromSpherical(e){return this.setFromSphericalCoords(e.radius,e.phi,e.theta)}setFromSphericalCoords(e,t,i){let r=Math.sin(t)*e;return this.x=r*Math.sin(i),this.y=Math.cos(t)*e,this.z=r*Math.cos(i),this}setFromCylindrical(e){return this.setFromCylindricalCoords(e.radius,e.theta,e.y)}setFromCylindricalCoords(e,t,i){return this.x=e*Math.sin(t),this.y=i,this.z=e*Math.cos(t),this}setFromMatrixPosition(e){let t=e.elements;return this.x=t[12],this.y=t[13],this.z=t[14],this}setFromMatrixScale(e){let t=this.setFromMatrixColumn(e,0).length(),i=this.setFromMatrixColumn(e,1).length(),r=this.setFromMatrixColumn(e,2).length();return this.x=t,this.y=i,this.z=r,this}setFromMatrixColumn(e,t){return this.fromArray(e.elements,t*4)}setFromMatrix3Column(e,t){return this.fromArray(e.elements,t*3)}setFromEuler(e){return this.x=e._x,this.y=e._y,this.z=e._z,this}setFromColor(e){return this.x=e.r,this.y=e.g,this.z=e.b,this}equals(e){return e.x===this.x&&e.y===this.y&&e.z===this.z}fromArray(e,t=0){return this.x=e[t],this.y=e[t+1],this.z=e[t+2],this}toArray(e=[],t=0){return e[t]=this.x,e[t+1]=this.y,e[t+2]=this.z,e}fromBufferAttribute(e,t){return this.x=e.getX(t),this.y=e.getY(t),this.z=e.getZ(t),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this}randomDirection(){let e=Math.random()*Math.PI*2,t=Math.random()*2-1,i=Math.sqrt(1-t*t);return this.x=i*Math.cos(e),this.y=t,this.z=i*Math.sin(e),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z}},Va=new H,Gc=new Nn,He=class n{constructor(e,t,i,r,s,o,l,a,c){n.prototype.isMatrix3=!0,this.elements=[1,0,0,0,1,0,0,0,1],e!==void 0&&this.set(e,t,i,r,s,o,l,a,c)}set(e,t,i,r,s,o,l,a,c){let h=this.elements;return h[0]=e,h[1]=r,h[2]=l,h[3]=t,h[4]=s,h[5]=a,h[6]=i,h[7]=o,h[8]=c,this}identity(){return this.set(1,0,0,0,1,0,0,0,1),this}copy(e){let t=this.elements,i=e.elements;return t[0]=i[0],t[1]=i[1],t[2]=i[2],t[3]=i[3],t[4]=i[4],t[5]=i[5],t[6]=i[6],t[7]=i[7],t[8]=i[8],this}extractBasis(e,t,i){return e.setFromMatrix3Column(this,0),t.setFromMatrix3Column(this,1),i.setFromMatrix3Column(this,2),this}setFromMatrix4(e){let t=e.elements;return this.set(t[0],t[4],t[8],t[1],t[5],t[9],t[2],t[6],t[10]),this}multiply(e){return this.multiplyMatrices(this,e)}premultiply(e){return this.multiplyMatrices(e,this)}multiplyMatrices(e,t){let i=e.elements,r=t.elements,s=this.elements,o=i[0],l=i[3],a=i[6],c=i[1],h=i[4],u=i[7],f=i[2],m=i[5],g=i[8],v=r[0],p=r[3],d=r[6],y=r[1],M=r[4],_=r[7],E=r[2],T=r[5],A=r[8];return s[0]=o*v+l*y+a*E,s[3]=o*p+l*M+a*T,s[6]=o*d+l*_+a*A,s[1]=c*v+h*y+u*E,s[4]=c*p+h*M+u*T,s[7]=c*d+h*_+u*A,s[2]=f*v+m*y+g*E,s[5]=f*p+m*M+g*T,s[8]=f*d+m*_+g*A,this}multiplyScalar(e){let t=this.elements;return t[0]*=e,t[3]*=e,t[6]*=e,t[1]*=e,t[4]*=e,t[7]*=e,t[2]*=e,t[5]*=e,t[8]*=e,this}determinant(){let e=this.elements,t=e[0],i=e[1],r=e[2],s=e[3],o=e[4],l=e[5],a=e[6],c=e[7],h=e[8];return t*o*h-t*l*c-i*s*h+i*l*a+r*s*c-r*o*a}invert(){let e=this.elements,t=e[0],i=e[1],r=e[2],s=e[3],o=e[4],l=e[5],a=e[6],c=e[7],h=e[8],u=h*o-l*c,f=l*a-h*s,m=c*s-o*a,g=t*u+i*f+r*m;if(g===0)return this.set(0,0,0,0,0,0,0,0,0);let v=1/g;return e[0]=u*v,e[1]=(r*c-h*i)*v,e[2]=(l*i-r*o)*v,e[3]=f*v,e[4]=(h*t-r*a)*v,e[5]=(r*s-l*t)*v,e[6]=m*v,e[7]=(i*a-c*t)*v,e[8]=(o*t-i*s)*v,this}transpose(){let e,t=this.elements;return e=t[1],t[1]=t[3],t[3]=e,e=t[2],t[2]=t[6],t[6]=e,e=t[5],t[5]=t[7],t[7]=e,this}getNormalMatrix(e){return this.setFromMatrix4(e).invert().transpose()}transposeIntoArray(e){let t=this.elements;return e[0]=t[0],e[1]=t[3],e[2]=t[6],e[3]=t[1],e[4]=t[4],e[5]=t[7],e[6]=t[2],e[7]=t[5],e[8]=t[8],this}setUvTransform(e,t,i,r,s,o,l){let a=Math.cos(s),c=Math.sin(s);return this.set(i*a,i*c,-i*(a*o+c*l)+o+e,-r*c,r*a,-r*(-c*o+a*l)+l+t,0,0,1),this}scale(e,t){return this.premultiply(Ha.makeScale(e,t)),this}rotate(e){return this.premultiply(Ha.makeRotation(-e)),this}translate(e,t){return this.premultiply(Ha.makeTranslation(e,t)),this}makeTranslation(e,t){return e.isVector2?this.set(1,0,e.x,0,1,e.y,0,0,1):this.set(1,0,e,0,1,t,0,0,1),this}makeRotation(e){let t=Math.cos(e),i=Math.sin(e);return this.set(t,-i,0,i,t,0,0,0,1),this}makeScale(e,t){return this.set(e,0,0,0,t,0,0,0,1),this}equals(e){let t=this.elements,i=e.elements;for(let r=0;r<9;r++)if(t[r]!==i[r])return!1;return!0}fromArray(e,t=0){for(let i=0;i<9;i++)this.elements[i]=e[i+t];return this}toArray(e=[],t=0){let i=this.elements;return e[t]=i[0],e[t+1]=i[1],e[t+2]=i[2],e[t+3]=i[3],e[t+4]=i[4],e[t+5]=i[5],e[t+6]=i[6],e[t+7]=i[7],e[t+8]=i[8],e}clone(){return new this.constructor().fromArray(this.elements)}},Ha=new He;function Il(n){for(let e=n.length-1;e>=0;--e)if(n[e]>=65535)return!0;return!1}function Ur(n){return document.createElementNS("http://www.w3.org/1999/xhtml",n)}function $u(){let n=Ur("canvas");return n.style.display="block",n}var Wc={};function Qi(n){n in Wc||(Wc[n]=!0,console.warn(n))}function Qu(n,e,t){return new Promise(function(i,r){function s(){switch(n.clientWaitSync(e,n.SYNC_FLUSH_COMMANDS_BIT,0)){case n.WAIT_FAILED:r();break;case n.TIMEOUT_EXPIRED:setTimeout(s,t);break;default:i()}}setTimeout(s,t)})}var jc=new He().set(.4123908,.3575843,.1804808,.212639,.7151687,.0721923,.0193308,.1191948,.9505322),qc=new He().set(3.2409699,-1.5373832,-.4986108,-.9692436,1.8759675,.0415551,.0556301,-.203977,1.0569715);function rf(){let n={enabled:!0,workingColorSpace:_i,spaces:{},convert:function(r,s,o){return this.enabled===!1||s===o||!s||!o||(this.spaces[s].transfer===tt&&(r.r=In(r.r),r.g=In(r.g),r.b=In(r.b)),this.spaces[s].primaries!==this.spaces[o].primaries&&(r.applyMatrix3(this.spaces[s].toXYZ),r.applyMatrix3(this.spaces[o].fromXYZ)),this.spaces[o].transfer===tt&&(r.r=Ji(r.r),r.g=Ji(r.g),r.b=Ji(r.b))),r},workingToColorSpace:function(r,s){return this.convert(r,this.workingColorSpace,s)},colorSpaceToWorking:function(r,s){return this.convert(r,s,this.workingColorSpace)},getPrimaries:function(r){return this.spaces[r].primaries},getTransfer:function(r){return r===On?Dr:this.spaces[r].transfer},getToneMappingMode:function(r){return this.spaces[r].outputColorSpaceConfig.toneMappingMode||"standard"},getLuminanceCoefficients:function(r,s=this.workingColorSpace){return r.fromArray(this.spaces[s].luminanceCoefficients)},define:function(r){Object.assign(this.spaces,r)},_getMatrix:function(r,s,o){return r.copy(this.spaces[s].toXYZ).multiply(this.spaces[o].fromXYZ)},_getDrawingBufferColorSpace:function(r){return this.spaces[r].outputColorSpaceConfig.drawingBufferColorSpace},_getUnpackColorSpace:function(r=this.workingColorSpace){return this.spaces[r].workingColorSpaceConfig.unpackColorSpace},fromWorkingColorSpace:function(r,s){return Qi("THREE.ColorManagement: .fromWorkingColorSpace() has been renamed to .workingToColorSpace()."),n.workingToColorSpace(r,s)},toWorkingColorSpace:function(r,s){return Qi("THREE.ColorManagement: .toWorkingColorSpace() has been renamed to .colorSpaceToWorking()."),n.colorSpaceToWorking(r,s)}},e=[.64,.33,.3,.6,.15,.06],t=[.2126,.7152,.0722],i=[.3127,.329];return n.define({[_i]:{primaries:e,whitePoint:i,transfer:Dr,toXYZ:jc,fromXYZ:qc,luminanceCoefficients:t,workingColorSpaceConfig:{unpackColorSpace:Wt},outputColorSpaceConfig:{drawingBufferColorSpace:Wt}},[Wt]:{primaries:e,whitePoint:i,transfer:tt,toXYZ:jc,fromXYZ:qc,luminanceCoefficients:t,outputColorSpaceConfig:{drawingBufferColorSpace:Wt}}}),n}var Ke=rf();function In(n){return n<.04045?n*.0773993808:Math.pow(n*.9478672986+.0521327014,2.4)}function Ji(n){return n<.0031308?n*12.92:1.055*Math.pow(n,.41666)-.055}var Bi,Js=class{static getDataURL(e,t="image/png"){if(/^data:/i.test(e.src)||typeof HTMLCanvasElement>"u")return e.src;let i;if(e instanceof HTMLCanvasElement)i=e;else{Bi===void 0&&(Bi=Ur("canvas")),Bi.width=e.width,Bi.height=e.height;let r=Bi.getContext("2d");e instanceof ImageData?r.putImageData(e,0,0):r.drawImage(e,0,0,e.width,e.height),i=Bi}return i.toDataURL(t)}static sRGBToLinear(e){if(typeof HTMLImageElement<"u"&&e instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&e instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&e instanceof ImageBitmap){let t=Ur("canvas");t.width=e.width,t.height=e.height;let i=t.getContext("2d");i.drawImage(e,0,0,e.width,e.height);let r=i.getImageData(0,0,e.width,e.height),s=r.data;for(let o=0;o<s.length;o++)s[o]=In(s[o]/255)*255;return i.putImageData(r,0,0),t}else if(e.data){let t=e.data.slice(0);for(let i=0;i<t.length;i++)t instanceof Uint8Array||t instanceof Uint8ClampedArray?t[i]=Math.floor(In(t[i]/255)*255):t[i]=In(t[i]);return{data:t,width:e.width,height:e.height}}else return console.warn("THREE.ImageUtils.sRGBToLinear(): Unsupported image type. No color space conversion applied."),e}},sf=0,er=class{constructor(e=null){this.isSource=!0,Object.defineProperty(this,"id",{value:sf++}),this.uuid=ns(),this.data=e,this.dataReady=!0,this.version=0}getSize(e){let t=this.data;return typeof HTMLVideoElement<"u"&&t instanceof HTMLVideoElement?e.set(t.videoWidth,t.videoHeight,0):t instanceof VideoFrame?e.set(t.displayHeight,t.displayWidth,0):t!==null?e.set(t.width,t.height,t.depth||0):e.set(0,0,0),e}set needsUpdate(e){e===!0&&this.version++}toJSON(e){let t=e===void 0||typeof e=="string";if(!t&&e.images[this.uuid]!==void 0)return e.images[this.uuid];let i={uuid:this.uuid,url:""},r=this.data;if(r!==null){let s;if(Array.isArray(r)){s=[];for(let o=0,l=r.length;o<l;o++)r[o].isDataTexture?s.push(Ga(r[o].image)):s.push(Ga(r[o]))}else s=Ga(r);i.url=s}return t||(e.images[this.uuid]=i),i}};function Ga(n){return typeof HTMLImageElement<"u"&&n instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&n instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&n instanceof ImageBitmap?Js.getDataURL(n):n.data?{data:Array.from(n.data),width:n.width,height:n.height,type:n.data.constructor.name}:(console.warn("THREE.Texture: Unable to serialize Texture."),{})}var of=0,Wa=new H,qt=class n extends Dn{constructor(e=n.DEFAULT_IMAGE,t=n.DEFAULT_MAPPING,i=Zn,r=Zn,s=cn,o=ii,l=en,a=vn,c=n.DEFAULT_ANISOTROPY,h=On){super(),this.isTexture=!0,Object.defineProperty(this,"id",{value:of++}),this.uuid=ns(),this.name="",this.source=new er(e),this.mipmaps=[],this.mapping=t,this.channel=0,this.wrapS=i,this.wrapT=r,this.magFilter=s,this.minFilter=o,this.anisotropy=c,this.format=l,this.internalFormat=null,this.type=a,this.offset=new nt(0,0),this.repeat=new nt(1,1),this.center=new nt(0,0),this.rotation=0,this.matrixAutoUpdate=!0,this.matrix=new He,this.generateMipmaps=!0,this.premultiplyAlpha=!1,this.flipY=!0,this.unpackAlignment=4,this.colorSpace=h,this.userData={},this.updateRanges=[],this.version=0,this.onUpdate=null,this.renderTarget=null,this.isRenderTargetTexture=!1,this.isArrayTexture=!!(e&&e.depth&&e.depth>1),this.pmremVersion=0}get width(){return this.source.getSize(Wa).x}get height(){return this.source.getSize(Wa).y}get depth(){return this.source.getSize(Wa).z}get image(){return this.source.data}set image(e=null){this.source.data=e}updateMatrix(){this.matrix.setUvTransform(this.offset.x,this.offset.y,this.repeat.x,this.repeat.y,this.rotation,this.center.x,this.center.y)}addUpdateRange(e,t){this.updateRanges.push({start:e,count:t})}clearUpdateRanges(){this.updateRanges.length=0}clone(){return new this.constructor().copy(this)}copy(e){return this.name=e.name,this.source=e.source,this.mipmaps=e.mipmaps.slice(0),this.mapping=e.mapping,this.channel=e.channel,this.wrapS=e.wrapS,this.wrapT=e.wrapT,this.magFilter=e.magFilter,this.minFilter=e.minFilter,this.anisotropy=e.anisotropy,this.format=e.format,this.internalFormat=e.internalFormat,this.type=e.type,this.offset.copy(e.offset),this.repeat.copy(e.repeat),this.center.copy(e.center),this.rotation=e.rotation,this.matrixAutoUpdate=e.matrixAutoUpdate,this.matrix.copy(e.matrix),this.generateMipmaps=e.generateMipmaps,this.premultiplyAlpha=e.premultiplyAlpha,this.flipY=e.flipY,this.unpackAlignment=e.unpackAlignment,this.colorSpace=e.colorSpace,this.renderTarget=e.renderTarget,this.isRenderTargetTexture=e.isRenderTargetTexture,this.isArrayTexture=e.isArrayTexture,this.userData=JSON.parse(JSON.stringify(e.userData)),this.needsUpdate=!0,this}setValues(e){for(let t in e){let i=e[t];if(i===void 0){console.warn(`THREE.Texture.setValues(): parameter '${t}' has value of undefined.`);continue}let r=this[t];if(r===void 0){console.warn(`THREE.Texture.setValues(): property '${t}' does not exist.`);continue}r&&i&&r.isVector2&&i.isVector2||r&&i&&r.isVector3&&i.isVector3||r&&i&&r.isMatrix3&&i.isMatrix3?r.copy(i):this[t]=i}}toJSON(e){let t=e===void 0||typeof e=="string";if(!t&&e.textures[this.uuid]!==void 0)return e.textures[this.uuid];let i={metadata:{version:4.7,type:"Texture",generator:"Texture.toJSON"},uuid:this.uuid,name:this.name,image:this.source.toJSON(e).uuid,mapping:this.mapping,channel:this.channel,repeat:[this.repeat.x,this.repeat.y],offset:[this.offset.x,this.offset.y],center:[this.center.x,this.center.y],rotation:this.rotation,wrap:[this.wrapS,this.wrapT],format:this.format,internalFormat:this.internalFormat,type:this.type,colorSpace:this.colorSpace,minFilter:this.minFilter,magFilter:this.magFilter,anisotropy:this.anisotropy,flipY:this.flipY,generateMipmaps:this.generateMipmaps,premultiplyAlpha:this.premultiplyAlpha,unpackAlignment:this.unpackAlignment};return Object.keys(this.userData).length>0&&(i.userData=this.userData),t||(e.textures[this.uuid]=i),i}dispose(){this.dispatchEvent({type:"dispose"})}transformUv(e){if(this.mapping!==xl)return e;if(e.applyMatrix3(this.matrix),e.x<0||e.x>1)switch(this.wrapS){case Xs:e.x=e.x-Math.floor(e.x);break;case Zn:e.x=e.x<0?0:1;break;case Ys:Math.abs(Math.floor(e.x)%2)===1?e.x=Math.ceil(e.x)-e.x:e.x=e.x-Math.floor(e.x);break}if(e.y<0||e.y>1)switch(this.wrapT){case Xs:e.y=e.y-Math.floor(e.y);break;case Zn:e.y=e.y<0?0:1;break;case Ys:Math.abs(Math.floor(e.y)%2)===1?e.y=Math.ceil(e.y)-e.y:e.y=e.y-Math.floor(e.y);break}return this.flipY&&(e.y=1-e.y),e}set needsUpdate(e){e===!0&&(this.version++,this.source.needsUpdate=!0)}set needsPMREMUpdate(e){e===!0&&this.pmremVersion++}};qt.DEFAULT_IMAGE=null;qt.DEFAULT_MAPPING=xl;qt.DEFAULT_ANISOTROPY=1;var pt=class n{constructor(e=0,t=0,i=0,r=1){n.prototype.isVector4=!0,this.x=e,this.y=t,this.z=i,this.w=r}get width(){return this.z}set width(e){this.z=e}get height(){return this.w}set height(e){this.w=e}set(e,t,i,r){return this.x=e,this.y=t,this.z=i,this.w=r,this}setScalar(e){return this.x=e,this.y=e,this.z=e,this.w=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setZ(e){return this.z=e,this}setW(e){return this.w=e,this}setComponent(e,t){switch(e){case 0:this.x=t;break;case 1:this.y=t;break;case 2:this.z=t;break;case 3:this.w=t;break;default:throw new Error("index is out of range: "+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;case 2:return this.z;case 3:return this.w;default:throw new Error("index is out of range: "+e)}}clone(){return new this.constructor(this.x,this.y,this.z,this.w)}copy(e){return this.x=e.x,this.y=e.y,this.z=e.z,this.w=e.w!==void 0?e.w:1,this}add(e){return this.x+=e.x,this.y+=e.y,this.z+=e.z,this.w+=e.w,this}addScalar(e){return this.x+=e,this.y+=e,this.z+=e,this.w+=e,this}addVectors(e,t){return this.x=e.x+t.x,this.y=e.y+t.y,this.z=e.z+t.z,this.w=e.w+t.w,this}addScaledVector(e,t){return this.x+=e.x*t,this.y+=e.y*t,this.z+=e.z*t,this.w+=e.w*t,this}sub(e){return this.x-=e.x,this.y-=e.y,this.z-=e.z,this.w-=e.w,this}subScalar(e){return this.x-=e,this.y-=e,this.z-=e,this.w-=e,this}subVectors(e,t){return this.x=e.x-t.x,this.y=e.y-t.y,this.z=e.z-t.z,this.w=e.w-t.w,this}multiply(e){return this.x*=e.x,this.y*=e.y,this.z*=e.z,this.w*=e.w,this}multiplyScalar(e){return this.x*=e,this.y*=e,this.z*=e,this.w*=e,this}applyMatrix4(e){let t=this.x,i=this.y,r=this.z,s=this.w,o=e.elements;return this.x=o[0]*t+o[4]*i+o[8]*r+o[12]*s,this.y=o[1]*t+o[5]*i+o[9]*r+o[13]*s,this.z=o[2]*t+o[6]*i+o[10]*r+o[14]*s,this.w=o[3]*t+o[7]*i+o[11]*r+o[15]*s,this}divide(e){return this.x/=e.x,this.y/=e.y,this.z/=e.z,this.w/=e.w,this}divideScalar(e){return this.multiplyScalar(1/e)}setAxisAngleFromQuaternion(e){this.w=2*Math.acos(e.w);let t=Math.sqrt(1-e.w*e.w);return t<1e-4?(this.x=1,this.y=0,this.z=0):(this.x=e.x/t,this.y=e.y/t,this.z=e.z/t),this}setAxisAngleFromRotationMatrix(e){let t,i,r,s,a=e.elements,c=a[0],h=a[4],u=a[8],f=a[1],m=a[5],g=a[9],v=a[2],p=a[6],d=a[10];if(Math.abs(h-f)<.01&&Math.abs(u-v)<.01&&Math.abs(g-p)<.01){if(Math.abs(h+f)<.1&&Math.abs(u+v)<.1&&Math.abs(g+p)<.1&&Math.abs(c+m+d-3)<.1)return this.set(1,0,0,0),this;t=Math.PI;let M=(c+1)/2,_=(m+1)/2,E=(d+1)/2,T=(h+f)/4,A=(u+v)/4,P=(g+p)/4;return M>_&&M>E?M<.01?(i=0,r=.707106781,s=.707106781):(i=Math.sqrt(M),r=T/i,s=A/i):_>E?_<.01?(i=.707106781,r=0,s=.707106781):(r=Math.sqrt(_),i=T/r,s=P/r):E<.01?(i=.707106781,r=.707106781,s=0):(s=Math.sqrt(E),i=A/s,r=P/s),this.set(i,r,s,t),this}let y=Math.sqrt((p-g)*(p-g)+(u-v)*(u-v)+(f-h)*(f-h));return Math.abs(y)<.001&&(y=1),this.x=(p-g)/y,this.y=(u-v)/y,this.z=(f-h)/y,this.w=Math.acos((c+m+d-1)/2),this}setFromMatrixPosition(e){let t=e.elements;return this.x=t[12],this.y=t[13],this.z=t[14],this.w=t[15],this}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this.z=Math.min(this.z,e.z),this.w=Math.min(this.w,e.w),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this.z=Math.max(this.z,e.z),this.w=Math.max(this.w,e.w),this}clamp(e,t){return this.x=Xe(this.x,e.x,t.x),this.y=Xe(this.y,e.y,t.y),this.z=Xe(this.z,e.z,t.z),this.w=Xe(this.w,e.w,t.w),this}clampScalar(e,t){return this.x=Xe(this.x,e,t),this.y=Xe(this.y,e,t),this.z=Xe(this.z,e,t),this.w=Xe(this.w,e,t),this}clampLength(e,t){let i=this.length();return this.divideScalar(i||1).multiplyScalar(Xe(i,e,t))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this.w=Math.floor(this.w),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this.w=Math.ceil(this.w),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this.w=Math.round(this.w),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this.w=Math.trunc(this.w),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this.w=-this.w,this}dot(e){return this.x*e.x+this.y*e.y+this.z*e.z+this.w*e.w}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)+Math.abs(this.w)}normalize(){return this.divideScalar(this.length()||1)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,t){return this.x+=(e.x-this.x)*t,this.y+=(e.y-this.y)*t,this.z+=(e.z-this.z)*t,this.w+=(e.w-this.w)*t,this}lerpVectors(e,t,i){return this.x=e.x+(t.x-e.x)*i,this.y=e.y+(t.y-e.y)*i,this.z=e.z+(t.z-e.z)*i,this.w=e.w+(t.w-e.w)*i,this}equals(e){return e.x===this.x&&e.y===this.y&&e.z===this.z&&e.w===this.w}fromArray(e,t=0){return this.x=e[t],this.y=e[t+1],this.z=e[t+2],this.w=e[t+3],this}toArray(e=[],t=0){return e[t]=this.x,e[t+1]=this.y,e[t+2]=this.z,e[t+3]=this.w,e}fromBufferAttribute(e,t){return this.x=e.getX(t),this.y=e.getY(t),this.z=e.getZ(t),this.w=e.getW(t),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this.w=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z,yield this.w}},$s=class extends Dn{constructor(e=1,t=1,i={}){super(),i=Object.assign({generateMipmaps:!1,internalFormat:null,minFilter:cn,depthBuffer:!0,stencilBuffer:!1,resolveDepthBuffer:!0,resolveStencilBuffer:!0,depthTexture:null,samples:0,count:1,depth:1,multiview:!1},i),this.isRenderTarget=!0,this.width=e,this.height=t,this.depth=i.depth,this.scissor=new pt(0,0,e,t),this.scissorTest=!1,this.viewport=new pt(0,0,e,t);let r={width:e,height:t,depth:i.depth},s=new qt(r);this.textures=[];let o=i.count;for(let l=0;l<o;l++)this.textures[l]=s.clone(),this.textures[l].isRenderTargetTexture=!0,this.textures[l].renderTarget=this;this._setTextureOptions(i),this.depthBuffer=i.depthBuffer,this.stencilBuffer=i.stencilBuffer,this.resolveDepthBuffer=i.resolveDepthBuffer,this.resolveStencilBuffer=i.resolveStencilBuffer,this._depthTexture=null,this.depthTexture=i.depthTexture,this.samples=i.samples,this.multiview=i.multiview}_setTextureOptions(e={}){let t={minFilter:cn,generateMipmaps:!1,flipY:!1,internalFormat:null};e.mapping!==void 0&&(t.mapping=e.mapping),e.wrapS!==void 0&&(t.wrapS=e.wrapS),e.wrapT!==void 0&&(t.wrapT=e.wrapT),e.wrapR!==void 0&&(t.wrapR=e.wrapR),e.magFilter!==void 0&&(t.magFilter=e.magFilter),e.minFilter!==void 0&&(t.minFilter=e.minFilter),e.format!==void 0&&(t.format=e.format),e.type!==void 0&&(t.type=e.type),e.anisotropy!==void 0&&(t.anisotropy=e.anisotropy),e.colorSpace!==void 0&&(t.colorSpace=e.colorSpace),e.flipY!==void 0&&(t.flipY=e.flipY),e.generateMipmaps!==void 0&&(t.generateMipmaps=e.generateMipmaps),e.internalFormat!==void 0&&(t.internalFormat=e.internalFormat);for(let i=0;i<this.textures.length;i++)this.textures[i].setValues(t)}get texture(){return this.textures[0]}set texture(e){this.textures[0]=e}set depthTexture(e){this._depthTexture!==null&&(this._depthTexture.renderTarget=null),e!==null&&(e.renderTarget=this),this._depthTexture=e}get depthTexture(){return this._depthTexture}setSize(e,t,i=1){if(this.width!==e||this.height!==t||this.depth!==i){this.width=e,this.height=t,this.depth=i;for(let r=0,s=this.textures.length;r<s;r++)this.textures[r].image.width=e,this.textures[r].image.height=t,this.textures[r].image.depth=i,this.textures[r].isArrayTexture=this.textures[r].image.depth>1;this.dispose()}this.viewport.set(0,0,e,t),this.scissor.set(0,0,e,t)}clone(){return new this.constructor().copy(this)}copy(e){this.width=e.width,this.height=e.height,this.depth=e.depth,this.scissor.copy(e.scissor),this.scissorTest=e.scissorTest,this.viewport.copy(e.viewport),this.textures.length=0;for(let t=0,i=e.textures.length;t<i;t++){this.textures[t]=e.textures[t].clone(),this.textures[t].isRenderTargetTexture=!0,this.textures[t].renderTarget=this;let r=Object.assign({},e.textures[t].image);this.textures[t].source=new er(r)}return this.depthBuffer=e.depthBuffer,this.stencilBuffer=e.stencilBuffer,this.resolveDepthBuffer=e.resolveDepthBuffer,this.resolveStencilBuffer=e.resolveStencilBuffer,e.depthTexture!==null&&(this.depthTexture=e.depthTexture.clone()),this.samples=e.samples,this}dispose(){this.dispatchEvent({type:"dispose"})}},pn=class extends $s{constructor(e=1,t=1,i={}){super(e,t,i),this.isWebGLRenderTarget=!0}},Fr=class extends qt{constructor(e=null,t=1,i=1,r=1){super(null),this.isDataArrayTexture=!0,this.image={data:e,width:t,height:i,depth:r},this.magFilter=$t,this.minFilter=$t,this.wrapR=Zn,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1,this.layerUpdates=new Set}addLayerUpdate(e){this.layerUpdates.add(e)}clearLayerUpdates(){this.layerUpdates.clear()}};var Qs=class extends qt{constructor(e=null,t=1,i=1,r=1){super(null),this.isData3DTexture=!0,this.image={data:e,width:t,height:i,depth:r},this.magFilter=$t,this.minFilter=$t,this.wrapR=Zn,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}};var $n=class{constructor(e=new H(1/0,1/0,1/0),t=new H(-1/0,-1/0,-1/0)){this.isBox3=!0,this.min=e,this.max=t}set(e,t){return this.min.copy(e),this.max.copy(t),this}setFromArray(e){this.makeEmpty();for(let t=0,i=e.length;t<i;t+=3)this.expandByPoint(sn.fromArray(e,t));return this}setFromBufferAttribute(e){this.makeEmpty();for(let t=0,i=e.count;t<i;t++)this.expandByPoint(sn.fromBufferAttribute(e,t));return this}setFromPoints(e){this.makeEmpty();for(let t=0,i=e.length;t<i;t++)this.expandByPoint(e[t]);return this}setFromCenterAndSize(e,t){let i=sn.copy(t).multiplyScalar(.5);return this.min.copy(e).sub(i),this.max.copy(e).add(i),this}setFromObject(e,t=!1){return this.makeEmpty(),this.expandByObject(e,t)}clone(){return new this.constructor().copy(this)}copy(e){return this.min.copy(e.min),this.max.copy(e.max),this}makeEmpty(){return this.min.x=this.min.y=this.min.z=1/0,this.max.x=this.max.y=this.max.z=-1/0,this}isEmpty(){return this.max.x<this.min.x||this.max.y<this.min.y||this.max.z<this.min.z}getCenter(e){return this.isEmpty()?e.set(0,0,0):e.addVectors(this.min,this.max).multiplyScalar(.5)}getSize(e){return this.isEmpty()?e.set(0,0,0):e.subVectors(this.max,this.min)}expandByPoint(e){return this.min.min(e),this.max.max(e),this}expandByVector(e){return this.min.sub(e),this.max.add(e),this}expandByScalar(e){return this.min.addScalar(-e),this.max.addScalar(e),this}expandByObject(e,t=!1){e.updateWorldMatrix(!1,!1);let i=e.geometry;if(i!==void 0){let s=i.getAttribute("position");if(t===!0&&s!==void 0&&e.isInstancedMesh!==!0)for(let o=0,l=s.count;o<l;o++)e.isMesh===!0?e.getVertexPosition(o,sn):sn.fromBufferAttribute(s,o),sn.applyMatrix4(e.matrixWorld),this.expandByPoint(sn);else e.boundingBox!==void 0?(e.boundingBox===null&&e.computeBoundingBox(),ws.copy(e.boundingBox)):(i.boundingBox===null&&i.computeBoundingBox(),ws.copy(i.boundingBox)),ws.applyMatrix4(e.matrixWorld),this.union(ws)}let r=e.children;for(let s=0,o=r.length;s<o;s++)this.expandByObject(r[s],t);return this}containsPoint(e){return e.x>=this.min.x&&e.x<=this.max.x&&e.y>=this.min.y&&e.y<=this.max.y&&e.z>=this.min.z&&e.z<=this.max.z}containsBox(e){return this.min.x<=e.min.x&&e.max.x<=this.max.x&&this.min.y<=e.min.y&&e.max.y<=this.max.y&&this.min.z<=e.min.z&&e.max.z<=this.max.z}getParameter(e,t){return t.set((e.x-this.min.x)/(this.max.x-this.min.x),(e.y-this.min.y)/(this.max.y-this.min.y),(e.z-this.min.z)/(this.max.z-this.min.z))}intersectsBox(e){return e.max.x>=this.min.x&&e.min.x<=this.max.x&&e.max.y>=this.min.y&&e.min.y<=this.max.y&&e.max.z>=this.min.z&&e.min.z<=this.max.z}intersectsSphere(e){return this.clampPoint(e.center,sn),sn.distanceToSquared(e.center)<=e.radius*e.radius}intersectsPlane(e){let t,i;return e.normal.x>0?(t=e.normal.x*this.min.x,i=e.normal.x*this.max.x):(t=e.normal.x*this.max.x,i=e.normal.x*this.min.x),e.normal.y>0?(t+=e.normal.y*this.min.y,i+=e.normal.y*this.max.y):(t+=e.normal.y*this.max.y,i+=e.normal.y*this.min.y),e.normal.z>0?(t+=e.normal.z*this.min.z,i+=e.normal.z*this.max.z):(t+=e.normal.z*this.max.z,i+=e.normal.z*this.min.z),t<=-e.constant&&i>=-e.constant}intersectsTriangle(e){if(this.isEmpty())return!1;this.getCenter(Ar),Es.subVectors(this.max,Ar),zi.subVectors(e.a,Ar),Vi.subVectors(e.b,Ar),Hi.subVectors(e.c,Ar),Gn.subVectors(Vi,zi),Wn.subVectors(Hi,Vi),di.subVectors(zi,Hi);let t=[0,-Gn.z,Gn.y,0,-Wn.z,Wn.y,0,-di.z,di.y,Gn.z,0,-Gn.x,Wn.z,0,-Wn.x,di.z,0,-di.x,-Gn.y,Gn.x,0,-Wn.y,Wn.x,0,-di.y,di.x,0];return!ja(t,zi,Vi,Hi,Es)||(t=[1,0,0,0,1,0,0,0,1],!ja(t,zi,Vi,Hi,Es))?!1:(Ts.crossVectors(Gn,Wn),t=[Ts.x,Ts.y,Ts.z],ja(t,zi,Vi,Hi,Es))}clampPoint(e,t){return t.copy(e).clamp(this.min,this.max)}distanceToPoint(e){return this.clampPoint(e,sn).distanceTo(e)}getBoundingSphere(e){return this.isEmpty()?e.makeEmpty():(this.getCenter(e.center),e.radius=this.getSize(sn).length()*.5),e}intersect(e){return this.min.max(e.min),this.max.min(e.max),this.isEmpty()&&this.makeEmpty(),this}union(e){return this.min.min(e.min),this.max.max(e.max),this}applyMatrix4(e){return this.isEmpty()?this:(En[0].set(this.min.x,this.min.y,this.min.z).applyMatrix4(e),En[1].set(this.min.x,this.min.y,this.max.z).applyMatrix4(e),En[2].set(this.min.x,this.max.y,this.min.z).applyMatrix4(e),En[3].set(this.min.x,this.max.y,this.max.z).applyMatrix4(e),En[4].set(this.max.x,this.min.y,this.min.z).applyMatrix4(e),En[5].set(this.max.x,this.min.y,this.max.z).applyMatrix4(e),En[6].set(this.max.x,this.max.y,this.min.z).applyMatrix4(e),En[7].set(this.max.x,this.max.y,this.max.z).applyMatrix4(e),this.setFromPoints(En),this)}translate(e){return this.min.add(e),this.max.add(e),this}equals(e){return e.min.equals(this.min)&&e.max.equals(this.max)}toJSON(){return{min:this.min.toArray(),max:this.max.toArray()}}fromJSON(e){return this.min.fromArray(e.min),this.max.fromArray(e.max),this}},En=[new H,new H,new H,new H,new H,new H,new H,new H],sn=new H,ws=new $n,zi=new H,Vi=new H,Hi=new H,Gn=new H,Wn=new H,di=new H,Ar=new H,Es=new H,Ts=new H,fi=new H;function ja(n,e,t,i,r){for(let s=0,o=n.length-3;s<=o;s+=3){fi.fromArray(n,s);let l=r.x*Math.abs(fi.x)+r.y*Math.abs(fi.y)+r.z*Math.abs(fi.z),a=e.dot(fi),c=t.dot(fi),h=i.dot(fi);if(Math.max(-Math.max(a,c,h),Math.min(a,c,h))>l)return!1}return!0}var af=new $n,Cr=new H,qa=new H,xi=class{constructor(e=new H,t=-1){this.isSphere=!0,this.center=e,this.radius=t}set(e,t){return this.center.copy(e),this.radius=t,this}setFromPoints(e,t){let i=this.center;t!==void 0?i.copy(t):af.setFromPoints(e).getCenter(i);let r=0;for(let s=0,o=e.length;s<o;s++)r=Math.max(r,i.distanceToSquared(e[s]));return this.radius=Math.sqrt(r),this}copy(e){return this.center.copy(e.center),this.radius=e.radius,this}isEmpty(){return this.radius<0}makeEmpty(){return this.center.set(0,0,0),this.radius=-1,this}containsPoint(e){return e.distanceToSquared(this.center)<=this.radius*this.radius}distanceToPoint(e){return e.distanceTo(this.center)-this.radius}intersectsSphere(e){let t=this.radius+e.radius;return e.center.distanceToSquared(this.center)<=t*t}intersectsBox(e){return e.intersectsSphere(this)}intersectsPlane(e){return Math.abs(e.distanceToPoint(this.center))<=this.radius}clampPoint(e,t){let i=this.center.distanceToSquared(e);return t.copy(e),i>this.radius*this.radius&&(t.sub(this.center).normalize(),t.multiplyScalar(this.radius).add(this.center)),t}getBoundingBox(e){return this.isEmpty()?(e.makeEmpty(),e):(e.set(this.center,this.center),e.expandByScalar(this.radius),e)}applyMatrix4(e){return this.center.applyMatrix4(e),this.radius=this.radius*e.getMaxScaleOnAxis(),this}translate(e){return this.center.add(e),this}expandByPoint(e){if(this.isEmpty())return this.center.copy(e),this.radius=0,this;Cr.subVectors(e,this.center);let t=Cr.lengthSq();if(t>this.radius*this.radius){let i=Math.sqrt(t),r=(i-this.radius)*.5;this.center.addScaledVector(Cr,r/i),this.radius+=r}return this}union(e){return e.isEmpty()?this:this.isEmpty()?(this.copy(e),this):(this.center.equals(e.center)===!0?this.radius=Math.max(this.radius,e.radius):(qa.subVectors(e.center,this.center).setLength(e.radius),this.expandByPoint(Cr.copy(e.center).add(qa)),this.expandByPoint(Cr.copy(e.center).sub(qa))),this)}equals(e){return e.center.equals(this.center)&&e.radius===this.radius}clone(){return new this.constructor().copy(this)}toJSON(){return{radius:this.radius,center:this.center.toArray()}}fromJSON(e){return this.radius=e.radius,this.center.fromArray(e.center),this}},Tn=new H,Xa=new H,As=new H,jn=new H,Ya=new H,Cs=new H,Ka=new H,Or=class{constructor(e=new H,t=new H(0,0,-1)){this.origin=e,this.direction=t}set(e,t){return this.origin.copy(e),this.direction.copy(t),this}copy(e){return this.origin.copy(e.origin),this.direction.copy(e.direction),this}at(e,t){return t.copy(this.origin).addScaledVector(this.direction,e)}lookAt(e){return this.direction.copy(e).sub(this.origin).normalize(),this}recast(e){return this.origin.copy(this.at(e,Tn)),this}closestPointToPoint(e,t){t.subVectors(e,this.origin);let i=t.dot(this.direction);return i<0?t.copy(this.origin):t.copy(this.origin).addScaledVector(this.direction,i)}distanceToPoint(e){return Math.sqrt(this.distanceSqToPoint(e))}distanceSqToPoint(e){let t=Tn.subVectors(e,this.origin).dot(this.direction);return t<0?this.origin.distanceToSquared(e):(Tn.copy(this.origin).addScaledVector(this.direction,t),Tn.distanceToSquared(e))}distanceSqToSegment(e,t,i,r){Xa.copy(e).add(t).multiplyScalar(.5),As.copy(t).sub(e).normalize(),jn.copy(this.origin).sub(Xa);let s=e.distanceTo(t)*.5,o=-this.direction.dot(As),l=jn.dot(this.direction),a=-jn.dot(As),c=jn.lengthSq(),h=Math.abs(1-o*o),u,f,m,g;if(h>0)if(u=o*a-l,f=o*l-a,g=s*h,u>=0)if(f>=-g)if(f<=g){let v=1/h;u*=v,f*=v,m=u*(u+o*f+2*l)+f*(o*u+f+2*a)+c}else f=s,u=Math.max(0,-(o*f+l)),m=-u*u+f*(f+2*a)+c;else f=-s,u=Math.max(0,-(o*f+l)),m=-u*u+f*(f+2*a)+c;else f<=-g?(u=Math.max(0,-(-o*s+l)),f=u>0?-s:Math.min(Math.max(-s,-a),s),m=-u*u+f*(f+2*a)+c):f<=g?(u=0,f=Math.min(Math.max(-s,-a),s),m=f*(f+2*a)+c):(u=Math.max(0,-(o*s+l)),f=u>0?s:Math.min(Math.max(-s,-a),s),m=-u*u+f*(f+2*a)+c);else f=o>0?-s:s,u=Math.max(0,-(o*f+l)),m=-u*u+f*(f+2*a)+c;return i&&i.copy(this.origin).addScaledVector(this.direction,u),r&&r.copy(Xa).addScaledVector(As,f),m}intersectSphere(e,t){Tn.subVectors(e.center,this.origin);let i=Tn.dot(this.direction),r=Tn.dot(Tn)-i*i,s=e.radius*e.radius;if(r>s)return null;let o=Math.sqrt(s-r),l=i-o,a=i+o;return a<0?null:l<0?this.at(a,t):this.at(l,t)}intersectsSphere(e){return e.radius<0?!1:this.distanceSqToPoint(e.center)<=e.radius*e.radius}distanceToPlane(e){let t=e.normal.dot(this.direction);if(t===0)return e.distanceToPoint(this.origin)===0?0:null;let i=-(this.origin.dot(e.normal)+e.constant)/t;return i>=0?i:null}intersectPlane(e,t){let i=this.distanceToPlane(e);return i===null?null:this.at(i,t)}intersectsPlane(e){let t=e.distanceToPoint(this.origin);return t===0||e.normal.dot(this.direction)*t<0}intersectBox(e,t){let i,r,s,o,l,a,c=1/this.direction.x,h=1/this.direction.y,u=1/this.direction.z,f=this.origin;return c>=0?(i=(e.min.x-f.x)*c,r=(e.max.x-f.x)*c):(i=(e.max.x-f.x)*c,r=(e.min.x-f.x)*c),h>=0?(s=(e.min.y-f.y)*h,o=(e.max.y-f.y)*h):(s=(e.max.y-f.y)*h,o=(e.min.y-f.y)*h),i>o||s>r||((s>i||isNaN(i))&&(i=s),(o<r||isNaN(r))&&(r=o),u>=0?(l=(e.min.z-f.z)*u,a=(e.max.z-f.z)*u):(l=(e.max.z-f.z)*u,a=(e.min.z-f.z)*u),i>a||l>r)||((l>i||i!==i)&&(i=l),(a<r||r!==r)&&(r=a),r<0)?null:this.at(i>=0?i:r,t)}intersectsBox(e){return this.intersectBox(e,Tn)!==null}intersectTriangle(e,t,i,r,s){Ya.subVectors(t,e),Cs.subVectors(i,e),Ka.crossVectors(Ya,Cs);let o=this.direction.dot(Ka),l;if(o>0){if(r)return null;l=1}else if(o<0)l=-1,o=-o;else return null;jn.subVectors(this.origin,e);let a=l*this.direction.dot(Cs.crossVectors(jn,Cs));if(a<0)return null;let c=l*this.direction.dot(Ya.cross(jn));if(c<0||a+c>o)return null;let h=-l*jn.dot(Ka);return h<0?null:this.at(h/o,s)}applyMatrix4(e){return this.origin.applyMatrix4(e),this.direction.transformDirection(e),this}equals(e){return e.origin.equals(this.origin)&&e.direction.equals(this.direction)}clone(){return new this.constructor().copy(this)}},yt=class n{constructor(e,t,i,r,s,o,l,a,c,h,u,f,m,g,v,p){n.prototype.isMatrix4=!0,this.elements=[1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1],e!==void 0&&this.set(e,t,i,r,s,o,l,a,c,h,u,f,m,g,v,p)}set(e,t,i,r,s,o,l,a,c,h,u,f,m,g,v,p){let d=this.elements;return d[0]=e,d[4]=t,d[8]=i,d[12]=r,d[1]=s,d[5]=o,d[9]=l,d[13]=a,d[2]=c,d[6]=h,d[10]=u,d[14]=f,d[3]=m,d[7]=g,d[11]=v,d[15]=p,this}identity(){return this.set(1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1),this}clone(){return new n().fromArray(this.elements)}copy(e){let t=this.elements,i=e.elements;return t[0]=i[0],t[1]=i[1],t[2]=i[2],t[3]=i[3],t[4]=i[4],t[5]=i[5],t[6]=i[6],t[7]=i[7],t[8]=i[8],t[9]=i[9],t[10]=i[10],t[11]=i[11],t[12]=i[12],t[13]=i[13],t[14]=i[14],t[15]=i[15],this}copyPosition(e){let t=this.elements,i=e.elements;return t[12]=i[12],t[13]=i[13],t[14]=i[14],this}setFromMatrix3(e){let t=e.elements;return this.set(t[0],t[3],t[6],0,t[1],t[4],t[7],0,t[2],t[5],t[8],0,0,0,0,1),this}extractBasis(e,t,i){return e.setFromMatrixColumn(this,0),t.setFromMatrixColumn(this,1),i.setFromMatrixColumn(this,2),this}makeBasis(e,t,i){return this.set(e.x,t.x,i.x,0,e.y,t.y,i.y,0,e.z,t.z,i.z,0,0,0,0,1),this}extractRotation(e){let t=this.elements,i=e.elements,r=1/Gi.setFromMatrixColumn(e,0).length(),s=1/Gi.setFromMatrixColumn(e,1).length(),o=1/Gi.setFromMatrixColumn(e,2).length();return t[0]=i[0]*r,t[1]=i[1]*r,t[2]=i[2]*r,t[3]=0,t[4]=i[4]*s,t[5]=i[5]*s,t[6]=i[6]*s,t[7]=0,t[8]=i[8]*o,t[9]=i[9]*o,t[10]=i[10]*o,t[11]=0,t[12]=0,t[13]=0,t[14]=0,t[15]=1,this}makeRotationFromEuler(e){let t=this.elements,i=e.x,r=e.y,s=e.z,o=Math.cos(i),l=Math.sin(i),a=Math.cos(r),c=Math.sin(r),h=Math.cos(s),u=Math.sin(s);if(e.order==="XYZ"){let f=o*h,m=o*u,g=l*h,v=l*u;t[0]=a*h,t[4]=-a*u,t[8]=c,t[1]=m+g*c,t[5]=f-v*c,t[9]=-l*a,t[2]=v-f*c,t[6]=g+m*c,t[10]=o*a}else if(e.order==="YXZ"){let f=a*h,m=a*u,g=c*h,v=c*u;t[0]=f+v*l,t[4]=g*l-m,t[8]=o*c,t[1]=o*u,t[5]=o*h,t[9]=-l,t[2]=m*l-g,t[6]=v+f*l,t[10]=o*a}else if(e.order==="ZXY"){let f=a*h,m=a*u,g=c*h,v=c*u;t[0]=f-v*l,t[4]=-o*u,t[8]=g+m*l,t[1]=m+g*l,t[5]=o*h,t[9]=v-f*l,t[2]=-o*c,t[6]=l,t[10]=o*a}else if(e.order==="ZYX"){let f=o*h,m=o*u,g=l*h,v=l*u;t[0]=a*h,t[4]=g*c-m,t[8]=f*c+v,t[1]=a*u,t[5]=v*c+f,t[9]=m*c-g,t[2]=-c,t[6]=l*a,t[10]=o*a}else if(e.order==="YZX"){let f=o*a,m=o*c,g=l*a,v=l*c;t[0]=a*h,t[4]=v-f*u,t[8]=g*u+m,t[1]=u,t[5]=o*h,t[9]=-l*h,t[2]=-c*h,t[6]=m*u+g,t[10]=f-v*u}else if(e.order==="XZY"){let f=o*a,m=o*c,g=l*a,v=l*c;t[0]=a*h,t[4]=-u,t[8]=c*h,t[1]=f*u+v,t[5]=o*h,t[9]=m*u-g,t[2]=g*u-m,t[6]=l*h,t[10]=v*u+f}return t[3]=0,t[7]=0,t[11]=0,t[12]=0,t[13]=0,t[14]=0,t[15]=1,this}makeRotationFromQuaternion(e){return this.compose(lf,e,cf)}lookAt(e,t,i){let r=this.elements;return Ht.subVectors(e,t),Ht.lengthSq()===0&&(Ht.z=1),Ht.normalize(),qn.crossVectors(i,Ht),qn.lengthSq()===0&&(Math.abs(i.z)===1?Ht.x+=1e-4:Ht.z+=1e-4,Ht.normalize(),qn.crossVectors(i,Ht)),qn.normalize(),Rs.crossVectors(Ht,qn),r[0]=qn.x,r[4]=Rs.x,r[8]=Ht.x,r[1]=qn.y,r[5]=Rs.y,r[9]=Ht.y,r[2]=qn.z,r[6]=Rs.z,r[10]=Ht.z,this}multiply(e){return this.multiplyMatrices(this,e)}premultiply(e){return this.multiplyMatrices(e,this)}multiplyMatrices(e,t){let i=e.elements,r=t.elements,s=this.elements,o=i[0],l=i[4],a=i[8],c=i[12],h=i[1],u=i[5],f=i[9],m=i[13],g=i[2],v=i[6],p=i[10],d=i[14],y=i[3],M=i[7],_=i[11],E=i[15],T=r[0],A=r[4],P=r[8],b=r[12],S=r[1],I=r[5],O=r[9],k=r[13],z=r[2],B=r[6],q=r[10],ee=r[14],W=r[3],ie=r[7],pe=r[11],X=r[15];return s[0]=o*T+l*S+a*z+c*W,s[4]=o*A+l*I+a*B+c*ie,s[8]=o*P+l*O+a*q+c*pe,s[12]=o*b+l*k+a*ee+c*X,s[1]=h*T+u*S+f*z+m*W,s[5]=h*A+u*I+f*B+m*ie,s[9]=h*P+u*O+f*q+m*pe,s[13]=h*b+u*k+f*ee+m*X,s[2]=g*T+v*S+p*z+d*W,s[6]=g*A+v*I+p*B+d*ie,s[10]=g*P+v*O+p*q+d*pe,s[14]=g*b+v*k+p*ee+d*X,s[3]=y*T+M*S+_*z+E*W,s[7]=y*A+M*I+_*B+E*ie,s[11]=y*P+M*O+_*q+E*pe,s[15]=y*b+M*k+_*ee+E*X,this}multiplyScalar(e){let t=this.elements;return t[0]*=e,t[4]*=e,t[8]*=e,t[12]*=e,t[1]*=e,t[5]*=e,t[9]*=e,t[13]*=e,t[2]*=e,t[6]*=e,t[10]*=e,t[14]*=e,t[3]*=e,t[7]*=e,t[11]*=e,t[15]*=e,this}determinant(){let e=this.elements,t=e[0],i=e[4],r=e[8],s=e[12],o=e[1],l=e[5],a=e[9],c=e[13],h=e[2],u=e[6],f=e[10],m=e[14],g=e[3],v=e[7],p=e[11],d=e[15];return g*(+s*a*u-r*c*u-s*l*f+i*c*f+r*l*m-i*a*m)+v*(+t*a*m-t*c*f+s*o*f-r*o*m+r*c*h-s*a*h)+p*(+t*c*u-t*l*m-s*o*u+i*o*m+s*l*h-i*c*h)+d*(-r*l*h-t*a*u+t*l*f+r*o*u-i*o*f+i*a*h)}transpose(){let e=this.elements,t;return t=e[1],e[1]=e[4],e[4]=t,t=e[2],e[2]=e[8],e[8]=t,t=e[6],e[6]=e[9],e[9]=t,t=e[3],e[3]=e[12],e[12]=t,t=e[7],e[7]=e[13],e[13]=t,t=e[11],e[11]=e[14],e[14]=t,this}setPosition(e,t,i){let r=this.elements;return e.isVector3?(r[12]=e.x,r[13]=e.y,r[14]=e.z):(r[12]=e,r[13]=t,r[14]=i),this}invert(){let e=this.elements,t=e[0],i=e[1],r=e[2],s=e[3],o=e[4],l=e[5],a=e[6],c=e[7],h=e[8],u=e[9],f=e[10],m=e[11],g=e[12],v=e[13],p=e[14],d=e[15],y=u*p*c-v*f*c+v*a*m-l*p*m-u*a*d+l*f*d,M=g*f*c-h*p*c-g*a*m+o*p*m+h*a*d-o*f*d,_=h*v*c-g*u*c+g*l*m-o*v*m-h*l*d+o*u*d,E=g*u*a-h*v*a-g*l*f+o*v*f+h*l*p-o*u*p,T=t*y+i*M+r*_+s*E;if(T===0)return this.set(0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0);let A=1/T;return e[0]=y*A,e[1]=(v*f*s-u*p*s-v*r*m+i*p*m+u*r*d-i*f*d)*A,e[2]=(l*p*s-v*a*s+v*r*c-i*p*c-l*r*d+i*a*d)*A,e[3]=(u*a*s-l*f*s-u*r*c+i*f*c+l*r*m-i*a*m)*A,e[4]=M*A,e[5]=(h*p*s-g*f*s+g*r*m-t*p*m-h*r*d+t*f*d)*A,e[6]=(g*a*s-o*p*s-g*r*c+t*p*c+o*r*d-t*a*d)*A,e[7]=(o*f*s-h*a*s+h*r*c-t*f*c-o*r*m+t*a*m)*A,e[8]=_*A,e[9]=(g*u*s-h*v*s-g*i*m+t*v*m+h*i*d-t*u*d)*A,e[10]=(o*v*s-g*l*s+g*i*c-t*v*c-o*i*d+t*l*d)*A,e[11]=(h*l*s-o*u*s-h*i*c+t*u*c+o*i*m-t*l*m)*A,e[12]=E*A,e[13]=(h*v*r-g*u*r+g*i*f-t*v*f-h*i*p+t*u*p)*A,e[14]=(g*l*r-o*v*r-g*i*a+t*v*a+o*i*p-t*l*p)*A,e[15]=(o*u*r-h*l*r+h*i*a-t*u*a-o*i*f+t*l*f)*A,this}scale(e){let t=this.elements,i=e.x,r=e.y,s=e.z;return t[0]*=i,t[4]*=r,t[8]*=s,t[1]*=i,t[5]*=r,t[9]*=s,t[2]*=i,t[6]*=r,t[10]*=s,t[3]*=i,t[7]*=r,t[11]*=s,this}getMaxScaleOnAxis(){let e=this.elements,t=e[0]*e[0]+e[1]*e[1]+e[2]*e[2],i=e[4]*e[4]+e[5]*e[5]+e[6]*e[6],r=e[8]*e[8]+e[9]*e[9]+e[10]*e[10];return Math.sqrt(Math.max(t,i,r))}makeTranslation(e,t,i){return e.isVector3?this.set(1,0,0,e.x,0,1,0,e.y,0,0,1,e.z,0,0,0,1):this.set(1,0,0,e,0,1,0,t,0,0,1,i,0,0,0,1),this}makeRotationX(e){let t=Math.cos(e),i=Math.sin(e);return this.set(1,0,0,0,0,t,-i,0,0,i,t,0,0,0,0,1),this}makeRotationY(e){let t=Math.cos(e),i=Math.sin(e);return this.set(t,0,i,0,0,1,0,0,-i,0,t,0,0,0,0,1),this}makeRotationZ(e){let t=Math.cos(e),i=Math.sin(e);return this.set(t,-i,0,0,i,t,0,0,0,0,1,0,0,0,0,1),this}makeRotationAxis(e,t){let i=Math.cos(t),r=Math.sin(t),s=1-i,o=e.x,l=e.y,a=e.z,c=s*o,h=s*l;return this.set(c*o+i,c*l-r*a,c*a+r*l,0,c*l+r*a,h*l+i,h*a-r*o,0,c*a-r*l,h*a+r*o,s*a*a+i,0,0,0,0,1),this}makeScale(e,t,i){return this.set(e,0,0,0,0,t,0,0,0,0,i,0,0,0,0,1),this}makeShear(e,t,i,r,s,o){return this.set(1,i,s,0,e,1,o,0,t,r,1,0,0,0,0,1),this}compose(e,t,i){let r=this.elements,s=t._x,o=t._y,l=t._z,a=t._w,c=s+s,h=o+o,u=l+l,f=s*c,m=s*h,g=s*u,v=o*h,p=o*u,d=l*u,y=a*c,M=a*h,_=a*u,E=i.x,T=i.y,A=i.z;return r[0]=(1-(v+d))*E,r[1]=(m+_)*E,r[2]=(g-M)*E,r[3]=0,r[4]=(m-_)*T,r[5]=(1-(f+d))*T,r[6]=(p+y)*T,r[7]=0,r[8]=(g+M)*A,r[9]=(p-y)*A,r[10]=(1-(f+v))*A,r[11]=0,r[12]=e.x,r[13]=e.y,r[14]=e.z,r[15]=1,this}decompose(e,t,i){let r=this.elements,s=Gi.set(r[0],r[1],r[2]).length(),o=Gi.set(r[4],r[5],r[6]).length(),l=Gi.set(r[8],r[9],r[10]).length();this.determinant()<0&&(s=-s),e.x=r[12],e.y=r[13],e.z=r[14],on.copy(this);let c=1/s,h=1/o,u=1/l;return on.elements[0]*=c,on.elements[1]*=c,on.elements[2]*=c,on.elements[4]*=h,on.elements[5]*=h,on.elements[6]*=h,on.elements[8]*=u,on.elements[9]*=u,on.elements[10]*=u,t.setFromRotationMatrix(on),i.x=s,i.y=o,i.z=l,this}makePerspective(e,t,i,r,s,o,l=ln,a=!1){let c=this.elements,h=2*s/(t-e),u=2*s/(i-r),f=(t+e)/(t-e),m=(i+r)/(i-r),g,v;if(a)g=s/(o-s),v=o*s/(o-s);else if(l===ln)g=-(o+s)/(o-s),v=-2*o*s/(o-s);else if(l===Nr)g=-o/(o-s),v=-o*s/(o-s);else throw new Error("THREE.Matrix4.makePerspective(): Invalid coordinate system: "+l);return c[0]=h,c[4]=0,c[8]=f,c[12]=0,c[1]=0,c[5]=u,c[9]=m,c[13]=0,c[2]=0,c[6]=0,c[10]=g,c[14]=v,c[3]=0,c[7]=0,c[11]=-1,c[15]=0,this}makeOrthographic(e,t,i,r,s,o,l=ln,a=!1){let c=this.elements,h=2/(t-e),u=2/(i-r),f=-(t+e)/(t-e),m=-(i+r)/(i-r),g,v;if(a)g=1/(o-s),v=o/(o-s);else if(l===ln)g=-2/(o-s),v=-(o+s)/(o-s);else if(l===Nr)g=-1/(o-s),v=-s/(o-s);else throw new Error("THREE.Matrix4.makeOrthographic(): Invalid coordinate system: "+l);return c[0]=h,c[4]=0,c[8]=0,c[12]=f,c[1]=0,c[5]=u,c[9]=0,c[13]=m,c[2]=0,c[6]=0,c[10]=g,c[14]=v,c[3]=0,c[7]=0,c[11]=0,c[15]=1,this}equals(e){let t=this.elements,i=e.elements;for(let r=0;r<16;r++)if(t[r]!==i[r])return!1;return!0}fromArray(e,t=0){for(let i=0;i<16;i++)this.elements[i]=e[i+t];return this}toArray(e=[],t=0){let i=this.elements;return e[t]=i[0],e[t+1]=i[1],e[t+2]=i[2],e[t+3]=i[3],e[t+4]=i[4],e[t+5]=i[5],e[t+6]=i[6],e[t+7]=i[7],e[t+8]=i[8],e[t+9]=i[9],e[t+10]=i[10],e[t+11]=i[11],e[t+12]=i[12],e[t+13]=i[13],e[t+14]=i[14],e[t+15]=i[15],e}},Gi=new H,on=new yt,lf=new H(0,0,0),cf=new H(1,1,1),qn=new H,Rs=new H,Ht=new H,Xc=new yt,Yc=new Nn,mn=class n{constructor(e=0,t=0,i=0,r=n.DEFAULT_ORDER){this.isEuler=!0,this._x=e,this._y=t,this._z=i,this._order=r}get x(){return this._x}set x(e){this._x=e,this._onChangeCallback()}get y(){return this._y}set y(e){this._y=e,this._onChangeCallback()}get z(){return this._z}set z(e){this._z=e,this._onChangeCallback()}get order(){return this._order}set order(e){this._order=e,this._onChangeCallback()}set(e,t,i,r=this._order){return this._x=e,this._y=t,this._z=i,this._order=r,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._order)}copy(e){return this._x=e._x,this._y=e._y,this._z=e._z,this._order=e._order,this._onChangeCallback(),this}setFromRotationMatrix(e,t=this._order,i=!0){let r=e.elements,s=r[0],o=r[4],l=r[8],a=r[1],c=r[5],h=r[9],u=r[2],f=r[6],m=r[10];switch(t){case"XYZ":this._y=Math.asin(Xe(l,-1,1)),Math.abs(l)<.9999999?(this._x=Math.atan2(-h,m),this._z=Math.atan2(-o,s)):(this._x=Math.atan2(f,c),this._z=0);break;case"YXZ":this._x=Math.asin(-Xe(h,-1,1)),Math.abs(h)<.9999999?(this._y=Math.atan2(l,m),this._z=Math.atan2(a,c)):(this._y=Math.atan2(-u,s),this._z=0);break;case"ZXY":this._x=Math.asin(Xe(f,-1,1)),Math.abs(f)<.9999999?(this._y=Math.atan2(-u,m),this._z=Math.atan2(-o,c)):(this._y=0,this._z=Math.atan2(a,s));break;case"ZYX":this._y=Math.asin(-Xe(u,-1,1)),Math.abs(u)<.9999999?(this._x=Math.atan2(f,m),this._z=Math.atan2(a,s)):(this._x=0,this._z=Math.atan2(-o,c));break;case"YZX":this._z=Math.asin(Xe(a,-1,1)),Math.abs(a)<.9999999?(this._x=Math.atan2(-h,c),this._y=Math.atan2(-u,s)):(this._x=0,this._y=Math.atan2(l,m));break;case"XZY":this._z=Math.asin(-Xe(o,-1,1)),Math.abs(o)<.9999999?(this._x=Math.atan2(f,c),this._y=Math.atan2(l,s)):(this._x=Math.atan2(-h,m),this._y=0);break;default:console.warn("THREE.Euler: .setFromRotationMatrix() encountered an unknown order: "+t)}return this._order=t,i===!0&&this._onChangeCallback(),this}setFromQuaternion(e,t,i){return Xc.makeRotationFromQuaternion(e),this.setFromRotationMatrix(Xc,t,i)}setFromVector3(e,t=this._order){return this.set(e.x,e.y,e.z,t)}reorder(e){return Yc.setFromEuler(this),this.setFromQuaternion(Yc,e)}equals(e){return e._x===this._x&&e._y===this._y&&e._z===this._z&&e._order===this._order}fromArray(e){return this._x=e[0],this._y=e[1],this._z=e[2],e[3]!==void 0&&(this._order=e[3]),this._onChangeCallback(),this}toArray(e=[],t=0){return e[t]=this._x,e[t+1]=this._y,e[t+2]=this._z,e[t+3]=this._order,e}_onChange(e){return this._onChangeCallback=e,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._order}};mn.DEFAULT_ORDER="XYZ";var kr=class{constructor(){this.mask=1}set(e){this.mask=(1<<e|0)>>>0}enable(e){this.mask|=1<<e|0}enableAll(){this.mask=-1}toggle(e){this.mask^=1<<e|0}disable(e){this.mask&=~(1<<e|0)}disableAll(){this.mask=0}test(e){return(this.mask&e.mask)!==0}isEnabled(e){return(this.mask&(1<<e|0))!==0}},uf=0,Kc=new H,Wi=new Nn,An=new yt,Ps=new H,Rr=new H,hf=new H,df=new Nn,Zc=new H(1,0,0),Jc=new H(0,1,0),$c=new H(0,0,1),Qc={type:"added"},ff={type:"removed"},ji={type:"childadded",child:null},Za={type:"childremoved",child:null},Xt=class n extends Dn{constructor(){super(),this.isObject3D=!0,Object.defineProperty(this,"id",{value:uf++}),this.uuid=ns(),this.name="",this.type="Object3D",this.parent=null,this.children=[],this.up=n.DEFAULT_UP.clone();let e=new H,t=new mn,i=new Nn,r=new H(1,1,1);function s(){i.setFromEuler(t,!1)}function o(){t.setFromQuaternion(i,void 0,!1)}t._onChange(s),i._onChange(o),Object.defineProperties(this,{position:{configurable:!0,enumerable:!0,value:e},rotation:{configurable:!0,enumerable:!0,value:t},quaternion:{configurable:!0,enumerable:!0,value:i},scale:{configurable:!0,enumerable:!0,value:r},modelViewMatrix:{value:new yt},normalMatrix:{value:new He}}),this.matrix=new yt,this.matrixWorld=new yt,this.matrixAutoUpdate=n.DEFAULT_MATRIX_AUTO_UPDATE,this.matrixWorldAutoUpdate=n.DEFAULT_MATRIX_WORLD_AUTO_UPDATE,this.matrixWorldNeedsUpdate=!1,this.layers=new kr,this.visible=!0,this.castShadow=!1,this.receiveShadow=!1,this.frustumCulled=!0,this.renderOrder=0,this.animations=[],this.customDepthMaterial=void 0,this.customDistanceMaterial=void 0,this.userData={}}onBeforeShadow(){}onAfterShadow(){}onBeforeRender(){}onAfterRender(){}applyMatrix4(e){this.matrixAutoUpdate&&this.updateMatrix(),this.matrix.premultiply(e),this.matrix.decompose(this.position,this.quaternion,this.scale)}applyQuaternion(e){return this.quaternion.premultiply(e),this}setRotationFromAxisAngle(e,t){this.quaternion.setFromAxisAngle(e,t)}setRotationFromEuler(e){this.quaternion.setFromEuler(e,!0)}setRotationFromMatrix(e){this.quaternion.setFromRotationMatrix(e)}setRotationFromQuaternion(e){this.quaternion.copy(e)}rotateOnAxis(e,t){return Wi.setFromAxisAngle(e,t),this.quaternion.multiply(Wi),this}rotateOnWorldAxis(e,t){return Wi.setFromAxisAngle(e,t),this.quaternion.premultiply(Wi),this}rotateX(e){return this.rotateOnAxis(Zc,e)}rotateY(e){return this.rotateOnAxis(Jc,e)}rotateZ(e){return this.rotateOnAxis($c,e)}translateOnAxis(e,t){return Kc.copy(e).applyQuaternion(this.quaternion),this.position.add(Kc.multiplyScalar(t)),this}translateX(e){return this.translateOnAxis(Zc,e)}translateY(e){return this.translateOnAxis(Jc,e)}translateZ(e){return this.translateOnAxis($c,e)}localToWorld(e){return this.updateWorldMatrix(!0,!1),e.applyMatrix4(this.matrixWorld)}worldToLocal(e){return this.updateWorldMatrix(!0,!1),e.applyMatrix4(An.copy(this.matrixWorld).invert())}lookAt(e,t,i){e.isVector3?Ps.copy(e):Ps.set(e,t,i);let r=this.parent;this.updateWorldMatrix(!0,!1),Rr.setFromMatrixPosition(this.matrixWorld),this.isCamera||this.isLight?An.lookAt(Rr,Ps,this.up):An.lookAt(Ps,Rr,this.up),this.quaternion.setFromRotationMatrix(An),r&&(An.extractRotation(r.matrixWorld),Wi.setFromRotationMatrix(An),this.quaternion.premultiply(Wi.invert()))}add(e){if(arguments.length>1){for(let t=0;t<arguments.length;t++)this.add(arguments[t]);return this}return e===this?(console.error("THREE.Object3D.add: object can't be added as a child of itself.",e),this):(e&&e.isObject3D?(e.removeFromParent(),e.parent=this,this.children.push(e),e.dispatchEvent(Qc),ji.child=e,this.dispatchEvent(ji),ji.child=null):console.error("THREE.Object3D.add: object not an instance of THREE.Object3D.",e),this)}remove(e){if(arguments.length>1){for(let i=0;i<arguments.length;i++)this.remove(arguments[i]);return this}let t=this.children.indexOf(e);return t!==-1&&(e.parent=null,this.children.splice(t,1),e.dispatchEvent(ff),Za.child=e,this.dispatchEvent(Za),Za.child=null),this}removeFromParent(){let e=this.parent;return e!==null&&e.remove(this),this}clear(){return this.remove(...this.children)}attach(e){return this.updateWorldMatrix(!0,!1),An.copy(this.matrixWorld).invert(),e.parent!==null&&(e.parent.updateWorldMatrix(!0,!1),An.multiply(e.parent.matrixWorld)),e.applyMatrix4(An),e.removeFromParent(),e.parent=this,this.children.push(e),e.updateWorldMatrix(!1,!0),e.dispatchEvent(Qc),ji.child=e,this.dispatchEvent(ji),ji.child=null,this}getObjectById(e){return this.getObjectByProperty("id",e)}getObjectByName(e){return this.getObjectByProperty("name",e)}getObjectByProperty(e,t){if(this[e]===t)return this;for(let i=0,r=this.children.length;i<r;i++){let o=this.children[i].getObjectByProperty(e,t);if(o!==void 0)return o}}getObjectsByProperty(e,t,i=[]){this[e]===t&&i.push(this);let r=this.children;for(let s=0,o=r.length;s<o;s++)r[s].getObjectsByProperty(e,t,i);return i}getWorldPosition(e){return this.updateWorldMatrix(!0,!1),e.setFromMatrixPosition(this.matrixWorld)}getWorldQuaternion(e){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(Rr,e,hf),e}getWorldScale(e){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(Rr,df,e),e}getWorldDirection(e){this.updateWorldMatrix(!0,!1);let t=this.matrixWorld.elements;return e.set(t[8],t[9],t[10]).normalize()}raycast(){}traverse(e){e(this);let t=this.children;for(let i=0,r=t.length;i<r;i++)t[i].traverse(e)}traverseVisible(e){if(this.visible===!1)return;e(this);let t=this.children;for(let i=0,r=t.length;i<r;i++)t[i].traverseVisible(e)}traverseAncestors(e){let t=this.parent;t!==null&&(e(t),t.traverseAncestors(e))}updateMatrix(){this.matrix.compose(this.position,this.quaternion,this.scale),this.matrixWorldNeedsUpdate=!0}updateMatrixWorld(e){this.matrixAutoUpdate&&this.updateMatrix(),(this.matrixWorldNeedsUpdate||e)&&(this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),this.matrixWorldNeedsUpdate=!1,e=!0);let t=this.children;for(let i=0,r=t.length;i<r;i++)t[i].updateMatrixWorld(e)}updateWorldMatrix(e,t){let i=this.parent;if(e===!0&&i!==null&&i.updateWorldMatrix(!0,!1),this.matrixAutoUpdate&&this.updateMatrix(),this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),t===!0){let r=this.children;for(let s=0,o=r.length;s<o;s++)r[s].updateWorldMatrix(!1,!0)}}toJSON(e){let t=e===void 0||typeof e=="string",i={};t&&(e={geometries:{},materials:{},textures:{},images:{},shapes:{},skeletons:{},animations:{},nodes:{}},i.metadata={version:4.7,type:"Object",generator:"Object3D.toJSON"});let r={};r.uuid=this.uuid,r.type=this.type,this.name!==""&&(r.name=this.name),this.castShadow===!0&&(r.castShadow=!0),this.receiveShadow===!0&&(r.receiveShadow=!0),this.visible===!1&&(r.visible=!1),this.frustumCulled===!1&&(r.frustumCulled=!1),this.renderOrder!==0&&(r.renderOrder=this.renderOrder),Object.keys(this.userData).length>0&&(r.userData=this.userData),r.layers=this.layers.mask,r.matrix=this.matrix.toArray(),r.up=this.up.toArray(),this.matrixAutoUpdate===!1&&(r.matrixAutoUpdate=!1),this.isInstancedMesh&&(r.type="InstancedMesh",r.count=this.count,r.instanceMatrix=this.instanceMatrix.toJSON(),this.instanceColor!==null&&(r.instanceColor=this.instanceColor.toJSON())),this.isBatchedMesh&&(r.type="BatchedMesh",r.perObjectFrustumCulled=this.perObjectFrustumCulled,r.sortObjects=this.sortObjects,r.drawRanges=this._drawRanges,r.reservedRanges=this._reservedRanges,r.geometryInfo=this._geometryInfo.map(l=>({...l,boundingBox:l.boundingBox?l.boundingBox.toJSON():void 0,boundingSphere:l.boundingSphere?l.boundingSphere.toJSON():void 0})),r.instanceInfo=this._instanceInfo.map(l=>({...l})),r.availableInstanceIds=this._availableInstanceIds.slice(),r.availableGeometryIds=this._availableGeometryIds.slice(),r.nextIndexStart=this._nextIndexStart,r.nextVertexStart=this._nextVertexStart,r.geometryCount=this._geometryCount,r.maxInstanceCount=this._maxInstanceCount,r.maxVertexCount=this._maxVertexCount,r.maxIndexCount=this._maxIndexCount,r.geometryInitialized=this._geometryInitialized,r.matricesTexture=this._matricesTexture.toJSON(e),r.indirectTexture=this._indirectTexture.toJSON(e),this._colorsTexture!==null&&(r.colorsTexture=this._colorsTexture.toJSON(e)),this.boundingSphere!==null&&(r.boundingSphere=this.boundingSphere.toJSON()),this.boundingBox!==null&&(r.boundingBox=this.boundingBox.toJSON()));function s(l,a){return l[a.uuid]===void 0&&(l[a.uuid]=a.toJSON(e)),a.uuid}if(this.isScene)this.background&&(this.background.isColor?r.background=this.background.toJSON():this.background.isTexture&&(r.background=this.background.toJSON(e).uuid)),this.environment&&this.environment.isTexture&&this.environment.isRenderTargetTexture!==!0&&(r.environment=this.environment.toJSON(e).uuid);else if(this.isMesh||this.isLine||this.isPoints){r.geometry=s(e.geometries,this.geometry);let l=this.geometry.parameters;if(l!==void 0&&l.shapes!==void 0){let a=l.shapes;if(Array.isArray(a))for(let c=0,h=a.length;c<h;c++){let u=a[c];s(e.shapes,u)}else s(e.shapes,a)}}if(this.isSkinnedMesh&&(r.bindMode=this.bindMode,r.bindMatrix=this.bindMatrix.toArray(),this.skeleton!==void 0&&(s(e.skeletons,this.skeleton),r.skeleton=this.skeleton.uuid)),this.material!==void 0)if(Array.isArray(this.material)){let l=[];for(let a=0,c=this.material.length;a<c;a++)l.push(s(e.materials,this.material[a]));r.material=l}else r.material=s(e.materials,this.material);if(this.children.length>0){r.children=[];for(let l=0;l<this.children.length;l++)r.children.push(this.children[l].toJSON(e).object)}if(this.animations.length>0){r.animations=[];for(let l=0;l<this.animations.length;l++){let a=this.animations[l];r.animations.push(s(e.animations,a))}}if(t){let l=o(e.geometries),a=o(e.materials),c=o(e.textures),h=o(e.images),u=o(e.shapes),f=o(e.skeletons),m=o(e.animations),g=o(e.nodes);l.length>0&&(i.geometries=l),a.length>0&&(i.materials=a),c.length>0&&(i.textures=c),h.length>0&&(i.images=h),u.length>0&&(i.shapes=u),f.length>0&&(i.skeletons=f),m.length>0&&(i.animations=m),g.length>0&&(i.nodes=g)}return i.object=r,i;function o(l){let a=[];for(let c in l){let h=l[c];delete h.metadata,a.push(h)}return a}}clone(e){return new this.constructor().copy(this,e)}copy(e,t=!0){if(this.name=e.name,this.up.copy(e.up),this.position.copy(e.position),this.rotation.order=e.rotation.order,this.quaternion.copy(e.quaternion),this.scale.copy(e.scale),this.matrix.copy(e.matrix),this.matrixWorld.copy(e.matrixWorld),this.matrixAutoUpdate=e.matrixAutoUpdate,this.matrixWorldAutoUpdate=e.matrixWorldAutoUpdate,this.matrixWorldNeedsUpdate=e.matrixWorldNeedsUpdate,this.layers.mask=e.layers.mask,this.visible=e.visible,this.castShadow=e.castShadow,this.receiveShadow=e.receiveShadow,this.frustumCulled=e.frustumCulled,this.renderOrder=e.renderOrder,this.animations=e.animations.slice(),this.userData=JSON.parse(JSON.stringify(e.userData)),t===!0)for(let i=0;i<e.children.length;i++){let r=e.children[i];this.add(r.clone())}return this}};Xt.DEFAULT_UP=new H(0,1,0);Xt.DEFAULT_MATRIX_AUTO_UPDATE=!0;Xt.DEFAULT_MATRIX_WORLD_AUTO_UPDATE=!0;var an=new H,Cn=new H,Ja=new H,Rn=new H,qi=new H,Xi=new H,eu=new H,$a=new H,Qa=new H,el=new H,tl=new pt,nl=new pt,il=new pt,Kn=class n{constructor(e=new H,t=new H,i=new H){this.a=e,this.b=t,this.c=i}static getNormal(e,t,i,r){r.subVectors(i,t),an.subVectors(e,t),r.cross(an);let s=r.lengthSq();return s>0?r.multiplyScalar(1/Math.sqrt(s)):r.set(0,0,0)}static getBarycoord(e,t,i,r,s){an.subVectors(r,t),Cn.subVectors(i,t),Ja.subVectors(e,t);let o=an.dot(an),l=an.dot(Cn),a=an.dot(Ja),c=Cn.dot(Cn),h=Cn.dot(Ja),u=o*c-l*l;if(u===0)return s.set(0,0,0),null;let f=1/u,m=(c*a-l*h)*f,g=(o*h-l*a)*f;return s.set(1-m-g,g,m)}static containsPoint(e,t,i,r){return this.getBarycoord(e,t,i,r,Rn)===null?!1:Rn.x>=0&&Rn.y>=0&&Rn.x+Rn.y<=1}static getInterpolation(e,t,i,r,s,o,l,a){return this.getBarycoord(e,t,i,r,Rn)===null?(a.x=0,a.y=0,"z"in a&&(a.z=0),"w"in a&&(a.w=0),null):(a.setScalar(0),a.addScaledVector(s,Rn.x),a.addScaledVector(o,Rn.y),a.addScaledVector(l,Rn.z),a)}static getInterpolatedAttribute(e,t,i,r,s,o){return tl.setScalar(0),nl.setScalar(0),il.setScalar(0),tl.fromBufferAttribute(e,t),nl.fromBufferAttribute(e,i),il.fromBufferAttribute(e,r),o.setScalar(0),o.addScaledVector(tl,s.x),o.addScaledVector(nl,s.y),o.addScaledVector(il,s.z),o}static isFrontFacing(e,t,i,r){return an.subVectors(i,t),Cn.subVectors(e,t),an.cross(Cn).dot(r)<0}set(e,t,i){return this.a.copy(e),this.b.copy(t),this.c.copy(i),this}setFromPointsAndIndices(e,t,i,r){return this.a.copy(e[t]),this.b.copy(e[i]),this.c.copy(e[r]),this}setFromAttributeAndIndices(e,t,i,r){return this.a.fromBufferAttribute(e,t),this.b.fromBufferAttribute(e,i),this.c.fromBufferAttribute(e,r),this}clone(){return new this.constructor().copy(this)}copy(e){return this.a.copy(e.a),this.b.copy(e.b),this.c.copy(e.c),this}getArea(){return an.subVectors(this.c,this.b),Cn.subVectors(this.a,this.b),an.cross(Cn).length()*.5}getMidpoint(e){return e.addVectors(this.a,this.b).add(this.c).multiplyScalar(1/3)}getNormal(e){return n.getNormal(this.a,this.b,this.c,e)}getPlane(e){return e.setFromCoplanarPoints(this.a,this.b,this.c)}getBarycoord(e,t){return n.getBarycoord(e,this.a,this.b,this.c,t)}getInterpolation(e,t,i,r,s){return n.getInterpolation(e,this.a,this.b,this.c,t,i,r,s)}containsPoint(e){return n.containsPoint(e,this.a,this.b,this.c)}isFrontFacing(e){return n.isFrontFacing(this.a,this.b,this.c,e)}intersectsBox(e){return e.intersectsTriangle(this)}closestPointToPoint(e,t){let i=this.a,r=this.b,s=this.c,o,l;qi.subVectors(r,i),Xi.subVectors(s,i),$a.subVectors(e,i);let a=qi.dot($a),c=Xi.dot($a);if(a<=0&&c<=0)return t.copy(i);Qa.subVectors(e,r);let h=qi.dot(Qa),u=Xi.dot(Qa);if(h>=0&&u<=h)return t.copy(r);let f=a*u-h*c;if(f<=0&&a>=0&&h<=0)return o=a/(a-h),t.copy(i).addScaledVector(qi,o);el.subVectors(e,s);let m=qi.dot(el),g=Xi.dot(el);if(g>=0&&m<=g)return t.copy(s);let v=m*c-a*g;if(v<=0&&c>=0&&g<=0)return l=c/(c-g),t.copy(i).addScaledVector(Xi,l);let p=h*g-m*u;if(p<=0&&u-h>=0&&m-g>=0)return eu.subVectors(s,r),l=(u-h)/(u-h+(m-g)),t.copy(r).addScaledVector(eu,l);let d=1/(p+v+f);return o=v*d,l=f*d,t.copy(i).addScaledVector(qi,o).addScaledVector(Xi,l)}equals(e){return e.a.equals(this.a)&&e.b.equals(this.b)&&e.c.equals(this.c)}},eh={aliceblue:15792383,antiquewhite:16444375,aqua:65535,aquamarine:8388564,azure:15794175,beige:16119260,bisque:16770244,black:0,blanchedalmond:16772045,blue:255,blueviolet:9055202,brown:10824234,burlywood:14596231,cadetblue:6266528,chartreuse:8388352,chocolate:13789470,coral:16744272,cornflowerblue:6591981,cornsilk:16775388,crimson:14423100,cyan:65535,darkblue:139,darkcyan:35723,darkgoldenrod:12092939,darkgray:11119017,darkgreen:25600,darkgrey:11119017,darkkhaki:12433259,darkmagenta:9109643,darkolivegreen:5597999,darkorange:16747520,darkorchid:10040012,darkred:9109504,darksalmon:15308410,darkseagreen:9419919,darkslateblue:4734347,darkslategray:3100495,darkslategrey:3100495,darkturquoise:52945,darkviolet:9699539,deeppink:16716947,deepskyblue:49151,dimgray:6908265,dimgrey:6908265,dodgerblue:2003199,firebrick:11674146,floralwhite:16775920,forestgreen:2263842,fuchsia:16711935,gainsboro:14474460,ghostwhite:16316671,gold:16766720,goldenrod:14329120,gray:8421504,green:32768,greenyellow:11403055,grey:8421504,honeydew:15794160,hotpink:16738740,indianred:13458524,indigo:4915330,ivory:16777200,khaki:15787660,lavender:15132410,lavenderblush:16773365,lawngreen:8190976,lemonchiffon:16775885,lightblue:11393254,lightcoral:15761536,lightcyan:14745599,lightgoldenrodyellow:16448210,lightgray:13882323,lightgreen:9498256,lightgrey:13882323,lightpink:16758465,lightsalmon:16752762,lightseagreen:2142890,lightskyblue:8900346,lightslategray:7833753,lightslategrey:7833753,lightsteelblue:11584734,lightyellow:16777184,lime:65280,limegreen:3329330,linen:16445670,magenta:16711935,maroon:8388608,mediumaquamarine:6737322,mediumblue:205,mediumorchid:12211667,mediumpurple:9662683,mediumseagreen:3978097,mediumslateblue:8087790,mediumspringgreen:64154,mediumturquoise:4772300,mediumvioletred:13047173,midnightblue:1644912,mintcream:16121850,mistyrose:16770273,moccasin:16770229,navajowhite:16768685,navy:128,oldlace:16643558,olive:8421376,olivedrab:7048739,orange:16753920,orangered:16729344,orchid:14315734,palegoldenrod:15657130,palegreen:10025880,paleturquoise:11529966,palevioletred:14381203,papayawhip:16773077,peachpuff:16767673,peru:13468991,pink:16761035,plum:14524637,powderblue:11591910,purple:8388736,rebeccapurple:6697881,red:16711680,rosybrown:12357519,royalblue:4286945,saddlebrown:9127187,salmon:16416882,sandybrown:16032864,seagreen:3050327,seashell:16774638,sienna:10506797,silver:12632256,skyblue:8900331,slateblue:6970061,slategray:7372944,slategrey:7372944,snow:16775930,springgreen:65407,steelblue:4620980,tan:13808780,teal:32896,thistle:14204888,tomato:16737095,turquoise:4251856,violet:15631086,wheat:16113331,white:16777215,whitesmoke:16119285,yellow:16776960,yellowgreen:10145074},Xn={h:0,s:0,l:0},Is={h:0,s:0,l:0};function rl(n,e,t){return t<0&&(t+=1),t>1&&(t-=1),t<1/6?n+(e-n)*6*t:t<1/2?e:t<2/3?n+(e-n)*6*(2/3-t):n}var We=class{constructor(e,t,i){return this.isColor=!0,this.r=1,this.g=1,this.b=1,this.set(e,t,i)}set(e,t,i){if(t===void 0&&i===void 0){let r=e;r&&r.isColor?this.copy(r):typeof r=="number"?this.setHex(r):typeof r=="string"&&this.setStyle(r)}else this.setRGB(e,t,i);return this}setScalar(e){return this.r=e,this.g=e,this.b=e,this}setHex(e,t=Wt){return e=Math.floor(e),this.r=(e>>16&255)/255,this.g=(e>>8&255)/255,this.b=(e&255)/255,Ke.colorSpaceToWorking(this,t),this}setRGB(e,t,i,r=Ke.workingColorSpace){return this.r=e,this.g=t,this.b=i,Ke.colorSpaceToWorking(this,r),this}setHSL(e,t,i,r=Ke.workingColorSpace){if(e=nf(e,1),t=Xe(t,0,1),i=Xe(i,0,1),t===0)this.r=this.g=this.b=i;else{let s=i<=.5?i*(1+t):i+t-i*t,o=2*i-s;this.r=rl(o,s,e+1/3),this.g=rl(o,s,e),this.b=rl(o,s,e-1/3)}return Ke.colorSpaceToWorking(this,r),this}setStyle(e,t=Wt){function i(s){s!==void 0&&parseFloat(s)<1&&console.warn("THREE.Color: Alpha component of "+e+" will be ignored.")}let r;if(r=/^(\w+)\(([^\)]*)\)/.exec(e)){let s,o=r[1],l=r[2];switch(o){case"rgb":case"rgba":if(s=/^\s*(\d+)\s*,\s*(\d+)\s*,\s*(\d+)\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(l))return i(s[4]),this.setRGB(Math.min(255,parseInt(s[1],10))/255,Math.min(255,parseInt(s[2],10))/255,Math.min(255,parseInt(s[3],10))/255,t);if(s=/^\s*(\d+)\%\s*,\s*(\d+)\%\s*,\s*(\d+)\%\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(l))return i(s[4]),this.setRGB(Math.min(100,parseInt(s[1],10))/100,Math.min(100,parseInt(s[2],10))/100,Math.min(100,parseInt(s[3],10))/100,t);break;case"hsl":case"hsla":if(s=/^\s*(\d*\.?\d+)\s*,\s*(\d*\.?\d+)\%\s*,\s*(\d*\.?\d+)\%\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(l))return i(s[4]),this.setHSL(parseFloat(s[1])/360,parseFloat(s[2])/100,parseFloat(s[3])/100,t);break;default:console.warn("THREE.Color: Unknown color model "+e)}}else if(r=/^\#([A-Fa-f\d]+)$/.exec(e)){let s=r[1],o=s.length;if(o===3)return this.setRGB(parseInt(s.charAt(0),16)/15,parseInt(s.charAt(1),16)/15,parseInt(s.charAt(2),16)/15,t);if(o===6)return this.setHex(parseInt(s,16),t);console.warn("THREE.Color: Invalid hex color "+e)}else if(e&&e.length>0)return this.setColorName(e,t);return this}setColorName(e,t=Wt){let i=eh[e.toLowerCase()];return i!==void 0?this.setHex(i,t):console.warn("THREE.Color: Unknown color "+e),this}clone(){return new this.constructor(this.r,this.g,this.b)}copy(e){return this.r=e.r,this.g=e.g,this.b=e.b,this}copySRGBToLinear(e){return this.r=In(e.r),this.g=In(e.g),this.b=In(e.b),this}copyLinearToSRGB(e){return this.r=Ji(e.r),this.g=Ji(e.g),this.b=Ji(e.b),this}convertSRGBToLinear(){return this.copySRGBToLinear(this),this}convertLinearToSRGB(){return this.copyLinearToSRGB(this),this}getHex(e=Wt){return Ke.workingToColorSpace(At.copy(this),e),Math.round(Xe(At.r*255,0,255))*65536+Math.round(Xe(At.g*255,0,255))*256+Math.round(Xe(At.b*255,0,255))}getHexString(e=Wt){return("000000"+this.getHex(e).toString(16)).slice(-6)}getHSL(e,t=Ke.workingColorSpace){Ke.workingToColorSpace(At.copy(this),t);let i=At.r,r=At.g,s=At.b,o=Math.max(i,r,s),l=Math.min(i,r,s),a,c,h=(l+o)/2;if(l===o)a=0,c=0;else{let u=o-l;switch(c=h<=.5?u/(o+l):u/(2-o-l),o){case i:a=(r-s)/u+(r<s?6:0);break;case r:a=(s-i)/u+2;break;case s:a=(i-r)/u+4;break}a/=6}return e.h=a,e.s=c,e.l=h,e}getRGB(e,t=Ke.workingColorSpace){return Ke.workingToColorSpace(At.copy(this),t),e.r=At.r,e.g=At.g,e.b=At.b,e}getStyle(e=Wt){Ke.workingToColorSpace(At.copy(this),e);let t=At.r,i=At.g,r=At.b;return e!==Wt?`color(${e} ${t.toFixed(3)} ${i.toFixed(3)} ${r.toFixed(3)})`:`rgb(${Math.round(t*255)},${Math.round(i*255)},${Math.round(r*255)})`}offsetHSL(e,t,i){return this.getHSL(Xn),this.setHSL(Xn.h+e,Xn.s+t,Xn.l+i)}add(e){return this.r+=e.r,this.g+=e.g,this.b+=e.b,this}addColors(e,t){return this.r=e.r+t.r,this.g=e.g+t.g,this.b=e.b+t.b,this}addScalar(e){return this.r+=e,this.g+=e,this.b+=e,this}sub(e){return this.r=Math.max(0,this.r-e.r),this.g=Math.max(0,this.g-e.g),this.b=Math.max(0,this.b-e.b),this}multiply(e){return this.r*=e.r,this.g*=e.g,this.b*=e.b,this}multiplyScalar(e){return this.r*=e,this.g*=e,this.b*=e,this}lerp(e,t){return this.r+=(e.r-this.r)*t,this.g+=(e.g-this.g)*t,this.b+=(e.b-this.b)*t,this}lerpColors(e,t,i){return this.r=e.r+(t.r-e.r)*i,this.g=e.g+(t.g-e.g)*i,this.b=e.b+(t.b-e.b)*i,this}lerpHSL(e,t){this.getHSL(Xn),e.getHSL(Is);let i=za(Xn.h,Is.h,t),r=za(Xn.s,Is.s,t),s=za(Xn.l,Is.l,t);return this.setHSL(i,r,s),this}setFromVector3(e){return this.r=e.x,this.g=e.y,this.b=e.z,this}applyMatrix3(e){let t=this.r,i=this.g,r=this.b,s=e.elements;return this.r=s[0]*t+s[3]*i+s[6]*r,this.g=s[1]*t+s[4]*i+s[7]*r,this.b=s[2]*t+s[5]*i+s[8]*r,this}equals(e){return e.r===this.r&&e.g===this.g&&e.b===this.b}fromArray(e,t=0){return this.r=e[t],this.g=e[t+1],this.b=e[t+2],this}toArray(e=[],t=0){return e[t]=this.r,e[t+1]=this.g,e[t+2]=this.b,e}fromBufferAttribute(e,t){return this.r=e.getX(t),this.g=e.getY(t),this.b=e.getZ(t),this}toJSON(){return this.getHex()}*[Symbol.iterator](){yield this.r,yield this.g,yield this.b}},At=new We;We.NAMES=eh;var pf=0,Qn=class extends Dn{constructor(){super(),this.isMaterial=!0,Object.defineProperty(this,"id",{value:pf++}),this.uuid=ns(),this.name="",this.type="Material",this.blending=vi,this.side=Ln,this.vertexColors=!1,this.opacity=1,this.transparent=!1,this.alphaHash=!1,this.blendSrc=js,this.blendDst=qs,this.blendEquation=Jn,this.blendSrcAlpha=null,this.blendDstAlpha=null,this.blendEquationAlpha=null,this.blendColor=new We(0,0,0),this.blendAlpha=0,this.depthFunc=yi,this.depthTest=!0,this.depthWrite=!0,this.stencilWriteMask=255,this.stencilFunc=dl,this.stencilRef=0,this.stencilFuncMask=255,this.stencilFail=gi,this.stencilZFail=gi,this.stencilZPass=gi,this.stencilWrite=!1,this.clippingPlanes=null,this.clipIntersection=!1,this.clipShadows=!1,this.shadowSide=null,this.colorWrite=!0,this.precision=null,this.polygonOffset=!1,this.polygonOffsetFactor=0,this.polygonOffsetUnits=0,this.dithering=!1,this.alphaToCoverage=!1,this.premultipliedAlpha=!1,this.forceSinglePass=!1,this.allowOverride=!0,this.visible=!0,this.toneMapped=!0,this.userData={},this.version=0,this._alphaTest=0}get alphaTest(){return this._alphaTest}set alphaTest(e){this._alphaTest>0!=e>0&&this.version++,this._alphaTest=e}onBeforeRender(){}onBeforeCompile(){}customProgramCacheKey(){return this.onBeforeCompile.toString()}setValues(e){if(e!==void 0)for(let t in e){let i=e[t];if(i===void 0){console.warn(`THREE.Material: parameter '${t}' has value of undefined.`);continue}let r=this[t];if(r===void 0){console.warn(`THREE.Material: '${t}' is not a property of THREE.${this.type}.`);continue}r&&r.isColor?r.set(i):r&&r.isVector3&&i&&i.isVector3?r.copy(i):this[t]=i}}toJSON(e){let t=e===void 0||typeof e=="string";t&&(e={textures:{},images:{}});let i={metadata:{version:4.7,type:"Material",generator:"Material.toJSON"}};i.uuid=this.uuid,i.type=this.type,this.name!==""&&(i.name=this.name),this.color&&this.color.isColor&&(i.color=this.color.getHex()),this.roughness!==void 0&&(i.roughness=this.roughness),this.metalness!==void 0&&(i.metalness=this.metalness),this.sheen!==void 0&&(i.sheen=this.sheen),this.sheenColor&&this.sheenColor.isColor&&(i.sheenColor=this.sheenColor.getHex()),this.sheenRoughness!==void 0&&(i.sheenRoughness=this.sheenRoughness),this.emissive&&this.emissive.isColor&&(i.emissive=this.emissive.getHex()),this.emissiveIntensity!==void 0&&this.emissiveIntensity!==1&&(i.emissiveIntensity=this.emissiveIntensity),this.specular&&this.specular.isColor&&(i.specular=this.specular.getHex()),this.specularIntensity!==void 0&&(i.specularIntensity=this.specularIntensity),this.specularColor&&this.specularColor.isColor&&(i.specularColor=this.specularColor.getHex()),this.shininess!==void 0&&(i.shininess=this.shininess),this.clearcoat!==void 0&&(i.clearcoat=this.clearcoat),this.clearcoatRoughness!==void 0&&(i.clearcoatRoughness=this.clearcoatRoughness),this.clearcoatMap&&this.clearcoatMap.isTexture&&(i.clearcoatMap=this.clearcoatMap.toJSON(e).uuid),this.clearcoatRoughnessMap&&this.clearcoatRoughnessMap.isTexture&&(i.clearcoatRoughnessMap=this.clearcoatRoughnessMap.toJSON(e).uuid),this.clearcoatNormalMap&&this.clearcoatNormalMap.isTexture&&(i.clearcoatNormalMap=this.clearcoatNormalMap.toJSON(e).uuid,i.clearcoatNormalScale=this.clearcoatNormalScale.toArray()),this.sheenColorMap&&this.sheenColorMap.isTexture&&(i.sheenColorMap=this.sheenColorMap.toJSON(e).uuid),this.sheenRoughnessMap&&this.sheenRoughnessMap.isTexture&&(i.sheenRoughnessMap=this.sheenRoughnessMap.toJSON(e).uuid),this.dispersion!==void 0&&(i.dispersion=this.dispersion),this.iridescence!==void 0&&(i.iridescence=this.iridescence),this.iridescenceIOR!==void 0&&(i.iridescenceIOR=this.iridescenceIOR),this.iridescenceThicknessRange!==void 0&&(i.iridescenceThicknessRange=this.iridescenceThicknessRange),this.iridescenceMap&&this.iridescenceMap.isTexture&&(i.iridescenceMap=this.iridescenceMap.toJSON(e).uuid),this.iridescenceThicknessMap&&this.iridescenceThicknessMap.isTexture&&(i.iridescenceThicknessMap=this.iridescenceThicknessMap.toJSON(e).uuid),this.anisotropy!==void 0&&(i.anisotropy=this.anisotropy),this.anisotropyRotation!==void 0&&(i.anisotropyRotation=this.anisotropyRotation),this.anisotropyMap&&this.anisotropyMap.isTexture&&(i.anisotropyMap=this.anisotropyMap.toJSON(e).uuid),this.map&&this.map.isTexture&&(i.map=this.map.toJSON(e).uuid),this.matcap&&this.matcap.isTexture&&(i.matcap=this.matcap.toJSON(e).uuid),this.alphaMap&&this.alphaMap.isTexture&&(i.alphaMap=this.alphaMap.toJSON(e).uuid),this.lightMap&&this.lightMap.isTexture&&(i.lightMap=this.lightMap.toJSON(e).uuid,i.lightMapIntensity=this.lightMapIntensity),this.aoMap&&this.aoMap.isTexture&&(i.aoMap=this.aoMap.toJSON(e).uuid,i.aoMapIntensity=this.aoMapIntensity),this.bumpMap&&this.bumpMap.isTexture&&(i.bumpMap=this.bumpMap.toJSON(e).uuid,i.bumpScale=this.bumpScale),this.normalMap&&this.normalMap.isTexture&&(i.normalMap=this.normalMap.toJSON(e).uuid,i.normalMapType=this.normalMapType,i.normalScale=this.normalScale.toArray()),this.displacementMap&&this.displacementMap.isTexture&&(i.displacementMap=this.displacementMap.toJSON(e).uuid,i.displacementScale=this.displacementScale,i.displacementBias=this.displacementBias),this.roughnessMap&&this.roughnessMap.isTexture&&(i.roughnessMap=this.roughnessMap.toJSON(e).uuid),this.metalnessMap&&this.metalnessMap.isTexture&&(i.metalnessMap=this.metalnessMap.toJSON(e).uuid),this.emissiveMap&&this.emissiveMap.isTexture&&(i.emissiveMap=this.emissiveMap.toJSON(e).uuid),this.specularMap&&this.specularMap.isTexture&&(i.specularMap=this.specularMap.toJSON(e).uuid),this.specularIntensityMap&&this.specularIntensityMap.isTexture&&(i.specularIntensityMap=this.specularIntensityMap.toJSON(e).uuid),this.specularColorMap&&this.specularColorMap.isTexture&&(i.specularColorMap=this.specularColorMap.toJSON(e).uuid),this.envMap&&this.envMap.isTexture&&(i.envMap=this.envMap.toJSON(e).uuid,this.combine!==void 0&&(i.combine=this.combine)),this.envMapRotation!==void 0&&(i.envMapRotation=this.envMapRotation.toArray()),this.envMapIntensity!==void 0&&(i.envMapIntensity=this.envMapIntensity),this.reflectivity!==void 0&&(i.reflectivity=this.reflectivity),this.refractionRatio!==void 0&&(i.refractionRatio=this.refractionRatio),this.gradientMap&&this.gradientMap.isTexture&&(i.gradientMap=this.gradientMap.toJSON(e).uuid),this.transmission!==void 0&&(i.transmission=this.transmission),this.transmissionMap&&this.transmissionMap.isTexture&&(i.transmissionMap=this.transmissionMap.toJSON(e).uuid),this.thickness!==void 0&&(i.thickness=this.thickness),this.thicknessMap&&this.thicknessMap.isTexture&&(i.thicknessMap=this.thicknessMap.toJSON(e).uuid),this.attenuationDistance!==void 0&&this.attenuationDistance!==1/0&&(i.attenuationDistance=this.attenuationDistance),this.attenuationColor!==void 0&&(i.attenuationColor=this.attenuationColor.getHex()),this.size!==void 0&&(i.size=this.size),this.shadowSide!==null&&(i.shadowSide=this.shadowSide),this.sizeAttenuation!==void 0&&(i.sizeAttenuation=this.sizeAttenuation),this.blending!==vi&&(i.blending=this.blending),this.side!==Ln&&(i.side=this.side),this.vertexColors===!0&&(i.vertexColors=!0),this.opacity<1&&(i.opacity=this.opacity),this.transparent===!0&&(i.transparent=!0),this.blendSrc!==js&&(i.blendSrc=this.blendSrc),this.blendDst!==qs&&(i.blendDst=this.blendDst),this.blendEquation!==Jn&&(i.blendEquation=this.blendEquation),this.blendSrcAlpha!==null&&(i.blendSrcAlpha=this.blendSrcAlpha),this.blendDstAlpha!==null&&(i.blendDstAlpha=this.blendDstAlpha),this.blendEquationAlpha!==null&&(i.blendEquationAlpha=this.blendEquationAlpha),this.blendColor&&this.blendColor.isColor&&(i.blendColor=this.blendColor.getHex()),this.blendAlpha!==0&&(i.blendAlpha=this.blendAlpha),this.depthFunc!==yi&&(i.depthFunc=this.depthFunc),this.depthTest===!1&&(i.depthTest=this.depthTest),this.depthWrite===!1&&(i.depthWrite=this.depthWrite),this.colorWrite===!1&&(i.colorWrite=this.colorWrite),this.stencilWriteMask!==255&&(i.stencilWriteMask=this.stencilWriteMask),this.stencilFunc!==dl&&(i.stencilFunc=this.stencilFunc),this.stencilRef!==0&&(i.stencilRef=this.stencilRef),this.stencilFuncMask!==255&&(i.stencilFuncMask=this.stencilFuncMask),this.stencilFail!==gi&&(i.stencilFail=this.stencilFail),this.stencilZFail!==gi&&(i.stencilZFail=this.stencilZFail),this.stencilZPass!==gi&&(i.stencilZPass=this.stencilZPass),this.stencilWrite===!0&&(i.stencilWrite=this.stencilWrite),this.rotation!==void 0&&this.rotation!==0&&(i.rotation=this.rotation),this.polygonOffset===!0&&(i.polygonOffset=!0),this.polygonOffsetFactor!==0&&(i.polygonOffsetFactor=this.polygonOffsetFactor),this.polygonOffsetUnits!==0&&(i.polygonOffsetUnits=this.polygonOffsetUnits),this.linewidth!==void 0&&this.linewidth!==1&&(i.linewidth=this.linewidth),this.dashSize!==void 0&&(i.dashSize=this.dashSize),this.gapSize!==void 0&&(i.gapSize=this.gapSize),this.scale!==void 0&&(i.scale=this.scale),this.dithering===!0&&(i.dithering=!0),this.alphaTest>0&&(i.alphaTest=this.alphaTest),this.alphaHash===!0&&(i.alphaHash=!0),this.alphaToCoverage===!0&&(i.alphaToCoverage=!0),this.premultipliedAlpha===!0&&(i.premultipliedAlpha=!0),this.forceSinglePass===!0&&(i.forceSinglePass=!0),this.wireframe===!0&&(i.wireframe=!0),this.wireframeLinewidth>1&&(i.wireframeLinewidth=this.wireframeLinewidth),this.wireframeLinecap!=="round"&&(i.wireframeLinecap=this.wireframeLinecap),this.wireframeLinejoin!=="round"&&(i.wireframeLinejoin=this.wireframeLinejoin),this.flatShading===!0&&(i.flatShading=!0),this.visible===!1&&(i.visible=!1),this.toneMapped===!1&&(i.toneMapped=!1),this.fog===!1&&(i.fog=!1),Object.keys(this.userData).length>0&&(i.userData=this.userData);function r(s){let o=[];for(let l in s){let a=s[l];delete a.metadata,o.push(a)}return o}if(t){let s=r(e.textures),o=r(e.images);s.length>0&&(i.textures=s),o.length>0&&(i.images=o)}return i}clone(){return new this.constructor().copy(this)}copy(e){this.name=e.name,this.blending=e.blending,this.side=e.side,this.vertexColors=e.vertexColors,this.opacity=e.opacity,this.transparent=e.transparent,this.blendSrc=e.blendSrc,this.blendDst=e.blendDst,this.blendEquation=e.blendEquation,this.blendSrcAlpha=e.blendSrcAlpha,this.blendDstAlpha=e.blendDstAlpha,this.blendEquationAlpha=e.blendEquationAlpha,this.blendColor.copy(e.blendColor),this.blendAlpha=e.blendAlpha,this.depthFunc=e.depthFunc,this.depthTest=e.depthTest,this.depthWrite=e.depthWrite,this.stencilWriteMask=e.stencilWriteMask,this.stencilFunc=e.stencilFunc,this.stencilRef=e.stencilRef,this.stencilFuncMask=e.stencilFuncMask,this.stencilFail=e.stencilFail,this.stencilZFail=e.stencilZFail,this.stencilZPass=e.stencilZPass,this.stencilWrite=e.stencilWrite;let t=e.clippingPlanes,i=null;if(t!==null){let r=t.length;i=new Array(r);for(let s=0;s!==r;++s)i[s]=t[s].clone()}return this.clippingPlanes=i,this.clipIntersection=e.clipIntersection,this.clipShadows=e.clipShadows,this.shadowSide=e.shadowSide,this.colorWrite=e.colorWrite,this.precision=e.precision,this.polygonOffset=e.polygonOffset,this.polygonOffsetFactor=e.polygonOffsetFactor,this.polygonOffsetUnits=e.polygonOffsetUnits,this.dithering=e.dithering,this.alphaTest=e.alphaTest,this.alphaHash=e.alphaHash,this.alphaToCoverage=e.alphaToCoverage,this.premultipliedAlpha=e.premultipliedAlpha,this.forceSinglePass=e.forceSinglePass,this.visible=e.visible,this.toneMapped=e.toneMapped,this.userData=JSON.parse(JSON.stringify(e.userData)),this}dispose(){this.dispatchEvent({type:"dispose"})}set needsUpdate(e){e===!0&&this.version++}},ei=class extends Qn{constructor(e){super(),this.isMeshBasicMaterial=!0,this.type="MeshBasicMaterial",this.color=new We(16777215),this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.specularMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new mn,this.combine=_l,this.reflectivity=1,this.refractionRatio=.98,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.map=e.map,this.lightMap=e.lightMap,this.lightMapIntensity=e.lightMapIntensity,this.aoMap=e.aoMap,this.aoMapIntensity=e.aoMapIntensity,this.specularMap=e.specularMap,this.alphaMap=e.alphaMap,this.envMap=e.envMap,this.envMapRotation.copy(e.envMapRotation),this.combine=e.combine,this.reflectivity=e.reflectivity,this.refractionRatio=e.refractionRatio,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.wireframeLinecap=e.wireframeLinecap,this.wireframeLinejoin=e.wireframeLinejoin,this.fog=e.fog,this}};var vt=new H,Ls=new nt,mf=0,jt=class{constructor(e,t,i=!1){if(Array.isArray(e))throw new TypeError("THREE.BufferAttribute: array should be a Typed Array.");this.isBufferAttribute=!0,Object.defineProperty(this,"id",{value:mf++}),this.name="",this.array=e,this.itemSize=t,this.count=e!==void 0?e.length/t:0,this.normalized=i,this.usage=fl,this.updateRanges=[],this.gpuType=yn,this.version=0}onUploadCallback(){}set needsUpdate(e){e===!0&&this.version++}setUsage(e){return this.usage=e,this}addUpdateRange(e,t){this.updateRanges.push({start:e,count:t})}clearUpdateRanges(){this.updateRanges.length=0}copy(e){return this.name=e.name,this.array=new e.array.constructor(e.array),this.itemSize=e.itemSize,this.count=e.count,this.normalized=e.normalized,this.usage=e.usage,this.gpuType=e.gpuType,this}copyAt(e,t,i){e*=this.itemSize,i*=t.itemSize;for(let r=0,s=this.itemSize;r<s;r++)this.array[e+r]=t.array[i+r];return this}copyArray(e){return this.array.set(e),this}applyMatrix3(e){if(this.itemSize===2)for(let t=0,i=this.count;t<i;t++)Ls.fromBufferAttribute(this,t),Ls.applyMatrix3(e),this.setXY(t,Ls.x,Ls.y);else if(this.itemSize===3)for(let t=0,i=this.count;t<i;t++)vt.fromBufferAttribute(this,t),vt.applyMatrix3(e),this.setXYZ(t,vt.x,vt.y,vt.z);return this}applyMatrix4(e){for(let t=0,i=this.count;t<i;t++)vt.fromBufferAttribute(this,t),vt.applyMatrix4(e),this.setXYZ(t,vt.x,vt.y,vt.z);return this}applyNormalMatrix(e){for(let t=0,i=this.count;t<i;t++)vt.fromBufferAttribute(this,t),vt.applyNormalMatrix(e),this.setXYZ(t,vt.x,vt.y,vt.z);return this}transformDirection(e){for(let t=0,i=this.count;t<i;t++)vt.fromBufferAttribute(this,t),vt.transformDirection(e),this.setXYZ(t,vt.x,vt.y,vt.z);return this}set(e,t=0){return this.array.set(e,t),this}getComponent(e,t){let i=this.array[e*this.itemSize+t];return this.normalized&&(i=Tr(i,this.array)),i}setComponent(e,t,i){return this.normalized&&(i=Ot(i,this.array)),this.array[e*this.itemSize+t]=i,this}getX(e){let t=this.array[e*this.itemSize];return this.normalized&&(t=Tr(t,this.array)),t}setX(e,t){return this.normalized&&(t=Ot(t,this.array)),this.array[e*this.itemSize]=t,this}getY(e){let t=this.array[e*this.itemSize+1];return this.normalized&&(t=Tr(t,this.array)),t}setY(e,t){return this.normalized&&(t=Ot(t,this.array)),this.array[e*this.itemSize+1]=t,this}getZ(e){let t=this.array[e*this.itemSize+2];return this.normalized&&(t=Tr(t,this.array)),t}setZ(e,t){return this.normalized&&(t=Ot(t,this.array)),this.array[e*this.itemSize+2]=t,this}getW(e){let t=this.array[e*this.itemSize+3];return this.normalized&&(t=Tr(t,this.array)),t}setW(e,t){return this.normalized&&(t=Ot(t,this.array)),this.array[e*this.itemSize+3]=t,this}setXY(e,t,i){return e*=this.itemSize,this.normalized&&(t=Ot(t,this.array),i=Ot(i,this.array)),this.array[e+0]=t,this.array[e+1]=i,this}setXYZ(e,t,i,r){return e*=this.itemSize,this.normalized&&(t=Ot(t,this.array),i=Ot(i,this.array),r=Ot(r,this.array)),this.array[e+0]=t,this.array[e+1]=i,this.array[e+2]=r,this}setXYZW(e,t,i,r,s){return e*=this.itemSize,this.normalized&&(t=Ot(t,this.array),i=Ot(i,this.array),r=Ot(r,this.array),s=Ot(s,this.array)),this.array[e+0]=t,this.array[e+1]=i,this.array[e+2]=r,this.array[e+3]=s,this}onUpload(e){return this.onUploadCallback=e,this}clone(){return new this.constructor(this.array,this.itemSize).copy(this)}toJSON(){let e={itemSize:this.itemSize,type:this.array.constructor.name,array:Array.from(this.array),normalized:this.normalized};return this.name!==""&&(e.name=this.name),this.usage!==fl&&(e.usage=this.usage),e}};var Br=class extends jt{constructor(e,t,i){super(new Uint16Array(e),t,i)}};var zr=class extends jt{constructor(e,t,i){super(new Uint32Array(e),t,i)}};var _t=class extends jt{constructor(e,t,i){super(new Float32Array(e),t,i)}},gf=0,Jt=new yt,sl=new Xt,Yi=new H,Gt=new $n,Pr=new $n,wt=new H,kt=class n extends Dn{constructor(){super(),this.isBufferGeometry=!0,Object.defineProperty(this,"id",{value:gf++}),this.uuid=ns(),this.name="",this.type="BufferGeometry",this.index=null,this.indirect=null,this.attributes={},this.morphAttributes={},this.morphTargetsRelative=!1,this.groups=[],this.boundingBox=null,this.boundingSphere=null,this.drawRange={start:0,count:1/0},this.userData={}}getIndex(){return this.index}setIndex(e){return Array.isArray(e)?this.index=new(Il(e)?zr:Br)(e,1):this.index=e,this}setIndirect(e){return this.indirect=e,this}getIndirect(){return this.indirect}getAttribute(e){return this.attributes[e]}setAttribute(e,t){return this.attributes[e]=t,this}deleteAttribute(e){return delete this.attributes[e],this}hasAttribute(e){return this.attributes[e]!==void 0}addGroup(e,t,i=0){this.groups.push({start:e,count:t,materialIndex:i})}clearGroups(){this.groups=[]}setDrawRange(e,t){this.drawRange.start=e,this.drawRange.count=t}applyMatrix4(e){let t=this.attributes.position;t!==void 0&&(t.applyMatrix4(e),t.needsUpdate=!0);let i=this.attributes.normal;if(i!==void 0){let s=new He().getNormalMatrix(e);i.applyNormalMatrix(s),i.needsUpdate=!0}let r=this.attributes.tangent;return r!==void 0&&(r.transformDirection(e),r.needsUpdate=!0),this.boundingBox!==null&&this.computeBoundingBox(),this.boundingSphere!==null&&this.computeBoundingSphere(),this}applyQuaternion(e){return Jt.makeRotationFromQuaternion(e),this.applyMatrix4(Jt),this}rotateX(e){return Jt.makeRotationX(e),this.applyMatrix4(Jt),this}rotateY(e){return Jt.makeRotationY(e),this.applyMatrix4(Jt),this}rotateZ(e){return Jt.makeRotationZ(e),this.applyMatrix4(Jt),this}translate(e,t,i){return Jt.makeTranslation(e,t,i),this.applyMatrix4(Jt),this}scale(e,t,i){return Jt.makeScale(e,t,i),this.applyMatrix4(Jt),this}lookAt(e){return sl.lookAt(e),sl.updateMatrix(),this.applyMatrix4(sl.matrix),this}center(){return this.computeBoundingBox(),this.boundingBox.getCenter(Yi).negate(),this.translate(Yi.x,Yi.y,Yi.z),this}setFromPoints(e){let t=this.getAttribute("position");if(t===void 0){let i=[];for(let r=0,s=e.length;r<s;r++){let o=e[r];i.push(o.x,o.y,o.z||0)}this.setAttribute("position",new _t(i,3))}else{let i=Math.min(e.length,t.count);for(let r=0;r<i;r++){let s=e[r];t.setXYZ(r,s.x,s.y,s.z||0)}e.length>t.count&&console.warn("THREE.BufferGeometry: Buffer size too small for points data. Use .dispose() and create a new geometry."),t.needsUpdate=!0}return this}computeBoundingBox(){this.boundingBox===null&&(this.boundingBox=new $n);let e=this.attributes.position,t=this.morphAttributes.position;if(e&&e.isGLBufferAttribute){console.error("THREE.BufferGeometry.computeBoundingBox(): GLBufferAttribute requires a manual bounding box.",this),this.boundingBox.set(new H(-1/0,-1/0,-1/0),new H(1/0,1/0,1/0));return}if(e!==void 0){if(this.boundingBox.setFromBufferAttribute(e),t)for(let i=0,r=t.length;i<r;i++){let s=t[i];Gt.setFromBufferAttribute(s),this.morphTargetsRelative?(wt.addVectors(this.boundingBox.min,Gt.min),this.boundingBox.expandByPoint(wt),wt.addVectors(this.boundingBox.max,Gt.max),this.boundingBox.expandByPoint(wt)):(this.boundingBox.expandByPoint(Gt.min),this.boundingBox.expandByPoint(Gt.max))}}else this.boundingBox.makeEmpty();(isNaN(this.boundingBox.min.x)||isNaN(this.boundingBox.min.y)||isNaN(this.boundingBox.min.z))&&console.error('THREE.BufferGeometry.computeBoundingBox(): Computed min/max have NaN values. The "position" attribute is likely to have NaN values.',this)}computeBoundingSphere(){this.boundingSphere===null&&(this.boundingSphere=new xi);let e=this.attributes.position,t=this.morphAttributes.position;if(e&&e.isGLBufferAttribute){console.error("THREE.BufferGeometry.computeBoundingSphere(): GLBufferAttribute requires a manual bounding sphere.",this),this.boundingSphere.set(new H,1/0);return}if(e){let i=this.boundingSphere.center;if(Gt.setFromBufferAttribute(e),t)for(let s=0,o=t.length;s<o;s++){let l=t[s];Pr.setFromBufferAttribute(l),this.morphTargetsRelative?(wt.addVectors(Gt.min,Pr.min),Gt.expandByPoint(wt),wt.addVectors(Gt.max,Pr.max),Gt.expandByPoint(wt)):(Gt.expandByPoint(Pr.min),Gt.expandByPoint(Pr.max))}Gt.getCenter(i);let r=0;for(let s=0,o=e.count;s<o;s++)wt.fromBufferAttribute(e,s),r=Math.max(r,i.distanceToSquared(wt));if(t)for(let s=0,o=t.length;s<o;s++){let l=t[s],a=this.morphTargetsRelative;for(let c=0,h=l.count;c<h;c++)wt.fromBufferAttribute(l,c),a&&(Yi.fromBufferAttribute(e,c),wt.add(Yi)),r=Math.max(r,i.distanceToSquared(wt))}this.boundingSphere.radius=Math.sqrt(r),isNaN(this.boundingSphere.radius)&&console.error('THREE.BufferGeometry.computeBoundingSphere(): Computed radius is NaN. The "position" attribute is likely to have NaN values.',this)}}computeTangents(){let e=this.index,t=this.attributes;if(e===null||t.position===void 0||t.normal===void 0||t.uv===void 0){console.error("THREE.BufferGeometry: .computeTangents() failed. Missing required attributes (index, position, normal or uv)");return}let i=t.position,r=t.normal,s=t.uv;this.hasAttribute("tangent")===!1&&this.setAttribute("tangent",new jt(new Float32Array(4*i.count),4));let o=this.getAttribute("tangent"),l=[],a=[];for(let P=0;P<i.count;P++)l[P]=new H,a[P]=new H;let c=new H,h=new H,u=new H,f=new nt,m=new nt,g=new nt,v=new H,p=new H;function d(P,b,S){c.fromBufferAttribute(i,P),h.fromBufferAttribute(i,b),u.fromBufferAttribute(i,S),f.fromBufferAttribute(s,P),m.fromBufferAttribute(s,b),g.fromBufferAttribute(s,S),h.sub(c),u.sub(c),m.sub(f),g.sub(f);let I=1/(m.x*g.y-g.x*m.y);isFinite(I)&&(v.copy(h).multiplyScalar(g.y).addScaledVector(u,-m.y).multiplyScalar(I),p.copy(u).multiplyScalar(m.x).addScaledVector(h,-g.x).multiplyScalar(I),l[P].add(v),l[b].add(v),l[S].add(v),a[P].add(p),a[b].add(p),a[S].add(p))}let y=this.groups;y.length===0&&(y=[{start:0,count:e.count}]);for(let P=0,b=y.length;P<b;++P){let S=y[P],I=S.start,O=S.count;for(let k=I,z=I+O;k<z;k+=3)d(e.getX(k+0),e.getX(k+1),e.getX(k+2))}let M=new H,_=new H,E=new H,T=new H;function A(P){E.fromBufferAttribute(r,P),T.copy(E);let b=l[P];M.copy(b),M.sub(E.multiplyScalar(E.dot(b))).normalize(),_.crossVectors(T,b);let I=_.dot(a[P])<0?-1:1;o.setXYZW(P,M.x,M.y,M.z,I)}for(let P=0,b=y.length;P<b;++P){let S=y[P],I=S.start,O=S.count;for(let k=I,z=I+O;k<z;k+=3)A(e.getX(k+0)),A(e.getX(k+1)),A(e.getX(k+2))}}computeVertexNormals(){let e=this.index,t=this.getAttribute("position");if(t!==void 0){let i=this.getAttribute("normal");if(i===void 0)i=new jt(new Float32Array(t.count*3),3),this.setAttribute("normal",i);else for(let f=0,m=i.count;f<m;f++)i.setXYZ(f,0,0,0);let r=new H,s=new H,o=new H,l=new H,a=new H,c=new H,h=new H,u=new H;if(e)for(let f=0,m=e.count;f<m;f+=3){let g=e.getX(f+0),v=e.getX(f+1),p=e.getX(f+2);r.fromBufferAttribute(t,g),s.fromBufferAttribute(t,v),o.fromBufferAttribute(t,p),h.subVectors(o,s),u.subVectors(r,s),h.cross(u),l.fromBufferAttribute(i,g),a.fromBufferAttribute(i,v),c.fromBufferAttribute(i,p),l.add(h),a.add(h),c.add(h),i.setXYZ(g,l.x,l.y,l.z),i.setXYZ(v,a.x,a.y,a.z),i.setXYZ(p,c.x,c.y,c.z)}else for(let f=0,m=t.count;f<m;f+=3)r.fromBufferAttribute(t,f+0),s.fromBufferAttribute(t,f+1),o.fromBufferAttribute(t,f+2),h.subVectors(o,s),u.subVectors(r,s),h.cross(u),i.setXYZ(f+0,h.x,h.y,h.z),i.setXYZ(f+1,h.x,h.y,h.z),i.setXYZ(f+2,h.x,h.y,h.z);this.normalizeNormals(),i.needsUpdate=!0}}normalizeNormals(){let e=this.attributes.normal;for(let t=0,i=e.count;t<i;t++)wt.fromBufferAttribute(e,t),wt.normalize(),e.setXYZ(t,wt.x,wt.y,wt.z)}toNonIndexed(){function e(l,a){let c=l.array,h=l.itemSize,u=l.normalized,f=new c.constructor(a.length*h),m=0,g=0;for(let v=0,p=a.length;v<p;v++){l.isInterleavedBufferAttribute?m=a[v]*l.data.stride+l.offset:m=a[v]*h;for(let d=0;d<h;d++)f[g++]=c[m++]}return new jt(f,h,u)}if(this.index===null)return console.warn("THREE.BufferGeometry.toNonIndexed(): BufferGeometry is already non-indexed."),this;let t=new n,i=this.index.array,r=this.attributes;for(let l in r){let a=r[l],c=e(a,i);t.setAttribute(l,c)}let s=this.morphAttributes;for(let l in s){let a=[],c=s[l];for(let h=0,u=c.length;h<u;h++){let f=c[h],m=e(f,i);a.push(m)}t.morphAttributes[l]=a}t.morphTargetsRelative=this.morphTargetsRelative;let o=this.groups;for(let l=0,a=o.length;l<a;l++){let c=o[l];t.addGroup(c.start,c.count,c.materialIndex)}return t}toJSON(){let e={metadata:{version:4.7,type:"BufferGeometry",generator:"BufferGeometry.toJSON"}};if(e.uuid=this.uuid,e.type=this.type,this.name!==""&&(e.name=this.name),Object.keys(this.userData).length>0&&(e.userData=this.userData),this.parameters!==void 0){let a=this.parameters;for(let c in a)a[c]!==void 0&&(e[c]=a[c]);return e}e.data={attributes:{}};let t=this.index;t!==null&&(e.data.index={type:t.array.constructor.name,array:Array.prototype.slice.call(t.array)});let i=this.attributes;for(let a in i){let c=i[a];e.data.attributes[a]=c.toJSON(e.data)}let r={},s=!1;for(let a in this.morphAttributes){let c=this.morphAttributes[a],h=[];for(let u=0,f=c.length;u<f;u++){let m=c[u];h.push(m.toJSON(e.data))}h.length>0&&(r[a]=h,s=!0)}s&&(e.data.morphAttributes=r,e.data.morphTargetsRelative=this.morphTargetsRelative);let o=this.groups;o.length>0&&(e.data.groups=JSON.parse(JSON.stringify(o)));let l=this.boundingSphere;return l!==null&&(e.data.boundingSphere=l.toJSON()),e}clone(){return new this.constructor().copy(this)}copy(e){this.index=null,this.attributes={},this.morphAttributes={},this.groups=[],this.boundingBox=null,this.boundingSphere=null;let t={};this.name=e.name;let i=e.index;i!==null&&this.setIndex(i.clone());let r=e.attributes;for(let c in r){let h=r[c];this.setAttribute(c,h.clone(t))}let s=e.morphAttributes;for(let c in s){let h=[],u=s[c];for(let f=0,m=u.length;f<m;f++)h.push(u[f].clone(t));this.morphAttributes[c]=h}this.morphTargetsRelative=e.morphTargetsRelative;let o=e.groups;for(let c=0,h=o.length;c<h;c++){let u=o[c];this.addGroup(u.start,u.count,u.materialIndex)}let l=e.boundingBox;l!==null&&(this.boundingBox=l.clone());let a=e.boundingSphere;return a!==null&&(this.boundingSphere=a.clone()),this.drawRange.start=e.drawRange.start,this.drawRange.count=e.drawRange.count,this.userData=e.userData,this}dispose(){this.dispatchEvent({type:"dispose"})}},tu=new yt,pi=new Or,Ds=new xi,nu=new H,Ns=new H,Us=new H,Fs=new H,ol=new H,Os=new H,iu=new H,ks=new H,Dt=class extends Xt{constructor(e=new kt,t=new ei){super(),this.isMesh=!0,this.type="Mesh",this.geometry=e,this.material=t,this.morphTargetDictionary=void 0,this.morphTargetInfluences=void 0,this.count=1,this.updateMorphTargets()}copy(e,t){return super.copy(e,t),e.morphTargetInfluences!==void 0&&(this.morphTargetInfluences=e.morphTargetInfluences.slice()),e.morphTargetDictionary!==void 0&&(this.morphTargetDictionary=Object.assign({},e.morphTargetDictionary)),this.material=Array.isArray(e.material)?e.material.slice():e.material,this.geometry=e.geometry,this}updateMorphTargets(){let t=this.geometry.morphAttributes,i=Object.keys(t);if(i.length>0){let r=t[i[0]];if(r!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let s=0,o=r.length;s<o;s++){let l=r[s].name||String(s);this.morphTargetInfluences.push(0),this.morphTargetDictionary[l]=s}}}}getVertexPosition(e,t){let i=this.geometry,r=i.attributes.position,s=i.morphAttributes.position,o=i.morphTargetsRelative;t.fromBufferAttribute(r,e);let l=this.morphTargetInfluences;if(s&&l){Os.set(0,0,0);for(let a=0,c=s.length;a<c;a++){let h=l[a],u=s[a];h!==0&&(ol.fromBufferAttribute(u,e),o?Os.addScaledVector(ol,h):Os.addScaledVector(ol.sub(t),h))}t.add(Os)}return t}raycast(e,t){let i=this.geometry,r=this.material,s=this.matrixWorld;r!==void 0&&(i.boundingSphere===null&&i.computeBoundingSphere(),Ds.copy(i.boundingSphere),Ds.applyMatrix4(s),pi.copy(e.ray).recast(e.near),!(Ds.containsPoint(pi.origin)===!1&&(pi.intersectSphere(Ds,nu)===null||pi.origin.distanceToSquared(nu)>(e.far-e.near)**2))&&(tu.copy(s).invert(),pi.copy(e.ray).applyMatrix4(tu),!(i.boundingBox!==null&&pi.intersectsBox(i.boundingBox)===!1)&&this._computeIntersections(e,t,pi)))}_computeIntersections(e,t,i){let r,s=this.geometry,o=this.material,l=s.index,a=s.attributes.position,c=s.attributes.uv,h=s.attributes.uv1,u=s.attributes.normal,f=s.groups,m=s.drawRange;if(l!==null)if(Array.isArray(o))for(let g=0,v=f.length;g<v;g++){let p=f[g],d=o[p.materialIndex],y=Math.max(p.start,m.start),M=Math.min(l.count,Math.min(p.start+p.count,m.start+m.count));for(let _=y,E=M;_<E;_+=3){let T=l.getX(_),A=l.getX(_+1),P=l.getX(_+2);r=Bs(this,d,e,i,c,h,u,T,A,P),r&&(r.faceIndex=Math.floor(_/3),r.face.materialIndex=p.materialIndex,t.push(r))}}else{let g=Math.max(0,m.start),v=Math.min(l.count,m.start+m.count);for(let p=g,d=v;p<d;p+=3){let y=l.getX(p),M=l.getX(p+1),_=l.getX(p+2);r=Bs(this,o,e,i,c,h,u,y,M,_),r&&(r.faceIndex=Math.floor(p/3),t.push(r))}}else if(a!==void 0)if(Array.isArray(o))for(let g=0,v=f.length;g<v;g++){let p=f[g],d=o[p.materialIndex],y=Math.max(p.start,m.start),M=Math.min(a.count,Math.min(p.start+p.count,m.start+m.count));for(let _=y,E=M;_<E;_+=3){let T=_,A=_+1,P=_+2;r=Bs(this,d,e,i,c,h,u,T,A,P),r&&(r.faceIndex=Math.floor(_/3),r.face.materialIndex=p.materialIndex,t.push(r))}}else{let g=Math.max(0,m.start),v=Math.min(a.count,m.start+m.count);for(let p=g,d=v;p<d;p+=3){let y=p,M=p+1,_=p+2;r=Bs(this,o,e,i,c,h,u,y,M,_),r&&(r.faceIndex=Math.floor(p/3),t.push(r))}}}};function vf(n,e,t,i,r,s,o,l){let a;if(e.side===Nt?a=i.intersectTriangle(o,s,r,!0,l):a=i.intersectTriangle(r,s,o,e.side===Ln,l),a===null)return null;ks.copy(l),ks.applyMatrix4(n.matrixWorld);let c=t.ray.origin.distanceTo(ks);return c<t.near||c>t.far?null:{distance:c,point:ks.clone(),object:n}}function Bs(n,e,t,i,r,s,o,l,a,c){n.getVertexPosition(l,Ns),n.getVertexPosition(a,Us),n.getVertexPosition(c,Fs);let h=vf(n,e,t,i,Ns,Us,Fs,iu);if(h){let u=new H;Kn.getBarycoord(iu,Ns,Us,Fs,u),r&&(h.uv=Kn.getInterpolatedAttribute(r,l,a,c,u,new nt)),s&&(h.uv1=Kn.getInterpolatedAttribute(s,l,a,c,u,new nt)),o&&(h.normal=Kn.getInterpolatedAttribute(o,l,a,c,u,new H),h.normal.dot(i.direction)>0&&h.normal.multiplyScalar(-1));let f={a:l,b:a,c,normal:new H,materialIndex:0};Kn.getNormal(Ns,Us,Fs,f.normal),h.face=f,h.barycoord=u}return h}var tr=class n extends kt{constructor(e=1,t=1,i=1,r=1,s=1,o=1){super(),this.type="BoxGeometry",this.parameters={width:e,height:t,depth:i,widthSegments:r,heightSegments:s,depthSegments:o};let l=this;r=Math.floor(r),s=Math.floor(s),o=Math.floor(o);let a=[],c=[],h=[],u=[],f=0,m=0;g("z","y","x",-1,-1,i,t,e,o,s,0),g("z","y","x",1,-1,i,t,-e,o,s,1),g("x","z","y",1,1,e,i,t,r,o,2),g("x","z","y",1,-1,e,i,-t,r,o,3),g("x","y","z",1,-1,e,t,i,r,s,4),g("x","y","z",-1,-1,e,t,-i,r,s,5),this.setIndex(a),this.setAttribute("position",new _t(c,3)),this.setAttribute("normal",new _t(h,3)),this.setAttribute("uv",new _t(u,2));function g(v,p,d,y,M,_,E,T,A,P,b){let S=_/A,I=E/P,O=_/2,k=E/2,z=T/2,B=A+1,q=P+1,ee=0,W=0,ie=new H;for(let pe=0;pe<q;pe++){let X=pe*I-k;for(let ae=0;ae<B;ae++){let de=ae*S-O;ie[v]=de*y,ie[p]=X*M,ie[d]=z,c.push(ie.x,ie.y,ie.z),ie[v]=0,ie[p]=0,ie[d]=T>0?1:-1,h.push(ie.x,ie.y,ie.z),u.push(ae/A),u.push(1-pe/P),ee+=1}}for(let pe=0;pe<P;pe++)for(let X=0;X<A;X++){let ae=f+X+B*pe,de=f+X+B*(pe+1),ue=f+(X+1)+B*(pe+1),he=f+(X+1)+B*pe;a.push(ae,de,he),a.push(de,ue,he),W+=6}l.addGroup(m,W,b),m+=W,f+=ee}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new n(e.width,e.height,e.depth,e.widthSegments,e.heightSegments,e.depthSegments)}};function Ei(n){let e={};for(let t in n){e[t]={};for(let i in n[t]){let r=n[t][i];r&&(r.isColor||r.isMatrix3||r.isMatrix4||r.isVector2||r.isVector3||r.isVector4||r.isTexture||r.isQuaternion)?r.isRenderTargetTexture?(console.warn("UniformsUtils: Textures of render targets cannot be cloned via cloneUniforms() or mergeUniforms()."),e[t][i]=null):e[t][i]=r.clone():Array.isArray(r)?e[t][i]=r.slice():e[t][i]=r}}return e}function Rt(n){let e={};for(let t=0;t<n.length;t++){let i=Ei(n[t]);for(let r in i)e[r]=i[r]}return e}function yf(n){let e=[];for(let t=0;t<n.length;t++)e.push(n[t].clone());return e}function Ll(n){let e=n.getRenderTarget();return e===null?n.outputColorSpace:e.isXRRenderTarget===!0?e.texture.colorSpace:Ke.workingColorSpace}var th={clone:Ei,merge:Rt},_f=`void main() {
	gl_Position = projectionMatrix * modelViewMatrix * vec4( position, 1.0 );
}`,xf=`void main() {
	gl_FragColor = vec4( 1.0, 0.0, 0.0, 1.0 );
}`,un=class extends Qn{constructor(e){super(),this.isShaderMaterial=!0,this.type="ShaderMaterial",this.defines={},this.uniforms={},this.uniformsGroups=[],this.vertexShader=_f,this.fragmentShader=xf,this.linewidth=1,this.wireframe=!1,this.wireframeLinewidth=1,this.fog=!1,this.lights=!1,this.clipping=!1,this.forceSinglePass=!0,this.extensions={clipCullDistance:!1,multiDraw:!1},this.defaultAttributeValues={color:[1,1,1],uv:[0,0],uv1:[0,0]},this.index0AttributeName=void 0,this.uniformsNeedUpdate=!1,this.glslVersion=null,e!==void 0&&this.setValues(e)}copy(e){return super.copy(e),this.fragmentShader=e.fragmentShader,this.vertexShader=e.vertexShader,this.uniforms=Ei(e.uniforms),this.uniformsGroups=yf(e.uniformsGroups),this.defines=Object.assign({},e.defines),this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.fog=e.fog,this.lights=e.lights,this.clipping=e.clipping,this.extensions=Object.assign({},e.extensions),this.glslVersion=e.glslVersion,this}toJSON(e){let t=super.toJSON(e);t.glslVersion=this.glslVersion,t.uniforms={};for(let r in this.uniforms){let o=this.uniforms[r].value;o&&o.isTexture?t.uniforms[r]={type:"t",value:o.toJSON(e).uuid}:o&&o.isColor?t.uniforms[r]={type:"c",value:o.getHex()}:o&&o.isVector2?t.uniforms[r]={type:"v2",value:o.toArray()}:o&&o.isVector3?t.uniforms[r]={type:"v3",value:o.toArray()}:o&&o.isVector4?t.uniforms[r]={type:"v4",value:o.toArray()}:o&&o.isMatrix3?t.uniforms[r]={type:"m3",value:o.toArray()}:o&&o.isMatrix4?t.uniforms[r]={type:"m4",value:o.toArray()}:t.uniforms[r]={value:o}}Object.keys(this.defines).length>0&&(t.defines=this.defines),t.vertexShader=this.vertexShader,t.fragmentShader=this.fragmentShader,t.lights=this.lights,t.clipping=this.clipping;let i={};for(let r in this.extensions)this.extensions[r]===!0&&(i[r]=!0);return Object.keys(i).length>0&&(t.extensions=i),t}},Vr=class extends Xt{constructor(){super(),this.isCamera=!0,this.type="Camera",this.matrixWorldInverse=new yt,this.projectionMatrix=new yt,this.projectionMatrixInverse=new yt,this.coordinateSystem=ln,this._reversedDepth=!1}get reversedDepth(){return this._reversedDepth}copy(e,t){return super.copy(e,t),this.matrixWorldInverse.copy(e.matrixWorldInverse),this.projectionMatrix.copy(e.projectionMatrix),this.projectionMatrixInverse.copy(e.projectionMatrixInverse),this.coordinateSystem=e.coordinateSystem,this}getWorldDirection(e){return super.getWorldDirection(e).negate()}updateMatrixWorld(e){super.updateMatrixWorld(e),this.matrixWorldInverse.copy(this.matrixWorld).invert()}updateWorldMatrix(e,t){super.updateWorldMatrix(e,t),this.matrixWorldInverse.copy(this.matrixWorld).invert()}clone(){return new this.constructor().copy(this)}},Yn=new H,ru=new nt,su=new nt,Ct=class extends Vr{constructor(e=50,t=1,i=.1,r=2e3){super(),this.isPerspectiveCamera=!0,this.type="PerspectiveCamera",this.fov=e,this.zoom=1,this.near=i,this.far=r,this.focus=10,this.aspect=t,this.view=null,this.filmGauge=35,this.filmOffset=0,this.updateProjectionMatrix()}copy(e,t){return super.copy(e,t),this.fov=e.fov,this.zoom=e.zoom,this.near=e.near,this.far=e.far,this.focus=e.focus,this.aspect=e.aspect,this.view=e.view===null?null:Object.assign({},e.view),this.filmGauge=e.filmGauge,this.filmOffset=e.filmOffset,this}setFocalLength(e){let t=.5*this.getFilmHeight()/e;this.fov=Zs*2*Math.atan(t),this.updateProjectionMatrix()}getFocalLength(){let e=Math.tan(Ba*.5*this.fov);return .5*this.getFilmHeight()/e}getEffectiveFOV(){return Zs*2*Math.atan(Math.tan(Ba*.5*this.fov)/this.zoom)}getFilmWidth(){return this.filmGauge*Math.min(this.aspect,1)}getFilmHeight(){return this.filmGauge/Math.max(this.aspect,1)}getViewBounds(e,t,i){Yn.set(-1,-1,.5).applyMatrix4(this.projectionMatrixInverse),t.set(Yn.x,Yn.y).multiplyScalar(-e/Yn.z),Yn.set(1,1,.5).applyMatrix4(this.projectionMatrixInverse),i.set(Yn.x,Yn.y).multiplyScalar(-e/Yn.z)}getViewSize(e,t){return this.getViewBounds(e,ru,su),t.subVectors(su,ru)}setViewOffset(e,t,i,r,s,o){this.aspect=e/t,this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=e,this.view.fullHeight=t,this.view.offsetX=i,this.view.offsetY=r,this.view.width=s,this.view.height=o,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){let e=this.near,t=e*Math.tan(Ba*.5*this.fov)/this.zoom,i=2*t,r=this.aspect*i,s=-.5*r,o=this.view;if(this.view!==null&&this.view.enabled){let a=o.fullWidth,c=o.fullHeight;s+=o.offsetX*r/a,t-=o.offsetY*i/c,r*=o.width/a,i*=o.height/c}let l=this.filmOffset;l!==0&&(s+=e*l/this.getFilmWidth()),this.projectionMatrix.makePerspective(s,s+r,t,t-i,e,this.far,this.coordinateSystem,this.reversedDepth),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(e){let t=super.toJSON(e);return t.object.fov=this.fov,t.object.zoom=this.zoom,t.object.near=this.near,t.object.far=this.far,t.object.focus=this.focus,t.object.aspect=this.aspect,this.view!==null&&(t.object.view=Object.assign({},this.view)),t.object.filmGauge=this.filmGauge,t.object.filmOffset=this.filmOffset,t}},Ki=-90,Zi=1,eo=class extends Xt{constructor(e,t,i){super(),this.type="CubeCamera",this.renderTarget=i,this.coordinateSystem=null,this.activeMipmapLevel=0;let r=new Ct(Ki,Zi,e,t);r.layers=this.layers,this.add(r);let s=new Ct(Ki,Zi,e,t);s.layers=this.layers,this.add(s);let o=new Ct(Ki,Zi,e,t);o.layers=this.layers,this.add(o);let l=new Ct(Ki,Zi,e,t);l.layers=this.layers,this.add(l);let a=new Ct(Ki,Zi,e,t);a.layers=this.layers,this.add(a);let c=new Ct(Ki,Zi,e,t);c.layers=this.layers,this.add(c)}updateCoordinateSystem(){let e=this.coordinateSystem,t=this.children.concat(),[i,r,s,o,l,a]=t;for(let c of t)this.remove(c);if(e===ln)i.up.set(0,1,0),i.lookAt(1,0,0),r.up.set(0,1,0),r.lookAt(-1,0,0),s.up.set(0,0,-1),s.lookAt(0,1,0),o.up.set(0,0,1),o.lookAt(0,-1,0),l.up.set(0,1,0),l.lookAt(0,0,1),a.up.set(0,1,0),a.lookAt(0,0,-1);else if(e===Nr)i.up.set(0,-1,0),i.lookAt(-1,0,0),r.up.set(0,-1,0),r.lookAt(1,0,0),s.up.set(0,0,1),s.lookAt(0,1,0),o.up.set(0,0,-1),o.lookAt(0,-1,0),l.up.set(0,-1,0),l.lookAt(0,0,1),a.up.set(0,-1,0),a.lookAt(0,0,-1);else throw new Error("THREE.CubeCamera.updateCoordinateSystem(): Invalid coordinate system: "+e);for(let c of t)this.add(c),c.updateMatrixWorld()}update(e,t){this.parent===null&&this.updateMatrixWorld();let{renderTarget:i,activeMipmapLevel:r}=this;this.coordinateSystem!==e.coordinateSystem&&(this.coordinateSystem=e.coordinateSystem,this.updateCoordinateSystem());let[s,o,l,a,c,h]=this.children,u=e.getRenderTarget(),f=e.getActiveCubeFace(),m=e.getActiveMipmapLevel(),g=e.xr.enabled;e.xr.enabled=!1;let v=i.texture.generateMipmaps;i.texture.generateMipmaps=!1,e.setRenderTarget(i,0,r),e.render(t,s),e.setRenderTarget(i,1,r),e.render(t,o),e.setRenderTarget(i,2,r),e.render(t,l),e.setRenderTarget(i,3,r),e.render(t,a),e.setRenderTarget(i,4,r),e.render(t,c),i.texture.generateMipmaps=v,e.setRenderTarget(i,5,r),e.render(t,h),e.setRenderTarget(u,f,m),e.xr.enabled=g,i.texture.needsPMREMUpdate=!0}},Hr=class extends qt{constructor(e=[],t=Mi,i,r,s,o,l,a,c,h){super(e,t,i,r,s,o,l,a,c,h),this.isCubeTexture=!0,this.flipY=!1}get images(){return this.image}set images(e){this.image=e}},to=class extends pn{constructor(e=1,t={}){super(e,e,t),this.isWebGLCubeRenderTarget=!0;let i={width:e,height:e,depth:1},r=[i,i,i,i,i,i];this.texture=new Hr(r),this._setTextureOptions(t),this.texture.isRenderTargetTexture=!0}fromEquirectangularTexture(e,t){this.texture.type=t.type,this.texture.colorSpace=t.colorSpace,this.texture.generateMipmaps=t.generateMipmaps,this.texture.minFilter=t.minFilter,this.texture.magFilter=t.magFilter;let i={uniforms:{tEquirect:{value:null}},vertexShader:`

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
			`},r=new tr(5,5,5),s=new un({name:"CubemapFromEquirect",uniforms:Ei(i.uniforms),vertexShader:i.vertexShader,fragmentShader:i.fragmentShader,side:Nt,blending:Un});s.uniforms.tEquirect.value=t;let o=new Dt(r,s),l=t.minFilter;return t.minFilter===ii&&(t.minFilter=cn),new eo(1,10,this).update(e,o),t.minFilter=l,o.geometry.dispose(),o.material.dispose(),this}clear(e,t=!0,i=!0,r=!0){let s=e.getRenderTarget();for(let o=0;o<6;o++)e.setRenderTarget(this,o),e.clear(t,i,r);e.setRenderTarget(s)}},Pn=class extends Xt{constructor(){super(),this.isGroup=!0,this.type="Group"}},bf={type:"move"},nr=class{constructor(){this._targetRay=null,this._grip=null,this._hand=null}getHandSpace(){return this._hand===null&&(this._hand=new Pn,this._hand.matrixAutoUpdate=!1,this._hand.visible=!1,this._hand.joints={},this._hand.inputState={pinching:!1}),this._hand}getTargetRaySpace(){return this._targetRay===null&&(this._targetRay=new Pn,this._targetRay.matrixAutoUpdate=!1,this._targetRay.visible=!1,this._targetRay.hasLinearVelocity=!1,this._targetRay.linearVelocity=new H,this._targetRay.hasAngularVelocity=!1,this._targetRay.angularVelocity=new H),this._targetRay}getGripSpace(){return this._grip===null&&(this._grip=new Pn,this._grip.matrixAutoUpdate=!1,this._grip.visible=!1,this._grip.hasLinearVelocity=!1,this._grip.linearVelocity=new H,this._grip.hasAngularVelocity=!1,this._grip.angularVelocity=new H),this._grip}dispatchEvent(e){return this._targetRay!==null&&this._targetRay.dispatchEvent(e),this._grip!==null&&this._grip.dispatchEvent(e),this._hand!==null&&this._hand.dispatchEvent(e),this}connect(e){if(e&&e.hand){let t=this._hand;if(t)for(let i of e.hand.values())this._getHandJoint(t,i)}return this.dispatchEvent({type:"connected",data:e}),this}disconnect(e){return this.dispatchEvent({type:"disconnected",data:e}),this._targetRay!==null&&(this._targetRay.visible=!1),this._grip!==null&&(this._grip.visible=!1),this._hand!==null&&(this._hand.visible=!1),this}update(e,t,i){let r=null,s=null,o=null,l=this._targetRay,a=this._grip,c=this._hand;if(e&&t.session.visibilityState!=="visible-blurred"){if(c&&e.hand){o=!0;for(let v of e.hand.values()){let p=t.getJointPose(v,i),d=this._getHandJoint(c,v);p!==null&&(d.matrix.fromArray(p.transform.matrix),d.matrix.decompose(d.position,d.rotation,d.scale),d.matrixWorldNeedsUpdate=!0,d.jointRadius=p.radius),d.visible=p!==null}let h=c.joints["index-finger-tip"],u=c.joints["thumb-tip"],f=h.position.distanceTo(u.position),m=.02,g=.005;c.inputState.pinching&&f>m+g?(c.inputState.pinching=!1,this.dispatchEvent({type:"pinchend",handedness:e.handedness,target:this})):!c.inputState.pinching&&f<=m-g&&(c.inputState.pinching=!0,this.dispatchEvent({type:"pinchstart",handedness:e.handedness,target:this}))}else a!==null&&e.gripSpace&&(s=t.getPose(e.gripSpace,i),s!==null&&(a.matrix.fromArray(s.transform.matrix),a.matrix.decompose(a.position,a.rotation,a.scale),a.matrixWorldNeedsUpdate=!0,s.linearVelocity?(a.hasLinearVelocity=!0,a.linearVelocity.copy(s.linearVelocity)):a.hasLinearVelocity=!1,s.angularVelocity?(a.hasAngularVelocity=!0,a.angularVelocity.copy(s.angularVelocity)):a.hasAngularVelocity=!1));l!==null&&(r=t.getPose(e.targetRaySpace,i),r===null&&s!==null&&(r=s),r!==null&&(l.matrix.fromArray(r.transform.matrix),l.matrix.decompose(l.position,l.rotation,l.scale),l.matrixWorldNeedsUpdate=!0,r.linearVelocity?(l.hasLinearVelocity=!0,l.linearVelocity.copy(r.linearVelocity)):l.hasLinearVelocity=!1,r.angularVelocity?(l.hasAngularVelocity=!0,l.angularVelocity.copy(r.angularVelocity)):l.hasAngularVelocity=!1,this.dispatchEvent(bf)))}return l!==null&&(l.visible=r!==null),a!==null&&(a.visible=s!==null),c!==null&&(c.visible=o!==null),this}_getHandJoint(e,t){if(e.joints[t.jointName]===void 0){let i=new Pn;i.matrixAutoUpdate=!1,i.visible=!1,e.joints[t.jointName]=i,e.add(i)}return e.joints[t.jointName]}};var Gr=class extends Xt{constructor(){super(),this.isScene=!0,this.type="Scene",this.background=null,this.environment=null,this.fog=null,this.backgroundBlurriness=0,this.backgroundIntensity=1,this.backgroundRotation=new mn,this.environmentIntensity=1,this.environmentRotation=new mn,this.overrideMaterial=null}copy(e,t){return super.copy(e,t),e.background!==null&&(this.background=e.background.clone()),e.environment!==null&&(this.environment=e.environment.clone()),e.fog!==null&&(this.fog=e.fog.clone()),this.backgroundBlurriness=e.backgroundBlurriness,this.backgroundIntensity=e.backgroundIntensity,this.backgroundRotation.copy(e.backgroundRotation),this.environmentIntensity=e.environmentIntensity,this.environmentRotation.copy(e.environmentRotation),e.overrideMaterial!==null&&(this.overrideMaterial=e.overrideMaterial.clone()),this.matrixAutoUpdate=e.matrixAutoUpdate,this}toJSON(e){let t=super.toJSON(e);return this.fog!==null&&(t.object.fog=this.fog.toJSON()),this.backgroundBlurriness>0&&(t.object.backgroundBlurriness=this.backgroundBlurriness),this.backgroundIntensity!==1&&(t.object.backgroundIntensity=this.backgroundIntensity),t.object.backgroundRotation=this.backgroundRotation.toArray(),this.environmentIntensity!==1&&(t.object.environmentIntensity=this.environmentIntensity),t.object.environmentRotation=this.environmentRotation.toArray(),t}};var al=new H,Sf=new H,Mf=new He,fn=class{constructor(e=new H(1,0,0),t=0){this.isPlane=!0,this.normal=e,this.constant=t}set(e,t){return this.normal.copy(e),this.constant=t,this}setComponents(e,t,i,r){return this.normal.set(e,t,i),this.constant=r,this}setFromNormalAndCoplanarPoint(e,t){return this.normal.copy(e),this.constant=-t.dot(this.normal),this}setFromCoplanarPoints(e,t,i){let r=al.subVectors(i,t).cross(Sf.subVectors(e,t)).normalize();return this.setFromNormalAndCoplanarPoint(r,e),this}copy(e){return this.normal.copy(e.normal),this.constant=e.constant,this}normalize(){let e=1/this.normal.length();return this.normal.multiplyScalar(e),this.constant*=e,this}negate(){return this.constant*=-1,this.normal.negate(),this}distanceToPoint(e){return this.normal.dot(e)+this.constant}distanceToSphere(e){return this.distanceToPoint(e.center)-e.radius}projectPoint(e,t){return t.copy(e).addScaledVector(this.normal,-this.distanceToPoint(e))}intersectLine(e,t){let i=e.delta(al),r=this.normal.dot(i);if(r===0)return this.distanceToPoint(e.start)===0?t.copy(e.start):null;let s=-(e.start.dot(this.normal)+this.constant)/r;return s<0||s>1?null:t.copy(e.start).addScaledVector(i,s)}intersectsLine(e){let t=this.distanceToPoint(e.start),i=this.distanceToPoint(e.end);return t<0&&i>0||i<0&&t>0}intersectsBox(e){return e.intersectsPlane(this)}intersectsSphere(e){return e.intersectsPlane(this)}coplanarPoint(e){return e.copy(this.normal).multiplyScalar(-this.constant)}applyMatrix4(e,t){let i=t||Mf.getNormalMatrix(e),r=this.coplanarPoint(al).applyMatrix4(e),s=this.normal.applyMatrix3(i).normalize();return this.constant=-r.dot(s),this}translate(e){return this.constant-=e.dot(this.normal),this}equals(e){return e.normal.equals(this.normal)&&e.constant===this.constant}clone(){return new this.constructor().copy(this)}},mi=new xi,wf=new nt(.5,.5),zs=new H,Wr=class{constructor(e=new fn,t=new fn,i=new fn,r=new fn,s=new fn,o=new fn){this.planes=[e,t,i,r,s,o]}set(e,t,i,r,s,o){let l=this.planes;return l[0].copy(e),l[1].copy(t),l[2].copy(i),l[3].copy(r),l[4].copy(s),l[5].copy(o),this}copy(e){let t=this.planes;for(let i=0;i<6;i++)t[i].copy(e.planes[i]);return this}setFromProjectionMatrix(e,t=ln,i=!1){let r=this.planes,s=e.elements,o=s[0],l=s[1],a=s[2],c=s[3],h=s[4],u=s[5],f=s[6],m=s[7],g=s[8],v=s[9],p=s[10],d=s[11],y=s[12],M=s[13],_=s[14],E=s[15];if(r[0].setComponents(c-o,m-h,d-g,E-y).normalize(),r[1].setComponents(c+o,m+h,d+g,E+y).normalize(),r[2].setComponents(c+l,m+u,d+v,E+M).normalize(),r[3].setComponents(c-l,m-u,d-v,E-M).normalize(),i)r[4].setComponents(a,f,p,_).normalize(),r[5].setComponents(c-a,m-f,d-p,E-_).normalize();else if(r[4].setComponents(c-a,m-f,d-p,E-_).normalize(),t===ln)r[5].setComponents(c+a,m+f,d+p,E+_).normalize();else if(t===Nr)r[5].setComponents(a,f,p,_).normalize();else throw new Error("THREE.Frustum.setFromProjectionMatrix(): Invalid coordinate system: "+t);return this}intersectsObject(e){if(e.boundingSphere!==void 0)e.boundingSphere===null&&e.computeBoundingSphere(),mi.copy(e.boundingSphere).applyMatrix4(e.matrixWorld);else{let t=e.geometry;t.boundingSphere===null&&t.computeBoundingSphere(),mi.copy(t.boundingSphere).applyMatrix4(e.matrixWorld)}return this.intersectsSphere(mi)}intersectsSprite(e){mi.center.set(0,0,0);let t=wf.distanceTo(e.center);return mi.radius=.7071067811865476+t,mi.applyMatrix4(e.matrixWorld),this.intersectsSphere(mi)}intersectsSphere(e){let t=this.planes,i=e.center,r=-e.radius;for(let s=0;s<6;s++)if(t[s].distanceToPoint(i)<r)return!1;return!0}intersectsBox(e){let t=this.planes;for(let i=0;i<6;i++){let r=t[i];if(zs.x=r.normal.x>0?e.max.x:e.min.x,zs.y=r.normal.y>0?e.max.y:e.min.y,zs.z=r.normal.z>0?e.max.z:e.min.z,r.distanceToPoint(zs)<0)return!1}return!0}containsPoint(e){let t=this.planes;for(let i=0;i<6;i++)if(t[i].distanceToPoint(e)<0)return!1;return!0}clone(){return new this.constructor().copy(this)}};var ir=class extends Qn{constructor(e){super(),this.isLineBasicMaterial=!0,this.type="LineBasicMaterial",this.color=new We(16777215),this.map=null,this.linewidth=1,this.linecap="round",this.linejoin="round",this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.map=e.map,this.linewidth=e.linewidth,this.linecap=e.linecap,this.linejoin=e.linejoin,this.fog=e.fog,this}},no=new H,io=new H,ou=new yt,Ir=new Or,Vs=new xi,ll=new H,au=new H,ro=class extends Xt{constructor(e=new kt,t=new ir){super(),this.isLine=!0,this.type="Line",this.geometry=e,this.material=t,this.morphTargetDictionary=void 0,this.morphTargetInfluences=void 0,this.updateMorphTargets()}copy(e,t){return super.copy(e,t),this.material=Array.isArray(e.material)?e.material.slice():e.material,this.geometry=e.geometry,this}computeLineDistances(){let e=this.geometry;if(e.index===null){let t=e.attributes.position,i=[0];for(let r=1,s=t.count;r<s;r++)no.fromBufferAttribute(t,r-1),io.fromBufferAttribute(t,r),i[r]=i[r-1],i[r]+=no.distanceTo(io);e.setAttribute("lineDistance",new _t(i,1))}else console.warn("THREE.Line.computeLineDistances(): Computation only possible with non-indexed BufferGeometry.");return this}raycast(e,t){let i=this.geometry,r=this.matrixWorld,s=e.params.Line.threshold,o=i.drawRange;if(i.boundingSphere===null&&i.computeBoundingSphere(),Vs.copy(i.boundingSphere),Vs.applyMatrix4(r),Vs.radius+=s,e.ray.intersectsSphere(Vs)===!1)return;ou.copy(r).invert(),Ir.copy(e.ray).applyMatrix4(ou);let l=s/((this.scale.x+this.scale.y+this.scale.z)/3),a=l*l,c=this.isLineSegments?2:1,h=i.index,f=i.attributes.position;if(h!==null){let m=Math.max(0,o.start),g=Math.min(h.count,o.start+o.count);for(let v=m,p=g-1;v<p;v+=c){let d=h.getX(v),y=h.getX(v+1),M=Hs(this,e,Ir,a,d,y,v);M&&t.push(M)}if(this.isLineLoop){let v=h.getX(g-1),p=h.getX(m),d=Hs(this,e,Ir,a,v,p,g-1);d&&t.push(d)}}else{let m=Math.max(0,o.start),g=Math.min(f.count,o.start+o.count);for(let v=m,p=g-1;v<p;v+=c){let d=Hs(this,e,Ir,a,v,v+1,v);d&&t.push(d)}if(this.isLineLoop){let v=Hs(this,e,Ir,a,g-1,m,g-1);v&&t.push(v)}}}updateMorphTargets(){let t=this.geometry.morphAttributes,i=Object.keys(t);if(i.length>0){let r=t[i[0]];if(r!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let s=0,o=r.length;s<o;s++){let l=r[s].name||String(s);this.morphTargetInfluences.push(0),this.morphTargetDictionary[l]=s}}}}};function Hs(n,e,t,i,r,s,o){let l=n.geometry.attributes.position;if(no.fromBufferAttribute(l,r),io.fromBufferAttribute(l,s),t.distanceSqToSegment(no,io,ll,au)>i)return;ll.applyMatrix4(n.matrixWorld);let c=e.ray.origin.distanceTo(ll);if(!(c<e.near||c>e.far))return{distance:c,point:au.clone().applyMatrix4(n.matrixWorld),index:o,face:null,faceIndex:null,barycoord:null,object:n}}var lu=new H,cu=new H,jr=class extends ro{constructor(e,t){super(e,t),this.isLineSegments=!0,this.type="LineSegments"}computeLineDistances(){let e=this.geometry;if(e.index===null){let t=e.attributes.position,i=[];for(let r=0,s=t.count;r<s;r+=2)lu.fromBufferAttribute(t,r),cu.fromBufferAttribute(t,r+1),i[r]=r===0?0:i[r-1],i[r+1]=i[r]+lu.distanceTo(cu);e.setAttribute("lineDistance",new _t(i,1))}else console.warn("THREE.LineSegments.computeLineDistances(): Computation only possible with non-indexed BufferGeometry.");return this}};var qr=class extends qt{constructor(e,t,i=ri,r,s,o,l=$t,a=$t,c,h=$i,u=1){if(h!==$i&&h!==ar)throw new Error("DepthTexture format must be either THREE.DepthFormat or THREE.DepthStencilFormat");let f={width:e,height:t,depth:u};super(f,r,s,o,l,a,h,i,c),this.isDepthTexture=!0,this.flipY=!1,this.generateMipmaps=!1,this.compareFunction=null}copy(e){return super.copy(e),this.source=new er(Object.assign({},e.image)),this.compareFunction=e.compareFunction,this}toJSON(e){let t=super.toJSON(e);return this.compareFunction!==null&&(t.compareFunction=this.compareFunction),t}},Xr=class extends qt{constructor(e=null){super(),this.sourceTexture=e,this.isExternalTexture=!0}copy(e){return super.copy(e),this.sourceTexture=e.sourceTexture,this}};var Yr=class n extends kt{constructor(e=1,t=1,i=1,r=1){super(),this.type="PlaneGeometry",this.parameters={width:e,height:t,widthSegments:i,heightSegments:r};let s=e/2,o=t/2,l=Math.floor(i),a=Math.floor(r),c=l+1,h=a+1,u=e/l,f=t/a,m=[],g=[],v=[],p=[];for(let d=0;d<h;d++){let y=d*f-o;for(let M=0;M<c;M++){let _=M*u-s;g.push(_,-y,0),v.push(0,0,1),p.push(M/l),p.push(1-d/a)}}for(let d=0;d<a;d++)for(let y=0;y<l;y++){let M=y+c*d,_=y+c*(d+1),E=y+1+c*(d+1),T=y+1+c*d;m.push(M,_,T),m.push(_,E,T)}this.setIndex(m),this.setAttribute("position",new _t(g,3)),this.setAttribute("normal",new _t(v,3)),this.setAttribute("uv",new _t(p,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new n(e.width,e.height,e.widthSegments,e.heightSegments)}};var so=class extends Qn{constructor(e){super(),this.isMeshDepthMaterial=!0,this.type="MeshDepthMaterial",this.depthPacking=Vu,this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.wireframe=!1,this.wireframeLinewidth=1,this.setValues(e)}copy(e){return super.copy(e),this.depthPacking=e.depthPacking,this.map=e.map,this.alphaMap=e.alphaMap,this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this}},oo=class extends Qn{constructor(e){super(),this.isMeshDistanceMaterial=!0,this.type="MeshDistanceMaterial",this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.setValues(e)}copy(e){return super.copy(e),this.map=e.map,this.alphaMap=e.alphaMap,this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this}};function Gs(n,e){return!n||n.constructor===e?n:typeof e.BYTES_PER_ELEMENT=="number"?new e(n):Array.prototype.slice.call(n)}function Ef(n){return ArrayBuffer.isView(n)&&!(n instanceof DataView)}var bi=class{constructor(e,t,i,r){this.parameterPositions=e,this._cachedIndex=0,this.resultBuffer=r!==void 0?r:new t.constructor(i),this.sampleValues=t,this.valueSize=i,this.settings=null,this.DefaultSettings_={}}evaluate(e){let t=this.parameterPositions,i=this._cachedIndex,r=t[i],s=t[i-1];n:{e:{let o;t:{i:if(!(e<r)){for(let l=i+2;;){if(r===void 0){if(e<s)break i;return i=t.length,this._cachedIndex=i,this.copySampleValue_(i-1)}if(i===l)break;if(s=r,r=t[++i],e<r)break e}o=t.length;break t}if(!(e>=s)){let l=t[1];e<l&&(i=2,s=l);for(let a=i-2;;){if(s===void 0)return this._cachedIndex=0,this.copySampleValue_(0);if(i===a)break;if(r=s,s=t[--i-1],e>=s)break e}o=i,i=0;break t}break n}for(;i<o;){let l=i+o>>>1;e<t[l]?o=l:i=l+1}if(r=t[i],s=t[i-1],s===void 0)return this._cachedIndex=0,this.copySampleValue_(0);if(r===void 0)return i=t.length,this._cachedIndex=i,this.copySampleValue_(i-1)}this._cachedIndex=i,this.intervalChanged_(i,s,r)}return this.interpolate_(i,s,e,r)}getSettings_(){return this.settings||this.DefaultSettings_}copySampleValue_(e){let t=this.resultBuffer,i=this.sampleValues,r=this.valueSize,s=e*r;for(let o=0;o!==r;++o)t[o]=i[s+o];return t}interpolate_(){throw new Error("call to abstract method")}intervalChanged_(){}},ao=class extends bi{constructor(e,t,i,r){super(e,t,i,r),this._weightPrev=-0,this._offsetPrev=-0,this._weightNext=-0,this._offsetNext=-0,this.DefaultSettings_={endingStart:cl,endingEnd:cl}}intervalChanged_(e,t,i){let r=this.parameterPositions,s=e-2,o=e+1,l=r[s],a=r[o];if(l===void 0)switch(this.getSettings_().endingStart){case ul:s=e,l=2*t-i;break;case hl:s=r.length-2,l=t+r[s]-r[s+1];break;default:s=e,l=i}if(a===void 0)switch(this.getSettings_().endingEnd){case ul:o=e,a=2*i-t;break;case hl:o=1,a=i+r[1]-r[0];break;default:o=e-1,a=t}let c=(i-t)*.5,h=this.valueSize;this._weightPrev=c/(t-l),this._weightNext=c/(a-i),this._offsetPrev=s*h,this._offsetNext=o*h}interpolate_(e,t,i,r){let s=this.resultBuffer,o=this.sampleValues,l=this.valueSize,a=e*l,c=a-l,h=this._offsetPrev,u=this._offsetNext,f=this._weightPrev,m=this._weightNext,g=(i-t)/(r-t),v=g*g,p=v*g,d=-f*p+2*f*v-f*g,y=(1+f)*p+(-1.5-2*f)*v+(-.5+f)*g+1,M=(-1-m)*p+(1.5+m)*v+.5*g,_=m*p-m*v;for(let E=0;E!==l;++E)s[E]=d*o[h+E]+y*o[c+E]+M*o[a+E]+_*o[u+E];return s}},lo=class extends bi{constructor(e,t,i,r){super(e,t,i,r)}interpolate_(e,t,i,r){let s=this.resultBuffer,o=this.sampleValues,l=this.valueSize,a=e*l,c=a-l,h=(i-t)/(r-t),u=1-h;for(let f=0;f!==l;++f)s[f]=o[c+f]*u+o[a+f]*h;return s}},co=class extends bi{constructor(e,t,i,r){super(e,t,i,r)}interpolate_(e){return this.copySampleValue_(e-1)}},Yt=class{constructor(e,t,i,r){if(e===void 0)throw new Error("THREE.KeyframeTrack: track name is undefined");if(t===void 0||t.length===0)throw new Error("THREE.KeyframeTrack: no keyframes in track named "+e);this.name=e,this.times=Gs(t,this.TimeBufferType),this.values=Gs(i,this.ValueBufferType),this.setInterpolation(r||this.DefaultInterpolation)}static toJSON(e){let t=e.constructor,i;if(t.toJSON!==this.toJSON)i=t.toJSON(e);else{i={name:e.name,times:Gs(e.times,Array),values:Gs(e.values,Array)};let r=e.getInterpolation();r!==e.DefaultInterpolation&&(i.interpolation=r)}return i.type=e.ValueTypeName,i}InterpolantFactoryMethodDiscrete(e){return new co(this.times,this.values,this.getValueSize(),e)}InterpolantFactoryMethodLinear(e){return new lo(this.times,this.values,this.getValueSize(),e)}InterpolantFactoryMethodSmooth(e){return new ao(this.times,this.values,this.getValueSize(),e)}setInterpolation(e){let t;switch(e){case Lr:t=this.InterpolantFactoryMethodDiscrete;break;case Ks:t=this.InterpolantFactoryMethodLinear;break;case Ws:t=this.InterpolantFactoryMethodSmooth;break}if(t===void 0){let i="unsupported interpolation for "+this.ValueTypeName+" keyframe track named "+this.name;if(this.createInterpolant===void 0)if(e!==this.DefaultInterpolation)this.setInterpolation(this.DefaultInterpolation);else throw new Error(i);return console.warn("THREE.KeyframeTrack:",i),this}return this.createInterpolant=t,this}getInterpolation(){switch(this.createInterpolant){case this.InterpolantFactoryMethodDiscrete:return Lr;case this.InterpolantFactoryMethodLinear:return Ks;case this.InterpolantFactoryMethodSmooth:return Ws}}getValueSize(){return this.values.length/this.times.length}shift(e){if(e!==0){let t=this.times;for(let i=0,r=t.length;i!==r;++i)t[i]+=e}return this}scale(e){if(e!==1){let t=this.times;for(let i=0,r=t.length;i!==r;++i)t[i]*=e}return this}trim(e,t){let i=this.times,r=i.length,s=0,o=r-1;for(;s!==r&&i[s]<e;)++s;for(;o!==-1&&i[o]>t;)--o;if(++o,s!==0||o!==r){s>=o&&(o=Math.max(o,1),s=o-1);let l=this.getValueSize();this.times=i.slice(s,o),this.values=this.values.slice(s*l,o*l)}return this}validate(){let e=!0,t=this.getValueSize();t-Math.floor(t)!==0&&(console.error("THREE.KeyframeTrack: Invalid value size in track.",this),e=!1);let i=this.times,r=this.values,s=i.length;s===0&&(console.error("THREE.KeyframeTrack: Track is empty.",this),e=!1);let o=null;for(let l=0;l!==s;l++){let a=i[l];if(typeof a=="number"&&isNaN(a)){console.error("THREE.KeyframeTrack: Time is not a valid number.",this,l,a),e=!1;break}if(o!==null&&o>a){console.error("THREE.KeyframeTrack: Out of order keys.",this,l,a,o),e=!1;break}o=a}if(r!==void 0&&Ef(r))for(let l=0,a=r.length;l!==a;++l){let c=r[l];if(isNaN(c)){console.error("THREE.KeyframeTrack: Value is not a valid number.",this,l,c),e=!1;break}}return e}optimize(){let e=this.times.slice(),t=this.values.slice(),i=this.getValueSize(),r=this.getInterpolation()===Ws,s=e.length-1,o=1;for(let l=1;l<s;++l){let a=!1,c=e[l],h=e[l+1];if(c!==h&&(l!==1||c!==e[0]))if(r)a=!0;else{let u=l*i,f=u-i,m=u+i;for(let g=0;g!==i;++g){let v=t[u+g];if(v!==t[f+g]||v!==t[m+g]){a=!0;break}}}if(a){if(l!==o){e[o]=e[l];let u=l*i,f=o*i;for(let m=0;m!==i;++m)t[f+m]=t[u+m]}++o}}if(s>0){e[o]=e[s];for(let l=s*i,a=o*i,c=0;c!==i;++c)t[a+c]=t[l+c];++o}return o!==e.length?(this.times=e.slice(0,o),this.values=t.slice(0,o*i)):(this.times=e,this.values=t),this}clone(){let e=this.times.slice(),t=this.values.slice(),i=this.constructor,r=new i(this.name,e,t);return r.createInterpolant=this.createInterpolant,r}};Yt.prototype.ValueTypeName="";Yt.prototype.TimeBufferType=Float32Array;Yt.prototype.ValueBufferType=Float32Array;Yt.prototype.DefaultInterpolation=Ks;var ti=class extends Yt{constructor(e,t,i){super(e,t,i)}};ti.prototype.ValueTypeName="bool";ti.prototype.ValueBufferType=Array;ti.prototype.DefaultInterpolation=Lr;ti.prototype.InterpolantFactoryMethodLinear=void 0;ti.prototype.InterpolantFactoryMethodSmooth=void 0;var uo=class extends Yt{constructor(e,t,i,r){super(e,t,i,r)}};uo.prototype.ValueTypeName="color";var ho=class extends Yt{constructor(e,t,i,r){super(e,t,i,r)}};ho.prototype.ValueTypeName="number";var fo=class extends bi{constructor(e,t,i,r){super(e,t,i,r)}interpolate_(e,t,i,r){let s=this.resultBuffer,o=this.sampleValues,l=this.valueSize,a=(i-t)/(r-t),c=e*l;for(let h=c+l;c!==h;c+=4)Nn.slerpFlat(s,0,o,c-l,o,c,a);return s}},Kr=class extends Yt{constructor(e,t,i,r){super(e,t,i,r)}InterpolantFactoryMethodLinear(e){return new fo(this.times,this.values,this.getValueSize(),e)}};Kr.prototype.ValueTypeName="quaternion";Kr.prototype.InterpolantFactoryMethodSmooth=void 0;var ni=class extends Yt{constructor(e,t,i){super(e,t,i)}};ni.prototype.ValueTypeName="string";ni.prototype.ValueBufferType=Array;ni.prototype.DefaultInterpolation=Lr;ni.prototype.InterpolantFactoryMethodLinear=void 0;ni.prototype.InterpolantFactoryMethodSmooth=void 0;var po=class extends Yt{constructor(e,t,i,r){super(e,t,i,r)}};po.prototype.ValueTypeName="vector";var mo=class{constructor(e,t,i){let r=this,s=!1,o=0,l=0,a,c=[];this.onStart=void 0,this.onLoad=e,this.onProgress=t,this.onError=i,this.abortController=new AbortController,this.itemStart=function(h){l++,s===!1&&r.onStart!==void 0&&r.onStart(h,o,l),s=!0},this.itemEnd=function(h){o++,r.onProgress!==void 0&&r.onProgress(h,o,l),o===l&&(s=!1,r.onLoad!==void 0&&r.onLoad())},this.itemError=function(h){r.onError!==void 0&&r.onError(h)},this.resolveURL=function(h){return a?a(h):h},this.setURLModifier=function(h){return a=h,this},this.addHandler=function(h,u){return c.push(h,u),this},this.removeHandler=function(h){let u=c.indexOf(h);return u!==-1&&c.splice(u,2),this},this.getHandler=function(h){for(let u=0,f=c.length;u<f;u+=2){let m=c[u],g=c[u+1];if(m.global&&(m.lastIndex=0),m.test(h))return g}return null},this.abort=function(){return this.abortController.abort(),this.abortController=new AbortController,this}}},nh=new mo,go=class{constructor(e){this.manager=e!==void 0?e:nh,this.crossOrigin="anonymous",this.withCredentials=!1,this.path="",this.resourcePath="",this.requestHeader={}}load(){}loadAsync(e,t){let i=this;return new Promise(function(r,s){i.load(e,r,t,s)})}parse(){}setCrossOrigin(e){return this.crossOrigin=e,this}setWithCredentials(e){return this.withCredentials=e,this}setPath(e){return this.path=e,this}setResourcePath(e){return this.resourcePath=e,this}setRequestHeader(e){return this.requestHeader=e,this}abort(){return this}};go.DEFAULT_MATERIAL_NAME="__DEFAULT";var vo=class extends Vr{constructor(e=-1,t=1,i=1,r=-1,s=.1,o=2e3){super(),this.isOrthographicCamera=!0,this.type="OrthographicCamera",this.zoom=1,this.view=null,this.left=e,this.right=t,this.top=i,this.bottom=r,this.near=s,this.far=o,this.updateProjectionMatrix()}copy(e,t){return super.copy(e,t),this.left=e.left,this.right=e.right,this.top=e.top,this.bottom=e.bottom,this.near=e.near,this.far=e.far,this.zoom=e.zoom,this.view=e.view===null?null:Object.assign({},e.view),this}setViewOffset(e,t,i,r,s,o){this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=e,this.view.fullHeight=t,this.view.offsetX=i,this.view.offsetY=r,this.view.width=s,this.view.height=o,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){let e=(this.right-this.left)/(2*this.zoom),t=(this.top-this.bottom)/(2*this.zoom),i=(this.right+this.left)/2,r=(this.top+this.bottom)/2,s=i-e,o=i+e,l=r+t,a=r-t;if(this.view!==null&&this.view.enabled){let c=(this.right-this.left)/this.view.fullWidth/this.zoom,h=(this.top-this.bottom)/this.view.fullHeight/this.zoom;s+=c*this.view.offsetX,o=s+c*this.view.width,l-=h*this.view.offsetY,a=l-h*this.view.height}this.projectionMatrix.makeOrthographic(s,o,l,a,this.near,this.far,this.coordinateSystem,this.reversedDepth),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(e){let t=super.toJSON(e);return t.object.zoom=this.zoom,t.object.left=this.left,t.object.right=this.right,t.object.top=this.top,t.object.bottom=this.bottom,t.object.near=this.near,t.object.far=this.far,this.view!==null&&(t.object.view=Object.assign({},this.view)),t}};var yo=class extends Ct{constructor(e=[]){super(),this.isArrayCamera=!0,this.isMultiViewCamera=!1,this.cameras=e}};var Dl="\\[\\]\\.:\\/",Tf=new RegExp("["+Dl+"]","g"),Nl="[^"+Dl+"]",Af="[^"+Dl.replace("\\.","")+"]",Cf=/((?:WC+[\/:])*)/.source.replace("WC",Nl),Rf=/(WCOD+)?/.source.replace("WCOD",Af),Pf=/(?:\.(WC+)(?:\[(.+)\])?)?/.source.replace("WC",Nl),If=/\.(WC+)(?:\[(.+)\])?/.source.replace("WC",Nl),Lf=new RegExp("^"+Cf+Rf+Pf+If+"$"),Df=["material","materials","bones","map"],pl=class{constructor(e,t,i){let r=i||ct.parseTrackName(t);this._targetGroup=e,this._bindings=e.subscribe_(t,r)}getValue(e,t){this.bind();let i=this._targetGroup.nCachedObjects_,r=this._bindings[i];r!==void 0&&r.getValue(e,t)}setValue(e,t){let i=this._bindings;for(let r=this._targetGroup.nCachedObjects_,s=i.length;r!==s;++r)i[r].setValue(e,t)}bind(){let e=this._bindings;for(let t=this._targetGroup.nCachedObjects_,i=e.length;t!==i;++t)e[t].bind()}unbind(){let e=this._bindings;for(let t=this._targetGroup.nCachedObjects_,i=e.length;t!==i;++t)e[t].unbind()}},ct=class n{constructor(e,t,i){this.path=t,this.parsedPath=i||n.parseTrackName(t),this.node=n.findNode(e,this.parsedPath.nodeName),this.rootNode=e,this.getValue=this._getValue_unbound,this.setValue=this._setValue_unbound}static create(e,t,i){return e&&e.isAnimationObjectGroup?new n.Composite(e,t,i):new n(e,t,i)}static sanitizeNodeName(e){return e.replace(/\s/g,"_").replace(Tf,"")}static parseTrackName(e){let t=Lf.exec(e);if(t===null)throw new Error("PropertyBinding: Cannot parse trackName: "+e);let i={nodeName:t[2],objectName:t[3],objectIndex:t[4],propertyName:t[5],propertyIndex:t[6]},r=i.nodeName&&i.nodeName.lastIndexOf(".");if(r!==void 0&&r!==-1){let s=i.nodeName.substring(r+1);Df.indexOf(s)!==-1&&(i.nodeName=i.nodeName.substring(0,r),i.objectName=s)}if(i.propertyName===null||i.propertyName.length===0)throw new Error("PropertyBinding: can not parse propertyName from trackName: "+e);return i}static findNode(e,t){if(t===void 0||t===""||t==="."||t===-1||t===e.name||t===e.uuid)return e;if(e.skeleton){let i=e.skeleton.getBoneByName(t);if(i!==void 0)return i}if(e.children){let i=function(s){for(let o=0;o<s.length;o++){let l=s[o];if(l.name===t||l.uuid===t)return l;let a=i(l.children);if(a)return a}return null},r=i(e.children);if(r)return r}return null}_getValue_unavailable(){}_setValue_unavailable(){}_getValue_direct(e,t){e[t]=this.targetObject[this.propertyName]}_getValue_array(e,t){let i=this.resolvedProperty;for(let r=0,s=i.length;r!==s;++r)e[t++]=i[r]}_getValue_arrayElement(e,t){e[t]=this.resolvedProperty[this.propertyIndex]}_getValue_toArray(e,t){this.resolvedProperty.toArray(e,t)}_setValue_direct(e,t){this.targetObject[this.propertyName]=e[t]}_setValue_direct_setNeedsUpdate(e,t){this.targetObject[this.propertyName]=e[t],this.targetObject.needsUpdate=!0}_setValue_direct_setMatrixWorldNeedsUpdate(e,t){this.targetObject[this.propertyName]=e[t],this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_array(e,t){let i=this.resolvedProperty;for(let r=0,s=i.length;r!==s;++r)i[r]=e[t++]}_setValue_array_setNeedsUpdate(e,t){let i=this.resolvedProperty;for(let r=0,s=i.length;r!==s;++r)i[r]=e[t++];this.targetObject.needsUpdate=!0}_setValue_array_setMatrixWorldNeedsUpdate(e,t){let i=this.resolvedProperty;for(let r=0,s=i.length;r!==s;++r)i[r]=e[t++];this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_arrayElement(e,t){this.resolvedProperty[this.propertyIndex]=e[t]}_setValue_arrayElement_setNeedsUpdate(e,t){this.resolvedProperty[this.propertyIndex]=e[t],this.targetObject.needsUpdate=!0}_setValue_arrayElement_setMatrixWorldNeedsUpdate(e,t){this.resolvedProperty[this.propertyIndex]=e[t],this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_fromArray(e,t){this.resolvedProperty.fromArray(e,t)}_setValue_fromArray_setNeedsUpdate(e,t){this.resolvedProperty.fromArray(e,t),this.targetObject.needsUpdate=!0}_setValue_fromArray_setMatrixWorldNeedsUpdate(e,t){this.resolvedProperty.fromArray(e,t),this.targetObject.matrixWorldNeedsUpdate=!0}_getValue_unbound(e,t){this.bind(),this.getValue(e,t)}_setValue_unbound(e,t){this.bind(),this.setValue(e,t)}bind(){let e=this.node,t=this.parsedPath,i=t.objectName,r=t.propertyName,s=t.propertyIndex;if(e||(e=n.findNode(this.rootNode,t.nodeName),this.node=e),this.getValue=this._getValue_unavailable,this.setValue=this._setValue_unavailable,!e){console.warn("THREE.PropertyBinding: No target node found for track: "+this.path+".");return}if(i){let c=t.objectIndex;switch(i){case"materials":if(!e.material){console.error("THREE.PropertyBinding: Can not bind to material as node does not have a material.",this);return}if(!e.material.materials){console.error("THREE.PropertyBinding: Can not bind to material.materials as node.material does not have a materials array.",this);return}e=e.material.materials;break;case"bones":if(!e.skeleton){console.error("THREE.PropertyBinding: Can not bind to bones as node does not have a skeleton.",this);return}e=e.skeleton.bones;for(let h=0;h<e.length;h++)if(e[h].name===c){c=h;break}break;case"map":if("map"in e){e=e.map;break}if(!e.material){console.error("THREE.PropertyBinding: Can not bind to material as node does not have a material.",this);return}if(!e.material.map){console.error("THREE.PropertyBinding: Can not bind to material.map as node.material does not have a map.",this);return}e=e.material.map;break;default:if(e[i]===void 0){console.error("THREE.PropertyBinding: Can not bind to objectName of node undefined.",this);return}e=e[i]}if(c!==void 0){if(e[c]===void 0){console.error("THREE.PropertyBinding: Trying to bind to objectIndex of objectName, but is undefined.",this,e);return}e=e[c]}}let o=e[r];if(o===void 0){let c=t.nodeName;console.error("THREE.PropertyBinding: Trying to update property for track: "+c+"."+r+" but it wasn't found.",e);return}let l=this.Versioning.None;this.targetObject=e,e.isMaterial===!0?l=this.Versioning.NeedsUpdate:e.isObject3D===!0&&(l=this.Versioning.MatrixWorldNeedsUpdate);let a=this.BindingType.Direct;if(s!==void 0){if(r==="morphTargetInfluences"){if(!e.geometry){console.error("THREE.PropertyBinding: Can not bind to morphTargetInfluences because node does not have a geometry.",this);return}if(!e.geometry.morphAttributes){console.error("THREE.PropertyBinding: Can not bind to morphTargetInfluences because node does not have a geometry.morphAttributes.",this);return}e.morphTargetDictionary[s]!==void 0&&(s=e.morphTargetDictionary[s])}a=this.BindingType.ArrayElement,this.resolvedProperty=o,this.propertyIndex=s}else o.fromArray!==void 0&&o.toArray!==void 0?(a=this.BindingType.HasFromToArray,this.resolvedProperty=o):Array.isArray(o)?(a=this.BindingType.EntireArray,this.resolvedProperty=o):this.propertyName=r;this.getValue=this.GetterByBindingType[a],this.setValue=this.SetterByBindingTypeAndVersioning[a][l]}unbind(){this.node=null,this.getValue=this._getValue_unbound,this.setValue=this._setValue_unbound}};ct.Composite=pl;ct.prototype.BindingType={Direct:0,EntireArray:1,ArrayElement:2,HasFromToArray:3};ct.prototype.Versioning={None:0,NeedsUpdate:1,MatrixWorldNeedsUpdate:2};ct.prototype.GetterByBindingType=[ct.prototype._getValue_direct,ct.prototype._getValue_array,ct.prototype._getValue_arrayElement,ct.prototype._getValue_toArray];ct.prototype.SetterByBindingTypeAndVersioning=[[ct.prototype._setValue_direct,ct.prototype._setValue_direct_setNeedsUpdate,ct.prototype._setValue_direct_setMatrixWorldNeedsUpdate],[ct.prototype._setValue_array,ct.prototype._setValue_array_setNeedsUpdate,ct.prototype._setValue_array_setMatrixWorldNeedsUpdate],[ct.prototype._setValue_arrayElement,ct.prototype._setValue_arrayElement_setNeedsUpdate,ct.prototype._setValue_arrayElement_setMatrixWorldNeedsUpdate],[ct.prototype._setValue_fromArray,ct.prototype._setValue_fromArray_setNeedsUpdate,ct.prototype._setValue_fromArray_setMatrixWorldNeedsUpdate]];var Ey=new Float32Array(1);function Ul(n,e,t,i){let r=Nf(i);switch(t){case El:return n*e;case Al:return n*e/r.components*r.byteLength;case Lo:return n*e/r.components*r.byteLength;case Cl:return n*e*2/r.components*r.byteLength;case Do:return n*e*2/r.components*r.byteLength;case Tl:return n*e*3/r.components*r.byteLength;case en:return n*e*4/r.components*r.byteLength;case No:return n*e*4/r.components*r.byteLength;case $r:case Qr:return Math.floor((n+3)/4)*Math.floor((e+3)/4)*8;case es:case ts:return Math.floor((n+3)/4)*Math.floor((e+3)/4)*16;case Fo:case ko:return Math.max(n,16)*Math.max(e,8)/4;case Uo:case Oo:return Math.max(n,8)*Math.max(e,8)/2;case Bo:case zo:return Math.floor((n+3)/4)*Math.floor((e+3)/4)*8;case Vo:return Math.floor((n+3)/4)*Math.floor((e+3)/4)*16;case Ho:return Math.floor((n+3)/4)*Math.floor((e+3)/4)*16;case Go:return Math.floor((n+4)/5)*Math.floor((e+3)/4)*16;case Wo:return Math.floor((n+4)/5)*Math.floor((e+4)/5)*16;case jo:return Math.floor((n+5)/6)*Math.floor((e+4)/5)*16;case qo:return Math.floor((n+5)/6)*Math.floor((e+5)/6)*16;case Xo:return Math.floor((n+7)/8)*Math.floor((e+4)/5)*16;case Yo:return Math.floor((n+7)/8)*Math.floor((e+5)/6)*16;case Ko:return Math.floor((n+7)/8)*Math.floor((e+7)/8)*16;case Zo:return Math.floor((n+9)/10)*Math.floor((e+4)/5)*16;case Jo:return Math.floor((n+9)/10)*Math.floor((e+5)/6)*16;case $o:return Math.floor((n+9)/10)*Math.floor((e+7)/8)*16;case Qo:return Math.floor((n+9)/10)*Math.floor((e+9)/10)*16;case ea:return Math.floor((n+11)/12)*Math.floor((e+9)/10)*16;case ta:return Math.floor((n+11)/12)*Math.floor((e+11)/12)*16;case na:case ia:case ra:return Math.ceil(n/4)*Math.ceil(e/4)*16;case sa:case oa:return Math.ceil(n/4)*Math.ceil(e/4)*8;case aa:case la:return Math.ceil(n/4)*Math.ceil(e/4)*16}throw new Error(`Unable to determine texture byte length for ${t} format.`)}function Nf(n){switch(n){case vn:case bl:return{byteLength:1,components:1};case rr:case Sl:case sr:return{byteLength:2,components:1};case Po:case Io:return{byteLength:2,components:4};case ri:case Ro:case yn:return{byteLength:4,components:1};case Ml:case wl:return{byteLength:4,components:3}}throw new Error(`Unknown texture type ${n}.`)}typeof window<"u"&&(__jarvisThreeMarker?console.warn("WARNING: Multiple instances of Three.js being imported."):__jarvisThreeMarker="180");function Th(){let n=null,e=!1,t=null,i=null;function r(s,o){t(s,o),i=n.requestAnimationFrame(r)}return{start:function(){e!==!0&&t!==null&&(i=n.requestAnimationFrame(r),e=!0)},stop:function(){n.cancelAnimationFrame(i),e=!1},setAnimationLoop:function(s){t=s},setContext:function(s){n=s}}}function Ff(n){let e=new WeakMap;function t(l,a){let c=l.array,h=l.usage,u=c.byteLength,f=n.createBuffer();n.bindBuffer(a,f),n.bufferData(a,c,h),l.onUploadCallback();let m;if(c instanceof Float32Array)m=n.FLOAT;else if(typeof Float16Array<"u"&&c instanceof Float16Array)m=n.HALF_FLOAT;else if(c instanceof Uint16Array)l.isFloat16BufferAttribute?m=n.HALF_FLOAT:m=n.UNSIGNED_SHORT;else if(c instanceof Int16Array)m=n.SHORT;else if(c instanceof Uint32Array)m=n.UNSIGNED_INT;else if(c instanceof Int32Array)m=n.INT;else if(c instanceof Int8Array)m=n.BYTE;else if(c instanceof Uint8Array)m=n.UNSIGNED_BYTE;else if(c instanceof Uint8ClampedArray)m=n.UNSIGNED_BYTE;else throw new Error("THREE.WebGLAttributes: Unsupported buffer data format: "+c);return{buffer:f,type:m,bytesPerElement:c.BYTES_PER_ELEMENT,version:l.version,size:u}}function i(l,a,c){let h=a.array,u=a.updateRanges;if(n.bindBuffer(c,l),u.length===0)n.bufferSubData(c,0,h);else{u.sort((m,g)=>m.start-g.start);let f=0;for(let m=1;m<u.length;m++){let g=u[f],v=u[m];v.start<=g.start+g.count+1?g.count=Math.max(g.count,v.start+v.count-g.start):(++f,u[f]=v)}u.length=f+1;for(let m=0,g=u.length;m<g;m++){let v=u[m];n.bufferSubData(c,v.start*h.BYTES_PER_ELEMENT,h,v.start,v.count)}a.clearUpdateRanges()}a.onUploadCallback()}function r(l){return l.isInterleavedBufferAttribute&&(l=l.data),e.get(l)}function s(l){l.isInterleavedBufferAttribute&&(l=l.data);let a=e.get(l);a&&(n.deleteBuffer(a.buffer),e.delete(l))}function o(l,a){if(l.isInterleavedBufferAttribute&&(l=l.data),l.isGLBufferAttribute){let h=e.get(l);(!h||h.version<l.version)&&e.set(l,{buffer:l.buffer,type:l.type,bytesPerElement:l.elementSize,version:l.version});return}let c=e.get(l);if(c===void 0)e.set(l,t(l,a));else if(c.version<l.version){if(c.size!==l.array.byteLength)throw new Error("THREE.WebGLAttributes: The size of the buffer attribute's array buffer does not match the original size. Resizing buffer attributes is not supported.");i(c.buffer,l,a),c.version=l.version}}return{get:r,remove:s,update:o}}var Of=`#ifdef USE_ALPHAHASH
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
} // validated`,Zf=`#ifdef USE_IRIDESCENCE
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
#endif`,Jf=`#ifdef USE_BUMPMAP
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
#endif`,Zp=`#if defined( USE_MORPHCOLORS )
	vColor *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		#if defined( USE_COLOR_ALPHA )
			if ( morphTargetInfluences[ i ] != 0.0 ) vColor += getMorph( gl_VertexID, i, 2 ) * morphTargetInfluences[ i ];
		#elif defined( USE_COLOR )
			if ( morphTargetInfluences[ i ] != 0.0 ) vColor += getMorph( gl_VertexID, i, 2 ).rgb * morphTargetInfluences[ i ];
		#endif
	}
#endif`,Jp=`#ifdef USE_MORPHNORMALS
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
}`,Zm=`#include <common>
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
}`,Jm=`uniform vec3 diffuse;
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
}`,je={alphahash_fragment:Of,alphahash_pars_fragment:kf,alphamap_fragment:Bf,alphamap_pars_fragment:zf,alphatest_fragment:Vf,alphatest_pars_fragment:Hf,aomap_fragment:Gf,aomap_pars_fragment:Wf,batching_pars_vertex:jf,batching_vertex:qf,begin_vertex:Xf,beginnormal_vertex:Yf,bsdfs:Kf,iridescence_fragment:Zf,bumpmap_pars_fragment:Jf,clipping_planes_fragment:$f,clipping_planes_pars_fragment:Qf,clipping_planes_pars_vertex:ep,clipping_planes_vertex:tp,color_fragment:np,color_pars_fragment:ip,color_pars_vertex:rp,color_vertex:sp,common:op,cube_uv_reflection_fragment:ap,defaultnormal_vertex:lp,displacementmap_pars_vertex:cp,displacementmap_vertex:up,emissivemap_fragment:hp,emissivemap_pars_fragment:dp,colorspace_fragment:fp,colorspace_pars_fragment:pp,envmap_fragment:mp,envmap_common_pars_fragment:gp,envmap_pars_fragment:vp,envmap_pars_vertex:yp,envmap_physical_pars_fragment:Rp,envmap_vertex:_p,fog_vertex:xp,fog_pars_vertex:bp,fog_fragment:Sp,fog_pars_fragment:Mp,gradientmap_pars_fragment:wp,lightmap_pars_fragment:Ep,lights_lambert_fragment:Tp,lights_lambert_pars_fragment:Ap,lights_pars_begin:Cp,lights_toon_fragment:Pp,lights_toon_pars_fragment:Ip,lights_phong_fragment:Lp,lights_phong_pars_fragment:Dp,lights_physical_fragment:Np,lights_physical_pars_fragment:Up,lights_fragment_begin:Fp,lights_fragment_maps:Op,lights_fragment_end:kp,logdepthbuf_fragment:Bp,logdepthbuf_pars_fragment:zp,logdepthbuf_pars_vertex:Vp,logdepthbuf_vertex:Hp,map_fragment:Gp,map_pars_fragment:Wp,map_particle_fragment:jp,map_particle_pars_fragment:qp,metalnessmap_fragment:Xp,metalnessmap_pars_fragment:Yp,morphinstance_vertex:Kp,morphcolor_vertex:Zp,morphnormal_vertex:Jp,morphtarget_pars_vertex:$p,morphtarget_vertex:Qp,normal_fragment_begin:em,normal_fragment_maps:tm,normal_pars_fragment:nm,normal_pars_vertex:im,normal_vertex:rm,normalmap_pars_fragment:sm,clearcoat_normal_fragment_begin:om,clearcoat_normal_fragment_maps:am,clearcoat_pars_fragment:lm,iridescence_pars_fragment:cm,opaque_fragment:um,packing:hm,premultiplied_alpha_fragment:dm,project_vertex:fm,dithering_fragment:pm,dithering_pars_fragment:mm,roughnessmap_fragment:gm,roughnessmap_pars_fragment:vm,shadowmap_pars_fragment:ym,shadowmap_pars_vertex:_m,shadowmap_vertex:xm,shadowmask_pars_fragment:bm,skinbase_vertex:Sm,skinning_pars_vertex:Mm,skinning_vertex:wm,skinnormal_vertex:Em,specularmap_fragment:Tm,specularmap_pars_fragment:Am,tonemapping_fragment:Cm,tonemapping_pars_fragment:Rm,transmission_fragment:Pm,transmission_pars_fragment:Im,uv_pars_fragment:Lm,uv_pars_vertex:Dm,uv_vertex:Nm,worldpos_vertex:Um,background_vert:Fm,background_frag:Om,backgroundCube_vert:km,backgroundCube_frag:Bm,cube_vert:zm,cube_frag:Vm,depth_vert:Hm,depth_frag:Gm,distanceRGBA_vert:Wm,distanceRGBA_frag:jm,equirect_vert:qm,equirect_frag:Xm,linedashed_vert:Ym,linedashed_frag:Km,meshbasic_vert:Zm,meshbasic_frag:Jm,meshlambert_vert:$m,meshlambert_frag:Qm,meshmatcap_vert:eg,meshmatcap_frag:tg,meshnormal_vert:ng,meshnormal_frag:ig,meshphong_vert:rg,meshphong_frag:sg,meshphysical_vert:og,meshphysical_frag:ag,meshtoon_vert:lg,meshtoon_frag:cg,points_vert:ug,points_frag:hg,shadow_vert:dg,shadow_frag:fg,sprite_vert:pg,sprite_frag:mg},ve={common:{diffuse:{value:new We(16777215)},opacity:{value:1},map:{value:null},mapTransform:{value:new He},alphaMap:{value:null},alphaMapTransform:{value:new He},alphaTest:{value:0}},specularmap:{specularMap:{value:null},specularMapTransform:{value:new He}},envmap:{envMap:{value:null},envMapRotation:{value:new He},flipEnvMap:{value:-1},reflectivity:{value:1},ior:{value:1.5},refractionRatio:{value:.98}},aomap:{aoMap:{value:null},aoMapIntensity:{value:1},aoMapTransform:{value:new He}},lightmap:{lightMap:{value:null},lightMapIntensity:{value:1},lightMapTransform:{value:new He}},bumpmap:{bumpMap:{value:null},bumpMapTransform:{value:new He},bumpScale:{value:1}},normalmap:{normalMap:{value:null},normalMapTransform:{value:new He},normalScale:{value:new nt(1,1)}},displacementmap:{displacementMap:{value:null},displacementMapTransform:{value:new He},displacementScale:{value:1},displacementBias:{value:0}},emissivemap:{emissiveMap:{value:null},emissiveMapTransform:{value:new He}},metalnessmap:{metalnessMap:{value:null},metalnessMapTransform:{value:new He}},roughnessmap:{roughnessMap:{value:null},roughnessMapTransform:{value:new He}},gradientmap:{gradientMap:{value:null}},fog:{fogDensity:{value:25e-5},fogNear:{value:1},fogFar:{value:2e3},fogColor:{value:new We(16777215)}},lights:{ambientLightColor:{value:[]},lightProbe:{value:[]},directionalLights:{value:[],properties:{direction:{},color:{}}},directionalLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},directionalShadowMap:{value:[]},directionalShadowMatrix:{value:[]},spotLights:{value:[],properties:{color:{},position:{},direction:{},distance:{},coneCos:{},penumbraCos:{},decay:{}}},spotLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},spotLightMap:{value:[]},spotShadowMap:{value:[]},spotLightMatrix:{value:[]},pointLights:{value:[],properties:{color:{},position:{},decay:{},distance:{}}},pointLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{},shadowCameraNear:{},shadowCameraFar:{}}},pointShadowMap:{value:[]},pointShadowMatrix:{value:[]},hemisphereLights:{value:[],properties:{direction:{},skyColor:{},groundColor:{}}},rectAreaLights:{value:[],properties:{color:{},position:{},width:{},height:{}}},ltc_1:{value:null},ltc_2:{value:null}},points:{diffuse:{value:new We(16777215)},opacity:{value:1},size:{value:1},scale:{value:1},map:{value:null},alphaMap:{value:null},alphaMapTransform:{value:new He},alphaTest:{value:0},uvTransform:{value:new He}},sprite:{diffuse:{value:new We(16777215)},opacity:{value:1},center:{value:new nt(.5,.5)},rotation:{value:0},map:{value:null},mapTransform:{value:new He},alphaMap:{value:null},alphaMapTransform:{value:new He},alphaTest:{value:0}}},_n={basic:{uniforms:Rt([ve.common,ve.specularmap,ve.envmap,ve.aomap,ve.lightmap,ve.fog]),vertexShader:je.meshbasic_vert,fragmentShader:je.meshbasic_frag},lambert:{uniforms:Rt([ve.common,ve.specularmap,ve.envmap,ve.aomap,ve.lightmap,ve.emissivemap,ve.bumpmap,ve.normalmap,ve.displacementmap,ve.fog,ve.lights,{emissive:{value:new We(0)}}]),vertexShader:je.meshlambert_vert,fragmentShader:je.meshlambert_frag},phong:{uniforms:Rt([ve.common,ve.specularmap,ve.envmap,ve.aomap,ve.lightmap,ve.emissivemap,ve.bumpmap,ve.normalmap,ve.displacementmap,ve.fog,ve.lights,{emissive:{value:new We(0)},specular:{value:new We(1118481)},shininess:{value:30}}]),vertexShader:je.meshphong_vert,fragmentShader:je.meshphong_frag},standard:{uniforms:Rt([ve.common,ve.envmap,ve.aomap,ve.lightmap,ve.emissivemap,ve.bumpmap,ve.normalmap,ve.displacementmap,ve.roughnessmap,ve.metalnessmap,ve.fog,ve.lights,{emissive:{value:new We(0)},roughness:{value:1},metalness:{value:0},envMapIntensity:{value:1}}]),vertexShader:je.meshphysical_vert,fragmentShader:je.meshphysical_frag},toon:{uniforms:Rt([ve.common,ve.aomap,ve.lightmap,ve.emissivemap,ve.bumpmap,ve.normalmap,ve.displacementmap,ve.gradientmap,ve.fog,ve.lights,{emissive:{value:new We(0)}}]),vertexShader:je.meshtoon_vert,fragmentShader:je.meshtoon_frag},matcap:{uniforms:Rt([ve.common,ve.bumpmap,ve.normalmap,ve.displacementmap,ve.fog,{matcap:{value:null}}]),vertexShader:je.meshmatcap_vert,fragmentShader:je.meshmatcap_frag},points:{uniforms:Rt([ve.points,ve.fog]),vertexShader:je.points_vert,fragmentShader:je.points_frag},dashed:{uniforms:Rt([ve.common,ve.fog,{scale:{value:1},dashSize:{value:1},totalSize:{value:2}}]),vertexShader:je.linedashed_vert,fragmentShader:je.linedashed_frag},depth:{uniforms:Rt([ve.common,ve.displacementmap]),vertexShader:je.depth_vert,fragmentShader:je.depth_frag},normal:{uniforms:Rt([ve.common,ve.bumpmap,ve.normalmap,ve.displacementmap,{opacity:{value:1}}]),vertexShader:je.meshnormal_vert,fragmentShader:je.meshnormal_frag},sprite:{uniforms:Rt([ve.sprite,ve.fog]),vertexShader:je.sprite_vert,fragmentShader:je.sprite_frag},background:{uniforms:{uvTransform:{value:new He},t2D:{value:null},backgroundIntensity:{value:1}},vertexShader:je.background_vert,fragmentShader:je.background_frag},backgroundCube:{uniforms:{envMap:{value:null},flipEnvMap:{value:-1},backgroundBlurriness:{value:0},backgroundIntensity:{value:1},backgroundRotation:{value:new He}},vertexShader:je.backgroundCube_vert,fragmentShader:je.backgroundCube_frag},cube:{uniforms:{tCube:{value:null},tFlip:{value:-1},opacity:{value:1}},vertexShader:je.cube_vert,fragmentShader:je.cube_frag},equirect:{uniforms:{tEquirect:{value:null}},vertexShader:je.equirect_vert,fragmentShader:je.equirect_frag},distanceRGBA:{uniforms:Rt([ve.common,ve.displacementmap,{referencePosition:{value:new H},nearDistance:{value:1},farDistance:{value:1e3}}]),vertexShader:je.distanceRGBA_vert,fragmentShader:je.distanceRGBA_frag},shadow:{uniforms:Rt([ve.lights,ve.fog,{color:{value:new We(0)},opacity:{value:1}}]),vertexShader:je.shadow_vert,fragmentShader:je.shadow_frag}};_n.physical={uniforms:Rt([_n.standard.uniforms,{clearcoat:{value:0},clearcoatMap:{value:null},clearcoatMapTransform:{value:new He},clearcoatNormalMap:{value:null},clearcoatNormalMapTransform:{value:new He},clearcoatNormalScale:{value:new nt(1,1)},clearcoatRoughness:{value:0},clearcoatRoughnessMap:{value:null},clearcoatRoughnessMapTransform:{value:new He},dispersion:{value:0},iridescence:{value:0},iridescenceMap:{value:null},iridescenceMapTransform:{value:new He},iridescenceIOR:{value:1.3},iridescenceThicknessMinimum:{value:100},iridescenceThicknessMaximum:{value:400},iridescenceThicknessMap:{value:null},iridescenceThicknessMapTransform:{value:new He},sheen:{value:0},sheenColor:{value:new We(0)},sheenColorMap:{value:null},sheenColorMapTransform:{value:new He},sheenRoughness:{value:1},sheenRoughnessMap:{value:null},sheenRoughnessMapTransform:{value:new He},transmission:{value:0},transmissionMap:{value:null},transmissionMapTransform:{value:new He},transmissionSamplerSize:{value:new nt},transmissionSamplerMap:{value:null},thickness:{value:0},thicknessMap:{value:null},thicknessMapTransform:{value:new He},attenuationDistance:{value:0},attenuationColor:{value:new We(0)},specularColor:{value:new We(1,1,1)},specularColorMap:{value:null},specularColorMapTransform:{value:new He},specularIntensity:{value:1},specularIntensityMap:{value:null},specularIntensityMapTransform:{value:new He},anisotropyVector:{value:new nt},anisotropyMap:{value:null},anisotropyMapTransform:{value:new He}}]),vertexShader:je.meshphysical_vert,fragmentShader:je.meshphysical_frag};var ca={r:0,b:0,g:0},Ti=new mn,gg=new yt;function vg(n,e,t,i,r,s,o){let l=new We(0),a=s===!0?0:1,c,h,u=null,f=0,m=null;function g(M){let _=M.isScene===!0?M.background:null;return _&&_.isTexture&&(_=(M.backgroundBlurriness>0?t:e).get(_)),_}function v(M){let _=!1,E=g(M);E===null?d(l,a):E&&E.isColor&&(d(E,1),_=!0);let T=n.xr.getEnvironmentBlendMode();T==="additive"?i.buffers.color.setClear(0,0,0,1,o):T==="alpha-blend"&&i.buffers.color.setClear(0,0,0,0,o),(n.autoClear||_)&&(i.buffers.depth.setTest(!0),i.buffers.depth.setMask(!0),i.buffers.color.setMask(!0),n.clear(n.autoClearColor,n.autoClearDepth,n.autoClearStencil))}function p(M,_){let E=g(_);E&&(E.isCubeTexture||E.mapping===Zr)?(h===void 0&&(h=new Dt(new tr(1,1,1),new un({name:"BackgroundCubeMaterial",uniforms:Ei(_n.backgroundCube.uniforms),vertexShader:_n.backgroundCube.vertexShader,fragmentShader:_n.backgroundCube.fragmentShader,side:Nt,depthTest:!1,depthWrite:!1,fog:!1,allowOverride:!1})),h.geometry.deleteAttribute("normal"),h.geometry.deleteAttribute("uv"),h.onBeforeRender=function(T,A,P){this.matrixWorld.copyPosition(P.matrixWorld)},Object.defineProperty(h.material,"envMap",{get:function(){return this.uniforms.envMap.value}}),r.update(h)),Ti.copy(_.backgroundRotation),Ti.x*=-1,Ti.y*=-1,Ti.z*=-1,E.isCubeTexture&&E.isRenderTargetTexture===!1&&(Ti.y*=-1,Ti.z*=-1),h.material.uniforms.envMap.value=E,h.material.uniforms.flipEnvMap.value=E.isCubeTexture&&E.isRenderTargetTexture===!1?-1:1,h.material.uniforms.backgroundBlurriness.value=_.backgroundBlurriness,h.material.uniforms.backgroundIntensity.value=_.backgroundIntensity,h.material.uniforms.backgroundRotation.value.setFromMatrix4(gg.makeRotationFromEuler(Ti)),h.material.toneMapped=Ke.getTransfer(E.colorSpace)!==tt,(u!==E||f!==E.version||m!==n.toneMapping)&&(h.material.needsUpdate=!0,u=E,f=E.version,m=n.toneMapping),h.layers.enableAll(),M.unshift(h,h.geometry,h.material,0,0,null)):E&&E.isTexture&&(c===void 0&&(c=new Dt(new Yr(2,2),new un({name:"BackgroundMaterial",uniforms:Ei(_n.background.uniforms),vertexShader:_n.background.vertexShader,fragmentShader:_n.background.fragmentShader,side:Ln,depthTest:!1,depthWrite:!1,fog:!1,allowOverride:!1})),c.geometry.deleteAttribute("normal"),Object.defineProperty(c.material,"map",{get:function(){return this.uniforms.t2D.value}}),r.update(c)),c.material.uniforms.t2D.value=E,c.material.uniforms.backgroundIntensity.value=_.backgroundIntensity,c.material.toneMapped=Ke.getTransfer(E.colorSpace)!==tt,E.matrixAutoUpdate===!0&&E.updateMatrix(),c.material.uniforms.uvTransform.value.copy(E.matrix),(u!==E||f!==E.version||m!==n.toneMapping)&&(c.material.needsUpdate=!0,u=E,f=E.version,m=n.toneMapping),c.layers.enableAll(),M.unshift(c,c.geometry,c.material,0,0,null))}function d(M,_){M.getRGB(ca,Ll(n)),i.buffers.color.setClear(ca.r,ca.g,ca.b,_,o)}function y(){h!==void 0&&(h.geometry.dispose(),h.material.dispose(),h=void 0),c!==void 0&&(c.geometry.dispose(),c.material.dispose(),c=void 0)}return{getClearColor:function(){return l},setClearColor:function(M,_=1){l.set(M),a=_,d(l,a)},getClearAlpha:function(){return a},setClearAlpha:function(M){a=M,d(l,a)},render:v,addToRenderList:p,dispose:y}}function yg(n,e){let t=n.getParameter(n.MAX_VERTEX_ATTRIBS),i={},r=f(null),s=r,o=!1;function l(S,I,O,k,z){let B=!1,q=u(k,O,I);s!==q&&(s=q,c(s.object)),B=m(S,k,O,z),B&&g(S,k,O,z),z!==null&&e.update(z,n.ELEMENT_ARRAY_BUFFER),(B||o)&&(o=!1,_(S,I,O,k),z!==null&&n.bindBuffer(n.ELEMENT_ARRAY_BUFFER,e.get(z).buffer))}function a(){return n.createVertexArray()}function c(S){return n.bindVertexArray(S)}function h(S){return n.deleteVertexArray(S)}function u(S,I,O){let k=O.wireframe===!0,z=i[S.id];z===void 0&&(z={},i[S.id]=z);let B=z[I.id];B===void 0&&(B={},z[I.id]=B);let q=B[k];return q===void 0&&(q=f(a()),B[k]=q),q}function f(S){let I=[],O=[],k=[];for(let z=0;z<t;z++)I[z]=0,O[z]=0,k[z]=0;return{geometry:null,program:null,wireframe:!1,newAttributes:I,enabledAttributes:O,attributeDivisors:k,object:S,attributes:{},index:null}}function m(S,I,O,k){let z=s.attributes,B=I.attributes,q=0,ee=O.getAttributes();for(let W in ee)if(ee[W].location>=0){let pe=z[W],X=B[W];if(X===void 0&&(W==="instanceMatrix"&&S.instanceMatrix&&(X=S.instanceMatrix),W==="instanceColor"&&S.instanceColor&&(X=S.instanceColor)),pe===void 0||pe.attribute!==X||X&&pe.data!==X.data)return!0;q++}return s.attributesNum!==q||s.index!==k}function g(S,I,O,k){let z={},B=I.attributes,q=0,ee=O.getAttributes();for(let W in ee)if(ee[W].location>=0){let pe=B[W];pe===void 0&&(W==="instanceMatrix"&&S.instanceMatrix&&(pe=S.instanceMatrix),W==="instanceColor"&&S.instanceColor&&(pe=S.instanceColor));let X={};X.attribute=pe,pe&&pe.data&&(X.data=pe.data),z[W]=X,q++}s.attributes=z,s.attributesNum=q,s.index=k}function v(){let S=s.newAttributes;for(let I=0,O=S.length;I<O;I++)S[I]=0}function p(S){d(S,0)}function d(S,I){let O=s.newAttributes,k=s.enabledAttributes,z=s.attributeDivisors;O[S]=1,k[S]===0&&(n.enableVertexAttribArray(S),k[S]=1),z[S]!==I&&(n.vertexAttribDivisor(S,I),z[S]=I)}function y(){let S=s.newAttributes,I=s.enabledAttributes;for(let O=0,k=I.length;O<k;O++)I[O]!==S[O]&&(n.disableVertexAttribArray(O),I[O]=0)}function M(S,I,O,k,z,B,q){q===!0?n.vertexAttribIPointer(S,I,O,z,B):n.vertexAttribPointer(S,I,O,k,z,B)}function _(S,I,O,k){v();let z=k.attributes,B=O.getAttributes(),q=I.defaultAttributeValues;for(let ee in B){let W=B[ee];if(W.location>=0){let ie=z[ee];if(ie===void 0&&(ee==="instanceMatrix"&&S.instanceMatrix&&(ie=S.instanceMatrix),ee==="instanceColor"&&S.instanceColor&&(ie=S.instanceColor)),ie!==void 0){let pe=ie.normalized,X=ie.itemSize,ae=e.get(ie);if(ae===void 0)continue;let de=ae.buffer,ue=ae.type,he=ae.bytesPerElement,V=ue===n.INT||ue===n.UNSIGNED_INT||ie.gpuType===Ro;if(ie.isInterleavedBufferAttribute){let Y=ie.data,re=Y.stride,we=ie.offset;if(Y.isInstancedInterleavedBuffer){for(let be=0;be<W.locationSize;be++)d(W.location+be,Y.meshPerAttribute);S.isInstancedMesh!==!0&&k._maxInstanceCount===void 0&&(k._maxInstanceCount=Y.meshPerAttribute*Y.count)}else for(let be=0;be<W.locationSize;be++)p(W.location+be);n.bindBuffer(n.ARRAY_BUFFER,de);for(let be=0;be<W.locationSize;be++)M(W.location+be,X/W.locationSize,ue,pe,re*he,(we+X/W.locationSize*be)*he,V)}else{if(ie.isInstancedBufferAttribute){for(let Y=0;Y<W.locationSize;Y++)d(W.location+Y,ie.meshPerAttribute);S.isInstancedMesh!==!0&&k._maxInstanceCount===void 0&&(k._maxInstanceCount=ie.meshPerAttribute*ie.count)}else for(let Y=0;Y<W.locationSize;Y++)p(W.location+Y);n.bindBuffer(n.ARRAY_BUFFER,de);for(let Y=0;Y<W.locationSize;Y++)M(W.location+Y,X/W.locationSize,ue,pe,X*he,X/W.locationSize*Y*he,V)}}else if(q!==void 0){let pe=q[ee];if(pe!==void 0)switch(pe.length){case 2:n.vertexAttrib2fv(W.location,pe);break;case 3:n.vertexAttrib3fv(W.location,pe);break;case 4:n.vertexAttrib4fv(W.location,pe);break;default:n.vertexAttrib1fv(W.location,pe)}}}}y()}function E(){P();for(let S in i){let I=i[S];for(let O in I){let k=I[O];for(let z in k)h(k[z].object),delete k[z];delete I[O]}delete i[S]}}function T(S){if(i[S.id]===void 0)return;let I=i[S.id];for(let O in I){let k=I[O];for(let z in k)h(k[z].object),delete k[z];delete I[O]}delete i[S.id]}function A(S){for(let I in i){let O=i[I];if(O[S.id]===void 0)continue;let k=O[S.id];for(let z in k)h(k[z].object),delete k[z];delete O[S.id]}}function P(){b(),o=!0,s!==r&&(s=r,c(s.object))}function b(){r.geometry=null,r.program=null,r.wireframe=!1}return{setup:l,reset:P,resetDefaultState:b,dispose:E,releaseStatesOfGeometry:T,releaseStatesOfProgram:A,initAttributes:v,enableAttribute:p,disableUnusedAttributes:y}}function _g(n,e,t){let i;function r(c){i=c}function s(c,h){n.drawArrays(i,c,h),t.update(h,i,1)}function o(c,h,u){u!==0&&(n.drawArraysInstanced(i,c,h,u),t.update(h,i,u))}function l(c,h,u){if(u===0)return;e.get("WEBGL_multi_draw").multiDrawArraysWEBGL(i,c,0,h,0,u);let m=0;for(let g=0;g<u;g++)m+=h[g];t.update(m,i,1)}function a(c,h,u,f){if(u===0)return;let m=e.get("WEBGL_multi_draw");if(m===null)for(let g=0;g<c.length;g++)o(c[g],h[g],f[g]);else{m.multiDrawArraysInstancedWEBGL(i,c,0,h,0,f,0,u);let g=0;for(let v=0;v<u;v++)g+=h[v]*f[v];t.update(g,i,1)}}this.setMode=r,this.render=s,this.renderInstances=o,this.renderMultiDraw=l,this.renderMultiDrawInstances=a}function xg(n,e,t,i){let r;function s(){if(r!==void 0)return r;if(e.has("EXT_texture_filter_anisotropic")===!0){let A=e.get("EXT_texture_filter_anisotropic");r=n.getParameter(A.MAX_TEXTURE_MAX_ANISOTROPY_EXT)}else r=0;return r}function o(A){return!(A!==en&&i.convert(A)!==n.getParameter(n.IMPLEMENTATION_COLOR_READ_FORMAT))}function l(A){let P=A===sr&&(e.has("EXT_color_buffer_half_float")||e.has("EXT_color_buffer_float"));return!(A!==vn&&i.convert(A)!==n.getParameter(n.IMPLEMENTATION_COLOR_READ_TYPE)&&A!==yn&&!P)}function a(A){if(A==="highp"){if(n.getShaderPrecisionFormat(n.VERTEX_SHADER,n.HIGH_FLOAT).precision>0&&n.getShaderPrecisionFormat(n.FRAGMENT_SHADER,n.HIGH_FLOAT).precision>0)return"highp";A="mediump"}return A==="mediump"&&n.getShaderPrecisionFormat(n.VERTEX_SHADER,n.MEDIUM_FLOAT).precision>0&&n.getShaderPrecisionFormat(n.FRAGMENT_SHADER,n.MEDIUM_FLOAT).precision>0?"mediump":"lowp"}let c=t.precision!==void 0?t.precision:"highp",h=a(c);h!==c&&(console.warn("THREE.WebGLRenderer:",c,"not supported, using",h,"instead."),c=h);let u=t.logarithmicDepthBuffer===!0,f=t.reversedDepthBuffer===!0&&e.has("EXT_clip_control"),m=n.getParameter(n.MAX_TEXTURE_IMAGE_UNITS),g=n.getParameter(n.MAX_VERTEX_TEXTURE_IMAGE_UNITS),v=n.getParameter(n.MAX_TEXTURE_SIZE),p=n.getParameter(n.MAX_CUBE_MAP_TEXTURE_SIZE),d=n.getParameter(n.MAX_VERTEX_ATTRIBS),y=n.getParameter(n.MAX_VERTEX_UNIFORM_VECTORS),M=n.getParameter(n.MAX_VARYING_VECTORS),_=n.getParameter(n.MAX_FRAGMENT_UNIFORM_VECTORS),E=g>0,T=n.getParameter(n.MAX_SAMPLES);return{isWebGL2:!0,getMaxAnisotropy:s,getMaxPrecision:a,textureFormatReadable:o,textureTypeReadable:l,precision:c,logarithmicDepthBuffer:u,reversedDepthBuffer:f,maxTextures:m,maxVertexTextures:g,maxTextureSize:v,maxCubemapSize:p,maxAttributes:d,maxVertexUniforms:y,maxVaryings:M,maxFragmentUniforms:_,vertexTextures:E,maxSamples:T}}function bg(n){let e=this,t=null,i=0,r=!1,s=!1,o=new fn,l=new He,a={value:null,needsUpdate:!1};this.uniform=a,this.numPlanes=0,this.numIntersection=0,this.init=function(u,f){let m=u.length!==0||f||i!==0||r;return r=f,i=u.length,m},this.beginShadows=function(){s=!0,h(null)},this.endShadows=function(){s=!1},this.setGlobalState=function(u,f){t=h(u,f,0)},this.setState=function(u,f,m){let g=u.clippingPlanes,v=u.clipIntersection,p=u.clipShadows,d=n.get(u);if(!r||g===null||g.length===0||s&&!p)s?h(null):c();else{let y=s?0:i,M=y*4,_=d.clippingState||null;a.value=_,_=h(g,f,M,m);for(let E=0;E!==M;++E)_[E]=t[E];d.clippingState=_,this.numIntersection=v?this.numPlanes:0,this.numPlanes+=y}};function c(){a.value!==t&&(a.value=t,a.needsUpdate=i>0),e.numPlanes=i,e.numIntersection=0}function h(u,f,m,g){let v=u!==null?u.length:0,p=null;if(v!==0){if(p=a.value,g!==!0||p===null){let d=m+v*4,y=f.matrixWorldInverse;l.getNormalMatrix(y),(p===null||p.length<d)&&(p=new Float32Array(d));for(let M=0,_=m;M!==v;++M,_+=4)o.copy(u[M]).applyMatrix4(y,l),o.normal.toArray(p,_),p[_+3]=o.constant}a.value=p,a.needsUpdate=!0}return e.numPlanes=v,e.numIntersection=0,p}}function Sg(n){let e=new WeakMap;function t(o,l){return l===To?o.mapping=Mi:l===Ao&&(o.mapping=wi),o}function i(o){if(o&&o.isTexture){let l=o.mapping;if(l===To||l===Ao)if(e.has(o)){let a=e.get(o).texture;return t(a,o.mapping)}else{let a=o.image;if(a&&a.height>0){let c=new to(a.height);return c.fromEquirectangularTexture(n,o),e.set(o,c),o.addEventListener("dispose",r),t(c.texture,o.mapping)}else return null}}return o}function r(o){let l=o.target;l.removeEventListener("dispose",r);let a=e.get(l);a!==void 0&&(e.delete(l),a.dispose())}function s(){e=new WeakMap}return{get:i,dispose:s}}var cr=4,ih=[.125,.215,.35,.446,.526,.582],Ri=20,Fl=new vo,rh=new We,Ol=null,kl=0,Bl=0,zl=!1,Ci=(1+Math.sqrt(5))/2,lr=1/Ci,sh=[new H(-Ci,lr,0),new H(Ci,lr,0),new H(-lr,0,Ci),new H(lr,0,Ci),new H(0,Ci,-lr),new H(0,Ci,lr),new H(-1,1,-1),new H(1,1,-1),new H(-1,1,1),new H(1,1,1)],Mg=new H,da=class{constructor(e){this._renderer=e,this._pingPongRenderTarget=null,this._lodMax=0,this._cubeSize=0,this._lodPlanes=[],this._sizeLods=[],this._sigmas=[],this._blurMaterial=null,this._cubemapMaterial=null,this._equirectMaterial=null,this._compileMaterial(this._blurMaterial)}fromScene(e,t=0,i=.1,r=100,s={}){let{size:o=256,position:l=Mg}=s;Ol=this._renderer.getRenderTarget(),kl=this._renderer.getActiveCubeFace(),Bl=this._renderer.getActiveMipmapLevel(),zl=this._renderer.xr.enabled,this._renderer.xr.enabled=!1,this._setSize(o);let a=this._allocateTargets();return a.depthBuffer=!0,this._sceneToCubeUV(e,i,r,a,l),t>0&&this._blur(a,0,0,t),this._applyPMREM(a),this._cleanup(a),a}fromEquirectangular(e,t=null){return this._fromTexture(e,t)}fromCubemap(e,t=null){return this._fromTexture(e,t)}compileCubemapShader(){this._cubemapMaterial===null&&(this._cubemapMaterial=lh(),this._compileMaterial(this._cubemapMaterial))}compileEquirectangularShader(){this._equirectMaterial===null&&(this._equirectMaterial=ah(),this._compileMaterial(this._equirectMaterial))}dispose(){this._dispose(),this._cubemapMaterial!==null&&this._cubemapMaterial.dispose(),this._equirectMaterial!==null&&this._equirectMaterial.dispose()}_setSize(e){this._lodMax=Math.floor(Math.log2(e)),this._cubeSize=Math.pow(2,this._lodMax)}_dispose(){this._blurMaterial!==null&&this._blurMaterial.dispose(),this._pingPongRenderTarget!==null&&this._pingPongRenderTarget.dispose();for(let e=0;e<this._lodPlanes.length;e++)this._lodPlanes[e].dispose()}_cleanup(e){this._renderer.setRenderTarget(Ol,kl,Bl),this._renderer.xr.enabled=zl,e.scissorTest=!1,ua(e,0,0,e.width,e.height)}_fromTexture(e,t){e.mapping===Mi||e.mapping===wi?this._setSize(e.image.length===0?16:e.image[0].width||e.image[0].image.width):this._setSize(e.image.width/4),Ol=this._renderer.getRenderTarget(),kl=this._renderer.getActiveCubeFace(),Bl=this._renderer.getActiveMipmapLevel(),zl=this._renderer.xr.enabled,this._renderer.xr.enabled=!1;let i=t||this._allocateTargets();return this._textureToCubeUV(e,i),this._applyPMREM(i),this._cleanup(i),i}_allocateTargets(){let e=3*Math.max(this._cubeSize,112),t=4*this._cubeSize,i={magFilter:cn,minFilter:cn,generateMipmaps:!1,type:sr,format:en,colorSpace:_i,depthBuffer:!1},r=oh(e,t,i);if(this._pingPongRenderTarget===null||this._pingPongRenderTarget.width!==e||this._pingPongRenderTarget.height!==t){this._pingPongRenderTarget!==null&&this._dispose(),this._pingPongRenderTarget=oh(e,t,i);let{_lodMax:s}=this;({sizeLods:this._sizeLods,lodPlanes:this._lodPlanes,sigmas:this._sigmas}=wg(s)),this._blurMaterial=Eg(s,e,t)}return r}_compileMaterial(e){let t=new Dt(this._lodPlanes[0],e);this._renderer.compile(t,Fl)}_sceneToCubeUV(e,t,i,r,s){let a=new Ct(90,1,t,i),c=[1,-1,1,1,1,1],h=[1,1,1,-1,-1,-1],u=this._renderer,f=u.autoClear,m=u.toneMapping;u.getClearColor(rh),u.toneMapping=Fn,u.autoClear=!1,u.state.buffers.depth.getReversed()&&(u.setRenderTarget(r),u.clearDepth(),u.setRenderTarget(null));let v=new ei({name:"PMREM.Background",side:Nt,depthWrite:!1,depthTest:!1}),p=new Dt(new tr,v),d=!1,y=e.background;y?y.isColor&&(v.color.copy(y),e.background=null,d=!0):(v.color.copy(rh),d=!0);for(let M=0;M<6;M++){let _=M%3;_===0?(a.up.set(0,c[M],0),a.position.set(s.x,s.y,s.z),a.lookAt(s.x+h[M],s.y,s.z)):_===1?(a.up.set(0,0,c[M]),a.position.set(s.x,s.y,s.z),a.lookAt(s.x,s.y+h[M],s.z)):(a.up.set(0,c[M],0),a.position.set(s.x,s.y,s.z),a.lookAt(s.x,s.y,s.z+h[M]));let E=this._cubeSize;ua(r,_*E,M>2?E:0,E,E),u.setRenderTarget(r),d&&u.render(p,a),u.render(e,a)}p.geometry.dispose(),p.material.dispose(),u.toneMapping=m,u.autoClear=f,e.background=y}_textureToCubeUV(e,t){let i=this._renderer,r=e.mapping===Mi||e.mapping===wi;r?(this._cubemapMaterial===null&&(this._cubemapMaterial=lh()),this._cubemapMaterial.uniforms.flipEnvMap.value=e.isRenderTargetTexture===!1?-1:1):this._equirectMaterial===null&&(this._equirectMaterial=ah());let s=r?this._cubemapMaterial:this._equirectMaterial,o=new Dt(this._lodPlanes[0],s),l=s.uniforms;l.envMap.value=e;let a=this._cubeSize;ua(t,0,0,3*a,2*a),i.setRenderTarget(t),i.render(o,Fl)}_applyPMREM(e){let t=this._renderer,i=t.autoClear;t.autoClear=!1;let r=this._lodPlanes.length;for(let s=1;s<r;s++){let o=Math.sqrt(this._sigmas[s]*this._sigmas[s]-this._sigmas[s-1]*this._sigmas[s-1]),l=sh[(r-s-1)%sh.length];this._blur(e,s-1,s,o,l)}t.autoClear=i}_blur(e,t,i,r,s){let o=this._pingPongRenderTarget;this._halfBlur(e,o,t,i,r,"latitudinal",s),this._halfBlur(o,e,i,i,r,"longitudinal",s)}_halfBlur(e,t,i,r,s,o,l){let a=this._renderer,c=this._blurMaterial;o!=="latitudinal"&&o!=="longitudinal"&&console.error("blur direction must be either latitudinal or longitudinal!");let h=3,u=new Dt(this._lodPlanes[r],c),f=c.uniforms,m=this._sizeLods[i]-1,g=isFinite(s)?Math.PI/(2*m):2*Math.PI/(2*Ri-1),v=s/g,p=isFinite(s)?1+Math.floor(h*v):Ri;p>Ri&&console.warn(`sigmaRadians, ${s}, is too large and will clip, as it requested ${p} samples when the maximum is set to ${Ri}`);let d=[],y=0;for(let A=0;A<Ri;++A){let P=A/v,b=Math.exp(-P*P/2);d.push(b),A===0?y+=b:A<p&&(y+=2*b)}for(let A=0;A<d.length;A++)d[A]=d[A]/y;f.envMap.value=e.texture,f.samples.value=p,f.weights.value=d,f.latitudinal.value=o==="latitudinal",l&&(f.poleAxis.value=l);let{_lodMax:M}=this;f.dTheta.value=g,f.mipInt.value=M-i;let _=this._sizeLods[r],E=3*_*(r>M-cr?r-M+cr:0),T=4*(this._cubeSize-_);ua(t,E,T,3*_,2*_),a.setRenderTarget(t),a.render(u,Fl)}};function wg(n){let e=[],t=[],i=[],r=n,s=n-cr+1+ih.length;for(let o=0;o<s;o++){let l=Math.pow(2,r);t.push(l);let a=1/l;o>n-cr?a=ih[o-n+cr-1]:o===0&&(a=0),i.push(a);let c=1/(l-2),h=-c,u=1+c,f=[h,h,u,h,u,u,h,h,u,u,h,u],m=6,g=6,v=3,p=2,d=1,y=new Float32Array(v*g*m),M=new Float32Array(p*g*m),_=new Float32Array(d*g*m);for(let T=0;T<m;T++){let A=T%3*2/3-1,P=T>2?0:-1,b=[A,P,0,A+2/3,P,0,A+2/3,P+1,0,A,P,0,A+2/3,P+1,0,A,P+1,0];y.set(b,v*g*T),M.set(f,p*g*T);let S=[T,T,T,T,T,T];_.set(S,d*g*T)}let E=new kt;E.setAttribute("position",new jt(y,v)),E.setAttribute("uv",new jt(M,p)),E.setAttribute("faceIndex",new jt(_,d)),e.push(E),r>cr&&r--}return{lodPlanes:e,sizeLods:t,sigmas:i}}function oh(n,e,t){let i=new pn(n,e,t);return i.texture.mapping=Zr,i.texture.name="PMREM.cubeUv",i.scissorTest=!0,i}function ua(n,e,t,i,r){n.viewport.set(e,t,i,r),n.scissor.set(e,t,i,r)}function Eg(n,e,t){let i=new Float32Array(Ri),r=new H(0,1,0);return new un({name:"SphericalGaussianBlur",defines:{n:Ri,CUBEUV_TEXEL_WIDTH:1/e,CUBEUV_TEXEL_HEIGHT:1/t,CUBEUV_MAX_MIP:`${n}.0`},uniforms:{envMap:{value:null},samples:{value:1},weights:{value:i},latitudinal:{value:!1},dTheta:{value:0},mipInt:{value:0},poleAxis:{value:r}},vertexShader:Zl(),fragmentShader:`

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
		`,blending:Un,depthTest:!1,depthWrite:!1})}function ah(){return new un({name:"EquirectangularToCubeUV",uniforms:{envMap:{value:null}},vertexShader:Zl(),fragmentShader:`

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
		`,blending:Un,depthTest:!1,depthWrite:!1})}function lh(){return new un({name:"CubemapToCubeUV",uniforms:{envMap:{value:null},flipEnvMap:{value:-1}},vertexShader:Zl(),fragmentShader:`

			precision mediump float;
			precision mediump int;

			uniform float flipEnvMap;

			varying vec3 vOutputDirection;

			uniform samplerCube envMap;

			void main() {

				gl_FragColor = textureCube( envMap, vec3( flipEnvMap * vOutputDirection.x, vOutputDirection.yz ) );

			}
		`,blending:Un,depthTest:!1,depthWrite:!1})}function Zl(){return`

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
	`}function Tg(n){let e=new WeakMap,t=null;function i(l){if(l&&l.isTexture){let a=l.mapping,c=a===To||a===Ao,h=a===Mi||a===wi;if(c||h){let u=e.get(l),f=u!==void 0?u.texture.pmremVersion:0;if(l.isRenderTargetTexture&&l.pmremVersion!==f)return t===null&&(t=new da(n)),u=c?t.fromEquirectangular(l,u):t.fromCubemap(l,u),u.texture.pmremVersion=l.pmremVersion,e.set(l,u),u.texture;if(u!==void 0)return u.texture;{let m=l.image;return c&&m&&m.height>0||h&&m&&r(m)?(t===null&&(t=new da(n)),u=c?t.fromEquirectangular(l):t.fromCubemap(l),u.texture.pmremVersion=l.pmremVersion,e.set(l,u),l.addEventListener("dispose",s),u.texture):null}}}return l}function r(l){let a=0,c=6;for(let h=0;h<c;h++)l[h]!==void 0&&a++;return a===c}function s(l){let a=l.target;a.removeEventListener("dispose",s);let c=e.get(a);c!==void 0&&(e.delete(a),c.dispose())}function o(){e=new WeakMap,t!==null&&(t.dispose(),t=null)}return{get:i,dispose:o}}function Ag(n){let e={};function t(i){if(e[i]!==void 0)return e[i];let r;switch(i){case"WEBGL_depth_texture":r=n.getExtension("WEBGL_depth_texture")||n.getExtension("MOZ_WEBGL_depth_texture")||n.getExtension("WEBKIT_WEBGL_depth_texture");break;case"EXT_texture_filter_anisotropic":r=n.getExtension("EXT_texture_filter_anisotropic")||n.getExtension("MOZ_EXT_texture_filter_anisotropic")||n.getExtension("WEBKIT_EXT_texture_filter_anisotropic");break;case"WEBGL_compressed_texture_s3tc":r=n.getExtension("WEBGL_compressed_texture_s3tc")||n.getExtension("MOZ_WEBGL_compressed_texture_s3tc")||n.getExtension("WEBKIT_WEBGL_compressed_texture_s3tc");break;case"WEBGL_compressed_texture_pvrtc":r=n.getExtension("WEBGL_compressed_texture_pvrtc")||n.getExtension("WEBKIT_WEBGL_compressed_texture_pvrtc");break;default:r=n.getExtension(i)}return e[i]=r,r}return{has:function(i){return t(i)!==null},init:function(){t("EXT_color_buffer_float"),t("WEBGL_clip_cull_distance"),t("OES_texture_float_linear"),t("EXT_color_buffer_half_float"),t("WEBGL_multisampled_render_to_texture"),t("WEBGL_render_shared_exponent")},get:function(i){let r=t(i);return r===null&&Qi("THREE.WebGLRenderer: "+i+" extension not supported."),r}}}function Cg(n,e,t,i){let r={},s=new WeakMap;function o(u){let f=u.target;f.index!==null&&e.remove(f.index);for(let g in f.attributes)e.remove(f.attributes[g]);f.removeEventListener("dispose",o),delete r[f.id];let m=s.get(f);m&&(e.remove(m),s.delete(f)),i.releaseStatesOfGeometry(f),f.isInstancedBufferGeometry===!0&&delete f._maxInstanceCount,t.memory.geometries--}function l(u,f){return r[f.id]===!0||(f.addEventListener("dispose",o),r[f.id]=!0,t.memory.geometries++),f}function a(u){let f=u.attributes;for(let m in f)e.update(f[m],n.ARRAY_BUFFER)}function c(u){let f=[],m=u.index,g=u.attributes.position,v=0;if(m!==null){let y=m.array;v=m.version;for(let M=0,_=y.length;M<_;M+=3){let E=y[M+0],T=y[M+1],A=y[M+2];f.push(E,T,T,A,A,E)}}else if(g!==void 0){let y=g.array;v=g.version;for(let M=0,_=y.length/3-1;M<_;M+=3){let E=M+0,T=M+1,A=M+2;f.push(E,T,T,A,A,E)}}else return;let p=new(Il(f)?zr:Br)(f,1);p.version=v;let d=s.get(u);d&&e.remove(d),s.set(u,p)}function h(u){let f=s.get(u);if(f){let m=u.index;m!==null&&f.version<m.version&&c(u)}else c(u);return s.get(u)}return{get:l,update:a,getWireframeAttribute:h}}function Rg(n,e,t){let i;function r(f){i=f}let s,o;function l(f){s=f.type,o=f.bytesPerElement}function a(f,m){n.drawElements(i,m,s,f*o),t.update(m,i,1)}function c(f,m,g){g!==0&&(n.drawElementsInstanced(i,m,s,f*o,g),t.update(m,i,g))}function h(f,m,g){if(g===0)return;e.get("WEBGL_multi_draw").multiDrawElementsWEBGL(i,m,0,s,f,0,g);let p=0;for(let d=0;d<g;d++)p+=m[d];t.update(p,i,1)}function u(f,m,g,v){if(g===0)return;let p=e.get("WEBGL_multi_draw");if(p===null)for(let d=0;d<f.length;d++)c(f[d]/o,m[d],v[d]);else{p.multiDrawElementsInstancedWEBGL(i,m,0,s,f,0,v,0,g);let d=0;for(let y=0;y<g;y++)d+=m[y]*v[y];t.update(d,i,1)}}this.setMode=r,this.setIndex=l,this.render=a,this.renderInstances=c,this.renderMultiDraw=h,this.renderMultiDrawInstances=u}function Pg(n){let e={geometries:0,textures:0},t={frame:0,calls:0,triangles:0,points:0,lines:0};function i(s,o,l){switch(t.calls++,o){case n.TRIANGLES:t.triangles+=l*(s/3);break;case n.LINES:t.lines+=l*(s/2);break;case n.LINE_STRIP:t.lines+=l*(s-1);break;case n.LINE_LOOP:t.lines+=l*s;break;case n.POINTS:t.points+=l*s;break;default:console.error("THREE.WebGLInfo: Unknown draw mode:",o);break}}function r(){t.calls=0,t.triangles=0,t.points=0,t.lines=0}return{memory:e,render:t,programs:null,autoReset:!0,reset:r,update:i}}function Ig(n,e,t){let i=new WeakMap,r=new pt;function s(o,l,a){let c=o.morphTargetInfluences,h=l.morphAttributes.position||l.morphAttributes.normal||l.morphAttributes.color,u=h!==void 0?h.length:0,f=i.get(l);if(f===void 0||f.count!==u){let b=function(){A.dispose(),i.delete(l),l.removeEventListener("dispose",b)};f!==void 0&&f.texture.dispose();let m=l.morphAttributes.position!==void 0,g=l.morphAttributes.normal!==void 0,v=l.morphAttributes.color!==void 0,p=l.morphAttributes.position||[],d=l.morphAttributes.normal||[],y=l.morphAttributes.color||[],M=0;m===!0&&(M=1),g===!0&&(M=2),v===!0&&(M=3);let _=l.attributes.position.count*M,E=1;_>e.maxTextureSize&&(E=Math.ceil(_/e.maxTextureSize),_=e.maxTextureSize);let T=new Float32Array(_*E*4*u),A=new Fr(T,_,E,u);A.type=yn,A.needsUpdate=!0;let P=M*4;for(let S=0;S<u;S++){let I=p[S],O=d[S],k=y[S],z=_*E*4*S;for(let B=0;B<I.count;B++){let q=B*P;m===!0&&(r.fromBufferAttribute(I,B),T[z+q+0]=r.x,T[z+q+1]=r.y,T[z+q+2]=r.z,T[z+q+3]=0),g===!0&&(r.fromBufferAttribute(O,B),T[z+q+4]=r.x,T[z+q+5]=r.y,T[z+q+6]=r.z,T[z+q+7]=0),v===!0&&(r.fromBufferAttribute(k,B),T[z+q+8]=r.x,T[z+q+9]=r.y,T[z+q+10]=r.z,T[z+q+11]=k.itemSize===4?r.w:1)}}f={count:u,texture:A,size:new nt(_,E)},i.set(l,f),l.addEventListener("dispose",b)}if(o.isInstancedMesh===!0&&o.morphTexture!==null)a.getUniforms().setValue(n,"morphTexture",o.morphTexture,t);else{let m=0;for(let v=0;v<c.length;v++)m+=c[v];let g=l.morphTargetsRelative?1:1-m;a.getUniforms().setValue(n,"morphTargetBaseInfluence",g),a.getUniforms().setValue(n,"morphTargetInfluences",c)}a.getUniforms().setValue(n,"morphTargetsTexture",f.texture,t),a.getUniforms().setValue(n,"morphTargetsTextureSize",f.size)}return{update:s}}function Lg(n,e,t,i){let r=new WeakMap;function s(a){let c=i.render.frame,h=a.geometry,u=e.get(a,h);if(r.get(u)!==c&&(e.update(u),r.set(u,c)),a.isInstancedMesh&&(a.hasEventListener("dispose",l)===!1&&a.addEventListener("dispose",l),r.get(a)!==c&&(t.update(a.instanceMatrix,n.ARRAY_BUFFER),a.instanceColor!==null&&t.update(a.instanceColor,n.ARRAY_BUFFER),r.set(a,c))),a.isSkinnedMesh){let f=a.skeleton;r.get(f)!==c&&(f.update(),r.set(f,c))}return u}function o(){r=new WeakMap}function l(a){let c=a.target;c.removeEventListener("dispose",l),t.remove(c.instanceMatrix),c.instanceColor!==null&&t.remove(c.instanceColor)}return{update:s,dispose:o}}var Ah=new qt,ch=new qr(1,1),Ch=new Fr,Rh=new Qs,Ph=new Hr,uh=[],hh=[],dh=new Float32Array(16),fh=new Float32Array(9),ph=new Float32Array(4);function hr(n,e,t){let i=n[0];if(i<=0||i>0)return n;let r=e*t,s=uh[r];if(s===void 0&&(s=new Float32Array(r),uh[r]=s),e!==0){i.toArray(s,0);for(let o=1,l=0;o!==e;++o)l+=t,n[o].toArray(s,l)}return s}function bt(n,e){if(n.length!==e.length)return!1;for(let t=0,i=n.length;t<i;t++)if(n[t]!==e[t])return!1;return!0}function St(n,e){for(let t=0,i=e.length;t<i;t++)n[t]=e[t]}function pa(n,e){let t=hh[e];t===void 0&&(t=new Int32Array(e),hh[e]=t);for(let i=0;i!==e;++i)t[i]=n.allocateTextureUnit();return t}function Dg(n,e){let t=this.cache;t[0]!==e&&(n.uniform1f(this.addr,e),t[0]=e)}function Ng(n,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y)&&(n.uniform2f(this.addr,e.x,e.y),t[0]=e.x,t[1]=e.y);else{if(bt(t,e))return;n.uniform2fv(this.addr,e),St(t,e)}}function Ug(n,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z)&&(n.uniform3f(this.addr,e.x,e.y,e.z),t[0]=e.x,t[1]=e.y,t[2]=e.z);else if(e.r!==void 0)(t[0]!==e.r||t[1]!==e.g||t[2]!==e.b)&&(n.uniform3f(this.addr,e.r,e.g,e.b),t[0]=e.r,t[1]=e.g,t[2]=e.b);else{if(bt(t,e))return;n.uniform3fv(this.addr,e),St(t,e)}}function Fg(n,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z||t[3]!==e.w)&&(n.uniform4f(this.addr,e.x,e.y,e.z,e.w),t[0]=e.x,t[1]=e.y,t[2]=e.z,t[3]=e.w);else{if(bt(t,e))return;n.uniform4fv(this.addr,e),St(t,e)}}function Og(n,e){let t=this.cache,i=e.elements;if(i===void 0){if(bt(t,e))return;n.uniformMatrix2fv(this.addr,!1,e),St(t,e)}else{if(bt(t,i))return;ph.set(i),n.uniformMatrix2fv(this.addr,!1,ph),St(t,i)}}function kg(n,e){let t=this.cache,i=e.elements;if(i===void 0){if(bt(t,e))return;n.uniformMatrix3fv(this.addr,!1,e),St(t,e)}else{if(bt(t,i))return;fh.set(i),n.uniformMatrix3fv(this.addr,!1,fh),St(t,i)}}function Bg(n,e){let t=this.cache,i=e.elements;if(i===void 0){if(bt(t,e))return;n.uniformMatrix4fv(this.addr,!1,e),St(t,e)}else{if(bt(t,i))return;dh.set(i),n.uniformMatrix4fv(this.addr,!1,dh),St(t,i)}}function zg(n,e){let t=this.cache;t[0]!==e&&(n.uniform1i(this.addr,e),t[0]=e)}function Vg(n,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y)&&(n.uniform2i(this.addr,e.x,e.y),t[0]=e.x,t[1]=e.y);else{if(bt(t,e))return;n.uniform2iv(this.addr,e),St(t,e)}}function Hg(n,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z)&&(n.uniform3i(this.addr,e.x,e.y,e.z),t[0]=e.x,t[1]=e.y,t[2]=e.z);else{if(bt(t,e))return;n.uniform3iv(this.addr,e),St(t,e)}}function Gg(n,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z||t[3]!==e.w)&&(n.uniform4i(this.addr,e.x,e.y,e.z,e.w),t[0]=e.x,t[1]=e.y,t[2]=e.z,t[3]=e.w);else{if(bt(t,e))return;n.uniform4iv(this.addr,e),St(t,e)}}function Wg(n,e){let t=this.cache;t[0]!==e&&(n.uniform1ui(this.addr,e),t[0]=e)}function jg(n,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y)&&(n.uniform2ui(this.addr,e.x,e.y),t[0]=e.x,t[1]=e.y);else{if(bt(t,e))return;n.uniform2uiv(this.addr,e),St(t,e)}}function qg(n,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z)&&(n.uniform3ui(this.addr,e.x,e.y,e.z),t[0]=e.x,t[1]=e.y,t[2]=e.z);else{if(bt(t,e))return;n.uniform3uiv(this.addr,e),St(t,e)}}function Xg(n,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z||t[3]!==e.w)&&(n.uniform4ui(this.addr,e.x,e.y,e.z,e.w),t[0]=e.x,t[1]=e.y,t[2]=e.z,t[3]=e.w);else{if(bt(t,e))return;n.uniform4uiv(this.addr,e),St(t,e)}}function Yg(n,e,t){let i=this.cache,r=t.allocateTextureUnit();i[0]!==r&&(n.uniform1i(this.addr,r),i[0]=r);let s;this.type===n.SAMPLER_2D_SHADOW?(ch.compareFunction=Rl,s=ch):s=Ah,t.setTexture2D(e||s,r)}function Kg(n,e,t){let i=this.cache,r=t.allocateTextureUnit();i[0]!==r&&(n.uniform1i(this.addr,r),i[0]=r),t.setTexture3D(e||Rh,r)}function Zg(n,e,t){let i=this.cache,r=t.allocateTextureUnit();i[0]!==r&&(n.uniform1i(this.addr,r),i[0]=r),t.setTextureCube(e||Ph,r)}function Jg(n,e,t){let i=this.cache,r=t.allocateTextureUnit();i[0]!==r&&(n.uniform1i(this.addr,r),i[0]=r),t.setTexture2DArray(e||Ch,r)}function $g(n){switch(n){case 5126:return Dg;case 35664:return Ng;case 35665:return Ug;case 35666:return Fg;case 35674:return Og;case 35675:return kg;case 35676:return Bg;case 5124:case 35670:return zg;case 35667:case 35671:return Vg;case 35668:case 35672:return Hg;case 35669:case 35673:return Gg;case 5125:return Wg;case 36294:return jg;case 36295:return qg;case 36296:return Xg;case 35678:case 36198:case 36298:case 36306:case 35682:return Yg;case 35679:case 36299:case 36307:return Kg;case 35680:case 36300:case 36308:case 36293:return Zg;case 36289:case 36303:case 36311:case 36292:return Jg}}function Qg(n,e){n.uniform1fv(this.addr,e)}function e0(n,e){let t=hr(e,this.size,2);n.uniform2fv(this.addr,t)}function t0(n,e){let t=hr(e,this.size,3);n.uniform3fv(this.addr,t)}function n0(n,e){let t=hr(e,this.size,4);n.uniform4fv(this.addr,t)}function i0(n,e){let t=hr(e,this.size,4);n.uniformMatrix2fv(this.addr,!1,t)}function r0(n,e){let t=hr(e,this.size,9);n.uniformMatrix3fv(this.addr,!1,t)}function s0(n,e){let t=hr(e,this.size,16);n.uniformMatrix4fv(this.addr,!1,t)}function o0(n,e){n.uniform1iv(this.addr,e)}function a0(n,e){n.uniform2iv(this.addr,e)}function l0(n,e){n.uniform3iv(this.addr,e)}function c0(n,e){n.uniform4iv(this.addr,e)}function u0(n,e){n.uniform1uiv(this.addr,e)}function h0(n,e){n.uniform2uiv(this.addr,e)}function d0(n,e){n.uniform3uiv(this.addr,e)}function f0(n,e){n.uniform4uiv(this.addr,e)}function p0(n,e,t){let i=this.cache,r=e.length,s=pa(t,r);bt(i,s)||(n.uniform1iv(this.addr,s),St(i,s));for(let o=0;o!==r;++o)t.setTexture2D(e[o]||Ah,s[o])}function m0(n,e,t){let i=this.cache,r=e.length,s=pa(t,r);bt(i,s)||(n.uniform1iv(this.addr,s),St(i,s));for(let o=0;o!==r;++o)t.setTexture3D(e[o]||Rh,s[o])}function g0(n,e,t){let i=this.cache,r=e.length,s=pa(t,r);bt(i,s)||(n.uniform1iv(this.addr,s),St(i,s));for(let o=0;o!==r;++o)t.setTextureCube(e[o]||Ph,s[o])}function v0(n,e,t){let i=this.cache,r=e.length,s=pa(t,r);bt(i,s)||(n.uniform1iv(this.addr,s),St(i,s));for(let o=0;o!==r;++o)t.setTexture2DArray(e[o]||Ch,s[o])}function y0(n){switch(n){case 5126:return Qg;case 35664:return e0;case 35665:return t0;case 35666:return n0;case 35674:return i0;case 35675:return r0;case 35676:return s0;case 5124:case 35670:return o0;case 35667:case 35671:return a0;case 35668:case 35672:return l0;case 35669:case 35673:return c0;case 5125:return u0;case 36294:return h0;case 36295:return d0;case 36296:return f0;case 35678:case 36198:case 36298:case 36306:case 35682:return p0;case 35679:case 36299:case 36307:return m0;case 35680:case 36300:case 36308:case 36293:return g0;case 36289:case 36303:case 36311:case 36292:return v0}}var Hl=class{constructor(e,t,i){this.id=e,this.addr=i,this.cache=[],this.type=t.type,this.setValue=$g(t.type)}},Gl=class{constructor(e,t,i){this.id=e,this.addr=i,this.cache=[],this.type=t.type,this.size=t.size,this.setValue=y0(t.type)}},Wl=class{constructor(e){this.id=e,this.seq=[],this.map={}}setValue(e,t,i){let r=this.seq;for(let s=0,o=r.length;s!==o;++s){let l=r[s];l.setValue(e,t[l.id],i)}}},Vl=/(\w+)(\])?(\[|\.)?/g;function mh(n,e){n.seq.push(e),n.map[e.id]=e}function _0(n,e,t){let i=n.name,r=i.length;for(Vl.lastIndex=0;;){let s=Vl.exec(i),o=Vl.lastIndex,l=s[1],a=s[2]==="]",c=s[3];if(a&&(l=l|0),c===void 0||c==="["&&o+2===r){mh(t,c===void 0?new Hl(l,n,e):new Gl(l,n,e));break}else{let u=t.map[l];u===void 0&&(u=new Wl(l),mh(t,u)),t=u}}}var ur=class{constructor(e,t){this.seq=[],this.map={};let i=e.getProgramParameter(t,e.ACTIVE_UNIFORMS);for(let r=0;r<i;++r){let s=e.getActiveUniform(t,r),o=e.getUniformLocation(t,s.name);_0(s,o,this)}}setValue(e,t,i,r){let s=this.map[t];s!==void 0&&s.setValue(e,i,r)}setOptional(e,t,i){let r=t[i];r!==void 0&&this.setValue(e,i,r)}static upload(e,t,i,r){for(let s=0,o=t.length;s!==o;++s){let l=t[s],a=i[l.id];a.needsUpdate!==!1&&l.setValue(e,a.value,r)}}static seqWithValue(e,t){let i=[];for(let r=0,s=e.length;r!==s;++r){let o=e[r];o.id in t&&i.push(o)}return i}};function gh(n,e,t){let i=n.createShader(e);return n.shaderSource(i,t),n.compileShader(i),i}var x0=37297,b0=0;function S0(n,e){let t=n.split(`
`),i=[],r=Math.max(e-6,0),s=Math.min(e+6,t.length);for(let o=r;o<s;o++){let l=o+1;i.push(`${l===e?">":" "} ${l}: ${t[o]}`)}return i.join(`
`)}var vh=new He;function M0(n){Ke._getMatrix(vh,Ke.workingColorSpace,n);let e=`mat3( ${vh.elements.map(t=>t.toFixed(4))} )`;switch(Ke.getTransfer(n)){case Dr:return[e,"LinearTransferOETF"];case tt:return[e,"sRGBTransferOETF"];default:return console.warn("THREE.WebGLProgram: Unsupported color space: ",n),[e,"LinearTransferOETF"]}}function yh(n,e,t){let i=n.getShaderParameter(e,n.COMPILE_STATUS),s=(n.getShaderInfoLog(e)||"").trim();if(i&&s==="")return"";let o=/ERROR: 0:(\d+)/.exec(s);if(o){let l=parseInt(o[1]);return t.toUpperCase()+`

`+s+`

`+S0(n.getShaderSource(e),l)}else return s}function w0(n,e){let t=M0(e);return[`vec4 ${n}( vec4 value ) {`,`	return ${t[1]}( vec4( value.rgb * ${t[0]}, value.a ) );`,"}"].join(`
`)}function E0(n,e){let t;switch(e){case Du:t="Linear";break;case Nu:t="Reinhard";break;case Uu:t="Cineon";break;case Fu:t="ACESFilmic";break;case ku:t="AgX";break;case Bu:t="Neutral";break;case Ou:t="Custom";break;default:console.warn("THREE.WebGLProgram: Unsupported toneMapping:",e),t="Linear"}return"vec3 "+n+"( vec3 color ) { return "+t+"ToneMapping( color ); }"}var ha=new H;function T0(){Ke.getLuminanceCoefficients(ha);let n=ha.x.toFixed(4),e=ha.y.toFixed(4),t=ha.z.toFixed(4);return["float luminance( const in vec3 rgb ) {",`	const vec3 weights = vec3( ${n}, ${e}, ${t} );`,"	return dot( weights, rgb );","}"].join(`
`)}function A0(n){return[n.extensionClipCullDistance?"#extension GL_ANGLE_clip_cull_distance : require":"",n.extensionMultiDraw?"#extension GL_ANGLE_multi_draw : require":""].filter(is).join(`
`)}function C0(n){let e=[];for(let t in n){let i=n[t];i!==!1&&e.push("#define "+t+" "+i)}return e.join(`
`)}function R0(n,e){let t={},i=n.getProgramParameter(e,n.ACTIVE_ATTRIBUTES);for(let r=0;r<i;r++){let s=n.getActiveAttrib(e,r),o=s.name,l=1;s.type===n.FLOAT_MAT2&&(l=2),s.type===n.FLOAT_MAT3&&(l=3),s.type===n.FLOAT_MAT4&&(l=4),t[o]={type:s.type,location:n.getAttribLocation(e,o),locationSize:l}}return t}function is(n){return n!==""}function _h(n,e){let t=e.numSpotLightShadows+e.numSpotLightMaps-e.numSpotLightShadowsWithMaps;return n.replace(/NUM_DIR_LIGHTS/g,e.numDirLights).replace(/NUM_SPOT_LIGHTS/g,e.numSpotLights).replace(/NUM_SPOT_LIGHT_MAPS/g,e.numSpotLightMaps).replace(/NUM_SPOT_LIGHT_COORDS/g,t).replace(/NUM_RECT_AREA_LIGHTS/g,e.numRectAreaLights).replace(/NUM_POINT_LIGHTS/g,e.numPointLights).replace(/NUM_HEMI_LIGHTS/g,e.numHemiLights).replace(/NUM_DIR_LIGHT_SHADOWS/g,e.numDirLightShadows).replace(/NUM_SPOT_LIGHT_SHADOWS_WITH_MAPS/g,e.numSpotLightShadowsWithMaps).replace(/NUM_SPOT_LIGHT_SHADOWS/g,e.numSpotLightShadows).replace(/NUM_POINT_LIGHT_SHADOWS/g,e.numPointLightShadows)}function xh(n,e){return n.replace(/NUM_CLIPPING_PLANES/g,e.numClippingPlanes).replace(/UNION_CLIPPING_PLANES/g,e.numClippingPlanes-e.numClipIntersection)}var P0=/^[ \t]*#include +<([\w\d./]+)>/gm;function jl(n){return n.replace(P0,L0)}var I0=new Map;function L0(n,e){let t=je[e];if(t===void 0){let i=I0.get(e);if(i!==void 0)t=je[i],console.warn('THREE.WebGLRenderer: Shader chunk "%s" has been deprecated. Use "%s" instead.',e,i);else throw new Error("Can not resolve #include <"+e+">")}return jl(t)}var D0=/#pragma unroll_loop_start\s+for\s*\(\s*int\s+i\s*=\s*(\d+)\s*;\s*i\s*<\s*(\d+)\s*;\s*i\s*\+\+\s*\)\s*{([\s\S]+?)}\s+#pragma unroll_loop_end/g;function bh(n){return n.replace(D0,N0)}function N0(n,e,t,i){let r="";for(let s=parseInt(e);s<parseInt(t);s++)r+=i.replace(/\[\s*i\s*\]/g,"[ "+s+" ]").replace(/UNROLLED_LOOP_INDEX/g,s);return r}function Sh(n){let e=`precision ${n.precision} float;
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
#define LOW_PRECISION`),e}function U0(n){let e="SHADOWMAP_TYPE_BASIC";return n.shadowMapType===gl?e="SHADOWMAP_TYPE_PCF":n.shadowMapType===du?e="SHADOWMAP_TYPE_PCF_SOFT":n.shadowMapType===gn&&(e="SHADOWMAP_TYPE_VSM"),e}function F0(n){let e="ENVMAP_TYPE_CUBE";if(n.envMap)switch(n.envMapMode){case Mi:case wi:e="ENVMAP_TYPE_CUBE";break;case Zr:e="ENVMAP_TYPE_CUBE_UV";break}return e}function O0(n){let e="ENVMAP_MODE_REFLECTION";if(n.envMap)switch(n.envMapMode){case wi:e="ENVMAP_MODE_REFRACTION";break}return e}function k0(n){let e="ENVMAP_BLENDING_NONE";if(n.envMap)switch(n.combine){case _l:e="ENVMAP_BLENDING_MULTIPLY";break;case Iu:e="ENVMAP_BLENDING_MIX";break;case Lu:e="ENVMAP_BLENDING_ADD";break}return e}function B0(n){let e=n.envMapCubeUVHeight;if(e===null)return null;let t=Math.log2(e)-2,i=1/e;return{texelWidth:1/(3*Math.max(Math.pow(2,t),112)),texelHeight:i,maxMip:t}}function z0(n,e,t,i){let r=n.getContext(),s=t.defines,o=t.vertexShader,l=t.fragmentShader,a=U0(t),c=F0(t),h=O0(t),u=k0(t),f=B0(t),m=A0(t),g=C0(s),v=r.createProgram(),p,d,y=t.glslVersion?"#version "+t.glslVersion+`
`:"";t.isRawShaderMaterial?(p=["#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,g].filter(is).join(`
`),p.length>0&&(p+=`
`),d=["#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,g].filter(is).join(`
`),d.length>0&&(d+=`
`)):(p=[Sh(t),"#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,g,t.extensionClipCullDistance?"#define USE_CLIP_DISTANCE":"",t.batching?"#define USE_BATCHING":"",t.batchingColor?"#define USE_BATCHING_COLOR":"",t.instancing?"#define USE_INSTANCING":"",t.instancingColor?"#define USE_INSTANCING_COLOR":"",t.instancingMorph?"#define USE_INSTANCING_MORPH":"",t.useFog&&t.fog?"#define USE_FOG":"",t.useFog&&t.fogExp2?"#define FOG_EXP2":"",t.map?"#define USE_MAP":"",t.envMap?"#define USE_ENVMAP":"",t.envMap?"#define "+h:"",t.lightMap?"#define USE_LIGHTMAP":"",t.aoMap?"#define USE_AOMAP":"",t.bumpMap?"#define USE_BUMPMAP":"",t.normalMap?"#define USE_NORMALMAP":"",t.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",t.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",t.displacementMap?"#define USE_DISPLACEMENTMAP":"",t.emissiveMap?"#define USE_EMISSIVEMAP":"",t.anisotropy?"#define USE_ANISOTROPY":"",t.anisotropyMap?"#define USE_ANISOTROPYMAP":"",t.clearcoatMap?"#define USE_CLEARCOATMAP":"",t.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",t.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",t.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",t.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",t.specularMap?"#define USE_SPECULARMAP":"",t.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",t.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",t.roughnessMap?"#define USE_ROUGHNESSMAP":"",t.metalnessMap?"#define USE_METALNESSMAP":"",t.alphaMap?"#define USE_ALPHAMAP":"",t.alphaHash?"#define USE_ALPHAHASH":"",t.transmission?"#define USE_TRANSMISSION":"",t.transmissionMap?"#define USE_TRANSMISSIONMAP":"",t.thicknessMap?"#define USE_THICKNESSMAP":"",t.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",t.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",t.mapUv?"#define MAP_UV "+t.mapUv:"",t.alphaMapUv?"#define ALPHAMAP_UV "+t.alphaMapUv:"",t.lightMapUv?"#define LIGHTMAP_UV "+t.lightMapUv:"",t.aoMapUv?"#define AOMAP_UV "+t.aoMapUv:"",t.emissiveMapUv?"#define EMISSIVEMAP_UV "+t.emissiveMapUv:"",t.bumpMapUv?"#define BUMPMAP_UV "+t.bumpMapUv:"",t.normalMapUv?"#define NORMALMAP_UV "+t.normalMapUv:"",t.displacementMapUv?"#define DISPLACEMENTMAP_UV "+t.displacementMapUv:"",t.metalnessMapUv?"#define METALNESSMAP_UV "+t.metalnessMapUv:"",t.roughnessMapUv?"#define ROUGHNESSMAP_UV "+t.roughnessMapUv:"",t.anisotropyMapUv?"#define ANISOTROPYMAP_UV "+t.anisotropyMapUv:"",t.clearcoatMapUv?"#define CLEARCOATMAP_UV "+t.clearcoatMapUv:"",t.clearcoatNormalMapUv?"#define CLEARCOAT_NORMALMAP_UV "+t.clearcoatNormalMapUv:"",t.clearcoatRoughnessMapUv?"#define CLEARCOAT_ROUGHNESSMAP_UV "+t.clearcoatRoughnessMapUv:"",t.iridescenceMapUv?"#define IRIDESCENCEMAP_UV "+t.iridescenceMapUv:"",t.iridescenceThicknessMapUv?"#define IRIDESCENCE_THICKNESSMAP_UV "+t.iridescenceThicknessMapUv:"",t.sheenColorMapUv?"#define SHEEN_COLORMAP_UV "+t.sheenColorMapUv:"",t.sheenRoughnessMapUv?"#define SHEEN_ROUGHNESSMAP_UV "+t.sheenRoughnessMapUv:"",t.specularMapUv?"#define SPECULARMAP_UV "+t.specularMapUv:"",t.specularColorMapUv?"#define SPECULAR_COLORMAP_UV "+t.specularColorMapUv:"",t.specularIntensityMapUv?"#define SPECULAR_INTENSITYMAP_UV "+t.specularIntensityMapUv:"",t.transmissionMapUv?"#define TRANSMISSIONMAP_UV "+t.transmissionMapUv:"",t.thicknessMapUv?"#define THICKNESSMAP_UV "+t.thicknessMapUv:"",t.vertexTangents&&t.flatShading===!1?"#define USE_TANGENT":"",t.vertexColors?"#define USE_COLOR":"",t.vertexAlphas?"#define USE_COLOR_ALPHA":"",t.vertexUv1s?"#define USE_UV1":"",t.vertexUv2s?"#define USE_UV2":"",t.vertexUv3s?"#define USE_UV3":"",t.pointsUvs?"#define USE_POINTS_UV":"",t.flatShading?"#define FLAT_SHADED":"",t.skinning?"#define USE_SKINNING":"",t.morphTargets?"#define USE_MORPHTARGETS":"",t.morphNormals&&t.flatShading===!1?"#define USE_MORPHNORMALS":"",t.morphColors?"#define USE_MORPHCOLORS":"",t.morphTargetsCount>0?"#define MORPHTARGETS_TEXTURE_STRIDE "+t.morphTextureStride:"",t.morphTargetsCount>0?"#define MORPHTARGETS_COUNT "+t.morphTargetsCount:"",t.doubleSided?"#define DOUBLE_SIDED":"",t.flipSided?"#define FLIP_SIDED":"",t.shadowMapEnabled?"#define USE_SHADOWMAP":"",t.shadowMapEnabled?"#define "+a:"",t.sizeAttenuation?"#define USE_SIZEATTENUATION":"",t.numLightProbes>0?"#define USE_LIGHT_PROBES":"",t.logarithmicDepthBuffer?"#define USE_LOGARITHMIC_DEPTH_BUFFER":"",t.reversedDepthBuffer?"#define USE_REVERSED_DEPTH_BUFFER":"","uniform mat4 modelMatrix;","uniform mat4 modelViewMatrix;","uniform mat4 projectionMatrix;","uniform mat4 viewMatrix;","uniform mat3 normalMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;","#ifdef USE_INSTANCING","	attribute mat4 instanceMatrix;","#endif","#ifdef USE_INSTANCING_COLOR","	attribute vec3 instanceColor;","#endif","#ifdef USE_INSTANCING_MORPH","	uniform sampler2D morphTexture;","#endif","attribute vec3 position;","attribute vec3 normal;","attribute vec2 uv;","#ifdef USE_UV1","	attribute vec2 uv1;","#endif","#ifdef USE_UV2","	attribute vec2 uv2;","#endif","#ifdef USE_UV3","	attribute vec2 uv3;","#endif","#ifdef USE_TANGENT","	attribute vec4 tangent;","#endif","#if defined( USE_COLOR_ALPHA )","	attribute vec4 color;","#elif defined( USE_COLOR )","	attribute vec3 color;","#endif","#ifdef USE_SKINNING","	attribute vec4 skinIndex;","	attribute vec4 skinWeight;","#endif",`
`].filter(is).join(`
`),d=[Sh(t),"#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,g,t.useFog&&t.fog?"#define USE_FOG":"",t.useFog&&t.fogExp2?"#define FOG_EXP2":"",t.alphaToCoverage?"#define ALPHA_TO_COVERAGE":"",t.map?"#define USE_MAP":"",t.matcap?"#define USE_MATCAP":"",t.envMap?"#define USE_ENVMAP":"",t.envMap?"#define "+c:"",t.envMap?"#define "+h:"",t.envMap?"#define "+u:"",f?"#define CUBEUV_TEXEL_WIDTH "+f.texelWidth:"",f?"#define CUBEUV_TEXEL_HEIGHT "+f.texelHeight:"",f?"#define CUBEUV_MAX_MIP "+f.maxMip+".0":"",t.lightMap?"#define USE_LIGHTMAP":"",t.aoMap?"#define USE_AOMAP":"",t.bumpMap?"#define USE_BUMPMAP":"",t.normalMap?"#define USE_NORMALMAP":"",t.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",t.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",t.emissiveMap?"#define USE_EMISSIVEMAP":"",t.anisotropy?"#define USE_ANISOTROPY":"",t.anisotropyMap?"#define USE_ANISOTROPYMAP":"",t.clearcoat?"#define USE_CLEARCOAT":"",t.clearcoatMap?"#define USE_CLEARCOATMAP":"",t.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",t.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",t.dispersion?"#define USE_DISPERSION":"",t.iridescence?"#define USE_IRIDESCENCE":"",t.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",t.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",t.specularMap?"#define USE_SPECULARMAP":"",t.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",t.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",t.roughnessMap?"#define USE_ROUGHNESSMAP":"",t.metalnessMap?"#define USE_METALNESSMAP":"",t.alphaMap?"#define USE_ALPHAMAP":"",t.alphaTest?"#define USE_ALPHATEST":"",t.alphaHash?"#define USE_ALPHAHASH":"",t.sheen?"#define USE_SHEEN":"",t.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",t.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",t.transmission?"#define USE_TRANSMISSION":"",t.transmissionMap?"#define USE_TRANSMISSIONMAP":"",t.thicknessMap?"#define USE_THICKNESSMAP":"",t.vertexTangents&&t.flatShading===!1?"#define USE_TANGENT":"",t.vertexColors||t.instancingColor||t.batchingColor?"#define USE_COLOR":"",t.vertexAlphas?"#define USE_COLOR_ALPHA":"",t.vertexUv1s?"#define USE_UV1":"",t.vertexUv2s?"#define USE_UV2":"",t.vertexUv3s?"#define USE_UV3":"",t.pointsUvs?"#define USE_POINTS_UV":"",t.gradientMap?"#define USE_GRADIENTMAP":"",t.flatShading?"#define FLAT_SHADED":"",t.doubleSided?"#define DOUBLE_SIDED":"",t.flipSided?"#define FLIP_SIDED":"",t.shadowMapEnabled?"#define USE_SHADOWMAP":"",t.shadowMapEnabled?"#define "+a:"",t.premultipliedAlpha?"#define PREMULTIPLIED_ALPHA":"",t.numLightProbes>0?"#define USE_LIGHT_PROBES":"",t.decodeVideoTexture?"#define DECODE_VIDEO_TEXTURE":"",t.decodeVideoTextureEmissive?"#define DECODE_VIDEO_TEXTURE_EMISSIVE":"",t.logarithmicDepthBuffer?"#define USE_LOGARITHMIC_DEPTH_BUFFER":"",t.reversedDepthBuffer?"#define USE_REVERSED_DEPTH_BUFFER":"","uniform mat4 viewMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;",t.toneMapping!==Fn?"#define TONE_MAPPING":"",t.toneMapping!==Fn?je.tonemapping_pars_fragment:"",t.toneMapping!==Fn?E0("toneMapping",t.toneMapping):"",t.dithering?"#define DITHERING":"",t.opaque?"#define OPAQUE":"",je.colorspace_pars_fragment,w0("linearToOutputTexel",t.outputColorSpace),T0(),t.useDepthPacking?"#define DEPTH_PACKING "+t.depthPacking:"",`
`].filter(is).join(`
`)),o=jl(o),o=_h(o,t),o=xh(o,t),l=jl(l),l=_h(l,t),l=xh(l,t),o=bh(o),l=bh(l),t.isRawShaderMaterial!==!0&&(y=`#version 300 es
`,p=[m,"#define attribute in","#define varying out","#define texture2D texture"].join(`
`)+`
`+p,d=["#define varying in",t.glslVersion===Pl?"":"layout(location = 0) out highp vec4 pc_fragColor;",t.glslVersion===Pl?"":"#define gl_FragColor pc_fragColor","#define gl_FragDepthEXT gl_FragDepth","#define texture2D texture","#define textureCube texture","#define texture2DProj textureProj","#define texture2DLodEXT textureLod","#define texture2DProjLodEXT textureProjLod","#define textureCubeLodEXT textureLod","#define texture2DGradEXT textureGrad","#define texture2DProjGradEXT textureProjGrad","#define textureCubeGradEXT textureGrad"].join(`
`)+`
`+d);let M=y+p+o,_=y+d+l,E=gh(r,r.VERTEX_SHADER,M),T=gh(r,r.FRAGMENT_SHADER,_);r.attachShader(v,E),r.attachShader(v,T),t.index0AttributeName!==void 0?r.bindAttribLocation(v,0,t.index0AttributeName):t.morphTargets===!0&&r.bindAttribLocation(v,0,"position"),r.linkProgram(v);function A(I){if(n.debug.checkShaderErrors){let O=r.getProgramInfoLog(v)||"",k=r.getShaderInfoLog(E)||"",z=r.getShaderInfoLog(T)||"",B=O.trim(),q=k.trim(),ee=z.trim(),W=!0,ie=!0;if(r.getProgramParameter(v,r.LINK_STATUS)===!1)if(W=!1,typeof n.debug.onShaderError=="function")n.debug.onShaderError(r,v,E,T);else{let pe=yh(r,E,"vertex"),X=yh(r,T,"fragment");console.error("THREE.WebGLProgram: Shader Error "+r.getError()+" - VALIDATE_STATUS "+r.getProgramParameter(v,r.VALIDATE_STATUS)+`

Material Name: `+I.name+`
Material Type: `+I.type+`

Program Info Log: `+B+`
`+pe+`
`+X)}else B!==""?console.warn("THREE.WebGLProgram: Program Info Log:",B):(q===""||ee==="")&&(ie=!1);ie&&(I.diagnostics={runnable:W,programLog:B,vertexShader:{log:q,prefix:p},fragmentShader:{log:ee,prefix:d}})}r.deleteShader(E),r.deleteShader(T),P=new ur(r,v),b=R0(r,v)}let P;this.getUniforms=function(){return P===void 0&&A(this),P};let b;this.getAttributes=function(){return b===void 0&&A(this),b};let S=t.rendererExtensionParallelShaderCompile===!1;return this.isReady=function(){return S===!1&&(S=r.getProgramParameter(v,x0)),S},this.destroy=function(){i.releaseStatesOfProgram(this),r.deleteProgram(v),this.program=void 0},this.type=t.shaderType,this.name=t.shaderName,this.id=b0++,this.cacheKey=e,this.usedTimes=1,this.program=v,this.vertexShader=E,this.fragmentShader=T,this}var V0=0,ql=class{constructor(){this.shaderCache=new Map,this.materialCache=new Map}update(e){let t=e.vertexShader,i=e.fragmentShader,r=this._getShaderStage(t),s=this._getShaderStage(i),o=this._getShaderCacheForMaterial(e);return o.has(r)===!1&&(o.add(r),r.usedTimes++),o.has(s)===!1&&(o.add(s),s.usedTimes++),this}remove(e){let t=this.materialCache.get(e);for(let i of t)i.usedTimes--,i.usedTimes===0&&this.shaderCache.delete(i.code);return this.materialCache.delete(e),this}getVertexShaderID(e){return this._getShaderStage(e.vertexShader).id}getFragmentShaderID(e){return this._getShaderStage(e.fragmentShader).id}dispose(){this.shaderCache.clear(),this.materialCache.clear()}_getShaderCacheForMaterial(e){let t=this.materialCache,i=t.get(e);return i===void 0&&(i=new Set,t.set(e,i)),i}_getShaderStage(e){let t=this.shaderCache,i=t.get(e);return i===void 0&&(i=new Xl(e),t.set(e,i)),i}},Xl=class{constructor(e){this.id=V0++,this.code=e,this.usedTimes=0}};function H0(n,e,t,i,r,s,o){let l=new kr,a=new ql,c=new Set,h=[],u=r.logarithmicDepthBuffer,f=r.vertexTextures,m=r.precision,g={MeshDepthMaterial:"depth",MeshDistanceMaterial:"distanceRGBA",MeshNormalMaterial:"normal",MeshBasicMaterial:"basic",MeshLambertMaterial:"lambert",MeshPhongMaterial:"phong",MeshToonMaterial:"toon",MeshStandardMaterial:"physical",MeshPhysicalMaterial:"physical",MeshMatcapMaterial:"matcap",LineBasicMaterial:"basic",LineDashedMaterial:"dashed",PointsMaterial:"points",ShadowMaterial:"shadow",SpriteMaterial:"sprite"};function v(b){return c.add(b),b===0?"uv":`uv${b}`}function p(b,S,I,O,k){let z=O.fog,B=k.geometry,q=b.isMeshStandardMaterial?O.environment:null,ee=(b.isMeshStandardMaterial?t:e).get(b.envMap||q),W=ee&&ee.mapping===Zr?ee.image.height:null,ie=g[b.type];b.precision!==null&&(m=r.getMaxPrecision(b.precision),m!==b.precision&&console.warn("THREE.WebGLProgram.getParameters:",b.precision,"not supported, using",m,"instead."));let pe=B.morphAttributes.position||B.morphAttributes.normal||B.morphAttributes.color,X=pe!==void 0?pe.length:0,ae=0;B.morphAttributes.position!==void 0&&(ae=1),B.morphAttributes.normal!==void 0&&(ae=2),B.morphAttributes.color!==void 0&&(ae=3);let de,ue,he,V;if(ie){let Je=_n[ie];de=Je.vertexShader,ue=Je.fragmentShader}else de=b.vertexShader,ue=b.fragmentShader,a.update(b),he=a.getVertexShaderID(b),V=a.getFragmentShaderID(b);let Y=n.getRenderTarget(),re=n.state.buffers.depth.getReversed(),we=k.isInstancedMesh===!0,be=k.isBatchedMesh===!0,ke=!!b.map,it=!!b.matcap,R=!!ee,Fe=!!b.aoMap,Ce=!!b.lightMap,Ie=!!b.bumpMap,L=!!b.normalMap,me=!!b.displacementMap,te=!!b.emissiveMap,De=!!b.metalnessMap,$e=!!b.roughnessMap,Qe=b.anisotropy>0,C=b.clearcoat>0,x=b.dispersion>0,F=b.iridescence>0,Z=b.sheen>0,ne=b.transmission>0,K=Qe&&!!b.anisotropyMap,Le=C&&!!b.clearcoatMap,fe=C&&!!b.clearcoatNormalMap,Ae=C&&!!b.clearcoatRoughnessMap,Re=F&&!!b.iridescenceMap,le=F&&!!b.iridescenceThicknessMap,xe=Z&&!!b.sheenColorMap,Be=Z&&!!b.sheenRoughnessMap,Pe=!!b.specularMap,ye=!!b.specularColorMap,Ge=!!b.specularIntensityMap,D=ne&&!!b.transmissionMap,ce=ne&&!!b.thicknessMap,ge=!!b.gradientMap,Me=!!b.alphaMap,se=b.alphaTest>0,Q=!!b.alphaHash,Te=!!b.extensions,Ve=Fn;b.toneMapped&&(Y===null||Y.isXRRenderTarget===!0)&&(Ve=n.toneMapping);let at={shaderID:ie,shaderType:b.type,shaderName:b.name,vertexShader:de,fragmentShader:ue,defines:b.defines,customVertexShaderID:he,customFragmentShaderID:V,isRawShaderMaterial:b.isRawShaderMaterial===!0,glslVersion:b.glslVersion,precision:m,batching:be,batchingColor:be&&k._colorsTexture!==null,instancing:we,instancingColor:we&&k.instanceColor!==null,instancingMorph:we&&k.morphTexture!==null,supportsVertexTextures:f,outputColorSpace:Y===null?n.outputColorSpace:Y.isXRRenderTarget===!0?Y.texture.colorSpace:_i,alphaToCoverage:!!b.alphaToCoverage,map:ke,matcap:it,envMap:R,envMapMode:R&&ee.mapping,envMapCubeUVHeight:W,aoMap:Fe,lightMap:Ce,bumpMap:Ie,normalMap:L,displacementMap:f&&me,emissiveMap:te,normalMapObjectSpace:L&&b.normalMapType===Wu,normalMapTangentSpace:L&&b.normalMapType===Gu,metalnessMap:De,roughnessMap:$e,anisotropy:Qe,anisotropyMap:K,clearcoat:C,clearcoatMap:Le,clearcoatNormalMap:fe,clearcoatRoughnessMap:Ae,dispersion:x,iridescence:F,iridescenceMap:Re,iridescenceThicknessMap:le,sheen:Z,sheenColorMap:xe,sheenRoughnessMap:Be,specularMap:Pe,specularColorMap:ye,specularIntensityMap:Ge,transmission:ne,transmissionMap:D,thicknessMap:ce,gradientMap:ge,opaque:b.transparent===!1&&b.blending===vi&&b.alphaToCoverage===!1,alphaMap:Me,alphaTest:se,alphaHash:Q,combine:b.combine,mapUv:ke&&v(b.map.channel),aoMapUv:Fe&&v(b.aoMap.channel),lightMapUv:Ce&&v(b.lightMap.channel),bumpMapUv:Ie&&v(b.bumpMap.channel),normalMapUv:L&&v(b.normalMap.channel),displacementMapUv:me&&v(b.displacementMap.channel),emissiveMapUv:te&&v(b.emissiveMap.channel),metalnessMapUv:De&&v(b.metalnessMap.channel),roughnessMapUv:$e&&v(b.roughnessMap.channel),anisotropyMapUv:K&&v(b.anisotropyMap.channel),clearcoatMapUv:Le&&v(b.clearcoatMap.channel),clearcoatNormalMapUv:fe&&v(b.clearcoatNormalMap.channel),clearcoatRoughnessMapUv:Ae&&v(b.clearcoatRoughnessMap.channel),iridescenceMapUv:Re&&v(b.iridescenceMap.channel),iridescenceThicknessMapUv:le&&v(b.iridescenceThicknessMap.channel),sheenColorMapUv:xe&&v(b.sheenColorMap.channel),sheenRoughnessMapUv:Be&&v(b.sheenRoughnessMap.channel),specularMapUv:Pe&&v(b.specularMap.channel),specularColorMapUv:ye&&v(b.specularColorMap.channel),specularIntensityMapUv:Ge&&v(b.specularIntensityMap.channel),transmissionMapUv:D&&v(b.transmissionMap.channel),thicknessMapUv:ce&&v(b.thicknessMap.channel),alphaMapUv:Me&&v(b.alphaMap.channel),vertexTangents:!!B.attributes.tangent&&(L||Qe),vertexColors:b.vertexColors,vertexAlphas:b.vertexColors===!0&&!!B.attributes.color&&B.attributes.color.itemSize===4,pointsUvs:k.isPoints===!0&&!!B.attributes.uv&&(ke||Me),fog:!!z,useFog:b.fog===!0,fogExp2:!!z&&z.isFogExp2,flatShading:b.flatShading===!0&&b.wireframe===!1,sizeAttenuation:b.sizeAttenuation===!0,logarithmicDepthBuffer:u,reversedDepthBuffer:re,skinning:k.isSkinnedMesh===!0,morphTargets:B.morphAttributes.position!==void 0,morphNormals:B.morphAttributes.normal!==void 0,morphColors:B.morphAttributes.color!==void 0,morphTargetsCount:X,morphTextureStride:ae,numDirLights:S.directional.length,numPointLights:S.point.length,numSpotLights:S.spot.length,numSpotLightMaps:S.spotLightMap.length,numRectAreaLights:S.rectArea.length,numHemiLights:S.hemi.length,numDirLightShadows:S.directionalShadowMap.length,numPointLightShadows:S.pointShadowMap.length,numSpotLightShadows:S.spotShadowMap.length,numSpotLightShadowsWithMaps:S.numSpotLightShadowsWithMaps,numLightProbes:S.numLightProbes,numClippingPlanes:o.numPlanes,numClipIntersection:o.numIntersection,dithering:b.dithering,shadowMapEnabled:n.shadowMap.enabled&&I.length>0,shadowMapType:n.shadowMap.type,toneMapping:Ve,decodeVideoTexture:ke&&b.map.isVideoTexture===!0&&Ke.getTransfer(b.map.colorSpace)===tt,decodeVideoTextureEmissive:te&&b.emissiveMap.isVideoTexture===!0&&Ke.getTransfer(b.emissiveMap.colorSpace)===tt,premultipliedAlpha:b.premultipliedAlpha,doubleSided:b.side===Qt,flipSided:b.side===Nt,useDepthPacking:b.depthPacking>=0,depthPacking:b.depthPacking||0,index0AttributeName:b.index0AttributeName,extensionClipCullDistance:Te&&b.extensions.clipCullDistance===!0&&i.has("WEBGL_clip_cull_distance"),extensionMultiDraw:(Te&&b.extensions.multiDraw===!0||be)&&i.has("WEBGL_multi_draw"),rendererExtensionParallelShaderCompile:i.has("KHR_parallel_shader_compile"),customProgramCacheKey:b.customProgramCacheKey()};return at.vertexUv1s=c.has(1),at.vertexUv2s=c.has(2),at.vertexUv3s=c.has(3),c.clear(),at}function d(b){let S=[];if(b.shaderID?S.push(b.shaderID):(S.push(b.customVertexShaderID),S.push(b.customFragmentShaderID)),b.defines!==void 0)for(let I in b.defines)S.push(I),S.push(b.defines[I]);return b.isRawShaderMaterial===!1&&(y(S,b),M(S,b),S.push(n.outputColorSpace)),S.push(b.customProgramCacheKey),S.join()}function y(b,S){b.push(S.precision),b.push(S.outputColorSpace),b.push(S.envMapMode),b.push(S.envMapCubeUVHeight),b.push(S.mapUv),b.push(S.alphaMapUv),b.push(S.lightMapUv),b.push(S.aoMapUv),b.push(S.bumpMapUv),b.push(S.normalMapUv),b.push(S.displacementMapUv),b.push(S.emissiveMapUv),b.push(S.metalnessMapUv),b.push(S.roughnessMapUv),b.push(S.anisotropyMapUv),b.push(S.clearcoatMapUv),b.push(S.clearcoatNormalMapUv),b.push(S.clearcoatRoughnessMapUv),b.push(S.iridescenceMapUv),b.push(S.iridescenceThicknessMapUv),b.push(S.sheenColorMapUv),b.push(S.sheenRoughnessMapUv),b.push(S.specularMapUv),b.push(S.specularColorMapUv),b.push(S.specularIntensityMapUv),b.push(S.transmissionMapUv),b.push(S.thicknessMapUv),b.push(S.combine),b.push(S.fogExp2),b.push(S.sizeAttenuation),b.push(S.morphTargetsCount),b.push(S.morphAttributeCount),b.push(S.numDirLights),b.push(S.numPointLights),b.push(S.numSpotLights),b.push(S.numSpotLightMaps),b.push(S.numHemiLights),b.push(S.numRectAreaLights),b.push(S.numDirLightShadows),b.push(S.numPointLightShadows),b.push(S.numSpotLightShadows),b.push(S.numSpotLightShadowsWithMaps),b.push(S.numLightProbes),b.push(S.shadowMapType),b.push(S.toneMapping),b.push(S.numClippingPlanes),b.push(S.numClipIntersection),b.push(S.depthPacking)}function M(b,S){l.disableAll(),S.supportsVertexTextures&&l.enable(0),S.instancing&&l.enable(1),S.instancingColor&&l.enable(2),S.instancingMorph&&l.enable(3),S.matcap&&l.enable(4),S.envMap&&l.enable(5),S.normalMapObjectSpace&&l.enable(6),S.normalMapTangentSpace&&l.enable(7),S.clearcoat&&l.enable(8),S.iridescence&&l.enable(9),S.alphaTest&&l.enable(10),S.vertexColors&&l.enable(11),S.vertexAlphas&&l.enable(12),S.vertexUv1s&&l.enable(13),S.vertexUv2s&&l.enable(14),S.vertexUv3s&&l.enable(15),S.vertexTangents&&l.enable(16),S.anisotropy&&l.enable(17),S.alphaHash&&l.enable(18),S.batching&&l.enable(19),S.dispersion&&l.enable(20),S.batchingColor&&l.enable(21),S.gradientMap&&l.enable(22),b.push(l.mask),l.disableAll(),S.fog&&l.enable(0),S.useFog&&l.enable(1),S.flatShading&&l.enable(2),S.logarithmicDepthBuffer&&l.enable(3),S.reversedDepthBuffer&&l.enable(4),S.skinning&&l.enable(5),S.morphTargets&&l.enable(6),S.morphNormals&&l.enable(7),S.morphColors&&l.enable(8),S.premultipliedAlpha&&l.enable(9),S.shadowMapEnabled&&l.enable(10),S.doubleSided&&l.enable(11),S.flipSided&&l.enable(12),S.useDepthPacking&&l.enable(13),S.dithering&&l.enable(14),S.transmission&&l.enable(15),S.sheen&&l.enable(16),S.opaque&&l.enable(17),S.pointsUvs&&l.enable(18),S.decodeVideoTexture&&l.enable(19),S.decodeVideoTextureEmissive&&l.enable(20),S.alphaToCoverage&&l.enable(21),b.push(l.mask)}function _(b){let S=g[b.type],I;if(S){let O=_n[S];I=th.clone(O.uniforms)}else I=b.uniforms;return I}function E(b,S){let I;for(let O=0,k=h.length;O<k;O++){let z=h[O];if(z.cacheKey===S){I=z,++I.usedTimes;break}}return I===void 0&&(I=new z0(n,S,b,s),h.push(I)),I}function T(b){if(--b.usedTimes===0){let S=h.indexOf(b);h[S]=h[h.length-1],h.pop(),b.destroy()}}function A(b){a.remove(b)}function P(){a.dispose()}return{getParameters:p,getProgramCacheKey:d,getUniforms:_,acquireProgram:E,releaseProgram:T,releaseShaderCache:A,programs:h,dispose:P}}function G0(){let n=new WeakMap;function e(o){return n.has(o)}function t(o){let l=n.get(o);return l===void 0&&(l={},n.set(o,l)),l}function i(o){n.delete(o)}function r(o,l,a){n.get(o)[l]=a}function s(){n=new WeakMap}return{has:e,get:t,remove:i,update:r,dispose:s}}function W0(n,e){return n.groupOrder!==e.groupOrder?n.groupOrder-e.groupOrder:n.renderOrder!==e.renderOrder?n.renderOrder-e.renderOrder:n.material.id!==e.material.id?n.material.id-e.material.id:n.z!==e.z?n.z-e.z:n.id-e.id}function Mh(n,e){return n.groupOrder!==e.groupOrder?n.groupOrder-e.groupOrder:n.renderOrder!==e.renderOrder?n.renderOrder-e.renderOrder:n.z!==e.z?e.z-n.z:n.id-e.id}function wh(){let n=[],e=0,t=[],i=[],r=[];function s(){e=0,t.length=0,i.length=0,r.length=0}function o(u,f,m,g,v,p){let d=n[e];return d===void 0?(d={id:u.id,object:u,geometry:f,material:m,groupOrder:g,renderOrder:u.renderOrder,z:v,group:p},n[e]=d):(d.id=u.id,d.object=u,d.geometry=f,d.material=m,d.groupOrder=g,d.renderOrder=u.renderOrder,d.z=v,d.group=p),e++,d}function l(u,f,m,g,v,p){let d=o(u,f,m,g,v,p);m.transmission>0?i.push(d):m.transparent===!0?r.push(d):t.push(d)}function a(u,f,m,g,v,p){let d=o(u,f,m,g,v,p);m.transmission>0?i.unshift(d):m.transparent===!0?r.unshift(d):t.unshift(d)}function c(u,f){t.length>1&&t.sort(u||W0),i.length>1&&i.sort(f||Mh),r.length>1&&r.sort(f||Mh)}function h(){for(let u=e,f=n.length;u<f;u++){let m=n[u];if(m.id===null)break;m.id=null,m.object=null,m.geometry=null,m.material=null,m.group=null}}return{opaque:t,transmissive:i,transparent:r,init:s,push:l,unshift:a,finish:h,sort:c}}function j0(){let n=new WeakMap;function e(i,r){let s=n.get(i),o;return s===void 0?(o=new wh,n.set(i,[o])):r>=s.length?(o=new wh,s.push(o)):o=s[r],o}function t(){n=new WeakMap}return{get:e,dispose:t}}function q0(){let n={};return{get:function(e){if(n[e.id]!==void 0)return n[e.id];let t;switch(e.type){case"DirectionalLight":t={direction:new H,color:new We};break;case"SpotLight":t={position:new H,direction:new H,color:new We,distance:0,coneCos:0,penumbraCos:0,decay:0};break;case"PointLight":t={position:new H,color:new We,distance:0,decay:0};break;case"HemisphereLight":t={direction:new H,skyColor:new We,groundColor:new We};break;case"RectAreaLight":t={color:new We,position:new H,halfWidth:new H,halfHeight:new H};break}return n[e.id]=t,t}}}function X0(){let n={};return{get:function(e){if(n[e.id]!==void 0)return n[e.id];let t;switch(e.type){case"DirectionalLight":t={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new nt};break;case"SpotLight":t={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new nt};break;case"PointLight":t={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new nt,shadowCameraNear:1,shadowCameraFar:1e3};break}return n[e.id]=t,t}}}var Y0=0;function K0(n,e){return(e.castShadow?2:0)-(n.castShadow?2:0)+(e.map?1:0)-(n.map?1:0)}function Z0(n){let e=new q0,t=X0(),i={version:0,hash:{directionalLength:-1,pointLength:-1,spotLength:-1,rectAreaLength:-1,hemiLength:-1,numDirectionalShadows:-1,numPointShadows:-1,numSpotShadows:-1,numSpotMaps:-1,numLightProbes:-1},ambient:[0,0,0],probe:[],directional:[],directionalShadow:[],directionalShadowMap:[],directionalShadowMatrix:[],spot:[],spotLightMap:[],spotShadow:[],spotShadowMap:[],spotLightMatrix:[],rectArea:[],rectAreaLTC1:null,rectAreaLTC2:null,point:[],pointShadow:[],pointShadowMap:[],pointShadowMatrix:[],hemi:[],numSpotLightShadowsWithMaps:0,numLightProbes:0};for(let c=0;c<9;c++)i.probe.push(new H);let r=new H,s=new yt,o=new yt;function l(c){let h=0,u=0,f=0;for(let b=0;b<9;b++)i.probe[b].set(0,0,0);let m=0,g=0,v=0,p=0,d=0,y=0,M=0,_=0,E=0,T=0,A=0;c.sort(K0);for(let b=0,S=c.length;b<S;b++){let I=c[b],O=I.color,k=I.intensity,z=I.distance,B=I.shadow&&I.shadow.map?I.shadow.map.texture:null;if(I.isAmbientLight)h+=O.r*k,u+=O.g*k,f+=O.b*k;else if(I.isLightProbe){for(let q=0;q<9;q++)i.probe[q].addScaledVector(I.sh.coefficients[q],k);A++}else if(I.isDirectionalLight){let q=e.get(I);if(q.color.copy(I.color).multiplyScalar(I.intensity),I.castShadow){let ee=I.shadow,W=t.get(I);W.shadowIntensity=ee.intensity,W.shadowBias=ee.bias,W.shadowNormalBias=ee.normalBias,W.shadowRadius=ee.radius,W.shadowMapSize=ee.mapSize,i.directionalShadow[m]=W,i.directionalShadowMap[m]=B,i.directionalShadowMatrix[m]=I.shadow.matrix,y++}i.directional[m]=q,m++}else if(I.isSpotLight){let q=e.get(I);q.position.setFromMatrixPosition(I.matrixWorld),q.color.copy(O).multiplyScalar(k),q.distance=z,q.coneCos=Math.cos(I.angle),q.penumbraCos=Math.cos(I.angle*(1-I.penumbra)),q.decay=I.decay,i.spot[v]=q;let ee=I.shadow;if(I.map&&(i.spotLightMap[E]=I.map,E++,ee.updateMatrices(I),I.castShadow&&T++),i.spotLightMatrix[v]=ee.matrix,I.castShadow){let W=t.get(I);W.shadowIntensity=ee.intensity,W.shadowBias=ee.bias,W.shadowNormalBias=ee.normalBias,W.shadowRadius=ee.radius,W.shadowMapSize=ee.mapSize,i.spotShadow[v]=W,i.spotShadowMap[v]=B,_++}v++}else if(I.isRectAreaLight){let q=e.get(I);q.color.copy(O).multiplyScalar(k),q.halfWidth.set(I.width*.5,0,0),q.halfHeight.set(0,I.height*.5,0),i.rectArea[p]=q,p++}else if(I.isPointLight){let q=e.get(I);if(q.color.copy(I.color).multiplyScalar(I.intensity),q.distance=I.distance,q.decay=I.decay,I.castShadow){let ee=I.shadow,W=t.get(I);W.shadowIntensity=ee.intensity,W.shadowBias=ee.bias,W.shadowNormalBias=ee.normalBias,W.shadowRadius=ee.radius,W.shadowMapSize=ee.mapSize,W.shadowCameraNear=ee.camera.near,W.shadowCameraFar=ee.camera.far,i.pointShadow[g]=W,i.pointShadowMap[g]=B,i.pointShadowMatrix[g]=I.shadow.matrix,M++}i.point[g]=q,g++}else if(I.isHemisphereLight){let q=e.get(I);q.skyColor.copy(I.color).multiplyScalar(k),q.groundColor.copy(I.groundColor).multiplyScalar(k),i.hemi[d]=q,d++}}p>0&&(n.has("OES_texture_float_linear")===!0?(i.rectAreaLTC1=ve.LTC_FLOAT_1,i.rectAreaLTC2=ve.LTC_FLOAT_2):(i.rectAreaLTC1=ve.LTC_HALF_1,i.rectAreaLTC2=ve.LTC_HALF_2)),i.ambient[0]=h,i.ambient[1]=u,i.ambient[2]=f;let P=i.hash;(P.directionalLength!==m||P.pointLength!==g||P.spotLength!==v||P.rectAreaLength!==p||P.hemiLength!==d||P.numDirectionalShadows!==y||P.numPointShadows!==M||P.numSpotShadows!==_||P.numSpotMaps!==E||P.numLightProbes!==A)&&(i.directional.length=m,i.spot.length=v,i.rectArea.length=p,i.point.length=g,i.hemi.length=d,i.directionalShadow.length=y,i.directionalShadowMap.length=y,i.pointShadow.length=M,i.pointShadowMap.length=M,i.spotShadow.length=_,i.spotShadowMap.length=_,i.directionalShadowMatrix.length=y,i.pointShadowMatrix.length=M,i.spotLightMatrix.length=_+E-T,i.spotLightMap.length=E,i.numSpotLightShadowsWithMaps=T,i.numLightProbes=A,P.directionalLength=m,P.pointLength=g,P.spotLength=v,P.rectAreaLength=p,P.hemiLength=d,P.numDirectionalShadows=y,P.numPointShadows=M,P.numSpotShadows=_,P.numSpotMaps=E,P.numLightProbes=A,i.version=Y0++)}function a(c,h){let u=0,f=0,m=0,g=0,v=0,p=h.matrixWorldInverse;for(let d=0,y=c.length;d<y;d++){let M=c[d];if(M.isDirectionalLight){let _=i.directional[u];_.direction.setFromMatrixPosition(M.matrixWorld),r.setFromMatrixPosition(M.target.matrixWorld),_.direction.sub(r),_.direction.transformDirection(p),u++}else if(M.isSpotLight){let _=i.spot[m];_.position.setFromMatrixPosition(M.matrixWorld),_.position.applyMatrix4(p),_.direction.setFromMatrixPosition(M.matrixWorld),r.setFromMatrixPosition(M.target.matrixWorld),_.direction.sub(r),_.direction.transformDirection(p),m++}else if(M.isRectAreaLight){let _=i.rectArea[g];_.position.setFromMatrixPosition(M.matrixWorld),_.position.applyMatrix4(p),o.identity(),s.copy(M.matrixWorld),s.premultiply(p),o.extractRotation(s),_.halfWidth.set(M.width*.5,0,0),_.halfHeight.set(0,M.height*.5,0),_.halfWidth.applyMatrix4(o),_.halfHeight.applyMatrix4(o),g++}else if(M.isPointLight){let _=i.point[f];_.position.setFromMatrixPosition(M.matrixWorld),_.position.applyMatrix4(p),f++}else if(M.isHemisphereLight){let _=i.hemi[v];_.direction.setFromMatrixPosition(M.matrixWorld),_.direction.transformDirection(p),v++}}}return{setup:l,setupView:a,state:i}}function Eh(n){let e=new Z0(n),t=[],i=[];function r(h){c.camera=h,t.length=0,i.length=0}function s(h){t.push(h)}function o(h){i.push(h)}function l(){e.setup(t)}function a(h){e.setupView(t,h)}let c={lightsArray:t,shadowsArray:i,camera:null,lights:e,transmissionRenderTarget:{}};return{init:r,state:c,setupLights:l,setupLightsView:a,pushLight:s,pushShadow:o}}function J0(n){let e=new WeakMap;function t(r,s=0){let o=e.get(r),l;return o===void 0?(l=new Eh(n),e.set(r,[l])):s>=o.length?(l=new Eh(n),o.push(l)):l=o[s],l}function i(){e=new WeakMap}return{get:t,dispose:i}}var $0=`void main() {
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
}`;function ev(n,e,t){let i=new Wr,r=new nt,s=new nt,o=new pt,l=new so({depthPacking:Hu}),a=new oo,c={},h=t.maxTextureSize,u={[Ln]:Nt,[Nt]:Ln,[Qt]:Qt},f=new un({defines:{VSM_SAMPLES:8},uniforms:{shadow_pass:{value:null},resolution:{value:new nt},radius:{value:4}},vertexShader:$0,fragmentShader:Q0}),m=f.clone();m.defines.HORIZONTAL_PASS=1;let g=new kt;g.setAttribute("position",new jt(new Float32Array([-1,-1,.5,3,-1,.5,-1,3,.5]),3));let v=new Dt(g,f),p=this;this.enabled=!1,this.autoUpdate=!0,this.needsUpdate=!1,this.type=gl;let d=this.type;this.render=function(T,A,P){if(p.enabled===!1||p.autoUpdate===!1&&p.needsUpdate===!1||T.length===0)return;let b=n.getRenderTarget(),S=n.getActiveCubeFace(),I=n.getActiveMipmapLevel(),O=n.state;O.setBlending(Un),O.buffers.depth.getReversed()===!0?O.buffers.color.setClear(0,0,0,0):O.buffers.color.setClear(1,1,1,1),O.buffers.depth.setTest(!0),O.setScissorTest(!1);let k=d!==gn&&this.type===gn,z=d===gn&&this.type!==gn;for(let B=0,q=T.length;B<q;B++){let ee=T[B],W=ee.shadow;if(W===void 0){console.warn("THREE.WebGLShadowMap:",ee,"has no shadow.");continue}if(W.autoUpdate===!1&&W.needsUpdate===!1)continue;r.copy(W.mapSize);let ie=W.getFrameExtents();if(r.multiply(ie),s.copy(W.mapSize),(r.x>h||r.y>h)&&(r.x>h&&(s.x=Math.floor(h/ie.x),r.x=s.x*ie.x,W.mapSize.x=s.x),r.y>h&&(s.y=Math.floor(h/ie.y),r.y=s.y*ie.y,W.mapSize.y=s.y)),W.map===null||k===!0||z===!0){let X=this.type!==gn?{minFilter:$t,magFilter:$t}:{};W.map!==null&&W.map.dispose(),W.map=new pn(r.x,r.y,X),W.map.texture.name=ee.name+".shadowMap",W.camera.updateProjectionMatrix()}n.setRenderTarget(W.map),n.clear();let pe=W.getViewportCount();for(let X=0;X<pe;X++){let ae=W.getViewport(X);o.set(s.x*ae.x,s.y*ae.y,s.x*ae.z,s.y*ae.w),O.viewport(o),W.updateMatrices(ee,X),i=W.getFrustum(),_(A,P,W.camera,ee,this.type)}W.isPointLightShadow!==!0&&this.type===gn&&y(W,P),W.needsUpdate=!1}d=this.type,p.needsUpdate=!1,n.setRenderTarget(b,S,I)};function y(T,A){let P=e.update(v);f.defines.VSM_SAMPLES!==T.blurSamples&&(f.defines.VSM_SAMPLES=T.blurSamples,m.defines.VSM_SAMPLES=T.blurSamples,f.needsUpdate=!0,m.needsUpdate=!0),T.mapPass===null&&(T.mapPass=new pn(r.x,r.y)),f.uniforms.shadow_pass.value=T.map.texture,f.uniforms.resolution.value=T.mapSize,f.uniforms.radius.value=T.radius,n.setRenderTarget(T.mapPass),n.clear(),n.renderBufferDirect(A,null,P,f,v,null),m.uniforms.shadow_pass.value=T.mapPass.texture,m.uniforms.resolution.value=T.mapSize,m.uniforms.radius.value=T.radius,n.setRenderTarget(T.map),n.clear(),n.renderBufferDirect(A,null,P,m,v,null)}function M(T,A,P,b){let S=null,I=P.isPointLight===!0?T.customDistanceMaterial:T.customDepthMaterial;if(I!==void 0)S=I;else if(S=P.isPointLight===!0?a:l,n.localClippingEnabled&&A.clipShadows===!0&&Array.isArray(A.clippingPlanes)&&A.clippingPlanes.length!==0||A.displacementMap&&A.displacementScale!==0||A.alphaMap&&A.alphaTest>0||A.map&&A.alphaTest>0||A.alphaToCoverage===!0){let O=S.uuid,k=A.uuid,z=c[O];z===void 0&&(z={},c[O]=z);let B=z[k];B===void 0&&(B=S.clone(),z[k]=B,A.addEventListener("dispose",E)),S=B}if(S.visible=A.visible,S.wireframe=A.wireframe,b===gn?S.side=A.shadowSide!==null?A.shadowSide:A.side:S.side=A.shadowSide!==null?A.shadowSide:u[A.side],S.alphaMap=A.alphaMap,S.alphaTest=A.alphaToCoverage===!0?.5:A.alphaTest,S.map=A.map,S.clipShadows=A.clipShadows,S.clippingPlanes=A.clippingPlanes,S.clipIntersection=A.clipIntersection,S.displacementMap=A.displacementMap,S.displacementScale=A.displacementScale,S.displacementBias=A.displacementBias,S.wireframeLinewidth=A.wireframeLinewidth,S.linewidth=A.linewidth,P.isPointLight===!0&&S.isMeshDistanceMaterial===!0){let O=n.properties.get(S);O.light=P}return S}function _(T,A,P,b,S){if(T.visible===!1)return;if(T.layers.test(A.layers)&&(T.isMesh||T.isLine||T.isPoints)&&(T.castShadow||T.receiveShadow&&S===gn)&&(!T.frustumCulled||i.intersectsObject(T))){T.modelViewMatrix.multiplyMatrices(P.matrixWorldInverse,T.matrixWorld);let k=e.update(T),z=T.material;if(Array.isArray(z)){let B=k.groups;for(let q=0,ee=B.length;q<ee;q++){let W=B[q],ie=z[W.materialIndex];if(ie&&ie.visible){let pe=M(T,ie,b,S);T.onBeforeShadow(n,T,A,P,k,pe,W),n.renderBufferDirect(P,null,k,pe,T,W),T.onAfterShadow(n,T,A,P,k,pe,W)}}}else if(z.visible){let B=M(T,z,b,S);T.onBeforeShadow(n,T,A,P,k,B,null),n.renderBufferDirect(P,null,k,B,T,null),T.onAfterShadow(n,T,A,P,k,B,null)}}let O=T.children;for(let k=0,z=O.length;k<z;k++)_(O[k],A,P,b,S)}function E(T){T.target.removeEventListener("dispose",E);for(let P in c){let b=c[P],S=T.target.uuid;S in b&&(b[S].dispose(),delete b[S])}}}var tv={[_o]:xo,[bo]:wo,[So]:Eo,[yi]:Mo,[xo]:_o,[wo]:bo,[Eo]:So,[Mo]:yi};function nv(n,e){function t(){let D=!1,ce=new pt,ge=null,Me=new pt(0,0,0,0);return{setMask:function(se){ge!==se&&!D&&(n.colorMask(se,se,se,se),ge=se)},setLocked:function(se){D=se},setClear:function(se,Q,Te,Ve,at){at===!0&&(se*=Ve,Q*=Ve,Te*=Ve),ce.set(se,Q,Te,Ve),Me.equals(ce)===!1&&(n.clearColor(se,Q,Te,Ve),Me.copy(ce))},reset:function(){D=!1,ge=null,Me.set(-1,0,0,0)}}}function i(){let D=!1,ce=!1,ge=null,Me=null,se=null;return{setReversed:function(Q){if(ce!==Q){let Te=e.get("EXT_clip_control");Q?Te.clipControlEXT(Te.LOWER_LEFT_EXT,Te.ZERO_TO_ONE_EXT):Te.clipControlEXT(Te.LOWER_LEFT_EXT,Te.NEGATIVE_ONE_TO_ONE_EXT),ce=Q;let Ve=se;se=null,this.setClear(Ve)}},getReversed:function(){return ce},setTest:function(Q){Q?Y(n.DEPTH_TEST):re(n.DEPTH_TEST)},setMask:function(Q){ge!==Q&&!D&&(n.depthMask(Q),ge=Q)},setFunc:function(Q){if(ce&&(Q=tv[Q]),Me!==Q){switch(Q){case _o:n.depthFunc(n.NEVER);break;case xo:n.depthFunc(n.ALWAYS);break;case bo:n.depthFunc(n.LESS);break;case yi:n.depthFunc(n.LEQUAL);break;case So:n.depthFunc(n.EQUAL);break;case Mo:n.depthFunc(n.GEQUAL);break;case wo:n.depthFunc(n.GREATER);break;case Eo:n.depthFunc(n.NOTEQUAL);break;default:n.depthFunc(n.LEQUAL)}Me=Q}},setLocked:function(Q){D=Q},setClear:function(Q){se!==Q&&(ce&&(Q=1-Q),n.clearDepth(Q),se=Q)},reset:function(){D=!1,ge=null,Me=null,se=null,ce=!1}}}function r(){let D=!1,ce=null,ge=null,Me=null,se=null,Q=null,Te=null,Ve=null,at=null;return{setTest:function(Je){D||(Je?Y(n.STENCIL_TEST):re(n.STENCIL_TEST))},setMask:function(Je){ce!==Je&&!D&&(n.stencilMask(Je),ce=Je)},setFunc:function(Je,Mn,dn){(ge!==Je||Me!==Mn||se!==dn)&&(n.stencilFunc(Je,Mn,dn),ge=Je,Me=Mn,se=dn)},setOp:function(Je,Mn,dn){(Q!==Je||Te!==Mn||Ve!==dn)&&(n.stencilOp(Je,Mn,dn),Q=Je,Te=Mn,Ve=dn)},setLocked:function(Je){D=Je},setClear:function(Je){at!==Je&&(n.clearStencil(Je),at=Je)},reset:function(){D=!1,ce=null,ge=null,Me=null,se=null,Q=null,Te=null,Ve=null,at=null}}}let s=new t,o=new i,l=new r,a=new WeakMap,c=new WeakMap,h={},u={},f=new WeakMap,m=[],g=null,v=!1,p=null,d=null,y=null,M=null,_=null,E=null,T=null,A=new We(0,0,0),P=0,b=!1,S=null,I=null,O=null,k=null,z=null,B=n.getParameter(n.MAX_COMBINED_TEXTURE_IMAGE_UNITS),q=!1,ee=0,W=n.getParameter(n.VERSION);W.indexOf("WebGL")!==-1?(ee=parseFloat(/^WebGL (\d)/.exec(W)[1]),q=ee>=1):W.indexOf("OpenGL ES")!==-1&&(ee=parseFloat(/^OpenGL ES (\d)/.exec(W)[1]),q=ee>=2);let ie=null,pe={},X=n.getParameter(n.SCISSOR_BOX),ae=n.getParameter(n.VIEWPORT),de=new pt().fromArray(X),ue=new pt().fromArray(ae);function he(D,ce,ge,Me){let se=new Uint8Array(4),Q=n.createTexture();n.bindTexture(D,Q),n.texParameteri(D,n.TEXTURE_MIN_FILTER,n.NEAREST),n.texParameteri(D,n.TEXTURE_MAG_FILTER,n.NEAREST);for(let Te=0;Te<ge;Te++)D===n.TEXTURE_3D||D===n.TEXTURE_2D_ARRAY?n.texImage3D(ce,0,n.RGBA,1,1,Me,0,n.RGBA,n.UNSIGNED_BYTE,se):n.texImage2D(ce+Te,0,n.RGBA,1,1,0,n.RGBA,n.UNSIGNED_BYTE,se);return Q}let V={};V[n.TEXTURE_2D]=he(n.TEXTURE_2D,n.TEXTURE_2D,1),V[n.TEXTURE_CUBE_MAP]=he(n.TEXTURE_CUBE_MAP,n.TEXTURE_CUBE_MAP_POSITIVE_X,6),V[n.TEXTURE_2D_ARRAY]=he(n.TEXTURE_2D_ARRAY,n.TEXTURE_2D_ARRAY,1,1),V[n.TEXTURE_3D]=he(n.TEXTURE_3D,n.TEXTURE_3D,1,1),s.setClear(0,0,0,1),o.setClear(1),l.setClear(0),Y(n.DEPTH_TEST),o.setFunc(yi),Ie(!1),L(ml),Y(n.CULL_FACE),Fe(Un);function Y(D){h[D]!==!0&&(n.enable(D),h[D]=!0)}function re(D){h[D]!==!1&&(n.disable(D),h[D]=!1)}function we(D,ce){return u[D]!==ce?(n.bindFramebuffer(D,ce),u[D]=ce,D===n.DRAW_FRAMEBUFFER&&(u[n.FRAMEBUFFER]=ce),D===n.FRAMEBUFFER&&(u[n.DRAW_FRAMEBUFFER]=ce),!0):!1}function be(D,ce){let ge=m,Me=!1;if(D){ge=f.get(ce),ge===void 0&&(ge=[],f.set(ce,ge));let se=D.textures;if(ge.length!==se.length||ge[0]!==n.COLOR_ATTACHMENT0){for(let Q=0,Te=se.length;Q<Te;Q++)ge[Q]=n.COLOR_ATTACHMENT0+Q;ge.length=se.length,Me=!0}}else ge[0]!==n.BACK&&(ge[0]=n.BACK,Me=!0);Me&&n.drawBuffers(ge)}function ke(D){return g!==D?(n.useProgram(D),g=D,!0):!1}let it={[Jn]:n.FUNC_ADD,[pu]:n.FUNC_SUBTRACT,[mu]:n.FUNC_REVERSE_SUBTRACT};it[gu]=n.MIN,it[vu]=n.MAX;let R={[yu]:n.ZERO,[_u]:n.ONE,[xu]:n.SRC_COLOR,[js]:n.SRC_ALPHA,[Tu]:n.SRC_ALPHA_SATURATE,[wu]:n.DST_COLOR,[Su]:n.DST_ALPHA,[bu]:n.ONE_MINUS_SRC_COLOR,[qs]:n.ONE_MINUS_SRC_ALPHA,[Eu]:n.ONE_MINUS_DST_COLOR,[Mu]:n.ONE_MINUS_DST_ALPHA,[Au]:n.CONSTANT_COLOR,[Cu]:n.ONE_MINUS_CONSTANT_COLOR,[Ru]:n.CONSTANT_ALPHA,[Pu]:n.ONE_MINUS_CONSTANT_ALPHA};function Fe(D,ce,ge,Me,se,Q,Te,Ve,at,Je){if(D===Un){v===!0&&(re(n.BLEND),v=!1);return}if(v===!1&&(Y(n.BLEND),v=!0),D!==fu){if(D!==p||Je!==b){if((d!==Jn||_!==Jn)&&(n.blendEquation(n.FUNC_ADD),d=Jn,_=Jn),Je)switch(D){case vi:n.blendFuncSeparate(n.ONE,n.ONE_MINUS_SRC_ALPHA,n.ONE,n.ONE_MINUS_SRC_ALPHA);break;case Si:n.blendFunc(n.ONE,n.ONE);break;case vl:n.blendFuncSeparate(n.ZERO,n.ONE_MINUS_SRC_COLOR,n.ZERO,n.ONE);break;case yl:n.blendFuncSeparate(n.DST_COLOR,n.ONE_MINUS_SRC_ALPHA,n.ZERO,n.ONE);break;default:console.error("THREE.WebGLState: Invalid blending: ",D);break}else switch(D){case vi:n.blendFuncSeparate(n.SRC_ALPHA,n.ONE_MINUS_SRC_ALPHA,n.ONE,n.ONE_MINUS_SRC_ALPHA);break;case Si:n.blendFuncSeparate(n.SRC_ALPHA,n.ONE,n.ONE,n.ONE);break;case vl:console.error("THREE.WebGLState: SubtractiveBlending requires material.premultipliedAlpha = true");break;case yl:console.error("THREE.WebGLState: MultiplyBlending requires material.premultipliedAlpha = true");break;default:console.error("THREE.WebGLState: Invalid blending: ",D);break}y=null,M=null,E=null,T=null,A.set(0,0,0),P=0,p=D,b=Je}return}se=se||ce,Q=Q||ge,Te=Te||Me,(ce!==d||se!==_)&&(n.blendEquationSeparate(it[ce],it[se]),d=ce,_=se),(ge!==y||Me!==M||Q!==E||Te!==T)&&(n.blendFuncSeparate(R[ge],R[Me],R[Q],R[Te]),y=ge,M=Me,E=Q,T=Te),(Ve.equals(A)===!1||at!==P)&&(n.blendColor(Ve.r,Ve.g,Ve.b,at),A.copy(Ve),P=at),p=D,b=!1}function Ce(D,ce){D.side===Qt?re(n.CULL_FACE):Y(n.CULL_FACE);let ge=D.side===Nt;ce&&(ge=!ge),Ie(ge),D.blending===vi&&D.transparent===!1?Fe(Un):Fe(D.blending,D.blendEquation,D.blendSrc,D.blendDst,D.blendEquationAlpha,D.blendSrcAlpha,D.blendDstAlpha,D.blendColor,D.blendAlpha,D.premultipliedAlpha),o.setFunc(D.depthFunc),o.setTest(D.depthTest),o.setMask(D.depthWrite),s.setMask(D.colorWrite);let Me=D.stencilWrite;l.setTest(Me),Me&&(l.setMask(D.stencilWriteMask),l.setFunc(D.stencilFunc,D.stencilRef,D.stencilFuncMask),l.setOp(D.stencilFail,D.stencilZFail,D.stencilZPass)),te(D.polygonOffset,D.polygonOffsetFactor,D.polygonOffsetUnits),D.alphaToCoverage===!0?Y(n.SAMPLE_ALPHA_TO_COVERAGE):re(n.SAMPLE_ALPHA_TO_COVERAGE)}function Ie(D){S!==D&&(D?n.frontFace(n.CW):n.frontFace(n.CCW),S=D)}function L(D){D!==uu?(Y(n.CULL_FACE),D!==I&&(D===ml?n.cullFace(n.BACK):D===hu?n.cullFace(n.FRONT):n.cullFace(n.FRONT_AND_BACK))):re(n.CULL_FACE),I=D}function me(D){D!==O&&(q&&n.lineWidth(D),O=D)}function te(D,ce,ge){D?(Y(n.POLYGON_OFFSET_FILL),(k!==ce||z!==ge)&&(n.polygonOffset(ce,ge),k=ce,z=ge)):re(n.POLYGON_OFFSET_FILL)}function De(D){D?Y(n.SCISSOR_TEST):re(n.SCISSOR_TEST)}function $e(D){D===void 0&&(D=n.TEXTURE0+B-1),ie!==D&&(n.activeTexture(D),ie=D)}function Qe(D,ce,ge){ge===void 0&&(ie===null?ge=n.TEXTURE0+B-1:ge=ie);let Me=pe[ge];Me===void 0&&(Me={type:void 0,texture:void 0},pe[ge]=Me),(Me.type!==D||Me.texture!==ce)&&(ie!==ge&&(n.activeTexture(ge),ie=ge),n.bindTexture(D,ce||V[D]),Me.type=D,Me.texture=ce)}function C(){let D=pe[ie];D!==void 0&&D.type!==void 0&&(n.bindTexture(D.type,null),D.type=void 0,D.texture=void 0)}function x(){try{n.compressedTexImage2D(...arguments)}catch(D){console.error("THREE.WebGLState:",D)}}function F(){try{n.compressedTexImage3D(...arguments)}catch(D){console.error("THREE.WebGLState:",D)}}function Z(){try{n.texSubImage2D(...arguments)}catch(D){console.error("THREE.WebGLState:",D)}}function ne(){try{n.texSubImage3D(...arguments)}catch(D){console.error("THREE.WebGLState:",D)}}function K(){try{n.compressedTexSubImage2D(...arguments)}catch(D){console.error("THREE.WebGLState:",D)}}function Le(){try{n.compressedTexSubImage3D(...arguments)}catch(D){console.error("THREE.WebGLState:",D)}}function fe(){try{n.texStorage2D(...arguments)}catch(D){console.error("THREE.WebGLState:",D)}}function Ae(){try{n.texStorage3D(...arguments)}catch(D){console.error("THREE.WebGLState:",D)}}function Re(){try{n.texImage2D(...arguments)}catch(D){console.error("THREE.WebGLState:",D)}}function le(){try{n.texImage3D(...arguments)}catch(D){console.error("THREE.WebGLState:",D)}}function xe(D){de.equals(D)===!1&&(n.scissor(D.x,D.y,D.z,D.w),de.copy(D))}function Be(D){ue.equals(D)===!1&&(n.viewport(D.x,D.y,D.z,D.w),ue.copy(D))}function Pe(D,ce){let ge=c.get(ce);ge===void 0&&(ge=new WeakMap,c.set(ce,ge));let Me=ge.get(D);Me===void 0&&(Me=n.getUniformBlockIndex(ce,D.name),ge.set(D,Me))}function ye(D,ce){let Me=c.get(ce).get(D);a.get(ce)!==Me&&(n.uniformBlockBinding(ce,Me,D.__bindingPointIndex),a.set(ce,Me))}function Ge(){n.disable(n.BLEND),n.disable(n.CULL_FACE),n.disable(n.DEPTH_TEST),n.disable(n.POLYGON_OFFSET_FILL),n.disable(n.SCISSOR_TEST),n.disable(n.STENCIL_TEST),n.disable(n.SAMPLE_ALPHA_TO_COVERAGE),n.blendEquation(n.FUNC_ADD),n.blendFunc(n.ONE,n.ZERO),n.blendFuncSeparate(n.ONE,n.ZERO,n.ONE,n.ZERO),n.blendColor(0,0,0,0),n.colorMask(!0,!0,!0,!0),n.clearColor(0,0,0,0),n.depthMask(!0),n.depthFunc(n.LESS),o.setReversed(!1),n.clearDepth(1),n.stencilMask(4294967295),n.stencilFunc(n.ALWAYS,0,4294967295),n.stencilOp(n.KEEP,n.KEEP,n.KEEP),n.clearStencil(0),n.cullFace(n.BACK),n.frontFace(n.CCW),n.polygonOffset(0,0),n.activeTexture(n.TEXTURE0),n.bindFramebuffer(n.FRAMEBUFFER,null),n.bindFramebuffer(n.DRAW_FRAMEBUFFER,null),n.bindFramebuffer(n.READ_FRAMEBUFFER,null),n.useProgram(null),n.lineWidth(1),n.scissor(0,0,n.canvas.width,n.canvas.height),n.viewport(0,0,n.canvas.width,n.canvas.height),h={},ie=null,pe={},u={},f=new WeakMap,m=[],g=null,v=!1,p=null,d=null,y=null,M=null,_=null,E=null,T=null,A=new We(0,0,0),P=0,b=!1,S=null,I=null,O=null,k=null,z=null,de.set(0,0,n.canvas.width,n.canvas.height),ue.set(0,0,n.canvas.width,n.canvas.height),s.reset(),o.reset(),l.reset()}return{buffers:{color:s,depth:o,stencil:l},enable:Y,disable:re,bindFramebuffer:we,drawBuffers:be,useProgram:ke,setBlending:Fe,setMaterial:Ce,setFlipSided:Ie,setCullFace:L,setLineWidth:me,setPolygonOffset:te,setScissorTest:De,activeTexture:$e,bindTexture:Qe,unbindTexture:C,compressedTexImage2D:x,compressedTexImage3D:F,texImage2D:Re,texImage3D:le,updateUBOMapping:Pe,uniformBlockBinding:ye,texStorage2D:fe,texStorage3D:Ae,texSubImage2D:Z,texSubImage3D:ne,compressedTexSubImage2D:K,compressedTexSubImage3D:Le,scissor:xe,viewport:Be,reset:Ge}}function iv(n,e,t,i,r,s,o){let l=e.has("WEBGL_multisampled_render_to_texture")?e.get("WEBGL_multisampled_render_to_texture"):null,a=typeof navigator>"u"?!1:/OculusBrowser/g.test(navigator.userAgent),c=new nt,h=new WeakMap,u,f=new WeakMap,m=!1;try{m=typeof OffscreenCanvas<"u"&&new OffscreenCanvas(1,1).getContext("2d")!==null}catch{}function g(C,x){return m?new OffscreenCanvas(C,x):Ur("canvas")}function v(C,x,F){let Z=1,ne=Qe(C);if((ne.width>F||ne.height>F)&&(Z=F/Math.max(ne.width,ne.height)),Z<1)if(typeof HTMLImageElement<"u"&&C instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&C instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&C instanceof ImageBitmap||typeof VideoFrame<"u"&&C instanceof VideoFrame){let K=Math.floor(Z*ne.width),Le=Math.floor(Z*ne.height);u===void 0&&(u=g(K,Le));let fe=x?g(K,Le):u;return fe.width=K,fe.height=Le,fe.getContext("2d").drawImage(C,0,0,K,Le),console.warn("THREE.WebGLRenderer: Texture has been resized from ("+ne.width+"x"+ne.height+") to ("+K+"x"+Le+")."),fe}else return"data"in C&&console.warn("THREE.WebGLRenderer: Image in DataTexture is too big ("+ne.width+"x"+ne.height+")."),C;return C}function p(C){return C.generateMipmaps}function d(C){n.generateMipmap(C)}function y(C){return C.isWebGLCubeRenderTarget?n.TEXTURE_CUBE_MAP:C.isWebGL3DRenderTarget?n.TEXTURE_3D:C.isWebGLArrayRenderTarget||C.isCompressedArrayTexture?n.TEXTURE_2D_ARRAY:n.TEXTURE_2D}function M(C,x,F,Z,ne=!1){if(C!==null){if(n[C]!==void 0)return n[C];console.warn("THREE.WebGLRenderer: Attempt to use non-existing WebGL internal format '"+C+"'")}let K=x;if(x===n.RED&&(F===n.FLOAT&&(K=n.R32F),F===n.HALF_FLOAT&&(K=n.R16F),F===n.UNSIGNED_BYTE&&(K=n.R8)),x===n.RED_INTEGER&&(F===n.UNSIGNED_BYTE&&(K=n.R8UI),F===n.UNSIGNED_SHORT&&(K=n.R16UI),F===n.UNSIGNED_INT&&(K=n.R32UI),F===n.BYTE&&(K=n.R8I),F===n.SHORT&&(K=n.R16I),F===n.INT&&(K=n.R32I)),x===n.RG&&(F===n.FLOAT&&(K=n.RG32F),F===n.HALF_FLOAT&&(K=n.RG16F),F===n.UNSIGNED_BYTE&&(K=n.RG8)),x===n.RG_INTEGER&&(F===n.UNSIGNED_BYTE&&(K=n.RG8UI),F===n.UNSIGNED_SHORT&&(K=n.RG16UI),F===n.UNSIGNED_INT&&(K=n.RG32UI),F===n.BYTE&&(K=n.RG8I),F===n.SHORT&&(K=n.RG16I),F===n.INT&&(K=n.RG32I)),x===n.RGB_INTEGER&&(F===n.UNSIGNED_BYTE&&(K=n.RGB8UI),F===n.UNSIGNED_SHORT&&(K=n.RGB16UI),F===n.UNSIGNED_INT&&(K=n.RGB32UI),F===n.BYTE&&(K=n.RGB8I),F===n.SHORT&&(K=n.RGB16I),F===n.INT&&(K=n.RGB32I)),x===n.RGBA_INTEGER&&(F===n.UNSIGNED_BYTE&&(K=n.RGBA8UI),F===n.UNSIGNED_SHORT&&(K=n.RGBA16UI),F===n.UNSIGNED_INT&&(K=n.RGBA32UI),F===n.BYTE&&(K=n.RGBA8I),F===n.SHORT&&(K=n.RGBA16I),F===n.INT&&(K=n.RGBA32I)),x===n.RGB&&(F===n.UNSIGNED_INT_5_9_9_9_REV&&(K=n.RGB9_E5),F===n.UNSIGNED_INT_10F_11F_11F_REV&&(K=n.R11F_G11F_B10F)),x===n.RGBA){let Le=ne?Dr:Ke.getTransfer(Z);F===n.FLOAT&&(K=n.RGBA32F),F===n.HALF_FLOAT&&(K=n.RGBA16F),F===n.UNSIGNED_BYTE&&(K=Le===tt?n.SRGB8_ALPHA8:n.RGBA8),F===n.UNSIGNED_SHORT_4_4_4_4&&(K=n.RGBA4),F===n.UNSIGNED_SHORT_5_5_5_1&&(K=n.RGB5_A1)}return(K===n.R16F||K===n.R32F||K===n.RG16F||K===n.RG32F||K===n.RGBA16F||K===n.RGBA32F)&&e.get("EXT_color_buffer_float"),K}function _(C,x){let F;return C?x===null||x===ri||x===or?F=n.DEPTH24_STENCIL8:x===yn?F=n.DEPTH32F_STENCIL8:x===rr&&(F=n.DEPTH24_STENCIL8,console.warn("DepthTexture: 16 bit depth attachment is not supported with stencil. Using 24-bit attachment.")):x===null||x===ri||x===or?F=n.DEPTH_COMPONENT24:x===yn?F=n.DEPTH_COMPONENT32F:x===rr&&(F=n.DEPTH_COMPONENT16),F}function E(C,x){return p(C)===!0||C.isFramebufferTexture&&C.minFilter!==$t&&C.minFilter!==cn?Math.log2(Math.max(x.width,x.height))+1:C.mipmaps!==void 0&&C.mipmaps.length>0?C.mipmaps.length:C.isCompressedTexture&&Array.isArray(C.image)?x.mipmaps.length:1}function T(C){let x=C.target;x.removeEventListener("dispose",T),P(x),x.isVideoTexture&&h.delete(x)}function A(C){let x=C.target;x.removeEventListener("dispose",A),S(x)}function P(C){let x=i.get(C);if(x.__webglInit===void 0)return;let F=C.source,Z=f.get(F);if(Z){let ne=Z[x.__cacheKey];ne.usedTimes--,ne.usedTimes===0&&b(C),Object.keys(Z).length===0&&f.delete(F)}i.remove(C)}function b(C){let x=i.get(C);n.deleteTexture(x.__webglTexture);let F=C.source,Z=f.get(F);delete Z[x.__cacheKey],o.memory.textures--}function S(C){let x=i.get(C);if(C.depthTexture&&(C.depthTexture.dispose(),i.remove(C.depthTexture)),C.isWebGLCubeRenderTarget)for(let Z=0;Z<6;Z++){if(Array.isArray(x.__webglFramebuffer[Z]))for(let ne=0;ne<x.__webglFramebuffer[Z].length;ne++)n.deleteFramebuffer(x.__webglFramebuffer[Z][ne]);else n.deleteFramebuffer(x.__webglFramebuffer[Z]);x.__webglDepthbuffer&&n.deleteRenderbuffer(x.__webglDepthbuffer[Z])}else{if(Array.isArray(x.__webglFramebuffer))for(let Z=0;Z<x.__webglFramebuffer.length;Z++)n.deleteFramebuffer(x.__webglFramebuffer[Z]);else n.deleteFramebuffer(x.__webglFramebuffer);if(x.__webglDepthbuffer&&n.deleteRenderbuffer(x.__webglDepthbuffer),x.__webglMultisampledFramebuffer&&n.deleteFramebuffer(x.__webglMultisampledFramebuffer),x.__webglColorRenderbuffer)for(let Z=0;Z<x.__webglColorRenderbuffer.length;Z++)x.__webglColorRenderbuffer[Z]&&n.deleteRenderbuffer(x.__webglColorRenderbuffer[Z]);x.__webglDepthRenderbuffer&&n.deleteRenderbuffer(x.__webglDepthRenderbuffer)}let F=C.textures;for(let Z=0,ne=F.length;Z<ne;Z++){let K=i.get(F[Z]);K.__webglTexture&&(n.deleteTexture(K.__webglTexture),o.memory.textures--),i.remove(F[Z])}i.remove(C)}let I=0;function O(){I=0}function k(){let C=I;return C>=r.maxTextures&&console.warn("THREE.WebGLTextures: Trying to use "+C+" texture units while this GPU supports only "+r.maxTextures),I+=1,C}function z(C){let x=[];return x.push(C.wrapS),x.push(C.wrapT),x.push(C.wrapR||0),x.push(C.magFilter),x.push(C.minFilter),x.push(C.anisotropy),x.push(C.internalFormat),x.push(C.format),x.push(C.type),x.push(C.generateMipmaps),x.push(C.premultiplyAlpha),x.push(C.flipY),x.push(C.unpackAlignment),x.push(C.colorSpace),x.join()}function B(C,x){let F=i.get(C);if(C.isVideoTexture&&De(C),C.isRenderTargetTexture===!1&&C.isExternalTexture!==!0&&C.version>0&&F.__version!==C.version){let Z=C.image;if(Z===null)console.warn("THREE.WebGLRenderer: Texture marked for update but no image data found.");else if(Z.complete===!1)console.warn("THREE.WebGLRenderer: Texture marked for update but image is incomplete");else{V(F,C,x);return}}else C.isExternalTexture&&(F.__webglTexture=C.sourceTexture?C.sourceTexture:null);t.bindTexture(n.TEXTURE_2D,F.__webglTexture,n.TEXTURE0+x)}function q(C,x){let F=i.get(C);if(C.isRenderTargetTexture===!1&&C.version>0&&F.__version!==C.version){V(F,C,x);return}t.bindTexture(n.TEXTURE_2D_ARRAY,F.__webglTexture,n.TEXTURE0+x)}function ee(C,x){let F=i.get(C);if(C.isRenderTargetTexture===!1&&C.version>0&&F.__version!==C.version){V(F,C,x);return}t.bindTexture(n.TEXTURE_3D,F.__webglTexture,n.TEXTURE0+x)}function W(C,x){let F=i.get(C);if(C.version>0&&F.__version!==C.version){Y(F,C,x);return}t.bindTexture(n.TEXTURE_CUBE_MAP,F.__webglTexture,n.TEXTURE0+x)}let ie={[Xs]:n.REPEAT,[Zn]:n.CLAMP_TO_EDGE,[Ys]:n.MIRRORED_REPEAT},pe={[$t]:n.NEAREST,[zu]:n.NEAREST_MIPMAP_NEAREST,[Jr]:n.NEAREST_MIPMAP_LINEAR,[cn]:n.LINEAR,[Co]:n.LINEAR_MIPMAP_NEAREST,[ii]:n.LINEAR_MIPMAP_LINEAR},X={[ju]:n.NEVER,[Ju]:n.ALWAYS,[qu]:n.LESS,[Rl]:n.LEQUAL,[Xu]:n.EQUAL,[Zu]:n.GEQUAL,[Yu]:n.GREATER,[Ku]:n.NOTEQUAL};function ae(C,x){if(x.type===yn&&e.has("OES_texture_float_linear")===!1&&(x.magFilter===cn||x.magFilter===Co||x.magFilter===Jr||x.magFilter===ii||x.minFilter===cn||x.minFilter===Co||x.minFilter===Jr||x.minFilter===ii)&&console.warn("THREE.WebGLRenderer: Unable to use linear filtering with floating point textures. OES_texture_float_linear not supported on this device."),n.texParameteri(C,n.TEXTURE_WRAP_S,ie[x.wrapS]),n.texParameteri(C,n.TEXTURE_WRAP_T,ie[x.wrapT]),(C===n.TEXTURE_3D||C===n.TEXTURE_2D_ARRAY)&&n.texParameteri(C,n.TEXTURE_WRAP_R,ie[x.wrapR]),n.texParameteri(C,n.TEXTURE_MAG_FILTER,pe[x.magFilter]),n.texParameteri(C,n.TEXTURE_MIN_FILTER,pe[x.minFilter]),x.compareFunction&&(n.texParameteri(C,n.TEXTURE_COMPARE_MODE,n.COMPARE_REF_TO_TEXTURE),n.texParameteri(C,n.TEXTURE_COMPARE_FUNC,X[x.compareFunction])),e.has("EXT_texture_filter_anisotropic")===!0){if(x.magFilter===$t||x.minFilter!==Jr&&x.minFilter!==ii||x.type===yn&&e.has("OES_texture_float_linear")===!1)return;if(x.anisotropy>1||i.get(x).__currentAnisotropy){let F=e.get("EXT_texture_filter_anisotropic");n.texParameterf(C,F.TEXTURE_MAX_ANISOTROPY_EXT,Math.min(x.anisotropy,r.getMaxAnisotropy())),i.get(x).__currentAnisotropy=x.anisotropy}}}function de(C,x){let F=!1;C.__webglInit===void 0&&(C.__webglInit=!0,x.addEventListener("dispose",T));let Z=x.source,ne=f.get(Z);ne===void 0&&(ne={},f.set(Z,ne));let K=z(x);if(K!==C.__cacheKey){ne[K]===void 0&&(ne[K]={texture:n.createTexture(),usedTimes:0},o.memory.textures++,F=!0),ne[K].usedTimes++;let Le=ne[C.__cacheKey];Le!==void 0&&(ne[C.__cacheKey].usedTimes--,Le.usedTimes===0&&b(x)),C.__cacheKey=K,C.__webglTexture=ne[K].texture}return F}function ue(C,x,F){return Math.floor(Math.floor(C/F)/x)}function he(C,x,F,Z){let K=C.updateRanges;if(K.length===0)t.texSubImage2D(n.TEXTURE_2D,0,0,0,x.width,x.height,F,Z,x.data);else{K.sort((le,xe)=>le.start-xe.start);let Le=0;for(let le=1;le<K.length;le++){let xe=K[Le],Be=K[le],Pe=xe.start+xe.count,ye=ue(Be.start,x.width,4),Ge=ue(xe.start,x.width,4);Be.start<=Pe+1&&ye===Ge&&ue(Be.start+Be.count-1,x.width,4)===ye?xe.count=Math.max(xe.count,Be.start+Be.count-xe.start):(++Le,K[Le]=Be)}K.length=Le+1;let fe=n.getParameter(n.UNPACK_ROW_LENGTH),Ae=n.getParameter(n.UNPACK_SKIP_PIXELS),Re=n.getParameter(n.UNPACK_SKIP_ROWS);n.pixelStorei(n.UNPACK_ROW_LENGTH,x.width);for(let le=0,xe=K.length;le<xe;le++){let Be=K[le],Pe=Math.floor(Be.start/4),ye=Math.ceil(Be.count/4),Ge=Pe%x.width,D=Math.floor(Pe/x.width),ce=ye,ge=1;n.pixelStorei(n.UNPACK_SKIP_PIXELS,Ge),n.pixelStorei(n.UNPACK_SKIP_ROWS,D),t.texSubImage2D(n.TEXTURE_2D,0,Ge,D,ce,ge,F,Z,x.data)}C.clearUpdateRanges(),n.pixelStorei(n.UNPACK_ROW_LENGTH,fe),n.pixelStorei(n.UNPACK_SKIP_PIXELS,Ae),n.pixelStorei(n.UNPACK_SKIP_ROWS,Re)}}function V(C,x,F){let Z=n.TEXTURE_2D;(x.isDataArrayTexture||x.isCompressedArrayTexture)&&(Z=n.TEXTURE_2D_ARRAY),x.isData3DTexture&&(Z=n.TEXTURE_3D);let ne=de(C,x),K=x.source;t.bindTexture(Z,C.__webglTexture,n.TEXTURE0+F);let Le=i.get(K);if(K.version!==Le.__version||ne===!0){t.activeTexture(n.TEXTURE0+F);let fe=Ke.getPrimaries(Ke.workingColorSpace),Ae=x.colorSpace===On?null:Ke.getPrimaries(x.colorSpace),Re=x.colorSpace===On||fe===Ae?n.NONE:n.BROWSER_DEFAULT_WEBGL;n.pixelStorei(n.UNPACK_FLIP_Y_WEBGL,x.flipY),n.pixelStorei(n.UNPACK_PREMULTIPLY_ALPHA_WEBGL,x.premultiplyAlpha),n.pixelStorei(n.UNPACK_ALIGNMENT,x.unpackAlignment),n.pixelStorei(n.UNPACK_COLORSPACE_CONVERSION_WEBGL,Re);let le=v(x.image,!1,r.maxTextureSize);le=$e(x,le);let xe=s.convert(x.format,x.colorSpace),Be=s.convert(x.type),Pe=M(x.internalFormat,xe,Be,x.colorSpace,x.isVideoTexture);ae(Z,x);let ye,Ge=x.mipmaps,D=x.isVideoTexture!==!0,ce=Le.__version===void 0||ne===!0,ge=K.dataReady,Me=E(x,le);if(x.isDepthTexture)Pe=_(x.format===ar,x.type),ce&&(D?t.texStorage2D(n.TEXTURE_2D,1,Pe,le.width,le.height):t.texImage2D(n.TEXTURE_2D,0,Pe,le.width,le.height,0,xe,Be,null));else if(x.isDataTexture)if(Ge.length>0){D&&ce&&t.texStorage2D(n.TEXTURE_2D,Me,Pe,Ge[0].width,Ge[0].height);for(let se=0,Q=Ge.length;se<Q;se++)ye=Ge[se],D?ge&&t.texSubImage2D(n.TEXTURE_2D,se,0,0,ye.width,ye.height,xe,Be,ye.data):t.texImage2D(n.TEXTURE_2D,se,Pe,ye.width,ye.height,0,xe,Be,ye.data);x.generateMipmaps=!1}else D?(ce&&t.texStorage2D(n.TEXTURE_2D,Me,Pe,le.width,le.height),ge&&he(x,le,xe,Be)):t.texImage2D(n.TEXTURE_2D,0,Pe,le.width,le.height,0,xe,Be,le.data);else if(x.isCompressedTexture)if(x.isCompressedArrayTexture){D&&ce&&t.texStorage3D(n.TEXTURE_2D_ARRAY,Me,Pe,Ge[0].width,Ge[0].height,le.depth);for(let se=0,Q=Ge.length;se<Q;se++)if(ye=Ge[se],x.format!==en)if(xe!==null)if(D){if(ge)if(x.layerUpdates.size>0){let Te=Ul(ye.width,ye.height,x.format,x.type);for(let Ve of x.layerUpdates){let at=ye.data.subarray(Ve*Te/ye.data.BYTES_PER_ELEMENT,(Ve+1)*Te/ye.data.BYTES_PER_ELEMENT);t.compressedTexSubImage3D(n.TEXTURE_2D_ARRAY,se,0,0,Ve,ye.width,ye.height,1,xe,at)}x.clearLayerUpdates()}else t.compressedTexSubImage3D(n.TEXTURE_2D_ARRAY,se,0,0,0,ye.width,ye.height,le.depth,xe,ye.data)}else t.compressedTexImage3D(n.TEXTURE_2D_ARRAY,se,Pe,ye.width,ye.height,le.depth,0,ye.data,0,0);else console.warn("THREE.WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()");else D?ge&&t.texSubImage3D(n.TEXTURE_2D_ARRAY,se,0,0,0,ye.width,ye.height,le.depth,xe,Be,ye.data):t.texImage3D(n.TEXTURE_2D_ARRAY,se,Pe,ye.width,ye.height,le.depth,0,xe,Be,ye.data)}else{D&&ce&&t.texStorage2D(n.TEXTURE_2D,Me,Pe,Ge[0].width,Ge[0].height);for(let se=0,Q=Ge.length;se<Q;se++)ye=Ge[se],x.format!==en?xe!==null?D?ge&&t.compressedTexSubImage2D(n.TEXTURE_2D,se,0,0,ye.width,ye.height,xe,ye.data):t.compressedTexImage2D(n.TEXTURE_2D,se,Pe,ye.width,ye.height,0,ye.data):console.warn("THREE.WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()"):D?ge&&t.texSubImage2D(n.TEXTURE_2D,se,0,0,ye.width,ye.height,xe,Be,ye.data):t.texImage2D(n.TEXTURE_2D,se,Pe,ye.width,ye.height,0,xe,Be,ye.data)}else if(x.isDataArrayTexture)if(D){if(ce&&t.texStorage3D(n.TEXTURE_2D_ARRAY,Me,Pe,le.width,le.height,le.depth),ge)if(x.layerUpdates.size>0){let se=Ul(le.width,le.height,x.format,x.type);for(let Q of x.layerUpdates){let Te=le.data.subarray(Q*se/le.data.BYTES_PER_ELEMENT,(Q+1)*se/le.data.BYTES_PER_ELEMENT);t.texSubImage3D(n.TEXTURE_2D_ARRAY,0,0,0,Q,le.width,le.height,1,xe,Be,Te)}x.clearLayerUpdates()}else t.texSubImage3D(n.TEXTURE_2D_ARRAY,0,0,0,0,le.width,le.height,le.depth,xe,Be,le.data)}else t.texImage3D(n.TEXTURE_2D_ARRAY,0,Pe,le.width,le.height,le.depth,0,xe,Be,le.data);else if(x.isData3DTexture)D?(ce&&t.texStorage3D(n.TEXTURE_3D,Me,Pe,le.width,le.height,le.depth),ge&&t.texSubImage3D(n.TEXTURE_3D,0,0,0,0,le.width,le.height,le.depth,xe,Be,le.data)):t.texImage3D(n.TEXTURE_3D,0,Pe,le.width,le.height,le.depth,0,xe,Be,le.data);else if(x.isFramebufferTexture){if(ce)if(D)t.texStorage2D(n.TEXTURE_2D,Me,Pe,le.width,le.height);else{let se=le.width,Q=le.height;for(let Te=0;Te<Me;Te++)t.texImage2D(n.TEXTURE_2D,Te,Pe,se,Q,0,xe,Be,null),se>>=1,Q>>=1}}else if(Ge.length>0){if(D&&ce){let se=Qe(Ge[0]);t.texStorage2D(n.TEXTURE_2D,Me,Pe,se.width,se.height)}for(let se=0,Q=Ge.length;se<Q;se++)ye=Ge[se],D?ge&&t.texSubImage2D(n.TEXTURE_2D,se,0,0,xe,Be,ye):t.texImage2D(n.TEXTURE_2D,se,Pe,xe,Be,ye);x.generateMipmaps=!1}else if(D){if(ce){let se=Qe(le);t.texStorage2D(n.TEXTURE_2D,Me,Pe,se.width,se.height)}ge&&t.texSubImage2D(n.TEXTURE_2D,0,0,0,xe,Be,le)}else t.texImage2D(n.TEXTURE_2D,0,Pe,xe,Be,le);p(x)&&d(Z),Le.__version=K.version,x.onUpdate&&x.onUpdate(x)}C.__version=x.version}function Y(C,x,F){if(x.image.length!==6)return;let Z=de(C,x),ne=x.source;t.bindTexture(n.TEXTURE_CUBE_MAP,C.__webglTexture,n.TEXTURE0+F);let K=i.get(ne);if(ne.version!==K.__version||Z===!0){t.activeTexture(n.TEXTURE0+F);let Le=Ke.getPrimaries(Ke.workingColorSpace),fe=x.colorSpace===On?null:Ke.getPrimaries(x.colorSpace),Ae=x.colorSpace===On||Le===fe?n.NONE:n.BROWSER_DEFAULT_WEBGL;n.pixelStorei(n.UNPACK_FLIP_Y_WEBGL,x.flipY),n.pixelStorei(n.UNPACK_PREMULTIPLY_ALPHA_WEBGL,x.premultiplyAlpha),n.pixelStorei(n.UNPACK_ALIGNMENT,x.unpackAlignment),n.pixelStorei(n.UNPACK_COLORSPACE_CONVERSION_WEBGL,Ae);let Re=x.isCompressedTexture||x.image[0].isCompressedTexture,le=x.image[0]&&x.image[0].isDataTexture,xe=[];for(let Q=0;Q<6;Q++)!Re&&!le?xe[Q]=v(x.image[Q],!0,r.maxCubemapSize):xe[Q]=le?x.image[Q].image:x.image[Q],xe[Q]=$e(x,xe[Q]);let Be=xe[0],Pe=s.convert(x.format,x.colorSpace),ye=s.convert(x.type),Ge=M(x.internalFormat,Pe,ye,x.colorSpace),D=x.isVideoTexture!==!0,ce=K.__version===void 0||Z===!0,ge=ne.dataReady,Me=E(x,Be);ae(n.TEXTURE_CUBE_MAP,x);let se;if(Re){D&&ce&&t.texStorage2D(n.TEXTURE_CUBE_MAP,Me,Ge,Be.width,Be.height);for(let Q=0;Q<6;Q++){se=xe[Q].mipmaps;for(let Te=0;Te<se.length;Te++){let Ve=se[Te];x.format!==en?Pe!==null?D?ge&&t.compressedTexSubImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+Q,Te,0,0,Ve.width,Ve.height,Pe,Ve.data):t.compressedTexImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+Q,Te,Ge,Ve.width,Ve.height,0,Ve.data):console.warn("THREE.WebGLRenderer: Attempt to load unsupported compressed texture format in .setTextureCube()"):D?ge&&t.texSubImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+Q,Te,0,0,Ve.width,Ve.height,Pe,ye,Ve.data):t.texImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+Q,Te,Ge,Ve.width,Ve.height,0,Pe,ye,Ve.data)}}}else{if(se=x.mipmaps,D&&ce){se.length>0&&Me++;let Q=Qe(xe[0]);t.texStorage2D(n.TEXTURE_CUBE_MAP,Me,Ge,Q.width,Q.height)}for(let Q=0;Q<6;Q++)if(le){D?ge&&t.texSubImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+Q,0,0,0,xe[Q].width,xe[Q].height,Pe,ye,xe[Q].data):t.texImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+Q,0,Ge,xe[Q].width,xe[Q].height,0,Pe,ye,xe[Q].data);for(let Te=0;Te<se.length;Te++){let at=se[Te].image[Q].image;D?ge&&t.texSubImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+Q,Te+1,0,0,at.width,at.height,Pe,ye,at.data):t.texImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+Q,Te+1,Ge,at.width,at.height,0,Pe,ye,at.data)}}else{D?ge&&t.texSubImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+Q,0,0,0,Pe,ye,xe[Q]):t.texImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+Q,0,Ge,Pe,ye,xe[Q]);for(let Te=0;Te<se.length;Te++){let Ve=se[Te];D?ge&&t.texSubImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+Q,Te+1,0,0,Pe,ye,Ve.image[Q]):t.texImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+Q,Te+1,Ge,Pe,ye,Ve.image[Q])}}}p(x)&&d(n.TEXTURE_CUBE_MAP),K.__version=ne.version,x.onUpdate&&x.onUpdate(x)}C.__version=x.version}function re(C,x,F,Z,ne,K){let Le=s.convert(F.format,F.colorSpace),fe=s.convert(F.type),Ae=M(F.internalFormat,Le,fe,F.colorSpace),Re=i.get(x),le=i.get(F);if(le.__renderTarget=x,!Re.__hasExternalTextures){let xe=Math.max(1,x.width>>K),Be=Math.max(1,x.height>>K);ne===n.TEXTURE_3D||ne===n.TEXTURE_2D_ARRAY?t.texImage3D(ne,K,Ae,xe,Be,x.depth,0,Le,fe,null):t.texImage2D(ne,K,Ae,xe,Be,0,Le,fe,null)}t.bindFramebuffer(n.FRAMEBUFFER,C),te(x)?l.framebufferTexture2DMultisampleEXT(n.FRAMEBUFFER,Z,ne,le.__webglTexture,0,me(x)):(ne===n.TEXTURE_2D||ne>=n.TEXTURE_CUBE_MAP_POSITIVE_X&&ne<=n.TEXTURE_CUBE_MAP_NEGATIVE_Z)&&n.framebufferTexture2D(n.FRAMEBUFFER,Z,ne,le.__webglTexture,K),t.bindFramebuffer(n.FRAMEBUFFER,null)}function we(C,x,F){if(n.bindRenderbuffer(n.RENDERBUFFER,C),x.depthBuffer){let Z=x.depthTexture,ne=Z&&Z.isDepthTexture?Z.type:null,K=_(x.stencilBuffer,ne),Le=x.stencilBuffer?n.DEPTH_STENCIL_ATTACHMENT:n.DEPTH_ATTACHMENT,fe=me(x);te(x)?l.renderbufferStorageMultisampleEXT(n.RENDERBUFFER,fe,K,x.width,x.height):F?n.renderbufferStorageMultisample(n.RENDERBUFFER,fe,K,x.width,x.height):n.renderbufferStorage(n.RENDERBUFFER,K,x.width,x.height),n.framebufferRenderbuffer(n.FRAMEBUFFER,Le,n.RENDERBUFFER,C)}else{let Z=x.textures;for(let ne=0;ne<Z.length;ne++){let K=Z[ne],Le=s.convert(K.format,K.colorSpace),fe=s.convert(K.type),Ae=M(K.internalFormat,Le,fe,K.colorSpace),Re=me(x);F&&te(x)===!1?n.renderbufferStorageMultisample(n.RENDERBUFFER,Re,Ae,x.width,x.height):te(x)?l.renderbufferStorageMultisampleEXT(n.RENDERBUFFER,Re,Ae,x.width,x.height):n.renderbufferStorage(n.RENDERBUFFER,Ae,x.width,x.height)}}n.bindRenderbuffer(n.RENDERBUFFER,null)}function be(C,x){if(x&&x.isWebGLCubeRenderTarget)throw new Error("Depth Texture with cube render targets is not supported");if(t.bindFramebuffer(n.FRAMEBUFFER,C),!(x.depthTexture&&x.depthTexture.isDepthTexture))throw new Error("renderTarget.depthTexture must be an instance of THREE.DepthTexture");let Z=i.get(x.depthTexture);Z.__renderTarget=x,(!Z.__webglTexture||x.depthTexture.image.width!==x.width||x.depthTexture.image.height!==x.height)&&(x.depthTexture.image.width=x.width,x.depthTexture.image.height=x.height,x.depthTexture.needsUpdate=!0),B(x.depthTexture,0);let ne=Z.__webglTexture,K=me(x);if(x.depthTexture.format===$i)te(x)?l.framebufferTexture2DMultisampleEXT(n.FRAMEBUFFER,n.DEPTH_ATTACHMENT,n.TEXTURE_2D,ne,0,K):n.framebufferTexture2D(n.FRAMEBUFFER,n.DEPTH_ATTACHMENT,n.TEXTURE_2D,ne,0);else if(x.depthTexture.format===ar)te(x)?l.framebufferTexture2DMultisampleEXT(n.FRAMEBUFFER,n.DEPTH_STENCIL_ATTACHMENT,n.TEXTURE_2D,ne,0,K):n.framebufferTexture2D(n.FRAMEBUFFER,n.DEPTH_STENCIL_ATTACHMENT,n.TEXTURE_2D,ne,0);else throw new Error("Unknown depthTexture format")}function ke(C){let x=i.get(C),F=C.isWebGLCubeRenderTarget===!0;if(x.__boundDepthTexture!==C.depthTexture){let Z=C.depthTexture;if(x.__depthDisposeCallback&&x.__depthDisposeCallback(),Z){let ne=()=>{delete x.__boundDepthTexture,delete x.__depthDisposeCallback,Z.removeEventListener("dispose",ne)};Z.addEventListener("dispose",ne),x.__depthDisposeCallback=ne}x.__boundDepthTexture=Z}if(C.depthTexture&&!x.__autoAllocateDepthBuffer){if(F)throw new Error("target.depthTexture not supported in Cube render targets");let Z=C.texture.mipmaps;Z&&Z.length>0?be(x.__webglFramebuffer[0],C):be(x.__webglFramebuffer,C)}else if(F){x.__webglDepthbuffer=[];for(let Z=0;Z<6;Z++)if(t.bindFramebuffer(n.FRAMEBUFFER,x.__webglFramebuffer[Z]),x.__webglDepthbuffer[Z]===void 0)x.__webglDepthbuffer[Z]=n.createRenderbuffer(),we(x.__webglDepthbuffer[Z],C,!1);else{let ne=C.stencilBuffer?n.DEPTH_STENCIL_ATTACHMENT:n.DEPTH_ATTACHMENT,K=x.__webglDepthbuffer[Z];n.bindRenderbuffer(n.RENDERBUFFER,K),n.framebufferRenderbuffer(n.FRAMEBUFFER,ne,n.RENDERBUFFER,K)}}else{let Z=C.texture.mipmaps;if(Z&&Z.length>0?t.bindFramebuffer(n.FRAMEBUFFER,x.__webglFramebuffer[0]):t.bindFramebuffer(n.FRAMEBUFFER,x.__webglFramebuffer),x.__webglDepthbuffer===void 0)x.__webglDepthbuffer=n.createRenderbuffer(),we(x.__webglDepthbuffer,C,!1);else{let ne=C.stencilBuffer?n.DEPTH_STENCIL_ATTACHMENT:n.DEPTH_ATTACHMENT,K=x.__webglDepthbuffer;n.bindRenderbuffer(n.RENDERBUFFER,K),n.framebufferRenderbuffer(n.FRAMEBUFFER,ne,n.RENDERBUFFER,K)}}t.bindFramebuffer(n.FRAMEBUFFER,null)}function it(C,x,F){let Z=i.get(C);x!==void 0&&re(Z.__webglFramebuffer,C,C.texture,n.COLOR_ATTACHMENT0,n.TEXTURE_2D,0),F!==void 0&&ke(C)}function R(C){let x=C.texture,F=i.get(C),Z=i.get(x);C.addEventListener("dispose",A);let ne=C.textures,K=C.isWebGLCubeRenderTarget===!0,Le=ne.length>1;if(Le||(Z.__webglTexture===void 0&&(Z.__webglTexture=n.createTexture()),Z.__version=x.version,o.memory.textures++),K){F.__webglFramebuffer=[];for(let fe=0;fe<6;fe++)if(x.mipmaps&&x.mipmaps.length>0){F.__webglFramebuffer[fe]=[];for(let Ae=0;Ae<x.mipmaps.length;Ae++)F.__webglFramebuffer[fe][Ae]=n.createFramebuffer()}else F.__webglFramebuffer[fe]=n.createFramebuffer()}else{if(x.mipmaps&&x.mipmaps.length>0){F.__webglFramebuffer=[];for(let fe=0;fe<x.mipmaps.length;fe++)F.__webglFramebuffer[fe]=n.createFramebuffer()}else F.__webglFramebuffer=n.createFramebuffer();if(Le)for(let fe=0,Ae=ne.length;fe<Ae;fe++){let Re=i.get(ne[fe]);Re.__webglTexture===void 0&&(Re.__webglTexture=n.createTexture(),o.memory.textures++)}if(C.samples>0&&te(C)===!1){F.__webglMultisampledFramebuffer=n.createFramebuffer(),F.__webglColorRenderbuffer=[],t.bindFramebuffer(n.FRAMEBUFFER,F.__webglMultisampledFramebuffer);for(let fe=0;fe<ne.length;fe++){let Ae=ne[fe];F.__webglColorRenderbuffer[fe]=n.createRenderbuffer(),n.bindRenderbuffer(n.RENDERBUFFER,F.__webglColorRenderbuffer[fe]);let Re=s.convert(Ae.format,Ae.colorSpace),le=s.convert(Ae.type),xe=M(Ae.internalFormat,Re,le,Ae.colorSpace,C.isXRRenderTarget===!0),Be=me(C);n.renderbufferStorageMultisample(n.RENDERBUFFER,Be,xe,C.width,C.height),n.framebufferRenderbuffer(n.FRAMEBUFFER,n.COLOR_ATTACHMENT0+fe,n.RENDERBUFFER,F.__webglColorRenderbuffer[fe])}n.bindRenderbuffer(n.RENDERBUFFER,null),C.depthBuffer&&(F.__webglDepthRenderbuffer=n.createRenderbuffer(),we(F.__webglDepthRenderbuffer,C,!0)),t.bindFramebuffer(n.FRAMEBUFFER,null)}}if(K){t.bindTexture(n.TEXTURE_CUBE_MAP,Z.__webglTexture),ae(n.TEXTURE_CUBE_MAP,x);for(let fe=0;fe<6;fe++)if(x.mipmaps&&x.mipmaps.length>0)for(let Ae=0;Ae<x.mipmaps.length;Ae++)re(F.__webglFramebuffer[fe][Ae],C,x,n.COLOR_ATTACHMENT0,n.TEXTURE_CUBE_MAP_POSITIVE_X+fe,Ae);else re(F.__webglFramebuffer[fe],C,x,n.COLOR_ATTACHMENT0,n.TEXTURE_CUBE_MAP_POSITIVE_X+fe,0);p(x)&&d(n.TEXTURE_CUBE_MAP),t.unbindTexture()}else if(Le){for(let fe=0,Ae=ne.length;fe<Ae;fe++){let Re=ne[fe],le=i.get(Re),xe=n.TEXTURE_2D;(C.isWebGL3DRenderTarget||C.isWebGLArrayRenderTarget)&&(xe=C.isWebGL3DRenderTarget?n.TEXTURE_3D:n.TEXTURE_2D_ARRAY),t.bindTexture(xe,le.__webglTexture),ae(xe,Re),re(F.__webglFramebuffer,C,Re,n.COLOR_ATTACHMENT0+fe,xe,0),p(Re)&&d(xe)}t.unbindTexture()}else{let fe=n.TEXTURE_2D;if((C.isWebGL3DRenderTarget||C.isWebGLArrayRenderTarget)&&(fe=C.isWebGL3DRenderTarget?n.TEXTURE_3D:n.TEXTURE_2D_ARRAY),t.bindTexture(fe,Z.__webglTexture),ae(fe,x),x.mipmaps&&x.mipmaps.length>0)for(let Ae=0;Ae<x.mipmaps.length;Ae++)re(F.__webglFramebuffer[Ae],C,x,n.COLOR_ATTACHMENT0,fe,Ae);else re(F.__webglFramebuffer,C,x,n.COLOR_ATTACHMENT0,fe,0);p(x)&&d(fe),t.unbindTexture()}C.depthBuffer&&ke(C)}function Fe(C){let x=C.textures;for(let F=0,Z=x.length;F<Z;F++){let ne=x[F];if(p(ne)){let K=y(C),Le=i.get(ne).__webglTexture;t.bindTexture(K,Le),d(K),t.unbindTexture()}}}let Ce=[],Ie=[];function L(C){if(C.samples>0){if(te(C)===!1){let x=C.textures,F=C.width,Z=C.height,ne=n.COLOR_BUFFER_BIT,K=C.stencilBuffer?n.DEPTH_STENCIL_ATTACHMENT:n.DEPTH_ATTACHMENT,Le=i.get(C),fe=x.length>1;if(fe)for(let Re=0;Re<x.length;Re++)t.bindFramebuffer(n.FRAMEBUFFER,Le.__webglMultisampledFramebuffer),n.framebufferRenderbuffer(n.FRAMEBUFFER,n.COLOR_ATTACHMENT0+Re,n.RENDERBUFFER,null),t.bindFramebuffer(n.FRAMEBUFFER,Le.__webglFramebuffer),n.framebufferTexture2D(n.DRAW_FRAMEBUFFER,n.COLOR_ATTACHMENT0+Re,n.TEXTURE_2D,null,0);t.bindFramebuffer(n.READ_FRAMEBUFFER,Le.__webglMultisampledFramebuffer);let Ae=C.texture.mipmaps;Ae&&Ae.length>0?t.bindFramebuffer(n.DRAW_FRAMEBUFFER,Le.__webglFramebuffer[0]):t.bindFramebuffer(n.DRAW_FRAMEBUFFER,Le.__webglFramebuffer);for(let Re=0;Re<x.length;Re++){if(C.resolveDepthBuffer&&(C.depthBuffer&&(ne|=n.DEPTH_BUFFER_BIT),C.stencilBuffer&&C.resolveStencilBuffer&&(ne|=n.STENCIL_BUFFER_BIT)),fe){n.framebufferRenderbuffer(n.READ_FRAMEBUFFER,n.COLOR_ATTACHMENT0,n.RENDERBUFFER,Le.__webglColorRenderbuffer[Re]);let le=i.get(x[Re]).__webglTexture;n.framebufferTexture2D(n.DRAW_FRAMEBUFFER,n.COLOR_ATTACHMENT0,n.TEXTURE_2D,le,0)}n.blitFramebuffer(0,0,F,Z,0,0,F,Z,ne,n.NEAREST),a===!0&&(Ce.length=0,Ie.length=0,Ce.push(n.COLOR_ATTACHMENT0+Re),C.depthBuffer&&C.resolveDepthBuffer===!1&&(Ce.push(K),Ie.push(K),n.invalidateFramebuffer(n.DRAW_FRAMEBUFFER,Ie)),n.invalidateFramebuffer(n.READ_FRAMEBUFFER,Ce))}if(t.bindFramebuffer(n.READ_FRAMEBUFFER,null),t.bindFramebuffer(n.DRAW_FRAMEBUFFER,null),fe)for(let Re=0;Re<x.length;Re++){t.bindFramebuffer(n.FRAMEBUFFER,Le.__webglMultisampledFramebuffer),n.framebufferRenderbuffer(n.FRAMEBUFFER,n.COLOR_ATTACHMENT0+Re,n.RENDERBUFFER,Le.__webglColorRenderbuffer[Re]);let le=i.get(x[Re]).__webglTexture;t.bindFramebuffer(n.FRAMEBUFFER,Le.__webglFramebuffer),n.framebufferTexture2D(n.DRAW_FRAMEBUFFER,n.COLOR_ATTACHMENT0+Re,n.TEXTURE_2D,le,0)}t.bindFramebuffer(n.DRAW_FRAMEBUFFER,Le.__webglMultisampledFramebuffer)}else if(C.depthBuffer&&C.resolveDepthBuffer===!1&&a){let x=C.stencilBuffer?n.DEPTH_STENCIL_ATTACHMENT:n.DEPTH_ATTACHMENT;n.invalidateFramebuffer(n.DRAW_FRAMEBUFFER,[x])}}}function me(C){return Math.min(r.maxSamples,C.samples)}function te(C){let x=i.get(C);return C.samples>0&&e.has("WEBGL_multisampled_render_to_texture")===!0&&x.__useRenderToTexture!==!1}function De(C){let x=o.render.frame;h.get(C)!==x&&(h.set(C,x),C.update())}function $e(C,x){let F=C.colorSpace,Z=C.format,ne=C.type;return C.isCompressedTexture===!0||C.isVideoTexture===!0||F!==_i&&F!==On&&(Ke.getTransfer(F)===tt?(Z!==en||ne!==vn)&&console.warn("THREE.WebGLTextures: sRGB encoded textures have to use RGBAFormat and UnsignedByteType."):console.error("THREE.WebGLTextures: Unsupported texture color space:",F)),x}function Qe(C){return typeof HTMLImageElement<"u"&&C instanceof HTMLImageElement?(c.width=C.naturalWidth||C.width,c.height=C.naturalHeight||C.height):typeof VideoFrame<"u"&&C instanceof VideoFrame?(c.width=C.displayWidth,c.height=C.displayHeight):(c.width=C.width,c.height=C.height),c}this.allocateTextureUnit=k,this.resetTextureUnits=O,this.setTexture2D=B,this.setTexture2DArray=q,this.setTexture3D=ee,this.setTextureCube=W,this.rebindTextures=it,this.setupRenderTarget=R,this.updateRenderTargetMipmap=Fe,this.updateMultisampleRenderTarget=L,this.setupDepthRenderbuffer=ke,this.setupFrameBufferTexture=re,this.useMultisampledRTT=te}function rv(n,e){function t(i,r=On){let s,o=Ke.getTransfer(r);if(i===vn)return n.UNSIGNED_BYTE;if(i===Po)return n.UNSIGNED_SHORT_4_4_4_4;if(i===Io)return n.UNSIGNED_SHORT_5_5_5_1;if(i===Ml)return n.UNSIGNED_INT_5_9_9_9_REV;if(i===wl)return n.UNSIGNED_INT_10F_11F_11F_REV;if(i===bl)return n.BYTE;if(i===Sl)return n.SHORT;if(i===rr)return n.UNSIGNED_SHORT;if(i===Ro)return n.INT;if(i===ri)return n.UNSIGNED_INT;if(i===yn)return n.FLOAT;if(i===sr)return n.HALF_FLOAT;if(i===El)return n.ALPHA;if(i===Tl)return n.RGB;if(i===en)return n.RGBA;if(i===$i)return n.DEPTH_COMPONENT;if(i===ar)return n.DEPTH_STENCIL;if(i===Al)return n.RED;if(i===Lo)return n.RED_INTEGER;if(i===Cl)return n.RG;if(i===Do)return n.RG_INTEGER;if(i===No)return n.RGBA_INTEGER;if(i===$r||i===Qr||i===es||i===ts)if(o===tt)if(s=e.get("WEBGL_compressed_texture_s3tc_srgb"),s!==null){if(i===$r)return s.COMPRESSED_SRGB_S3TC_DXT1_EXT;if(i===Qr)return s.COMPRESSED_SRGB_ALPHA_S3TC_DXT1_EXT;if(i===es)return s.COMPRESSED_SRGB_ALPHA_S3TC_DXT3_EXT;if(i===ts)return s.COMPRESSED_SRGB_ALPHA_S3TC_DXT5_EXT}else return null;else if(s=e.get("WEBGL_compressed_texture_s3tc"),s!==null){if(i===$r)return s.COMPRESSED_RGB_S3TC_DXT1_EXT;if(i===Qr)return s.COMPRESSED_RGBA_S3TC_DXT1_EXT;if(i===es)return s.COMPRESSED_RGBA_S3TC_DXT3_EXT;if(i===ts)return s.COMPRESSED_RGBA_S3TC_DXT5_EXT}else return null;if(i===Uo||i===Fo||i===Oo||i===ko)if(s=e.get("WEBGL_compressed_texture_pvrtc"),s!==null){if(i===Uo)return s.COMPRESSED_RGB_PVRTC_4BPPV1_IMG;if(i===Fo)return s.COMPRESSED_RGB_PVRTC_2BPPV1_IMG;if(i===Oo)return s.COMPRESSED_RGBA_PVRTC_4BPPV1_IMG;if(i===ko)return s.COMPRESSED_RGBA_PVRTC_2BPPV1_IMG}else return null;if(i===Bo||i===zo||i===Vo)if(s=e.get("WEBGL_compressed_texture_etc"),s!==null){if(i===Bo||i===zo)return o===tt?s.COMPRESSED_SRGB8_ETC2:s.COMPRESSED_RGB8_ETC2;if(i===Vo)return o===tt?s.COMPRESSED_SRGB8_ALPHA8_ETC2_EAC:s.COMPRESSED_RGBA8_ETC2_EAC}else return null;if(i===Ho||i===Go||i===Wo||i===jo||i===qo||i===Xo||i===Yo||i===Ko||i===Zo||i===Jo||i===$o||i===Qo||i===ea||i===ta)if(s=e.get("WEBGL_compressed_texture_astc"),s!==null){if(i===Ho)return o===tt?s.COMPRESSED_SRGB8_ALPHA8_ASTC_4x4_KHR:s.COMPRESSED_RGBA_ASTC_4x4_KHR;if(i===Go)return o===tt?s.COMPRESSED_SRGB8_ALPHA8_ASTC_5x4_KHR:s.COMPRESSED_RGBA_ASTC_5x4_KHR;if(i===Wo)return o===tt?s.COMPRESSED_SRGB8_ALPHA8_ASTC_5x5_KHR:s.COMPRESSED_RGBA_ASTC_5x5_KHR;if(i===jo)return o===tt?s.COMPRESSED_SRGB8_ALPHA8_ASTC_6x5_KHR:s.COMPRESSED_RGBA_ASTC_6x5_KHR;if(i===qo)return o===tt?s.COMPRESSED_SRGB8_ALPHA8_ASTC_6x6_KHR:s.COMPRESSED_RGBA_ASTC_6x6_KHR;if(i===Xo)return o===tt?s.COMPRESSED_SRGB8_ALPHA8_ASTC_8x5_KHR:s.COMPRESSED_RGBA_ASTC_8x5_KHR;if(i===Yo)return o===tt?s.COMPRESSED_SRGB8_ALPHA8_ASTC_8x6_KHR:s.COMPRESSED_RGBA_ASTC_8x6_KHR;if(i===Ko)return o===tt?s.COMPRESSED_SRGB8_ALPHA8_ASTC_8x8_KHR:s.COMPRESSED_RGBA_ASTC_8x8_KHR;if(i===Zo)return o===tt?s.COMPRESSED_SRGB8_ALPHA8_ASTC_10x5_KHR:s.COMPRESSED_RGBA_ASTC_10x5_KHR;if(i===Jo)return o===tt?s.COMPRESSED_SRGB8_ALPHA8_ASTC_10x6_KHR:s.COMPRESSED_RGBA_ASTC_10x6_KHR;if(i===$o)return o===tt?s.COMPRESSED_SRGB8_ALPHA8_ASTC_10x8_KHR:s.COMPRESSED_RGBA_ASTC_10x8_KHR;if(i===Qo)return o===tt?s.COMPRESSED_SRGB8_ALPHA8_ASTC_10x10_KHR:s.COMPRESSED_RGBA_ASTC_10x10_KHR;if(i===ea)return o===tt?s.COMPRESSED_SRGB8_ALPHA8_ASTC_12x10_KHR:s.COMPRESSED_RGBA_ASTC_12x10_KHR;if(i===ta)return o===tt?s.COMPRESSED_SRGB8_ALPHA8_ASTC_12x12_KHR:s.COMPRESSED_RGBA_ASTC_12x12_KHR}else return null;if(i===na||i===ia||i===ra)if(s=e.get("EXT_texture_compression_bptc"),s!==null){if(i===na)return o===tt?s.COMPRESSED_SRGB_ALPHA_BPTC_UNORM_EXT:s.COMPRESSED_RGBA_BPTC_UNORM_EXT;if(i===ia)return s.COMPRESSED_RGB_BPTC_SIGNED_FLOAT_EXT;if(i===ra)return s.COMPRESSED_RGB_BPTC_UNSIGNED_FLOAT_EXT}else return null;if(i===sa||i===oa||i===aa||i===la)if(s=e.get("EXT_texture_compression_rgtc"),s!==null){if(i===sa)return s.COMPRESSED_RED_RGTC1_EXT;if(i===oa)return s.COMPRESSED_SIGNED_RED_RGTC1_EXT;if(i===aa)return s.COMPRESSED_RED_GREEN_RGTC2_EXT;if(i===la)return s.COMPRESSED_SIGNED_RED_GREEN_RGTC2_EXT}else return null;return i===or?n.UNSIGNED_INT_24_8:n[i]!==void 0?n[i]:null}return{convert:t}}var sv=`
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

}`,Yl=class{constructor(){this.texture=null,this.mesh=null,this.depthNear=0,this.depthFar=0}init(e,t){if(this.texture===null){let i=new Xr(e.texture);(e.depthNear!==t.depthNear||e.depthFar!==t.depthFar)&&(this.depthNear=e.depthNear,this.depthFar=e.depthFar),this.texture=i}}getMesh(e){if(this.texture!==null&&this.mesh===null){let t=e.cameras[0].viewport,i=new un({vertexShader:sv,fragmentShader:ov,uniforms:{depthColor:{value:this.texture},depthWidth:{value:t.z},depthHeight:{value:t.w}}});this.mesh=new Dt(new Yr(20,20),i)}return this.mesh}reset(){this.texture=null,this.mesh=null}getDepthTexture(){return this.texture}},Kl=class extends Dn{constructor(e,t){super();let i=this,r=null,s=1,o=null,l="local-floor",a=1,c=null,h=null,u=null,f=null,m=null,g=null,v=typeof XRWebGLBinding<"u",p=new Yl,d={},y=t.getContextAttributes(),M=null,_=null,E=[],T=[],A=new nt,P=null,b=new Ct;b.viewport=new pt;let S=new Ct;S.viewport=new pt;let I=[b,S],O=new yo,k=null,z=null;this.cameraAutoUpdate=!0,this.enabled=!1,this.isPresenting=!1,this.getController=function(V){let Y=E[V];return Y===void 0&&(Y=new nr,E[V]=Y),Y.getTargetRaySpace()},this.getControllerGrip=function(V){let Y=E[V];return Y===void 0&&(Y=new nr,E[V]=Y),Y.getGripSpace()},this.getHand=function(V){let Y=E[V];return Y===void 0&&(Y=new nr,E[V]=Y),Y.getHandSpace()};function B(V){let Y=T.indexOf(V.inputSource);if(Y===-1)return;let re=E[Y];re!==void 0&&(re.update(V.inputSource,V.frame,c||o),re.dispatchEvent({type:V.type,data:V.inputSource}))}function q(){r.removeEventListener("select",B),r.removeEventListener("selectstart",B),r.removeEventListener("selectend",B),r.removeEventListener("squeeze",B),r.removeEventListener("squeezestart",B),r.removeEventListener("squeezeend",B),r.removeEventListener("end",q),r.removeEventListener("inputsourceschange",ee);for(let V=0;V<E.length;V++){let Y=T[V];Y!==null&&(T[V]=null,E[V].disconnect(Y))}k=null,z=null,p.reset();for(let V in d)delete d[V];e.setRenderTarget(M),m=null,f=null,u=null,r=null,_=null,he.stop(),i.isPresenting=!1,e.setPixelRatio(P),e.setSize(A.width,A.height,!1),i.dispatchEvent({type:"sessionend"})}this.setFramebufferScaleFactor=function(V){s=V,i.isPresenting===!0&&console.warn("THREE.WebXRManager: Cannot change framebuffer scale while presenting.")},this.setReferenceSpaceType=function(V){l=V,i.isPresenting===!0&&console.warn("THREE.WebXRManager: Cannot change reference space type while presenting.")},this.getReferenceSpace=function(){return c||o},this.setReferenceSpace=function(V){c=V},this.getBaseLayer=function(){return f!==null?f:m},this.getBinding=function(){return u===null&&v&&(u=new XRWebGLBinding(r,t)),u},this.getFrame=function(){return g},this.getSession=function(){return r},this.setSession=async function(V){if(r=V,r!==null){if(M=e.getRenderTarget(),r.addEventListener("select",B),r.addEventListener("selectstart",B),r.addEventListener("selectend",B),r.addEventListener("squeeze",B),r.addEventListener("squeezestart",B),r.addEventListener("squeezeend",B),r.addEventListener("end",q),r.addEventListener("inputsourceschange",ee),y.xrCompatible!==!0&&await t.makeXRCompatible(),P=e.getPixelRatio(),e.getSize(A),v&&"createProjectionLayer"in XRWebGLBinding.prototype){let re=null,we=null,be=null;y.depth&&(be=y.stencil?t.DEPTH24_STENCIL8:t.DEPTH_COMPONENT24,re=y.stencil?ar:$i,we=y.stencil?or:ri);let ke={colorFormat:t.RGBA8,depthFormat:be,scaleFactor:s};u=this.getBinding(),f=u.createProjectionLayer(ke),r.updateRenderState({layers:[f]}),e.setPixelRatio(1),e.setSize(f.textureWidth,f.textureHeight,!1),_=new pn(f.textureWidth,f.textureHeight,{format:en,type:vn,depthTexture:new qr(f.textureWidth,f.textureHeight,we,void 0,void 0,void 0,void 0,void 0,void 0,re),stencilBuffer:y.stencil,colorSpace:e.outputColorSpace,samples:y.antialias?4:0,resolveDepthBuffer:f.ignoreDepthValues===!1,resolveStencilBuffer:f.ignoreDepthValues===!1})}else{let re={antialias:y.antialias,alpha:!0,depth:y.depth,stencil:y.stencil,framebufferScaleFactor:s};m=new XRWebGLLayer(r,t,re),r.updateRenderState({baseLayer:m}),e.setPixelRatio(1),e.setSize(m.framebufferWidth,m.framebufferHeight,!1),_=new pn(m.framebufferWidth,m.framebufferHeight,{format:en,type:vn,colorSpace:e.outputColorSpace,stencilBuffer:y.stencil,resolveDepthBuffer:m.ignoreDepthValues===!1,resolveStencilBuffer:m.ignoreDepthValues===!1})}_.isXRRenderTarget=!0,this.setFoveation(a),c=null,o=await r.requestReferenceSpace(l),he.setContext(r),he.start(),i.isPresenting=!0,i.dispatchEvent({type:"sessionstart"})}},this.getEnvironmentBlendMode=function(){if(r!==null)return r.environmentBlendMode},this.getDepthTexture=function(){return p.getDepthTexture()};function ee(V){for(let Y=0;Y<V.removed.length;Y++){let re=V.removed[Y],we=T.indexOf(re);we>=0&&(T[we]=null,E[we].disconnect(re))}for(let Y=0;Y<V.added.length;Y++){let re=V.added[Y],we=T.indexOf(re);if(we===-1){for(let ke=0;ke<E.length;ke++)if(ke>=T.length){T.push(re),we=ke;break}else if(T[ke]===null){T[ke]=re,we=ke;break}if(we===-1)break}let be=E[we];be&&be.connect(re)}}let W=new H,ie=new H;function pe(V,Y,re){W.setFromMatrixPosition(Y.matrixWorld),ie.setFromMatrixPosition(re.matrixWorld);let we=W.distanceTo(ie),be=Y.projectionMatrix.elements,ke=re.projectionMatrix.elements,it=be[14]/(be[10]-1),R=be[14]/(be[10]+1),Fe=(be[9]+1)/be[5],Ce=(be[9]-1)/be[5],Ie=(be[8]-1)/be[0],L=(ke[8]+1)/ke[0],me=it*Ie,te=it*L,De=we/(-Ie+L),$e=De*-Ie;if(Y.matrixWorld.decompose(V.position,V.quaternion,V.scale),V.translateX($e),V.translateZ(De),V.matrixWorld.compose(V.position,V.quaternion,V.scale),V.matrixWorldInverse.copy(V.matrixWorld).invert(),be[10]===-1)V.projectionMatrix.copy(Y.projectionMatrix),V.projectionMatrixInverse.copy(Y.projectionMatrixInverse);else{let Qe=it+De,C=R+De,x=me-$e,F=te+(we-$e),Z=Fe*R/C*Qe,ne=Ce*R/C*Qe;V.projectionMatrix.makePerspective(x,F,Z,ne,Qe,C),V.projectionMatrixInverse.copy(V.projectionMatrix).invert()}}function X(V,Y){Y===null?V.matrixWorld.copy(V.matrix):V.matrixWorld.multiplyMatrices(Y.matrixWorld,V.matrix),V.matrixWorldInverse.copy(V.matrixWorld).invert()}this.updateCamera=function(V){if(r===null)return;let Y=V.near,re=V.far;p.texture!==null&&(p.depthNear>0&&(Y=p.depthNear),p.depthFar>0&&(re=p.depthFar)),O.near=S.near=b.near=Y,O.far=S.far=b.far=re,(k!==O.near||z!==O.far)&&(r.updateRenderState({depthNear:O.near,depthFar:O.far}),k=O.near,z=O.far),O.layers.mask=V.layers.mask|6,b.layers.mask=O.layers.mask&3,S.layers.mask=O.layers.mask&5;let we=V.parent,be=O.cameras;X(O,we);for(let ke=0;ke<be.length;ke++)X(be[ke],we);be.length===2?pe(O,b,S):O.projectionMatrix.copy(b.projectionMatrix),ae(V,O,we)};function ae(V,Y,re){re===null?V.matrix.copy(Y.matrixWorld):(V.matrix.copy(re.matrixWorld),V.matrix.invert(),V.matrix.multiply(Y.matrixWorld)),V.matrix.decompose(V.position,V.quaternion,V.scale),V.updateMatrixWorld(!0),V.projectionMatrix.copy(Y.projectionMatrix),V.projectionMatrixInverse.copy(Y.projectionMatrixInverse),V.isPerspectiveCamera&&(V.fov=Zs*2*Math.atan(1/V.projectionMatrix.elements[5]),V.zoom=1)}this.getCamera=function(){return O},this.getFoveation=function(){if(!(f===null&&m===null))return a},this.setFoveation=function(V){a=V,f!==null&&(f.fixedFoveation=V),m!==null&&m.fixedFoveation!==void 0&&(m.fixedFoveation=V)},this.hasDepthSensing=function(){return p.texture!==null},this.getDepthSensingMesh=function(){return p.getMesh(O)},this.getCameraTexture=function(V){return d[V]};let de=null;function ue(V,Y){if(h=Y.getViewerPose(c||o),g=Y,h!==null){let re=h.views;m!==null&&(e.setRenderTargetFramebuffer(_,m.framebuffer),e.setRenderTarget(_));let we=!1;re.length!==O.cameras.length&&(O.cameras.length=0,we=!0);for(let R=0;R<re.length;R++){let Fe=re[R],Ce=null;if(m!==null)Ce=m.getViewport(Fe);else{let L=u.getViewSubImage(f,Fe);Ce=L.viewport,R===0&&(e.setRenderTargetTextures(_,L.colorTexture,L.depthStencilTexture),e.setRenderTarget(_))}let Ie=I[R];Ie===void 0&&(Ie=new Ct,Ie.layers.enable(R),Ie.viewport=new pt,I[R]=Ie),Ie.matrix.fromArray(Fe.transform.matrix),Ie.matrix.decompose(Ie.position,Ie.quaternion,Ie.scale),Ie.projectionMatrix.fromArray(Fe.projectionMatrix),Ie.projectionMatrixInverse.copy(Ie.projectionMatrix).invert(),Ie.viewport.set(Ce.x,Ce.y,Ce.width,Ce.height),R===0&&(O.matrix.copy(Ie.matrix),O.matrix.decompose(O.position,O.quaternion,O.scale)),we===!0&&O.cameras.push(Ie)}let be=r.enabledFeatures;if(be&&be.includes("depth-sensing")&&r.depthUsage=="gpu-optimized"&&v){u=i.getBinding();let R=u.getDepthInformation(re[0]);R&&R.isValid&&R.texture&&p.init(R,r.renderState)}if(be&&be.includes("camera-access")&&v){e.state.unbindTexture(),u=i.getBinding();for(let R=0;R<re.length;R++){let Fe=re[R].camera;if(Fe){let Ce=d[Fe];Ce||(Ce=new Xr,d[Fe]=Ce);let Ie=u.getCameraImage(Fe);Ce.sourceTexture=Ie}}}}for(let re=0;re<E.length;re++){let we=T[re],be=E[re];we!==null&&be!==void 0&&be.update(we,Y,c||o)}de&&de(V,Y),Y.detectedPlanes&&i.dispatchEvent({type:"planesdetected",data:Y}),g=null}let he=new Th;he.setAnimationLoop(ue),this.setAnimationLoop=function(V){de=V},this.dispose=function(){}}},Ai=new mn,av=new yt;function lv(n,e){function t(p,d){p.matrixAutoUpdate===!0&&p.updateMatrix(),d.value.copy(p.matrix)}function i(p,d){d.color.getRGB(p.fogColor.value,Ll(n)),d.isFog?(p.fogNear.value=d.near,p.fogFar.value=d.far):d.isFogExp2&&(p.fogDensity.value=d.density)}function r(p,d,y,M,_){d.isMeshBasicMaterial||d.isMeshLambertMaterial?s(p,d):d.isMeshToonMaterial?(s(p,d),u(p,d)):d.isMeshPhongMaterial?(s(p,d),h(p,d)):d.isMeshStandardMaterial?(s(p,d),f(p,d),d.isMeshPhysicalMaterial&&m(p,d,_)):d.isMeshMatcapMaterial?(s(p,d),g(p,d)):d.isMeshDepthMaterial?s(p,d):d.isMeshDistanceMaterial?(s(p,d),v(p,d)):d.isMeshNormalMaterial?s(p,d):d.isLineBasicMaterial?(o(p,d),d.isLineDashedMaterial&&l(p,d)):d.isPointsMaterial?a(p,d,y,M):d.isSpriteMaterial?c(p,d):d.isShadowMaterial?(p.color.value.copy(d.color),p.opacity.value=d.opacity):d.isShaderMaterial&&(d.uniformsNeedUpdate=!1)}function s(p,d){p.opacity.value=d.opacity,d.color&&p.diffuse.value.copy(d.color),d.emissive&&p.emissive.value.copy(d.emissive).multiplyScalar(d.emissiveIntensity),d.map&&(p.map.value=d.map,t(d.map,p.mapTransform)),d.alphaMap&&(p.alphaMap.value=d.alphaMap,t(d.alphaMap,p.alphaMapTransform)),d.bumpMap&&(p.bumpMap.value=d.bumpMap,t(d.bumpMap,p.bumpMapTransform),p.bumpScale.value=d.bumpScale,d.side===Nt&&(p.bumpScale.value*=-1)),d.normalMap&&(p.normalMap.value=d.normalMap,t(d.normalMap,p.normalMapTransform),p.normalScale.value.copy(d.normalScale),d.side===Nt&&p.normalScale.value.negate()),d.displacementMap&&(p.displacementMap.value=d.displacementMap,t(d.displacementMap,p.displacementMapTransform),p.displacementScale.value=d.displacementScale,p.displacementBias.value=d.displacementBias),d.emissiveMap&&(p.emissiveMap.value=d.emissiveMap,t(d.emissiveMap,p.emissiveMapTransform)),d.specularMap&&(p.specularMap.value=d.specularMap,t(d.specularMap,p.specularMapTransform)),d.alphaTest>0&&(p.alphaTest.value=d.alphaTest);let y=e.get(d),M=y.envMap,_=y.envMapRotation;M&&(p.envMap.value=M,Ai.copy(_),Ai.x*=-1,Ai.y*=-1,Ai.z*=-1,M.isCubeTexture&&M.isRenderTargetTexture===!1&&(Ai.y*=-1,Ai.z*=-1),p.envMapRotation.value.setFromMatrix4(av.makeRotationFromEuler(Ai)),p.flipEnvMap.value=M.isCubeTexture&&M.isRenderTargetTexture===!1?-1:1,p.reflectivity.value=d.reflectivity,p.ior.value=d.ior,p.refractionRatio.value=d.refractionRatio),d.lightMap&&(p.lightMap.value=d.lightMap,p.lightMapIntensity.value=d.lightMapIntensity,t(d.lightMap,p.lightMapTransform)),d.aoMap&&(p.aoMap.value=d.aoMap,p.aoMapIntensity.value=d.aoMapIntensity,t(d.aoMap,p.aoMapTransform))}function o(p,d){p.diffuse.value.copy(d.color),p.opacity.value=d.opacity,d.map&&(p.map.value=d.map,t(d.map,p.mapTransform))}function l(p,d){p.dashSize.value=d.dashSize,p.totalSize.value=d.dashSize+d.gapSize,p.scale.value=d.scale}function a(p,d,y,M){p.diffuse.value.copy(d.color),p.opacity.value=d.opacity,p.size.value=d.size*y,p.scale.value=M*.5,d.map&&(p.map.value=d.map,t(d.map,p.uvTransform)),d.alphaMap&&(p.alphaMap.value=d.alphaMap,t(d.alphaMap,p.alphaMapTransform)),d.alphaTest>0&&(p.alphaTest.value=d.alphaTest)}function c(p,d){p.diffuse.value.copy(d.color),p.opacity.value=d.opacity,p.rotation.value=d.rotation,d.map&&(p.map.value=d.map,t(d.map,p.mapTransform)),d.alphaMap&&(p.alphaMap.value=d.alphaMap,t(d.alphaMap,p.alphaMapTransform)),d.alphaTest>0&&(p.alphaTest.value=d.alphaTest)}function h(p,d){p.specular.value.copy(d.specular),p.shininess.value=Math.max(d.shininess,1e-4)}function u(p,d){d.gradientMap&&(p.gradientMap.value=d.gradientMap)}function f(p,d){p.metalness.value=d.metalness,d.metalnessMap&&(p.metalnessMap.value=d.metalnessMap,t(d.metalnessMap,p.metalnessMapTransform)),p.roughness.value=d.roughness,d.roughnessMap&&(p.roughnessMap.value=d.roughnessMap,t(d.roughnessMap,p.roughnessMapTransform)),d.envMap&&(p.envMapIntensity.value=d.envMapIntensity)}function m(p,d,y){p.ior.value=d.ior,d.sheen>0&&(p.sheenColor.value.copy(d.sheenColor).multiplyScalar(d.sheen),p.sheenRoughness.value=d.sheenRoughness,d.sheenColorMap&&(p.sheenColorMap.value=d.sheenColorMap,t(d.sheenColorMap,p.sheenColorMapTransform)),d.sheenRoughnessMap&&(p.sheenRoughnessMap.value=d.sheenRoughnessMap,t(d.sheenRoughnessMap,p.sheenRoughnessMapTransform))),d.clearcoat>0&&(p.clearcoat.value=d.clearcoat,p.clearcoatRoughness.value=d.clearcoatRoughness,d.clearcoatMap&&(p.clearcoatMap.value=d.clearcoatMap,t(d.clearcoatMap,p.clearcoatMapTransform)),d.clearcoatRoughnessMap&&(p.clearcoatRoughnessMap.value=d.clearcoatRoughnessMap,t(d.clearcoatRoughnessMap,p.clearcoatRoughnessMapTransform)),d.clearcoatNormalMap&&(p.clearcoatNormalMap.value=d.clearcoatNormalMap,t(d.clearcoatNormalMap,p.clearcoatNormalMapTransform),p.clearcoatNormalScale.value.copy(d.clearcoatNormalScale),d.side===Nt&&p.clearcoatNormalScale.value.negate())),d.dispersion>0&&(p.dispersion.value=d.dispersion),d.iridescence>0&&(p.iridescence.value=d.iridescence,p.iridescenceIOR.value=d.iridescenceIOR,p.iridescenceThicknessMinimum.value=d.iridescenceThicknessRange[0],p.iridescenceThicknessMaximum.value=d.iridescenceThicknessRange[1],d.iridescenceMap&&(p.iridescenceMap.value=d.iridescenceMap,t(d.iridescenceMap,p.iridescenceMapTransform)),d.iridescenceThicknessMap&&(p.iridescenceThicknessMap.value=d.iridescenceThicknessMap,t(d.iridescenceThicknessMap,p.iridescenceThicknessMapTransform))),d.transmission>0&&(p.transmission.value=d.transmission,p.transmissionSamplerMap.value=y.texture,p.transmissionSamplerSize.value.set(y.width,y.height),d.transmissionMap&&(p.transmissionMap.value=d.transmissionMap,t(d.transmissionMap,p.transmissionMapTransform)),p.thickness.value=d.thickness,d.thicknessMap&&(p.thicknessMap.value=d.thicknessMap,t(d.thicknessMap,p.thicknessMapTransform)),p.attenuationDistance.value=d.attenuationDistance,p.attenuationColor.value.copy(d.attenuationColor)),d.anisotropy>0&&(p.anisotropyVector.value.set(d.anisotropy*Math.cos(d.anisotropyRotation),d.anisotropy*Math.sin(d.anisotropyRotation)),d.anisotropyMap&&(p.anisotropyMap.value=d.anisotropyMap,t(d.anisotropyMap,p.anisotropyMapTransform))),p.specularIntensity.value=d.specularIntensity,p.specularColor.value.copy(d.specularColor),d.specularColorMap&&(p.specularColorMap.value=d.specularColorMap,t(d.specularColorMap,p.specularColorMapTransform)),d.specularIntensityMap&&(p.specularIntensityMap.value=d.specularIntensityMap,t(d.specularIntensityMap,p.specularIntensityMapTransform))}function g(p,d){d.matcap&&(p.matcap.value=d.matcap)}function v(p,d){let y=e.get(d).light;p.referencePosition.value.setFromMatrixPosition(y.matrixWorld),p.nearDistance.value=y.shadow.camera.near,p.farDistance.value=y.shadow.camera.far}return{refreshFogUniforms:i,refreshMaterialUniforms:r}}function cv(n,e,t,i){let r={},s={},o=[],l=n.getParameter(n.MAX_UNIFORM_BUFFER_BINDINGS);function a(y,M){let _=M.program;i.uniformBlockBinding(y,_)}function c(y,M){let _=r[y.id];_===void 0&&(g(y),_=h(y),r[y.id]=_,y.addEventListener("dispose",p));let E=M.program;i.updateUBOMapping(y,E);let T=e.render.frame;s[y.id]!==T&&(f(y),s[y.id]=T)}function h(y){let M=u();y.__bindingPointIndex=M;let _=n.createBuffer(),E=y.__size,T=y.usage;return n.bindBuffer(n.UNIFORM_BUFFER,_),n.bufferData(n.UNIFORM_BUFFER,E,T),n.bindBuffer(n.UNIFORM_BUFFER,null),n.bindBufferBase(n.UNIFORM_BUFFER,M,_),_}function u(){for(let y=0;y<l;y++)if(o.indexOf(y)===-1)return o.push(y),y;return console.error("THREE.WebGLRenderer: Maximum number of simultaneously usable uniforms groups reached."),0}function f(y){let M=r[y.id],_=y.uniforms,E=y.__cache;n.bindBuffer(n.UNIFORM_BUFFER,M);for(let T=0,A=_.length;T<A;T++){let P=Array.isArray(_[T])?_[T]:[_[T]];for(let b=0,S=P.length;b<S;b++){let I=P[b];if(m(I,T,b,E)===!0){let O=I.__offset,k=Array.isArray(I.value)?I.value:[I.value],z=0;for(let B=0;B<k.length;B++){let q=k[B],ee=v(q);typeof q=="number"||typeof q=="boolean"?(I.__data[0]=q,n.bufferSubData(n.UNIFORM_BUFFER,O+z,I.__data)):q.isMatrix3?(I.__data[0]=q.elements[0],I.__data[1]=q.elements[1],I.__data[2]=q.elements[2],I.__data[3]=0,I.__data[4]=q.elements[3],I.__data[5]=q.elements[4],I.__data[6]=q.elements[5],I.__data[7]=0,I.__data[8]=q.elements[6],I.__data[9]=q.elements[7],I.__data[10]=q.elements[8],I.__data[11]=0):(q.toArray(I.__data,z),z+=ee.storage/Float32Array.BYTES_PER_ELEMENT)}n.bufferSubData(n.UNIFORM_BUFFER,O,I.__data)}}}n.bindBuffer(n.UNIFORM_BUFFER,null)}function m(y,M,_,E){let T=y.value,A=M+"_"+_;if(E[A]===void 0)return typeof T=="number"||typeof T=="boolean"?E[A]=T:E[A]=T.clone(),!0;{let P=E[A];if(typeof T=="number"||typeof T=="boolean"){if(P!==T)return E[A]=T,!0}else if(P.equals(T)===!1)return P.copy(T),!0}return!1}function g(y){let M=y.uniforms,_=0,E=16;for(let A=0,P=M.length;A<P;A++){let b=Array.isArray(M[A])?M[A]:[M[A]];for(let S=0,I=b.length;S<I;S++){let O=b[S],k=Array.isArray(O.value)?O.value:[O.value];for(let z=0,B=k.length;z<B;z++){let q=k[z],ee=v(q),W=_%E,ie=W%ee.boundary,pe=W+ie;_+=ie,pe!==0&&E-pe<ee.storage&&(_+=E-pe),O.__data=new Float32Array(ee.storage/Float32Array.BYTES_PER_ELEMENT),O.__offset=_,_+=ee.storage}}}let T=_%E;return T>0&&(_+=E-T),y.__size=_,y.__cache={},this}function v(y){let M={boundary:0,storage:0};return typeof y=="number"||typeof y=="boolean"?(M.boundary=4,M.storage=4):y.isVector2?(M.boundary=8,M.storage=8):y.isVector3||y.isColor?(M.boundary=16,M.storage=12):y.isVector4?(M.boundary=16,M.storage=16):y.isMatrix3?(M.boundary=48,M.storage=48):y.isMatrix4?(M.boundary=64,M.storage=64):y.isTexture?console.warn("THREE.WebGLRenderer: Texture samplers can not be part of an uniforms group."):console.warn("THREE.WebGLRenderer: Unsupported uniform value type.",y),M}function p(y){let M=y.target;M.removeEventListener("dispose",p);let _=o.indexOf(M.__bindingPointIndex);o.splice(_,1),n.deleteBuffer(r[M.id]),delete r[M.id],delete s[M.id]}function d(){for(let y in r)n.deleteBuffer(r[y]);o=[],r={},s={}}return{bind:a,update:c,dispose:d}}var fa=class{constructor(e={}){let{canvas:t=$u(),context:i=null,depth:r=!0,stencil:s=!1,alpha:o=!1,antialias:l=!1,premultipliedAlpha:a=!0,preserveDrawingBuffer:c=!1,powerPreference:h="default",failIfMajorPerformanceCaveat:u=!1,reversedDepthBuffer:f=!1}=e;this.isWebGLRenderer=!0;let m;if(i!==null){if(typeof WebGLRenderingContext<"u"&&i instanceof WebGLRenderingContext)throw new Error("THREE.WebGLRenderer: WebGL 1 is not supported since r163.");m=i.getContextAttributes().alpha}else m=o;let g=new Uint32Array(4),v=new Int32Array(4),p=null,d=null,y=[],M=[];this.domElement=t,this.debug={checkShaderErrors:!0,onShaderError:null},this.autoClear=!0,this.autoClearColor=!0,this.autoClearDepth=!0,this.autoClearStencil=!0,this.sortObjects=!0,this.clippingPlanes=[],this.localClippingEnabled=!1,this.toneMapping=Fn,this.toneMappingExposure=1,this.transmissionResolutionScale=1;let _=this,E=!1;this._outputColorSpace=Wt;let T=0,A=0,P=null,b=-1,S=null,I=new pt,O=new pt,k=null,z=new We(0),B=0,q=t.width,ee=t.height,W=1,ie=null,pe=null,X=new pt(0,0,q,ee),ae=new pt(0,0,q,ee),de=!1,ue=new Wr,he=!1,V=!1,Y=new yt,re=new H,we=new pt,be={background:null,fog:null,environment:null,overrideMaterial:null,isScene:!0},ke=!1;function it(){return P===null?W:1}let R=i;function Fe(w,N){return t.getContext(w,N)}try{let w={alpha:!0,depth:r,stencil:s,antialias:l,premultipliedAlpha:a,preserveDrawingBuffer:c,powerPreference:h,failIfMajorPerformanceCaveat:u};if("setAttribute"in t&&t.setAttribute("data-engine",`three.js r${"180"}`),t.addEventListener("webglcontextlost",ge,!1),t.addEventListener("webglcontextrestored",Me,!1),t.addEventListener("webglcontextcreationerror",se,!1),R===null){let N="webgl2";if(R=Fe(N,w),R===null)throw Fe(N)?new Error("Error creating WebGL context with your selected attributes."):new Error("Error creating WebGL context.")}}catch(w){throw console.error("THREE.WebGLRenderer: "+w.message),w}let Ce,Ie,L,me,te,De,$e,Qe,C,x,F,Z,ne,K,Le,fe,Ae,Re,le,xe,Be,Pe,ye,Ge;function D(){Ce=new Ag(R),Ce.init(),Pe=new rv(R,Ce),Ie=new xg(R,Ce,e,Pe),L=new nv(R,Ce),Ie.reversedDepthBuffer&&f&&L.buffers.depth.setReversed(!0),me=new Pg(R),te=new G0,De=new iv(R,Ce,L,te,Ie,Pe,me),$e=new Sg(_),Qe=new Tg(_),C=new Ff(R),ye=new yg(R,C),x=new Cg(R,C,me,ye),F=new Lg(R,x,C,me),le=new Ig(R,Ie,De),fe=new bg(te),Z=new H0(_,$e,Qe,Ce,Ie,ye,fe),ne=new lv(_,te),K=new j0,Le=new J0(Ce),Re=new vg(_,$e,Qe,L,F,m,a),Ae=new ev(_,F,Ie),Ge=new cv(R,me,Ie,L),xe=new _g(R,Ce,me),Be=new Rg(R,Ce,me),me.programs=Z.programs,_.capabilities=Ie,_.extensions=Ce,_.properties=te,_.renderLists=K,_.shadowMap=Ae,_.state=L,_.info=me}D();let ce=new Kl(_,R);this.xr=ce,this.getContext=function(){return R},this.getContextAttributes=function(){return R.getContextAttributes()},this.forceContextLoss=function(){let w=Ce.get("WEBGL_lose_context");w&&w.loseContext()},this.forceContextRestore=function(){let w=Ce.get("WEBGL_lose_context");w&&w.restoreContext()},this.getPixelRatio=function(){return W},this.setPixelRatio=function(w){w!==void 0&&(W=w,this.setSize(q,ee,!1))},this.getSize=function(w){return w.set(q,ee)},this.setSize=function(w,N,G=!0){if(ce.isPresenting){console.warn("THREE.WebGLRenderer: Can't change size while VR device is presenting.");return}q=w,ee=N,t.width=Math.floor(w*W),t.height=Math.floor(N*W),G===!0&&(t.style.width=w+"px",t.style.height=N+"px"),this.setViewport(0,0,w,N)},this.getDrawingBufferSize=function(w){return w.set(q*W,ee*W).floor()},this.setDrawingBufferSize=function(w,N,G){q=w,ee=N,W=G,t.width=Math.floor(w*G),t.height=Math.floor(N*G),this.setViewport(0,0,w,N)},this.getCurrentViewport=function(w){return w.copy(I)},this.getViewport=function(w){return w.copy(X)},this.setViewport=function(w,N,G,j){w.isVector4?X.set(w.x,w.y,w.z,w.w):X.set(w,N,G,j),L.viewport(I.copy(X).multiplyScalar(W).round())},this.getScissor=function(w){return w.copy(ae)},this.setScissor=function(w,N,G,j){w.isVector4?ae.set(w.x,w.y,w.z,w.w):ae.set(w,N,G,j),L.scissor(O.copy(ae).multiplyScalar(W).round())},this.getScissorTest=function(){return de},this.setScissorTest=function(w){L.setScissorTest(de=w)},this.setOpaqueSort=function(w){ie=w},this.setTransparentSort=function(w){pe=w},this.getClearColor=function(w){return w.copy(Re.getClearColor())},this.setClearColor=function(){Re.setClearColor(...arguments)},this.getClearAlpha=function(){return Re.getClearAlpha()},this.setClearAlpha=function(){Re.setClearAlpha(...arguments)},this.clear=function(w=!0,N=!0,G=!0){let j=0;if(w){let U=!1;if(P!==null){let oe=P.texture.format;U=oe===No||oe===Do||oe===Lo}if(U){let oe=P.texture.type,_e=oe===vn||oe===ri||oe===rr||oe===or||oe===Po||oe===Io,Ee=Re.getClearColor(),Se=Re.getClearAlpha(),Oe=Ee.r,ze=Ee.g,Ne=Ee.b;_e?(g[0]=Oe,g[1]=ze,g[2]=Ne,g[3]=Se,R.clearBufferuiv(R.COLOR,0,g)):(v[0]=Oe,v[1]=ze,v[2]=Ne,v[3]=Se,R.clearBufferiv(R.COLOR,0,v))}else j|=R.COLOR_BUFFER_BIT}N&&(j|=R.DEPTH_BUFFER_BIT),G&&(j|=R.STENCIL_BUFFER_BIT,this.state.buffers.stencil.setMask(4294967295)),R.clear(j)},this.clearColor=function(){this.clear(!0,!1,!1)},this.clearDepth=function(){this.clear(!1,!0,!1)},this.clearStencil=function(){this.clear(!1,!1,!0)},this.dispose=function(){t.removeEventListener("webglcontextlost",ge,!1),t.removeEventListener("webglcontextrestored",Me,!1),t.removeEventListener("webglcontextcreationerror",se,!1),Re.dispose(),K.dispose(),Le.dispose(),te.dispose(),$e.dispose(),Qe.dispose(),F.dispose(),ye.dispose(),Ge.dispose(),Z.dispose(),ce.dispose(),ce.removeEventListener("sessionstart",dn),ce.removeEventListener("sessionend",xc),ui.stop()};function ge(w){w.preventDefault(),console.log("THREE.WebGLRenderer: Context Lost."),E=!0}function Me(){console.log("THREE.WebGLRenderer: Context Restored."),E=!1;let w=me.autoReset,N=Ae.enabled,G=Ae.autoUpdate,j=Ae.needsUpdate,U=Ae.type;D(),me.autoReset=w,Ae.enabled=N,Ae.autoUpdate=G,Ae.needsUpdate=j,Ae.type=U}function se(w){console.error("THREE.WebGLRenderer: A WebGL context could not be created. Reason: ",w.statusMessage)}function Q(w){let N=w.target;N.removeEventListener("dispose",Q),Te(N)}function Te(w){Ve(w),te.remove(w)}function Ve(w){let N=te.get(w).programs;N!==void 0&&(N.forEach(function(G){Z.releaseProgram(G)}),w.isShaderMaterial&&Z.releaseShaderCache(w))}this.renderBufferDirect=function(w,N,G,j,U,oe){N===null&&(N=be);let _e=U.isMesh&&U.matrixWorld.determinant()<0,Ee=Nd(w,N,G,j,U);L.setMaterial(j,_e);let Se=G.index,Oe=1;if(j.wireframe===!0){if(Se=x.getWireframeAttribute(G),Se===void 0)return;Oe=2}let ze=G.drawRange,Ne=G.attributes.position,qe=ze.start*Oe,rt=(ze.start+ze.count)*Oe;oe!==null&&(qe=Math.max(qe,oe.start*Oe),rt=Math.min(rt,(oe.start+oe.count)*Oe)),Se!==null?(qe=Math.max(qe,0),rt=Math.min(rt,Se.count)):Ne!=null&&(qe=Math.max(qe,0),rt=Math.min(rt,Ne.count));let ft=rt-qe;if(ft<0||ft===1/0)return;ye.setup(U,j,Ee,G,Se);let lt,st=xe;if(Se!==null&&(lt=C.get(Se),st=Be,st.setIndex(lt)),U.isMesh)j.wireframe===!0?(L.setLineWidth(j.wireframeLinewidth*it()),st.setMode(R.LINES)):st.setMode(R.TRIANGLES);else if(U.isLine){let Ue=j.linewidth;Ue===void 0&&(Ue=1),L.setLineWidth(Ue*it()),U.isLineSegments?st.setMode(R.LINES):U.isLineLoop?st.setMode(R.LINE_LOOP):st.setMode(R.LINE_STRIP)}else U.isPoints?st.setMode(R.POINTS):U.isSprite&&st.setMode(R.TRIANGLES);if(U.isBatchedMesh)if(U._multiDrawInstances!==null)Qi("THREE.WebGLRenderer: renderMultiDrawInstances has been deprecated and will be removed in r184. Append to renderMultiDraw arguments and use indirection."),st.renderMultiDrawInstances(U._multiDrawStarts,U._multiDrawCounts,U._multiDrawCount,U._multiDrawInstances);else if(Ce.get("WEBGL_multi_draw"))st.renderMultiDraw(U._multiDrawStarts,U._multiDrawCounts,U._multiDrawCount);else{let Ue=U._multiDrawStarts,ut=U._multiDrawCounts,Ze=U._multiDrawCount,zt=Se?C.get(Se).bytesPerElement:1,Fi=te.get(j).currentProgram.getUniforms();for(let Vt=0;Vt<Ze;Vt++)Fi.setValue(R,"_gl_DrawID",Vt),st.render(Ue[Vt]/zt,ut[Vt])}else if(U.isInstancedMesh)st.renderInstances(qe,ft,U.count);else if(G.isInstancedBufferGeometry){let Ue=G._maxInstanceCount!==void 0?G._maxInstanceCount:1/0,ut=Math.min(G.instanceCount,Ue);st.renderInstances(qe,ft,ut)}else st.render(qe,ft)};function at(w,N,G){w.transparent===!0&&w.side===Qt&&w.forceSinglePass===!1?(w.side=Nt,w.needsUpdate=!0,hs(w,N,G),w.side=Ln,w.needsUpdate=!0,hs(w,N,G),w.side=Qt):hs(w,N,G)}this.compile=function(w,N,G=null){G===null&&(G=w),d=Le.get(G),d.init(N),M.push(d),G.traverseVisible(function(U){U.isLight&&U.layers.test(N.layers)&&(d.pushLight(U),U.castShadow&&d.pushShadow(U))}),w!==G&&w.traverseVisible(function(U){U.isLight&&U.layers.test(N.layers)&&(d.pushLight(U),U.castShadow&&d.pushShadow(U))}),d.setupLights();let j=new Set;return w.traverse(function(U){if(!(U.isMesh||U.isPoints||U.isLine||U.isSprite))return;let oe=U.material;if(oe)if(Array.isArray(oe))for(let _e=0;_e<oe.length;_e++){let Ee=oe[_e];at(Ee,G,U),j.add(Ee)}else at(oe,G,U),j.add(oe)}),d=M.pop(),j},this.compileAsync=function(w,N,G=null){let j=this.compile(w,N,G);return new Promise(U=>{function oe(){if(j.forEach(function(_e){te.get(_e).currentProgram.isReady()&&j.delete(_e)}),j.size===0){U(w);return}setTimeout(oe,10)}Ce.get("KHR_parallel_shader_compile")!==null?oe():setTimeout(oe,10)})};let Je=null;function Mn(w){Je&&Je(w)}function dn(){ui.stop()}function xc(){ui.start()}let ui=new Th;ui.setAnimationLoop(Mn),typeof self<"u"&&ui.setContext(self),this.setAnimationLoop=function(w){Je=w,ce.setAnimationLoop(w),w===null?ui.stop():ui.start()},ce.addEventListener("sessionstart",dn),ce.addEventListener("sessionend",xc),this.render=function(w,N){if(N!==void 0&&N.isCamera!==!0){console.error("THREE.WebGLRenderer.render: camera is not an instance of THREE.Camera.");return}if(E===!0)return;if(w.matrixWorldAutoUpdate===!0&&w.updateMatrixWorld(),N.parent===null&&N.matrixWorldAutoUpdate===!0&&N.updateMatrixWorld(),ce.enabled===!0&&ce.isPresenting===!0&&(ce.cameraAutoUpdate===!0&&ce.updateCamera(N),N=ce.getCamera()),w.isScene===!0&&w.onBeforeRender(_,w,N,P),d=Le.get(w,M.length),d.init(N),M.push(d),Y.multiplyMatrices(N.projectionMatrix,N.matrixWorldInverse),ue.setFromProjectionMatrix(Y,ln,N.reversedDepth),V=this.localClippingEnabled,he=fe.init(this.clippingPlanes,V),p=K.get(w,y.length),p.init(),y.push(p),ce.enabled===!0&&ce.isPresenting===!0){let oe=_.xr.getDepthSensingMesh();oe!==null&&Na(oe,N,-1/0,_.sortObjects)}Na(w,N,0,_.sortObjects),p.finish(),_.sortObjects===!0&&p.sort(ie,pe),ke=ce.enabled===!1||ce.isPresenting===!1||ce.hasDepthSensing()===!1,ke&&Re.addToRenderList(p,w),this.info.render.frame++,he===!0&&fe.beginShadows();let G=d.state.shadowsArray;Ae.render(G,w,N),he===!0&&fe.endShadows(),this.info.autoReset===!0&&this.info.reset();let j=p.opaque,U=p.transmissive;if(d.setupLights(),N.isArrayCamera){let oe=N.cameras;if(U.length>0)for(let _e=0,Ee=oe.length;_e<Ee;_e++){let Se=oe[_e];Sc(j,U,w,Se)}ke&&Re.render(w);for(let _e=0,Ee=oe.length;_e<Ee;_e++){let Se=oe[_e];bc(p,w,Se,Se.viewport)}}else U.length>0&&Sc(j,U,w,N),ke&&Re.render(w),bc(p,w,N);P!==null&&A===0&&(De.updateMultisampleRenderTarget(P),De.updateRenderTargetMipmap(P)),w.isScene===!0&&w.onAfterRender(_,w,N),ye.resetDefaultState(),b=-1,S=null,M.pop(),M.length>0?(d=M[M.length-1],he===!0&&fe.setGlobalState(_.clippingPlanes,d.state.camera)):d=null,y.pop(),y.length>0?p=y[y.length-1]:p=null};function Na(w,N,G,j){if(w.visible===!1)return;if(w.layers.test(N.layers)){if(w.isGroup)G=w.renderOrder;else if(w.isLOD)w.autoUpdate===!0&&w.update(N);else if(w.isLight)d.pushLight(w),w.castShadow&&d.pushShadow(w);else if(w.isSprite){if(!w.frustumCulled||ue.intersectsSprite(w)){j&&we.setFromMatrixPosition(w.matrixWorld).applyMatrix4(Y);let _e=F.update(w),Ee=w.material;Ee.visible&&p.push(w,_e,Ee,G,we.z,null)}}else if((w.isMesh||w.isLine||w.isPoints)&&(!w.frustumCulled||ue.intersectsObject(w))){let _e=F.update(w),Ee=w.material;if(j&&(w.boundingSphere!==void 0?(w.boundingSphere===null&&w.computeBoundingSphere(),we.copy(w.boundingSphere.center)):(_e.boundingSphere===null&&_e.computeBoundingSphere(),we.copy(_e.boundingSphere.center)),we.applyMatrix4(w.matrixWorld).applyMatrix4(Y)),Array.isArray(Ee)){let Se=_e.groups;for(let Oe=0,ze=Se.length;Oe<ze;Oe++){let Ne=Se[Oe],qe=Ee[Ne.materialIndex];qe&&qe.visible&&p.push(w,_e,qe,G,we.z,Ne)}}else Ee.visible&&p.push(w,_e,Ee,G,we.z,null)}}let oe=w.children;for(let _e=0,Ee=oe.length;_e<Ee;_e++)Na(oe[_e],N,G,j)}function bc(w,N,G,j){let U=w.opaque,oe=w.transmissive,_e=w.transparent;d.setupLightsView(G),he===!0&&fe.setGlobalState(_.clippingPlanes,G),j&&L.viewport(I.copy(j)),U.length>0&&us(U,N,G),oe.length>0&&us(oe,N,G),_e.length>0&&us(_e,N,G),L.buffers.depth.setTest(!0),L.buffers.depth.setMask(!0),L.buffers.color.setMask(!0),L.setPolygonOffset(!1)}function Sc(w,N,G,j){if((G.isScene===!0?G.overrideMaterial:null)!==null)return;d.state.transmissionRenderTarget[j.id]===void 0&&(d.state.transmissionRenderTarget[j.id]=new pn(1,1,{generateMipmaps:!0,type:Ce.has("EXT_color_buffer_half_float")||Ce.has("EXT_color_buffer_float")?sr:vn,minFilter:ii,samples:4,stencilBuffer:s,resolveDepthBuffer:!1,resolveStencilBuffer:!1,colorSpace:Ke.workingColorSpace}));let oe=d.state.transmissionRenderTarget[j.id],_e=j.viewport||I;oe.setSize(_e.z*_.transmissionResolutionScale,_e.w*_.transmissionResolutionScale);let Ee=_.getRenderTarget(),Se=_.getActiveCubeFace(),Oe=_.getActiveMipmapLevel();_.setRenderTarget(oe),_.getClearColor(z),B=_.getClearAlpha(),B<1&&_.setClearColor(16777215,.5),_.clear(),ke&&Re.render(G);let ze=_.toneMapping;_.toneMapping=Fn;let Ne=j.viewport;if(j.viewport!==void 0&&(j.viewport=void 0),d.setupLightsView(j),he===!0&&fe.setGlobalState(_.clippingPlanes,j),us(w,G,j),De.updateMultisampleRenderTarget(oe),De.updateRenderTargetMipmap(oe),Ce.has("WEBGL_multisampled_render_to_texture")===!1){let qe=!1;for(let rt=0,ft=N.length;rt<ft;rt++){let lt=N[rt],st=lt.object,Ue=lt.geometry,ut=lt.material,Ze=lt.group;if(ut.side===Qt&&st.layers.test(j.layers)){let zt=ut.side;ut.side=Nt,ut.needsUpdate=!0,Mc(st,G,j,Ue,ut,Ze),ut.side=zt,ut.needsUpdate=!0,qe=!0}}qe===!0&&(De.updateMultisampleRenderTarget(oe),De.updateRenderTargetMipmap(oe))}_.setRenderTarget(Ee,Se,Oe),_.setClearColor(z,B),Ne!==void 0&&(j.viewport=Ne),_.toneMapping=ze}function us(w,N,G){let j=N.isScene===!0?N.overrideMaterial:null;for(let U=0,oe=w.length;U<oe;U++){let _e=w[U],Ee=_e.object,Se=_e.geometry,Oe=_e.group,ze=_e.material;ze.allowOverride===!0&&j!==null&&(ze=j),Ee.layers.test(G.layers)&&Mc(Ee,N,G,Se,ze,Oe)}}function Mc(w,N,G,j,U,oe){w.onBeforeRender(_,N,G,j,U,oe),w.modelViewMatrix.multiplyMatrices(G.matrixWorldInverse,w.matrixWorld),w.normalMatrix.getNormalMatrix(w.modelViewMatrix),U.onBeforeRender(_,N,G,j,w,oe),U.transparent===!0&&U.side===Qt&&U.forceSinglePass===!1?(U.side=Nt,U.needsUpdate=!0,_.renderBufferDirect(G,N,j,U,w,oe),U.side=Ln,U.needsUpdate=!0,_.renderBufferDirect(G,N,j,U,w,oe),U.side=Qt):_.renderBufferDirect(G,N,j,U,w,oe),w.onAfterRender(_,N,G,j,U,oe)}function hs(w,N,G){N.isScene!==!0&&(N=be);let j=te.get(w),U=d.state.lights,oe=d.state.shadowsArray,_e=U.state.version,Ee=Z.getParameters(w,U.state,oe,N,G),Se=Z.getProgramCacheKey(Ee),Oe=j.programs;j.environment=w.isMeshStandardMaterial?N.environment:null,j.fog=N.fog,j.envMap=(w.isMeshStandardMaterial?Qe:$e).get(w.envMap||j.environment),j.envMapRotation=j.environment!==null&&w.envMap===null?N.environmentRotation:w.envMapRotation,Oe===void 0&&(w.addEventListener("dispose",Q),Oe=new Map,j.programs=Oe);let ze=Oe.get(Se);if(ze!==void 0){if(j.currentProgram===ze&&j.lightsStateVersion===_e)return Ec(w,Ee),ze}else Ee.uniforms=Z.getUniforms(w),w.onBeforeCompile(Ee,_),ze=Z.acquireProgram(Ee,Se),Oe.set(Se,ze),j.uniforms=Ee.uniforms;let Ne=j.uniforms;return(!w.isShaderMaterial&&!w.isRawShaderMaterial||w.clipping===!0)&&(Ne.clippingPlanes=fe.uniform),Ec(w,Ee),j.needsLights=Fd(w),j.lightsStateVersion=_e,j.needsLights&&(Ne.ambientLightColor.value=U.state.ambient,Ne.lightProbe.value=U.state.probe,Ne.directionalLights.value=U.state.directional,Ne.directionalLightShadows.value=U.state.directionalShadow,Ne.spotLights.value=U.state.spot,Ne.spotLightShadows.value=U.state.spotShadow,Ne.rectAreaLights.value=U.state.rectArea,Ne.ltc_1.value=U.state.rectAreaLTC1,Ne.ltc_2.value=U.state.rectAreaLTC2,Ne.pointLights.value=U.state.point,Ne.pointLightShadows.value=U.state.pointShadow,Ne.hemisphereLights.value=U.state.hemi,Ne.directionalShadowMap.value=U.state.directionalShadowMap,Ne.directionalShadowMatrix.value=U.state.directionalShadowMatrix,Ne.spotShadowMap.value=U.state.spotShadowMap,Ne.spotLightMatrix.value=U.state.spotLightMatrix,Ne.spotLightMap.value=U.state.spotLightMap,Ne.pointShadowMap.value=U.state.pointShadowMap,Ne.pointShadowMatrix.value=U.state.pointShadowMatrix),j.currentProgram=ze,j.uniformsList=null,ze}function wc(w){if(w.uniformsList===null){let N=w.currentProgram.getUniforms();w.uniformsList=ur.seqWithValue(N.seq,w.uniforms)}return w.uniformsList}function Ec(w,N){let G=te.get(w);G.outputColorSpace=N.outputColorSpace,G.batching=N.batching,G.batchingColor=N.batchingColor,G.instancing=N.instancing,G.instancingColor=N.instancingColor,G.instancingMorph=N.instancingMorph,G.skinning=N.skinning,G.morphTargets=N.morphTargets,G.morphNormals=N.morphNormals,G.morphColors=N.morphColors,G.morphTargetsCount=N.morphTargetsCount,G.numClippingPlanes=N.numClippingPlanes,G.numIntersection=N.numClipIntersection,G.vertexAlphas=N.vertexAlphas,G.vertexTangents=N.vertexTangents,G.toneMapping=N.toneMapping}function Nd(w,N,G,j,U){N.isScene!==!0&&(N=be),De.resetTextureUnits();let oe=N.fog,_e=j.isMeshStandardMaterial?N.environment:null,Ee=P===null?_.outputColorSpace:P.isXRRenderTarget===!0?P.texture.colorSpace:_i,Se=(j.isMeshStandardMaterial?Qe:$e).get(j.envMap||_e),Oe=j.vertexColors===!0&&!!G.attributes.color&&G.attributes.color.itemSize===4,ze=!!G.attributes.tangent&&(!!j.normalMap||j.anisotropy>0),Ne=!!G.morphAttributes.position,qe=!!G.morphAttributes.normal,rt=!!G.morphAttributes.color,ft=Fn;j.toneMapped&&(P===null||P.isXRRenderTarget===!0)&&(ft=_.toneMapping);let lt=G.morphAttributes.position||G.morphAttributes.normal||G.morphAttributes.color,st=lt!==void 0?lt.length:0,Ue=te.get(j),ut=d.state.lights;if(he===!0&&(V===!0||w!==S)){let Lt=w===S&&j.id===b;fe.setState(j,w,Lt)}let Ze=!1;j.version===Ue.__version?(Ue.needsLights&&Ue.lightsStateVersion!==ut.state.version||Ue.outputColorSpace!==Ee||U.isBatchedMesh&&Ue.batching===!1||!U.isBatchedMesh&&Ue.batching===!0||U.isBatchedMesh&&Ue.batchingColor===!0&&U.colorTexture===null||U.isBatchedMesh&&Ue.batchingColor===!1&&U.colorTexture!==null||U.isInstancedMesh&&Ue.instancing===!1||!U.isInstancedMesh&&Ue.instancing===!0||U.isSkinnedMesh&&Ue.skinning===!1||!U.isSkinnedMesh&&Ue.skinning===!0||U.isInstancedMesh&&Ue.instancingColor===!0&&U.instanceColor===null||U.isInstancedMesh&&Ue.instancingColor===!1&&U.instanceColor!==null||U.isInstancedMesh&&Ue.instancingMorph===!0&&U.morphTexture===null||U.isInstancedMesh&&Ue.instancingMorph===!1&&U.morphTexture!==null||Ue.envMap!==Se||j.fog===!0&&Ue.fog!==oe||Ue.numClippingPlanes!==void 0&&(Ue.numClippingPlanes!==fe.numPlanes||Ue.numIntersection!==fe.numIntersection)||Ue.vertexAlphas!==Oe||Ue.vertexTangents!==ze||Ue.morphTargets!==Ne||Ue.morphNormals!==qe||Ue.morphColors!==rt||Ue.toneMapping!==ft||Ue.morphTargetsCount!==st)&&(Ze=!0):(Ze=!0,Ue.__version=j.version);let zt=Ue.currentProgram;Ze===!0&&(zt=hs(j,N,U));let Fi=!1,Vt=!1,Mr=!1,ht=zt.getUniforms(),Kt=Ue.uniforms;if(L.useProgram(zt.program)&&(Fi=!0,Vt=!0,Mr=!0),j.id!==b&&(b=j.id,Vt=!0),Fi||S!==w){L.buffers.depth.getReversed()&&w.reversedDepth!==!0&&(w._reversedDepth=!0,w.updateProjectionMatrix()),ht.setValue(R,"projectionMatrix",w.projectionMatrix),ht.setValue(R,"viewMatrix",w.matrixWorldInverse);let Ut=ht.map.cameraPosition;Ut!==void 0&&Ut.setValue(R,re.setFromMatrixPosition(w.matrixWorld)),Ie.logarithmicDepthBuffer&&ht.setValue(R,"logDepthBufFC",2/(Math.log(w.far+1)/Math.LN2)),(j.isMeshPhongMaterial||j.isMeshToonMaterial||j.isMeshLambertMaterial||j.isMeshBasicMaterial||j.isMeshStandardMaterial||j.isShaderMaterial)&&ht.setValue(R,"isOrthographic",w.isOrthographicCamera===!0),S!==w&&(S=w,Vt=!0,Mr=!0)}if(U.isSkinnedMesh){ht.setOptional(R,U,"bindMatrix"),ht.setOptional(R,U,"bindMatrixInverse");let Lt=U.skeleton;Lt&&(Lt.boneTexture===null&&Lt.computeBoneTexture(),ht.setValue(R,"boneTexture",Lt.boneTexture,De))}U.isBatchedMesh&&(ht.setOptional(R,U,"batchingTexture"),ht.setValue(R,"batchingTexture",U._matricesTexture,De),ht.setOptional(R,U,"batchingIdTexture"),ht.setValue(R,"batchingIdTexture",U._indirectTexture,De),ht.setOptional(R,U,"batchingColorTexture"),U._colorsTexture!==null&&ht.setValue(R,"batchingColorTexture",U._colorsTexture,De));let Zt=G.morphAttributes;if((Zt.position!==void 0||Zt.normal!==void 0||Zt.color!==void 0)&&le.update(U,G,zt),(Vt||Ue.receiveShadow!==U.receiveShadow)&&(Ue.receiveShadow=U.receiveShadow,ht.setValue(R,"receiveShadow",U.receiveShadow)),j.isMeshGouraudMaterial&&j.envMap!==null&&(Kt.envMap.value=Se,Kt.flipEnvMap.value=Se.isCubeTexture&&Se.isRenderTargetTexture===!1?-1:1),j.isMeshStandardMaterial&&j.envMap===null&&N.environment!==null&&(Kt.envMapIntensity.value=N.environmentIntensity),Vt&&(ht.setValue(R,"toneMappingExposure",_.toneMappingExposure),Ue.needsLights&&Ud(Kt,Mr),oe&&j.fog===!0&&ne.refreshFogUniforms(Kt,oe),ne.refreshMaterialUniforms(Kt,j,W,ee,d.state.transmissionRenderTarget[w.id]),ur.upload(R,wc(Ue),Kt,De)),j.isShaderMaterial&&j.uniformsNeedUpdate===!0&&(ur.upload(R,wc(Ue),Kt,De),j.uniformsNeedUpdate=!1),j.isSpriteMaterial&&ht.setValue(R,"center",U.center),ht.setValue(R,"modelViewMatrix",U.modelViewMatrix),ht.setValue(R,"normalMatrix",U.normalMatrix),ht.setValue(R,"modelMatrix",U.matrixWorld),j.isShaderMaterial||j.isRawShaderMaterial){let Lt=j.uniformsGroups;for(let Ut=0,Ua=Lt.length;Ut<Ua;Ut++){let hi=Lt[Ut];Ge.update(hi,zt),Ge.bind(hi,zt)}}return zt}function Ud(w,N){w.ambientLightColor.needsUpdate=N,w.lightProbe.needsUpdate=N,w.directionalLights.needsUpdate=N,w.directionalLightShadows.needsUpdate=N,w.pointLights.needsUpdate=N,w.pointLightShadows.needsUpdate=N,w.spotLights.needsUpdate=N,w.spotLightShadows.needsUpdate=N,w.rectAreaLights.needsUpdate=N,w.hemisphereLights.needsUpdate=N}function Fd(w){return w.isMeshLambertMaterial||w.isMeshToonMaterial||w.isMeshPhongMaterial||w.isMeshStandardMaterial||w.isShadowMaterial||w.isShaderMaterial&&w.lights===!0}this.getActiveCubeFace=function(){return T},this.getActiveMipmapLevel=function(){return A},this.getRenderTarget=function(){return P},this.setRenderTargetTextures=function(w,N,G){let j=te.get(w);j.__autoAllocateDepthBuffer=w.resolveDepthBuffer===!1,j.__autoAllocateDepthBuffer===!1&&(j.__useRenderToTexture=!1),te.get(w.texture).__webglTexture=N,te.get(w.depthTexture).__webglTexture=j.__autoAllocateDepthBuffer?void 0:G,j.__hasExternalTextures=!0},this.setRenderTargetFramebuffer=function(w,N){let G=te.get(w);G.__webglFramebuffer=N,G.__useDefaultFramebuffer=N===void 0};let Od=R.createFramebuffer();this.setRenderTarget=function(w,N=0,G=0){P=w,T=N,A=G;let j=!0,U=null,oe=!1,_e=!1;if(w){let Se=te.get(w);if(Se.__useDefaultFramebuffer!==void 0)L.bindFramebuffer(R.FRAMEBUFFER,null),j=!1;else if(Se.__webglFramebuffer===void 0)De.setupRenderTarget(w);else if(Se.__hasExternalTextures)De.rebindTextures(w,te.get(w.texture).__webglTexture,te.get(w.depthTexture).__webglTexture);else if(w.depthBuffer){let Ne=w.depthTexture;if(Se.__boundDepthTexture!==Ne){if(Ne!==null&&te.has(Ne)&&(w.width!==Ne.image.width||w.height!==Ne.image.height))throw new Error("WebGLRenderTarget: Attached DepthTexture is initialized to the incorrect size.");De.setupDepthRenderbuffer(w)}}let Oe=w.texture;(Oe.isData3DTexture||Oe.isDataArrayTexture||Oe.isCompressedArrayTexture)&&(_e=!0);let ze=te.get(w).__webglFramebuffer;w.isWebGLCubeRenderTarget?(Array.isArray(ze[N])?U=ze[N][G]:U=ze[N],oe=!0):w.samples>0&&De.useMultisampledRTT(w)===!1?U=te.get(w).__webglMultisampledFramebuffer:Array.isArray(ze)?U=ze[G]:U=ze,I.copy(w.viewport),O.copy(w.scissor),k=w.scissorTest}else I.copy(X).multiplyScalar(W).floor(),O.copy(ae).multiplyScalar(W).floor(),k=de;if(G!==0&&(U=Od),L.bindFramebuffer(R.FRAMEBUFFER,U)&&j&&L.drawBuffers(w,U),L.viewport(I),L.scissor(O),L.setScissorTest(k),oe){let Se=te.get(w.texture);R.framebufferTexture2D(R.FRAMEBUFFER,R.COLOR_ATTACHMENT0,R.TEXTURE_CUBE_MAP_POSITIVE_X+N,Se.__webglTexture,G)}else if(_e){let Se=N;for(let Oe=0;Oe<w.textures.length;Oe++){let ze=te.get(w.textures[Oe]);R.framebufferTextureLayer(R.FRAMEBUFFER,R.COLOR_ATTACHMENT0+Oe,ze.__webglTexture,G,Se)}}else if(w!==null&&G!==0){let Se=te.get(w.texture);R.framebufferTexture2D(R.FRAMEBUFFER,R.COLOR_ATTACHMENT0,R.TEXTURE_2D,Se.__webglTexture,G)}b=-1},this.readRenderTargetPixels=function(w,N,G,j,U,oe,_e,Ee=0){if(!(w&&w.isWebGLRenderTarget)){console.error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");return}let Se=te.get(w).__webglFramebuffer;if(w.isWebGLCubeRenderTarget&&_e!==void 0&&(Se=Se[_e]),Se){L.bindFramebuffer(R.FRAMEBUFFER,Se);try{let Oe=w.textures[Ee],ze=Oe.format,Ne=Oe.type;if(!Ie.textureFormatReadable(ze)){console.error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not in RGBA or implementation defined format.");return}if(!Ie.textureTypeReadable(Ne)){console.error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not in UnsignedByteType or implementation defined type.");return}N>=0&&N<=w.width-j&&G>=0&&G<=w.height-U&&(w.textures.length>1&&R.readBuffer(R.COLOR_ATTACHMENT0+Ee),R.readPixels(N,G,j,U,Pe.convert(ze),Pe.convert(Ne),oe))}finally{let Oe=P!==null?te.get(P).__webglFramebuffer:null;L.bindFramebuffer(R.FRAMEBUFFER,Oe)}}},this.readRenderTargetPixelsAsync=async function(w,N,G,j,U,oe,_e,Ee=0){if(!(w&&w.isWebGLRenderTarget))throw new Error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");let Se=te.get(w).__webglFramebuffer;if(w.isWebGLCubeRenderTarget&&_e!==void 0&&(Se=Se[_e]),Se)if(N>=0&&N<=w.width-j&&G>=0&&G<=w.height-U){L.bindFramebuffer(R.FRAMEBUFFER,Se);let Oe=w.textures[Ee],ze=Oe.format,Ne=Oe.type;if(!Ie.textureFormatReadable(ze))throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in RGBA or implementation defined format.");if(!Ie.textureTypeReadable(Ne))throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in UnsignedByteType or implementation defined type.");let qe=R.createBuffer();R.bindBuffer(R.PIXEL_PACK_BUFFER,qe),R.bufferData(R.PIXEL_PACK_BUFFER,oe.byteLength,R.STREAM_READ),w.textures.length>1&&R.readBuffer(R.COLOR_ATTACHMENT0+Ee),R.readPixels(N,G,j,U,Pe.convert(ze),Pe.convert(Ne),0);let rt=P!==null?te.get(P).__webglFramebuffer:null;L.bindFramebuffer(R.FRAMEBUFFER,rt);let ft=R.fenceSync(R.SYNC_GPU_COMMANDS_COMPLETE,0);return R.flush(),await Qu(R,ft,4),R.bindBuffer(R.PIXEL_PACK_BUFFER,qe),R.getBufferSubData(R.PIXEL_PACK_BUFFER,0,oe),R.deleteBuffer(qe),R.deleteSync(ft),oe}else throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: requested read bounds are out of range.")},this.copyFramebufferToTexture=function(w,N=null,G=0){let j=Math.pow(2,-G),U=Math.floor(w.image.width*j),oe=Math.floor(w.image.height*j),_e=N!==null?N.x:0,Ee=N!==null?N.y:0;De.setTexture2D(w,0),R.copyTexSubImage2D(R.TEXTURE_2D,G,0,0,_e,Ee,U,oe),L.unbindTexture()};let kd=R.createFramebuffer(),Bd=R.createFramebuffer();this.copyTextureToTexture=function(w,N,G=null,j=null,U=0,oe=null){oe===null&&(U!==0?(Qi("WebGLRenderer: copyTextureToTexture function signature has changed to support src and dst mipmap levels."),oe=U,U=0):oe=0);let _e,Ee,Se,Oe,ze,Ne,qe,rt,ft,lt=w.isCompressedTexture?w.mipmaps[oe]:w.image;if(G!==null)_e=G.max.x-G.min.x,Ee=G.max.y-G.min.y,Se=G.isBox3?G.max.z-G.min.z:1,Oe=G.min.x,ze=G.min.y,Ne=G.isBox3?G.min.z:0;else{let Zt=Math.pow(2,-U);_e=Math.floor(lt.width*Zt),Ee=Math.floor(lt.height*Zt),w.isDataArrayTexture?Se=lt.depth:w.isData3DTexture?Se=Math.floor(lt.depth*Zt):Se=1,Oe=0,ze=0,Ne=0}j!==null?(qe=j.x,rt=j.y,ft=j.z):(qe=0,rt=0,ft=0);let st=Pe.convert(N.format),Ue=Pe.convert(N.type),ut;N.isData3DTexture?(De.setTexture3D(N,0),ut=R.TEXTURE_3D):N.isDataArrayTexture||N.isCompressedArrayTexture?(De.setTexture2DArray(N,0),ut=R.TEXTURE_2D_ARRAY):(De.setTexture2D(N,0),ut=R.TEXTURE_2D),R.pixelStorei(R.UNPACK_FLIP_Y_WEBGL,N.flipY),R.pixelStorei(R.UNPACK_PREMULTIPLY_ALPHA_WEBGL,N.premultiplyAlpha),R.pixelStorei(R.UNPACK_ALIGNMENT,N.unpackAlignment);let Ze=R.getParameter(R.UNPACK_ROW_LENGTH),zt=R.getParameter(R.UNPACK_IMAGE_HEIGHT),Fi=R.getParameter(R.UNPACK_SKIP_PIXELS),Vt=R.getParameter(R.UNPACK_SKIP_ROWS),Mr=R.getParameter(R.UNPACK_SKIP_IMAGES);R.pixelStorei(R.UNPACK_ROW_LENGTH,lt.width),R.pixelStorei(R.UNPACK_IMAGE_HEIGHT,lt.height),R.pixelStorei(R.UNPACK_SKIP_PIXELS,Oe),R.pixelStorei(R.UNPACK_SKIP_ROWS,ze),R.pixelStorei(R.UNPACK_SKIP_IMAGES,Ne);let ht=w.isDataArrayTexture||w.isData3DTexture,Kt=N.isDataArrayTexture||N.isData3DTexture;if(w.isDepthTexture){let Zt=te.get(w),Lt=te.get(N),Ut=te.get(Zt.__renderTarget),Ua=te.get(Lt.__renderTarget);L.bindFramebuffer(R.READ_FRAMEBUFFER,Ut.__webglFramebuffer),L.bindFramebuffer(R.DRAW_FRAMEBUFFER,Ua.__webglFramebuffer);for(let hi=0;hi<Se;hi++)ht&&(R.framebufferTextureLayer(R.READ_FRAMEBUFFER,R.COLOR_ATTACHMENT0,te.get(w).__webglTexture,U,Ne+hi),R.framebufferTextureLayer(R.DRAW_FRAMEBUFFER,R.COLOR_ATTACHMENT0,te.get(N).__webglTexture,oe,ft+hi)),R.blitFramebuffer(Oe,ze,_e,Ee,qe,rt,_e,Ee,R.DEPTH_BUFFER_BIT,R.NEAREST);L.bindFramebuffer(R.READ_FRAMEBUFFER,null),L.bindFramebuffer(R.DRAW_FRAMEBUFFER,null)}else if(U!==0||w.isRenderTargetTexture||te.has(w)){let Zt=te.get(w),Lt=te.get(N);L.bindFramebuffer(R.READ_FRAMEBUFFER,kd),L.bindFramebuffer(R.DRAW_FRAMEBUFFER,Bd);for(let Ut=0;Ut<Se;Ut++)ht?R.framebufferTextureLayer(R.READ_FRAMEBUFFER,R.COLOR_ATTACHMENT0,Zt.__webglTexture,U,Ne+Ut):R.framebufferTexture2D(R.READ_FRAMEBUFFER,R.COLOR_ATTACHMENT0,R.TEXTURE_2D,Zt.__webglTexture,U),Kt?R.framebufferTextureLayer(R.DRAW_FRAMEBUFFER,R.COLOR_ATTACHMENT0,Lt.__webglTexture,oe,ft+Ut):R.framebufferTexture2D(R.DRAW_FRAMEBUFFER,R.COLOR_ATTACHMENT0,R.TEXTURE_2D,Lt.__webglTexture,oe),U!==0?R.blitFramebuffer(Oe,ze,_e,Ee,qe,rt,_e,Ee,R.COLOR_BUFFER_BIT,R.NEAREST):Kt?R.copyTexSubImage3D(ut,oe,qe,rt,ft+Ut,Oe,ze,_e,Ee):R.copyTexSubImage2D(ut,oe,qe,rt,Oe,ze,_e,Ee);L.bindFramebuffer(R.READ_FRAMEBUFFER,null),L.bindFramebuffer(R.DRAW_FRAMEBUFFER,null)}else Kt?w.isDataTexture||w.isData3DTexture?R.texSubImage3D(ut,oe,qe,rt,ft,_e,Ee,Se,st,Ue,lt.data):N.isCompressedArrayTexture?R.compressedTexSubImage3D(ut,oe,qe,rt,ft,_e,Ee,Se,st,lt.data):R.texSubImage3D(ut,oe,qe,rt,ft,_e,Ee,Se,st,Ue,lt):w.isDataTexture?R.texSubImage2D(R.TEXTURE_2D,oe,qe,rt,_e,Ee,st,Ue,lt.data):w.isCompressedTexture?R.compressedTexSubImage2D(R.TEXTURE_2D,oe,qe,rt,lt.width,lt.height,st,lt.data):R.texSubImage2D(R.TEXTURE_2D,oe,qe,rt,_e,Ee,st,Ue,lt);R.pixelStorei(R.UNPACK_ROW_LENGTH,Ze),R.pixelStorei(R.UNPACK_IMAGE_HEIGHT,zt),R.pixelStorei(R.UNPACK_SKIP_PIXELS,Fi),R.pixelStorei(R.UNPACK_SKIP_ROWS,Vt),R.pixelStorei(R.UNPACK_SKIP_IMAGES,Mr),oe===0&&N.generateMipmaps&&R.generateMipmap(ut),L.unbindTexture()},this.initRenderTarget=function(w){te.get(w).__webglFramebuffer===void 0&&De.setupRenderTarget(w)},this.initTexture=function(w){w.isCubeTexture?De.setTextureCube(w,0):w.isData3DTexture?De.setTexture3D(w,0):w.isDataArrayTexture||w.isCompressedArrayTexture?De.setTexture2DArray(w,0):De.setTexture2D(w,0),L.unbindTexture()},this.resetState=function(){T=0,A=0,P=null,L.reset(),ye.reset()}}get coordinateSystem(){return ln}get outputColorSpace(){return this._outputColorSpace}set outputColorSpace(e){this._outputColorSpace=e;let t=this.getContext();t.drawingBufferColorSpace=Ke._getDrawingBufferColorSpace(e),t.unpackColorSpace=Ke._getUnpackColorSpace()}};var ma=Math.PI*2;function Ih(){let n=[],e=[],t=new We,i=([o,l,a],c)=>{let h=Math.cos(c),u=Math.sin(c);n.push(o*h,o*u,l);let f=.52+.26*u+.56*Math.pow(Math.abs(.83*h-.5578*u),10);t.setHex(a).multiplyScalar(f),e.push(t.r,t.g,t.b)};function r(o,l,a,...c){for(let h=1;h<=a;h++){let u=o+(l-o)*(h-1)/a,f=o+(l-o)*h/a;for(let m=1;m<c.length;m++){let g=c[m-1],v=c[m];i(g,u),i(v,u),i(v,f),i(v,f),i(g,f),i(g,u)}}}r(0,ma,108,[43,5,463653],[44,7,3637144],[45,7,1457496],[46,4,200998],[72,4,336181],[74,1,1335430]);for(let o=0;o<12;o++){let l=o*ma/12;r(l-.148,l+.148,8,[49,9,1786195],[52,14,1073538],[63,14,471371],[67,14,1663883],[70,9,865104]);let a=l+ma/24;r(a-.087,a+.087,5,[44,6,530737],[48,13,2441825],[50,15,5153211],[52,15,797508],[56,12,135973],[67,12,1058625],[70,15,4612981],[73,13,1519691],[76,3,600388]),r(a-.05,a+.05,4,[55,13,270644],[66,13,400687]);let c=o%3===1?16755788:5303039;r(a-.037,a+.037,4,[56,13.5,c],[58,13.5,c]),r(a-.027,a+.027,4,[59,13.5,c],[60,13.5,1651793]);for(let h of[-1,1]){let u=a+h*.077;r(u-.004,u+.004,1,[51,15.1,8903935],[62,13,1662322],[69,15.1,870495])}}let s=new kt;return s.setAttribute("position",new _t(n,3)),s.setAttribute("color",new _t(e,3)),new Dt(s,new ei({vertexColors:!0,side:Qt,toneMapped:!1}))}function Lh(){let n=[],e=[],t=[],i=[[0,16187391,1],[3.5,14810623,1],[6.5,8120831,.91],[11,49151,.44],[15,30975,.14],[16.5,9894655,.2],[18,513791,.37],[20,554729,.12],[29,834559,.03],[38,622335,0]],r=56;for(let o=0;o<i.length;o++){let[l,a,c]=i[o],h=new We(a);for(let u=0;u<r;u++){let f=ma*u/r,m=o*r+u,g=o*r+(u+1)%r;n.push(l*Math.cos(f),l*Math.sin(f),0),e.push(h.r,h.g,h.b,c),o&&t.push(m-r,m,g,g,g-r,m-r)}}let s=new kt;return s.setAttribute("position",new _t(n,3)),s.setAttribute("color",new _t(e,4)),s.setIndex(t),new Dt(s,new ei({transparent:!0,vertexColors:!0,blending:Si,depthWrite:!1,toneMapped:!1}))}var tn=Math.PI*2,Pt=new We("#31dfff"),kn=new We("#bcefff"),Jl=new We("#ff9522"),Pi=new We("#338cef"),mt=(n,e,t)=>[n*Math.cos(e),n*Math.sin(e),t],Ii=class{positions=[];colours=[];line(e,t,i,r=1){this.positions.push(...e,...t);for(let s=0;s<2;s++)this.colours.push(i.r*r,i.g*r,i.b*r)}arc(e,t,i,r,s=0,o=tn){let l=Math.max(2,Math.ceil(o*Math.sqrt(e)*3.2)),a=mt(e,s,t);for(let c=1;c<=l;c++){let h=mt(e,s+o*c/l,t);this.line(a,h,i,r),a=h}}band(e,t,i,r,s,o,l){for(let a=0;a<i;a+=.26)this.arc(e+a,t,r,s,o,l)}mesh(e){let t=new kt;return t.setAttribute("position",new _t(this.positions,3)),t.setAttribute("color",new _t(this.colours,3)),new jr(t,e)}};function uv(){let n=new Ii,e=[[48,5],[48,12],[52,16],[67,16],[70,13],[70,-4],[65,-9],[53,-9],[48,-4],[48,5]];for(let t=0;t<12;t++){let i=tn*t/12,r=.153;for(let l=-7;l<=7;l++){let a=i+r*l/7;for(let c=1;c<e.length;c++){let[h,u]=e[c-1],[f,m]=e[c],g=u+m>20;n.line(mt(h,a,u),mt(f,a+.006,m),g?Math.abs(l)===7?kn:Pt:Pi,g?.46:.095)}}for(let[l,a]of e)n.arc(l,a,Pt,a>0?.2:.04,i-r,r*2);n.band(51,16,1.3,kn,.6,i-r,r*2),n.band(64,16,.9,Pt,.38,i-r,r*2);let s=i+tn/24,o=t%3===1?Jl:Pt;n.band(56,14,1.75,o,.58,s-.043,.086);for(let l of[-1,1]){let a=s+l*.06;n.line(mt(51,a,16),mt(55,a,14),kn,.58),n.line(mt(55,a,14),mt(67,a,14),Pt,.32),n.line(mt(67,a,14),mt(70,a,16),kn,.68)}for(let l=0;l<3;l++)n.arc(62+l*1.75,14,o,.45,s-.03,.06);for(let l of[-.066,.066])n.line(mt(45,s+l,6),mt(76,s+l,1),Pt,.28)}for(let t=0;t<3;t++)n.arc(47,-6+t*5,Pt,.34),n.arc(72,-8+t*6,Pi,.34);return n}function hv(){let n=new Ii;for(let e of[74,77,83,90,91])n.arc(e,-2,Pt,.25);for(let e=0;e<240;e++){let t=tn*e/240,i=e%10===0;n.line(mt(78,t,0),mt(i?85:80,t,0),i?kn:Pt,i?.62:.26),i&&n.line(mt(88,t,1),mt(87,t-.04,-13),Pi,.4)}for(let e=0;e<8;e++){let t=tn*e/8;n.band(86,1,1,Pt,.45,t+.05,.55),n.arc(87,-13,Pi,.45,t,.6),n.arc(94,1,Pt,.19,t+.08,.68),n.band(86,1,2,e%2?Pt:Jl,.72,t+.625,.072)}return n}function dv(){let n=new Ii;for(let e of[23,26,32,35,39,43])n.arc(e,9,Pt,.7);n.arc(37,-7,Pi,.5);for(let e=0;e<120;e++){let t=tn*e/120;n.line(mt(38,t,9),mt(44,t+.035,5),Pt,e%10===0?1:.46),n.line(mt(37,t,-7),mt(31,t+.18,10),Pi,.12)}for(let e=0;e<6;e++){let t=tn*e/6;n.band(28,11,2.1,kn,.6,t,.75),n.band(28,11,2.1,e%3===0?Jl:Pt,.57,t+.8,.115)}return n}function fv(){let n=new Ii,e=(t,i)=>mt(17*Math.cos(t),i,17*Math.sin(t));for(let t=-5;t<=5;t++){let i=t*Math.PI/12;t%2===0&&n.arc(17*Math.cos(i),17*Math.sin(i),Pt,.37);for(let r=0;r<16;r++){let s=tn*(r+t*.5)/16;for(let o of[-1,1])n.line(e(i,s),e(i+Math.PI/12,s+o*tn/32),kn,.39)}}return n.band(19,0,1.3,kn,.68,0,tn),n}function pv(){let n=new Ii;for(let e=0;e<3;e++){let t=tn*e/3;for(let i of[0,.8]){let r=o=>mt(20.8+i+1.65*Math.cos(3*o+t),o,6.7*Math.sin(3*o+t)),s=r(0);for(let o=1;o<=144;o++){let l=tn*o/144,a=r(l);n.line(s,a,i?Pi:kn,(i?.16:.38)*(1+.7*Math.sin(2*l+t))),s=a}}}return n}function Dh(n){let e=n.getContext("webgl2",{alpha:!0,antialias:!0,powerPreference:"low-power"});if(!e)throw new Error("WebGL2 unavailable");let t;try{return t=new fa({canvas:n,context:e,alpha:!0,antialias:!0}),t.debug.onShaderError=()=>{throw new Error("Shader compilation failed")},mv(t)}catch(i){throw t?.dispose(),e.isContextLost()||e.getExtension("WEBGL_lose_context")?.loseContext(),i}}function mv(n){let e=new Gr,t=new Ct(36,1,180,530);t.position.z=360;let i=new ir({transparent:!0,vertexColors:!0,depthWrite:!1,blending:Si,toneMapped:!1}),r=new Pn,s=uv().mesh(i),o=Ih();s.add(o);let l=Lh(),a=hv().mesh(i),c=dv().mesh(i),h=fv().mesh(i),u=i.clone(),f=pv().mesh(u),m=[s,a,c,h,f,l];return r.add(...m),e.add(r),{resize(g,v){let p=Math.min(1280,Math.max(1,Math.round(g*v)));n.setSize(p,p,!1)},draw(g,v,p,d){let y=g.spin,M=1-Ft(d.boot,.09,.82),_=Ft(d.boot,.05,.95),E=d.lock,T=v.depth,A=v.glow?v.intensity:0,P=g.disturbance(v.ripple),b=g.energy(v.ripple);o.visible=!p,l.visible=!p&&A>0,l.position.z=9*T+3.2*P,l.scale.setScalar((1+.032*P+.16*E)*(.46+.54*_)),l.material.opacity=Math.min(1,A*(1.09+.1*b+.25*E)),f.visible=A>0&&g.quality>.53,f.visible&&(f.rotation.set(-.15+b*.054,.16+P*.054,-.34*y),f.scale.setScalar(1+.025*b),f.position.z=9*T+2*P,u.color.setHex(p?26246:15334143),u.opacity=Math.min(1,A*(.58+.11*b)*g.quality)),a.position.z=-10*T+b-25*M,s.position.z=.75*b-12*M,s.scale.setScalar(1+.002*P),c.position.z=5*T-1.8*P+12*M+E*2.2,h.position.z=10*T+3.2*P,h.scale.set(1+.022*P,1+.024*P,1+.036*b),c.scale.setScalar(1-.004*P),a.rotation.y=.07*T*Math.cos(y*.6),c.rotation.x=.018*P,i.color.setHex(p?22898:16777215),r.rotation.x=.17+.065*T+.09*Math.sin(y*.32)+.27*M,r.rotation.y=-.15-.05*T+.11*Math.sin(y*.25),s.rotation.z=y*.028-.18*M,a.rotation.z=-y*.084+.95*M,c.rotation.z=y*.17-1.4*M+.04*E,h.rotation.set(.7+.02*P,y*.29,.16-.035*b),i.opacity=Math.min(1,.5+(.4+.028*P+.08*E)*A)*(.2+.8*_),n.render(e,t)},dispose(){for(let g of m)g.geometry.dispose();o.geometry.dispose(),o.material.dispose(),l.material.dispose(),i.dispose(),u.dispose(),n.dispose(),n.getContext().isContextLost()||n.forceContextLoss()}}}var $l={position:"absolute",inset:0,width:"100%",height:"100%",pointerEvents:"none"},Ql="全息画布不可用，请检查浏览器或桌面端的图形设置。",gv="三维反应堆不可用，已切换到二维仪表。关闭再开启三维可重试。",Nh=["pointerdown","pointermove","wheel","keydown"];function vv(n,e,t,i){let{settings:r,scan:s,onFailure:o,onDegrade:l}=i,a=!!i.streaming,c=!!i.overlay,h=c&&!!i.light,u=null,f=null,m=[],g={w:0,h:0,side:0,cx:0,cy:0,floating:c,light:h},v=c?null:n.parentElement?.querySelector("[data-jv-zone]"),p=null,d=null,y=!1,M=1,_=1,E,T,A=new ms,P=new _s;r.bootSequence&&P.start();let b=-1/0,S=!0,I=!0,O=!1,k=!1,z=document.hasFocus(),B=new ps,q=window.matchMedia("(prefers-reduced-motion: reduce)"),ee=new ResizeObserver(re);function W(){if(!d)return;d.removeEventListener("webglcontextlost",de),d.remove(),d=null;let L=p;p=null;try{L?.dispose()}catch{}}function ie(){E!==void 0&&cancelAnimationFrame(E),T!==void 0&&window.clearTimeout(T),E=T=void 0}function pe(){if(!k){k=!0,ie(),ee.disconnect(),window.removeEventListener("resize",re),window.removeEventListener("blur",it),window.removeEventListener("focus",R),window.removeEventListener("pointerdown",be,!0);for(let L of Nh)window.removeEventListener(L,we,!0);document.removeEventListener("visibilitychange",Fe),q.removeEventListener("change",Ce),e.removeEventListener("contextlost",de),t.removeEventListener("contextlost",de),W(),e.width=t.width=1,u=f=null}}function X(L){k||(pe(),o(L))}function ae(){if(!(k||y)){y=!0,W(),S=!0,n.dataset.jvRenderer="2d";try{l?.(gv)}catch{}}}function de(L){if(L.type!=="webglcontextlost")return X(Ql);ae(),Y()}function ue(){d=document.createElement("canvas"),d.style.cssText="position:absolute;left:50%;top:50%;transform:translate(-50%,-50%);pointer-events:none",d.addEventListener("webglcontextlost",de),p=Dh(d),n.insertBefore(d,t),n.dataset.jvRenderer="webgl"}function he(){let L=n.clientWidth,me=n.clientHeight,te=c?void 0:v?.getBoundingClientRect(),De=L,$e=L/2,Qe=me/2,C=Math.min(me*.68,L*.65);if(te?.width&&te.height){let F=n.getBoundingClientRect();if(F.width&&F.height&&te.height<F.height){let Z=L/F.width,ne=me/F.height;$e=(te.left-F.left+te.width/2)*Z,Qe=(te.top-F.top+te.height/2)*ne,De=te.width*Z,C=Math.min(te.height*ne*.87,De*.65)}}if(g={w:L,h:me,side:C,cx:$e,cy:Qe,stageWidth:De,floating:c,light:h},!L||!me)return;let x=Math.min(1.5,Math.sqrt(33e5/(L*me)),4096/Math.max(L,me));if(e.style.opacity=t.style.opacity=c&&L<660?"0.38":"1",u??=e.getContext("2d",{alpha:!0}),f??=t.getContext("2d"),!u||!f)return X(Ql);for(let[F,Z]of[[e,u],[t,f]]){let ne=F===e?x:Math.min(1,x),K=F===t&&!r.effects;F.width=K?1:Math.max(1,Math.round(L*ne)),F.height=K?1:Math.max(1,Math.round(me*ne)),Z.setTransform(ne,0,0,ne,0,0)}if(r.effects&&r.reactor&&!y)try{p||ue(),p&&d&&(d.style.left=$e+"px",d.style.top=Qe+"px",d.style.width=d.style.height=C+"px",d.style.opacity=c?h?"0.055":"0.085":"1",M=c?Math.min(1,x):x,_=B.quality,p.resize(C,M*Math.sqrt(_)))}catch{ae()}I=!1,S=!0}function V(){T=void 0,!(k||document.hidden||!z&&O||E!==void 0)&&(E=requestAnimationFrame(Ie))}function Y(){S=!0,ie(),V()}function re(){I=!0,Y()}function we(){z&&r.adaptive&&B.activity(performance.now())&&(ie(),V())}function be(){!z||document.hidden||q.matches||!r.effects||!r.motion||!r.click||!r.targeting||!r.reactor||(P.target(),ie(),V())}function ke(){P.finish(),ie(),B.pause(),b=-1/0}function it(){z=!1,ke(),O||V()}function R(){z=!0,ke(),B.activity(performance.now()),Y()}function Fe(){document.hidden?ke():document.hasFocus()?R():it()}function Ce(){ke(),Y()}function Ie(L){if(E=void 0,!(k||document.hidden||!z&&O))try{if(I&&he(),k||!g.w||!g.h||!u||!f)return;let me=z&&r.effects&&r.motion&&!q.matches,te=B.tick(L,r,S);if(te!==null){let Qe=P.active;if(me?(A.advance(te,r,a,B.quality),P.step(te,r)):(P.finish(),b=-1/0),p&&(S||Qe||r.spin>0||r.pulse&&r.ripple))try{_!==B.quality&&(_=B.quality,p.resize(g.side,M*Math.sqrt(_))),p.draw(A,r,h,P)}catch{ae()}S&&(m=Vc(u,g,r,y),S=!1),r.effects&&Hc(f,g,r,m,A,(A.time-b)*r.scanSpeed/.95,y,P),O=!0}let De=P.active||(p||y)&&(r.spin||r.targeting&&r.reticleSpeed||Er(g,r)||(!c&&r.glow||r.ripple)&&r.pulse)||r.scanlines||r.particles&&r.density&&r.drift||r.grid&&r.flow||(A.time-b)*r.scanSpeed<=.95;if(!me||!De){B.pause();return}let $e=B.sleep(performance.now());$e>=8?T=window.setTimeout(V,$e):V()}catch{X(Ql)}}ee.observe(n),v&&ee.observe(v),window.addEventListener("resize",re),window.addEventListener("blur",it),window.addEventListener("focus",R),window.addEventListener("pointerdown",be,{capture:!0,passive:!0});for(let L of Nh)window.addEventListener(L,we,{capture:!0,passive:!0});return document.addEventListener("visibilitychange",Fe),q.addEventListener("change",Ce),e.addEventListener("contextlost",de),t.addEventListener("contextlost",de),V(),{update(L){if(k)return;let me=r;r=L.settings,o=L.onFailure,l=L.onDegrade,!me.bootSequence&&r.bootSequence&&r.effects&&r.motion&&z&&!document.hidden&&!q.matches&&P.start();let te=me.effects&&me.reactor,De=r.effects&&r.reactor;te&&!De&&(W(),y=!1,delete n.dataset.jvRenderer);let $e=c!==!!L.overlay||h!==(!!L.overlay&&!!L.light);c=!!L.overlay,h=c&&!!L.light;let Qe=a!==!!L.streaming;a=!!L.streaming;let C=s!==L.scan;(C||Qe)&&z&&!document.hidden&&r.effects&&(C&&(b=A.time,r.targeting&&r.reactor&&P.target()),we(),ie(),V()),s=L.scan,$e||De!==te||r.effects!==me.effects?re():me!==r&&Y()},dispose:pe}}function yv(n){let e=(0,It.useRef)(null),t=(0,It.useRef)(null),i=(0,It.useRef)(null),r=(0,It.useRef)(void 0);return(0,It.useLayoutEffect)(()=>{let s=vv(e.current,t.current,i.current,n);return r.current=s,()=>{s.dispose(),r.current=void 0}},[]),(0,It.useLayoutEffect)(()=>r.current?.update(n),[n.settings,n.scan,n.onFailure,n.onDegrade,n.overlay,n.light,n.streaming]),It.default.createElement("div",{"aria-hidden":"true","data-jarvis-hud":"",ref:e,style:{...$l,position:n.overlay?"fixed":"absolute",overflow:"hidden",background:n.overlay?"transparent":"#030711",contain:"strict"}},It.default.createElement("canvas",{ref:t,style:$l}),It.default.createElement("canvas",{ref:i,style:$l}))}function Uh(n){let[e,t]=(0,It.useState)(()=>window.matchMedia("(forced-colors: active)").matches);return(0,It.useLayoutEffect)(()=>{let i=window.matchMedia("(forced-colors: active)"),r=()=>t(i.matches);return r(),i.addEventListener("change",r),()=>i.removeEventListener("change",r)},[]),!e&&n.settings.enabled&&n.settings.hud?It.default.createElement(yv,{...n}):null}var Mt=wn(require("react"),1);var nn=["hudKey","speakKey","wakeKey","muteKey","optionsKey"],Li={hudKey:"切换 HUD 背景",speakKey:"语音输入 / 停止",wakeKey:"唤醒 Jarvis",muteKey:"静音 / 恢复朗读",optionsKey:"打开设置"},ga={windows:"Windows",mac:"macOS",classic:"通用"};function Fh(n){return/^(?:darwin|mac)/i.test(n??"")?"mac":/^win/i.test(n??"")?"windows":"classic"}function Oh(n){if(n)return Fh(n);try{let e=navigator;return Fh(e.userAgentData?.platform||e.platform)}catch{return"classic"}}var xn=(n,e)=>n==="auto"?e:n;function si(n){let e=n==="mac"?"Ctrl+Meta+":n==="windows"?"Ctrl+Alt+":"Alt+Shift+";return{hudKey:e+"H",speakKey:e+"J",wakeKey:e+(n==="classic"?"W":"U"),muteKey:e+"M",optionsKey:e+"L"}}function rs(n){return!(n.ctrlKey||n.metaKey||n.altKey)||!/^(Key[A-Z]|Digit[0-9])$/.test(n.code)?"":[n.ctrlKey&&"Ctrl",n.metaKey&&"Meta",n.altKey&&"Alt",n.shiftKey&&"Shift",n.code.slice(-1)].filter(Boolean).join("+")}var ec=n=>typeof n=="string"&&(n===""||/^(?=Ctrl|Meta|Alt)(Ctrl\+)?(Meta\+)?(Alt\+)?(Shift\+)?[A-Z0-9]$/.test(n));function kh(n){let e=nn.map(t=>n[t]).filter(Boolean);return new Set(e).size!==e.length}function dr(n,e,t=!1){if(!n)return"未设置";if(e!=="mac")return n.replace("Meta+",e==="windows"?"Win+":"Meta+");let i=n.split("+"),r=t?["Control","Option","Shift","Command"]:["⌃","⌥","⇧","⌘"];return[...["Ctrl","Alt","Shift","Meta"].flatMap((s,o)=>i.includes(s)?[r[o]]:[]),i.at(-1)].join(t?" + ":"")}function Bh(n,e){if(!n?.describeBinding||!e)return!1;let t=e.split("+"),i=t.pop();try{return!!n.describeBinding({code:(/[0-9]/.test(i)?"Digit":"Key")+i,modifiers:t.map(r=>r==="Ctrl"?"control":r.toLowerCase())}).conflicts.length}catch{return!0}}function Di(n,e,t){if(n==="")return"";if(!ec(n))return"请选择组合键。";let i=n.split("+");return i.length<3?"请按两个修饰键，加一个字母或数字。":e==="windows"&&i.includes("Meta")?"请避开 Windows 徽标键。":/^(?:Ctrl|Meta)\+Shift\+[ABCDGHJLMNOPQRTUVWYZ]$/.test(n)||/^Meta\+Alt\+[HIJLMNUW]$/.test(n)||/^Ctrl\+Meta\+[FQ]$/.test(n)||/^Ctrl\+Alt\+[WR]$/.test(n)?"此组合可能被系统或浏览器占用。":t?.(n)?"此组合已分配给 DSH。":""}function va(n){return n.isComposing||n.keyCode===229||n.key==="Process"||n.key==="Dead"||n.getModifierState?.("AltGraph")}function zh(n){return n.some(e=>e instanceof Element&&(e instanceof HTMLElement&&e.isContentEditable||e.matches("input,textarea,select,[contenteditable]:not([contenteditable=false]),[role=textbox],[role=searchbox],[role=combobox],[role=dialog],[role=menu],[role=listbox],dialog,.xterm,[data-menu-popup],[data-jv-capture],.jv-settings,.cm-editor,.monaco-editor")))}var oi={offlineAsr:!1,remoteAsr:!1,systemVoice:"",localReply:!1,streamRead:!1,listenAfterBreak:!1,voice:!1,bargeIn:!1,cloudAsr:!1,cloudTts:!1,autoSend:!1,autoRead:!1},Bn={bootSequence:!0,targeting:!0,bootDuration:1800,reticleSpeed:1,scanEcho:.8,interference:.35,panelDuration:230,depth:1,ripple:1,focusGlow:1,streamBoost:1,effects:!0,grid:!0,particles:!0,scanlines:!0,glow:!0,reactor:!0,motion:!0,hover:!0,click:!0,replyScan:!0,stream:!0,simulatedMeters:!0,spin:.74,drift:1,flow:1,pulse:.78,interactionSpeed:1,intensity:.74,density:42,scanSpeed:.85,opacity:.82,speed:1,fps:60},fr={...Bn,reticleSpeed:1.35,scanEcho:1.25,interference:.65,panelDuration:280,depth:1.65,ripple:1.45,focusGlow:1.32,streamBoost:1.65,spin:1.24,drift:1.25,flow:1.55,pulse:1.14,intensity:1.18,density:95,scanSpeed:1.1},pr={...Bn,bootSequence:!1,targeting:!1,scanEcho:0,interference:0,panelDuration:0,effects:!1,reactor:!1,particles:!1,glow:!1,scanlines:!1,hover:!1,click:!1,replyScan:!1,stream:!1,motion:!1,fps:30},tc={rate:.95,pitch:.9,pause:120,rateEn:.9,pitchEn:.85,pauseEn:150,adaptiveVolume:!0,volume:.8},Vh={...Bn,...oi,bootSound:!1,radial:!0,journal:!1,journalFolded:!1,muted:!1,cueStyle:"soft",pageAccess:!1,snap:14,grouped:!1,ghost:!1,vad:!0,vadThreshold:.055,vadSilence:950,enabled:!0,hud:!0,panel:!0,adaptive:!0,diagnostics:!1,instrumentsFolded:!1,sound:!0,wakeSensitivity:.5,noiseSuppression:!0,collapsed:!1,language:"zh-CN",...tc,tts:"system",keyProfile:"auto",...si("classic")},ya={bootDuration:[600,4e3,50],reticleSpeed:[0,2,.05],panelDuration:[0,600,10],scanEcho:[0,2,.05],interference:[0,2,.05],rateEn:[.5,2,.05],pitch:[.5,1.5,.05],pitchEn:[.5,1.5,.05],pause:[0,800,10],pauseEn:[0,800,10],depth:[0,2,.05],ripple:[0,2,.05],focusGlow:[0,2,.05],streamBoost:[0,2,.05],snap:[0,40,1],vadThreshold:[.01,.2,.005],vadSilence:[400,2500,50],wakeSensitivity:[0,1,.01],spin:[0,2,.05],drift:[0,2,.05],flow:[0,2,.05],pulse:[0,2,.05],interactionSpeed:[.25,2,.05],intensity:[0,1.5,.01],density:[0,120,1],scanSpeed:[.2,3,.05],opacity:[.4,1,.01],speed:[.2,2,.05],rate:[.5,2,.05],volume:[0,1,.01]},ss="dsh.jarvis.visual.v1",Hh=["bootSequence","targeting","reticleSpeed","bootDuration","bootSound","radial","keyProfile","panelDuration","journal","journalFolded","scanEcho","interference","cueStyle","muted","rateEn","pitch","pitchEn","pause","pauseEn","adaptiveVolume","snap","grouped","ghost","depth","ripple","focusGlow","streamBoost","vad","vadThreshold","vadSilence","enabled","hud","adaptive","diagnostics","instrumentsFolded","sound","wakeSensitivity","noiseSuppression","panel","collapsed","effects","grid","particles","scanlines","glow","reactor","motion","hover","click","replyScan","stream","intensity","density","scanSpeed","opacity","speed","fps","simulatedMeters","spin","drift","flow","pulse","interactionSpeed","language","rate","volume"];function mr(n,e="classic"){let t=si(xn(n.keyProfile,e));return JSON.stringify(Object.fromEntries([...Hh,...nn.filter(i=>n[i]!==t[i])].map(i=>[i,n[i]])))}function gr(n,e="classic"){let t={...Vh,...si(e)};try{let i=JSON.parse(n??"{}");if(!i||typeof i!="object")return t;!Object.hasOwn(i,"simulatedMeters")&&typeof i.telemetry=="boolean"&&(i.simulatedMeters=i.telemetry);for(let a of Hh){let c=i[a];if(typeof c=="boolean"&&typeof t[a]=="boolean"&&Object.assign(t,{[a]:c}),a==="language"&&(c==="zh-CN"||c==="en-GB")&&(t.language=c),a==="cueStyle"&&(c==="soft"||c==="clear")&&(t.cueStyle=c),a==="fps"&&(c===30||c===60)&&(t.fps=c),a in ya&&typeof c=="number"&&Number.isFinite(c)){let[h,u]=ya[a];Object.assign(t,{[a]:Math.min(u,Math.max(h,a==="density"?Math.round(c):c))})}}(i.keyProfile==="windows"||i.keyProfile==="mac"||i.keyProfile==="classic")&&(t.keyProfile=i.keyProfile);let r=si(xn(t.keyProfile,e));Object.assign(t,r);let s=new Set;for(let a of nn){let c=i[a];!Object.hasOwn(i,"keyProfile")&&c===Vh[a]||ec(c)&&(t[a]=c,s.add(a))}let o=[...s].filter(a=>t[a]&&[...s].some(c=>c!==a&&t[c]===t[a]));for(let a of o)t[a]=r[a],s.delete(a);let l=new Set;for(let a of[...s,...nn.filter(c=>!s.has(c))]){let c=t[a];c&&(l.has(c)?t[a]="":l.add(c))}}catch{}return t}function Gh({runtime:n,state:{settings:e},close:t}){let[i,r]=(0,Mt.useState)(0),s=(0,Mt.useRef)(null),o=[["扫描","SCAN",n.scan],["电影","FILM",()=>n.patch(Bn)],["超感","PLUS",()=>n.patch(fr)],["性能","ECO",()=>n.patch(pr)],["日志","LOG",()=>n.patch({journal:!e.journal}),e.journal],["仪表","DATA",()=>n.patch({diagnostics:!e.diagnostics}),e.diagnostics],["核心","CORE",()=>n.patch({reactor:!e.reactor}),e.reactor],["静音","MUTE",()=>n.patch({muted:!e.muted}),e.muted]];function l(a){s.current?.querySelectorAll("button")[a]?.focus({preventScroll:!0})}return(0,Mt.useEffect)(()=>{l(0)},[]),Mt.default.createElement("div",{className:"jv-orbit",role:"group","aria-label":"环形快捷操作",ref:s,onKeyDown:a=>{if(a.key==="Escape"){a.preventDefault(),a.stopPropagation(),t();return}let c=["ArrowRight","ArrowDown"].includes(a.key)?1:["ArrowLeft","ArrowUp"].includes(a.key)?-1:0;if(!c)return;a.preventDefault(),a.stopPropagation();let h=Array.from(s.current.querySelectorAll("button")).indexOf(a.target);l((h+c+8)%8)}},Mt.default.createElement("svg",{viewBox:"-110 -110 220 220",fill:"none",stroke:"currentColor",strokeWidth:".8","aria-hidden":"true"},Mt.default.createElement("circle",{r:"103",strokeDasharray:"1 3.045",strokeWidth:"4"}),Mt.default.createElement("circle",{r:"97",strokeDasharray:"45 31.184"}),Mt.default.createElement("circle",{r:"48",strokeDasharray:"2 1.77"}),Mt.default.createElement("circle",{r:"41",stroke:"#f4b66d",strokeDasharray:"24 40.4"}),o.map(([,a],c)=>Mt.default.createElement("g",{key:a,transform:"rotate("+c*45+")"},Mt.default.createElement("path",{d:"M-18 -50 L-30 -84 Q0 -96 30 -84 L18 -50 Q0 -56 -18 -50Z",fill:i===c?"#16688773":"#0847632d",stroke:i===c?"#89f6ff":"#28637a"}),Mt.default.createElement("path",{d:"M0 -92v-7",stroke:i===c?"#ffb465":"#4caece"})))),o.map(([a,c,h,u],f)=>Mt.default.createElement("button",{type:"button",key:c,"aria-pressed":u,style:{left:50+32.2*Math.sin(f*Math.PI/4)+"%",top:50-32.2*Math.cos(f*Math.PI/4)+"%"},onMouseEnter:()=>r(f),onFocus:()=>r(f),onClick:()=>{h(),t()}},a)),Mt.default.createElement("button",{className:"jv-center",type:"button","aria-label":"返回主面板",onClick:t},Mt.default.createElement("small",null,o[i][1]),"返回"))}var $=wn(require("react"),1);var vr={paired:["P01","本机服务已配对"],mic:["A02","听写通道已开启"],meter:["A03","电平检查已开始"],lock:["S02","模拟目标已锁定"],wake:["A01","唤醒已确认"],command:["C01","指令已接收"],speak:["V01","开始播报"],interrupt:["V02","播报已中断"],report:["R01","模拟状态已更新"],fault:["F01","语音暂不可用"],scan:["S01","模拟扫描已启动"],flat:["G01","切换二维显示"],mute:["V03","已静音"],unmute:["V04","播报已恢复"]};function nc(n,e,t=new Date){if(!Object.hasOwn(vr,e))return n;let i=t.toTimeString().slice(0,8);return n[0]?.time===i&&n[0].kind===e?n:[{kind:e,time:i,id:1+(n[0]?.id??0)},...n.slice(0,31)]}function _a(n,e=Date.now()){let t=typeof matchMedia=="function"&&matchMedia("(prefers-reduced-motion: reduce)").matches;return!n.effects||!n.motion||t?64:Math.floor(e/1e3*n.speed*n.scanSpeed%100)}var Ea=require("react");var rc=["console","instruments","journal"];function Wh(n,e){let t=Math.max(0,e?.offsetLeft??0),i=Math.max(0,e?.offsetTop??0);return{x:t,y:i,width:Math.max(0,Math.min(n.width-t,e?.width??n.width)),height:Math.max(0,Math.min(n.height-i,e?.height??n.height))}}function Sa(n){return Math.max(n.height<420?8:62,n.clearance??0)}var ic="dsh.jarvis.layout.v1",xa=n=>Math.max(0,Math.min(1,n));function _v(n){let e={};try{let t=JSON.parse(n||"{}");for(let i of rc){let r=t?.[i];Number.isFinite(r?.x)&&Number.isFinite(r?.y)&&(e[i]={x:xa(r.x),y:xa(r.y)})}}catch{}return e}function jh(n){try{return _v((n??localStorage).getItem(ic))}catch{return{}}}function yr(n,e){try{Object.keys(n).length?(e??localStorage).setItem(ic,JSON.stringify(n)):(e??localStorage).removeItem(ic)}catch{}}function sc(n,e,t){return{x:xa(n.x/Math.max(1,t.width-e.width)),y:xa(n.y/Math.max(1,t.height-e.height))}}function xv(n,e,t=8){return n.x<e.x+e.width+t&&n.x+n.width+t>e.x&&n.y<e.y+e.height+t&&n.y+n.height+t>e.y}function ba(n,e,t,i,r){let s=t.width-e.width,o=t.height-e.height,l=Sa(t);if(![s,o,l].every(Number.isFinite)||s<16||o<l+8||e.width<1||e.height<1)return;let a=Math.min(s-8,Math.max(8,r?r.x*s:s-22)),c=Math.min(o-8,Math.max(l,r?r.y*o:n==="console"?78:n==="instruments"?355:570)),h=(_,E)=>({x:_,y:E,...e}),u=_=>!i.some(E=>xv(_,E)),f=h(a,c);if(u(f))return f;let m=new Set([a,8,s-8]),g=new Set([c,l,o-8]);for(let _ of i.slice(0,64)){for(let E of[_.x-e.width-8,_.x+_.width+8])E>=8&&E<=s-8&&m.add(E);for(let E of[_.y-e.height-8,_.y+_.height+8])E>=l&&E<=o-8&&g.add(E)}let v=_=>(E,T)=>Math.abs(E-_)-Math.abs(T-_),p=[...m].sort(v(a)).slice(0,32),d=[...g].sort(v(c)).slice(0,32),y,M=1/0;for(let _ of p)for(let E of d){let T=(_-a)**2+(E-c)**2;if(T>=M)break;let A=h(_,E);u(A)&&(y=A,M=T)}return y}function qh(n,e,t,i,r){if(!i)return n;let s=[8,t.width-e.width-8],o=[Sa(t),t.height-e.height-8];r&&(s.push(r.x,r.x+r.width-e.width,r.x-e.width-8,r.x+r.width+8),o.push(r.y,r.y+r.height-e.height,r.y-e.height-8,r.y+r.height+8));function l(a,c){let h=c.reduce((u,f)=>Math.abs(f-a)<Math.abs(u-a)?f:u);return Math.abs(a-h)<=i?h:a}return{x:l(n.x,s),y:l(n.y,o)}}function Xh(n,e,t,i,r,s=!0){let o=ba(n,e,t,i,r);if(o||!s||n!=="console")return o;for(let l of[210,168,122]){if(l>=e.height)continue;let a=ba(n,{width:e.width,height:l},t,i,r);if(a)return a}}function oc(n){let e=[],t=0,i=0;for(let r of n)e.push(t),t+=r.height+8,i=Math.max(i,r.width);return{size:{width:i,height:Math.max(0,t-8)},offsets:e}}var Ni='[role="dialog"],[role="alertdialog"],[aria-modal="true"],dialog[open],[role="menu"],[role="listbox"],[data-menu-popup]'+(typeof CSS<"u"&&CSS.supports("selector(:popover-open)")?",[popover]:popover-open":"");function Yh(n){let e=document.documentElement,t=Wh({width:Math.min(innerWidth,e.clientWidth||innerWidth),height:document.compatMode==="CSS1Compat"?Math.min(innerHeight,e.clientHeight||innerHeight):innerHeight},window.visualViewport),i=n&&getComputedStyle(n).getPropertyValue("--dsh-frame-top-clearance").trim();return{...t,clearance:i?.endsWith("px")&&Number.isFinite(parseFloat(i))?parseFloat(i)*(n?.currentCSSZoom||1)+8:void 0}}function bn(n){let e={x:0,y:0,width:innerWidth,height:innerHeight};return[...document.querySelectorAll(Ni)].some(t=>!n?.contains(t)&&!!Zh(t,e))}var Ma="[contenteditable]:not([contenteditable=false]),[data-composer-card],textarea,[role=textbox],[role=searchbox],[role=combobox]",Kh=Ma+",iframe,input:not([type=hidden]),select,button,a[href],summary,[role=button],[role=menuitem],[role=switch],[role=slider],[aria-haspopup],[data-approval]";function wa(n,e){let{x:t,y:i,width:r,height:s}=n.getBoundingClientRect();return{x:t-e.x,y:i-e.y,width:r,height:s}}function Zh(n,e){let t=wa(n,e),{x:i,y:r,width:s,height:o}=t;if(!(!s||!o||i+s<=0||r+o<=0||i>=e.width||r>=e.height)&&getComputedStyle(n).visibility==="visible")return t}function Jh(n,e,t,i){let r=(0,Ea.useRef)(null);return(0,Ea.useLayoutEffect)(()=>{if(!r.current||!e)return;let s=r.current,o=jh(n.storage),l=0,a=0,c=0,h=!1,u,f=!1,m=new ResizeObserver(()=>d(!0)),g=new Set;function v(){try{p()}catch{n.fallback("窗口布局不可用，已恢复原生界面。")}}function p(){if(l=0,c=performance.now(),!s.isConnected)return;let X=s.querySelectorAll("[data-jv-panel]"),ae=Yh(n.web?void 0:s),de=bn(s)||n.web&&n.snapshot().quick;u&&(de||!s.contains(u.grip))&&b();let ue=new Set([document.documentElement,...X]),he=X[0]?.currentCSSZoom||1;function V(R,Fe){let Ce=Math.max(0,Fe/he)+"px";s.style.getPropertyValue(R)!==Ce&&s.style.setProperty(R,Ce)}V("--jv-max-width",ae.width-20),V("--jv-max-height",ae.height-Sa(ae)-10);for(let R of s.querySelectorAll(".jv-body"))ue.add(R);let Y=[];if(!de)for(let R of document.querySelectorAll(Kh)){if(!n.web&&R.closest(".jv"))continue;let Fe=Zh(R,ae);Fe&&(Y.push(Fe),R.matches(Ma)&&ue.add(R))}for(let R of g)ue.has(R)||(m.unobserve(R),g.delete(R));for(let R of ue)g.has(R)||(m.observe(R),g.add(R));let re=Array.from(X,R=>{let{width:Fe,height:Ce}=R.getBoundingClientRect(),Ie=R.dataset.jvPanel==="console"?R.scrollHeight-R.clientHeight:0;return{width:Fe,height:Ce+Math.max(0,Ie)*he}}),{size:we,offsets:be}=oc(re),ke=X[0]?.dataset.jvPanel,it=!de&&i&&X.length>1?ba(ke,we,ae,Y,o[ke]):void 0;h=!!it;for(let[R,Fe]of X.entries()){let Ce=Fe.dataset.jvPanel,{width:Ie,height:L}=re[R],me={width:Ie,height:L},te=de?void 0:it?{...me,x:it.x,y:it.y+be[R]}:Xh(Ce,me,ae,Y,o[Ce],!Fe.hasAttribute("data-live"));if(Fe.style.visibility=te?"visible":"hidden",Fe.toggleAttribute("inert",!te),!te){Ce==="console"&&["starting","listening","wake","confirm","speaking"].includes(n.snapshot().voice.phase)&&(!n.scope.querySelector(".jv-settings")||!["starting","speaking"].includes(n.snapshot().voice.phase)&&n.snapshot().voice.micLevel===void 0)&&n.stop();continue}Fe.toggleAttribute("data-compact",te.height<L),te.height<L?Fe.style.setProperty("--jv-fit-height",te.height/he+"px"):Fe.style.removeProperty("--jv-fit-height"),Fe.style.left=(te.x+ae.x)/he+"px",Fe.style.top=(te.y+ae.y)/he+"px",Fe.style.right="auto",Y.push(te)}}function d(X=!1){if(l||document.hidden)return;let ae=X?0:110-(performance.now()-c);ae<=0?(clearTimeout(a),a=0,l=requestAnimationFrame(v)):a||(a=window.setTimeout(()=>{a=0,d(!0)},ae))}let y=new MutationObserver(X=>{let ae=!1;for(let de of X){let ue=de.target;if(ue instanceof Element){if(ue===s){if(de.type==="childList")return d(!0);continue}if(de.attributeName==="data-live"&&s.contains(ue))return d(!0);if(!ue.closest(".jv,[data-jv-back]")){if(de.type==="attributes"){if(ue===document.body||ue===document.documentElement||ue.matches(Ni)||ue.matches(Ma)||de.attributeName==="aria-expanded")return d(!0);if((de.attributeName==="class"||de.attributeName==="style")&&!ue.matches(Kh)&&!ue.querySelector(Ni))continue;ae=!0}else for(let he of[...de.addedNodes,...de.removedNodes])if(he instanceof Element){if(he.matches(Ni)||he.matches(Ma)||he.querySelector(Ni))return d(!0);ae=!0}}}}ae&&d()});y.observe(document.body,{subtree:!0,childList:!0,attributes:!0,attributeFilter:["style","class","data-live","open","hidden","aria-expanded","aria-hidden","role"]}),y.observe(document.documentElement,{attributes:!0,attributeFilter:["style","class"]}),n.web&&y.observe(s,{subtree:!0,childList:!0,attributes:!0,attributeFilter:["data-live"]});function M(X){let ae=X.target instanceof Element?X.target.closest(".jv-grip"):null,de=ae?.closest("[data-jv-panel]");if(ae&&de)return{g:ae,panel:de,id:de.dataset.jvPanel}}function _(X){let ae=Yh(n.web?void 0:s),de=[...s.querySelectorAll("[data-jv-panel]:not([inert])")],ue=h?de[0]:X;if(!ue||!de.includes(X))return;let he=wa(ue,ae),V=de.find(Y=>Y!==ue);return{id:ue.dataset.jvPanel,area:ae,box:he,peer:!h&&V?wa(V,ae):void 0,size:h?oc(de.map(Y=>wa(Y,ae))).size:he}}function E(X){let ae=M(X);if(!ae||!X.isPrimary||X.button!==0||X.ctrlKey||u)return;let de=_(ae.panel);if(de){try{ae.g.setPointerCapture(X.pointerId)}catch{return}s.dataset.dragging="true",u={id:de.id,grip:ae.g,previous:o[de.id],pointer:X.pointerId,dx:X.clientX-de.area.x-de.box.x,dy:X.clientY-de.area.y-de.box.y,startX:X.clientX,startY:X.clientY}}}function T(X){if(!u||u.pointer!==X.pointerId||!f&&Math.hypot(X.clientX-u.startX,X.clientY-u.startY)<3)return;let ae=M(X),de=ae&&_(ae.panel);if(!de||de.id!==u.id)return b();let{area:ue,size:he,peer:V}=de,Y=qh({x:X.clientX-ue.x-u.dx,y:X.clientY-ue.y-u.dy},he,ue,n.snapshot().settings.snap,V);o[u.id]=sc(Y,he,ue),f=!0,d(!0)}function A(X){if(!u)return;let{id:ae,previous:de,grip:ue,pointer:he}=u;u=void 0,delete s.dataset.dragging,ue.hasPointerCapture(he)&&ue.releasePointerCapture(he),f&&(f=!1,X?yr(o,n.storage):(de?o[ae]=de:delete o[ae],d(!0)))}function P(X){u&&u.pointer===X.pointerId&&A(X.type==="pointerup")}function b(){A(!1)}function S(X){let ae=M(X);if(ae){if(delete o[ae.id],h)for(let de of rc)delete o[de];yr(o,n.storage),d(!0)}}function I(X){let ae=M(X);if(!ae||X.target!==ae.g||X.isComposing||X.metaKey||X.ctrlKey||X.altKey||u)return;let de=_(ae.panel);if(!de)return;let{id:ue,box:he,size:V,area:Y}=de,re=X.shiftKey?32:8,we=X.key==="ArrowLeft"?-re:X.key==="ArrowRight"?re:0,be=X.key==="ArrowUp"?-re:X.key==="ArrowDown"?re:0;if(!(!we&&!be&&X.key!=="Home")){if(X.preventDefault(),X.stopPropagation(),X.key==="Home")return S(X);o[ue]=sc({x:he.x+we,y:he.y+be},V,Y),yr(o,n.storage),d(!0)}}function O(){d(!0)}function k(){b(),O()}let z=new AbortController,B={signal:z.signal};s.addEventListener("pointerdown",E,B),s.addEventListener("pointermove",T,B),s.addEventListener("pointerup",P,B),s.addEventListener("pointercancel",P,B),s.addEventListener("lostpointercapture",P,B),s.addEventListener("keydown",I,B),s.addEventListener("dblclick",S,B);let q=n.subscribe(()=>{n.web&&n.snapshot().quick!==ee&&(ee=n.snapshot().quick,d(!0))}),ee=n.snapshot().quick;window.addEventListener("resize",k,B),window.visualViewport?.addEventListener("resize",k,B),window.visualViewport?.addEventListener("scroll",k,B),window.addEventListener("blur",b,B),window.addEventListener("pageshow",O,B),window.addEventListener("scroll",O,{...B,capture:!0,passive:!0}),window.addEventListener("focus",O,B),document.addEventListener("visibilitychange",k,B),document.addEventListener("toggle",O,{...B,capture:!0});function W(X){X.target instanceof Element&&!X.target.closest(".jv")&&(X.target.closest(Ni)||X.target.querySelector(Ni)||s.querySelector("[inert]"))&&d(!0)}for(let X of["transitionend","transitioncancel","animationend","animationcancel"])document.addEventListener(X,W,{...B,capture:!0});let ie=()=>{clearTimeout(pe),pe=window.setTimeout(O,460)},pe=0;return window.addEventListener("resize",ie,B),ie(),v(),()=>{clearTimeout(pe),b(),q(),z.abort(),m.disconnect(),y.disconnect(),cancelAnimationFrame(l),clearTimeout(a)}},[n,e,t,i]),r}var Et=wn(require("react"),1),bv={pair:["连接本机语音服务？","仅向 127.0.0.1:17861 发送本次配对码和空状态请求。请确认服务由你本人启动。选择离线引擎后，听写音频或朗读文字将交给该本机进程。不会自动启用云端。"],remoteAsr:["允许 API 云端听写？","普通听写会通过本机服务将音频发送给你配置的第三方识别服务，可能留存录音并计费。仅本次授权，唤醒与打断后的听写仍限本地。"],remoteTts:["允许 API 云端合成？","试听和朗读文本将经本机服务发送给你配置的第三方合成服务，可能被留存并计费。授权自动朗读后新回复、流式分句也可能外发。"],model:["打开模型选择器？","仅尝试打开当前会话的原生模型菜单。宿主可能联网加载模型列表。请手动核对模型及费用后选择。"],screenshot:["截取一帧并保存到本机？","浏览器将请求你选择要截取的窗口或屏幕。图像可能包含敏感信息。只保存一张 PNG，不申请系统音频，不发送到聊天或云端。若宿主不支持，请使用系统截图键。"],localReply:["启用本地简短应答？","唤醒、指令和模拟报告可使用本机音色或已授权的本地适配器播报。旁人可能听到。单独说唤醒词后，播完短答会再打开一次本地麦克风接收指令。不会为应答自动改用云端音色。"],cloudAsr:["允许云端识别？","本地识别不可用时，普通听写的音频可能传给浏览器的识别服务商，服务商可能留存录音。唤醒始终限本地。"],cloudTts:["允许云端播报？","授权后还需手选远程音色，自动优选始终只用本地音色。使用远程系统音色时，试听文本或助手回复正文可能传给语音服务商。若同时启用自动朗读，新回复或尚未完成的分句也可能被发送。"],bargeIn:["允许说话打断？","每次朗读时会短暂使用麦克风检测音量，包括自动朗读。检测在本机完成，可能被环境声触发。结束后停止采集。打断后继续听写需另行授权。"],pageAccess:["允许适配当前聊天页面？","仅在这个页面观察新消息的角色和状态。只有开启朗读才提取新助手正文。可在核对后填入草稿或操作原生按钮。网站能看到填入的内容，可能自动保存或联网。关闭适配、切换地址或卸载后失效。"],streamRead:["边生成边朗读？","分句可能不完整，后续修订无法撤回已经发出的声音。若另行授权云端音色，生成中的正文片段也可能发给服务商。"],listenAfterBreak:["打断后开始本地听写？","检测到足够大的声音会中止播报，随即新开一次限时本地识别。请在提示后说出指令。环境噪音也可能误触发。听写不使用云端且需核对后再提交。"],fill:["填入当前网页？","确认后会将核对过的文字放入当前网页的空输入框。网页可能立即保存、处理或上传草稿。扩展不会自动按发送。"],sendDraft:["发送页面上现有的草稿？","请先在原页面核对文字、附件和当前会话。确认后将点击宿主的发送按钮，可能调用在线模型、工具或其他服务。"],clear:["打开空白对话？","只尝试操作当前网站或 DSH 的新建会话控件。会离开当前页面，旧记录会保留。如有未保存内容请取消。"],autoRead:["自动朗读新回复？","插件会处理新回复的助手正文，周围的人可能听到内容。若另行允许云端音色，正文可能传给语音服务商。"],autoSend:["跳过发送确认？","普通识别结果将直接交给 DSH，可能发送到远程模型并触发工具。误识别的旁人说话也可能被提交。"],bridge:["使用外部合成适配器？","适配器会收到朗读文本。插件无法核实它是否在本机推理或记录数据。仅在你已确认该提供方可信时继续。"],install:["下载语言包？","浏览器可能连接语言包服务并传出语言选择、IP 地址等请求信息。拒绝下载不会开启云端识别。"],send:["交给当前 DSH 会话？","核对过的语音文本将由 DSH 处理。若使用远程主机或在线模型，文本可能离开本机，也可能触发工具。"]};function ac({item:n,close:e}){let t=(0,Et.useRef)(null),i=(0,Et.useRef)(location.href),[r,s]=bv[n.risk];return(0,Et.useLayoutEffect)(()=>{let o=t.current;if(typeof o.showModal!="function"){e();return}return o.showModal(),window.addEventListener("blur",e),()=>{window.removeEventListener("blur",e),o.close()}},[n.risk]),Et.default.createElement("dialog",{className:"jv jv-notice","aria-label":r,ref:t,onCancel:e},Et.default.createElement("small",null,"J.A.R.V.I.S.　/　隐私确认"),Et.default.createElement("h3",null,r),Et.default.createElement("p",null,s),Et.default.createElement("p",null,["install","send","sendDraft","clear","fill","model","screenshot"].includes(n.risk)?"仅执行这一次。":n.risk==="pageAccess"?"仅授权当前页面。":"仅对当前窗口的本次启用生效，关闭语音或刷新后失效。"),Et.default.createElement("footer",null,Et.default.createElement("button",{type:"button",autoFocus:!0,onClick:e},"取消"),Et.default.createElement("button",{type:"button",onClick:o=>{!o.isTrusted||document.hidden||!document.hasFocus()||(t.current?.close(),i.current===location.href&&n.accept(),e())}},"我已了解，继续")))}function _r(n=!0){let[e,t]=(0,Et.useState)();return(0,Et.useLayoutEffect)(()=>{n||t(void 0)},[n]),{ask:(r,s)=>t({risk:r,accept:s}),dialog:e?Et.default.createElement(ac,{item:e,close:()=>t(void 0)}):null}}var Sv={offline:"未连接会话",idle:"等待输入",busy:"处理中",streaming:"正在回复"},Mv={muted:"M3 9h4l5-4v14l-5-4H3zM16 9l6 6M22 9l-6 6",speaker:"M3 9h4l5-4v14l-5-4H3zM16 9q3 3 0 6M19 6q6 6 0 12",journal:"M3 5h18v14H3zM7 9h2m3 0h5M7 13h2m3 0h5",menu:"M3 6h12m4 0h2M3 18h2m4 0h12M3 12h4m4 0h10M15 4v4M7 16v4M9 10v4",fold:"M5 12h14",close:"M5 5l14 14M5 19L19 5",mic:"M9 5a3 3 0 0 1 6 0v6a3 3 0 1 1-6 0zM5 10a7 7 0 1 0 14 0M12 17v4M9 21h6",stop:"M6 6h12v12H6z",listen:"M12 4v16M8 8v8M4 10v4M16 7v10M20 10v4",core:"M4 12a8 8 0 1 0 16 0 8 8 0 1 0-16 0M8 10h8l-4 6zM12 1v3M12 20v3M1 12h3M20 12h3",ok:"M4 12l5 5L20 6"};function zn({name:n}){return $.default.createElement("svg",{viewBox:"0 0 24 24",width:"16",height:"16",fill:"none",stroke:"currentColor",strokeWidth:"1.6",strokeLinecap:"round",strokeLinejoin:"round","aria-hidden":"true"},$.default.createElement("path",{d:Mv[n]}))}function wv({runtime:n,state:{settings:e,voice:t}}){let i=(0,$.useRef)(null);return(0,$.useEffect)(()=>{let r=i.current?.getContext("2d");if(!r)return;let s=new Uint8Array(128),o=0;function l(){if(r){r.clearRect(0,0,456,52),n.voice.samples(s);for(let a=0;a<76;a++){let c=Math.abs(s[Math.floor(a*128/76)]-128),h=Math.min(48,Math.max(2,c*1.4));r.fillStyle=t.wave==="none"?a%8?"#23617b":"#63a3ba":"#44eeff";let u=t.wave==="none"&&a%8===0?6:h;r.fillRect(a*6,26-u/2,3,u)}}}return l(),t.wave!=="none"&&e.effects&&e.motion&&!matchMedia("(prefers-reduced-motion: reduce)").matches&&(o=window.setInterval(l,1e3/30)),()=>clearInterval(o)},[n,t.wave,e.effects,e.motion]),$.default.createElement("canvas",{"aria-hidden":"true",ref:i,width:"456",height:"52"})}function Ev(n){let{runtime:e,state:{settings:t,voice:i,status:r,quick:s}}=n,o=_r(i.phase==="confirm"),[l,a]=(0,$.useState)(()=>new Date),[c,h]=(0,$.useState)(()=>window.innerWidth<1120),[u,f]=(0,$.useState)(!1),m=!["idle","error"].includes(i.phase),g=!(s&&!e.web)&&!m&&i.phase!=="error"&&(t.collapsed||c&&!u),[v,p]=(0,$.useState)(!1),d=(0,$.useRef)(null),y=t.radial&&v&&!m&&!g&&!s;(0,$.useEffect)(()=>{y||p(!1)},[y]);let M=_a(t,l.getTime());(0,$.useEffect)(()=>{let S=()=>h(innerWidth<1120);return window.addEventListener("resize",S),()=>window.removeEventListener("resize",S)},[]),(0,$.useEffect)(()=>{if(g)return;let S=window.setInterval(()=>{!document.hidden&&document.hasFocus()&&a(new Date)},1e3);return()=>clearInterval(S)},[g]);let _=l.toTimeString().slice(0,8),E={menu:"optionsKey",mic:"speakKey",listen:"wakeKey",muted:"muteKey",speaker:"muteKey",stop:"speakKey"},T=xn(t.keyProfile,e.device),A=(S,I,O,k=!1)=>{let z=E[S],B=z?t[z]:"",q=B&&!k&&!Di(B,T,e.claimed);return $.default.createElement("button",{type:"button",title:q?I+" · "+dr(B,T):I,"aria-label":I,"aria-keyshortcuts":q?B.replace("Ctrl","Control"):void 0,onClick:O,disabled:k},$.default.createElement(zn,{name:S}))},P=i.phase==="confirm"?i.reviewAction?"核对后执行界面操作":e.web?"核对后填入网页":"核对后发送到当前会话":t.voice?!m&&n.state.notice||i.message:"语音未启用",b=n.state.pending;return $.default.createElement($.default.Fragment,null,b&&$.default.createElement(ac,{item:{risk:b.kind,accept:()=>e.resolveCommand(b,!0)},close:()=>e.resolveCommand(b,!1)}),i.phase==="confirm"&&o.dialog,$.default.createElement("aside",{"data-jv-os":e.device,"data-jv-panel":"console","data-live":m||void 0,"data-ghost":t.ghost&&!m||void 0,className:"jv jv-panel"+(g?" jv-mini":""),"aria-label":"J.A.R.V.I.S. 状态"},g?A("core","展开全息面板",()=>{f(!0),e.patch({collapsed:!1})}):$.default.createElement($.default.Fragment,null,$.default.createElement("header",null,$.default.createElement("div",{className:"jv-grip",tabIndex:0,role:"group","aria-label":"移动面板，方向键微调，按住 Shift 加快，Home 复位",title:"拖动面板，双击复位"},$.default.createElement(zn,{name:"core"})," J.A.R.V.I.S."),t.voice&&A(t.muted?"muted":"speaker",t.muted?"恢复朗读":"静音朗读",()=>e.patch({muted:!t.muted})),A("menu","界面设置",e.toggleQuick),A("fold","折叠并停止语音",()=>{f(!1),e.patch({collapsed:!0})}),A("close","隐藏面板并关闭语音",()=>e.patch({panel:!1}))),$.default.createElement("div",{className:"jv-body"},$.default.createElement("div",{className:"jv-line"},$.default.createElement("time",null,_),t.radial&&$.default.createElement("button",{type:"button","aria-label":"环形菜单",title:"环形菜单",ref:d,className:"jv-dial","aria-expanded":y,disabled:m,onClick:()=>{s&&e.toggleQuick(),p(!y)}},$.default.createElement("svg",{viewBox:"0 0 26 26",fill:"none",stroke:"currentColor",width:"23",height:"23","aria-hidden":"true"},$.default.createElement("circle",{cx:"13",cy:"13",r:"10",strokeDasharray:"5 2.854",strokeWidth:"2.3"}),$.default.createElement("circle",{cx:"13",cy:"13",r:"6.5",strokeDasharray:"1 1.55"}),$.default.createElement("circle",{cx:"13",cy:"13",r:"2.2",fill:"currentColor"}))),$.default.createElement("span",{className:"jv-status"},e.web&&r==="offline"?t.pageAccess?"等候新消息":"仅叠加显示":Sv[r])),y?$.default.createElement(Gh,{...n,close:()=>{p(!1),d.current?.focus({preventScroll:!0})}}):$.default.createElement($.default.Fragment,null,$.default.createElement("div",{className:"jv-line jv-micro"},$.default.createElement("span",null,$.default.createElement("i",{className:"jv-spectrum","aria-hidden":"true"}),"SCAN　/　模拟"),$.default.createElement("b",null,String(M).padStart(2,"0")," %")),$.default.createElement("div",{className:"jv-meter"},$.default.createElement("div",{style:{width:M+"%"}})),$.default.createElement(wv,{...n}),$.default.createElement("div",{className:"jv-line jv-micro"},$.default.createElement("span",null,i.wave==="live"?"LIVE / 实时波形":i.wave==="simulated"?"SYNTH / 模拟波形":"AUDIO / 待机"),$.default.createElement("span",null,t.cloudAsr||t.cloudTts||t.remoteAsr||t.tts==="remote"?"CLOUD ALLOWED":t.tts==="bridge"?"VOICE BRIDGE":"LOCAL ONLY"))),n.state.alert&&$.default.createElement("div",{role:"status",className:"jv-advice"},n.state.alert,$.default.createElement("button",{onClick:e.dismiss,"aria-label":"收起提示"},$.default.createElement(zn,{name:"close"}))),$.default.createElement("div",{className:"jv-line jv-command"},$.default.createElement("span",{role:"status"},P),m?$.default.createElement($.default.Fragment,null,i.phase==="confirm"&&i.reviewAction&&A("ok","确认操作",()=>{e.snapshot().voice===i&&e.voice.confirm()}),i.phase==="confirm"&&!i.reviewAction&&A("ok",e.web?"核对并填入":"确认发送",()=>o.ask(e.web?"fill":"send",()=>{e.snapshot().voice===i&&e.voice.confirm()})),i.recording&&A("ok","结束并转写",()=>e.voice.finishRecording()),A("stop","停止或取消",e.stop)):t.voice?$.default.createElement($.default.Fragment,null,A("listen","监听唤醒词 Jarvis",()=>e.start(!0)),A("mic","单次语音输入",()=>e.start())):$.default.createElement("button",{type:"button",onClick:()=>e.patch({voice:!0})},"启用语音")),i.phase==="confirm"&&$.default.createElement("div",{className:"jv-draft"},i.draft),s&&!e.web&&$.default.createElement("div",{className:"jv-quick"},$.default.createElement("div",{className:"jv-line"},$.default.createElement("button",{onClick:()=>e.patch(Bn)},"电影"),$.default.createElement("button",{onClick:()=>e.patch(fr)},"超感"),$.default.createElement("button",{onClick:()=>e.patch(pr)},"性能"),$.default.createElement("button",{onClick:()=>e.patch({hud:!t.hud})},t.hud?"关":"开","背景")),t.voice&&$.default.createElement("button",{onClick:()=>e.patch({voice:!1})},"关闭语音"),$.default.createElement("span",null,"完整选项在设置 → J.A.R.V.I.S."))))))}function Tv({runtime:n,state:{settings:e}}){let[t,i]=(0,$.useState)(0);(0,$.useEffect)(()=>{if(e.instrumentsFolded||!e.motion||!e.effects||matchMedia("(prefers-reduced-motion: reduce)").matches)return;let s=window.setInterval(()=>{!document.hidden&&document.hasFocus()&&i(o=>(o+1)%120)},1e3);return()=>clearInterval(s)},[e.instrumentsFolded,e.effects,e.motion]);let r=Array.from({length:56},(s,o)=>{let l=(o+t)*Math.PI/12;return o*4+","+(21+10*Math.sin(l)+3*Math.cos(3*l)).toFixed(1)}).join(" ");return $.default.createElement("aside",{"data-jv-os":n.device,"data-ghost":e.ghost||void 0,className:"jv jv-panel jv-instruments","data-jv-panel":"instruments","aria-label":"反应堆模拟仪表"},$.default.createElement("header",null,$.default.createElement("div",{className:"jv-grip",tabIndex:0,role:"group","aria-label":"移动面板，方向键微调，按住 Shift 加快，Home 复位",title:"拖动面板，双击复位"},$.default.createElement(zn,{name:"core"}),"ARC　/　模拟"),$.default.createElement("button",{"aria-label":e.instrumentsFolded?"展开仪表":"折叠仪表",onClick:()=>n.patch({instrumentsFolded:!e.instrumentsFolded})},$.default.createElement(zn,{name:e.instrumentsFolded?"listen":"fold"})),$.default.createElement("button",{"aria-label":"隐藏仪表",onClick:()=>n.patch({diagnostics:!1})},$.default.createElement(zn,{name:"close"}))),!e.instrumentsFolded&&$.default.createElement("div",{className:"jv-body"},$.default.createElement("div",{className:"jv-line"},$.default.createElement("span",{className:"jv-micro"},"COIL　/　07"),$.default.createElement("b",null,(97+1.6*Math.sin(t*Math.PI/12)).toFixed(1)," %")),$.default.createElement("svg",{"aria-hidden":"true",width:"100%",viewBox:"0 0 220 42",fill:"none"},$.default.createElement("path",{stroke:"#20607a",strokeDasharray:"2 4",d:"M0 21H220M0 6H220M0 36H220"}),$.default.createElement("polyline",{points:r,stroke:"#00e8ff",strokeWidth:"1.4"})),$.default.createElement("div",{className:"jv-line jv-micro"},$.default.createElement("span",null,"模拟信号"),$.default.createElement("button",{disabled:!e.hud||!e.effects||!e.motion,onClick:n.scan},"扫描"))))}function Av({runtime:n,state:{settings:e,journal:t}}){return $.default.createElement("aside",{"data-jv-os":n.device,className:"jv jv-panel jv-journal","data-jv-panel":"journal","data-ghost":e.ghost||void 0,"aria-label":"状态日志"},$.default.createElement("header",null,$.default.createElement("div",{className:"jv-grip",tabIndex:0,role:"group","aria-label":"移动面板，方向键微调，按住 Shift 加快，Home 复位",title:"拖动面板，双击复位"},$.default.createElement(zn,{name:"journal"}),"LOG　/　事件"),$.default.createElement("button",{"aria-label":e.journalFolded?"展开日志":"折叠日志",onClick:()=>n.patch({journalFolded:!e.journalFolded})},$.default.createElement(zn,{name:e.journalFolded?"listen":"fold"})),$.default.createElement("button",{"aria-label":"关闭并清空日志",onClick:()=>n.patch({journal:!1})},$.default.createElement(zn,{name:"close"}))),!e.journalFolded&&$.default.createElement("div",{className:"jv-body"},t.length===0?$.default.createElement("p",null,"待命。尚无事件。"):$.default.createElement("ol",{"aria-label":"最近事件"},t.map(i=>$.default.createElement("li",{key:i.id},$.default.createElement("time",null,i.time),$.default.createElement("b",null,vr[i.kind][0]),$.default.createElement("span",null,vr[i.kind][1])))),$.default.createElement("div",{className:"jv-line jv-micro"},$.default.createElement("span",null,"仅本次　/　",t.length," · 32"),$.default.createElement("button",{onClick:n.clearJournal,disabled:!t.length},"清空日志"))))}function $h(n){let{settings:e,layoutRevision:t}=n.state,i=Jh(n.runtime,e.enabled,t,e.grouped);return $.default.createElement("div",{ref:i,"data-jv-panels":"","data-motion":e.motion&&e.effects&&e.panelDuration>0||void 0,style:{"--jv-panel-ms":e.panelDuration/(e.speed*e.interactionSpeed)+"ms"}},e.panel&&$.default.createElement(Ev,{...n}),e.diagnostics&&$.default.createElement(Tv,{...n}),e.journal&&$.default.createElement(Av,{...n}))}var Ye=wn(require("react"),1);function Qh({runtime:n,state:e}){let{settings:t,service:i,voice:r}=e,s=(0,Ye.useRef)(null),o=_r(t.voice),l=["idle","error"].includes(r.phase),a=!!i,c=t.offlineAsr?"offline":t.remoteAsr?"remote":"system",h=Math.max(0,Math.min(r.micLevel??0,1));function u(){o.ask("pair",()=>{let f="";if(n.web){try{f=window.prompt("输入本人启动的本机语音服务配对码。请勿输入 API 密钥。")?.trim()??""}catch{return}if(!f)return}else s.current&&(f=s.current.value.trim(),s.current.value="");n.pair(f)})}return Ye.default.createElement("div",{className:"jv-lab"},o.dialog,Ye.default.createElement("div",{className:"jv-line"},Ye.default.createElement("h3",null,"语音调试"),Ye.default.createElement("small",null,"VOICE   /   ",a?"PAIRED":"STANDBY")),Ye.default.createElement("p",null,"先测试电平，再试听。仅测试电平时不会录制或转写。",n.device==="windows"?" 若桌面端缺少系统语音，请先双击语音包中的 start-windows.cmd。":""),Ye.default.createElement("div",{className:"jv-line"},Ye.default.createElement("button",{type:"button",disabled:!l,onClick:n.testMic},"测试电平"),Ye.default.createElement("div",{className:"jv-gain",role:"meter","aria-label":"麦克风电平","aria-valuenow":h,"aria-valuemin":0,"aria-valuemax":1},Ye.default.createElement("i",{style:{width:Math.sqrt(h)*100+"%"}}),Ye.default.createElement("b",{style:{left:Math.sqrt(t.vadThreshold)*100+"%"}})),Ye.default.createElement("output",null,r.micLevel===void 0?"—":h.toFixed(3)," RMS"),Ye.default.createElement("button",{type:"button",disabled:l,onClick:n.stop},"停止测试")),Ye.default.createElement("div",{className:"jv-line"},!(a||e.pairing)&&!n.web&&Ye.default.createElement("input",{type:"password","aria-label":"本机配对码",ref:s,placeholder:"本机配对码（仅本次）",autoComplete:"off",spellCheck:!1,maxLength:48,onKeyDown:f=>f.stopPropagation()}),a||e.pairing?Ye.default.createElement("button",{type:"button",onClick:n.disconnect},a?"断开本机服务":"取消连接"):Ye.default.createElement("button",{type:"button",onClick:u},"连接本机服务")),Ye.default.createElement("p",{role:"status"},e.pairMessage||"可选。服务仅在手动配对后接收请求。请勿输入 API 密钥。",Ye.default.createElement("br",null),"当前来源　",location.origin),a&&Ye.default.createElement("div",{className:"jv-line"},Ye.default.createElement("label",null,"识别引擎",Ye.default.createElement("select",{value:c,onChange:f=>{f.target.value==="remote"?o.ask("remoteAsr",()=>{n.snapshot().service===i&&n.patch({remoteAsr:!0})}):n.patch({offlineAsr:f.target.value==="offline",remoteAsr:!1,cloudAsr:!1})}},Ye.default.createElement("option",{value:"system"},"浏览器 Web Speech"),i.asr&&Ye.default.createElement("option",{value:"offline"},"本机 · ",i.asr),i.remoteAsr&&Ye.default.createElement("option",{value:"remote"},"API 云端识别"))),Ye.default.createElement("small",null,"本机合成　",i.tts??"未配置")),Ye.default.createElement("p",null,"系统识别检查只检测 Web Speech。使用服务听写时，在主面板点麦克风，讲话后等待静音或点勾结束转写。方块键取消。"),Ye.default.createElement("div",{"aria-live":"polite"},r.message),Ye.default.createElement("details",null,Ye.default.createElement("summary",null,"诊断日志 · 仅当前窗口"),Ye.default.createElement("ol",null,e.audioLog?.map(f=>Ye.default.createElement("li",{key:f.id},f.time,"　",vr[f.kind].join("　")))),Ye.default.createElement("button",{type:"button",onClick:n.clearAudioLog},"清空诊断日志")))}var ot=wn(require("react"),1);function ed({runtime:n,state:{settings:e}}){let[t,i]=(0,ot.useState)(),[r,s]=(0,ot.useState)(""),o=xn(e.keyProfile,n.device),[l,a]=(0,ot.useState)(!1),c=si(o);function h(m=""){i(void 0),a(!1),s(m)}(0,ot.useEffect)(()=>{let m=()=>h();return window.addEventListener("blur",m),()=>window.removeEventListener("blur",m)},[]);function u(m,g){if(g&&nn.some(p=>p!==m&&e[p]===g))return s("此组合已用于另一项操作。");let v=Di(g,o,n.claimed);if(v)return s(v);n.patch({[m]:g}),h(g?"已设置 · "+Li[m]+"　"+dr(g,o):"已取消绑定 · "+Li[m])}function f(m){let g=si(xn(m,n.device));for(let v of nn)e[v]!==c[v]&&(g[v]=e[v]);if(kh(g))return s("自定义按键和新方案冲突。请先取消冲突绑定，或恢复本组默认值。");n.patch({keyProfile:m,...g}),h("已切换方案。保留已修改或取消的绑定。")}return ot.default.createElement("section",{"aria-label":"桌面快捷键"},ot.default.createElement("div",{className:"jv-line"},ot.default.createElement("h3",{tabIndex:-1,className:"jv-hotkeys"},"快捷键"),ot.default.createElement("label",{className:"jv-line"},"按键方案",ot.default.createElement("select",{value:e.keyProfile,onChange:m=>f(m.currentTarget.value)},ot.default.createElement("option",{value:"auto"},"跟随系统 · ",ga[n.device]),ot.default.createElement("option",{value:"windows"},"Windows"),ot.default.createElement("option",{value:"mac"},"macOS"),ot.default.createElement("option",{value:"classic"},"通用 · 旧版")))),ot.default.createElement("p",null,o==="mac"?"⌃ Control　⌥ Option　⇧ Shift　⌘ Command。":o==="windows"?"请使用左 Alt，右 Alt 可能用于输入特殊字符。":"默认使用 Alt + Shift。","仅在前台非编辑区响应。语音输入与唤醒需先启用语音。"),ot.default.createElement("div",{className:"jv-keys"},nn.map(m=>{let g=e[m],v=t===m,p=Di(g,o,n.claimed);return ot.default.createElement("div",{className:"jv-key-row",key:m},ot.default.createElement("span",null,Li[m]),ot.default.createElement("button",{type:"button","data-jv-capture":m,className:"jv-shortcut","aria-label":"设置"+Li[m]+"快捷键",title:dr(g,o,!0),"aria-pressed":v,onClick:d=>{d.isTrusted&&(d.currentTarget.focus(),v?h():(i(m),s("按组合键，Esc 取消。")))},onBlur:()=>{v&&h()},onKeyUp:d=>{d.code==="AltRight"&&a(!1)},onKeyDown:d=>{if(!v||!d.isTrusted)return;if(d.key==="Tab"){h();return}if(d.code==="AltRight"&&a(!0),va(d.nativeEvent)||d.repeat)return;if(d.stopPropagation(),d.key==="Escape"){d.preventDefault(),h("已取消录制。");return}if(["Meta","Control","Alt","Shift"].includes(d.key))return;if(l&&o==="windows"){s("请使用左 Alt。");return}let y=rs(d);if(!y){d.preventDefault(),s("请同时按两个修饰键和字母或数字。");return}d.preventDefault(),u(m,y)}},ot.default.createElement("kbd",{className:"jv-keycap"},v?"等待按键…":dr(g,o))),ot.default.createElement("button",{type:"button",disabled:!g,"aria-label":"取消绑定"+Li[m],onClick:()=>u(m,"")},"清除"),ot.default.createElement("button",{type:"button",disabled:g===c[m],"aria-label":"还原"+Li[m],onClick:()=>u(m,c[m])},"还原"),p&&ot.default.createElement("small",{role:"status"},p," 已暂停该项，请重新设置。"))})),ot.default.createElement("p",{role:"status"},r||"点按键位开始录制。系统或网页拦截的组合键可能无法送达，请换一组。"),ot.default.createElement("button",{type:"button",onClick:()=>{n.patch(c),h("已恢复当前方案的默认按键。")}},"恢复本组默认值"))}var Cv=/^[。！？!?…；;."'”’）)」』】\]]+/u,Rv=/(?:^|\s)(?:(?:mr|mrs|ms|dr|prof|st|sr|jr|vs|etc|e\.g|i\.e)|(?:[A-Za-z]\.)*[A-Za-z])\.$/i;function Pv(n,e,t){let i=n[e+1];if(i&&/[\da-z_]/i.test(i))return!1;let r=n.slice(0,e+1);return!i&&!t&&/\d\.$/.test(r)?!1:!Rv.test(r)}function Iv(n,e){let t=0,i=0,r=0,s=!1;for(let o of n){if(++i>140)break;if(o==="."&&!Pv(n,t,e)){t++;continue}if(/[。？！!?…；;\n.]/u.test(o)){let l=t+o.length,a=Cv.exec(n.slice(l,l+8))?.[0]??"";return l+a.length}if(t+=o.length,/\p{Script=Han}/u.test(o)&&(s=!0),/[\s，,、:：]/u.test(o)&&!(/[, :]/.test(o)&&/\d/.test(n[t-2]??"")&&(!n[t]||/\d/.test(n[t])))&&(r=t,/[，,、:：]/u.test(o))){let a=n.slice(t,t+24).trimStart();if((s?/^[A-Za-z]?[a-z]{2,}/.test(a):/^\p{Script=Han}/u.test(a)&&/[a-z]{2}/i.test(n.slice(0,t)))||i>=(s?18:45))return t}}return e&&t===n.length?t:i<140?0:r>=t/2?r:(/[\uD800-\uDBFF]/.test(n[t-1])&&t--,t)}var ai=class{constructor(e="stream",t){this.purpose=e;this.completion=t}text="";cursor=0;sealed=!1;monitorUntil;announced=!1;lastVolume;voicePins=new Map;get localOnly(){return this.purpose==="local"||this.purpose==="wake"}get pending(){return this.cursor<this.text.length}append(e){return this.sealed||this.text.length+e.length>65536?!1:(this.text+=this.text?e:e.trimStart(),!0)}finish(e){if(this.sealed||e.length>65536||!e.trim())return!1;let t=e.trimStart(),i=this.text.slice(0,this.cursor).trimEnd();return t.startsWith(i)?(this.text=t.slice(i.length),this.cursor=0,this.sealed=!0,!0):!1}shift(){for(;this.cursor<this.text.length;){let e=this.text.slice(this.cursor),t=Iv(e,this.sealed);if(!t)return;let i=e.slice(0,t).trim();if(this.cursor+=t,i&&!/^[\s\p{P}]+$/u.test(i))return i}}clear(){this.text="",this.cursor=0,this.sealed=!0,this.lastVolume=void 0,this.voicePins.clear()}};function Lv(n,e){return/\p{Script=Han}/u.test(n)?"zh-CN":/[a-z]{2,}/i.test(n)?"en-GB":e}function Ta(n,e,t,i){return Number.isFinite(n)?Math.min(t,Math.max(e,n)):i}function td(n,e,t){let i=Lv(n,e.language),r=i==="en-GB",s=Ta(r?e.rateEn:e.rate,.5,2,.95),o=Ta(r?e.pitchEn:e.pitch,.5,1.5,.9),l=Ta(r?e.pauseEn:e.pause,0,800,0),a=n.trimEnd().replace(/["'”’）)」』】\]]+$/u,""),c=/[。.!！？?…]$/u.test(a)?1:/[；;:：]$/u.test(a)?.65:/[,，、]$/u.test(a)?.4:0,h=Ta(e.volume,0,1,0),u=h;if(e.adaptiveVolume){let f=/[！!]{2}|\b[A-Z]{5,}\b/u.test(n),m=n.length>=(r?90:40),g=h*(1-(f?.12:0)-(m?.05:0));u=t===void 0?g:Math.min(h,t*.4+g*.6)}return{language:i,rate:s,pitch:o,volume:u,pause:Math.round(l*c)}}var Dv={boot:[315,980,1560,.205,.058],lock:[1380,1695,680,.126,.048],command:[805,1555,1305,.095,.049],wake:[540,1290,1715,.105,.066],scan:[1490,930,260,.165,.038],confirm:[780,1325,1165,.088,.05],break:[950,360,165,.07,.057]},Nv=.012,Sn=class{constructor(e){this.signal=e;if(e.aborted){this.ready=Promise.resolve(),this.close();return}e.addEventListener("abort",()=>{this.analyser=void 0,this.samples.fill(128),this.stopPlayback?this.stopPlayback():this.close()},{once:!0}),this.ready=this.context.state==="suspended"?this.context.resume().catch(()=>{}):Promise.resolve()}context=new AudioContext;analyser;stopPlayback;ready;samples=new Uint8Array(1024);close(){try{this.context.close().catch(()=>{})}catch{}}get running(){return!this.signal.aborted&&this.context.state==="running"}microphone(e){let t=this.context.createAnalyser();t.fftSize=this.samples.length;let i=this.context.createMediaStreamSource(e);i.connect(t),this.signal.addEventListener("abort",()=>{i.disconnect(),t.disconnect()},{once:!0}),this.analyser=t}sample(){return!this.analyser||!this.running?!1:(this.analyser.getByteTimeDomainData(this.samples),!0)}rms(){if(!this.sample())return 0;let e=0;for(let t of this.samples)e+=((t-128)/128)**2;return Math.sqrt(e/this.samples.length)}read(e){if(!this.sample()){e.fill(128);return}let t=this.samples.length/e.length;for(let i=0;i<e.length;i++)e[i]=this.samples[Math.floor(i*t)]}chirp(e,t="wake",i="soft"){if(!(e>0)||!this.running)return!1;let[r,s,o,l,a]=Dv[t],c=i==="clear",h=c?1.08:.82,u=this.context,f=u.createOscillator(),m=u.createGain(),g=u.currentTime;f.type=c?"triangle":"sine",f.frequency.setValueAtTime(r*h,g),f.frequency.exponentialRampToValueAtTime(s*h,g+l*.32),f.frequency.exponentialRampToValueAtTime(o*h,g+l*.9),m.gain.setValueAtTime(0,g),m.gain.linearRampToValueAtTime(a*Math.min(1,e)*(c?1:.65),g+.006),m.gain.exponentialRampToValueAtTime(1e-5,g+l),f.connect(m).connect(u.destination);let v=()=>{f.onended=null,f.disconnect(),m.disconnect(),this.signal.removeEventListener("abort",v)};return f.onended=v,this.signal.addEventListener("abort",v,{once:!0}),f.start(g),f.stop(g+l+.005),!0}async play(e,t,i){if(e.size===0||e.size>16*1024*1024)throw new Error("Invalid audio length");this.signal.throwIfAborted(),this.running||await this.ready,this.signal.throwIfAborted();let r=await this.context.decodeAudioData(await e.arrayBuffer());if(this.signal.throwIfAborted(),this.context.state!=="running")throw new Error("Audio suspended");let s=this.context.createBufferSource(),o=this.context.createGain();s.buffer=r,o.gain.value=t,s.connect(o).connect(this.context.destination);let l=()=>{this.stopPlayback=void 0,s.onended=null,s.disconnect(),o.disconnect()};s.onended=()=>{this.signal.aborted||(l(),i())},this.stopPlayback=()=>{s.onended=null;let a=window,c,h=!1,u=()=>{if(!h){h=!0,clearTimeout(c),a.removeEventListener("pagehide",u),s.removeEventListener?.("ended",u);try{l()}finally{this.close()}}};if(this.context.state!=="running"||document.hidden)return u();try{let f=this.context.currentTime,m=f+Nv;o.gain.setValueAtTime(o.gain.value,f),o.gain.linearRampToValueAtTime(0,m),s.addEventListener("ended",u,{once:!0}),a.addEventListener("pagehide",u,{once:!0}),c=setTimeout(u,40),s.stop(m)}catch{u()}};try{s.start()}catch(a){throw l(),a}}};function nd(){return typeof MediaRecorder=="function"&&typeof OfflineAudioContext=="function"}function Uv(n){let e=Math.min(n.length,24e4);if(n.sampleRate!==16e3||!(e>0)||!n.numberOfChannels||n.numberOfChannels>8)throw new Error("Unsupported microphone buffer");let t=new Uint8Array(44+e*2),i=new DataView(t.buffer),r=(c,h)=>t.set(new TextEncoder().encode(h),c),s=(c,h)=>i.setUint16(c,h,!0),o=(c,h)=>i.setUint32(c,h,!0);r(0,"RIFF"),o(4,t.length-8),r(8,"WAVE"),r(12,"fmt "),o(16,16),s(20,1),s(22,1),o(24,16e3),o(28,16e3*2),s(32,2),s(34,16),r(36,"data"),o(40,e*2);let l=Array.from({length:n.numberOfChannels},(c,h)=>n.getChannelData(h));for(let c=0;c<e;c++){let h=0;for(let f of l)h+=f[c];let u=Math.max(-1,Math.min(1,h/l.length));i.setInt16(44+c*2,Math.round(u*(u<0?32768:32767)),!0)}let a=new Blob([t],{type:"audio/wav"});return t.fill(0),a}async function Fv(n,e){e.throwIfAborted();let t=await new Blob(n).arrayBuffer();n.length=0,e.throwIfAborted();let r=await new OfflineAudioContext(1,1,16e3).decodeAudioData(t);try{return e.throwIfAborted(),Uv(r)}finally{for(let s=0;s<r.numberOfChannels;s++)r.getChannelData(s).fill(0)}}function id(n,e,t){e.throwIfAborted();let i=new MediaRecorder(n),r=[],s=0,o=!1,l=!1,a=!1;function c(){a||(a=!0,t())}let h,u,f=new Promise((d,y)=>{h=d,u=y});function m(){l=!0,i.onstop=i.ondataavailable=i.onerror=null,e.removeEventListener("abort",g),clearTimeout(p),c()}function g(){if(!l){m(),r.length=0;try{i.state!=="inactive"&&i.stop()}catch{}u(new Error("Microphone recording stopped"))}}function v(){if(!(l||o||e.aborted)){o=!0;try{i.stop(),c()}catch{g()}}}let p=setTimeout(v,15*1e3);e.addEventListener("abort",g,{once:!0}),i.ondataavailable=d=>{if(!(l||e.aborted||!d.data.size)){if(s+=d.data.size,s>4194304)return g();r.push(d.data)}},i.onerror=g,i.onstop=()=>{if(!l){if(!o||e.aborted||!r.length)return g();m(),h(Fv(r,e))}};try{i.start(250)}catch{g()}return{finish:v,completed:f}}function lc(n,e,t){let i=e?"远程":"本机";switch(n&&typeof n=="object"&&"name"in n?n.name:""){case"MissingModelError":return`${i}${t}模型未就绪，请检查模型配置`;case"PairingError":return"语音服务配对失效，请重新连接";case"ServiceUnavailableError":return"本机语音服务未连接，请检查服务后重试";case"TimeoutError":return`${i}${t}超时，请手动重试`;case"EngineError":return`${i}${t}引擎不可用，请检查配置`;default:return`${i}${t}失败，请检查语音服务后重试`}}function Ca(){try{return window.isSecureContext===!0&&typeof navigator.mediaDevices?.getUserMedia=="function"}catch{return!1}}function as(n){return!n||typeof n!="object"||!("name"in n)?!1:["NotAllowedError","PermissionDeniedError","SecurityError"].includes(String(n.name))}function ls(n){switch(n&&typeof n=="object"&&"name"in n?n.name:""){case"DevicesNotFoundError":case"NotFoundError":return"未找到麦克风，请连接设备并手动重试";case"TrackStartError":case"NotReadableError":return"麦克风可能被占用或不可用，请检查设备后重试";case"OverconstrainedError":case"ConstraintNotSatisfiedError":return"设备不支持当前采音设置，请检查降噪选项";case"NotSupportedError":return"当前宿主不支持采音，请改用键盘输入";case"InvalidStateError":return"当前页面未激活，请回到前台重试";case"AbortError":return"采音启动中断，请检查设备后重试";case"PendingMicrophone":return"仍在等待上次麦克风授权，请处理后手动重试";default:return"无法启动麦克风，请检查默认输入设备后重试"}}var Aa=class{pending=!1;async acquire(e,t,i){if(e.aborted)return;if(this.pending)throw new DOMException("Microphone permission pending","PendingMicrophone");let r=navigator.mediaDevices;this.pending=!0;let s;try{s=await r.getUserMedia({audio:{echoCancellation:!0,autoGainControl:!1,noiseSuppression:t},video:!1})}finally{this.pending=!1}let o=s.getAudioTracks()[0],l=!1,a=()=>{l||(l=!0,e.removeEventListener("abort",a),r.removeEventListener?.("devicechange",h),o&&(o.onended=o.onmute=null),s.getTracks().forEach(u=>u.stop()))},c=u=>{l||e.aborted||(a(),i(u))},h=()=>c("媒体设备已变化，请检查默认麦克风并手动重试");if(e.aborted)return a();if(!o||o.readyState!=="live")throw a(),new DOMException("No live microphone track","NotFoundError");return e.addEventListener("abort",a,{once:!0}),o.onended=()=>c("麦克风音轨已断开，请检查设备和权限后重试"),o.onmute=()=>c("麦克风信号已中断，请检查静音和输入设备后重试"),r.addEventListener?.("devicechange",h),{stream:s,track:o,stop:a}}},cc=class{threshold;constructor(e=.055){this.threshold=sd(e)}floor=.001;consecutive=0;bridged=!1;push(e){if(!Number.isFinite(e)||e<0||e>1)return this.consecutive=0,this.bridged=!1,!1;let t=Math.max(this.threshold,Math.min(this.floor*2.8,this.threshold*1.6));return e>=t?this.consecutive++:!this.bridged&&this.consecutive>=2&&e>=t*.68?this.bridged=!0:(this.floor=Math.min(.06,this.floor*.94+e*.06),this.consecutive=0,this.bridged=!1),this.consecutive>=5}};async function rd(n,e,t,i,r,s){let{mic:o,noiseSuppression:l,threshold:a,limitMs:c}=e;if(n.aborted||!(c>0))return;let h=new AbortController,u=h.signal,f=()=>h.abort();n.addEventListener("abort",f,{once:!0});let m=setTimeout(f,Math.min(c,9e4)),g;u.addEventListener("abort",()=>{clearTimeout(m),clearInterval(g),n.removeEventListener("abort",f),n.aborted||i()},{once:!0});let v=!1;try{let p=new Sn(u);if(p.running||await p.ready,!p.running){f(),n.aborted||s("音频上下文不可用，未开启打断");return}v=!0;let d=await o.acquire(u,l,M=>{f(),n.aborted||s(M)});if(v=!1,u.aborted||!d)return;p.microphone(d.stream);let y=new cc(a);g=setInterval(()=>{if(!p.running)return f();y.push(p.rms())&&(f(),t())},40),i(p)}catch(p){if(u.aborted)return;f(),v&&as(p)?r():s(v?ls(p):"未能启动打断检测，请手动重试")}}function sd(n){return Number.isFinite(n)?Math.min(.2,Math.max(.01,n)):.055}var os=class{threshold;silence;frames=0;lastSound;get started(){return this.lastSound!==void 0}constructor(e,t){this.threshold=sd(e),this.silence=Number.isFinite(t)?Math.min(2500,Math.max(400,t)):950}push(e,t){if(!Number.isFinite(t)||!Number.isFinite(e)||e<0||e>1)return this.frames=0,!1;let i=this.lastSound===void 0?this.threshold:this.threshold*.82;return e>=i?(++this.frames>=3||this.lastSound!==void 0)&&(this.lastSound=t):this.frames=0,this.lastSound!==void 0&&t-this.lastSound>=this.silence}};function Ra(n){let[e,...t]=n.trim().toLowerCase().replace(/_/g,"-").split("-"),i=t.find(r=>/^[a-z]{2}$/.test(r));return{code:e==="cmn"?"zh":e,region:i==="uk"?"gb":i,simplified:t.includes("hans")}}function od(n,e,t){if(typeof n?.lang!="string"||!n.lang.trim()||n.localService!==!0&&!(t===!0&&n.localService===!1))return-1;let i=Ra(n.lang),r=Ra(e);if(i.code!==r.code)return-1;let s=i.region===r.region||r.region==="cn"&&i.simplified&&!i.region,o=/\b(daniel|george|oliver|ryan|arthur|male|kangkang|yunxi|yunyang)\b|康康|云希|云扬/i.test(n.name);return(n.localService?100:0)+(s?20:0)+(o?2:0)}function xr(n,e,t){let i,r=-1;for(let s of n){let o=od(s,e,t);o>r&&(i=s,r=o)}return i}function uc(n,e,t){try{let i=(n?.getVoices()??[]).map(s=>({voice:s,weight:od(s,e,t)})).filter(({voice:s,weight:o})=>o>=0&&typeof s.voiceURI=="string"&&s.voiceURI.trim()).sort((s,o)=>o.weight-s.weight),r=new Set;return i.filter(({voice:s})=>r.has(s.voiceURI)?!1:(r.add(s.voiceURI),!0)).map(({voice:s})=>s)}catch{return[]}}function br(n){return JSON.stringify([n.voiceURI,n.name,n.lang,n.localService])}function Ov(n,e){let{language:t,primary:i,chosen:r,alternate:s,localOnly:o,allowCloud:l}=e,a=r?n.filter(h=>h.voiceURI===r):n;if(t===i)return r&&!a.length?void 0:xr(a,t,!!r&&!o&&l===!0)??(o?xr(n,t,!1):void 0);let c=s?n.filter(h=>h.voiceURI===s):n;if(!(s&&!c.length))return xr(c,t,!1)??xr(n,t,!1)??xr(a,i,!1)}function ad(n){switch(n){case"voice-unavailable":case"language-unavailable":return"音色或语言已不可用，请刷新音色后重选";case"audio-busy":return"音频输出已被占用，请稍后手动试听";case"audio-hardware":return"音频输出不可用，请检查扬声器后重试";case"not-allowed":return"播放被宿主限制，请回到前台手动试听";case"network":return"语音服务连接失败，未切换服务";case"interrupted":case"canceled":return"朗读被中断，请手动重试";default:return"系统语音播放失败，请重新选择音色"}}function ld(n,e,t,i,r,s,o){let{chosen:l,language:a,primary:c,localOnly:h}=e,u=!1,f=[],m=()=>{u=!0,f.forEach(clearTimeout),n.removeEventListener?.("voiceschanged",v),i.removeEventListener("abort",m)},g=p=>{m(),i.aborted||o(p)};function v(){if(!(u||i.aborted))try{let p=n.getVoices(),d=t?p.find(y=>br(y)===t):Ov(p,e);if(d){m(),r(d);return}if(t)return g("当前音色已变化，已停止朗读，请刷新音色后重试");if(a===c&&l&&p.some(y=>y.voiceURI===l))return g("所选音色不符合当前语言或隐私设置，请重新选择");if(h&&!l&&p.some(y=>typeof y.lang=="string"&&Ra(y.lang).code===Ra(a).code))return g("没有可用的本地应答音色")}catch{g("无法读取系统音色，请手动刷新")}}if(v(),!(u||i.aborted)&&(s(),!i.aborted)){i.addEventListener("abort",m,{once:!0}),n.addEventListener?.("voiceschanged",v);for(let p of[160,480,1100,2300,3500])f.push(setTimeout(v,p));f.push(setTimeout(()=>g(l?"所选音色不可用，请刷新音色或重新选择":"未找到可用的本地音色，请检查系统音色后手动重试"),4e3))}}async function Pa(n,e,t=!1,i=!1){try{let r=n.SpeechRecognition??n.webkitSpeechRecognition;if(!r)return{status:"unsupported"};let s=new r;s.lang=e,s.continuous=t,s.interimResults=!1;let o="unsupported";if(typeof s.processLocally=="boolean"&&r.available){let l=await r.available({langs:[e],processLocally:!0});if(l==="available")return s.processLocally=!0,s.processLocally===!0?{status:"available",route:{recognizer:s,local:!0}}:{status:"unknown"};if(l!=="downloadable"&&l!=="downloading"&&l!=="unavailable")return{status:"unknown"};o=l}return!t&&i===!0?{status:o,route:{recognizer:s,local:!1}}:{status:o}}catch(r){let s=r&&typeof r=="object"&&"name"in r?r.name:"";return{status:s==="NotAllowedError"||s==="SecurityError"?"blocked":"unknown"}}}function Ia(n,e=!1){let t=e?"可用键盘输入":"可用 DSH 原生输入";return{available:"本地识别可用，尚未开启麦克风",downloadable:"语言包尚未就绪，请手动准备后重试",downloading:"语言包正在准备，完成后请重新检查",unavailable:`当前语言不支持离线识别，${t}`,unsupported:`当前环境不支持可验证的离线识别，${t}`,blocked:`本地识别被宿主策略限制，${t}`,unknown:"无法确认本地识别能力，请手动重试"}[n]}function hd(n){switch(n){case"audio-capture":return"采音中断，请检查默认输入设备后重试";case"no-speech":return"没有听到语音，请检查麦克风后重试";case"language-not-supported":return"当前语言不可用，请重新检查语言包";case"service-not-allowed":return"识别服务被宿主限制，请改用键盘输入";case"network":return"识别服务连接失败，已停止，请手动重试";case"aborted":return"识别已中断，请手动重试";default:return"识别服务不可用，请手动重试"}}function hc(n,e){if(typeof n!="number"||!Number.isFinite(n)||n>1)return!1;let t=Number.isFinite(e)?Math.max(0,Math.min(1,e)):.5;return n>=(95-60*t)/100}function cs(n){let e=/^(?:(?:hey[，,。.!！\s-]+|嘿[，,。.!！\s-]*))?(?:jarvis(?![a-z0-9_'’])|贾维斯|賈維斯)[，,：:。.!！?？\s-]*/i.exec(n.trim());return e?n.trim().slice(e[0].length).trim():void 0}var cd={hud:"hud",界面:"hud",全息界面:"hud",平视显示器:"hud",reactor:"reactor","3dreactor":"reactor","3d":"reactor",反应堆:"reactor","3d反应堆":"reactor",电弧反应堆:"reactor",glow:"glow",发光:"glow",光晕:"glow",发光效果:"glow"};function dc(n){let e=n.toLowerCase().replace(/[\s，,。.!！?？-]/g,""),t=/^(?:请)?(开启|打开|显示|关闭|隐藏|turnon|turnoff|enable|disable|show|hide)(?:the)?(.+)$/.exec(e);if(!t)return;let[,i,r]=t;if(!r||!i||!Object.hasOwn(cd,r))return;let s=cd[r],o=/^(开启|打开|显示|turnon|enable|show)$/.test(i);return{[s]:o}}var ud={status:/^(?:报告(?:系统)?状态|(?:系统)?状态报告|系统状态|report(?:system)?status|(?:system)?status(?:report)?)$/,progress:/^(?:报告)?扫描进度$|^(?:report)?scanprogress$/,scan:/^(?:开始|启动|执行|模拟|运行)(?:模拟)?扫描$|^(?:start|run|begin)(?:a)?(?:simulated)?scan$/,hello:/^(?:你好|您好|hello|hi)$/,louder:/^(?:调高|提高|增大)音量$|^volumeup$/,quieter:/^(?:调低|降低|减小)音量$|^volumedown$/,mute:/^(?:静音|关闭播报声音|mute)$/,unmute:/^(?:取消静音|解除静音|恢复播报声音|unmute)$/};function fc(n,e){let t=n.toLowerCase().replace(/[\s，,。.!！?？-]/g,"").replace(/^(请|please)/,"");return Object.keys(ud).find(i=>(i!=="hello"||e)&&ud[i].test(t))}function pc(n){let e=n.toLowerCase().replace(/[\s，,。.!！?？-]/g,"").replace(/^(请|please)/,"");if(/^(?:(?:切换|选择|更换|打开)(?:当前)?模型(?:菜单|列表)?|(?:switch|choose|change|select|open)(?:the)?model(?:menu|list)?)$/.test(e))return"model";if(/^(?:截图|截屏|屏幕截图|保存截图|(?:take|save)?(?:a)?screenshot|capturescreen)$/.test(e))return"screenshot";if(/^(?:向|往)?上(?:滚动?|翻页?)$|^scrollup$/.test(e))return"scrollUp";if(/^(?:向|往)?下(?:滚动?|翻页?)$|^scrolldown$/.test(e))return"scrollDown";if(/^(?:滚动到|滚到|回到|跳到|返回)(?:顶部|最上面|开头)$|^(?:scrollto|goto)(?:the)?top$/.test(e))return"top";if(/^(?:滚动到|滚到|回到|跳到|返回)(?:底部|最下面|末尾)$|^(?:scrollto|goto)(?:the)?bottom$/.test(e))return"bottom";if(/^发送(?:当前|上屏|输入框中的?)?(?:草稿|输入框内容|内容)$|^send(?:the|current)?draft$/.test(e))return"sendDraft";if(/^清空(?:当前)?(?:会话|对话|聊天|聊天记录)$|^clear(?:the|current)?(?:conversation|chat|session)$/.test(e))return"clear"}var Vn={phase:"idle",message:"待机",draft:"",wave:"none"};function La(n){return[n.enabled,n.voice,n.language,n.autoSend,n.autoRead,n.streamRead,n.vad,n.vadSilence,n.vadThreshold,n.listenAfterBreak,n.offlineAsr,n.remoteAsr,n.cloudAsr,n.cloudTts,n.tts,n.rate,n.rateEn,n.pitch,n.pitchEn,n.pause,n.pauseEn,n.adaptiveVolume,n.localReply,n.cueStyle,n.volume,n.systemVoice,n.wakeSensitivity,n.noiseSuppression,n.bargeIn,n.sound].join("|")}function dd(){return!document.hidden&&document.hasFocus()}var Da=class{constructor(e){this.io=e;this.preferences=La(e.settings()),window.addEventListener("blur",this.stop),window.addEventListener("pagehide",this.stop),document.addEventListener("visibilitychange",this.visibility)}state=Vn;operation;graph;timer;preferences;selectedServices=new Map;disposed=!1;tone;voiceScan=!1;mic=new Aa;meter;finishCapture;queue;queueTimer;reading=!1;streamBlocked=!1;gapUntil=0;pauseTimer;finished=!1;explicitStream=!1;visibility=()=>{document.hidden&&this.stop()};sync(){let e=this.io.settings();!e.enabled||!e.voice||e.tts!=="system"?this.selectedServices.clear():this.selectedServices.get(e.language)?.uri!==e.systemVoice&&this.selectedServices.delete(e.language);let t=La(e);(t!==this.preferences||this.io.settings().muted&&this.queue)&&(this.preferences=t,this.stop())}set(e,t,i="none",r="",s=!1,o={}){this.disposed||(this.state={phase:e,message:t,wave:i,draft:r,...o,...s?{reviewAction:!0}:{}},this.io.update(this.state))}scanTone(){this.effectTone("scan")}confirmTone(){this.effectTone("confirm")}bootTone(){this.effectTone("boot")}lockTone(){this.effectTone("lock")}commandTone(){this.effectTone("command")}breakTone(){this.effectTone("break")}effectTone(e){let t=this.io.settings();if(this.disposed||!t.enabled||t.sound!==!0||!t.volume||!dd()||this.voiceScan||this.tone||["wake","listening","speaking","starting"].includes(this.state.phase))return;let i=this.tone=new AbortController,r=setTimeout(()=>i.abort(),250);i.signal.addEventListener("abort",()=>{clearTimeout(r),this.tone=void 0},{once:!0});try{let s=new Sn(i.signal);s.running?s.chirp(t.volume,e,t.cueStyle):s.ready.then(()=>{s.chirp(t.volume,e,t.cueStyle)||i.abort()}).catch(()=>i.abort())}catch{i.abort()}}wakeCue(e,t){this.io.event?.("wake"),this.voiceScan=!0;try{this.io.scan()}finally{this.voiceScan=!1}if(t.sound!==!0)return!1;try{return e.chirp(t.volume,"wake",t.cueStyle)}catch{return!1}}release(){clearTimeout(this.timer),this.timer=void 0,this.finishCapture=void 0,this.tone?.abort(),this.operation?.abort(),this.operation=void 0,this.graph=void 0,this.meter=void 0}stop=()=>{this.queue&&this.dropQueue(!0),this.release(),(this.state.phase!=="idle"||this.state.message!==Vn.message)&&this.set("idle",Vn.message)};fail(e){this.queue&&this.dropQueue(!0),this.release(),this.set("error",e),this.io.event?.("fault")}denied(){let e="麦克风未授权，已停止语音";this.fail(e),this.io.fallback?.(e)}timeout(e,t="操作超时，语音已停止"){clearTimeout(this.timer),this.timer=setTimeout(()=>this.fail(t),e)}allowed(){let e=this.io.settings();return!this.disposed&&e.enabled&&e.voice&&dd()}begin(e=!1){return!e&&this.queue&&this.dropQueue(!0),this.release(),this.preferences=La(this.io.settings()),this.operation=new AbortController,this.operation.signal}current(e){return!e.aborted&&this.allowed()&&this.preferences===La(this.io.settings())}async checkLocal(){if(!this.allowed())return this.fail("请在前台启用语音交互");if(!["idle","error"].includes(this.state.phase)||this.queue)return;if(!window.isSecureContext)return this.fail("本地语音需要可信的安全上下文");let e=this.begin();this.set("starting","检查离线识别能力"),this.timeout(6e3,"能力检查超时，请手动重试");let t=await Pa(window,this.io.settings().language);this.current(e)&&(this.release(),this.set(t.route?.local?"idle":"error",Ia(t.status,this.io.web)))}async installLanguage(){if(!this.allowed())return this.fail("请在前台启用语音交互");let e=window,t=this.begin();this.set("starting","浏览器正在准备语言包"),this.timeout(12e4);try{let i=e.SpeechRecognition??e.webkitSpeechRecognition;if(!i?.install||!i.available)return this.fail("浏览器不支持安装本地语言包");let r=await i.install({langs:[this.io.settings().language],processLocally:!0});if(!this.current(t))return;if(!r)return this.fail("未能安装语言包，请检查浏览器和语言支持");let s=await Pa(e,this.io.settings().language);if(!this.current(t))return;this.release(),s.route?.local?this.set("idle","本地语言包已就绪，请手动开始听写"):this.fail(Ia(s.status,this.io.web))}catch{t.aborted||this.fail("无法安装语言包，请检查浏览器权限和网络")}}async testMic(){if(!this.allowed())return this.fail("请在前台启用语音交互");if(!["idle","error"].includes(this.state.phase)||this.queue)return;if(!Ca())return this.fail("麦克风接口不可用，请检查安全上下文和宿主权限");let e=this.begin();this.set("starting","等待麦克风授权 · 仅测电平"),this.timeout(15e3,"麦克风授权超时，请手动重试");let t=!1;try{let i=this.graph=new Sn(e);if(i.running||await i.ready,!this.current(e))return;if(!i.running)return this.fail("音频分析不可用，请手动重试");t=!0;let r=await this.mic.acquire(e,this.io.settings().noiseSuppression===!0,l=>{e.aborted||this.fail(l)});if(t=!1,!r)return;if(!this.current(e))return r.stop();i.microphone(r.stream);let s=()=>{if(!this.current(e)||!i.running)return this.stop();this.set("listening","正在测试麦克风 · 5 秒后自动停止","live","",!1,{micLevel:i.rms()})},o=setInterval(s,100);e.addEventListener("abort",()=>clearInterval(o),{once:!0}),clearTimeout(this.timer),this.timer=setTimeout(()=>{e.aborted||(this.release(),this.set("idle","测试结束，麦克风已关闭"))},5e3),s()}catch(i){if(e.aborted)return;if(t&&as(i))return this.denied();this.fail(t?ls(i):"无法测试麦克风，请检查设备")}}finishRecording(){if(!this.allowed())return this.stop();this.state.recording&&this.finishCapture?.()}useLocalService(e,t){return e.offlineAsr||t&&e.remoteAsr&&this.io.pairedLocalAsr?.()===!0}async recordInstruction(e,t,i,r,s){let o=s?this.io.remoteRecognize:this.io.offlineRecognize;if(!o)return this.fail("语音服务尚未连接，请检查配对和模型配置");if(!nd())return this.fail("宿主不支持本机录音，请改用键盘输入");let l=this.begin();this.set("starting",s?"远程听写 · 将向服务商发送录音":"本机听写 · 等待麦克风授权"),this.timeout(2e4,"麦克风授权超时，请手动重试");let a=!1;try{let c=this.graph=new Sn(l);if(c.running||await c.ready,!this.current(l))return;if(!c.running)return this.fail("音频输入未就绪，请手动重试");a=!0;let h=await this.mic.acquire(l,e.noiseSuppression===!0,_=>{l.aborted||this.fail(_)});if(a=!1,!h)return;if(!this.current(l))return h.stop();c.microphone(h.stream);let u=!t&&!r&&!i&&this.wakeCue(c,e),f=performance.now()+(u?180:0),m=e.vadThreshold*(t?1.5-e.wakeSensitivity:1),g=new os(m,e.vadSilence),v,p=!1,d=!1,y=()=>{p||(p=!0,clearInterval(v),h.stop(),this.finishCapture=void 0,!l.aborted&&(this.set("starting","麦克风已关闭 · 正在准备转写"),this.timeout(6e3,"录音处理超时，请重试")))},M=id(h.stream,l,y);p||(this.finishCapture=()=>{if(!this.current(l))return this.stop();d=!0,M.finish()},v=setInterval(()=>{if(!this.current(l))return this.stop();if(!c.running)return this.fail("音频采集已中断，请手动重试");let _=performance.now();_>=f&&g.push(c.rms(),_)&&e.vad&&M.finish()},40),this.set(t?"wake":"listening",t?"本机单句唤醒 · 请说 Hey Jarvis":s?"远程听写 · 结束后发送录音":"本机听写 · 请说一条指令","live","",!1,{recording:!0}),this.timeout(16e3,"录音超时，已取消")),M.completed.then(async _=>{if(!this.current(l))return;if(!d&&!g.started)return this.fail("没有检测到语音，录音已丢弃");let E=this.io.settings();if(s?!E.remoteAsr||E.offlineAsr||t||i||r:!this.useLocalService(E,t||i||r))return this.stop();if(this.set("starting",s?"远程服务转写中":"本机服务转写中"),!this.current(l))return;this.timeout(9e4,"转写超时，已取消");let T=await o(_,e.language,l);if(!this.current(l))return;let A=typeof T?.text=="string"?T.text.trim():"";if(!A||A.length>8192)return this.fail("未识别到有效指令，请手动重试");if(!t)return this.accept(A,i);let P=cs(A);if(P===void 0||T.confidence!==void 0&&!hc(T.confidence,e.wakeSensitivity))return this.fail("未检测到明确的 Hey Jarvis，已结束监听");let b=this.wakeCue(c,e);clearTimeout(this.timer);let S=()=>{if(this.current(l)){if(P)return this.accept(P,!1);if(e.localReply&&!e.muted&&e.volume>0)return this.playCompleted(e.language==="en-GB"?"Ready.":"我在。","wake");this.listen(!1,!1,"silent")}};b?this.timer=setTimeout(S,125):S()}).catch(_=>{l.aborted||this.fail(lc(_,s,"听写"))})}catch(c){if(l.aborted)return;if(a&&as(c))return this.denied();this.fail(a?ls(c):"本机录音不可用，请检查宿主支持")}}start(e=!1){return this.listen(e,!1)}async listen(e,t,i=!1){if(this.disposed)return;if(!this.allowed())return this.fail("请在前台启用语音交互");if(!Ca())return this.fail("麦克风接口不可用，请检查安全上下文和宿主权限");let r=this.io.settings();if(i&&(!r.panel||r.collapsed||i===!0&&(!r.localReply||r.muted)))return this.stop();if(t&&(!r.bargeIn||!r.listenAfterBreak||!r.panel||r.collapsed))return this.stop();let s=r.remoteAsr===!0&&!r.offlineAsr&&!e&&!t&&!i;if(this.useLocalService(r,e||t||!!i)||s)return this.recordInstruction(r,e,t,!!i,s);let o=this.begin();this.set("starting",t?"已打断 · 检查本地语音":"检查本地语音支持"),this.timeout(3e4,"启动超时，请检查麦克风授权并手动重试");let l=!1;try{let a=this.graph=new Sn(o),{route:c,status:h}=await Pa(window,r.language,e,!t&&!i&&r.cloudAsr);if(!this.current(o))return;if(!c)return this.fail((t?"已打断 · ":"")+Ia(h,this.io.web));let{recognizer:u,local:f}=c;this.set("starting",f?"本地识别 · 等待麦克风授权":"浏览器识别 · 可能上传录音"),l=!0;let m=await this.mic.acquire(o,r.noiseSuppression===!0,M=>{o.aborted||this.fail(M)});if(l=!1,!m)return;if(!this.current(o))return m.stop();let g=!1,v,p=()=>{if(!g){g=!0,clearInterval(v),u.onresult=u.onend=u.onerror=null;try{u.abort()}catch{}m.stop()}};o.addEventListener("abort",p,{once:!0}),a.microphone(m.stream);let d=e,y=M=>{if(!r.vad||!u.stop||g||o.aborted)return;let _=new os(r.vadThreshold,r.vadSilence),E=performance.now()+(M?180:0);v=setInterval(()=>{let T=performance.now();if(!(g||o.aborted||T<E||!a.running)&&_.push(a.rms(),T)){clearInterval(v),this.set("listening","已检测到停顿 · 等待转写"),this.timeout(3e3);try{u.stop?.(),m.stop()}catch{g||this.fail("识别未完成，请重试")}}},40)};if(u.onresult=M=>{if(g||!this.current(o))return;let _=!1,E=!1;for(let T=M.resultIndex;T<M.results.length;T++){let A=M.results[T];if(!A?.isFinal)continue;let P=A[0]?.transcript,b=typeof P=="string"?P.trim():void 0;if(!b)continue;if(d){if(A[0]?.confidence!==void 0&&!hc(A[0].confidence,r.wakeSensitivity)||(b=cs(b),b===void 0))continue;if(d=!1,E=this.wakeCue(a,r),this.set("listening","已唤醒 · 请说指令","live"),this.timeout(15e3),!b){_=r.localReply===!0&&!r.muted&&r.volume>0,_||y(E);continue}}p();let S=b;clearTimeout(this.timer),E?this.timer=setTimeout(()=>{this.current(o)&&this.accept(S,t)},125):this.accept(S,t);return}if(_){p(),clearTimeout(this.timer),this.set("starting","已唤醒 · 准备本地应答");let T=()=>{this.current(o)&&this.playCompleted(r.language==="en-GB"?"Ready.":"我在。","wake")};E?this.timer=setTimeout(T,125):T()}},u.onerror=M=>{if(!(o.aborted||g)){if(M.error==="not-allowed")return this.denied();this.fail(hd(M.error))}},u.onend=()=>{!g&&!o.aborted&&this.fail(d?"监听已结束，未检测到唤醒词":"未识别到指令，请手动重试")},f?u.processLocally!==!0:e||t||i||r.cloudAsr!==!0)return this.fail("识别模式不可用，已停止");if(u.start(m.track),g||!this.current(o))return;e||y(!t&&!i&&this.wakeCue(a,r)),this.set(e?"wake":"listening",t?"已打断 · 请说一条指令（仅本地）":e?"本地监听 · 请说 Hey Jarvis":f?"本地识别 · 请说指令":"浏览器识别 · 可能上传录音","live"),this.timeout(e?12e4:15e3)}catch(a){if(o.aborted)return;if(l&&as(a))return this.denied();if(l)return this.fail(ls(a));this.fail(t?"已打断朗读，本地识别不可用":"无法启动识别，请检查音轨支持与麦克风权限")}}acknowledge(e,t=!0){if(!this.allowed())return;this.set("idle",e);let i=this.io.settings();i.localReply&&!i.muted&&i.volume>0?this.playCompleted(e,"local",e):t&&this.confirmTone()}report(e=!1){if(!this.allowed()||["starting","listening","wake","confirm","sending"].includes(this.state.phase))return;this.stop();let t=this.io.settings(),i=_a(t),r=t.language==="en-GB",s=r?t.hud?"Display on, ":"Display off, ":t.hud?"界面已开启，":"界面已关闭，",o=r?`simulated scan at ${i} percent.`:`模拟扫描进度百分之${i}。`;this.io.event?.("report"),this.acknowledge((e?"":s)+o)}localAction(e){let t=this.io.settings(),i=t.language==="en-GB";if(e==="hello")return this.acknowledge(i?"Hello, I am ready.":"你好，随时可以开始。");if(e==="status"||e==="progress")return this.set("idle",Vn.message),this.report(e==="progress");if(e==="scan"){this.set("idle",Vn.message),this.io.scan();let o=t.hud&&t.effects&&t.motion;return this.acknowledge(i?o?"Simulated scan started.":"Scan effects are off.":o?"已启动模拟扫描。":"扫描特效已关闭。",!1)}if(e==="mute"||e==="unmute"){let o=e==="mute";return this.io.patch({muted:o}),this.acknowledge(i?o?"Speech muted.":"Speech restored.":o?"播报已静音。":"播报声音已恢复。")}let r=e==="louder"?10:-10,s=Math.min(100,Math.max(0,Math.round(t.volume*100)+r));this.io.patch({volume:s/100}),this.acknowledge(i?`Volume at ${s} percent.`:`音量百分之${s}。`)}applyAction(e,t,i){if(i)return this.localAction(i);if(e){if(!this.io.command)return this.fail("此版本未提供该语音操作");this.set("idle","已请求界面操作"),this.commandTone(),this.io.command(e)}else t?(this.io.patch(t),this.acknowledge(this.io.settings().language==="en-GB"?"Display updated.":"已调整显示设置。")):this.fail("无法确认该界面操作")}accept(e,t){this.queue&&this.dropQueue(!0),this.release(),this.io.event?.("command");let i=cs(e)??e,r=pc(i),s=dc(i),o=fc(i,this.io.settings().localReply);r||s||o?t?(this.set("confirm","核对后执行界面操作","none",e,!0),this.commandTone(),this.timeout(6e4)):this.applyAction(r,s,o):!this.io.web&&!t&&this.io.settings().autoSend===!0?this.dispatch(e):(this.set("confirm",this.io.web?"核对后填入网页输入框，不自动发送":"确认后发送给当前会话","none",e),this.commandTone(),this.timeout(6e4))}async confirm(){if(this.state.phase==="confirm"){if(!this.allowed())return this.stop();if(this.state.reviewAction){let e=cs(this.state.draft)??this.state.draft;this.release(),this.applyAction(pc(e),dc(e),fc(e,this.io.settings().localReply));return}await this.dispatch(this.state.draft)}}async dispatch(e){if(!this.allowed())return this.stop();let t=this.begin();this.set("sending",this.io.web?"正在填入网页输入框":"正在提交给 DSH"),this.timeout(6e4);let i=!1;try{i=await this.io.send(e)}catch{}this.current(t)&&(this.release(),i?(this.set("idle",this.io.web?"已填入网页输入框，尚未发送":"已交给 DSH"),this.confirmTone()):this.fail(this.io.web?"无法填入，请检查网页输入框":"DSH 未确认发送，请检查当前会话"))}dropQueue(e){clearTimeout(this.queueTimer),clearTimeout(this.pauseTimer),this.queueTimer=this.pauseTimer=void 0,this.gapUntil=0,this.queue?.clear(),this.queue=void 0,this.reading=!1,this.streamBlocked=e}beginStream(){this.disposed||(this.queue?.purpose==="reply"&&this.stop(),this.cancelStream(),this.explicitStream=!0,this.finished=!1,this.canStream()&&(this.streamBlocked=!1,this.queue=new ai,this.boundQueue()))}cancelStream(){if(this.streamBlocked=!0,this.queue?.purpose!=="stream")return;let e=this.reading;this.dropQueue(!0),e&&this.stop()}canStream(){let e=this.io.settings();return this.allowed()&&!e.muted&&e.volume>0&&(!this.queue||this.queue.purpose==="stream")&&e.autoRead===!0&&e.streamRead===!0&&!["confirm","listening"].includes(this.state.phase)&&(this.state.phase!=="starting"||this.reading)}boundQueue(){clearTimeout(this.queueTimer),this.queueTimer=setTimeout(()=>this.cancelStream(),12e4)}stream(e){if(!(!e||this.disposed||this.streamBlocked||this.finished&&(this.explicitStream||this.queue))){if(!this.canStream())return this.cancelStream();if(this.finished=!1,this.queue??=new ai,!this.queue.append(e))return this.cancelStream();this.boundQueue(),this.pump()}}finish(e){if(!(this.disposed||this.finished)){if(this.finished=!0,this.streamBlocked||!this.canStream()||!e.trim()){this.cancelStream(),this.explicitStream||(this.streamBlocked=!1);return}if(this.queue??=new ai,clearTimeout(this.queueTimer),!this.queue.finish(e))return this.cancelStream();this.pump()}}pump(){let e=this.queue;if(!e||this.pauseTimer||this.reading&&this.operation)return;let t=this.io.settings();if(!this.allowed()||t.muted||e.purpose==="reply"&&!t.autoRead||e.localOnly&&!t.localReply||e.purpose==="stream"&&!this.canStream())return this.stop();let i=this.gapUntil-performance.now();if(i>0&&e.pending){this.set("speaking","句间停顿"),this.pauseTimer=setTimeout(()=>{this.pauseTimer=void 0,this.queue===e&&this.pump()},Math.ceil(i));return}let r=e.shift();if(r){this.reading=!0;let s=td(r,t,e.lastVolume);e.lastVolume=s.volume,this.speak(r,s)}else if(e.sealed){let s=this.reading;this.dropQueue(e.purpose!=="stream"&&this.streamBlocked),s&&(this.release(),e.purpose==="wake"?this.listen(!1,!1,!0):this.set("idle",e.completion??Vn.message))}else this.reading&&this.set("speaking","等待下一句")}spoken(e,t){if(!e.aborted){if(!this.reading||!this.current(e))return this.stop();this.release(),this.gapUntil=performance.now()+t,this.pump()}}playCompleted(e,t,i){if(this.stop(),!this.allowed()||this.io.settings().muted)return;let r=new ai(t,i);if(!r.finish(e))return this.fail("内容过长或为空，未朗读");this.queue=r,this.pump()}reply(e){let t=this.io.settings();!this.allowed()||t.muted||!(t.volume>0)||!t.autoRead||!e.trim()||this.queue?.purpose==="wake"||["confirm","listening","starting"].includes(this.state.phase)||this.playCompleted(e,"reply")}preview(){if(!this.allowed())return this.fail("请先启用语音交互");let e=this.io.settings();if(e.muted)return this.fail("播报已静音");if(!(e.volume>0))return this.fail("音量为零，请调高后试听");this.playCompleted(e.language==="en-GB"?"Voice ready, how may I help?":"系统已就绪，有什么可以帮你？","preview")}speak(e,t){let i=this.io.settings(),r=this.begin(!0);if(i.muted||!(i.volume>0)||!this.queue)return this.stop();let s;try{this.queue.localOnly&&(s=this.io.localClip?.(e))}catch{return this.fail("无法读取本地短答")}if(s||i.tts==="bridge"||i.tts==="offline"||i.tts==="remote"&&!this.queue.localOnly){if(!s&&this.io.web&&i.tts==="bridge")return this.fail("网页模式未提供外部合成适配器");this.speakLocal(e,r,i,t,s);return}let o=t.language,l=this.queue;try{let a=window.speechSynthesis;if(!a||typeof a.getVoices!="function"||typeof a.speak!="function"||typeof a.cancel!="function"||typeof window.SpeechSynthesisUtterance!="function")return this.fail("当前环境不支持系统播报，请检查本机语音服务");if(a.speaking||a.pending||a.paused)return this.fail("系统语音正在被占用");ld(a,{language:o,primary:i.language,chosen:i.systemVoice,alternate:o===i.language?void 0:this.io.voiceFor?.(o),localOnly:l.localOnly,allowCloud:i.cloudTts},l.voicePins.get(o),r,c=>{if(!(!this.current(r)||l!==this.queue)){if(o===i.language&&i.systemVoice&&c.voiceURI===i.systemVoice){let h=this.selectedServices.get(o);if(h?.uri===i.systemVoice&&h.local!==c.localService){this.fail("所选音色的服务类型已变化，请切回自动后重新选择");return}this.selectedServices.set(o,{uri:i.systemVoice,local:c.localService})}l.voicePins.set(o,br(c)),this.speakSystem(a,c,e,i,r,t)}},()=>this.set("starting","等待系统载入音色"),c=>this.fail(c))}catch{r.aborted||this.fail("无法获取系统音色，请手动刷新")}}onPlayback(e,t){!this.current(e)||!this.queue||(this.queue.announced||(this.queue.announced=!0,this.io.event?.("speak")),this.queue.localOnly||this.watchInterruption(e,t))}watchInterruption(e,t){if(t.bargeIn!==!0||!t.panel||t.collapsed||!this.current(e)||!Ca())return;let i=performance.now();this.queue&&this.reading&&(this.queue.monitorUntil??=i+9e4);let r=this.queue?.monitorUntil===void 0?9e4:this.queue.monitorUntil-i,s=this.state.message;rd(e,{mic:this.mic,noiseSuppression:t.noiseSuppression===!0,threshold:t.vadThreshold,limitMs:r},()=>{if(this.current(e)&&(this.stop(),this.io.event?.("interrupt"),this.io.interrupted?.(),this.effectTone("break"),!(!t.listenAfterBreak||!t.bargeIn||!t.panel||t.collapsed))){if(!this.tone){this.listen(!1,!0);return}this.set("starting","已打断 · 准备本地听写"),this.timer=setTimeout(()=>{this.allowed()?this.listen(!1,!0):this.stop()},90)}},o=>{this.current(e)&&(this.meter=o,this.set("speaking",o?s+" · 麦克风开启":s,o?"live":"simulated"))},()=>{e.aborted||this.denied()},o=>{e.aborted||this.fail(o)})}speakSystem(e,t,i,r,s,o){if(!this.current(s)||this.io.settings().muted)return this.stop();let l=!this.queue?.localOnly&&o.language===r.language&&r.cloudTts===!0&&!!r.systemVoice&&t.voiceURI===r.systemVoice;try{let a=t.localService,c=br(t),h=()=>{try{return e.getVoices().some(v=>br(v)===c)}catch{return!1}};if(e.speaking||e.pending||e.paused)return this.fail("系统语音正在被占用");let u=new window.SpeechSynthesisUtterance(i);u.voice=t,u.lang=t.lang,u.pitch=o.pitch,u.rate=o.rate,u.volume=o.volume;let f=!1,m=!1,g=()=>{m&&!s.aborted&&!h()&&this.fail("当前音色已移除或发生变化，请刷新音色后重试")};if(s.addEventListener("abort",()=>{if(e.removeEventListener?.("voiceschanged",g),u.onstart=u.onpause=u.onend=u.onerror=null,m)try{e.cancel()}catch{}},{once:!0}),u.onstart=()=>{f||!m||!this.current(s)||(f=!0,this.onPlayback(s,r))},u.onpause=()=>{m&&r.bargeIn&&this.stop()},u.onend=()=>{m&&(m=!1,queueMicrotask(()=>this.spoken(s,o.pause)))},u.onerror=v=>{m&&(m=!1,s.aborted||this.fail(ad(v?.error)))},this.set("speaking",a?"本地系统音色":"远程系统音色 · 可能上传文字","simulated"),this.timeout(this.queue?.purpose==="wake"?8e3:9e4),!this.current(s)||this.io.settings().muted)return this.stop();if(!u.voice||br(u.voice)!==c||u.voice.localService!==a||a!==!0&&!(a===!1&&l&&this.io.settings().cloudTts===!0))return this.fail("系统音色未通过隐私检查");if(!h())return this.fail("系统音色已变化，请手动刷新");e.addEventListener?.("voiceschanged",g),m=!0,e.speak(u)}catch{s.aborted||this.fail("系统语音播放失败，请检查音色")}}async speakLocal(e,t,i,r,s){let o=i.tts==="remote"&&!s,l=o||i.tts==="offline"&&!s;this.set("starting",s?"准备本地短答":o?"远程合成 · 将发送朗读文字":"本地语音合成中"),this.timeout(this.queue?.purpose==="wake"?8e3:9e4);try{let a=this.graph=new Sn(t);if(a.running||await a.ready,t.aborted)return;if(!this.current(t)||this.io.settings().muted)return this.stop();if(!a.running)return this.fail("无法启用音频播放，请回到前台手动试听");let c=s;if(!c){let h=o?this.io.remoteSpeak:i.tts==="offline"?this.io.offlineSpeak:this.io.bridge;if(!h||this.io.settings().tts!==i.tts||this.io.web&&i.tts==="bridge")return this.fail("语音服务未连接，请检查配对和模型配置");if(o&&(!this.queue||this.queue.localOnly||i.tts!=="remote"))return this.stop();c=await h(e,{language:r.language,rate:r.rate,pitch:r.pitch,volume:r.volume,signal:t})}if(!this.current(t)||(await a.play(c,r.volume,()=>this.spoken(t,r.pause)),!this.current(t)))return;this.set("speaking",s?"本地短答":o?"远程合成":"本地合成","simulated"),this.onPlayback(t,i)}catch(a){t.aborted||this.fail(s?"本地短答播放失败":l?lc(a,o,"播报"):"本地语音合成或播放失败")}}samples(e){if(this.state.wave==="live"&&this.meter)return this.meter.read(e);if(this.state.wave==="live"&&this.graph)return this.graph.read(e);if(this.state.wave!=="simulated"){e.fill(128);return}let t=performance.now()*this.io.settings().speed/1e3;for(let i=0;i<e.length;i++){let r=i/e.length;e[i]=128+46*Math.sin(Math.PI*r)*(1+.6*Math.cos(t*13))*Math.sin(39*r-t*15)}}dispose(){this.disposed||(window.removeEventListener("blur",this.stop),window.removeEventListener("pagehide",this.stop),document.removeEventListener("visibilitychange",this.visibility),this.stop(),this.selectedServices.clear(),this.disposed=!0)}};var J=wn(require("react"),1);var Bt=wn(require("react"),1);var fd={"zh-CN":["我在。","你好，随时可以开始。","已调整显示设置。","已启动模拟扫描。","扫描特效已关闭。","播报声音已恢复。"],"en-GB":["Ready.","Hello, I am ready.","Display updated.","Simulated scan started.","Scan effects are off.","Speech restored."]};var Bv=new Set(Object.values(fd).flat()),mc=12*1024*1024,pd=1024*1024;function zv(n){if(typeof n!="string"||n.length>Math.ceil(pd/3)*4||n.length%4||!/^[A-Za-z0-9+/]+={0,2}$/.test(n))throw Error();let e=atob(n);if(e.length<=44||e.length>pd||e.length%2||e.slice(0,4)!=="RIFF"||e.slice(8,16)!=="WAVEfmt "||e.slice(36,40)!=="data")throw Error();let t=Uint8Array.from(e,l=>l.charCodeAt(0)),i=new DataView(t.buffer),r=l=>i.getUint16(l,!0),s=l=>i.getUint32(l,!0),o=s(24);if(s(4)!==t.length-8||s(16)!==16||r(20)!==1||r(22)!==1||o<8e3||o>48e3||s(28)!==o*2||r(32)!==2||r(34)!==16||s(40)!==t.length-44||s(40)>o*16)throw Error();return new Blob([t],{type:"audio/wav"})}function md(n){if(n.length>mc)throw Error();let e=JSON.parse(n);if(e?.version!==1||Object.keys(e).length!==2||typeof e.clips!="object"||!e.clips||Array.isArray(e.clips))throw Error();let t=new Map;for(let[i,r]of Object.entries(e.clips)){if(!Bv.has(i))throw Error();t.set(i,zv(r))}if(!t.size)throw Error();return t}function gd({runtime:n,state:e}){let[t,i]=(0,Bt.useState)(""),r=(0,Bt.useRef)(null);return Bt.default.createElement("div",{className:"jv-pack"},Bt.default.createElement("p",null,"Piper / Coqui · 本地短应答包"),Bt.default.createElement("p",null,"仅处理你手动选择的 .jvpack。限 12 MiB，仅留在内存。固定短答优先用本地录制的成品，动态文字仍交给所选语音引擎。"),Bt.default.createElement("input",{hidden:!0,type:"file",accept:".jvpack",ref:r,onChange:async s=>{let o=s.currentTarget,l=o.files?.[0];if(o.value="",!(!s.nativeEvent.isTrusted||!l||!e.settings.localReply))try{if(l.size>mc||!l.name.endsWith(".jvpack"))throw Error();let a=md(await l.text());if(r.current!==o||!o.isConnected||!n.snapshot().settings.localReply)return;n.loadClips(a),i("")}catch{i("无法读取。请检查应答包格式和大小。")}}}),Bt.default.createElement("div",{className:"jv-line"},Bt.default.createElement("button",{type:"button",onClick:s=>{s.isTrusted&&r.current?.click()}},"选择本地应答包"),Bt.default.createElement("span",null,e.clipCount," 条"),Bt.default.createElement("button",{disabled:!e.clipCount,onClick:()=>{n.loadClips(new Map),i("")}},"移除应答包")),t&&Bt.default.createElement("p",{role:"status"},t))}var Vv=[["hud","HUD 背景"],["bootSequence","启动自检序列"],["targeting","目标锁定与标线"],["radial","环形快捷菜单"],["bootSound","首次交互时播放开机音"],["panel","悬浮面板"],["diagnostics","独立仪表面板"],["journal","状态日志面板"],["grouped","组合拖动面板"],["ghost","闲置面板半隐"],["adaptive","空闲自动降帧"],["sound","本地提示与扫描音"],["effects","特效总开关"],["motion","动态效果"],["reactor","三维反应堆"],["grid","电路网格"],["scanlines","周期扫描线"],["particles","粒子"],["glow","光晕"],["click","点击脉冲"],["hover","悬浮流光"],["stream","流式入场"],["replyScan","回复扫描"],["simulatedMeters","模拟仪表"]],Hv={bootDuration:"开机序列 · ms",reticleSpeed:"目标锁定速度",scanEcho:"扫描残影",interference:"微弱干扰",panelDuration:"面板过渡 · ms",pitch:"中文音高",pitchEn:"英文音高",rateEn:"英文语速",pause:"中文句间停顿 · ms",pauseEn:"英文句间停顿 · ms",depth:"动态景深",ripple:"三维扰动",focusGlow:"扫描焦点",streamBoost:"回复联动",snap:"吸附距离 · px",vadThreshold:"发声阈值 · RMS",vadSilence:"静音端点 · ms",wakeSensitivity:"唤醒灵敏度",spin:"反应堆转速",drift:"粒子速度",flow:"电路流速",pulse:"光晕频率",interactionSpeed:"交互动效速度",intensity:"光晕强度",density:"粒子数量",scanSpeed:"扫描速度",opacity:"面板不透明度",speed:"动画速度",rate:"中文语速",volume:"音量"};function vd({runtime:n,state:e}){let{settings:t,voice:i,failure:r,alert:s}=e,o=_r(),[l,a]=(0,J.useState)(""),[c,h]=(0,J.useState)(""),[u,f]=(0,J.useState)([]),[m,g]=(0,J.useState)(0);(0,J.useEffect)(()=>{let y;try{t.voice&&t.tts==="system"&&(y=window.speechSynthesis)}catch{}let M=()=>f(uc(y,t.language,t.cloudTts));return M(),y?.addEventListener?.("voiceschanged",M),()=>y?.removeEventListener?.("voiceschanged",M)},[t.voice,t.language,t.cloudTts,t.tts,m]);let v=(y,M)=>{let _=y.currentTarget.closest(".jv-settings")?.querySelector(M);_?.focus({preventScroll:!0}),_?.scrollIntoView({block:"start"})},p=(y,M,_=!1)=>J.default.createElement("label",{className:"jv-toggle",key:y},M,J.default.createElement("input",{type:"checkbox",checked:t[y],disabled:_,onChange:E=>{let T=E.currentTarget.checked;T&&(y==="cloudTts"||y==="cloudAsr"||y==="autoRead"||y==="autoSend"||y==="bargeIn"||y==="streamRead"||y==="listenAfterBreak"||y==="localReply"||y==="pageAccess")?o.ask(y,()=>{(n.snapshot().settings.voice||y==="pageAccess"&&n.web&&n.snapshot().settings.enabled)&&n.patch({[y]:!0})}):n.patch({[y]:T})}})),d=y=>{let[M,_,E]=ya[y];return J.default.createElement("label",{key:y,className:"jv-slide"},Hv[y],J.default.createElement("output",null,t[y].toFixed(["bootDuration","snap","density","vadSilence","panelDuration","pause","pauseEn"].includes(y)?0:y==="vadThreshold"?3:2)),J.default.createElement("input",{type:"range",value:t[y],min:M,max:_,step:E,onChange:T=>n.patch({[y]:T.currentTarget.valueAsNumber})}))};return J.default.createElement("section",{className:"jv jv-settings","data-jv-os":n.device,"aria-label":"J.A.R.V.I.S. 设置"},o.dialog,s&&J.default.createElement("p",{role:"alert"},s," ",J.default.createElement("button",{onClick:n.dismiss},"收起提示")),r&&J.default.createElement("p",{role:"alert"},r," 已停用皮肤。可先选性能模式，再重新启用。"),J.default.createElement("header",null,J.default.createElement("div",null,J.default.createElement("small",null,"J.A.R.V.I.S.   /   HUD · 1.5 · ",ga[n.device]),J.default.createElement("h2",null,n.web?"网页全息叠加":"全息界面")),p("enabled","启用皮肤")),J.default.createElement("nav",{className:"jv-line","aria-label":"设置导航"},J.default.createElement("button",{type:"button",onClick:y=>v(y,"[data-jv-style]")},"外观"),J.default.createElement("button",{type:"button",onClick:y=>v(y,"[data-jv-speech]")},"语音与权限"),J.default.createElement("button",{type:"button",onClick:y=>v(y,".jv-hotkeys")},"快捷键"),J.default.createElement("button",{type:"button",onClick:y=>v(y,"summary")},"配置备份")),n.web&&J.default.createElement("section",null,J.default.createElement("div",{className:"jv-line"},J.default.createElement("h3",null,"页面适配"),p("pageAccess","允许当前页面适配",!t.enabled)),J.default.createElement("p",null,["chatgpt.com","chat.openai.com"].includes(location.hostname)?"ChatGPT":"通用语义标签"," · 默认仅叠加。授权后只跟踪接下来新一轮的助手消息，朗读还需单独开启。切换页面地址后请重新授权。网页结构不匹配时请手动操作。")),J.default.createElement("section",null,J.default.createElement("div",{className:"jv-line"},J.default.createElement("h3",{tabIndex:-1,"data-jv-style":""},"外观与动效"),J.default.createElement("button",{onClick:()=>n.patch(Bn)},"电影模式"),J.default.createElement("button",{onClick:()=>n.patch(fr)},"超感模式"),J.default.createElement("button",{onClick:()=>n.patch(pr)},"性能模式")),J.default.createElement("p",null,"电影模式降低转速与光晕，侧重阅读。超感模式增强景深和扫描残影。性能模式保留静态网格。视觉预设不会开启语音或联网。"),J.default.createElement("div",{className:"jv-grid"},Vv.map(([y,M])=>p(y,M))),J.default.createElement("div",{className:"jv-grid jv-ranges"},["bootDuration","reticleSpeed","scanEcho","interference","panelDuration","depth","ripple","focusGlow","streamBoost","snap","intensity","density","scanSpeed","opacity","speed","spin","drift","flow","pulse","interactionSpeed"].map(d),J.default.createElement("label",{className:"jv-line"},"目标帧率",J.default.createElement("select",{value:t.fps,onChange:y=>n.patch({fps:y.target.value==="30"?30:60})},J.default.createElement("option",null,"30"),J.default.createElement("option",null,"60")))),J.default.createElement("p",null,"窗口失焦时暂停动效。开启自适应后，空闲时降至 12 帧。双击标题可复位单块面板，位置只保存在此浏览器。"),t.journal&&J.default.createElement("p",null,"状态日志仅在当前窗口内存中保留最近 32 条时间与事件类型。关闭日志或切换会话会清空内容。"),J.default.createElement("button",{onClick:n.resetLayout},"复位全部面板"),J.default.createElement("button",{onClick:n.scan},"预览全屏扫描"),J.default.createElement("button",{onClick:()=>n.patch({panel:!0,collapsed:!1})},"展开面板")),J.default.createElement("section",null,J.default.createElement("div",{className:"jv-line"},J.default.createElement("h3",null,"本地提示音"),J.default.createElement("label",{className:"jv-line"},"音效风格",J.default.createElement("select",{value:t.cueStyle,onChange:y=>n.patch({cueStyle:y.target.value==="clear"?"clear":"soft"})},J.default.createElement("option",{value:"soft"},"柔和 · Soft"),J.default.createElement("option",{value:"clear"},"清晰 · Clear"))),J.default.createElement("button",{disabled:!t.enabled||!t.sound,onClick:()=>n.voice.confirmTone()},"试听确认音")),J.default.createElement("div",{className:"jv-line"},[["开机","bootTone"],["锁定","lockTone"],["指令","commandTone"],["打断","breakTone"],["扫描","scanTone"]].map(([y,M])=>J.default.createElement("button",{key:M,type:"button",disabled:!t.enabled||!t.sound,onClick:()=>n.voice[M]()},"试听",y,"音"))),J.default.createElement("p",null,"唤醒、扫描、执行和打断音均在本机合成。关闭「本地提示与扫描音」可单独关闭提示音。"),J.default.createElement("div",{className:"jv-grid"},d("volume"),p("muted","静音朗读"))),J.default.createElement("section",null,J.default.createElement("div",{className:"jv-line"},J.default.createElement("h3",{tabIndex:-1,"data-jv-speech":""},"语音交互"),p("voice","本次启用",!t.enabled)),J.default.createElement("p",null,n.device==="mac"?"系统设置 → 隐私与安全性 → 麦克风。":n.device==="windows"?"设置 → 隐私和安全性 → 麦克风，允许桌面应用访问。":"请在系统隐私设置中允许麦克风访问。",n.web?"允许浏览器及当前站点访问。":"桌面版检查 DSH 的权限，WebUI 检查浏览器与站点权限。","更换音频设备后请重新开始听写。"),n.web?J.default.createElement("p",null,"网页输入须逐条确认。请只在信任的页面使用麦克风。扩展不会请求自动发送，也不会访问网站内部接口。"):J.default.createElement(J.default.Fragment,null,J.default.createElement("p",null,"DSH 原生输入由宿主管理。请先指定 SenseVoice 本地模型，自动模式可能使用云端。皮肤不会替你开始录音。"),J.default.createElement("button",{onClick:()=>{n.openNative()||h("请在 DSH 插件管理中查找「语音输入」。")}},"前往 DSH 原生语音")),t.voice&&J.default.createElement(J.default.Fragment,null,J.default.createElement(Qh,{runtime:n,state:e}),J.default.createElement("div",{className:"jv-grid"},J.default.createElement("label",{className:"jv-line"},"语言",J.default.createElement("select",{value:t.language,onChange:y=>n.patch({language:y.target.value==="zh-CN"?"zh-CN":"en-GB"})},J.default.createElement("option",{value:"zh-CN"},"中文"),J.default.createElement("option",{value:"en-GB"},"English · UK"))),J.default.createElement("label",{className:"jv-line"},"音源",J.default.createElement("select",{value:t.tts,onChange:y=>{y.target.value==="offline"?n.patch({tts:"offline"}):y.target.value==="remote"?o.ask("remoteTts",()=>{n.snapshot().service===e.service&&n.patch({tts:"remote"})}):y.target.value==="bridge"?o.ask("bridge",()=>{n.hasBridge()&&n.patch({tts:"bridge"})}):n.patch({tts:"system"})}},J.default.createElement("option",{value:"system"},"系统优选"),e.service?.tts&&J.default.createElement("option",{value:"offline"},"本机 · ",e.service.tts),e.service?.remoteTts&&J.default.createElement("option",{value:"remote"},"API 云端合成"),!n.web&&J.default.createElement("option",{value:"bridge",disabled:!n.hasBridge()},"Piper / Coqui 桥接",n.hasBridge()?"":"（未接入）"))),d("wakeSensitivity"),p("noiseSuppression","麦克风降噪"),p("vad","语音端点检测"),d("vadThreshold"),d("vadSilence"),p("bargeIn","说话打断朗读"),p("listenAfterBreak","打断后本地听写",!t.bargeIn),p("localReply","本地简短应答"),p("adaptiveVolume","自动平衡语句音量"),p("autoRead","自动朗读新回复",n.web&&!t.pageAccess),p("streamRead","边生成边朗读",!t.autoRead),!n.web&&p("autoSend","跳过确认并自动发送")),t.localReply&&J.default.createElement(gd,{runtime:n,state:e}),J.default.createElement("div",{className:"jv-tuning"},J.default.createElement("div",{className:"jv-line"},J.default.createElement("h3",null,t.language==="zh-CN"?"中文 · 沉静":"English · UK"),J.default.createElement("button",{onClick:()=>n.patch(tc)},"恢复双语预设")),J.default.createElement("div",{className:"jv-grid jv-ranges"},t.language==="zh-CN"?["rate","pitch","pause"].map(d):["rateEn","pitchEn","pauseEn"].map(d)),J.default.createElement("p",null,"语言切换时各自保留调校值。声音名称仅在本次启用中保留，音高与语速受所选引擎支持程度限制。自动平衡只会轻微降低较强语句的音量。"),t.tts==="system"&&J.default.createElement("label",{className:"jv-line"},"本次系统音色",J.default.createElement("select",{value:t.systemVoice,onChange:y=>n.patch({systemVoice:y.target.value}),style:{maxWidth:"100%"}},J.default.createElement("option",{value:""},"自动优选本地音色"),t.systemVoice&&!u.some(y=>y.voiceURI===t.systemVoice)&&J.default.createElement("option",{disabled:!0,value:t.systemVoice},"此前音色不可用，请刷新或重选"),u.map((y,M)=>J.default.createElement("option",{key:M,value:y.voiceURI},y.localService?"本地":"云端"," · ",y.name," (",y.lang,")"))))),J.default.createElement("p",null,"灵敏度越高，Web Speech 唤醒所需置信度越低，本机服务唤醒所需的音量也越低。发声阈值越高，越不易被噪音触发。端点检测在说话后持续静音时提前收音。打断后请等提示再说下一句。只在前台按次启动，失焦即停止。",n.web?"页面适配关闭时仍可控制皮肤。":"自动发送可能触发 DSH 工具操作。"),t.tts==="system"&&J.default.createElement("div",{className:"jv-line"},J.default.createElement("button",{type:"button",onClick:()=>g(y=>y+1)},"刷新音色"),J.default.createElement("span",null,u.some(y=>y.localService)?"本地音色可用":"暂无匹配的本地音色，请检查系统语音包。")),J.default.createElement("button",{type:"button",onClick:()=>void n.voice.checkLocal()},"检查本地识别"),J.default.createElement("button",{disabled:t.muted,onClick:()=>n.voice.preview()},"试听"),J.default.createElement("button",{onClick:()=>n.voice.report()},"模拟状态汇报"),J.default.createElement("button",{onClick:n.stop},"停止"),J.default.createElement("button",{onClick:()=>o.ask("install",()=>void n.voice.installLanguage())},"准备本地语言包（可能联网）"),J.default.createElement("p",{role:"status"},i.message),J.default.createElement("div",{className:"jv-risk"},J.default.createElement("b",null,"浏览器云端权限 · 仅本次"),J.default.createElement("p",null,"默认只使用本地语音。授权后浏览器可能传出音频或文本。自动优选只使用本地音色，授权后还需手选云端音色。唤醒始终限本地。刷新后授权失效。"),J.default.createElement("div",{className:"jv-grid"},p("cloudAsr","允许云端识别",t.remoteAsr||t.offlineAsr),p("cloudTts","允许云端播报",t.tts!=="system"))))),J.default.createElement(ed,{runtime:n,state:e}),J.default.createElement("section",null,J.default.createElement("details",null,J.default.createElement("summary",null,"本机配置备份与恢复"),J.default.createElement("p",null,"可把下方偏好 JSON 保存到 private/preferences.local.json。恢复时仅粘贴普通偏好。不要填写密钥、路径或音色。权限不会导出或导入。"),J.default.createElement("textarea",{"aria-label":"本机偏好 JSON",rows:4,maxLength:8192,spellCheck:!1,autoComplete:"off",value:l,onChange:y=>a(y.currentTarget.value)}),J.default.createElement("button",{onClick:()=>a(mr(t,n.device))},"显示当前配置"),J.default.createElement("button",{onClick:()=>{try{let y=JSON.parse(l);if(!y||typeof y!="object"||Array.isArray(y)||!Object.keys(JSON.parse(mr(t,n.device))).some(M=>Object.hasOwn(y,M)))throw Error();n.patch(gr(l,n.device)),a(""),h("已导入本机偏好，语音授权已关闭。")}catch{h("配置格式无效，未进行更改。")}}},"应用并关闭语音")),J.default.createElement("p",{role:"status"},c),J.default.createElement("button",{onClick:()=>{a(""),n.reset(),h("已清除本地偏好并关闭语音。")}},"清除偏好并恢复默认值")))}var Gv='[data-conversation-content][data-conversation-variant="main"]',Wv='[data-chat-flow] [data-chat-flow-kind="assistant-step"] div[data-streaming="true"]',yd="p,li,h1,h2,h3,h4,h5,h6",gc='[hidden],[inert],[aria-hidden="true"],[contenteditable="true"],[role="button"],button,form,details,pre,[data-conversation-variant="embedded"],[data-chat-group-part="reasoning"],[data-turn-process-hidden],[data-turn-process-inline],[data-variant="think"],[data-markdown-variant="compact"],[data-reasoning],[data-tool],[data-message-author-role="tool"],[data-role="tool"],[data-message-role="tool"],[data-message-author-role="user"],[data-message-role="user"],[data-role="user"]';function jv(n,e,t,i,r,s,o){let l=Math.min(2,e.streamBoost),a="linear-gradient(90deg, transparent, rgba(0,232,255,"+.13*l+") 55%, rgba(156,247,255,"+.46*l+") 90%, transparent)",h="radial-gradient(ellipse at 72% 50%, rgba(0,220,255,"+(e.glow?Math.min(.18,.078*l*e.intensity):0)+"), transparent 75%)",u=Math.min(t,Math.max(70,t*.52)),f=Math.max(.15,e.interactionSpeed*e.speed),m=[];for(let g=0;g<s;g++){let v=r+(g+.64)*i;for(let p of[0,1]){let d=p?t:-u*1.5;m.push({offset:(g+p)/s,backgroundImage:a+", "+h,backgroundRepeat:"no-repeat",backgroundOrigin:"border-box",backgroundSize:u+"px 1px, "+u*1.5+"px "+i+"px",backgroundPosition:d+"px "+Math.round(v)+"px, "+(d-u*.45)+"px "+(v-i/2)+"px"})}}return n.animate(m,{id:"jarvis-line-entrance",duration:Math.min(1900,Math.max(180,Math.min(1350,480*s)/f)),delay:Math.min(240,o*78/f),easing:"linear"})}function qv(n,e){let t=matchMedia("(prefers-reduced-motion: reduce), (forced-colors: active)"),i=new Map,r=new Set,s=new WeakMap,o,l,a,c=0,h=!1,u=!1;function f(_){return!h&&!document.hidden&&document.hasFocus()&&!t.matches&&_.enabled&&_.effects&&_.motion&&_.stream&&_.hud&&_.streamBoost>0}function m(_){let E=i.get(_);E&&(E.onfinish=null,i.delete(_),E.cancel())}function g(){l?.disconnect(),a?.disconnect(),l=a=o=void 0,window.removeEventListener("blur",g),document.removeEventListener("visibilitychange",g),t.removeEventListener("change",g),c&&cancelAnimationFrame(c),c=0,u=!1;for(let _ of i.keys())m(_);r.clear(),s=new WeakMap}function v({root:_,selector:E,direct:T}){let A=new Set,P=_.querySelectorAll(E),b=S=>{if(S.closest(gc)||S.querySelector(yd))return;let I=A.values().next().value;A.size>=6&&I&&A.delete(I),A.add(S)};for(let S of P.length?P:T?[_]:[]){if(S.closest(gc))continue;let I=S.querySelectorAll(yd);T!==void 0&&!I.length&&!S.querySelector(gc+",code,svg,img,video")&&b(S);for(let O=Math.max(0,I.length-6);O<I.length;O++)b(I[O])}for(let S of r)A.has(S)||(a?.unobserve(S),m(S));for(let S of A)r.has(S)||a?.observe(S);r.clear();for(let S of A)r.add(S)}function p(){c=0;try{let _=n();if(!o?.root.isConnected||!f(_))return g();u&&v(o),u=!1;let E=0;for(let T of r){if(i.has(T))continue;let A=T.getBoundingClientRect();if(!T.isConnected||!A.width||!A.height)continue;let P=getComputedStyle(T);if(P.visibility!=="visible"||P.backgroundImage!=="none"||P.backgroundClip==="text")continue;let b=parseFloat(P.lineHeight)||parseFloat(P.fontSize)*1.45;if(!Number.isFinite(b)||b<=0)continue;let S=parseFloat(P.paddingTop)+parseFloat(P.borderTopWidth),I=parseFloat(P.paddingBottom)+parseFloat(P.borderBottomWidth),O=Math.max(1,Math.round((A.height-S-I)/b)),k=s.get(T);if(s.set(T,{width:A.width,rows:O}),k&&Math.abs(k.width-A.width)>1)continue;let z=Math.min(O,Math.ceil((innerHeight-A.top-S)/b)),B=Math.max(k?.rows??0,z-6,Math.floor((-A.top-S)/b));if(z<=B||A.right<=0||A.left>=innerWidth)continue;let q=jv(T,_,A.width,b,S+b*B,z-B,E++);i.set(T,q),q.onfinish=()=>{i.get(T)===q&&(i.delete(T),d())}}}catch{g()}}function d(){o&&!c&&(c=requestAnimationFrame(p))}function y(){u=!0,d()}function M(){try{if(!f(n())||!Element.prototype.animate)return g();let _=e();if(!_?.root.isConnected)return g();if(_.root===o?.root)return y();g(),o=_,a=new ResizeObserver(d),l=new MutationObserver(y),l.observe(_.root,{subtree:!0,childList:!0,attributeFilter:["data-streaming","hidden","aria-hidden","inert"]}),window.addEventListener("blur",g),document.addEventListener("visibilitychange",g),t.addEventListener("change",g),y()}catch{g()}}return{start:M,stop:g,dispose(){h=!0,g()}}}function _d(n){return qv(n,()=>{let e=document.querySelectorAll(Gv);if(e.length===1)return{root:e[0],selector:Wv}})}var Xv=new Set(["turn/start","step/start","assistant/live-chunk","assistant/message","assistant/attempt","turn/end"]),Sr=()=>{};function Ui(n){return typeof n=="object"&&n!==null}function Yv(n){if(!Ui(n)||n.interrupted===!0)return"";let e=n.message;if(!Ui(e)||e.role!=="assistant"||!Array.isArray(e.content))return"";let t=[];for(let i of e.content){if(!Ui(i)||typeof i.type=="string"&&i.type.startsWith("tool-"))return"";i.type==="text"&&typeof i.text=="string"&&t.push(i.text)}return t.join(`
`).trim()}function xd(n,e){let t=new Set,i,r=Sr,s,o=!1,l=Sr;function a(p){return!o&&i===p&&p.main()&&n.sessions.binding(p.id)===p.binding}function c(p){if(!a(p))return!1;let d=p.binding.session.getSnapshot();return d.sessionId===p.id&&d.openState==="open"&&!d.removed&&d.subagent===null}function h(p){let{session:d,eventSource:y}=p.binding,M=y.getSnapshot().revision,_=c(p),E,T,A,P=!1,b=!1,S=!1,I=!1,O=!1,k=!1,z;function B(){k=!0,z=void 0,!(!I&&!O)&&(I=O=!1,e.cancelStream?.())}function q(ue){B(),T=ue,A=void 0,k=!1}function ee(){E=void 0,P=b=S=!1,q()}function W(ue=!1){O&&(ue||!e.canRead()||!e.canStream?.())&&B(),b&&(ue||!e.canRead()||S&&!e.canStream?.())&&(b=S=!1,B())}l=W;function ie(){if(i!==p)return;let ue=c(p);if(ue!==_&&(_=ue,s?.abort(),s=void 0,e.onSwitch()),!ue){ee(),e.status("offline");return}W();let he=d.getSnapshot();e.status(P?"streaming":he.running||he.awaitingFirstTurn||E!==void 0?"busy":"idle")}function pe(ue){if(!S||typeof ue.attemptId!="string"||!ue.attemptId||typeof ue.step!="number"||T!==void 0&&T!==ue.step||(A!==void 0&&A!==ue.attemptId&&q(ue.step),k||z))return;T=ue.step,A=ue.attemptId;let he=ue.chunk;if(!Ui(he))return;if(he.type==="tool-call-delta"||he.type==="block-start"&&he.blockType==="tool-call"){B();return}if(he.type==="finish"&&(!Ui(he.reason)||he.reason.kind!=="stop")){B();return}if(he.type!=="text-delta")return;let V=he.text;typeof V!="string"||!V||(I||(I=!0,e.beginStream?.()),I&&e.stream?.(V))}function X(ue){let{event:he}=ue,{type:V}=he;if(!Xv.has(V))return;let Y=he.data;if(!(!Ui(Y)||typeof Y.turn!="number")){if(V==="turn/start"){ee(),E=Y.turn,b=e.canRead(),S=b&&!!e.stream&&!!e.finish&&!!e.cancelStream&&e.canStream?.()===!0,ie();return}if(E===Y.turn){if(W(),V==="step/start")q(typeof Y.step=="number"?Y.step:void 0);else if(V==="assistant/attempt")q(T);else if(V==="assistant/live-chunk"||V==="assistant/message"){if(P||(P=!0,ie(),e.scan()),!b)return;if(V==="assistant/live-chunk"){ue.type==="transient"&&pe(Y);return}if(k||he.surfaceOp!=="append"||Y.interrupted===!0||T!==void 0&&Y.step!==T){B();return}z=new WeakRef(Y)}else if(V==="turn/end"){let re=b&&z&&Ui(Y.reason)&&Y.reason.kind==="completed"?Yv(z.deref()):"",we=I;if(re&&(I=!1),ee(),ie(),!re)return;if(!c(p)||!e.canRead()||we&&!e.canStream?.()){we&&e.cancelStream?.();return}we?(O=!0,e.finish?.(re)):e.read(re)}}}}let ae=y.subscribe(()=>{if(!c(p)){ee();return}let ue=y.getSnapshot();if(ue.revision<=M)return;ue.revision!==M+1&&ee(),M=ue.revision;let{change:he}=ue;if(he.kind==="replace"&&(ee(),ie()),he.kind==="append")for(let V of he.entries)X(V);if(he.kind==="settle-assistant"){if(he.attemptId&&A&&he.attemptId!==A)return;he.entry?X(he.entry):!z&&A&&B()}}),de=d.subscribe(ie);return ie(),()=>{l=Sr,ae(),de(),ee()}}function u(){let p=[...t].filter(y=>y.main()),d=p.length===1?p[0]:void 0;d!==i&&(i=void 0,r(),r=Sr,s?.abort(),s=void 0,e.onSwitch(),i=d,d?r=h(d):e.status("offline"))}function f(p,d){if(o||!p)return Sr;let y=n.sessions?.binding?.(p),M=n.sessions?.retainInfo?.(p);if(!y?.eventSource||y.sessionId!==p||!M)return Sr;let _={id:p,binding:y,canPrompt:d,main:()=>(M.getSnapshot().retainedBy.mainView??0)>0,release:M.subscribe(u)};return t.add(_),u(),()=>{t.delete(_)&&(_.release(),u())}}async function m(p){let d=i;if(!d?.canPrompt||s||!p.trim())return!1;let y=new AbortController;try{if(!c(d)||e.blocked?.(d.id))return!1;s=y;let M=await d.binding.session.prompt([{type:"text",text:p}],"queue",y.signal);return!y.signal.aborted&&M.ok&&M.value?.accepted===!0}catch{return!1}finally{s===y&&(s=void 0)}}function g(){o=!0;for(let p of t)p.release();t.clear(),u()}function v(){let p=i;try{return p?.canPrompt&&c(p)&&!s&&!e.blocked?.(p.id)?p.id:void 0}catch{return}}return{bind:f,send:m,dispose:g,activeId:v,syncAccess:p=>l(p)}}var Kv="dsh-jarvis-hud";function Zv(n){let e=(v,p=n.opacity)=>"rgba("+v+","+Math.min(1,p).toFixed(3)+")",t=n.hud?"rgba(3,7,17,.075)":"#030711",i=e("5,20,36"),r=e("9,30,49",.55+n.opacity*.44),s=e("7,24,41",.96),o="#83a1b7",l="#dcf4ff",a="#00e8ff",c="#78e6fc",h="#1646619c",u="#28607d8a",f={};function m(v,p,d="--dsw-alias-"){for(let y of p.split(" "))f[d+y]=v}m(t,"bg-base"),m(i,"bg-layer-1 bg-module-platform"),m(r,"bg-layer-2 card-fill settings-card-fill button-elevated-fill button-tool-bar-fill markdown-code-block"),m("#0d2a43","bg-layer-3 card-tile-fill markdown-inline-code markdown-code-block-banner turn-trigger-bg"),m(s,"bg-overlay hovercard-bg menu-group-header-fill tooltip-bg toast-bg button-floating-fill bg-document-preview"),m("#0206119a","bg-mask-1 bg-mask-2 bg-mask-drop"),m("#08243d","bg-skeleton button-primary-dimmed"),m(l,"label-primary label-primary-bluish hovercard-label-primary toast-label tooltip-label"),m("#abc9db","label-secondary label-primary-dimmed hovercard-label-secondary menu-icon"),m(o,"label-tertiary label-caption label-dimmed hovercard-label-tertiary state-idle-primary"),m("#03101b","label-primary-foreground label-on-color label-primary-inverted brand-primary-invert"),m(a,"brand-primary brand-primary-new-colorprimary-new-color border-selected appearance-selected-border button-primary-fill button-ghost-active-border trajectory-accent"),m(c,"brand-text link button-primary-hover toast-action"),m("#a9ecff","button-contrast-fill switch-thumb"),m("#287493","border-l1"),m("#26506e","border-l2 border-l2-darkmode-thin"),m(u,"border-l3 border-l4 settings-card-stroke"),m("#125470ac","interactive-bg-active interactive-bg-hover-accent bg-multi-select appearance-selected-fill button-ghost-active-fill"),m(h,"interactive-bg-hover button-info-fill button-tool-bar-hover button-ghost-active-hover turn-trigger-bg-hover"),m("#18435c","button-info-hover button-floating-hover interactive-bg-hover-solid card-fill-hover"),m("#104564","state-business-tertiary"),m("#5fdeff","state-business-primary"),m("#ffb463","state-warn-primary state-warn-label"),m("#ff8893","state-error-primary"),m("#58ead3","state-success-primary state-done-primary"),m("#24759299","scrollbar-bg-l1 scrollbar-bg-l2"),m("#47c4e8","scrollbar-hover-l1 scrollbar-hover-l2");let g="--dsw-specific-";return m(e("4,17,33",n.opacity*.93),"sidebar-fill sidebar-glass-fill sidebar-glass-collapsed-fill",g),m("#08162899","sidebar-tint sidebar-wash-bottom sidebar-wash-top",g),m("#124865b5","sidebar-nav-item-active sidebar-glass-hover sidebar-glass-collapsed-hover bubble-highlight",g),m(a,"sidebar-nav-item-active-accent",g),m(r,"input-major login-input bubble",g),m(s,"menu selector tip",g),f["--dsw-font-family"]='ui-monospace, "SFMono-Regular", Menlo, "Cascadia Mono", Consolas, "PingFang SC", "Microsoft YaHei UI", "Microsoft YaHei", system-ui, sans-serif',f["--ds-font-family-code"]='ui-monospace, "SFMono-Regular", Menlo, "Cascadia Mono", Consolas, monospace',f["--jv-opacity"]=String(n.opacity),f["--jv-speed"]=String(n.speed*n.interactionSpeed),f["--jv-glow"]=String(n.effects&&n.glow?n.intensity:0),Object.fromEntries(Object.entries(f).map(([v,p])=>[v,{light:p,dark:p}]))}function bd(n){let e="",t;return{update(i){let r=JSON.stringify([i.enabled,i.hud,i.opacity,i.effects,i.intensity,i.glow,i.speed,i.interactionSpeed]);if(r===e)return;let s=t;t=i.enabled?n.overrideTokens(Kv,Zv(i)):void 0,s?.(),e=r},dispose(){t?.(),t=void 0,e=""}}}var Jv=["发送消息","Send message","メッセージを送信","Enviar mensaje","Envoyer le message","Nachricht senden","Отправить сообщение","Enviar mensagem"],$v=["新建会话","New session","新規セッション","Nueva sesión","Nouvelle séance","Neue Sitzung","Новая сессия","Nova sessão"],Sd=(n,e="")=>n.map(t=>'button[type="button"][aria-label="'+t+'"]'+e).join(","),Qv=Sd(Jv,'[aria-busy="false"]:not([data-sending])'),ey=Sd($v);function Md(n){if(!n.isConnected||n.closest('[hidden],[inert],[aria-hidden="true"]'))return!1;let{x:e,y:t,width:i,height:r}=n.getBoundingClientRect();if(!i||!r||e+i<=0||t+r<=0||e>=innerWidth||t>=innerHeight)return!1;let s=getComputedStyle(n);return s.visibility==="visible"&&s.opacity!=="0"&&s.pointerEvents!=="none"}function li(n,e){let t=[...n.querySelectorAll(e)].filter(Md);return t.length===1?t[0]:void 0}function vc(n){if(!n||n.disabled||n.matches(':disabled,[aria-disabled="true"]'))return!1;let e=n.getBoundingClientRect(),t=document.elementFromPoint(e.x+e.width/2,e.y+e.height/2);return!t||!n.contains(t)?!1:(n.click(),!0)}function wd(n,e){try{if(document.hidden||!document.hasFocus()||bn())return!1;let t=li(document,'[data-conversation-content][data-conversation-variant="main"]'),i=t?.dataset.conversationSession;if(!t||!i||e!==void 0&&e!==i)return!1;let r=li(t,"[data-conversation-scroll]");if(!r||r.closest("[data-conversation-content]")!==t||n==="screenshot")return!1;if(n==="model"){if(!e)return!1;let u=li(r,"[data-composer-card]");if(!u||u.dataset.composerSession!==void 0&&u.dataset.composerSession!==i)return!1;let f=li(u,["请选择模型","选择模型","Select model"].map(m=>'button[type="button"][aria-haspopup="menu"][aria-expanded="false"][aria-label^="'+m+'"]:not([aria-busy="true"])').join(","));return vc(f)}if(n!=="sendDraft"&&n!=="clear"){let u=r.scrollHeight-r.clientHeight;if(u<=0)return!1;let f=Math.round(r.clientHeight*.8),m={top:0,bottom:u,scrollUp:Math.max(0,r.scrollTop-f),scrollDown:Math.min(u,r.scrollTop+f)}[n];return!Number.isFinite(m)||Math.abs(r.scrollTop-m)<1?!1:(r.scrollTo({top:m,behavior:"instant"}),!0)}if(!e)return!1;let s=li(r,"[data-composer-card]");if(!s||s.closest("[data-conversation-content]")!==t||s.dataset.composerSession!==void 0&&s.dataset.composerSession!==i)return!1;let o=li(s,'[data-composer-input][contenteditable="true"][data-phase="plain"]');if(!o||o.matches('[aria-disabled="true"]')||s.querySelector("[data-composer-command]"))return!1;let l=li(s,Qv);if(!l)return!1;let a=!!o.closest("[data-input-scroll]")?.querySelector("[data-composer-placeholder]");if(n==="sendDraft")return!a&&vc(l);if(!a||!l.disabled||s.querySelector("[data-composer-chip],[data-composer-quote]"))return!1;let c=li(document,"[data-sidebar-scrollport]")?.parentElement?.parentElement;if(!c?.querySelector("[data-sidebar-toggle]"))return!1;let h=[...c.querySelectorAll(ey)].filter(u=>!u.closest("[data-window-drag],[data-sidebar-scrollport]")&&Md(u));return h.length===1&&vc(h[0])}catch{return!1}}var ty="http://127.0.0.1:17861";function hn(n){return Object.assign(new Error(n),{name:n})}function Td(n){return n?.name==="PairingError"?"授权失败。请检查本次配对码及本机服务允许的来源。":n?.name==="TimeoutError"?"本机服务超时，请检查模型状态。":"未连接。请启动本机服务，检查来源白名单及本地网络访问权限。"}var Ed={401:"PairingError",403:"PairingError",503:"MissingModelError",504:"TimeoutError",502:"EngineError",422:"EngineError",429:"EngineError"},ci=()=>new DOMException("Cancelled","AbortError");function Ad(n){let e="",t,i=new AbortController;function r(){i.abort(),i=new AbortController,e="",t=void 0}async function s(c,h,u){if(!e||u.aborted)throw ci();let f=i.signal,m=new AbortController,g=()=>m.abort();f.addEventListener("abort",g),u.addEventListener("abort",g);let v=setTimeout(g,c==="status"?4500:9e4);try{let p=await fetch(ty+"/v1/"+c,{method:"POST",mode:"cors",redirect:"error",cache:"no-store",credentials:"omit",referrerPolicy:"no-referrer",headers:{"Content-Type":"application/json",Authorization:"Bearer "+e},body:JSON.stringify(h),signal:m.signal});if(!p.ok)throw hn(Ed[p.status]||"ServiceUnavailableError");let d=c.endsWith("tts"),y=p.headers.get("content-type")?.split(";")[0].trim(),M=d?8*1024*1024:65536;if(!p.body||y!==(d?"audio/wav":"application/json")||Number(p.headers.get("content-length"))>M)throw hn("EngineError");let _=p.body.getReader(),E=[],T=0;for(;;){let A=await _.read();if(A.done)break;if(T+=A.value.byteLength,T>M)throw _.cancel().catch(()=>{}),hn("EngineError");E.push(new Uint8Array(A.value))}if(m.signal.aborted)throw ci();return new Blob(E,{type:y})}catch(p){throw u.aborted||f.aborted?ci():m.signal.aborted?hn("TimeoutError"):hn([...Object.values(Ed),"ServiceUnavailableError"].includes(p?.name)?p.name:"ServiceUnavailableError")}finally{clearTimeout(v),u.removeEventListener("abort",g),f.removeEventListener("abort",g)}}async function o(c){r();let h=i.signal;if(!/^[A-Za-z0-9_-]{43}$/.test(c))throw hn("PairingError");e=c;try{let u=JSON.parse(await(await s("status",{},h)).text());if(h.aborted)throw ci();if(![null,"whisper.cpp","faster-whisper","sensevoice","windows"].includes(u.asr)||![null,"piper","windows"].includes(u.tts))throw hn("EngineError");return t={asr:u.asr,tts:u.tts,remoteAsr:u.remoteAsr===!0,remoteTts:u.remoteTts===!0},t}catch(u){throw h.aborted||r(),u}}return{pair:o,disconnect:r,recognize:c=>async(h,u,f)=>{let m=i.signal;if(!(c==="remote"?t?.remoteAsr:t?.asr))throw hn("MissingModelError");if(h.size>1e6)throw hn("EngineError");let g=new Uint8Array(await h.arrayBuffer()),v="";for(let d=0;d<g.length;d+=8192)v+=String.fromCharCode(...g.subarray(d,d+8192));if(m.aborted||f.aborted||!n("asr",c))throw ci();let p=JSON.parse(await(await s(c==="remote"?"remote/asr":"asr",{audio:btoa(v),language:u},f)).text());if(f.aborted||m.aborted||!n("asr",c))throw ci();if(typeof p.text!="string"||p.text.length>8192)throw hn("EngineError");return{text:p.text.trim()}},speak:c=>async(h,{language:u,rate:f,signal:m})=>{if(!(c==="remote"?t?.remoteTts:t?.tts))throw hn("MissingModelError");if(!n("tts",c)||m.aborted)throw ci();let g=await s(c==="remote"?"remote/tts":"tts",{text:h,language:u,rate:f},m);if(m.aborted||!n("tts",c))throw ci();return g}}}async function Cd(n){if(n.aborted||document.hidden||!document.hasFocus())throw Error();let e=await navigator.mediaDevices.getDisplayMedia({video:!0,audio:!1}),t=document.createElement("video"),i=()=>{for(let s of e.getTracks())s.stop();t.srcObject=null};n.addEventListener("abort",i,{once:!0});let r;try{if(n.aborted)throw Error();t.muted=!0,t.srcObject=e,await Promise.race([t.play(),new Promise((c,h)=>{r=setTimeout(()=>h(Error()),4e3)})]);let s=t.videoWidth,o=t.videoHeight;if(n.aborted||!s||!o||s*o>34e6)throw Error();let l=document.createElement("canvas");l.width=s,l.height=o;let a=l.getContext("2d");if(!a)throw Error();return a.drawImage(t,0,0),i(),await new Promise((c,h)=>l.toBlob(u=>u&&!n.aborted?c(u):h(Error()),"image/png"))}finally{clearTimeout(r),n.removeEventListener("abort",i),i()}}function Rd(n){let e=URL.createObjectURL(n);try{let t=document.createElement("a");t.href=e,t.download="JARVIS-"+Date.now()+".png",t.rel="noopener",t.click()}finally{setTimeout(()=>URL.revokeObjectURL(e),5e3)}}function Pd(n){let{web:e,scope:t,storage:i,layer:r}=n,s=()=>{try{return n.shortcuts?.()}catch{return}},o=Oh(s()?.platform||(e?void 0:document.documentElement.dataset.platform)),l=L=>Bh(s(),L),a;try{a=gr(i.getItem(ss),o)}catch{a=gr(null,o)}let c={settings:a,voice:Vn,status:"offline",scan:0,quick:!1,layoutRevision:0,clipCount:0,alert:"",journal:[],failure:""},h,u=!1,f=new Map,m=new Map,g=new Set;function v(L){if(!u){c={...c,...L};for(let me of g)me()}}let p=Ad((L,me)=>u||!a.enabled||!a.voice||!a.panel||document.hidden||!document.hasFocus()?!1:L==="tts"?a.tts===me&&!a.muted:me==="offline"?a.offlineAsr||a.remoteAsr&&!!c.service?.asr:a.remoteAsr),d=0;function y(){++d,p.disconnect(),v({service:void 0,pairing:!1,pairMessage:""})}function M(){y(),re({offlineAsr:!1,remoteAsr:!1,...a.tts==="offline"||a.tts==="remote"?{tts:"system"}:{}})}async function _(L){if(!a.enabled||!a.voice||u||!document.hasFocus()||document.hidden)return;M();let me=d;v({pairing:!0,pairMessage:"正在核对本机服务…"});try{let te=await p.pair(L);if(me!==d||!a.voice||u)return;v({service:te,pairing:!1,pairMessage:"配对成功。状态仅表示已配置，请分别试听和听写。"}),re({offlineAsr:!!te.asr,cloudAsr:!1,cloudTts:!1,tts:te.tts?"offline":"system"}),A("paired")}catch(te){!u&&me===d&&(v({pairing:!1,pairMessage:Td(te)}),A("fault"))}}let E;function T(){E?.abort(),E=void 0}function A(L){!u&&a.enabled&&a.voice&&v({audioLog:nc(c.audioLog??[],L).slice(0,8)}),!u&&a.enabled&&a.journal&&v({journal:nc(c.journal,L)})}function P(){v({journal:[]})}function b(L){u||!a.enabled||(h="graphics",v({alert:L}),A("flat"))}function S(){u||!a.enabled||(re({voice:!1}),h="microphone",v({alert:"麦克风未获授权。已关闭语音，界面与键盘仍可使用。"}),A("fault"))}let I;function O(){a.enabled&&a.hud&&a.effects&&a.motion&&!document.hidden&&document.hasFocus()&&(A("scan"),v({scan:c.scan+1}),a.sound&&k.scanTone(),clearTimeout(I),a.targeting&&(I=setTimeout(()=>{u||!a.enabled||!a.hud||!a.effects||!a.motion||!a.targeting||document.hidden||!document.hasFocus()||(A("lock"),a.sound&&k.lockTone())},380/(a.speed*a.interactionSpeed))))}let k=new Da({web:e,command:B,interrupted:()=>z.syncAccess(!0),settings:()=>a,patch:re,scan:O,send:L=>a.enabled&&a.voice&&!a.collapsed&&a.panel&&(!e||a.pageAccess)&&z.send(L),fallback:S,voiceFor:L=>m.get(L),localClip:L=>a.enabled&&a.voice&&a.localReply&&!a.muted?f.get(L):void 0,event:A,update:L=>v({voice:L}),pairedLocalAsr:()=>!!c.service?.asr,offlineRecognize:p.recognize("offline"),remoteRecognize:p.recognize("remote"),offlineSpeak:p.speak("offline"),remoteSpeak:p.speak("remote"),bridge:n.bridge}),z=n.connect({status:L=>v({status:L}),scan:()=>{a.replyScan&&O()},canRead:()=>a.enabled&&a.voice&&a.panel&&!a.collapsed&&a.autoRead&&!a.muted&&!document.hidden&&document.hasFocus()&&!bn()&&!(e&&c.quick)&&!!t.querySelector("[data-jv-panel=console]:not([inert])"),canStream:()=>a.streamRead,beginStream:()=>k.beginStream(),stream:L=>k.stream(L),finish:L=>k.finish(L),cancelStream:()=>k.cancelStream(),read:L=>k.reply(L),onSwitch:()=>{k.stop(),v({pending:void 0,notice:"",journal:[],audioLog:void 0})}},()=>a,()=>re({...oi,pageAccess:!1}));function B(L){if(L==="screenshot"&&a.enabled&&a.voice&&!bn()&&document.hasFocus()&&!document.hidden){v({pending:{kind:L,target:location.href},notice:""});return}let me=z.activeId();if(!me||!a.voice||!a.enabled||e&&!a.pageAccess||!document.hasFocus()||bn()){v({notice:e?"请先允许当前页面适配，并关闭弹窗。":"当前会话不可操作。"});return}v(L==="sendDraft"||L==="clear"||L==="model"?{pending:{kind:L,target:me},notice:""}:{notice:n.action(L,me)?"":"未找到可滚动的对话区。"})}function q(L,me){if(L===c.pending&&(v({pending:void 0}),!!me)){if(L.kind==="screenshot"){if(u||!a.enabled||!a.voice||L.target!==location.href||document.hidden||!document.hasFocus())return;T();let te=E=new AbortController,De=()=>!u&&!te.signal.aborted&&a.enabled&&a.voice&&L.target===location.href;Cd(te.signal).then($e=>{De()&&(Rd($e),v({notice:"已请求在本机保存一帧。"}))}).catch(()=>{De()&&v({notice:"未截图。可用 "+(o==="mac"?"⇧⌘4":o==="windows"?"Win + Shift + S":"系统截图工具")+"。"})});return}requestAnimationFrame(()=>{u||!document.hasFocus()||document.hidden||bn()||!a.enabled||!a.voice||e&&(!a.pageAccess||c.quick)||z.activeId()!==L.target||v({notice:n.action(L.kind,L.target)?"已交给当前页面处理。":"未找到唯一且可用的原生控件，未执行。"})})}}function ee(){k.stop(),z.syncAccess(!0),v({pending:void 0,notice:""})}function W(){document.hidden&&he()}let ie=!1,pe=!1,X=!1;function ae(){ie=!0}function de(){ie=!1}function ue(L){L.code==="AltRight"&&(X=!1)}function he(){clearTimeout(I),ie=pe=X=!1,R(),ee()}function V(L){if(!(u||!a.enabled)){a={...a,...oi,enabled:!1,pageAccess:!1,tts:"system"},y(),T(),m.clear(),f.clear(),R(),k.sync(),z.syncAccess(!0),r.dispose();try{i.setItem(ss,mr(a,o))}catch{}v({settings:a,quick:e,pending:void 0,audioLog:void 0,failure:L,clipCount:0,alert:"",journal:[]})}}function Y(){yr({},i),v({layoutRevision:c.layoutRevision+1})}function re(L){if(u)return;let me=a;a={...a,...L},L.cloudAsr&&(a.offlineAsr=!1,a.remoteAsr=!1),L.offlineAsr&&(a.cloudAsr=!1,a.remoteAsr=!1),L.remoteAsr&&(a.cloudAsr=!1,a.offlineAsr=!1),c.service?.asr||(a.offlineAsr=!1),c.service?.remoteAsr||(a.remoteAsr=!1),(a.tts==="remote"&&!c.service?.remoteTts||a.tts==="offline"&&!c.service?.tts)&&(a.tts="system"),a.tts!=="system"&&(a.cloudTts=!1),L.cloudTts!==void 0||L.tts!==void 0?(m.clear(),a.systemVoice=""):L.language&&L.language!==me.language&&(m.set(me.language,me.systemVoice),a.systemVoice=m.get(a.language)??""),a.enabled||(a.pageAccess=!1),e&&(a.autoSend=!1,a.pageAccess||(a.autoRead=!1),me.pageAccess&&!a.pageAccess&&Object.assign(a,oi)),a.autoRead||(a.streamRead=!1),a.bargeIn||(a.listenAfterBreak=!1),(!a.voice||!a.enabled)&&(a={...a,...oi,tts:"system"}),L.voice===!0&&(a.collapsed=!1),(L.collapsed||!a.enabled||!a.panel)&&T(),a.voice&&!a.panel&&(L.panel===!1?Object.assign(a,oi,{tts:"system"}):a.panel=!0),a.voice||((c.service||c.pairing||c.pairMessage)&&y(),T(),m.clear()),a.localReply||f.clear(),(!a.panel||a.collapsed||!a.voice||me.autoRead&&!a.autoRead||me.streamRead&&!a.streamRead)&&k.stop(),z.syncAccess(),(!a.enabled||!a.effects||!a.hud||!a.motion||!a.click)&&R(),k.sync();try{r.update(a)}catch{V("主题接口异常，已恢复原生界面。");return}try{i.setItem(ss,mr(a,o))}catch{}v({settings:a,audioLog:a.voice?c.audioLog:void 0,clipCount:f.size,failure:a.enabled?"":c.failure,alert:!a.enabled||L.voice===!0&&h==="microphone"||L.reactor===!1&&h==="graphics"?"":c.alert,journal:!a.enabled||!a.journal?[]:c.journal,pending:a.enabled&&a.panel&&!a.collapsed&&a.voice?c.pending:void 0,notice:a.voice?c.notice:"",quick:c.quick&&(e||a.enabled&&a.panel&&!a.collapsed)}),me.muted!==a.muted&&A(a.muted?"mute":"unmute")}function we(L=!1){!a.enabled||!a.voice||bn()||e&&c.quick||!t.querySelector("[data-jv-panel=console]:not([inert])")||((a.collapsed||!a.panel)&&re({panel:!0,collapsed:!1}),ee(),A("mic"),k.start(L))}function be(L){if(!a.enabled||!L.isTrusted||document.hidden||!document.hasFocus())return;L.code==="AltRight"&&(X=!0);let me=pe;if(pe=L.key==="Dead",L.defaultPrevented||L.repeat||ie||me||va(L)||o==="windows"&&X)return;let te=rs(L);if(!(!te||!nn.some(De=>a[De]===te)||zh(L.composedPath())||c.quick||c.pending||t.querySelector("dialog.jv-notice[open]")||bn()||Di(te,xn(a.keyProfile,o),l))){if(te===a.optionsKey){L.preventDefault(),Ie();return}if(te===a.muteKey){L.preventDefault(),re({muted:!a.muted});return}if(te===a.wakeKey&&a.voice){L.preventDefault(),c.voice.phase==="wake"?ee():we(!0);return}te===a.hudKey&&(L.preventDefault(),re({hud:!a.hud})),te===a.speakKey&&a.voice&&(L.preventDefault(),["idle","error"].includes(c.voice.phase)?we():ee())}}let ke=new Set;function it(L){if(!a.enabled||document.hidden||!document.hasFocus()||!a.hud||!a.effects||!a.motion||!a.click||!L.isPrimary||L.button!==0||matchMedia("(prefers-reduced-motion: reduce), (forced-colors: active)").matches||ke.size>=5)return;let me=document.createElement("div");me.setAttribute("aria-hidden","true"),me.style.cssText="pointer-events:none;position:fixed;z-index:30;box-sizing:border-box;width:54px;height:54px;border:1px solid #5beaff;border-radius:50%;left:"+(L.clientX-27)+"px;top:"+(L.clientY-27)+"px",(e?t:document.body).append(me),ke.add(me);let te=me.animate([{opacity:.86,transform:"scale(.1)"},{opacity:0,transform:"scale(1.5)"}],{duration:490/(a.speed*a.interactionSpeed),easing:"ease-out"});te.oncancel=te.onfinish=()=>{me.remove(),ke.delete(me)}}function R(){for(let L of ke)L.getAnimations().forEach(me=>me.cancel()),L.remove();ke.clear()}function Fe(L){!L.isTrusted||!a.enabled||document.hidden||!document.hasFocus()||(window.removeEventListener("pointerdown",Fe),a.bootSequence&&a.bootSound&&a.effects&&a.hud&&k.bootTone())}function Ce(){u||(clearTimeout(I),u=!0,T(),y(),window.removeEventListener("pointerdown",Fe),window.removeEventListener("blur",he),document.removeEventListener("visibilitychange",W),window.removeEventListener("keydown",be),window.removeEventListener("keyup",ue,!0),window.removeEventListener("compositionstart",ae,!0),window.removeEventListener("compositionend",de,!0),window.removeEventListener("pagehide",he),window.removeEventListener("pointerdown",it),R(),g.clear(),m.clear(),f.clear(),c={...c,clipCount:0,journal:[],pending:void 0,service:void 0,audioLog:void 0,voice:Vn,settings:{...a,...oi,pageAccess:!1}},k.dispose(),z.dispose(),r.dispose())}try{r.update(a),window.addEventListener("pointerdown",Fe,{passive:!0}),window.addEventListener("blur",he),document.addEventListener("visibilitychange",W),window.addEventListener("keydown",be),window.addEventListener("keyup",ue,!0),window.addEventListener("compositionstart",ae,!0),window.addEventListener("compositionend",de,!0),window.addEventListener("pagehide",he),window.addEventListener("pointerdown",it,{passive:!0})}catch(L){throw Ce(),L}function Ie(){ee(),!n.openSettings?.()&&(!e&&(!a.panel||a.collapsed)&&re({panel:!0,collapsed:!1}),v({quick:!c.quick}))}return{device:o,claimed:l,snapshot:()=>c,subscribe(L){return g.add(L),()=>{g.delete(L)}},patch:re,fallback:V,loadClips(L){u||!a.enabled||!a.voice||!a.localReply||(ee(),f.clear(),f=L,v({clipCount:f.size}))},clearJournal:P,pair:_,disconnect:M,testMic(){A("meter"),k.testMic()},clearAudioLog:()=>v({audioLog:[]}),degrade:b,dismiss:()=>v({alert:""}),resetLayout:Y,voice:k,session:z,start:we,scan:O,dispose:Ce,web:e,scope:t,storage:i,resolveCommand:q,stop:ee,toggleQuick:Ie,hasBridge:()=>!!n.hasBridge?.(),openNative:()=>!!n.openNative?.(),reset(){v({alert:"",journal:[]}),k.stop(),Y(),re(gr(null,o));try{i.removeItem(ss)}catch{}}}}function Id(n){let e=Pd({web:!1,shortcuts:()=>n.get("shortcuts"),scope:document,layer:bd(n.theme),storage:{getItem:o=>localStorage.getItem(o),setItem:(o,l)=>localStorage.setItem(o,l),removeItem:o=>localStorage.removeItem(o)},connect:o=>xd(n,{...o,blocked:l=>n.get("conversation")?.blocks.storeFor(l).getSnapshot()!==void 0}),action:wd,bridge:async(o,l)=>{let a=n.get("jarvisLocalVoice");if(!a)throw Error("Local voice bridge unavailable");return a.synthesize(o,l)},hasBridge:()=>!!n.get("jarvisLocalVoice"),openSettings(){let o=n.get("settingsNavigation");return o?(o.open({section:"jarvis-hud"}),!0):!1},openNative(){let o=n.get("pluginNavigation");return o?(o.openBundle("@deepseek-ai/dsh-experimental-voice-input-bundle"),!0):!1}}),t=_d(()=>e.snapshot().settings),i=e.snapshot(),r=e.subscribe(()=>{let o=e.snapshot();o.status===i.status&&o.settings===i.settings||(i=o,o.status==="streaming"&&o.settings.enabled?t.start():t.stop())}),s=e.dispose;return e.dispose=()=>{r(),t.dispose(),s()},e}var Ld=`/* This sheet exists only during the enabled lifetime. No generated class names or DOM rewrites. */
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
`;var ry="jarvis-hud",sy=["slots","theme","sessions"],_c=class extends dt.default.Component{state={broken:!1};static getDerivedStateFromError(){return{broken:!0}}componentDidCatch(){this.props.failure("界面组件异常，已恢复原生主题。")}render(){return this.state.broken?null:this.props.children}};function oy(n){try{ay(n)}catch{console.warn("[J.A.R.V.I.S.] Client initialization stopped. Native controls remain available.")}}function ay(n){let e=Id(n),t=[];try{let c=function(g){return function(p){let{settings:d}=a();return dt.default.createElement(_c,{key:String(d.enabled),failure:e.fallback},dt.default.createElement(g,{...p}))}},h=function(){let{settings:g,scan:v,status:p}=a();return!g.enabled||!g.hud?null:(0,Dd.createPortal)(dt.default.createElement("div",{"data-jv-back":"","aria-hidden":"true",style:{position:"fixed",inset:0,zIndex:-1,pointerEvents:"none"}},dt.default.createElement("div",{"data-jv-zone":""}),dt.default.createElement(Uh,{streaming:p==="streaming",settings:g,scan:v,onFailure:e.fallback,onDegrade:e.degrade})),document.body)},u=function(){let g=a(),{settings:v}=g;if(!v.enabled)return null;let p=v.effects&&v.motion;return dt.default.createElement(dt.default.Fragment,null,dt.default.createElement("style",{"data-jv-theme":""},Ld),dt.default.createElement("style",null,yc),dt.default.createElement("span",{hidden:!0,"data-jv-core":v.hud&&v.effects&&v.reactor||void 0,"data-jv-fx":v.effects||void 0,"data-jv-stream":p&&v.stream||void 0,"data-jv-hover":p&&v.hover||void 0}),(v.panel||v.diagnostics||v.journal)&&dt.default.createElement($h,{runtime:e,state:g}))},f=function({sessionId:g,useAccess:v}){let{settings:{enabled:p}}=a(),d=v("session/prompt")===!0;return(0,dt.useLayoutEffect)(()=>p&&g?e.session.bind(g,d):void 0,[p,g,d]),null},m=function(){return dt.default.createElement(dt.default.Fragment,null,dt.default.createElement("style",null,yc),dt.default.createElement(vd,{runtime:e,state:a()}))};var i=c,r=h,s=u,o=f,l=m;n.effect(()=>e.dispose,"jarvis: visual and voice lifetime");let a=()=>(0,dt.useSyncExternalStore)(e.subscribe,e.snapshot);t.push(n.slots.inject("shell.overlay",function*(){let g=n.slots.spec("shell.background");g||(yield n.slots.register({name:"shell.overlay",id:"jarvis.backplane",order:-100,children:{"shell.background":{kind:"list",scope:"root"}}},c(function({renderSlot:p}){return dt.default.createElement(dt.default.Fragment,null,p("shell.background",{}))}))),!g||g.kind==="list"&&g.scope==="root"?yield n.slots.inject("shell.background",()=>n.slots.register({name:"shell.background",id:"jarvis.reactor"},c(h))):yield n.slots.register({name:"shell.overlay",id:"jarvis.fallback"},c(h)),yield n.slots.register({name:"shell.overlay",id:"jarvis.panel",order:5},c(u))})),t.push(n.slots.inject("conversation.input.overlay",()=>n.slots.register({name:"conversation.input.overlay",id:"jarvis.session"},c(f)))),t.push(n.slots.inject("settings.section",()=>n.slots.register({name:"settings.section",id:"jarvis-hud",label:"J.A.R.V.I.S.",order:55},c(m))))}catch(a){for(let c of t.reverse())try{c()}catch{}throw e.dispose(),a}}
return module.exports;}});
