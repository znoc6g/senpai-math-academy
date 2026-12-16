const backend='https://wcwwrbjmoneqqdjgquib.supabase.co',publicKey='sb_publishable_NsjfmRg9fZPH13eQctaMvA_Fo33t1q6';
const accountKey='senpai.coach.1.account',device=crypto.randomUUID();
let syncStatus='Local only',busy=false,timerSync,navigated=false;
function account(){
 try{const u=JSON.parse(localStorage.getItem(accountKey));return location.origin==='https://znoc6g.github.io'&&u?.token&&u.id===localStorage.getItem('senpai.coach.1.owner')?u:null}catch{return null}
}
function syncButton(){return btn('profile','<svg width="19" height="19" viewBox="0 0 24 24" stroke="currentColor" stroke-width="1.9" fill="none"><path d="M6 18a5 5 0 0 1-1-10 7 7 0 0 1 13.5 1A4.5 4.5 0 0 1 18 18Z"/></svg><span id="badge">'+syncStatus+'</span>','cloud','aria-label="Cloud sync settings"')}
function statusCloud(s){syncStatus=s;for(const id of ['#badge','#syncInfo'])if($(id))$(id).textContent=s}
function syncPanel(){
 popup('Private cloud sync','<strong id="syncInfo">'+syncStatus+'</strong><p>'+(account()?'Using your Academy sign-in.':'Sign in through the Academy and return to Day 2. Use the same account on your phone and PC.')+'</p><p>Sync merges answers, bookmarks and the last example you opened. Offline changes sync when you reconnect with this page open. Signing out keeps local records on this browser.</p><div class="actions">'+(account()?btn('sync','Sync now','btn primary'):'')+'<a class="btn" href="../#day2-sync">'+(account()?'Manage sign-in':'Sign in to sync')+'</a></div>')
}
function merge(a={},b={}){
 const out={counts:{},items:{}};
 for(const p of [a,b]){
  for(const [id,v] of Object.entries(p.counts||{})){
   if(/^[a-f0-9-]{36}$/.test(id)&&Array.isArray(v)&&v.length===2&&v.every(Number.isSafeInteger)&&v[0]>=v[1]&&v[1]>=0&&(!out.counts[id]||out.counts[id][0]<v[0]))out.counts[id]=v;
  }
  for(const [id,v] of Object.entries(p.items||{})){
   if(!/^(last|\d+-\d+(-\d+)?)$/.test(id)||!Array.isArray(v)||!Number.isSafeInteger(v[0]))continue;
   const old=out.items[id],w=!old||v[0]>old[0]||v[0]===old[0]&&v[1]>old[1]?v:old;
   out.items[id]=[w[0],w[1],w[2],!!(v[3]||old?.[3])];
  }
 }
 return out
}
function applyProgress(p){
 db.track=p;db.saved=[];db.solved=[];db.missed={};db.tries=db.correct=0;
 for(const [tries,correct] of Object.values(p.counts)){db.tries+=tries;db.correct+=correct}
 for(const c of rows)if(p.items[c.id]?.[2]===true)db.saved.push(c.id);
 for(const q of bank){
  const v=p.items[q.id];if(!v)continue;
  if(v[3])db.solved.push(q.id);
  if(Number.isInteger(v[2])&&v[2]>=0&&v[2]<4&&v[2]!==q.answer)db.missed[q.id]=v[2]
 }
 db.last=rows.find(c=>c.id===p.items.last?.[2])?.id||'0-0'
}
function mark(id,value,solved=false){db.track.items[id]=[Date.now(),device,value,solved]}
function record(q,i){
 const counts=db.track.counts,prev=counts[device]||[0,0];
 counts[device]=[prev[0]+1,prev[1]+Number(q.answer===i)];
 mark(q.id,i,i===q.answer||db.solved.includes(q.id))
}
function queue(){
 if(!account())return;
 statusCloud('Pending');clearTimeout(timerSync);timerSync=setTimeout(reconcile,550)
}
async function request(path,method,token,value){
 const r=await fetch(backend+path,{method,referrerPolicy:'no-referrer',redirect:'error',signal:AbortSignal.timeout(16000),headers:{apikey:publicKey,'Content-Type':'application/json',...(token?{Authorization:'Bearer '+token,Prefer:'return=representation'}:{})},body:value?JSON.stringify(value):undefined});
 if(!r.ok)throw Object.assign(Error('Sync failed'),{code:r.status});return r.json()
}
const canonical=x=>JSON.stringify(x,(_,v)=>v&&typeof v==='object'&&!Array.isArray(v)?Object.fromEntries(Object.keys(v).sort().map(k=>[k,v[k]])):v);
async function syncLocked(){
 let u=account();if(!u)return statusCloud('Local only');
 if(db.owner&&db.owner!==u.id)return statusCloud('Account mismatch');
 db.owner=u.id;localStorage.setItem(key,JSON.stringify(db));
 if(u.expires<Date.now()+60000){
  const auth=await request('/auth/v1/token?grant_type=refresh_token','POST',null,{refresh_token:u.refresh});
  if(account()?.token!==u.token||auth.user.id!==u.id)return;
  u={...u,token:auth.access_token,refresh:auth.refresh_token,expires:Date.now()+auth.expires_in*1000};
  localStorage.setItem(accountKey,JSON.stringify(u))
 }
 const path='/rest/v1/academy_day2',filter='?learner=eq.'+encodeURIComponent(u.id);
 for(let n=0;n<4;n++){
  const [row]=await request(path+filter+'&select=payload,revision','GET',u.token);
  if(account()?.id!==u.id)return;
  const before=canonical(db.track),payload=merge(db.track,row?.payload);
  if(!row||canonical(row.payload)!==canonical(payload)){
   try{
    const result=await request(row?path+filter+'&revision=eq.'+row.revision:path,row?'PATCH':'POST',u.token,{learner:u.id,revision:(row?.revision||0)+1,payload});
    if(!result.length)continue;
   }catch(e){if(e.code===409)continue;throw e}
  }
  if(account()?.id!==u.id)return;
  if(before!==canonical(db.track))continue;
  if(before!==canonical(payload)){
   applyProgress(payload);localStorage.setItem(key,JSON.stringify(db));
   if(!navigated&&page==='study'&&!modal.open&&mode===0)current=rows.find(c=>c.id===db.last)||current;
   if(mode!==2&&!modal.open)shell();else header()
  }
  return statusCloud('Synced')
 }
 queue()
}
async function reconcile(){
 if(!account())return statusCloud('Local only');
 if(busy)return;
 if(!canSave)return statusCloud('Storage off');
 busy=true;statusCloud('Syncing…');
 try{if(navigator.locks)await navigator.locks.request('academy-sync',syncLocked);else await syncLocked()}
 catch(e){statusCloud([400,401].includes(e.code)?'Sign in again':'Pending')}
 finally{busy=false}
}
function bootSync(){
 if(!db.track){
  db.track=merge();
  if(db.tries)db.track.counts[device]=[db.tries,db.correct];
  for(const id of db.saved)mark(id,true);
  for(const q of bank)if(db.solved.includes(q.id)||Object.hasOwn(db.missed,q.id))mark(q.id,db.missed[q.id]??q.answer,db.solved.includes(q.id));
  if(db.last!=='0-0')mark('last',db.last)
 }
 applyProgress(merge(db.track));
 try{localStorage.setItem(key,JSON.stringify(db))}catch{canSave=false;statusCloud('Storage off')}
 window.addEventListener('online',reconcile);
 window.addEventListener('storage',e=>{
  if(e.key===accountKey)reconcile();
  if(e.key===key&&e.newValue){
   const peer=JSON.parse(e.newValue);
   if(peer.track&&(!peer.owner||!db.owner||db.owner===peer.owner)){
    applyProgress(merge(db.track,peer.track));db.owner??=peer.owner;
    if(!modal.open&&mode!==2)shell()
   }
  }
 });
 document.addEventListener('visibilitychange',()=>{if(!document.hidden||syncStatus==='Pending')reconcile()});
 setInterval(()=>{if(!document.hidden)reconcile()},60000);if(account())reconcile()
}