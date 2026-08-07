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
  ['梦里出现一扇写着“千万别开”的门。推开以后是？',[['一场没准备的演讲，我立刻把现场改成了海边','GOD','SOS',2],['旧同学拽着我说“要迟到了”，然后一起狂奔','NPC','EXE',5],['昨晚没演完的恋爱剧情，今天自动续播','TBC','LUV',6],['倒着走的办公室，墙上的钟正在互相吵架','WTF','BUG',6]]],
  ['你突然发现自己正在参加婚礼，台上站着的是？',[['很久没联系的人，而且这似乎已经不是第一集了','EXE','TBC',3],['一个看不清脸但很心动的人，还说了一串神秘数字','LUV','FBI',6],['每眨一次眼结婚对象就换一个，婚礼还办在天花板上','BUG','WTF',3],['不知道和谁结婚，只知道所有人都在等我发言','SOS','404',6]]],
  ['刚从一个特别精彩的梦里醒来，你会？',[['立刻记录剧情和伏笔，等下一集验证','FBI','TBC',6],['只记得某个旧人出现过，其他全部消失','404','EXE',6],['赶紧闭眼回去，顺便把刚才的离谱结局改掉','GOD','WTF',6],['只记得自己被恋爱剧情拖着跑，连对象是谁都不知道','NPC','LUV',1]]],
  ['你的梦里最常出现哪种感情线？',[['剧情连载了好几集，但每集我都在关键时刻出丑','TBC','SOS',1],['和一个无法描述的东西感情很好，醒来却忘了它是什么','WTF','404',1],['很久没见的人突然回来，还留下一句值得调查的话','EXE','FBI',6],['恋爱谈得很认真，但对方的年龄、身份和脸一直在变','LUV','BUG',1]]],
  ['梦见考试没复习，接下来通常会怎样？',[['试卷无限刷新，我研究出规律后开始修改答案','BUG','GOD',1],['一直赶考、一直迟到，考场还在不断后退','SOS','NPC',5],['题目是“证明冰箱为什么不快乐”，醒来后我还真想分析','FBI','WTF',2],['感觉这场考试已经考了好几集，但醒来全忘了','404','TBC',1]]],
  ['梦里乘坐一部没有按钮的电梯，最可能发生什么？',[['我发现自己在做梦，于是直接命令它去顶楼，醒来却忘了顶楼有什么','GOD','404',5],['小学同学告诉我这不是电梯，是一艘正在下沉的潜艇','EXE','WTF',1],['每到一层时间就改变一次，我和同一个人的关系也跟着变化','BUG','LUV',2],['电梯不让我出去，我一边逃一边记住每个异常楼层','FBI','NPC',1]]],
  ['梦里接到一通神秘电话，对方说？',[['“现在开始跑，不要问为什么。”我只能边跑边破解线索','NPC','FBI',3],['“下一集再见。”然后我们的恋爱剧情戛然而止','LUV','TBC',4],['“你的旧同学都在群里等你解释。”我当场开始冒汗','SOS','EXE',1],['内容离谱到无法复述，醒来只记得铃声','404','WTF',3]]],
  ['梦里的房子通常是什么样？',[['每次都能回去，剧情还在继续，但房间会不断循环','TBC','BUG',4],['冰箱通向月球约会现场，而我完全没觉得奇怪','WTF','LUV',3],['眼看就要在所有人面前出丑，我直接删除了整个房间','GOD','SOS',4],['总是以前住过的地方，还有旧人催我完成某项任务','EXE','NPC',4]]],
  ['你一般因为什么意识到“这个梦不太对劲”？',[['同一分钟已经重复五次，但剧情居然还在往前走','BUG','TBC',5],['某个旧人留下了过于具体的线索，明显值得调查','FBI','EXE',5],['我被一群会唱歌的办公用品追了三条街','NPC','WTF',2],['我突然爱上了一个人，于是决定亲自把约会继续下去','LUV','GOD',5]]],
  ['如果把昨晚的梦剪成15秒预告片，它会是？',[['当众出丑后试图修改现场，但所有人还是看见了','SOS','GOD',2],['全程黑屏，只剩一句“我刚才好像谈恋爱了”','404','LUV',5],['有完整任务线，但主角全程被剧情拖着走','TBC','NPC',3],['一群多年没见的人在海底公司召开家庭会议','WTF','EXE',5]]],
  ['梦境管理员说：“今晚可以满足一个愿望。”你会？',[['回到某个旧场景，把没说完的话重新说一次','GOD','EXE',1],['让心动对象留下来，哪怕醒来后会忘记对方的脸','LUV','404',2],['调查为什么全场都盯着我，以及我为什么没穿鞋','FBI','SOS',3],['让时间倒着走、重力横着来，看看系统还能撑多久','WTF','BUG',2]]],
  ['梦里回到学校，你最可能经历什么？',[['被老师追了五层楼，最后发现自己其实可以飞','NPC','GOD',4],['下课铃每隔十秒响一次，于是我开始测试循环规律','BUG','FBI',4],['醒来什么都忘了，只剩下一种“刚才好丢人”的感觉','404','SOS',2],['和以前的同学重逢，剧情还莫名其妙变成了恋爱线','EXE','LUV',2]]],
  ['你突然被推上舞台，台下坐满了人。接下来？',[['我知道这是大结局，但醒来后偏偏想不起结局','TBC','404',2],['提词器不断报错，我只能重复表演同一段社死现场','SOS','BUG',4],['我发现提词器里藏着暗号，于是直接改了整场演出','GOD','FBI',3],['原来这是恋爱综艺，我被节目组强行安排约会','LUV','NPC',3]]],
  ['如果你的梦每天生成一份故障报告，最常出现的是？',[['用户发现隐藏规则后，开始主动利用系统漏洞','FBI','GOD',4],['用户正在给办公椅发表获奖感言，并且非常紧张','WTF','SOS',4],['自动播放无法关闭，用户被迫进入下一集','NPC','TBC',6],['时间与身份系统同时崩溃，部分记忆无法恢复','BUG','404',6]]],
  ['梦醒以后，你最可能说哪句话？',[['“我刚才好像有超能力，但具体做了什么来着？”','404','GOD',4],['“为什么小学同学和我现在的领导是同一个人？”','EXE','BUG',5],['“这个故事肯定没完，而且那个数字绝对是线索。”','TBC','FBI',5],['“还好是梦，我跑了一整晚居然还是迟到了。”','SOS','NPC',3]]]
].map((q, i) => ({ id:`Q${String(i+1).padStart(2,'0')}`, text:q[0], options:q[1].map((o,j)=>({id:`Q${String(i+1).padStart(2,'0')}-${String.fromCharCode(65+j)}`, label:String.fromCharCode(65+j), text:o[0], primary:o[1], related:o[2], tieRank:o[3]})) }));

const state = { current:0, answers:Array(QUESTIONS.length).fill(null), result:null };
const $ = (s) => document.querySelector(s);
const screens = [...document.querySelectorAll('[data-screen]')];
function showScreen(name) { screens.forEach(s => { const active=s.dataset.screen===name; s.hidden=!active; s.classList.toggle('is-active',active); }); window.scrollTo({top:0, behavior:'smooth'}); }
function renderQuestion() { const q=QUESTIONS[state.current]; $('#quiz-count').textContent=`第 ${state.current+1} / ${QUESTIONS.length} 题`; $('#question-index').textContent=`QUESTION ${String(state.current+1).padStart(2,'0')}`; $('#question-title').textContent=q.text; $('#progress-fill').style.width=`${((state.current+1)/QUESTIONS.length)*100}%`; $('#previous-button').disabled=state.current===0; $('#previous-button').style.opacity=state.current===0?'.35':'1'; const list=$('#option-list'); list.innerHTML=''; q.options.forEach((o,i)=>{ const b=document.createElement('button'); b.type='button'; b.className='option'; b.setAttribute('role','radio'); b.setAttribute('aria-checked',String(state.answers[state.current]===i)); b.innerHTML=`<span class="option-label">${o.label}</span><span class="option-text">${o.text}</span>`; if(state.answers[state.current]===i)b.classList.add('is-selected'); b.addEventListener('click',()=>{state.answers[state.current]=i; renderQuestion();}); list.appendChild(b); }); $('#next-button').disabled=state.answers[state.current]===null; $('#next-button').innerHTML=state.current===QUESTIONS.length-1?'生成我的结果 <span aria-hidden="true">↗</span>':'确认并继续 <span aria-hidden="true">↗</span>'; }
function calculate() { const scores=Object.fromEntries(CODES.map(c=>[c,0])); const hits=Object.fromEntries(CODES.map(c=>[c,0])); const masks=Object.fromEntries(CODES.map(c=>[c,0])); state.answers.forEach((index,qi)=>{ const o=QUESTIONS[qi].options[index]; scores[o.primary]+=2; scores[o.related]+=1; hits[o.primary]++; masks[o.primary] |= 1 << (o.tieRank-1); }); const ordered=[...CODES].sort((a,b)=>scores[b]-scores[a] || hits[b]-hits[a] || masks[b]-masks[a] || TYPES[b].priority-TYPES[a].priority); const code=ordered[0]; const top=[...CODES].sort((a,b)=>scores[b]-scores[a] || TYPES[b].priority-TYPES[a].priority).slice(0,4); const total=top.reduce((sum,c)=>sum+scores[c],0); const exact=top.map(c=>({code:c,raw:scores[c]/total*100})); const values=exact.map(x=>Math.floor(x.raw)); let remainder=100-values.reduce((a,b)=>a+b,0); [...exact].sort((a,b)=>(b.raw-Math.floor(b.raw))-(a.raw-Math.floor(a.raw))).forEach(x=>{if(remainder>0){values[top.indexOf(x.code)]++;remainder--;}}); const topFactors=top.map((c,i)=>({code:c,percent:values[i],score:scores[c]})); state.result={code,scores,hits,masks,topFactors}; return state.result; }
function renderResult() { const r=state.result; const t=TYPES[r.code]; const cardPath=RESULT_CARD_IMAGES[r.code]; $('#result-code').textContent=r.code; $('#result-title').textContent=t.shareName; $('#result-full-name').textContent=t.fullName; $('#result-description').textContent=t.description; $('#result-share-line').textContent=t.shareLine; $('#result-date').textContent=new Date().toLocaleDateString('zh-CN',{year:'numeric',month:'2-digit',day:'2-digit'}).replaceAll('/','.'); const shareCard=$('#result-share-card'); const hero=$('#result-hero'); const download=$('#download-button'); const shareButton=$('#share-button'); if(cardPath){ shareCard.hidden=false; $('#result-card-image').src=cardPath; $('#result-card-image').alt=`${r.code} ${t.fullName} DBTI 梦境结果卡`; $('#result-art-title').textContent=`${r.code}｜${t.shareName}`; $('#result-card-line').textContent=t.shareLine; $('#card-factor-list').innerHTML=r.topFactors.map(f=>`<span><b>${f.code}</b> ${TYPES[f.code].factorName} ${f.percent}%</span>`).join(''); hero.hidden=true; download.hidden=true; shareButton.hidden=true; } else { shareCard.hidden=true; hero.hidden=false; download.hidden=true; shareButton.hidden=false; } const fl=$('#factor-list'); fl.innerHTML=r.topFactors.map(f=>`<div class="factor-row"><div class="factor-meta"><span><strong>${f.code}</strong> ${TYPES[f.code].factorName}</span><strong>${f.percent}%</strong></div><div class="factor-bar"><span style="width:${f.percent}%"></span></div></div>`).join(''); $('#formula-summary').textContent=`你的梦主要由${TYPES[r.topFactors[0].code].factorName}构成，加入${TYPES[r.topFactors[1].code].factorName}，偶尔${TYPES[r.topFactors[2].code].factorName}，并随机触发${TYPES[r.topFactors[3].code].factorName}。`; $('#detail-list').innerHTML=[...CODES].sort((a,b)=>r.scores[b]-r.scores[a] || TYPES[b].priority-TYPES[a].priority).map(c=>`<div class="detail-row"><span class="detail-label"><strong>${c}</strong> ${TYPES[c].factorName}</span><div class="detail-track"><span style="width:${Math.min(100,Math.round(r.scores[c]/18*100))}%"></span></div><span class="detail-value">${Math.round(r.scores[c]/18*100)}%</span></div>`).join(''); $('#detail-section').hidden=true; $('#details-button').textContent='查看完整十项'; }
function start() { state.current=0; state.answers.fill(null); state.result=null; window.history.replaceState({},'',window.location.pathname); renderQuestion(); showScreen('quiz'); }
function finish() { showScreen('loading'); window.setTimeout(()=>{calculate(); renderResult(); showScreen('result');},850); }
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
      if(typeof navigator.share==='function' && typeof navigator.canShare==='function' && navigator.canShare({files:[file]})){
        try{await navigator.share({title:'我的 DBTI 结果卡',text,url,files:[file]});toast('已打开图片分享');return;}catch(error){if(error?.name==='AbortError')return;}
      }
      if(navigator.clipboard?.write && window.ClipboardItem){
        try{await navigator.clipboard.write([new ClipboardItem({'image/png':blob})]);toast('结果卡图片已复制，可直接粘贴分享');return;}catch(error){}
      }
      downloadBlob(blob,`DBTI-${r.code}-分享卡.png`);
      toast('设备不支持图片分享，结果卡已自动保存');
      return;
    }catch(error){toast('结果卡生成失败，请使用保存卡片');return;}
  }
  if(typeof navigator.share==='function'){try{await navigator.share({title:'我的 DBTI 结果',text,url});return;}catch(error){if(error?.name==='AbortError')return;}}
  try{await navigator.clipboard.writeText(`${text}\n${url}`);toast('结果链接已复制');}catch(error){window.prompt('请复制结果链接',url);}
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
