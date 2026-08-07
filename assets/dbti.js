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
  ["梦里忽然出现一扇写着“千万别开”的门。你推开以后，门后最可能是什么？", [["丧尸世界。门刚打开我就开始被追着跑，根本来不及问发生了什么。", "NPC", "SOS", 1],["星际世界。脚下没有重力，我飘在飞船和星球之间，连方向都失灵了。", "BUG", "WTF", 1],["一片什么都没有的空白。门里安静得吓人，我会忍不住想弄清它到底算不算一个场景。", "404", "FBI", 1],["还是我自己的家，只是家具和房间都像从很久以前的记忆里搬出来的。", "EXE", "TBC", 1]]],
  ["梦里忽然切换成一场婚礼，站在婚礼主位上的最可能是谁？", [["是我自己。所有人都在等我做决定，但我甚至没看清另一位主角是谁。", "GOD", "NPC", 1],["是我的偶像，或现实中很想见的人，现场气氛直接变成大型心动现场。", "LUV", "WTF", 1],["是前任、旧相识，或者小时候认识的人，像一段旧关系突然被拉回台前。", "EXE", "TBC", 2],["是一对完全不认识的人，甚至可能是猫、机器人或其他非人生物；仪式进行到一半，身份还会突然互换。", "BUG", "FBI", 2]]],
  ["如果你做了一个醒来后还想接着做的梦，你最想把它继续到哪一步？", [["刚刚的场景太浪漫、太甜了，我想回去看看这段关系最后会不会真的发展下去。", "LUV", "404", 2],["马上就要找到关键线索了，我想继续追下去，把整件事的真相拼出来。", "FBI", "BUG", 1],["马上就要暴富了，下一步可能就是领奖、拆迁或中彩票，当然得接着做。", "TBC", "WTF", 1],["我对刚才的结局不满意，想回去重写最后一幕，让故事按我的版本收尾。", "GOD", "EXE", 2]]],
  ["如果梦见自己在参加一场考试，剧情最可能怎么发展？", [["考的是我完全不擅长的科目，题目写不完、时间一直催，整个人又急又害怕。", "SOS", "NPC", 1],["考的根本不是正经知识：比如迪迦奥特曼的种类、鱼为什么只有七秒记忆，题目越离谱越像真的。", "WTF", "BUG", 1],["我好像提前知道所有答案，准备一路背下来冲刺满分，清华北大都已经开始选了。", "GOD", "FBI", 3],["大脑突然一片空白，连考了什么都不记得，醒来只剩下“我好像参加过一场考试”。", "404", "EXE", 2]]],
  ["梦里忽然出现一条路，你觉得路的尽头最可能是什么？", [["一大片草地，山花烂漫，风也刚刚好；这个地方像是专门为我准备的。", "GOD", "TBC", 4],["一片漆黑，怎么走都看不见尽头，像地图还没有加载出来。", "BUG", "404", 3],["一个我很想见到的人站在远处，我会不由自主地朝他或她走过去。", "EXE", "LUV", 3],["很恐怖的东西突然出现在路尽头，我转身就跑，完全不想知道它是什么。", "NPC", "SOS", 2]]],
  ["你通常在哪个瞬间，会突然告诉自己：“这应该是个梦”？", [["我害怕或无法接受眼前发生的一切，情绪冲到顶，才意识到自己可能正在做梦。", "SOS", "NPC", 2],["幸福得不像现实会发生；我认真想了想这份幸福感，反而意识到自己在梦里。", "FBI", "LUV", 2],["从悬崖或很高的地方掉下去，居然没有摔死，甚至还能继续走。", "BUG", "GOD", 4],["事情的发展实在太奇怪：人物、地点、时间全接不上，醒来后也拼不回完整过程。", "WTF", "404", 2]]],
  ["如果你的梦被拍成一集短剧，它最像哪一种类型？", [["爱情片：见面、暧昧、错过、复合，一集之内把感情线走完。", "LUV", "GOD", 3],["悬疑片：到处都是线索和伏笔，我醒来后还想把真相推理出来。", "FBI", "TBC", 3],["家庭伦理片：熟悉的家人、旧关系和没说完的话轮番登场，情绪比剧情还复杂。", "EXE", "SOS", 4],["抽象荒诞片：场景说换就换、规则说坏就坏，整部片像一个持续报错的系统。", "WTF", "BUG", 3]]],
  ["如果梦见小时候，你觉得最可能发生什么？", [["和小时候的朋友一起无忧无虑地玩，像那段时间根本没有结束。", "TBC", "EXE", 2],["因为没考好被爸爸妈妈骂，甚至挨揍；我想解释，却一直没有机会开口。", "NPC", "SOS", 3],["向小时候喜欢的人表白，或者突然发现对方也喜欢我，青春偶像剧直接开演。", "LUV", "GOD", 4],["回到记忆里很熟悉的地方，沿着旧路走一遍，却发现细节已经和记忆对不上了。", "404", "FBI", 3]]],
  ["你觉得自己为什么会做梦？", [["白天经历了很多事，睡前脑子还停不下来，梦里就继续把这些线索翻出来。", "FBI", "EXE", 4],["最近有些压力、焦虑，或者一直惦记着一件事、一个人，睡着后它还在反复提醒我。", "SOS", "LUV", 3],["刚看完电影、电视剧，或者和人聊了很久，梦里就顺手把这些内容重新剪在一起。", "TBC", "WTF", 3],["没什么特别原因，但一睡着就很容易进入一个又一个场景，像被自动传送进去，醒来又很难记全。", "NPC", "404", 4]]],
  ["醒来后，你最想说的一句话是什么？", [["WTF，这都是什么东西啊？", "WTF", "BUG", 4],["再让我梦一会儿，刚才那段真的还没结束。", "TBC", "LUV", 4],["醒来之后就完全忘记了……刚才到底梦见什么来着？", "404", "NPC", 4],["心有余悸，这件事情一定不能在现实里发生。", "SOS", "GOD", 4]]]
].map((q, i) => ({ id:`Q${String(i+1).padStart(2,'0')}`, text:q[0], options:q[1].map((o,j)=>({id:`Q${String(i+1).padStart(2,'0')}-${String.fromCharCode(65+j)}`, label:String.fromCharCode(65+j), text:o[0], primary:o[1], related:o[2], tieRank:o[3]})) }));
const state = { current:0, answers:Array(QUESTIONS.length).fill(null), result:null };
const $ = (s) => document.querySelector(s);
const screens = [...document.querySelectorAll('[data-screen]')];
function showScreen(name) { screens.forEach(s => { const active=s.dataset.screen===name; s.hidden=!active; s.classList.toggle('is-active',active); }); window.scrollTo({top:0, behavior:'smooth'}); }
function renderQuestion() { const q=QUESTIONS[state.current]; $('#quiz-count').textContent=`第 ${state.current+1} / ${QUESTIONS.length} 题`; $('#question-index').textContent=`QUESTION ${String(state.current+1).padStart(2,'0')}`; $('#question-title').textContent=q.text; $('#progress-fill').style.width=`${((state.current+1)/QUESTIONS.length)*100}%`; $('#previous-button').disabled=state.current===0; $('#previous-button').style.opacity=state.current===0?'.35':'1'; const list=$('#option-list'); list.innerHTML=''; q.options.forEach((o,i)=>{ const b=document.createElement('button'); b.type='button'; b.className='option'; b.setAttribute('role','radio'); b.setAttribute('aria-checked',String(state.answers[state.current]===i)); b.innerHTML=`<span class="option-label">${o.label}</span><span class="option-text">${o.text}</span>`; if(state.answers[state.current]===i)b.classList.add('is-selected'); b.addEventListener('click',()=>{state.answers[state.current]=i; renderQuestion();}); list.appendChild(b); }); $('#next-button').disabled=state.answers[state.current]===null; $('#next-button').innerHTML=state.current===QUESTIONS.length-1?'生成我的结果 <span aria-hidden="true">↗</span>':'确认并继续 <span aria-hidden="true">↗</span>'; }
function calculate() { const scores=Object.fromEntries(CODES.map(c=>[c,0])); const hits=Object.fromEntries(CODES.map(c=>[c,0])); const masks=Object.fromEntries(CODES.map(c=>[c,0])); state.answers.forEach((index,qi)=>{ const o=QUESTIONS[qi].options[index]; scores[o.primary]+=2; scores[o.related]+=1; hits[o.primary]++; masks[o.primary] |= 1 << (o.tieRank-1); }); const ordered=[...CODES].sort((a,b)=>scores[b]-scores[a] || hits[b]-hits[a] || masks[b]-masks[a] || TYPES[b].priority-TYPES[a].priority); const code=ordered[0]; const top=[...CODES].sort((a,b)=>scores[b]-scores[a] || TYPES[b].priority-TYPES[a].priority).slice(0,4); const total=top.reduce((sum,c)=>sum+scores[c],0); const exact=top.map(c=>({code:c,raw:scores[c]/total*100})); const values=exact.map(x=>Math.floor(x.raw)); let remainder=100-values.reduce((a,b)=>a+b,0); [...exact].sort((a,b)=>(b.raw-Math.floor(b.raw))-(a.raw-Math.floor(a.raw))).forEach(x=>{if(remainder>0){values[top.indexOf(x.code)]++;remainder--;}}); const topFactors=top.map((c,i)=>({code:c,percent:values[i],score:scores[c]})); state.result={code,scores,hits,masks,topFactors}; return state.result; }
function renderResult() { const r=state.result; const t=TYPES[r.code]; const cardPath=RESULT_CARD_IMAGES[r.code]; $('#result-code').textContent=r.code; $('#result-title').textContent=t.shareName; $('#result-full-name').textContent=t.fullName; $('#result-description').textContent=t.description; $('#result-share-line').textContent=t.shareLine; $('#result-date').textContent=new Date().toLocaleDateString('zh-CN',{year:'numeric',month:'2-digit',day:'2-digit'}).replaceAll('/','.'); const shareCard=$('#result-share-card'); const hero=$('#result-hero'); const download=$('#download-button'); const shareButton=$('#share-button'); if(cardPath){ shareCard.hidden=false; $('#result-card-image').src=cardPath; $('#result-card-image').alt=`${r.code} ${t.fullName} DBTI 梦境结果卡`; $('#result-art-title').textContent=`${r.code}｜${t.shareName}`; $('#result-card-line').textContent=t.shareLine; $('#card-factor-list').innerHTML=r.topFactors.map(f=>`<span><b>${f.code}</b> ${TYPES[f.code].factorName} ${f.percent}%</span>`).join(''); hero.hidden=true; download.hidden=true; shareButton.hidden=true; } else { shareCard.hidden=true; hero.hidden=false; download.hidden=true; shareButton.hidden=false; } const fl=$('#factor-list'); fl.innerHTML=r.topFactors.map(f=>`<div class="factor-row"><div class="factor-meta"><span><strong>${f.code}</strong> ${TYPES[f.code].factorName}</span><strong>${f.percent}%</strong></div><div class="factor-bar"><span style="width:${f.percent}%"></span></div></div>`).join(''); $('#formula-summary').textContent=`你的梦主要由${TYPES[r.topFactors[0].code].factorName}构成，加入${TYPES[r.topFactors[1].code].factorName}，偶尔${TYPES[r.topFactors[2].code].factorName}，并随机触发${TYPES[r.topFactors[3].code].factorName}。`; $('#detail-list').innerHTML=[...CODES].sort((a,b)=>r.scores[b]-r.scores[a] || TYPES[b].priority-TYPES[a].priority).map(c=>`<div class="detail-row"><span class="detail-label"><strong>${c}</strong> ${TYPES[c].factorName}</span><div class="detail-track"><span style="width:${Math.min(100,Math.round(r.scores[c]/12*100))}%"></span></div><span class="detail-value">${Math.round(r.scores[c]/12*100)}%</span></div>`).join(''); $('#detail-section').hidden=true; $('#details-button').textContent='查看完整十项'; }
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
function restoreSharedResult() { const raw=new URLSearchParams(window.location.search).get('answers'); if(!raw || !new RegExp('^[0-3]{' + QUESTIONS.length + '}$').test(raw))return; state.answers=[...raw].map(Number); calculate(); renderResult(); showScreen('result'); }
let toastTimer; function toast(message){const el=$('#toast');el.textContent=message;el.classList.add('is-visible');clearTimeout(toastTimer);toastTimer=setTimeout(()=>el.classList.remove('is-visible'),2200);}
document.addEventListener('click',(event)=>{const action=event.target.closest('[data-action]')?.dataset.action; if(!action)return; if(action==='start')start(); if(action==='quit'){if(confirm('确定要退出本次测试吗？当前答案不会保留。'))showScreen('intro');} if(action==='previous'&&state.current>0){state.current--;renderQuestion();} if(action==='next'){if(state.answers[state.current]===null)return;if(state.current<QUESTIONS.length-1){state.current++;renderQuestion();}else finish();} if(action==='details'){const d=$('#detail-section'),open=d.hidden;d.hidden=!open;$('#details-button').textContent=open?'收起完整十项':'查看完整十项';if(open)d.scrollIntoView({behavior:'smooth',block:'start'});} if(action==='download')downloadCard(); if(action==='restart')start(); if(action==='share')share();});
restoreSharedResult();
