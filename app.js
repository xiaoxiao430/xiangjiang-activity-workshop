'use strict';
const $ = s => document.querySelector(s);
const $$ = s => [...document.querySelectorAll(s)];
const asset = name => window.offlineFiles?.['assets/'+name] || 'assets/'+name;
const file = name => window.offlineFiles?.['downloads/'+name] || 'downloads/'+name;
const esc = text => String(text).replace(/[&<>"']/g, c=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[c]));
const icon = (name,cls='') => `<svg class="ico ${cls}" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.9" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">${icons[name]||icons.Check}</svg>`;
const pad = n => String(n).padStart(2,'0');
const goBtn = (pg,text,cls='ghost',ic='') => `<button class="${cls}" data-go="${pg}">${ic && icon(ic)}${text}</button>`;
const action = (cmd,text,ic,cls='ghost')=>`<button class="${cls}" data-do="${cmd}">${ic && icon(ic)}${text}</button>`;
const docLink = (i,txt,cls='btn') => `<a class="${cls}" download="${downloads[i][1]}.docx" href="${file(downloads[i][0])}">${icon('Download')}${txt}</a>`;
const vr = id => 'https://www.720yun.com/t/aceju5mwzn5?scene_id='+id+'#scene_id='+id;
const ext = (href,text,cls='link')=> `<a class="${cls}" href="${href}" target="_blank" rel="noopener noreferrer">${text} ${icon('ArrowUpRight')}</a>`;
const photo = (src,caption,extra='')=>`<figure class="photo ${extra}"><img src="${asset(src)}" alt="${caption}"><figcaption>${icon('Camera')}${caption}</figcaption></figure>`;
const label = text=>`<div class="kicker">${text}</div>`;
const takeaway = text=>`<div class="take">${icon('Lightbulb')}<p>${text}</p></div>`;
const rowlist = (rows,extra='')=>`<div class="rows ${extra}">${rows.map(([title,desc],i)=>`<div><em>${pad(i+1)}</em><section><h3>${title}</h3><p>${desc}</p></section></div>`).join('')}</div>`;
const tabs=(id,arr,active)=>`<div class="tabs">${arr.map((t,i)=>`<button data-set="${id}" data-v="${i}" aria-pressed="${i===active}">${t}</button>`).join('')}</div>`;
const emphasis = t => {
 const keywords=['八个问题','四句话','提前写清','学会配合','交给谁','哪一端','突然下雨','直接公布','能公布','换你来设计','第一稿','十项','一份下学期活动方案'];
 const hit=keywords.find(k=>t.includes(k));return hit?t.replace(hit,'<mark>'+hit+'</mark>'):t
};
const heading = (tag,title,aside='')=>`<div class="heading"><div>${label(tag)}<h1>${emphasis(title)}</h1></div>${aside}</div>`;
const sheet = (content,cls='')=>`<article class="sheet ${cls}">${content}</article>`;
const chapter = p=>chapters.findLastIndex(([x])=>p>=x);
const parsePage=()=>Math.min(slides.length,Math.max(1,parseInt(location.hash.slice(1),10)||1));
const dialog=$('#dialog'),stage=$('#stage');
let pg=parsePage(), options={subject:0,focus:1,answer:0,goal:0,weather:0,total:0,score:24};
let draft={title:'',team:'',items:Array(8).fill(''),checks:Array(10).fill(false),comment:''};
const key='xjl-school-activity-v1';
let localSave = true;
try{let stored=JSON.parse(localStorage.getItem(key)); if(stored?.items?.length===8&&stored?.checks?.length===10) draft=stored;}catch(e){localSave=false}
draft={tests:['','',''],reviewer:'',confirmed:false,...draft};
if(!Array.isArray(draft.tests)||draft.tests.length!==3)draft.tests=['','',''];
function save(){try{localStorage.setItem(key,JSON.stringify(draft));localSave=true}catch(e){localSave=false} if($('#status'))$('#status').textContent=localSave?'已保存在本机':'本机存储受限，请导出 Word'}
const svgPlane=`<svg class="plane" viewBox="0 0 290 142" fill="none" aria-hidden="true">
 <path d="M4 115 C58 145 152 135 158 90 C161 46 93 64 116 92 C135 115 187 92 213 58" stroke="currentColor" stroke-width="2.4" stroke-dasharray="6 8" stroke-linecap="round"/>
 <g class="paper-plane" stroke="currentColor" stroke-linejoin="round" stroke-width="3.1"><path d="M184 33 L278 8 L244 76 L224 51 L213 70 L211 46 Z" fill="#e4efff"/><path d="M211 46 L278 8 L224 51 L213 70 Z" fill="currentColor"/><path d="M224 51 L278 8 L244 76 Z" fill="#fff"/></g></svg>`;
const marker=`<svg viewBox="0 0 440 35" preserveAspectRatio="none" class="swipe" aria-hidden="true"><path fill="#ffce38" d="M4 19Q167 -3 402 6L433 11L425 13L438 16L410 18Q256 11 119 22L72 29L77 25L8 31L13 27L1 26Z"/><path fill="none" stroke="#ffce38" stroke-width="3" d="M106 30Q293 8 429 23"/></svg>`;
function cover(){
 return `<article class="cover">
  <div class="cover-img"><img src="${asset('cover.webp')}" alt="身穿香江路校区金黄色校服的同学们在操场讨论活动分工，AI 情境图"><small>AI 情境图</small></div>
  <div class="cover-paper"></div>
  <div class="intro">
   ${label('备课组长 · 教研组长专题培训')}
   <h1>如何写好一份<br><span>学科活动方案${marker}</span></h1>
   <p>用八个要素，写好下学期的第一份活动方案。</p>
   <div class="btns">${goBtn(2,'开始培训'+icon('ArrowRight'),'btn start')}${goBtn(3,'查看思维导图','ghost','Network')}</div>
  </div>
  ${svgPlane}
  <button class="snapshot" data-do="campus" title="打开校园场地图"><img src="${asset('aerial.webp')}" alt="香江路校区航拍图"><span>${icon('MapPin')}香江路校区${icon('ArrowUpRight')}</span></button>
 </article>`
}
function warmup(){
 return sheet(heading('开场 · 回想刚结束的运动会','如果再办一次，你会提前写清什么？',action('campus','校园场地','MapPinned','ghost mini'))+`<div class="split even">
 <div class="warm">${photo('students.webp','香江路校区 · 2021 年体育节实拍')}<blockquote>“各班认真准备，确保运动会顺利进行。”</blockquote></div>
 <div class="ask"><h3>换你来接手，试着回答三个问题。</h3>${[
 ['20 名接力队员，站在哪一端？','给学生看一张分站表。奇数棒到甲端，偶数棒到乙端，各站 10 人。'],
 ['集合前下雨，谁决定出不出发？','由总指挥决定，各班主任收到通知后逐班回执，学生在班内等候。'],
 ['跳绳总数对了，能直接公布吗？','先核对十名队员的原始计数，再由项目主裁和裁判长复核签字。']
 ].map(([q,a],i)=>`<details name="ask"><summary>${pad(i+1)}　${q}${icon('ChevronDown')}</summary><p>${a}</p></details>`).join('')}</div></div>`+takeaway('带着本组下学期想办的一项活动来听。结束时，试着不看材料说出八项，再换个活动用一次。'))
}
let revealed=0;
function mapPage(){
 const recall=pg===9;
 return sheet(heading(recall?'举一反三 · 第一步 · 不看材料':'八大要素 · 思维导图',recall?'八个问题，你能答出哪几项？':'一份方案，记住四句话',recall?action('again','重新遮住','RotateCcw','ghost mini'):goBtn(9,'遮住答案，试着回忆','ghost mini','Eye'))+`
 <div class="mind"><div class="hub">${recall?'先说，再点开核对':'学科活动方案'}</div>
 <div class="branches">${phrases.map((g,i)=>`<section class="branch"><h2>${recall&&(revealed&(3<<i*2))!==(3<<i*2)?['想清方向','安排筹备','走到现场','应变与改进'][i]:g}</h2>
 <div class="leaves">${[i*2,i*2+1].map(n=>`<button data-do="${recall?'reveal':'compare'}" data-id="${n}"><em>${pad(n+1)}</em><span>${recall&&!(revealed&(1<<n))?'<i>点击揭晓</i>':elements[n][0]}<small>${prompts[n]}</small></span>${icon(recall?'Eye':'ChevronRight')}</button>`).join('')}</div></section>`).join('')}</div></div>
 <div class="loop">${icon(recall?'Users':'RefreshCw')}<span>${recall?revealed===255?'合上资料，再说一遍。接下来换一门学科，试着用同样的八项。':'两人轮流说。一人提出问题，另一人说出要素，再用自己的话解释两项之间的关系。':'<b>复盘再回到目的。</b>如果队员跑得快，却说不清怎么交棒，下次就把“交接配合”作为训练重点。'}</span></div>`,'mapPage')
}
function compare(n){
 const r=review[n];
 show(pad(n+1)+'　'+elements[n][0]+' · 写法对照',`<div class="compare"><p>${r.why}</p><h4>常见写法</h4><p>${r.weak}</p><h4>运动会示例</h4><p>${r.better}</p>${takeaway(r.next)}<div class="btns">${n>0?`<button class="link" data-do="compare" data-id="${n-1}">${icon('ArrowLeft')}上一项</button>`:''}<button class="link" data-do="compare" data-id="${(n+1)%8}">${n===7?'回到目的':'下一项'}${icon('ArrowRight')}</button></div></div>`)
}
function pair(n,t){
 return heading('运动会案例　'+pad(2*n+1)+' + '+pad(2*n+2)+'　·　'+phrases[n],t,`<div class="btns">${[2*n,2*n+1].map(j=>`<button class="ghost mini" data-do="compare" data-id="${j}">${elements[j][0]}${icon('ChevronRight')}</button>`).join('')}</div>`)
}
function purpose(){
 return sheet(pair(0,'“学会配合”，怎样才算做到？')+`<div class="split even purpose">
 ${photo('relay-white.webp','迎面接力练习 · AI 情境图')}
 <div class="copy"><h4>目的 · 期待的改变</h4><h2>让学生对同伴负责</h2><p>接力时知道向谁接、交给谁。跳绳时能核对自己的次数，知道它怎样计入集体成绩。</p>
 <div class="goalText"><h4>目标 · 检录时能看见什么</h4><p>${options.goal?'本班两队共 <b>30 人</b>全部核名。至少 <b>27 人</b>第一次就能独立说清自己的交接或计数任务。':'如果只记录班级名次，能看出谁学会了配合吗？'}</p><button class="link" data-set="goal" data-v="${options.goal?0:1}">${options.goal?'收起示例':'看看目标怎么写'}${icon('ArrowRight')}</button></div></div></div>
 <div class="origin">${icon('BookOpen')}<p>第十一届秋季运动会规程列有 20×50 米迎面接力和 10×单人跳绳。以下用某班两队不重叠的 30 人作教学推演。</p>${action('rules','查看规程要点','', 'link')}</div>`)
}
function planning(){
 return sheet(pair(1,'接力队员的名单，交给谁？')+`<div class="split planScene"><div>
 ${rowlist([['班主任 · 定人','10 月 16 日 12 时前交大会报名表。班内另列接力棒次、跳绳次序和集合点。'],['竞赛组 · 定表','赛前核对场次和名单，确认队员没有时间冲突。把分站表交给检录组。'],['检录组 · 定去向','示例场次 09:40 到场，按表点名。缺人或身份不符先核实，确认后分两端带入。']])}</div>
 ${photo('checkin-white.webp','班级检录 · AI 情境图')}</div>`+takeaway('每个节点都追问一句，谁在什么时候，把什么交给下一位？'+action('roles','查看各组分工','Users','link')))
}
let leg=0;
function relayArt(){
 const person=n=>`<i class="${[leg+1,leg+2].includes(n)?'inplay':''}">${n}</i>`;
 return `<div class="relayArt"><div class="trackhead"><b>甲端 · 奇数棒</b><span>50 米</span><b>乙端 · 偶数棒</b></div>
 <div class="field"><div>${Array.from({length:10},(_,i)=>person(i*2+1)).join('')}</div><div class="batonPath ${leg%2?'reverse':''}"><span></span></div><div>${Array.from({length:10},(_,i)=>person(i*2+2)).join('')}</div></div>
 <div class="tracknote">${leg===19?'第 20 棒从乙端跑回甲端，冲线完赛。':'第 '+(leg+1)+' 棒从'+(leg%2?'乙':'甲')+'端出发，跑到'+(leg%2?'甲':'乙')+'端交给第 '+(leg+2)+' 棒。'}</div>
 <div class="relayButtons">${action('firstLeg','重置','RotateCcw','link')}<button class="ghost mini" data-do="prevLeg" ${!leg?'disabled':''}>上一棒</button>${action('nextLeg',leg===19?'再来一次':'下一棒','','btn mini')}</div></div>`
}
function processPage(){
 return sheet(pair(2,'20 个人到了，分别站哪一端？')+`<div class="split relayDemo">${relayArt()}<div class="copy">
 <h4>操作流程 · 站位示例</h4><h2>核名，再分两端</h2><p>检录老师拿名单核对身份、棒次和集合点。奇数棒、偶数棒各 10 人，分别跟引导老师就位。</p>
 <h4>从动作倒推物资</h4><p>要分站，就得有分站表。要交棒，就得在练习前验棒，另留 1 根备用。</p>${action('kit','打开单班物资清单','Package','link')}</div></div>`+takeaway('请试着说出第 7 棒站在哪一端、接谁的棒、交给谁。正式站位和交接方式听从裁判安排。'))
}
function weather(){
 let n=options.weather;
 return sheet(pair(3,'突然下雨，谁来叫停？')+`<div class="split rain"><div>${tabs('weather',['出发前下雨','比赛中下雨'],n)}${rowlist(rainSteps[n])}</div><aside class="rainbox"><div class="rainphoto"><img src="${asset('track.webp')}" alt="香江路校区田径场"><div>${icon('CloudRain')}<b>暂停户外比赛</b></div></div><div class="rainflow">${(n?['裁判叫停','集合清点','回班复点']:['暂停出发','留班核名','另排补赛']).join(icon('ArrowRight'))}</div><div class="bulletin"><h4>${icon('ClipboardCheck')} 赛后怎么改</h4><p>${n?'若回班后才发现少报一人，下次把转场前后人数写在同一张表上，班主任两次核名、两次确认。':'若有一个班漏回通知，下一版就加一列“班主任回执”。联络员逐班核对，没收到就直接联系。'}</p></div></aside></div>`+takeaway('预案让人知道当下怎么做，复盘要留下下一次能检查的改法。'+action('incident','如果有人摔伤','HeartPulse','link')))
}
function scoring(){
 const sum=numbers.reduce((a,b)=>a+b,0);
 return sheet(heading('运动会案例 · 复盘考核','10 人跳绳，合计对了就能公布吗？',docLink(2,'现场记录表','ghost mini'))+`<div class="split even">
 <div class="scoreboard"><h3>10×单人跳绳 <small>模拟计数，单位为次</small></h3><div>${numbers.map((n,i)=>`<span><small>${pad(i+1)} 号</small>${n}</span>`).join('')}</div><footer class="sumline">${options.total?`<b>合计　${sum} 次</b>`:'请两位老师分别加一次。'}<button class="link" data-set="total" data-v="${options.total?0:1}">${options.total?'遮住合计':'揭晓合计'}${icon('Eye')}</button></footer></div>
 <div>${rowlist([['先对原数','逐人核对 10 条计数，再复加一次。合计有差异，回到原始记录。'],['再看签字','示例要求项目主裁和裁判长双签后才公示。更正时保留原数和理由。'],['最后看学生','能否讲清自己的任务？首次独立完成和辅导后完成，分别记录。']])}${action('results','试算班级目标和辅导人数','BarChart3','link')}</div></div>`+takeaway('活动后一周内，选 3 个亮点、2 个问题，只定 1 项优先改进。写下谁来改、何时检查。'))
}
function transferPage(){
 let [name,title]=transfers[options.subject], j=options.focus;
 return sheet(heading('举一反三 · 第二步 · 换个场景','拿走运动会案例，换你来设计',tabs('subject',transfers.map(x=>x[0]),options.subject))+`<div class="split transfer"><div>${photo(transfers[options.subject][2],name+' · '+title)}<h2>${title}</h2><p>${transfers[options.subject][3]}</p></div><div class="transferTest">
 <div class="transferTabs">${elements.map(([k],i)=>`<button data-set="focus" data-v="${i}" aria-pressed="${i===j}">${k}</button>`).join('')}</div>
 <div><h3>${prompts[j]}</h3><p>${options.answer?transfers[options.subject][4][j]:'先用自己学科的语言说一句。请邻组判断，能不能照着做。'}</p><button class="link" data-set="answer" data-v="${options.answer?0:1}">${options.answer?'收起参考':'说完再看参考'}${icon('ArrowRight')}</button></div></div></div>`+takeaway('先试写一个目标、一个开场动作和一条应急预案，再用四句话补齐其余五项。'))
}
function stageResults(){
 show('离目标差几人？还要辅导几人？',`<div class="score"><h4>假设两队 30 人全到，目标是 27 人首次说清</h4><div id="nScore"></div><input aria-label="首次独立说清的人数" type="range" min="0" max="30" value="${options.score}" id="score"><div class="scale"><span>0 人</span><span>目标 27 人</span><span>30 人</span></div><p id="review" aria-live="polite"></p></div><p style="margin-top:1rem">班主任对未说清的同学逐人辅导，检录组另记复核结果。无论班级是否达到目标，都要跟进到个人。</p>`)
 updateScore()
}
function campus(n=0){
 let [where,x,y,src,id,tag,txt]=locations[n];
 show('香江路校区 · 场地推演',`<div class="split location"><div class="aerial"><img src="${asset('aerial.webp')}" alt="香江路校区布局">${locations.map(([name,x,y],i)=>`<button style="left:${x}%;top:${y}%" data-do="place" data-id="${i}" aria-pressed="${n===i}">${icon('MapPin')}${name}</button>`).join('')}</div><section class="place"><img src="${asset(src)}" alt="香江路校区"><h3>${where}<small>${tag}</small></h3><p>${txt}</p>${ext(vr(id),'打开现场全景')}</section></div><p>${ext(vr(113697963),'校区全景')}　图上位置用于讨论，具体分区以现场踏勘为准。</p>`,'campusDialog')
}
function activityDetail(title,rows,foot=''){
 show(title,rowlist(rows)+(foot?takeaway(foot):''),'factDialog')
}

function updateScore(){
 let n=options.score;
 $('#nScore').innerHTML=`<strong>${n}</strong> / 30 人达标 <small>模拟数据</small><div class="dots">${Array.from({length:30},(_,i)=>`<i class="${i<n?'hit':''}"></i>`).join('')}</div>`;
 $('#review').innerHTML=`${n<27?'离目标还差 <b>'+(27-n)+' 人</b>':'已达到班级目标'}，${n===30?'全员达标。':'需辅导 <b>'+(30-n)+' 人</b>。'}`;
}
let timer={mode:0,remaining:900,until:0};
function timerBar(){
 return `<div class="timerbar">${tabs('timer',['填写 15 分钟','互评 5 分钟'],timer.mode)}<div class="clock"><strong data-clock></strong>${action('timer','',timer.until?'Pause':'Play','round toggleTime')}${action('reset','', 'RotateCcw','round resetTime')}</div></div>`
}
function tick(){
 if(timer.until){
 timer.remaining=Math.max(0,Math.ceil((timer.until-Date.now())/1000));
 if(!timer.remaining){timer.until=0;timed();notify(timer.mode?'互评时间到，请把建议写进方案。':'填写时间到，请切换到 5 分钟互评。')}
 }
 $$('[data-clock]').forEach(el=>el.textContent=pad(Math.floor(timer.remaining/60))+':'+pad(timer.remaining%60));
}
function timed(){
 $$('.toggleTime').forEach(el=>{el.innerHTML=icon(timer.until?'Pause':'Play');el.setAttribute('aria-label',timer.until?'暂停计时':'开始计时');el.title=el.ariaLabel});
 $$('.resetTime').forEach(el=>{el.setAttribute('aria-label','重置计时');el.title='重置计时'});
}
function workshop(){
 return sheet(heading('现场演练 · 按备课组分组','写出本组下学期的第一稿',`<div class="btns">${action('share','扫码实操','ScanLine','btn mini')}${docLink(0,'空白模板','ghost mini')}</div>`)+timerBar()+`<div class="split work"><div><h2>${timer.mode?'相邻两组交换方案':'每组先定一件想做的事'}</h2>${timer.mode?rowlist([['前 2 分钟','第一组只讲目标和流程，邻组提一个可能的风险。'],['再用 2 分钟','双方交换角色。说清谁来处理、学生去哪里。'],['最后 1 分钟','记录员写下建议，回到原方案调整。']]):rowlist([['0–3 分钟','锁定学生遇到的困难，写出可测量的目标。'],['3–11 分钟','填分工、排日期、走流程、核物资。'],['11–15 分钟','写两条预案，定评价标准和未达标的跟进办法。']])}</div>
 <div class="draft"><h4>${icon('SquarePen')} 本组方案</h4><h2>${esc(draft.title.trim()||'未命名活动')}</h2><p>已填写 ${progressState().count} / 8 项 · ${localSave?'仅保存在本机':'请及时导出保存'}</p><div class="btns">${action('write',timer.mode?'记录互评':'填写方案','PenLine','btn')}${action('export','导出 Word','Download')}</div></div></div>`)
}
const verifyTests=[
 ['目标能不能判？','请复述人数、时限、成果和质量标准。拿一份边界样例，写下判定及理由。',[1,7]],
 ['换个人能不能带？','让未参加筹备的老师说出开场 5 分钟谁点名、领什么、去哪里。记下试讲结果。',[2,3,4,5]],
 ['计划变了怎么办？','假设下雨或设备故障，写下谁通知、转到哪里、怎样点名、原任务怎样补。',[6,7]]
];
function filled(text){
 const s=String(text||'').trim().replace(/[\s\p{P}\p{S}]/gu,'');
 return !!s&&!/^(待定|待补|待填写|待完善|见上|同上|无|略|暂无|未填|未完成|待确认|todo|tbd|test)$/i.test(s);
}
function readyItem(i){return filled(draft.items[i])&&draft.items.indexOf(draft.items[i])===i}
function progressState(){
 const count=elements.filter((_,i)=>readyItem(i)).length,checks=draft.checks.filter(Boolean).length;
 const meta=filled(draft.title)&&filled(draft.team);
 const complete=meta&&count===8&&checks===10&&filled(draft.comment);
 const signed=complete&&filled(draft.reviewer)&&draft.tests.every(filled)&&draft.confirmed;
 return {count,checks,meta,complete,signed,status:signed?'组长已确认':complete?'待组长验收':'草稿'};
}
function checklist(){
 const {count,checks}=progressState();
 return sheet(heading('本组自查 · 点击项目对照原文','十项都能在方案里找到吗？',`<div class="countBig"><b>${checks}</b> / 10</div>`)+`<div class="checks">${questions.map((q,i)=>`<button class="testrow" aria-pressed="${draft.checks[i]}" data-do="inspect" data-id="${i}">${icon(draft.checks[i]?'CheckCircle2':'CircleDashed')}<em>${pad(i+1)}</em><span>${q}</span>${icon('ChevronRight')}</button>`).join('')}</div>
 <div class="checkFoot"><span>${count!==8?'八要素还缺 '+(8-count)+' 项，先补齐再核对。':checks===10?'十项已核对，请完成互评和组长验收。':'还有 '+(10-checks)+' 项未核对，请逐项对照本组原文。'}</span><div class="btns">${action('write','修改草稿','PenLine','ghost mini')}${goBtn(13,'课后任务'+icon('ArrowRight'),'btn mini')}</div></div>`)
}
function endPage(){
 const {count,checks,meta,complete,signed}=progressState();
 return sheet(heading('课后实操 · 学科组长负责','每个学科组交一份下学期活动方案',docLink(0,'空白模板','ghost mini'))+`<div class="split finish"><section>${rowlist([
 ['本组选题，写全八项','选一项面向学生的真实活动。1 月 5 日前先报内容和时间，校历确定后补齐人员、日期和场地。'],
 ['邻组试讲，指出一个风险','把方案交给没参与筹备的老师，请他试讲开场 5 分钟。请邻组提一条风险，把建议和修改办法写进互评栏。'],
 ['组长验收，再交教科研处','逐项自查后，组长核验目标、流程和应急预案。未通过的退回修改，复核后提交方案和验收记录。']
 ])}<small>1 月 5 日沿用原培训安排，报送日期以教科研处通知为准。</small></section>
 <section class="handoff"><div><h3>本组进度</h3><b>${count} / 8 项已填</b></div><div class="hGrid">${elements.map(([k],i)=>`<button data-do="locate" data-id="${i}" title="修改${k}">${icon(readyItem(i)?'CheckCircle2':'CircleDashed')}${k}</button>`).join('')}</div><p>${!meta?'请填写活动名称和学科组。':count<8?'点击空缺项，补上本组安排。':checks<10?'已核对 '+checks+' / 10 项，请继续自查。':!filled(draft.comment)?'请补充邻组建议和修改办法。':signed?'组长已确认。导出后按校内渠道提交。':'请组长完成三项验收并确认。'}</p><div class="btns">${action('write','写方案','PenLine','ghost mini')}${goBtn(12,'自查 '+checks+'/10','ghost mini')}${action('verify',signed?'查看验收':'组长验收','ClipboardCheck','btn mini')}</div></section></div>
 <div class="checkFoot"><span>${signed?'已记录组长确认，网页不会自动报送。':'网页检查缺项，内容是否可执行由组长核验。'}</span>${action('export',signed?'导出方案和验收记录':'导出 Word 草稿','Download','link')}</div>`)
}
function locate(i){
 write();
 const field=typeof i==='number'?$('.fields [data-item="'+i+'"]'):$('.fields [data-field="'+i+'"]');
 if(field){field.focus({preventScroll:true});field.scrollIntoView({block:'center'})}
}
function written(indices){
 return indices.map(i=>`<div class="original"><b>${elements[i][0]}</b><p>${esc(draft.items[i].trim()||'尚未填写')}</p></div>`).join('')
}
function inspect(i){
 const links=i<8?[i]:i===8?[2,3]:[7],unfilled=links.find(x=>!readyItem(x));
 let can=unfilled===undefined;
 show('自查 '+pad(i+1)+' / 10',`<h3>${questions[i]}</h3><p class="askTest">${i<8?elements[i][3]:i===8?'请核对相关部门的实际回复。未确认的事项须留待核对。':'请说明留存哪些任务单、学生样例和复盘记录，由谁保管。'}</p>${written(links)}
 ${can?'':'<p class="askTest">这一项缺少独立内容，请补写后再核对。</p>'}
 <div class="btns"><button class="ghost mini" data-do="locate" data-id="${unfilled??links[0]}">${can?'返回修改':'去补写'}</button>${can?`<button data-do="approveItem" data-id="${i}" class="btn mini">${draft.checks[i]?'撤销核对':'已对照原文，确认符合'}</button>`:''}</div>`)
}
function verify(){
 const {count,checks,meta,complete,signed}=progressState();
 if(!complete){
  show('组长验收前，先补齐这些内容',`<div class="pending">
  ${!meta?action('write','补活动名称和学科组','SquarePen','ghost'):''}
  ${elements.map(([k],i)=>readyItem(i)?'':`<button data-do="locate" data-id="${i}">${pad(i+1)}　${k} · ${!filled(draft.items[i])?'待填写':'与其他项重复'}${icon('ChevronRight')}</button>`).join('')}
  ${checks<10?goBtn(12,'继续逐项自查（'+checks+'/10）','link'):''}
  ${!filled(draft.comment)?action('comment','补互评建议和修改办法','NotebookPen','link'):''}</div>`+takeaway('补齐八项、核对十项、记录互评后，组长再检查目标、现场流程和应急预案。'));
  return
 }
 show('组长验收 · 三个现场问题',`<p>${esc(draft.team)} · ${esc(draft.title)}</p><div class="verifyForm">${verifyTests.map(([k,q,links],i)=>`<section><h3>${pad(i+1)}　${k}</h3><details><summary>展开本组原文 ${icon('ChevronDown')}</summary>${written(links)}</details><label>${q}<textarea rows="2" data-test="${i}" placeholder="写下实际试讲或核对结果">${esc(draft.tests[i])}</textarea></label></section>`).join('')}
 <label>复核组长<input data-field="reviewer" value="${esc(draft.reviewer)}" placeholder="填写复核人姓名"></label><p id="verifyStatus" role="alert">${signed?'组长已确认。如有修改，须重新确认。':''}</p></div><div class="btns">${action('write','退回修改','PenLine','ghost mini')}${action('confirmReview','三项通过，确认验收','Check','btn mini')}</div>`,'verifyDialog')
}

const views=[cover,warmup,mapPage,purpose,planning,processPage,weather,scoring,mapPage,transferPage,workshop,checklist,endPage];
function render(fresh=true){
 stage.innerHTML=views[pg-1]();
 if(fresh){stage.scrollTop=0;stage.firstElementChild.classList.add('enter')}
 document.title=slides[pg-1][0]+' · 香江路校区教科研处';
 $('#pageNo').textContent=pad(pg);
 $('#back').disabled=pg===1;
 $('#next').disabled=pg===slides.length;
 $$('#chapters button').forEach((b,i)=>b.setAttribute('aria-current',chapter(pg)===i?'page':'false'));
 $$('#progress button').forEach((b,i)=>{b.classList.toggle('past',i<pg);b.setAttribute('aria-current',i===pg-1?'page':'false')});


 if(pg===11){timed();tick()}
}
function go(p){
 if(dialog.open)dialog.close();
 if(p<1||p>slides.length)return; if(p===9)revealed=0;
 pg=p;try{history.replaceState({},'','#'+pg)}catch(e){location.hash=pg}
 render(); stage.focus({preventScroll:true});
}
function show(title,html,cls=''){
 dialog.className=cls;
 dialog.innerHTML=`<div class="modalTop"><h2 id="modalTitle">${title}</h2><button aria-label="关闭" data-do="close">${icon('X')}</button></div><div class="modalBody">${html}</div>`;
 if(!dialog.open)dialog.showModal();
 dialog.scrollTop=0;
}
function showFiles(){
 show('培训资料',`<div class="shareRow"><p>导图讲义可打印，三份 Word 材料可编辑。</p>${action('share','扫码打开','ScanLine','ghost mini')}</div><div class="files"><a download="八要素导图与写法对照.pdf" href="${file('guide.pdf')}">${icon('Network')}<span>八要素导图与写法对照<small>PDF · 导图、迁移练习、写法对照与赛场示意</small></span>${icon('Download')}</a>${downloads.map(([name,k,v],i)=>`<a download="${k}.docx" href="${file(name)}">${icon('FileText')}<span>${k}<small>${v}</small></span>${icon('Download')}</a>`).join('')}</div>
 <h3>本组草稿</h3><div class="btns">${action('write','继续填写','PenLine','ghost mini')}${action('export','导出本组方案','Download','btn mini')}</div><details class="sources"><summary>参考材料与图片说明 ${icon('ChevronDown')}</summary><p>按原课件与初中德育和教学工作规划会议纪要中的八要素编排。本届运动会项目参考初中部竞赛规程，具体场次为教学示例。封面、接力、检录和器材为 AI 情境图。航拍布局和校服样式来自校方提供的参考图。</p><div>${[['原培训材料','https://4mbm0nbq334g9.doubao.link/app/app_17md8sggpga'],['校园全景',vr(113697963)],['校区实景','https://www.houdeschool.cn/about/show.php?id=90'],['校园环境','https://www.houdeschool.cn/environment/showimg.php?id=22'],['体育节学生实拍','https://www.houdeschool.cn/news/shownews.php?id=452'],['学生伤害事故处理办法','https://www.moe.gov.cn/jyb_xxgk/xxgk/zhengce/guizhang/202112/t20211206_585115.html']].map(([k,url])=>ext(url,k)).join(' ')}</div></details>`)
}
function write(){
 show('本组活动方案',`<div class="draftbar">${timerBar()}</div><div class="fields"><label>活动名称<input data-field="title" value="${esc(draft.title)}" placeholder="给活动起个名字"></label><label>学科组及对象<input data-field="team" value="${esc(draft.team)}" placeholder="例如 七年级语文组 · 30 名学生"></label>${elements.map(([k,q,ic,hint],i)=>`<label>${pad(i+1)}　${k}<textarea data-item="${i}" rows="4" placeholder="${hint}">${esc(draft.items[i])}</textarea></label>`).join('')}<label class="peer">邻组意见与本组修改办法<textarea data-field="comment" rows="2" placeholder="邻组提出的风险，准备怎样调整？">${esc(draft.comment)}</textarea></label></div>
 <div class="editorfoot"><span id="status">${localSave?'仅在本机自动保存':'本机存储受限，请导出 Word'}</span>${action('export','导出 Word','Download','btn mini')}${goBtn(12,'自查'+icon('ArrowRight'),'ghost mini')}</div>`,'editor');
 timed();tick();
 if(timer.mode){$('.peer textarea').focus();$('.peer textarea').scrollIntoView({block:'center'})}
}
let toast;
function notify(s){$('#notice').textContent=s;$('#notice').classList.add('show');clearTimeout(toast);toast=setTimeout(()=>$('#notice').classList.remove('show'),3400)}
const shareTitle = $('meta[property="og:title"]').content;
const shareImage = $('meta[property="og:image"]').content;
const shareUrl = new URL($('link[rel="canonical"]').href);
shareUrl.searchParams.set('share',shareImage.match(/-v(\d+)\.jpg/)?.[1] || '1');
const shareLink = shareUrl.href;
function showShare(){
 const cover = asset(shareImage.split('/').pop());
 show('转发课件',`<div class="shareBox">
   <section class="shareQR"><img src="${asset('share.png')}" alt="香江路校区活动方案培训二维码"><h3>扫码打开课件</h3><p>第 11 页可填写本组方案</p></section>
   <section class="shareTools">
    <img src="${cover}" alt="学科活动方案转发封面">
    <h3>${esc(shareTitle)}</h3>
    <p>转发的是公开课件，不包含本机草稿。</p>
    <div class="btns">${action('copyUrl','复制链接','Copy','btn mini')}${typeof navigator.share==='function'?action('sendUrl','系统分享','Send','ghost mini'):''}</div>
    <div id="copyStatus" role="status" aria-live="polite"></div>
    <div class="shareLinks">${ext(shareLink,'打开课件')}<a href="${cover}" class="link" download="学科活动方案·转发封面.jpg">保存封面 ${icon('Download')}</a></div>
   </section>
 </div>`,'shareDialog')
}
function selectShareUrl(){
 const status=$('#copyStatus');
 if(!status)return;
 status.innerHTML='<label>请选中并复制链接<input type="text" readonly></label>';
 const input=status.querySelector('input');
 input.value=shareLink;input.focus();input.select()
}
async function copyUrl(){
 try {
  await navigator.clipboard.writeText(shareLink);
  if($('#copyStatus'))$('#copyStatus').textContent='课件链接已复制。';
 }catch{selectShareUrl()}
}
async function sendUrl(){
 try{await navigator.share({title:shareTitle,url:shareLink})}
 catch(e){if(e.name!=='AbortError')selectShareUrl()}
}
const actions={
 share:showShare,copyUrl,sendUrl,
 campus:()=>campus(0),place:b=>campus(+b.dataset.id),results:stageResults,
 firstLeg:()=>{leg=0;render(false)},prevLeg:()=>{leg=Math.max(0,leg-1);render(false)},nextLeg:()=>{leg=(leg+1)%20;render(false)},
 roles:()=>activityDetail('运动会分工 · 先找对交接人',[
 ['总指挥与竞赛组','总指挥决定开赛、暂停或改期。竞赛组排赛程、核冲突、通知各班。'],
 ['班主任与检录组','班主任点名带队。检录组核身份、项目和集合点，分站后交给项目裁判。'],
 ['裁判长与记录组','项目主裁确认原始成绩，裁判长复核。记录组汇总、公示、保留更正记录。'],
 ['安全医疗、后勤和宣传','安全医疗组确认救援通道。后勤组验器材、设标识。宣传组提前选好一个协作细节，按授权记录。']],'定稿时每项任务补上姓名、替补和完成时间。'),
 kit:()=>show('单班练习包 · 示例',photo('sports-kit.webp','器材示意 · AI 情境图','miniPic')+rowlist([['班级练习','2 根接力棒，含 1 根备用。12 根绳，含 2 根备用。另备 2 块计时表、4 个锥桶、2 块夹板。'],['赛前与赛后','后勤组按同时进行的场次算全校总量。借用登记、赛前试用、赛后逐件归还。单班示例印表 10 张，按每张 0.2 元共 2 元。']])+docLink(2,'下载记录表','link')),
 rules:()=>activityDetail('第十一届秋季运动会 · 规程要点',[
 ['赛期和项目','规程暂定 2026 年 10 月 21 至 23 日在校田径场举行。七、八年级 21 至 22 日，九年级 23 日。按年级和班级组织。'],
 ['报名和资格','10 月 16 日 12 时前交电子表，每人限报 2 个单项。每班每项径赛限 3 人、田赛限 2 人，每个集体项目限 1 队。号码由大会统编。'],
 ['比赛和积分','20×50 米迎面接力、10×单人跳绳等集体项目按规程一次决赛、双倍计分。单人跳绳累计 10 人次数。不得穿钉鞋。'],
 ['教学演示','30 人样本、27 人目标、场次时刻和双签办法用于练习。详细项目、积分、异常处理可见资料中的参考方案。']],'实际执行以最终秩序册和大会通知为准。'),
 incident:()=>activityDetail('学生摔伤 · 分工推演',[['现场裁判','立即叫停相关比赛，组织及时救助，联系校医。情况紧急或伤情不明时立即拨打 120，安排人员指引救援。'],['班主任与安全组','看护其他学生，留出救援通道，清点人数。按校内预案上报，及时通知监护人。'],['竞赛组与记录组','记录中止时刻和处置经过。安全条件未确认前不恢复比赛。']], '实际执行服从校内应急预案和专业人员指引。'),

 verify,comment:()=>locate('comment'),locate:b=>locate(+b.dataset.id),inspect:b=>inspect(+b.dataset.id),
 approveItem:b=>{const i=+b.dataset.id;draft.checks[i]=!draft.checks[i];draft.confirmed=false;save();dialog.close();render(false);if(draft.checks[i]&&i<9&&!draft.checks[i+1]&&(i<7?readyItem(i+1):elements.every((_,j)=>readyItem(j))))inspect(i+1)},
 confirmReview:()=>{
 const invalid=draft.tests.findIndex(t=>!filled(t));
 if(invalid>=0||!filled(draft.reviewer)||new Set(draft.tests.map(s=>s.trim())).size<3){
 $('#verifyStatus').textContent='请分别记录三次核验的结果，并填写复核人。';
 if(invalid>=0)$('[data-test="'+invalid+'"]').focus();else if(!filled(draft.reviewer))$('[data-field="reviewer"]').focus();
 return
 }
 draft.confirmed=true;save();dialog.close();render(false);notify('组长已确认，请导出方案和验收记录。')
 },
 again:()=>{revealed=0;render(false)},compare:b=>compare(+b.dataset.id),
 reveal:btn=>{revealed^=1<<+btn.dataset.id;let y=stage.scrollTop;render(false);stage.scrollTop=y},
 next:()=>go(pg+1),prev:()=>go(pg-1),close:()=>dialog.close(),files:showFiles,write,
 menu:()=>show('课程目录',`<div class="directory">${chapters.map(([p,title],i)=>`<section><h3>${title}</h3>${slides.slice(p-1,(chapters[i+1]?.[0]||slides.length+1)-1).map(([t],j)=>goBtn(p+j,'<em>'+pad(p+j)+'</em>'+t,p+j===pg?'current':'')).join('')}</section>`).join('')}</div><small>使用 ← → 翻页，F 切换全屏，按 Esc 关闭弹窗。</small>`,'toc'),
 notes:()=>show('讲解提示 · '+pad(pg),`<h3>${slides[pg-1][0]}</h3><div class="notes">${slides[pg-1].slice(1).map(s=>`<p>${s}</p>`).join('')}</div>${action('close','继续演示','Play','btn mini')}`),
 full:async()=>{try{if(document.fullscreenElement)await document.exitFullscreen();else if(document.documentElement.requestFullscreen)await document.documentElement.requestFullscreen();else document.body.classList.toggle('expanded')}catch(e){document.body.classList.toggle('expanded')}},
 timer:()=>{if(timer.until){tick();timer.until=0}else{if(!timer.remaining)timer.remaining=timer.mode?300:900;timer.until=Date.now()+timer.remaining*1000}timed();tick()},
 reset:()=>{timer.until=0;timer.remaining=timer.mode?300:900;timed();tick()},
 export:()=>{try{const state=progressState();window.exportDraft({...draft,questions,status:state.status,count:state.count,verifyTests});notify('已导出'+state.status+' · 请查看浏览器下载。')}catch(e){notify('导出失败，请保留本页并下载空白模板。')}}
};
document.addEventListener('click',e=>{
 const btn=e.target.closest('button'); if(!btn){if(e.target===dialog){let r=dialog.getBoundingClientRect();if(e.clientX<r.left||e.clientX>r.right||e.clientY<r.top||e.clientY>r.bottom)dialog.close()}return}
 const {go:p,do:cmd,set,v}=btn.dataset;
 if(p)return go(+p);
 if(cmd)return actions[cmd]?.(btn);
 if(set==='timer'){
 if(timer.mode===+v)return;
 timer.mode=+v;actions.reset();
 if(pg===11)render(false);
 if(dialog.open)write();
 return;
 }
 if(set==='focus'||set==='subject')options.answer=0;
 if(set){const pos=stage.scrollTop; options[set]=+v;render(false);stage.scrollTop=pos;let target=stage.querySelector(`[data-set="${set}"][data-v="${v}"]`);if(!e.detail)target?.focus({preventScroll:true})}
});
document.addEventListener('input',e=>{
 const el=e.target, data=el.dataset;
 if(el.id==='score'){options.score=+el.value;updateScore()}
 
 if(data.test!==undefined){draft.tests[+data.test]=el.value;draft.confirmed=false;save()}
 if(data.field){draft[data.field]=el.value;draft.confirmed=false;if(['title','team'].includes(data.field))draft.checks.fill(false);save()}
 if($('#verifyStatus'))$('#verifyStatus').textContent='内容已更新，请重新确认。'
 if(data.item!==undefined){
 const i=+data.item;draft.items[i]=el.value;draft.confirmed=false;
 draft.checks[i]=false;
 if([2,3].includes(i))draft.checks[8]=false;
 if(i===7)draft.checks[9]=false;
 draft.checks.forEach((_,j)=>{if(j<8&&!readyItem(j))draft.checks[j]=false});
 save()
 }

 
});
document.addEventListener('keydown',e=>{
 if(dialog.open||e.target.matches('input, textarea, select')||e.ctrlKey||e.metaKey||e.altKey)return;
 if(['ArrowRight','PageDown'].includes(e.key)||(e.key===' '&&!e.target.closest('button,a,summary'))){e.preventDefault();go(pg+1)}
 if(['ArrowLeft','PageUp'].includes(e.key)){e.preventDefault();go(pg-1)}
 if(e.key==='Home')go(1);if(e.key==='End')go(slides.length);
 if(e.key.toLowerCase()==='f')actions.full();
 if(e.key==='Escape')document.body.classList.remove('expanded');
});
let origin;
stage.addEventListener('touchstart',e=>{origin=e.target.closest('input,button,a,textarea,label')?null:e.touches[0]}, {passive:true});
stage.addEventListener('touchend',e=>{if(!origin)return;let dx=e.changedTouches[0].clientX-origin.clientX,dy=e.changedTouches[0].clientY-origin.clientY;if(Math.abs(dx)>72&&Math.abs(dx)>2*Math.abs(dy))go(pg+(dx<0?1:-1));origin=null},{passive:true});
document.addEventListener('fullscreenchange',()=>{const on=!!document.fullscreenElement,b=$('[data-do="full"]');b.innerHTML=icon(on?'Minimize':'Maximize');b.title=b.ariaLabel=on?'退出全屏':'全屏演示'});
dialog.addEventListener('close',()=>{if(pg>=11&&!dialog.open){let y=stage.scrollTop;render(false);stage.scrollTop=y}});
window.addEventListener('hashchange',()=>{pg=parsePage();render()});
$$('[data-i]').forEach(el=>el.outerHTML=icon(el.dataset.i));
$('#chapters').innerHTML=chapters.map(([n,k])=>goBtn(n,k,'')).join('');
$('#progress').innerHTML=slides.map(([k],i)=>`<button title="${pad(i+1)} · ${k}" aria-label="第 ${i+1} 页 ${k}" data-go="${i+1}"></button>`).join('');
$('#total').textContent=slides.length;
setInterval(tick,250);
render();


// Only prefetch the most immediate photos after the first screen is ready.
window.addEventListener('load', () => {
  if (!/^https?:$/.test(location.protocol) || navigator.connection?.saveData) return;
  const queue=['students.webp','relay-white.webp','checkin-white.webp','track.webp','pavilion.webp'];
  for(const name of queue) {
    if (window.offlineFiles?.['assets/'+name]) continue;
    const img=new Image();
    img.fetchPriority='low';
    img.src=asset(name);
  }
}, {once:true});
