/* animated game backgrounds (same look as the student page menu). Changes game every 8 seconds. */
(function(){
const cv=document.createElement('canvas');cv.id='bgc';cv.setAttribute('aria-hidden','true');
cv.style.cssText='position:fixed;inset:0;width:100%;height:100%;z-index:-1;display:block';
document.body.prepend(cv);
const C1=cv.getContext('2d'),W=960,H=540;cv.width=W;cv.height=H;const off=document.createElement('canvas');off.width=W;off.height=H;const C2=off.getContext('2d');let X=C1;
const RM=matchMedia('(prefers-reduced-motion:reduce)').matches;
const wr=(v,L)=>((v%L)+L)%L,TAU=6.2832;
const bg=(a,b)=>{const g=X.createLinearGradient(0,0,0,H);g.addColorStop(0,a);g.addColorStop(1,b);X.fillStyle=g;X.fillRect(0,0,W,H)};
const rr=(x,y,w,h,r,f,s,lw)=>{X.beginPath();X.roundRect(x,y,w,h,r);if(f){X.fillStyle=f;X.fill()}if(s){X.strokeStyle=s;X.lineWidth=lw||2;X.stroke()}};
const cloud=(x,y,s)=>{X.fillStyle='rgba(255,255,255,.92)';X.beginPath();X.arc(x,y,24*s,0,TAU);X.arc(x+30*s,y-10*s,30*s,0,TAU);X.arc(x+62*s,y,22*s,0,TAU);X.fill()};
const scenes=[
function snake(t){bg('#0b1324','#060a14');X.strokeStyle='rgba(148,163,184,.08)';X.lineWidth=1;X.beginPath();for(let x=0;x<=W;x+=30){X.moveTo(x,0);X.lineTo(x,H)}for(let y=0;y<=H;y+=30){X.moveTo(0,y);X.lineTo(W,y)}X.stroke();
 const P=a=>({x:480+360*Math.sin(a),y:270+170*Math.sin(2*a)}),a0=t*.9;
 X.fillStyle='#f87171';X.shadowColor='rgba(248,113,113,.9)';X.shadowBlur=22;X.beginPath();X.arc(790,225,11*(1+.07*Math.sin(t*6)),0,TAU);X.fill();X.shadowBlur=0;
 X.lineCap='round';for(let i=34;i>=0;i--){const p=P(a0-i*.07),n=P(a0-i*.07+.07);X.strokeStyle=`hsl(${165-i*1.1},72%,${50-i*.35}%)`;X.lineWidth=26-i*.35;X.beginPath();X.moveTo(p.x,p.y);X.lineTo(n.x,n.y);X.stroke()}
 const h=P(a0);X.fillStyle='#a7f3d0';X.beginPath();X.arc(h.x,h.y,15,0,TAU);X.fill();X.fillStyle='#052e16';X.beginPath();X.arc(h.x+4,h.y-5,3,0,TAU);X.arc(h.x+4,h.y+5,3,0,TAU);X.fill()},
function tetris(t){bg('#0b1324','#060a14');const C=28,BX=W/2-5*C,BY=(H-20*C)/2;rr(BX-10,BY-10,10*C+20,20*C+20,14,'rgba(8,12,22,.82)','rgba(148,163,184,.3)');
 const col=['#22d3ee','#facc15','#a855f7','#22c55e','#ef4444','#3b82f6','#f97316'];
 const bk=(x,y,k)=>{X.fillStyle=col[k];X.beginPath();X.roundRect(x+1,y+1,C-2,C-2,5);X.fill()};
 for(let y=14;y<20;y++)for(let x=0;x<10;x++)if((x*7+y*13+x*y)%10<7&&x!=(y*3)%10)bk(BX+x*C,BY+y*C,(x+y*3)%7);
 const T=t/2.4,k=Math.floor(T)%7,f=T%1,row=Math.min(12,Math.floor(f*f*13)),cx=2+(k*3)%6,sh=[[[0,0],[1,0],[2,0],[3,0]],[[0,0],[1,0],[0,1],[1,1]],[[1,0],[0,1],[1,1],[2,1]],[[1,0],[2,0],[0,1],[1,1]],[[0,0],[1,0],[1,1],[2,1]],[[0,0],[0,1],[1,1],[2,1]],[[2,0],[0,1],[1,1],[2,1]]];
 for(const[a,b]of sh[k])bk(BX+(cx+a)*C,BY+(row+b)*C,k)},
function pac(t){bg('#05070f','#03050b');X.lineJoin='round';X.shadowColor='#3b82f6';X.shadowBlur=14;X.strokeStyle='#3b82f6';X.lineWidth=4;
 for(const[x,y,w,h]of[[40,30,880,480],[130,110,230,80],[420,110,120,80],[600,110,230,80],[130,350,230,80],[420,350,120,80],[600,350,230,80]])rr(x,y,w,h,14,null,'#3b82f6',4);X.shadowBlur=0;
 const py=270,px=wr(t*150,1200)-120;X.fillStyle='#fde68a';for(let x=80;x<900;x+=36){if(x>px+20)X.beginPath(),X.arc(x,py,3.4,0,TAU),X.fill()}
 const gc=['#ef4444','#f9a8d4','#22d3ee','#fb923c'];gc.forEach((c,i)=>{const gx=px-110-i*62;X.fillStyle=c;X.beginPath();X.arc(gx,py-3,20,Math.PI,0);X.lineTo(gx+20,py+20);X.lineTo(gx-20,py+20);X.fill();X.fillStyle='#fff';X.beginPath();X.arc(gx-7,py-6,6,0,TAU);X.arc(gx+7,py-6,6,0,TAU);X.fill()});
 const m=.12+.28*Math.abs(Math.sin(t*10));X.fillStyle='#facc15';X.shadowColor='#facc15';X.shadowBlur=18;X.beginPath();X.moveTo(px,py);X.arc(px,py,25,m*Math.PI,(2-m)*Math.PI);X.closePath();X.fill();X.shadowBlur=0},
function flappy(t){bg('#1f8fe8','#fff0c6');const sc=t*95,GY=480;cloud(wr(150-sc*.2,1200)-100,90,1);cloud(wr(620-sc*.2,1200)-100,60,1.3);
 for(const[sp,am,c]of[[.15,70,'#9ed8a6'],[.35,50,'#5fbf6a']]){X.fillStyle=c;X.beginPath();X.moveTo(-10,GY);for(let x=-10;x<=W+10;x+=6)X.lineTo(x,GY-am*(.5+.5*Math.sin((x+sc*sp)*.006)));X.lineTo(W+10,GY);X.fill()}
 for(let i=0;i<5;i++){const wx=wr(i*300-sc,1500)-120,id=Math.floor((i*300-sc+75000)/1500),cy=250+80*Math.sin(i*1.9+id*2.3),gap=80;if(wx<-100||wx>W+20)continue;
  X.fillStyle='#4ade80';X.strokeStyle='#14532d';X.lineWidth=3;X.fillRect(wx,0,70,cy-gap);X.strokeRect(wx,0,70,cy-gap);X.fillRect(wx,cy+gap,70,GY-cy-gap);X.strokeRect(wx,cy+gap,70,GY-cy-gap)}
 X.fillStyle='#e8d08a';X.fillRect(-5,GY,W+10,H-GY);X.fillStyle='#6ed03e';X.fillRect(-5,GY,W+10,14);
 const by=270+60*Math.sin(t*1.9);X.save();X.translate(300,by);X.rotate(Math.cos(t*1.9)*.35);X.fillStyle='#fbbf24';X.strokeStyle='#92400e';X.lineWidth=3;X.beginPath();X.ellipse(0,0,24,19,0,0,TAU);X.fill();X.stroke();X.fillStyle='#fff';X.beginPath();X.arc(10,-6,7,0,TAU);X.fill();X.fillStyle='#111';X.beginPath();X.arc(12,-6,3,0,TAU);X.fill();X.fillStyle='#f97316';X.fillRect(18,0,16,8);X.restore()},
function invaders(t){bg('#05060f','#0b0f24');X.fillStyle='#fff';for(let i=0;i<60;i++){X.globalAlpha=.25+.5*((i*37+Math.floor(t*2))%5)/5;X.fillRect((i*149)%W,(i*83)%(H-100),2,2)}X.globalAlpha=1;
 const sx=Math.sin(t*.7)*70,cols=['#a3e635','#22d3ee','#f472b6'];
 for(let r=0;r<5;r++)for(let c=0;c<9;c++){const x=200+sx+c*60,y=60+r*50;X.fillStyle=cols[r<1?0:r<3?1:2];X.shadowColor=X.fillStyle;X.shadowBlur=8;rr(x,y,34,24,6,X.fillStyle);X.fillStyle='#05060f';X.shadowBlur=0;X.fillRect(x+7,y+7,5,5);X.fillRect(x+22,y+7,5,5)}
 X.shadowBlur=0;for(let b=0;b<3;b++){const bx=170+b*250;X.fillStyle='#22c55e';for(let i=0;i<14;i++)for(let j=0;j<7;j++){if(j>=5&&i>=4&&i<10)continue;X.fillRect(bx+i*12,390+j*10,11,9)}}
 const shx=480+Math.sin(t*.9)*300;X.fillStyle='#38bdf8';X.shadowColor='#38bdf8';X.shadowBlur=14;X.beginPath();X.moveTo(shx,450);X.lineTo(shx+22,485);X.lineTo(shx-22,485);X.fill();
 const ly=480-wr(t*1.6,1)*400;X.fillStyle='#fef08a';X.fillRect(shx-2,ly,4,16);X.shadowBlur=0},
function mario(t){bg('#5c94fc','#9fd0ff');const sc=t*130,GY=450;cloud(wr(100-sc*.2,1200)-120,90,1);cloud(wr(520-sc*.2,1200)-120,60,1.3);cloud(wr(880-sc*.2,1200)-120,120,.9);
 for(const wx of[0,640]){const x=wr(wx-sc*.4,1100)-250;X.fillStyle='#3fa52c';X.strokeStyle='#14541a';X.lineWidth=3;X.beginPath();X.moveTo(x,GY);X.quadraticCurveTo(x+110,GY-190,x+220,GY);X.fill();X.stroke()}
 X.fillStyle='#b65a1c';X.fillRect(-5,GY,W+10,H-GY);X.fillStyle='#4ac238';X.fillRect(-5,GY,W+10,12);X.strokeStyle='#5b2a08';X.lineWidth=2;for(let x=-wr(sc,60);x<W;x+=60)X.strokeRect(x,GY+12,60,40);
 for(const[wx,y,q]of[[300,300,1],[360,300,0],[420,300,1],[900,250,1]]){const x=wr(wx-sc,1300)-100;rr(x,y,48,48,4,q?'#f8b838':'#b65a1c','#5b2a08',3);if(q){X.fillStyle='#7a3a00';X.font='900 30px sans-serif';X.fillText('?',x+15,y+34)}}
 const jp=wr(t,2.2)/2.2,jy=jp<.5?Math.sin(jp/.5*Math.PI)*130:0,mx=300,my=GY-jy;X.fillStyle='#d01a14';X.fillRect(mx-14,my-52,28,10);X.fillRect(mx-14,my-46,34,6);X.fillStyle='#f3c9a0';X.fillRect(mx-12,my-42,24,16);X.fillStyle='#d01a14';X.fillRect(mx-14,my-26,28,16);X.fillStyle='#2a4fd0';X.fillRect(mx-14,my-18,28,18)},
function sonic(t){bg('#2a86f0','#bfe6ff');const sc=t*220,GY=420;cloud(wr(120-sc*.1,1300)-130,100,1);cloud(wr(620-sc*.1,1300)-130,70,1.2);
 for(const[sp,am,c]of[[.15,150,'#3aa0d8'],[.4,110,'#2f9b3a']]){X.fillStyle=c;X.beginPath();X.moveTo(-10,GY);for(let x=-10;x<=W+10;x+=8)X.lineTo(x,GY-am*(.5+.5*Math.sin((x+sc*sp)*.004+sp*7)));X.lineTo(W+10,GY);X.fill()}
 const gh=X.createLinearGradient(0,GY,0,H);gh.addColorStop(0,'#8a5a1e');gh.addColorStop(1,'#4a2c0a');X.fillStyle=gh;X.fillRect(-5,GY,W+10,H-GY);X.fillStyle='#3cc23a';X.fillRect(-5,GY-4,W+10,16);
 for(let i=0;i<14;i++){const x=wr(i*70-sc,1100)-80,y=GY-70-Math.sin((i/13)*Math.PI)*70;X.strokeStyle='#fcd23c';X.lineWidth=4;X.beginPath();X.ellipse(x,y,9,12,0,0,TAU);X.stroke()}
 const bo=Math.abs(Math.sin(t*2.4))*40,cx=330,cy=GY-bo-24;X.fillStyle='#1d4ed8';X.beginPath();X.arc(cx,cy,24,0,TAU);X.fill();X.fillStyle='#fcd9b0';X.beginPath();X.arc(cx+8,cy+4,12,0,TAU);X.fill();X.fillStyle='#fff';X.beginPath();X.arc(cx+10,cy-6,7,0,TAU);X.fill();X.fillStyle='#111';X.beginPath();X.arc(cx+12,cy-6,3,0,TAU);X.fill();
 X.fillStyle='#1d4ed8';X.beginPath();X.moveTo(cx-18,cy-10);X.lineTo(cx-60,cy-18);X.lineTo(cx-20,cy+2);X.fill()}
];
const SEC=8,FADE=1.2,order=scenes.map((_,i)=>i).sort(()=>Math.random()-.5);
let t0=performance.now();
function frame(now){const t=Math.max(0,(now-t0)/1000),n=Math.floor(t/SEC),ph=t%SEC,i=order[n%order.length],j=order[(n+1)%order.length];
 X=C1;C1.globalAlpha=1;scenes[i](t);
 if(ph>SEC-FADE){X=C2;C2.globalAlpha=1;scenes[j](t);C1.globalAlpha=(ph-(SEC-FADE))/FADE;C1.drawImage(off,0,0);C1.globalAlpha=1}X=C1;
 if(!RM)requestAnimationFrame(frame)}
requestAnimationFrame(frame);
if(RM)setInterval(()=>frame(performance.now()),SEC*1000);
})();
