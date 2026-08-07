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
  ['如果把一扇写着“千万别开”的门放进你的梦里，推开后你觉得最可能接上哪种剧情？',[['我会先试着把局面改到自己能掌控的方向，哪怕只是临时救场','GOD','SOS',2],['我大概会先跟着事情往前走，边走边猜自己是不是漏了什么','NPC','EXE',5],['我会觉得它像上一段故事的续集，重点是看接下来会不会有感情线','TBC','LUV',6],['只要它够离谱，我可能不会追究原因，先接受这个世界的奇怪规则','WTF','BUG',6]]],
  ['假如你的梦突然切换成一场婚礼，台上站着的会更像哪一种人？',[['熟悉感比新鲜感更强，像是某段旧故事又被接着播放','EXE','TBC',3],['我会先注意自己对那个人有没有感觉，再忍不住寻找其中的暗示','LUV','FBI',6],['我可能先确认自己是不是站在天花板上，然后接受一切继续发生','BUG','WTF',3],['我会本能地紧张起来，努力想起自己到底该说什么','SOS','404',6]]],
  ['如果把一个刚结束的精彩梦境重新按下播放键，你第一反应会是什么？',[['马上抓住能记住的线索，试着把前因后果拼回来','FBI','TBC',6],['只留下某个熟悉的感觉，细节很快就像被清空了','404','EXE',6],['第一反应是想回去改一改，刚才那种不合常理的结尾太浪费了','GOD','WTF',6],['我只记得自己一路被带着走，至于和谁、去哪儿都说不清','NPC','LUV',1]]],
  ['如果把你的梦剪成一条感情线，它更像哪一种走向？',[['像连续剧，每次都在要紧处卡住，还带一点莫名的紧张','TBC','SOS',1],['说不上来是什么，只觉得很奇怪、很有感觉，醒后却未必留得住','WTF','404',1],['总有熟悉的影子回来，而且每次都像藏着一句没解释完的话','EXE','FBI',6],['感情发展得很快，但对象和关系经常不按现实规则走','LUV','BUG',1]]],
  ['假设梦里临时安排了一场完全没准备的考试，剧情通常会往哪边发展？',[['规则会自己变化；我一旦发现漏洞，就想反过来利用它','BUG','GOD',1],['我会一边着急一边被事情推着走，越想赶上越赶不上','SOS','NPC',5],['题目越奇怪我越想弄懂，甚至会怀疑它是不是在暗示什么','FBI','WTF',2],['好像已经重复很多次，但醒来后只剩下模糊的片段','404','TBC',1]]],
  ['如果梦里出现一部没有按钮的电梯，你觉得它会把你带进哪种剧情？',[['我会先试着给它下指令，醒来后可能只记得自己确实做过决定','GOD','404',5],['熟悉的感觉会突然冒出来，但整个设定又离谱得像认错了世界','EXE','WTF',1],['每一次变化都像在改写关系，时间和心情一起变得不太稳定','BUG','LUV',2],['我会一边跟着它走，一边默默记录不对劲的地方','FBI','NPC',1]]],
  ['假如梦里突然响起一通神秘电话，你觉得对方最可能说什么？',[['我会先照着对方的话做，同时努力找出这通电话背后的线索','NPC','FBI',3],['我会把它当成感情线的提示，等它把下一段故事说出来','LUV','TBC',4],['我会先紧张起来，尤其担心某段过去突然被翻出来','SOS','EXE',1],['内容可以很离谱，但醒来后可能只剩下一个声音或情绪','404','WTF',3]]],
  ['如果给你的梦搭一栋房子，它通常会长成什么样？',[['总有一部分在重复，像故事没结束，房间却先坏掉了','TBC','BUG',4],['空间怎么变都不奇怪，甚至可以顺便安排一段浪漫剧情','WTF','LUV',3],['我会先把最尴尬或最危险的部分删掉，尽量让自己重新掌控','GOD','SOS',4],['它通常带着熟悉感，但我好像总要替某些人完成任务','EXE','NPC',4]]],
  ['如果你在梦里察觉到“哪里不太对劲”，最可能先出现哪个信号？',[['同一件事反复发生，但每次又多出一点新变化','BUG','TBC',5],['某个细节过于具体，让我觉得背后一定有来历','FBI','EXE',5],['周围的一切都很认真，只有我不知道为什么会被卷进来','NPC','WTF',2],['突然对某个人产生很强烈的感觉，于是我想把这条线继续下去','LUV','GOD',5]]],
  ['假如把你最近或想象中的梦剪成15秒预告片，它会是什么风格？',[['先经历一场公开失控，然后努力把场面救回来','SOS','GOD',2],['像一段没看清脸的浪漫片段，醒来只剩一句“好像很心动”','404','LUV',5],['有开头、有任务、有悬念，但主角一直被故事推着走','TBC','NPC',3],['画面不断换台，熟悉的人和陌生的设定硬是同框出现','WTF','EXE',5]]],
  ['假如梦境管理员允许你修改一个愿望，你最想先改动哪一件事？',[['把一个重要的瞬间重来一次，让我自己决定怎么收尾','GOD','EXE',1],['让某种心动多停留一会儿，哪怕醒来后只能记住感觉','LUV','404',2],['先查清楚大家为什么看着我，以及这个愿望有没有隐藏条件','FBI','SOS',3],['试试把时间、重力或规则调成另一种版本','WTF','BUG',2]]],
  ['如果把校园场景放进你的梦里，你觉得最可能发生什么？',[['我会先被事情追着跑，直到某个瞬间突然想起自己也许能改变规则','NPC','GOD',4],['我会注意那些重复、错位的细节，忍不住测试它到底有没有规律','BUG','FBI',4],['情绪很强烈，但醒来后可能只剩下“好丢人”或“好着急”的感觉','404','SOS',2],['某种熟悉感把人带了回来，故事又很自然地偏向了感情线','EXE','LUV',2]]],
  ['假如你被梦推上舞台、台下坐满观众，接下来剧情会怎么走？',[['我会觉得这一段应该有结局，但真正醒来时偏偏想不起它','TBC','404',2],['越想表现好越容易出错，最后只能反复处理同一个尴尬瞬间','SOS','BUG',4],['我会先找出提示，再试着把整个场面改成自己想要的样子','GOD','FBI',3],['我会怀疑自己被安排进了一条感情线，只能先顺着剧情走','LUV','NPC',3]]],
  ['假设你的梦每天都会生成一份故障报告，最常见的报错会是什么？',[['隐藏规律一出现，我就想把它研究明白，再试着利用它','FBI','GOD',4],['最离谱的事情偏偏要我当众完成，而且我还会莫名紧张','WTF','SOS',4],['系统自动把我带到下一步，像永远没有退出键','NPC','TBC',6],['时间、身份和记忆一起变得不稳定，最后连报错内容都留不住','BUG','404',6]]],
  ['如果醒来后要给刚才的梦配一句话，你最可能说什么？',[['我刚才好像掌握了什么，但越想回忆越抓不住','404','GOD',4],['怎么会有这么熟悉又不合理的组合，像现实人物被重新拼过','EXE','BUG',5],['这件事应该还有后续，而且某个细节肯定值得回头看','TBC','FBI',5],['还好只是梦，我明明一直在赶路，最后还是没赶上','SOS','NPC',3]]]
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
  const blob=await new Promise(resolve=>canvas.toBlob(resolve,'image/png'));
  if(!blob)throw new Error('Result card generation failed');
  return blob;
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
      const file=new File([blob],`DBTI-${r.code}-分享卡.png`,{type:'image/png'});
      const canShareImage=typeof navigator.share==='function' && (typeof navigator.canShare!=='function' || navigator.canShare({files:[file]}));
      if(canShareImage){
        try{await navigator.share({title:'我的 DBTI 结果卡',text,url,files:[file]});toast('已打开图片分享');return;}catch(error){if(error?.name==='AbortError')return;}
      }
      const textShare=await shareTextResult('我的 DBTI 结果',text,url);
      if(textShare)return;
      if(navigator.clipboard?.write && window.ClipboardItem){
        try{await navigator.clipboard.write([new ClipboardItem({'image/png':blob})]);toast('结果卡图片已复制，可直接粘贴分享');return;}catch(error){}
      }
      downloadBlob(blob,`DBTI-${r.code}-分享卡.png`);
      const copied=await copyResultLink(text,url);
      toast(copied?'结果卡已保存，结果链接也已复制':'分享受限，已保存结果卡图片');
      return;
    }catch(error){const textShare=await shareTextResult('我的 DBTI 结果',text,url);if(textShare)return;await copyResultLink(text,url);return;}
  }
  const textShare=await shareTextResult('我的 DBTI 结果',text,url);
  if(textShare)return;
  await copyResultLink(text,url);
}
async function downloadCard(){
  const r=state.result;
  if(!RESULT_CARD_IMAGES[r?.code]){toast('当前类型暂未配置结果卡');return;}
  try{const blob=await buildResultCardBlob();downloadBlob(blob,`DBTI-${r.code}-结果卡.png`);toast('带人格图和配方的结果卡已保存');}
  catch(error){toast('结果卡生成失败，请重试');}
}
function restoreSharedResult() { const raw=new URLSearchParams(window.location.search).get('answers'); if(!raw || !/^[0-3]{15}$/.test(raw))return; state.answers=[...raw].map(Number); calculate(); renderResult(); showScreen('result'); }
let toastTimer; function toast(message){const el=$('#toast');el.textContent=message;el.classList.add('is-visible');clearTimeout(toastTimer);toastTimer=setTimeout(()=>el.classList.remove('is-visible'),2200);}
document.addEventListener('click',(event)=>{const action=event.target.closest('[data-action]')?.dataset.action; if(!action)return; if(action==='start')start(); if(action==='quit'){if(confirm('确定要退出本次测试吗？当前答案不会保留。'))showScreen('intro');} if(action==='previous'&&state.current>0){state.current--;renderQuestion();} if(action==='next'){if(state.answers[state.current]===null)return;if(state.current<QUESTIONS.length-1){state.current++;renderQuestion();}else finish();} if(action==='details'){const d=$('#detail-section'),open=d.hidden;d.hidden=!open;$('#details-button').textContent=open?'收起完整十项':'查看完整十项';if(open)d.scrollIntoView({behavior:'smooth',block:'start'});} if(action==='download')downloadCard(); if(action==='restart')start(); if(action==='share')share();});
restoreSharedResult();
