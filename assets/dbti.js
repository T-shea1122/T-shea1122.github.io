const TYPES = {
  GOD: { shareName:'梦里开挂', fullName:'梦里总导演', factorName:'梦境控制力', description:'一发现自己在做梦，就想飞、换场景、改剧情，甚至要求反派重演。', shareLine:'梦里拥有管理员权限。', priority:10 },
  NPC: { shareName:'被迫走剧情', fullName:'被剧情绑架的跑酷人', factorName:'剧情被动度', description:'每晚都在逃跑、迟到、找厕所、赶不上车，腿很忙，剧情解释权为零。', shareLine:'梦境自动播放，用户没有跳过权限。', priority:9 },
  TBC: { shareName:'梦还没完', fullName:'脑内连续剧制片人', factorName:'连载浓度', description:'梦有完整世界观、人物线和前情提要，偶尔还能梦到第二季。', shareLine:'大脑拒绝完结，梦境自动续订。', priority:8 },
  WTF: { shareName:'离谱梦厂', fullName:'荒诞梦境制造机', factorName:'荒诞浓度', description:'梦拒绝遵守现实、逻辑和基本常识。上一秒还在教室考试，下一秒已经在海底参加婚礼。别人做梦靠潜意识，你做梦靠随机生成。', shareLine:'梦里没有逻辑，只有想象力事故。', priority:7 },
  EXE: { shareName:'旧人重启', fullName:'旧人返场召集人', factorName:'旧人召回率', description:'小学同桌、前任、失联朋友轮番客串，梦里的人脉比现实还活跃。', shareLine:'大脑半夜自动运行“旧人.exe”。', priority:6 },
  LUV: { shareName:'夜间恋综', fullName:'梦中恋爱脑', factorName:'恋爱浓度', description:'现实中不一定在恋爱，梦里却天天暧昧、约会、复合、结婚。对方的脸可能还没加载出来，感情线已经走完八十集。', shareLine:'白天没有情况，晚上感情生活相当丰富。', priority:5 },
  BUG: { shareName:'梦境报错', fullName:'时空规则崩坏者', factorName:'系统故障率', description:'时间倒着走、场景无限循环、人物身份突然互换，明明已经醒了却发现还在梦里。别人做梦是剧情，你做梦是系统测试。', shareLine:'梦境运行失败，但本人被迫继续体验。', priority:4 },
  SOS: { shareName:'社死预演', fullName:'社死噩梦复读机', factorName:'压力预演值', description:'裸奔、考试没复习、当众出丑、工作忘交，现实没发生，精神已经道歉八百遍。', shareLine:'现实没发生，精神已经道歉八百遍。', priority:3 },
  FBI: { shareName:'查梦特工', fullName:'枕边福尔摩斯', factorName:'梦境考据欲', description:'醒来立刻记梦、查象征、找伏笔，坚信昨晚出现的红色塑料袋绝非偶然。', shareLine:'昨晚的红色塑料袋绝非偶然。', priority:2 },
  '404': { shareName:'醒来失忆', fullName:'梦境阅后即焚体质', factorName:'记忆流失率', description:'睁眼时感觉刚看完一部史诗大片，三分钟后只剩一句：“反正特别离谱。”', shareLine:'昨晚似乎经历了一生，醒来以后查无此梦。', priority:1 }
};
const CODES = Object.keys(TYPES);
// Local previews must still generate links that other people can open.
const PUBLIC_TEST_URL = 'https://t-shea1122.github.io/dbti.html';
const RESULT_CARD_IMAGES = {
  GOD:'./assets/dbti-results/GOD 梦里开挂 精简版.png',
  NPC:'./assets/dbti-results/NPC 被迫走剧情 精简版.png',
  TBC:'./assets/dbti-results/TBC 梦还没完 精简版.png',
  WTF:'./assets/dbti-results/WTF 离谱梦厂 精简版.png',
  EXE:'./assets/dbti-results/EXE 旧人重启 精简版.png',
  LUV:'./assets/dbti-results/LUV 夜间恋综 精简版.png',
  BUG:'./assets/dbti-results/BUG 梦境报错 精简版.png',
  SOS:'./assets/dbti-results/SOS 社死预演 精简版.png',
  FBI:'./assets/dbti-results/FBI 查梦特工 精简版.png',
  '404':'./assets/dbti-results/404 醒来失忆 精简版.png'
};
const QUESTIONS = [
  ["如果把一扇写着“千万别开”的门放进你的梦里，推开后你觉得最可能接上哪种剧情？",[["门后是一场快失控的危机，但我很快发现自己能改场景、换结局","GOD","SOS",2],["门一开，熟悉的人就催我赶路；我还没问清楚就被剧情拖走","NPC","EXE",5],["门后接着上一次没演完的故事，顺便续上那条暧昧感情线","TBC","LUV",6],["门后没有房间，只有一套彻底报错的世界规则，比如天花板开始下雨","WTF","BUG",6]]],
  ["假如你的梦突然切换成一场婚礼，台上站着的会更像哪一种人？",[["是很久没见的旧人，像某段关系突然更新了下一集","EXE","TBC",3],["是一个让我立刻心动的人，我还会认真研究这场婚礼是不是某种暗示","LUV","FBI",6],["是一个脸和身份不断切换的人，上一秒是伴侣，下一秒可能变成司仪","BUG","WTF",3],["我甚至没看清是谁，只记得全场等我发言，而我一句誓词也想不起来","SOS","404",6]]],
  ["如果把一个刚结束的精彩梦境重新按下播放键，你第一反应会是什么？",[["暂停找细节，先把人物、线索和没讲完的剧情记下来","FBI","TBC",6],["想重看那个熟悉的人，可播放键一按，画面反而全糊了","404","EXE",6],["直接进入重剪模式，把最离谱的结尾改成我想要的版本","GOD","WTF",6],["任它继续播放，看自己被剧情带着跑，顺便确认感情线是谁安排的","NPC","LUV",1]]],
  ["如果把你的梦剪成一条感情线，它更像哪一种走向？",[["十五集都没说开，每次快表白就被考试、迟到或意外打断","TBC","SOS",1],["对象和关系随机生成，醒来只记得‘很离谱，但好像挺有感觉’","WTF","404",1],["旧人反复返场，每次都留下一句值得我醒来后琢磨的话","EXE","FBI",6],["五分钟暧昧、十分钟结婚，中途年龄、身份和时间线还一直报错","LUV","BUG",1]]],
  ["假设梦里临时安排了一场完全没准备的考试，剧情通常会往哪边发展？",[["题目和规则不停变化，但我会找到系统漏洞，直接给考试改个结局","BUG","GOD",1],["越着急越找不到考场，最后被铃声和人群一路催着跑","SOS","NPC",5],["题目离谱得不像考试，我却开始逐字找暗号，怀疑它在提示什么","FBI","WTF",2],["感觉这场考试已经梦过好几次，但醒来还是一道题都想不起来","404","TBC",1]]],
  ["如果梦里出现一部没有按钮的电梯，你觉得它会把你带进哪种剧情？",[["它不听按钮只听我的念头，我刚决定目的地，醒来却忘了到过哪里","GOD","404",5],["门一开就是某个旧人待过的地方，但地址和世界观完全对不上","EXE","WTF",1],["每到一层，时间和关系就换一次：刚认识、热恋、分手循环播放","BUG","LUV",2],["它送我去执行一个莫名任务，我一路记楼层和异常，却怎么也下不了车","FBI","NPC",1]]],
  ["假如梦里突然响起一通神秘电话，你觉得对方最可能说什么？",[["‘按我说的做，别问为什么。’我照做的同时会偷偷查线索","NPC","FBI",3],["‘上次没说完的话，今晚继续。’然后感情线自动续集","LUV","TBC",4],["‘你忘了那件事吗？’一听见熟悉的声音，我就开始紧张","SOS","EXE",1],["一句完全听不懂但很震撼的话；醒来后只记得‘它说了个很怪的东西’","404","WTF",3]]],
  ["如果给你的梦搭一栋房子，它通常会长成什么样？",[["走不完的连环房间，每扇门都像下一集，但户型一直循环报错","TBC","BUG",4],["卧室通向云层、厨房举办约会，离谱和浪漫被装修在一起","WTF","LUV",3],["一发现哪里危险或尴尬，我就拆墙换房，强行改成安全屋","GOD","SOS",4],["像旧居又不完全一样，熟悉的人不停让我去另一个房间完成任务","EXE","NPC",4]]],
  ["如果你在梦里察觉到“哪里不太对劲”，最可能先出现哪个信号？",[["时间开始循环，同一段剧情一遍遍重播，却每次多一个新错误","BUG","TBC",5],["某个旧人的一句话或一个物件异常清晰，像故意留下的线索","FBI","EXE",5],["所有人都知道下一步做什么，只有我被一群离谱角色推着走","NPC","WTF",2],["突然对某个人心动到不合理，而且我发现自己能把剧情往恋爱线改","LUV","GOD",5]]],
  ["假如把你最近或想象中的梦剪成15秒预告片，它会是什么风格？",[["大型社死片开场：全场失控，但主角最后抢回导演权","SOS","GOD",2],["朦胧爱情片：没看清对方的脸，醒来只记得自己很心动","404","LUV",5],["连续剧预告：任务一个接一个，主角全程被剧情追着跑","TBC","NPC",3],["荒诞混剪：旧人集体返场，场景三秒一换，逻辑拒绝出镜","WTF","EXE",5]]],
  ["假如梦境管理员允许你修改一个愿望，你最想先改动哪一件事？",[["让某个和旧人有关的关键时刻重来一次，这次由我决定结局","GOD","EXE",1],["把那段心动延长一点，至少别让我醒来就忘记对方","LUV","404",2],["给莫名其妙的注视加上原因提示，免得我一边社死一边查案","FBI","SOS",3],["关闭正常物理规则，让时间倒流、重力横着走，看看还能报什么错","WTF","BUG",2]]],
  ["如果把校园场景放进你的梦里，你觉得最可能发生什么？",[["突然被通知要赶去上课或考试，我一路狂奔，偶尔才想起自己能改路线","NPC","GOD",4],["教室、课表和时间全对不上，我开始逐个测试哪里出了问题","BUG","FBI",4],["当众被点名却什么都不会，醒来只剩一团尴尬，题目完全忘光","404","SOS",2],["旧同学突然返校，聊着聊着，校园剧情自动变成青春恋爱片","EXE","LUV",2]]],
  ["假如你被梦推上舞台、台下坐满观众，接下来剧情会怎么走？",[["演出刚到高潮就切成下一集，醒来后只记得它肯定还没演完","TBC","404",2],["台词忘光、设备报错，同一个失误还会循环上演，观众一直看着","SOS","BUG",4],["我先找提词器和场内线索，再把舞台改成自己能掌控的版本","GOD","FBI",3],["主持人宣布这是恋爱节目，我还没反应过来就被安排开始约会","LUV","NPC",3]]],
  ["假设你的梦每天都会生成一份故障报告，最常见的报错会是什么？",[["检测到隐藏线索过多：用户正在逐条分析，并尝试取得管理员权限","FBI","GOD",4],["检测到荒诞任务公开执行：越离谱，围观人数越多，压力值越高","WTF","SOS",4],["检测到剧情无法退出：任务自动续集，用户只能一直跟着走","NPC","TBC",6],["检测到时空与身份错乱：系统已经报错，但用户醒来后连日志也忘了","BUG","404",6]]],
  ["如果醒来后要给刚才的梦配一句话，你最可能说什么？",[["我刚才明明能控制一切，怎么一睁眼连剧情都找不到了？","404","GOD",4],["旧人怎么又上线了，而且这次身份和时间线全都不对","EXE","BUG",5],["这绝对还有下一集，刚才那个细节也肯定不是随便出现的","TBC","FBI",5],["还好醒了——我一路被催着赶，最后果然还是没赶上","SOS","NPC",3]]]
].map((q, i) => ({ id:`Q${String(i+1).padStart(2,'0')}`, text:q[0], options:q[1].map((o,j)=>({id:`Q${String(i+1).padStart(2,'0')}-${String.fromCharCode(65+j)}`, label:String.fromCharCode(65+j), text:o[0], primary:o[1], related:o[2], tieRank:o[3]})) }));
const state = { current:0, answers:Array(QUESTIONS.length).fill(null), result:null };
const $ = (s) => document.querySelector(s);
const screens = [...document.querySelectorAll('[data-screen]')];
function showScreen(name) { screens.forEach(s => { const active=s.dataset.screen===name; s.hidden=!active; s.classList.toggle('is-active',active); }); window.scrollTo({top:0, behavior:'smooth'}); }
function renderQuestion() { const q=QUESTIONS[state.current]; $('#quiz-count').textContent=`第 ${state.current+1} / ${QUESTIONS.length} 题`; $('#question-index').textContent=`QUESTION ${String(state.current+1).padStart(2,'0')}`; $('#question-title').textContent=q.text; $('#progress-fill').style.width=`${((state.current+1)/QUESTIONS.length)*100}%`; $('#previous-button').disabled=state.current===0; $('#previous-button').style.opacity=state.current===0?'.35':'1'; const list=$('#option-list'); list.innerHTML=''; q.options.forEach((o,i)=>{ const b=document.createElement('button'); b.type='button'; b.className='option'; b.setAttribute('role','radio'); b.setAttribute('aria-checked',String(state.answers[state.current]===i)); b.innerHTML=`<span class="option-label">${o.label}</span><span class="option-text">${o.text}</span>`; if(state.answers[state.current]===i)b.classList.add('is-selected'); b.addEventListener('click',()=>{state.answers[state.current]=i; renderQuestion();}); list.appendChild(b); }); $('#next-button').disabled=state.answers[state.current]===null; $('#next-button').innerHTML=state.current===QUESTIONS.length-1?'生成我的结果 <span aria-hidden="true">↗</span>':'确认并继续 <span aria-hidden="true">↗</span>'; }
function calculate() { const scores=Object.fromEntries(CODES.map(c=>[c,0])); const hits=Object.fromEntries(CODES.map(c=>[c,0])); const masks=Object.fromEntries(CODES.map(c=>[c,0])); state.answers.forEach((index,qi)=>{ const o=QUESTIONS[qi].options[index]; scores[o.primary]+=2; scores[o.related]+=1; hits[o.primary]++; masks[o.primary] |= 1 << (o.tieRank-1); }); const ordered=[...CODES].sort((a,b)=>scores[b]-scores[a] || hits[b]-hits[a] || masks[b]-masks[a] || TYPES[b].priority-TYPES[a].priority); const code=ordered[0]; const top=[...CODES].sort((a,b)=>scores[b]-scores[a] || TYPES[b].priority-TYPES[a].priority).slice(0,4); const total=top.reduce((sum,c)=>sum+scores[c],0); const exact=top.map(c=>({code:c,raw:scores[c]/total*100})); const values=exact.map(x=>Math.floor(x.raw)); let remainder=100-values.reduce((a,b)=>a+b,0); [...exact].sort((a,b)=>(b.raw-Math.floor(b.raw))-(a.raw-Math.floor(a.raw))).forEach(x=>{if(remainder>0){values[top.indexOf(x.code)]++;remainder--;}}); const topFactors=top.map((c,i)=>({code:c,percent:values[i],score:scores[c]})); state.result={code,scores,hits,masks,topFactors}; return state.result; }
function renderResult() { const r=state.result; const t=TYPES[r.code]; const cardPath=RESULT_CARD_IMAGES[r.code]; $('#result-code').textContent=r.code; $('#result-title').textContent=t.shareName; $('#result-full-name').textContent=t.fullName; $('#result-description').textContent=t.description; $('#result-share-line').textContent=t.shareLine; $('#result-date').textContent=new Date().toLocaleDateString('zh-CN',{year:'numeric',month:'2-digit',day:'2-digit'}).replaceAll('/','.'); const shareCard=$('#result-share-card'); const hero=$('#result-hero'); const download=$('#download-button'); const shareButton=$('#share-button'); if(cardPath){ shareCard.hidden=false; $('#result-card-image').src=cardPath; $('#result-card-image').alt=`${r.code} ${t.fullName} DBTI 梦境结果卡`; $('#result-art-title').textContent=`${r.code}｜${t.shareName}`; $('#result-card-line').textContent=t.shareLine; $('#card-factor-list').innerHTML=r.topFactors.map(f=>`<span><b>${f.code}</b> ${TYPES[f.code].factorName} ${f.percent}%</span>`).join(''); hero.hidden=true; download.hidden=true; shareButton.hidden=true; } else { shareCard.hidden=true; hero.hidden=false; download.hidden=true; shareButton.hidden=false; } const fl=$('#factor-list'); fl.innerHTML=r.topFactors.map(f=>`<div class="factor-row"><div class="factor-meta"><span><strong>${f.code}</strong> ${TYPES[f.code].factorName}</span><strong>${f.percent}%</strong></div><div class="factor-bar"><span style="width:${f.percent}%"></span></div></div>`).join(''); $('#formula-summary').textContent=`你的梦主要由${TYPES[r.topFactors[0].code].factorName}构成，加入${TYPES[r.topFactors[1].code].factorName}，偶尔${TYPES[r.topFactors[2].code].factorName}，并随机触发${TYPES[r.topFactors[3].code].factorName}。`; $('#detail-list').innerHTML=[...CODES].sort((a,b)=>r.scores[b]-r.scores[a] || TYPES[b].priority-TYPES[a].priority).map(c=>`<div class="detail-row"><span class="detail-label"><strong>${c}</strong> ${TYPES[c].factorName}</span><div class="detail-track"><span style="width:${Math.min(100,Math.round(r.scores[c]/18*100))}%"></span></div><span class="detail-value">${Math.round(r.scores[c]/18*100)}%</span></div>`).join(''); $('#detail-section').hidden=true; $('#details-button').textContent='查看完整十项'; }
function start() { state.current=0; state.answers.fill(null); state.result=null; window.history.replaceState({},'',window.location.pathname); renderQuestion(); showScreen('quiz'); }
let analysisTimer;
function finish() { showScreen('loading'); clearInterval(analysisTimer); const started=performance.now(); const duration=2300; const tick=()=>{const progress=Math.min(100,Math.round((performance.now()-started)/duration*100)); const el=$('#analysis-percent'); if(el)el.textContent=`${String(progress).padStart(2,'0')}%`; if(progress>=100)clearInterval(analysisTimer);}; tick(); analysisTimer=window.setInterval(tick,70); window.setTimeout(()=>{clearInterval(analysisTimer); const el=$('#analysis-percent'); if(el)el.textContent='100%'; calculate(); renderResult(); showScreen('result');},duration+120); }
function getShareUrl() { const isLocal=/^(file:|localhost$|127(?:\.\d{1,3}){3}$|\[::1\])$/i.test(window.location.protocol==='file:'?'file:':window.location.hostname); const url=new URL(isLocal?PUBLIC_TEST_URL:window.location.href); url.search=''; url.searchParams.set('answers',state.answers.join('')); return url.toString(); }
function roundedRect(ctx,x,y,w,h,r){ctx.beginPath();ctx.moveTo(x+r,y);ctx.arcTo(x+w,y,x+w,y+h,r);ctx.arcTo(x+w,y+h,x,y+h,r);ctx.arcTo(x,y+h,x,y,r);ctx.arcTo(x,y,x+w,y,r);ctx.closePath();}
function loadCanvasImage(src){return new Promise((resolve,reject)=>{const image=new Image();image.onload=()=>resolve(image);image.onerror=reject;image.src=src;});}
function downloadBlob(blob,fileName){const url=URL.createObjectURL(blob);const link=document.createElement('a');link.href=url;link.download=fileName;document.body.appendChild(link);link.click();link.remove();setTimeout(()=>URL.revokeObjectURL(url),1200);}
async function buildResultCardBlob(){
  const r=state.result;
  const path=RESULT_CARD_IMAGES[r?.code];
  if(!path)return null;
  const image=$('#result-card-image');
  if(!image.complete){await new Promise((resolve,reject)=>{image.addEventListener('load',resolve,{once:true});image.addEventListener('error',reject,{once:true});});}
  if(image.decode){try{await image.decode();}catch(error){}}
  const canvas=document.createElement('canvas');
  canvas.width=image.naturalWidth||2048;
  const artHeight=image.naturalHeight||2048;
  const panelHeight=Math.round(canvas.width*.48);
  canvas.height=artHeight+panelHeight;
  const ctx=canvas.getContext('2d');
  ctx.fillStyle='#f7f6fb';
  ctx.fillRect(0,0,canvas.width,canvas.height);
  ctx.drawImage(image,0,0,canvas.width,artHeight);
  const t=TYPES[r.code];
  const pad=Math.round(canvas.width*.06);
  const panelY=artHeight;
  const panelH=panelHeight;
  const panelGradient=ctx.createLinearGradient(0,panelY,canvas.width,panelY+panelH);
  panelGradient.addColorStop(0,'#30205f');
  panelGradient.addColorStop(1,'#49337f');
  ctx.fillStyle=panelGradient;
  ctx.fillRect(0,panelY,canvas.width,panelH);
  try{
    const logo=await loadCanvasImage('./assets/starpush-logo-banner.png');
    const logoWidth=Math.round(canvas.width*.25);
    const logoHeight=Math.round(logoWidth*logo.naturalHeight/logo.naturalWidth);
    ctx.drawImage(logo,canvas.width-pad*1.7-logoWidth,panelY+pad*.72,logoWidth,logoHeight);
  }catch(error){}
  ctx.fillStyle='#fff0a8';
  ctx.font=`500 ${Math.round(canvas.width*.022)}px "Noto Sans SC", sans-serif`;
  ctx.fillText('YOUR DREAM RECIPE',pad*1.7,panelY+pad*1.35);
  ctx.fillStyle='#ffffff';
  ctx.font=`800 ${Math.round(canvas.width*.045)}px "Noto Sans SC", sans-serif`;
  ctx.fillText(`${r.code}｜${t.shareName}`,pad*1.7,panelY+pad*2.45);
  ctx.fillStyle='rgba(255,255,255,.86)';
  ctx.font=`500 ${Math.round(canvas.width*.022)}px "Noto Sans SC", sans-serif`;
  const maxWidth=canvas.width-pad*3;
  let lineText='',lineY=panelY+pad*3.25;
  for(const char of [...t.shareLine]){const next=lineText+char;if(ctx.measureText(next).width>maxWidth){ctx.fillText(lineText,pad*1.7,lineY);lineText=char;lineY+=Math.round(canvas.width*.033);}else lineText=next;}
  if(lineText)ctx.fillText(lineText,pad*1.7,lineY);
  const factorY=lineY+Math.round(canvas.width*.065);
  ctx.font=`600 ${Math.round(canvas.width*.019)}px "Noto Sans SC", sans-serif`;
  r.topFactors.forEach((f,i)=>{const x=pad*1.7+(i%2)*Math.round(canvas.width*.39);const y=factorY+Math.floor(i/2)*Math.round(canvas.width*.055);ctx.fillStyle=i===0?'#fff0a8':'rgba(255,255,255,.86)';ctx.fillText(`${f.code} ${TYPES[f.code].factorName} ${f.percent}%`,x,y);});
  try{
    const qr=await loadCanvasImage('./assets/dbti-test-qr.png');
    const qrSize=Math.round(canvas.width*.13);
    const qrX=canvas.width-pad*1.15-qrSize;
    const qrY=panelY+panelH-qrSize-pad*.65;
    ctx.fillStyle='#ffffff';
    roundedRect(ctx,qrX-pad*.08,qrY-pad*.08,qrSize+pad*.16,qrSize+pad*.16,Math.round(canvas.width*.012));
    ctx.fill();
    ctx.drawImage(qr,qrX,qrY,qrSize,qrSize);
    ctx.fillStyle='rgba(255,255,255,.72)';
    ctx.font=`500 ${Math.round(canvas.width*.014)}px "Noto Sans SC", sans-serif`;
    ctx.textAlign='center';
    ctx.fillText('扫码参加测试',qrX+qrSize/2,qrY+qrSize+pad*.32);
    ctx.textAlign='left';
  }catch(error){}
  ctx.fillStyle='rgba(255,255,255,.58)';
  ctx.font=`500 ${Math.round(canvas.width*.014)}px "Noto Sans SC", sans-serif`;
  ctx.fillText('DBTI 梦脑类型测试',pad*1.7,panelY+panelH-pad*.55);
  const blob=await new Promise(resolve=>canvas.toBlob(resolve,'image/jpeg',.92));
  if(!blob)throw new Error('Result card generation failed');
  return blob;
}
async function openImageShareSheet(blob,r){
  const file=new File([blob],`DBTI-${r.code}-梦境结果.jpg`,{type:'image/jpeg'});
  const canShareImage=typeof navigator.share==='function' && (typeof navigator.canShare!=='function' || navigator.canShare({files:[file]}));
  if(!canShareImage)return false;
  try{await navigator.share({files:[file]});toast('已打开图片操作面板');return true;}
  catch(error){if(error?.name==='AbortError')return true;return false;}
}
async function shareTextResult(title,text,url){
  if(typeof navigator.share!=='function')return false;
  try{await navigator.share({title,text,url});toast('已打开系统分享');return true;}
  catch(error){if(error?.name==='AbortError')return 'cancelled';return false;}
}
async function copyResultLink(text,url){
  try{await navigator.clipboard.writeText(`${text}\n${url}`);toast('结果链接已复制，可直接粘贴分享');return true;}
  catch(error){window.prompt('请复制结果链接',url);return false;}
}
async function share(){
  const r=state.result;
  if(!r)return;
  const t=TYPES[r.code];
  const url=getShareUrl();
  const text=`我的 DBTI 是 ${r.code}｜${t.shareName}\n${t.shareLine}\n核心配方：${r.topFactors.map(f=>`${f.code} ${TYPES[f.code].factorName} ${f.percent}%`).join(' / ')}`;
  const cardPath=RESULT_CARD_IMAGES[r.code];
  if(cardPath){
    try{
      const blob=await buildResultCardBlob();
      if(await openImageShareSheet(blob,r))return;
      if(navigator.clipboard?.write && window.ClipboardItem){
        try{await navigator.clipboard.write([new ClipboardItem({'image/jpeg':blob})]);toast('结果卡图片已复制，可直接粘贴分享');return;}catch(error){}
      }
      downloadBlob(blob,`DBTI-${r.code}-梦境结果.jpg`);
      toast('系统不支持图片面板，结果卡已保存');
      return;
    }catch(error){toast('结果卡生成失败，请重试');return;}
  }
  const textShare=await shareTextResult('我的 DBTI 结果',text,url);
  if(textShare)return;
  await copyResultLink(text,url);
}
async function downloadCard(){
  const r=state.result;
  if(!RESULT_CARD_IMAGES[r?.code]){toast('当前类型暂未配置结果卡');return;}
  try{const blob=await buildResultCardBlob();if(await openImageShareSheet(blob,r))return;downloadBlob(blob,`DBTI-${r.code}-梦境结果.jpg`);toast('结果卡已保存');}
  catch(error){toast('结果卡生成失败，请重试');}
}
function restoreSharedResult() { const raw=new URLSearchParams(window.location.search).get('answers'); if(!raw || !/^[0-3]{15}$/.test(raw))return; state.answers=[...raw].map(Number); calculate(); renderResult(); showScreen('result'); }
let toastTimer; function toast(message){const el=$('#toast');el.textContent=message;el.classList.add('is-visible');clearTimeout(toastTimer);toastTimer=setTimeout(()=>el.classList.remove('is-visible'),2200);}
document.addEventListener('click',(event)=>{const action=event.target.closest('[data-action]')?.dataset.action; if(!action)return; if(action==='start')start(); if(action==='quit'){if(confirm('确定要退出本次测试吗？当前答案不会保留。'))showScreen('intro');} if(action==='previous'&&state.current>0){state.current--;renderQuestion();} if(action==='next'){if(state.answers[state.current]===null)return;if(state.current<QUESTIONS.length-1){state.current++;renderQuestion();}else finish();} if(action==='details'){const d=$('#detail-section'),open=d.hidden;d.hidden=!open;$('#details-button').textContent=open?'收起完整十项':'查看完整十项';if(open)d.scrollIntoView({behavior:'smooth',block:'start'});} if(action==='download')downloadCard(); if(action==='restart')start(); if(action==='share')share();});
restoreSharedResult();
