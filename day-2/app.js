function illustration(c){
 let body='',label='',height=86;
 if(c.name==='Subtracting a negative'||c.name==='Number line spaces'){
 const signed=c.name==='Subtracting a negative', ticks=signed?['−5','−4','−3','−2','−1','0','1','2','3']:['0','¼','½','¾','1'],end=signed?360:120;
 label=signed?'Start at negative five and move eight spaces right to three.':'Five marks make four spaces. The first space is one quarter.';
 body='<path stroke="var(--muted)" d="M31 47H369"/>'+ticks.map((val,i)=>{
 let x=40+320*i/(ticks.length-1);
 return '<path d="M'+x+' 40v14" stroke="currentColor" stroke-width="2"/><text x="'+x+'" y="75" fill="currentColor">'+val+'</text>';
 }).join('')+'<path stroke="var(--accent)" stroke-width="3" fill="none" d="M40 44Q'+((40+end)/2)+' −15 '+end+' 44l−2 −12m2 12l−12 −2"/><circle cx="40" cy="47" r="5" fill="var(--accent)"/><circle cx="'+end+'" cy="47" r="5" fill="var(--green)"/>';
 body=body.replaceAll('l−','l-').replaceAll(' −',' -');
 }else if(c.name==='Bringing down digits'){
 height=210;label='Divide 156 by 4. Write 3 above the 5, subtract 12 from 15 and bring down the 6 to make 36. Then write 9 above the 6.';
 body='<g font-family="monospace" font-size="22" fill="currentColor"><text x="140" y="27" fill="var(--green)">3 9</text><text x="62" y="59">4</text><text x="114" y="59">1 5</text><text x="153" y="59" fill="var(--accent)">6</text><text x="101" y="91">− 1 2</text><text x="127" y="123">3</text><text x="153" y="123" fill="var(--accent)">6</text><text x="127" y="155">− 3 6</text><text x="153" y="187">0</text></g><path d="M83 63 Q92 49 83 36H166M76 98H140M102 162H165" fill="none" stroke="currentColor" stroke-width="2"/><path stroke="var(--accent)" stroke-width="2" d="M153 66V102L147 96M153 102L159 96" fill="none"/><text x="268" y="90" fill="var(--accent)">Bring down 6</text><text x="268" y="155" fill="var(--green)">4 * 9 = 36</text>';
 }else return '';
 return '<svg role="img" aria-label="'+label+'" style="display:block;width:100%;max-width:480px;margin:auto" viewBox="0 0 400 '+height+'" text-anchor="middle" font-size="17">'+body+'</svg>';
}

"use strict";
const $=s=>document.querySelector(s), modal=$("#modal"), area=$("#workspace");
const paths={
 book:'M12 6Q7 3 2 5V19Q7 17 12 20Q17 17 22 19V5Q17 3 12 6V20',
 log:'M6 3H18Q20 3 20 5V21H6Q3 21 3 18V6Q3 3 6 3ZM3 18Q3 15 6 15H20M12 6V9M12 12h.01',
 chart:'M4 20V12M11 20V5M18 20V9',sun:'M17 12a5 5 0 1 1-10 0a5 5 0 1 1 10 0M12 2v2m0 16v2M2 12h2m16 0h2M5 5l1.4 1.4M19 19l-1.4-1.4M5 19l1.4-1.4M19 5l-1.4 1.4',
 moon:'M20 15A9 9 0 0 1 9 3A9.3 9.3 0 1 0 20 15Z',
 shuffle:'M3 5H5C11 5 13 19 18 19H21L18 16M21 19L18 22M3 19H5Q7 19 10 15M14 9Q16 5 18 5H21L18 2M21 5L18 8',
 save:'M6 3H18Q19 3 19 5V21L12 16L5 21V5Q5 3 6 3Z',
 next:'M9 6L15 12L9 18',prev:'M15 6L9 12L15 18',down:'M6 9L12 15L18 9',close:'M6 6L18 18M6 18L18 6',
 check:'M22 12a10 10 0 1 1-20 0a10 10 0 1 1 20 0M7.5 12l3 3l6-6',
 cross:'M22 12a10 10 0 1 1-20 0a10 10 0 1 1 20 0M9 9l6 6m0-6l-6 6',
 steps:'M9 6H21M9 12H21M9 18H21M3 6h1M3 12h1M3 18h1',
 pen:'M4 16L16 4Q18 2 20 4Q22 6 20 8L8 20L3 21ZM14 6L18 10M4 16L8 20',
 bulb:'M9 17Q9 15 7 13A7 7 0 1 1 17 13Q15 15 15 17ZM10 21h4', 
 tick:'M5 12L10 17L20 7'
};
const icon=(n,size=19,fill=false)=>`<svg aria-hidden="true" width="${size}" height="${size}" viewBox="0 0 24 24" fill="${fill?'currentColor':'none'}" stroke="currentColor" stroke-width="1.9" stroke-linecap="round" stroke-linejoin="round"><path d="${paths[n]}"/></svg>`;
const btn=(act,label,cls='btn',attrs='')=>`<button type="button" data-act="${act}" class="${cls}" ${attrs}>${label}</button>`;
const labeled=(act,n,label,cls='icon',attrs='')=>btn(act,icon(n,20,cls.includes('saved')),cls,`aria-label="${label}" title="${label}" ${attrs}`);
const math=s=>String(s).replaceAll('&','&amp;').replaceAll('<','&lt;').replace(/(\d+)\/(\d+)(?![⁰¹²³⁴⁵⁶⁷⁸⁹\d])/g,'<span class="frac"><span>$1</span><span>$2</span></span>');
const formula=(s,cls='')=>`<div class="formula ${String(s).length>26?'long':''} ${cls}">${math(s)}</div>`;
const colors=['#bb9cff','#69c3ff','#64dec1','#ffc676','#ff94bd','#99aaff','#71d9f8','#f3bf67','#bba5ff','#83d9a0','#fc9989','#70c4ff'];
const symbols=['±','½','◇','1½','x²','( )','÷','.0','x=','ƒ','ab','%'];
const tile=(i,big=false)=>`<span aria-hidden="true" style="--t:${colors[i]}" class="tile ${big?'big':''}">${symbols[i]}</span>`;
const rows=lessons.flatMap((topic,i)=>topic.cases.map((c,j)=>({...c,i,j,id:i+'-'+j})));
const bank=rows.flatMap(row=>row.quiz.map((q,k)=>({...q,row,k,id:row.id+'-'+k})));
const key='senpai-065-dec15-v1';
let db={saved:[],solved:[],missed:{},tries:0,correct:0,light:false,last:'0-0'},canSave=true;
try{Object.assign(db,JSON.parse(localStorage.getItem(key)||'{}'))}catch{canSave=false}
function persist(){queue();try{localStorage.setItem(key,JSON.stringify(db))}catch{canSave=false}if(!canSave)$('footer').textContent='Browser storage is unavailable. Progress lasts for this session.'}
let page='study',current=rows.find(c=>c.id===db.last)||rows[0],mode=0,round=null,timer;
function toast(msg){$('#toast').textContent=msg;clearTimeout(timer);timer=setTimeout(()=>$('#toast').textContent='',2300)}
const count=i=>bank.filter(q=>(i===undefined||q.row.i===i)&&db.solved.includes(q.id)).length;
function header(){
 document.body.classList.toggle('light',db.light);
 $('nav').innerHTML=[['study','book','Study room'],['log','log','Mistake log'],['stats','chart','Progress']].map(([k,n,t])=>btn(k,icon(n)+t,k===page?'active':'',k===page?'aria-current="page"':'')).join('');
 $('#tools').innerHTML=labeled('theme',db.light?'moon':'sun',db.light?'Use dark theme':'Use light theme')+syncButton();
 $('#heroButtons').innerHTML=btn('mix',icon('shuffle')+'Mixed quiz','btn primary')+btn('saved',icon('save')+'Saved'+(db.saved.length?' ('+db.saved.length+')':''),'btn ghost');
}
function topics(){
 return lessons.map((l,i)=>{
 const active=current.i===i,done=count(i)===l.cases.length*2;
 return btn('topic:'+i,tile(i)+l.title+'<span class="end">'+(done?'<span class="green">'+icon('check',17)+'</span>':'')+(active?icon('next',17):'')+'</span>','topic'+(active?' active':''),active?'aria-current="true"':'')
 }).join('');
}
function shell(){
 header();
 if(page==='study'){
 area.innerHTML=btn('topics','All topics · '+(current.i+1)+' of '+lessons.length+icon('down'),'mobile btn')+
 `<aside class="panel"><div class="sidehead split"><h2>Study topics</h2><span class="count">${lessons.length} total</span></div>${topics()}</aside><section class="panel" id="lesson" aria-label="Current lesson"></section>`;
 lesson();
 }else dashboard();
}
function lesson(){
 const c=current,l=lessons[c.i],personal=c.kind==='Focus',saved=db.saved.includes(c.id);
 $('#lesson').innerHTML=`<div class="panelhead"><div class="row">${tile(c.i,true)}<h2>${l.title}</h2></div>
 <div class="counter">${labeled('prev','prev','Previous example','tiny',c.j===0?'disabled':'')}${btn('examples',(c.j+1)+' of '+l.cases.length,'count','aria-label="Choose example"')}${labeled('next','next','Next example','tiny',c.j===l.cases.length-1?'disabled':'')}</div></div>
 <div class="tabs">${[['book',personal?'Mistake & fix':'Review & fix'],['steps','Step by step'],['pen','Practice']].map(([n,t],i)=>btn('tab:'+i,icon(n,18)+t,i===mode?'active':'','aria-pressed="'+(i===mode)+'"')).join('')}</div>
 <div class="content"><div class="horizon"><h3>${c.name}</h3>${labeled('save','save',saved?'Remove bookmark':'Save example',saved?'icon saved':'icon')}</div><div id="body"></div></div>`;
 const main=$('#body');
 if(mode===2){quizView();return}
 main.innerHTML=formula(c.prompt,'problem')+(mode===0?
 `<div class="pair"><div class="answer bad"><div class="label">${icon('cross')}${personal?'Mistake pattern':'Common mistake'}</div>${formula(c.wrong)}</div>
 <div class="answer good"><div class="label">${icon('check')}Correct approach</div>${formula(c.right)}</div></div>
 <p class="explain">${math(c.why)}</p>`:
 walkthrough(c))+
 `<div class="tip">${icon('bulb',21)}<span>${math(c.tip)}</span></div><div class="actions">${mode===0?btn('tab:1',icon('steps')+'See '+methods[rows.indexOf(c)].length+' methods','btn primary'):''}${btn('tab:2',icon('pen')+'Try it yourself',mode===1?'btn primary':'btn')}</div>`;
}
function goto(c,tab=0){
 navigated=true;mark('last',c.id);current=c;mode=tab;page='study';db.last=c.id;persist();
 if(mode===2)start(bank.filter(q=>q.row.id===c.id),false);
 shell();align();
}
function align(){if(area.getBoundingClientRect().top<0)area.scrollIntoView({block:'start'})}
function popup(title,html){modal.innerHTML='<div class="split"><h2>'+title+'</h2>'+labeled('close','close','Close')+'</div>'+html;if(!modal.open)modal.showModal();modal.scrollTop=0}
function card(c){return btn('open:'+c.id,tile(c.i)+'<span>'+c.name+'<small>'+lessons[c.i].title+'</small></span>'+icon('next'),'item')}
function dashboard(){
 const missed=bank.filter(q=>Object.hasOwn(db.missed,q.id));
 if(page==='log'){
 const personal=rows.filter(c=>c.kind==='Focus');
 area.innerHTML=`<section class="panel wide"><div class="split"><h2>Practice mistakes (${missed.length})</h2>${missed.length?btn('retry','Retry missed questions','btn primary'):''}</div>
 <p>${missed.length?'Answer correctly to clear a question from this list.':'Questions you miss here will appear in this list until you solve them.'}</p>
 <div class="grid">${missed.map(q=>btn('retryone:'+q.id,tile(q.row.i)+'<span>'+math(q.q)+'<small>Your answer &nbsp; '+math(q.options[db.missed[q.id]])+'</small></span>'+icon('next'),'item')).join('')}</div>
 <h2>Day 2 mistake patterns</h2><p>Open an example to compare a mistake with its correction. Some problems use different numbers to show the same pattern.</p><div class="grid">${personal.map(card).join('')}</div></section>`;
 }else{
 area.innerHTML=`<section class="panel wide"><h2>${count()} of ${bank.length} questions solved</h2><p>${db.tries?db.correct+' correct out of '+db.tries+' attempts · '+Math.round(100*db.correct/db.tries)+'% accuracy.':'Solve a practice question or take a mixed quiz to start tracking your progress.'} These results are separate from your ALEKS grade.</p>
 <div class="grid">${lessons.map((l,i)=>{
 const done=count(i),total=l.cases.length*2;
 return btn('resume:'+i,tile(i)+`<span class="grow">${l.title}<span class="progress"><i style="width:${100*done/total}%"></i></span><small>${done} of ${total} solved</small></span>`+icon('next'),'item')
 }).join('')}</div></section>`
 }
}
function shuffled(list){
 const copy=list.slice();
 for(let k=copy.length-1;k>0;k--){const i=Math.floor(Math.random()*(k+1));[copy[k],copy[i]]=[copy[i],copy[k]]}
 return copy;
}
function start(list,mixed=true){
 round={list:list.map(q=>({...q,order:shuffled([0,1,2,3])})),index:0,picked:null,hint:false,score:0,errors:[],mixed};
 if(mixed)quizView();
}
function quizView(){
 const r=round,q=r.list[r.index],total=r.list.length,done=r.picked!==null,correct=done&&r.picked===q?.answer;
 let content='';
 if(!q){
 content=`<h3>${r.score} of ${total} correct</h3><p class="explain">${r.errors.length?'Take another pass at the questions you missed.':'You solved every question in this set.'}</p>
 <div class="actions">${r.errors.length?btn('again','Retry missed','btn primary'):''}${r.mixed?btn('mix','New mixed quiz','btn')+btn('close','Done','text'):btn('advance','Next example','btn primary')+btn('tab:2','Practice again','text')}</div>`;
 }else{
 content=`<div class="split count" style="margin-top:14px"><span>${r.mixed?lessons[q.row.i].title:'Practice'}</span><span>Question ${r.index+1} of ${total}</span></div>
 ${formula(q.q,'problem')}
 <div class="options ${q.options.some(t=>String(t).length>12)?'words':''}">${q.order.map((i,k)=>btn('pick:'+i,`<span class="num">${String.fromCharCode(65+k)}</span>${formula(q.options[i])}`,'option'+(done?(i===q.answer?' good':i===r.picked?' bad':''):''),done?'disabled':'')).join('')}</div>
 <div aria-live="polite">${done?`<div class="feedback ${correct?'good':'bad'}"><b>${correct?'Correct!':'Correct answer · '+math(q.options[q.answer])}</b><p>${math(q.explanation)}</p></div>
 <div class="split">${btn('solution','Review steps','text')}${btn('continue',r.index+1===total?'See results':'Next question','btn primary')}</div><div id="solution"></div>`:
 r.hint?'<div class="tip">'+icon('bulb')+math(q.hint)+'</div>':btn('hint',icon('bulb')+'Show hint','text')}</div>`;
 }
 if(r.mixed)popup('Quiz · '+r.score+' correct',content);else $('#body').innerHTML=content;
}
function pick(i){
 const r=round,q=r.list[r.index];if(!q||r.picked!==null)return;
 r.picked=i;record(q,i);db.tries++;
 if(i===q.answer){
 r.score++;db.correct++;if(!db.solved.includes(q.id))db.solved.push(q.id);delete db.missed[q.id];
 }else{r.errors.push(q);db.missed[q.id]=i}
 persist();quizView();
 if(r.mixed&&page!=='study')dashboard();
 if($('aside'))$('aside').innerHTML='<div class="sidehead split"><h2>Study topics</h2><span class="count">'+lessons.length+' total</span></div>'+topics();
 const f=$('.feedback');if(f&&f.getBoundingClientRect().bottom>innerHeight)f.scrollIntoView({block:'nearest'});
}
function move(delta){goto(rows[(rows.indexOf(current)+delta+rows.length)%rows.length],mode)}
document.addEventListener('click',e=>{
 const b=e.target.closest('button[data-act]');if(!b||b.disabled)return;
 const [a,v]=b.dataset.act.split(':'),i=Number(v);
 if(['open','close','topic','mix','retry','retryone','study','stats','log'].includes(a)&&modal.open)modal.close();
 switch(a){
 case 'study':case 'stats':case 'log':page=a;if(mode===2)mode=0;shell();align();break;
 case 'theme':db.light=!db.light;persist();header();break;
 case 'profile':syncPanel();break;case 'sync':reconcile();break;
 case 'examples':popup(lessons[current.i].title,rows.filter(c=>c.i===current.i).map(card).join(''));break;case 'topics':popup('Choose a topic',topics());break;
 case 'topic':goto(rows.find(c=>c.i===i));break;
 case 'save':{
 const id=current.id,was=db.saved.includes(id);mark(id,!was);db.saved=was?db.saved.filter(k=>k!==id):[...db.saved,id];persist();header();lesson();toast(was?'Bookmark removed':'Saved for review');break}
 case 'saved':popup('Saved examples',db.saved.length?db.saved.map(id=>rows.find(c=>c.id===id)).filter(Boolean).map(card).join(''):'<p>Tap the bookmark beside an example to save it here.</p>');break;
 case 'open':goto(rows.find(c=>c.id===v));break;
 case 'next':case 'advance':move(1);break;
 case 'prev':move(-1);break;
 case 'tab':if(mode!==i||i===2)goto(current,i);break;
 case 'resume':{
 const q=bank.find(q=>q.row.i===i&&!db.solved.includes(q.id))||bank.find(q=>q.row.i===i);goto(q.row,2);if(q.k===1){round.list.reverse();quizView()}break}
 case 'mix':start(shuffled(lessons.map((_,i)=>shuffled(bank.filter(q=>q.row.i===i))[0])).slice(0,10));break;
 case 'retry':start(bank.filter(q=>Object.hasOwn(db.missed,q.id)));break;
 case 'retryone':start(bank.filter(q=>q.id===v));break;
 case 'pick':pick(i);break;
 case 'hint':round.hint=true;quizView();break;
 case 'solution':{
 const out=modal.open?modal.querySelector('#solution'):$('#solution'),c=round.list[round.index].row;
 out.innerHTML=out.innerHTML?'':'<p class="explain"><b>Worked example</b></p>'+formula(c.prompt,'problem')+walkthrough(c);if(out.innerHTML)out.scrollIntoView({block:'nearest'});break}
 case 'continue':round.picked=null;round.index++;round.hint=false;quizView();if(!round.mixed)align();break;
 case 'again':start(round.errors,round.mixed);if(!round.mixed)quizView();break;
 case 'close':break;
 }
});
let inlineRound;
modal.addEventListener('close',()=>{if(!modal.open&&round?.mixed&&inlineRound){round=inlineRound;inlineRound=null}});
document.addEventListener('click',e=>{if(e.target.closest('[data-act="mix"]')&&round&&!round.mixed&&mode===2)inlineRound=round},true);
bootSync();shell();
