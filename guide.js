/* Maths Arcade: full-screen instruction slides (same look as the Money Moves guide). MAGuide.open(isTeacher) */
(function(){
const css=`
#maguide{position:fixed;inset:0;z-index:9999;display:none;flex-direction:column;background:radial-gradient(circle at 30% 20%,#5b2bd6 0%,#2a0f6b 55%,#120a33 100%);color:#fff;padding:2.5vh 3vw 2vh;box-sizing:border-box;font-family:'Fredoka','Trebuchet MS','Segoe UI',system-ui,sans-serif}
#maguide .gClose{position:absolute;top:14px;right:18px;width:44px;height:44px;border-radius:50%;border:2px solid rgba(255,255,255,.5);background:rgba(0,0,0,.3);color:#fff;font-size:20px;cursor:pointer;z-index:3}
#maguide .gSlide{flex:1;min-height:0;display:flex;gap:3vw;align-items:center;animation:maFade .35s ease-out}
@keyframes maFade{from{opacity:0}to{opacity:1}}
#maguide .gText{flex:0 0 40%;min-width:0}
#maguide .gNum{font-size:16px;opacity:.7;letter-spacing:2px}
#maguide h1{font-size:clamp(30px,4.6vw,70px);margin:.2em 0 .1em;line-height:1.05;color:#fff;font-family:inherit}
#maguide .gSub{font-size:clamp(18px,2.1vw,30px);color:#ffd23f;font-weight:700;margin-bottom:.6em}
#maguide ul{list-style:none;padding:0;margin:0}#maguide li{font-size:clamp(17px,1.95vw,29px);margin:.45em 0;line-height:1.25;color:#fff}
#maguide li b{color:#2bd97c}
#maguide .gShotWrap{flex:1;min-width:0;height:100%;display:flex;align-items:center;justify-content:center}
#maguide .gShot{width:100%;max-height:100%;border-radius:22px;background:rgba(10,5,30,.55);border:4px solid rgba(255,255,255,.18);box-shadow:0 20px 60px rgba(0,0,0,.5);padding:clamp(12px,2vw,28px);box-sizing:border-box;overflow:hidden}
#maguide .gNav{display:flex;align-items:center;justify-content:space-between;gap:20px;margin-top:2vh}
#maguide .gBtn{padding:12px 30px;border:none;border-radius:16px;background:linear-gradient(180deg,#2bd97c,#12a85e);color:#032;font-size:clamp(17px,1.9vw,25px);font-weight:800;cursor:pointer;font-family:inherit;box-shadow:0 5px 0 #087a5a}
#maguide .gBtn.ghost{background:rgba(255,255,255,.12);color:#fff;box-shadow:none;border:2px solid rgba(255,255,255,.3)}#maguide .gBtn:disabled{opacity:.3;cursor:default}
#maguide .gDots{display:flex;gap:10px}#maguide .gDots span{width:14px;height:14px;border-radius:50%;background:rgba(255,255,255,.3);cursor:pointer}#maguide .gDots span.on{background:#ffd23f;transform:scale(1.3)}
/* little mock-ups */
#maguide .mk{background:#151b27;color:#f1f5f9;border-radius:14px;padding:14px 16px;font-size:clamp(14px,1.5vw,22px)}
#maguide .mk .r{display:flex;gap:10px;align-items:center;margin:7px 0;padding:6px 8px;border-radius:10px;border:3px solid transparent}
#maguide .mk .r.hl{border-color:#ffd23f;box-shadow:0 0 22px rgba(255,210,63,.7);animation:maPulse 1.3s ease-in-out infinite}
@keyframes maPulse{50%{border-color:#fff}}
#maguide .mk .r i{font-style:normal;width:5.5em;color:#94a3b8;flex:none}
#maguide .mk .r span{flex:1;background:#0b0f17;border:2px solid #2b3446;border-radius:9px;padding:6px 10px}
#maguide .mk .go{display:block;text-align:center;background:#fbbf24;color:#111;font-weight:800;border-radius:12px;padding:10px;margin-top:10px}
#maguide .mk .opts{display:grid;grid-template-columns:1fr 1fr;gap:8px;margin-top:8px}#maguide .mk .opts div{background:#0b0f17;border:2px solid #2b3446;border-radius:9px;padding:8px 10px}
#maguide .mk .opts .g{border-color:#22c55e;background:rgba(34,197,94,.15)}#maguide .mk .opts .b{border-color:#ef4444;background:rgba(239,68,68,.15)}
#maguide .mk h4{margin:0 0 6px;font-size:1.2em}
#maguide .big{font-size:clamp(70px,12vw,170px);text-align:center;line-height:1}
#maguide .games{display:grid;grid-template-columns:repeat(4,1fr);gap:10px;text-align:center}#maguide .games div{background:#0b0f17;border-radius:12px;padding:10px 4px;font-size:.85em}#maguide .games b{display:block;font-size:2.2em}
#maguide table{width:100%;border-collapse:collapse}#maguide td,#maguide th{padding:6px 8px;border-bottom:1px solid #2b3446;text-align:left}
@media(max-width:800px){#maguide .gSlide{flex-direction:column;overflow:auto}#maguide .gText{flex:none}#maguide .gShotWrap{height:auto}}
`;
const row=(l,v,h)=>`<div class="r${h?' hl':''}"><i>${l}</i><span>${v}</span></div>`;
const menu=hl=>`<div class="mk">${row('Name','Sam T',hl==='name')}${row('Class','9Math3',hl==='class')}${row('Game','👻 Pac-Man',hl==='game')}${row('Questions','10 correct to play',hl==='q')}${row('Strand','Algebra',hl==='strand')}${row('Topic','Solving linear equations (Y9+)',hl==='topic')}${row('Skill','Equations with brackets (Y9+)',hl==='skill')}<div class="go">▶ PLAY!</div></div>`;
const S=[
 {h:'🕹️ Maths Arcade',sub:'Maths first. Then play!',pts:['Answer maths questions to <b>unlock a game</b>','<b>7 games</b>: Snake, Tetris, Pac-Man, Flappy Bird, Space Invaders, Super Mario and Sonic','Your teacher can see how you are going 📊'],v:`<div class="games"><div><b>🐍</b>Snake</div><div><b>🧱</b>Tetris</div><div><b>👻</b>Pac-Man</div><div><b>🐦</b>Flappy</div><div><b>👾</b>Invaders</div><div><b>🍄</b>Mario</div><div><b>💨</b>Sonic</div><div><b>🧮</b>Maths!</div></div>`},
 {h:'🙋 Step 1: Who are you?',sub:'Name and class',pts:['Type your <b>first name and last initial</b>, like <b>Sam T</b>','Choose your <b>class</b>, like <b>9Math3</b>','Use the <b>same name and class every time</b> so all your work is kept together'],v:menu('name')},
 {h:'📚 Step 2: Pick your maths',sub:'Any strand, any year level',pts:['Choose a <b>strand</b>, then a <b>topic</b>, then a <b>skill</b>','You can pick <b>any year level</b>, even harder or easier than your own','<b>(Y9+)</b> means the questions are Year 9 level and up','Tick <b>All topics</b> to mix them up'],v:menu('strand')},
 {h:'🎮 Step 3: Pick your game',sub:'Then press PLAY',pts:['Choose a <b>game</b> and a <b>speed</b>','Choose how many questions to <b>unlock</b> it (5 to 30)','Press <b>PLAY!</b> or hit <b>Enter</b>'],v:menu('game')},
 {h:'✅ Answering questions',sub:'Take your time',pts:['Click an answer, or press <b>1 to 4</b> (or A to D)','Press <b>💡 Hint</b> if you are stuck','A wrong answer shows <b>how to do it</b> and makes you wait ⏳ 3 seconds'],v:`<div class="mk"><h4>Solve: 3(x + 2) = 15</h4><div class="opts"><div>1&nbsp; x = 3</div><div class="g">2&nbsp; x = 3 ✔</div><div class="b">3&nbsp; x = 5 ✖</div><div>4&nbsp; x = 7</div></div></div>`},
 {h:'⏱️ Maths breaks',sub:'Keeps your brain warm',pts:['Every <b>5 minutes</b> the game pauses for more maths','Each round gets <b>harder</b>','If you lose, you only answer <b>5 more</b> questions to play again'],v:`<div class="big">🧠➡️🎮</div>`},
 {h:'📊 Your teacher can see',sub:'Your name and class are saved online',pts:['How many questions you answered and your <b>% correct</b>','Your best <b>streak</b> and strongest topics','Your <b>best score</b> in each game and time played'],v:`<div class="mk"><table><tr><th>Student</th><th>Maths</th><th>Streak</th></tr><tr><td>Sam T</td><td>92%</td><td>🔥 14</td></tr><tr><td>Ava L</td><td>88%</td><td>🔥 11</td></tr></table></div>`}
];
const T=[
 {h:'🎓 Teacher login',sub:'Choose how your class plays',pts:['Press <b>Teacher login</b> and type the teacher code','Then choose <b>📐 Maths only</b>, <b>🎮 Games only</b> or <b>🎮+📐 Both</b>','Teacher games are <b>never saved</b> to the results'],v:`<div class="mk"><h4>How do you want to play?</h4><div class="r hl"><i>📐</i><span>Maths only</span></div><div class="r"><i>🎮</i><span>Games only (no maths)</span></div><div class="r"><i>🎮+📐</i><span>Games and maths</span></div></div>`},
 {h:'📊 Class results',sub:'See your class only',pts:['Press <b>See class results</b> and type the teacher code','Use the <b>Class</b> drop-down to see just <b>your class</b>','Click a student to see their <b>topics</b>, or select names and press <b>🗑️ Remove</b>'],v:`<div class="mk"><div class="r hl"><i>Class</i><span>9Math3 ▾</span></div><table><tr><th>Student</th><th>Maths</th><th>Streak</th></tr><tr><td>Sam T</td><td>92%</td><td>🔥 14</td></tr><tr><td>Ava L</td><td>88%</td><td>🔥 11</td></tr></table></div>`}
];
let st={i:0,s:S};
function $(){return document.getElementById('maguide')}
function show(){const sl=st.s[st.i],n=st.s.length,g=$();
 g.innerHTML=`<button class="gClose" title="Close">✕</button><div class="gSlide"><div class="gText"><div class="gNum">${st.i+1} / ${n}</div><h1>${sl.h}</h1><div class="gSub">${sl.sub}</div><ul>${sl.pts.map(p=>`<li>${p}</li>`).join('')}</ul></div><div class="gShotWrap"><div class="gShot">${sl.v}</div></div></div>
 <div class="gNav"><button class="gBtn ghost gBack" ${st.i?'':'disabled'}>⬅ Back</button><div class="gDots">${st.s.map((_,k)=>`<span class="${k===st.i?'on':''}" data-k="${k}"></span>`).join('')}</div><button class="gBtn gNext">${st.i===n-1?'Let\'s go! 🚀':'Next ➜'}</button></div>`;
 g.querySelector('.gClose').onclick=close;g.querySelector('.gBack').onclick=()=>go(-1);g.querySelector('.gNext').onclick=()=>go(1);
 g.querySelectorAll('.gDots span').forEach(d=>d.onclick=()=>{st.i=+d.dataset.k;show()})}
function go(d){const n=st.i+d;if(n>=st.s.length)return close();if(n<0)return;st.i=n;show()}
function key(e){if(!$()||$().style.display==='none')return;if(['ArrowRight',' ','Enter'].includes(e.key)){e.preventDefault();e.stopPropagation();go(1)}else if(e.key==='ArrowLeft'){e.preventDefault();e.stopPropagation();go(-1)}else if(e.key==='Escape'){e.stopPropagation();close()}}
function close(){const g=$();if(g){g.style.display='none';g.innerHTML=''}document.removeEventListener('keydown',key,true)}
window.MAGuide={open(teacher){if(!document.getElementById('maguideCss')){const s=document.createElement('style');s.id='maguideCss';s.textContent=css;document.head.appendChild(s)}
 let g=$();if(!g){g=document.createElement('div');g.id='maguide';document.body.appendChild(g)}
 st={i:0,s:teacher?S.concat(T):S};g.style.display='flex';show();document.addEventListener('keydown',key,true)},close};
})();
