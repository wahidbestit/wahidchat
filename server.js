import http from 'node:http';
import fs from 'node:fs';
import path from 'node:path';
import { fileURLToPath } from 'node:url';
import { randomUUID, scryptSync, randomBytes, timingSafeEqual } from 'node:crypto';

const root = path.dirname(fileURLToPath(import.meta.url));
const dataDir = process.env.WAHIDCHAT_DATA_DIR || path.join(root, 'data');
const dataFile = path.join(dataDir, 'workspace.json');
const uploadDir = path.join(dataDir, 'uploads');
const id = () => randomUUID();
const now = () => new Date().toISOString();
const SESSION_COOKIE='wahid-session';
const SESSION_TTL=7*24*60*60;
const SEED_PASSWORD='wahid123';
const hashPassword=(password,salt)=>scryptSync(String(password),salt,64).toString('hex');
function makePassword(password){const salt=randomBytes(16).toString('hex');return{salt,passwordHash:hashPassword(password,salt)};}
function verifyPassword(password,user){
  if(!user?.passwordHash||!user.salt||typeof password!=='string'||!password)return false;
  const candidate=Buffer.from(hashPassword(password,user.salt),'hex');
  const stored=Buffer.from(user.passwordHash,'hex');
  return candidate.length===stored.length&&timingSafeEqual(candidate,stored);
}
function parseCookies(req){const jar={};for(const part of String(req.headers.cookie||'').split(';')){const i=part.indexOf('=');if(i>0)jar[part.slice(0,i).trim()]=decodeURIComponent(part.slice(i+1).trim());}return jar;}
const sessionToken=req=>parseCookies(req)[SESSION_COOKIE]||'';
function actorOf(req){const token=sessionToken(req);const session=token?state.sessions[token]:null;return session?state.users.find(u=>u.id===session.user)||null:null;}
function openSession(userId){const token=randomBytes(32).toString('hex');state.sessions[token]={user:userId,created:now()};save();return token;}
function cookieHeader(token,maxAge=SESSION_TTL){return {'Set-Cookie':SESSION_COOKIE+'='+token+'; HttpOnly; SameSite=Strict; Path=/; Max-Age='+maxAge};}
function seed() {
  const day = (h, m, offset = 0) => {
    const d = new Date(); d.setDate(d.getDate() + offset); d.setHours(h, m, 0, 0); return d.toISOString();
  };
  const users = [
    ['Wahid Rahman','wahid','WR','#c9a47e','Product designer'],
    ['Nadia Putri','nadia','NP','#c78567','Creative lead'],
    ['Rizky Pratama','rizky','RP','#a66c4e','Project manager'],
    ['Alya Salsabila','alya','AS','#b97a60','Brand designer'],
    ['Dimas Akbar','dimas','DA','#996346','Developer'],
    ['Siti Amalia','siti','SA','#c98c72','Content strategist'],
    ['Fajar Hidayat','fajar','FH','#ad7659','Illustrator'],
    ['Putri Maharani','putri','PM','#ca8b70','Researcher']
  ].map(([name,username,initials,skin,bio],i) => ({id:'u'+(i+1),name,username,initials,skin,bio,online:[0,1,2,4].includes(i)}));
  const conv = (cid, members, title, time, extra={}) => ({id:cid,members,title,updatedAt:time,flags:{},...extra});
  const conversations = [
    conv('c1',['u1','u2'],'',day(10,42)),
    conv('c2',['u1','u3'],'',day(10,18)),
    conv('c3',['u1','u4','u5','u6'],'Tim Kreatif',day(9,56),{group:true,owner:'u1'}),
    conv('c4',['u1','u5'],'',day(9,12)),
    conv('c5',['u1','u6'],'',day(8,45)),
    conv('c6',['u1','u7'],'',day(16,20,-1)),
    conv('c7',['u1','u8'],'',day(14,35,-1))
  ];
  conversations[1].flags.u1 = {unread:2};
  conversations[2].flags.u1 = {unread:3};
  const msg = (mid,cid,from,text,time,extra={}) => ({id:mid,cid,from,text,time,reads:['u1','u2'],...extra});
  const messages = [
    msg('m1','c1','u2','Halo Wahid! 👋\nAku sudah selesai review konsep visual untuk proyek branding kita.',day(10,24)),
    msg('m2','c1','u1','Hai Nadia! Wah, pas banget. Boleh kirim draft-nya ke sini?',day(10,26)),
    msg('m3','c1','u2','Tentu! Ini versi terbarunya. Aku juga sudah tambahkan beberapa eksplorasi warna di halaman akhir.',day(10,28)),
    msg('m4','c1','u2','',day(10,29),{attachment:{name:'Konsep Brand Wahid.pdf',type:'application/pdf',url:'/brand-concept.pdf',size:2048,preview:'brand'}}),
    msg('m5','c1','u1','Looks great! 🙌 Aku suka arah visual yang kedua. Nanti kita bahas di meeting siang ya.',day(10,38),{reactions:{'❤️':['u2']}}),
    msg('m6','c1','u2','Siap, sampai ketemu di meeting! ✨',day(10,42)),
    ...[
      ['c2','u3','Untuk jadwal besok sudah aku update ya.'],
      ['c3','u4','Alya: File referensinya sudah aku share.'],
      ['c4','u5','Oke, nanti aku cek lagi.'],
      ['c5','u6','Terima kasih banyak!'],
      ['c6','u7','Siap, noted.'],
      ['c7','u8','Sampai besok ya!']
    ].map(([cid,from,t],i)=>msg('seed'+i,cid,from,t,conversations.find(c=>c.id===cid).updatedAt))
  ];
  return {users,conversations,messages,statuses:[],calls:[],reports:[],invitations:[],contacts:{},settings:{uploadMB:10,language:'id'},logs:[]};
}
fs.mkdirSync(dataDir,{recursive:true});
fs.mkdirSync(uploadDir,{recursive:true});
const activeUploads=new Map();
let state = fs.existsSync(dataFile) ? JSON.parse(fs.readFileSync(dataFile,'utf8')) : seed();
state.invitations??=[];
state.contacts??={};
state.uploads??={};
state.sessions??={};
for(const u of state.users){
  if(!u.passwordHash||!u.salt)Object.assign(u,makePassword(SEED_PASSWORD));
  state.contacts[u.id]??=[...new Set(state.conversations.filter(c=>!c.group&&c.members.includes(u.id)).flatMap(c=>c.members.filter(x=>x!==u.id)))];
}
if(!state.users.some(u=>u.role==='admin')&&state.users[0])state.users[0].role='admin';
for(const [token,session] of Object.entries(state.sessions)){
  if(!state.users.some(u=>u.id===session.user)||Date.now()-new Date(session.created||0)>14*864e5)delete state.sessions[token];
}
const save = () => { fs.writeFileSync(dataFile,JSON.stringify(state,null,2)); };
save();
const instanceId=id();
let revision=0, signalSequence=0;
const recentSignals=[], recentChanges=[];
const PAGE_SIZE=60;
function snapshot(userId){
  const actor=state.users.find(u=>u.id===userId);
  const seeAll=actor?.role==='admin';
  const {uploads,sessions,contacts:allContacts,reports:allReports,invitations:allInvites,calls:allCalls,conversations:allConversations,messages:allMessages,users:allUsers,...rest}=state;
  const pendingCids=new Set(allInvites.filter(i=>i.target===userId&&i.status==='pending').map(i=>i.cid));
  const conversations=allConversations.filter(c=>seeAll||c.members.includes(userId)||pendingCids.has(c.id));
  const memberCids=new Set(allConversations.filter(c=>c.members.includes(userId)).map(c=>c.id));
  const included=allMessages.filter(m=>seeAll||memberCids.has(m.cid));
  const byConversation=new Map();
  for(const m of included){
    if(!byConversation.has(m.cid))byConversation.set(m.cid,[]);
    byConversation.get(m.cid).push(m);
  }
  const messages=[],messageCounts={};
  for(const [cid,items] of byConversation){
    messageCounts[cid]=items.length;
    messages.push(...items.slice(-PAGE_SIZE));
  }
  const activity=[];
  const days=new Map();
  for(let n=6;n>=0;n--){
    const d=new Date();d.setDate(d.getDate()-n);
    const bucket={day:d.toLocaleDateString('en-CA'),count:0};
    activity.push(bucket);days.set(bucket.day,bucket);
  }
  for(const m of included){
    const bucket=days.get(new Date(m.time).toLocaleDateString('en-CA'));if(bucket)bucket.count++;
  }
  const users=allUsers.map(u=>{const {passwordHash,salt,...pub}=u;return pub;});
  return {...rest,users,conversations,messages,messageCounts,activity,totalMessages:included.length,
    contacts:{[userId]:allContacts[userId]||[]},
    invitations:allInvites.filter(i=>i.target===userId||i.from===userId),
    calls:allCalls.filter(c=>c.from===userId||c.to===userId),
    reports:seeAll?allReports:[]};
}
function broadcast(payload) {
  if(payload.kind==='state'){
    revision++;
    if(payload.changed){recentChanges.push({revision,message:payload.changed});if(recentChanges.length>200)recentChanges.shift();}
  }
  if(payload.kind==='signal'){
    recentSignals.push({sequence:++signalSequence,payload});
    if(recentSignals.length>300)recentSignals.shift();
  }
}
function action(a, actor) {
  const c = state.conversations.find(x=>x.id===a.cid);
  const m = state.messages.find(x=>x.id===a.mid);
  switch(a.type) {
    case 'send': {
      if (!c || (!a.text?.trim() && !a.attachment)) throw Error('Pesan kosong atau percakapan tidak ditemukan');
      if(!c.members.includes(a.user))throw Error('Bukan anggota percakapan');
      if(a.clientMessageId&&state.messages.some(m=>m.id===a.clientMessageId&&m.from===a.user))break;
      const item = {id:a.clientMessageId||id(),cid:c.id,from:a.user,text:a.text?.trim()||'',time:now(),reads:[a.user],reply:a.reply||null,attachment:a.attachment||null};
      state.messages.push(item); c.updatedAt=item.time;
      for (const u of c.members.filter(x=>x!==a.user)) { c.flags[u]??={}; c.flags[u].unread=(c.flags[u].unread||0)+1; }
      break;
    }
    case 'read':
      if(c&&c.members.includes(a.user)){c.flags[a.user]??={};c.flags[a.user].unread=0; for(const x of state.messages.filter(x=>x.cid===c.id)) {x.reads??=[];if(!x.reads.includes(a.user))x.reads.push(a.user);}} break;
    case 'flag':
      if(c&&c.members.includes(a.user) && ['pin','archive','mute'].includes(a.key)){c.flags[a.user]??={};c.flags[a.user][a.key]=!c.flags[a.user][a.key];} break;
    case 'edit': if(m && m.from===a.user && a.text?.trim()){m.text=a.text.trim();m.edited=true;} break;
    case 'delete': if(m && m.from===a.user){m.deleted=true;m.text='';m.attachment=null;} break;
    case 'react':
      if(m){m.reactions??={};m.reactions[a.emoji]??=[]; const ar=m.reactions[a.emoji]; if(ar.includes(a.user))m.reactions[a.emoji]=ar.filter(x=>x!==a.user);else ar.push(a.user);} break;
    case 'conversation': {
      const members=[...new Set([a.user,...(a.members||[])])];
      if(members.length<2)throw Error('Pilih anggota');
      const existing=!a.group && state.conversations.find(x=>!x.group && x.members.length===2 && members.every(u=>x.members.includes(u)));
      if(existing) return existing.id;
      const item={id:id(),members,group:!!a.group,title:a.group?(a.title||'Grup baru'):'',owner:a.user,flags:{},updatedAt:now()};
      state.conversations.push(item); save(); return item.id;
    }
    case 'group':
      if(c?.group && c.owner===a.user){if(a.title?.trim())c.title=a.title.trim();if(a.members)c.members=[...new Set([a.user,...a.members])];if(a.photo)c.photo=a.photo;} break;
    case 'contact': {
      if(!state.users.some(u=>u.id===a.target)||a.target===a.user)throw Error('Kontak tidak ditemukan');
      const list=state.contacts[a.user]??=[];
      if(a.add&&!list.includes(a.target))list.push(a.target);
      if(!a.add)state.contacts[a.user]=list.filter(x=>x!==a.target);
      break;
    }
    case 'invite': {
      if(!c?.group||c.owner!==a.user)throw Error('Grup tidak ditemukan');
      for(const target of a.targets||[]){
        if(!state.users.some(u=>u.id===target)||c.members.includes(target))continue;
        if(state.invitations.some(i=>i.cid===c.id&&i.target===target&&i.status==='pending'))continue;
        state.invitations.push({id:id(),cid:c.id,from:a.user,target,status:'pending',time:now()});
      }
      break;
    }
    case 'invitation': {
      const i=state.invitations.find(x=>x.id===a.iid&&x.target===a.user&&x.status==='pending');
      if(!i)throw Error('Undangan tidak ditemukan');
      i.status=a.accept?'accepted':'declined';
      const group=state.conversations.find(x=>x.id===i.cid);
      if(a.accept&&group&&!group.members.includes(a.user))group.members.push(a.user);
      break;
    }
    case 'leave-group':
      if(c?.group&&c.members.includes(a.user)){
        c.members=c.members.filter(x=>x!==a.user);
        if(c.owner===a.user)c.owner=c.members[0]||null;
      }
      break;
    case 'profile': {
      const u=state.users.find(x=>x.id===a.user);if(u){
        if(a.username?.trim()&&state.users.some(x=>x.id!==u.id&&x.username.toLowerCase()===a.username.trim().toLowerCase()))throw Error('Username sudah digunakan');
        if(a.name?.trim())u.name=a.name.trim();if(typeof a.bio==='string')u.bio=a.bio;
        if(typeof a.phone==='string')u.phone=a.phone.trim();
        if(a.username?.trim())u.username=a.username.trim();if(a.photo)u.photo=a.photo;
      } break;
    }
    case 'status': state.statuses.push({id:id(),user:a.user,text:a.text||'',attachment:a.attachment||null,time:now(),views:[]}); break;
    case 'statusView': {const s=state.statuses.find(x=>x.id===a.sid);if(s&&!s.views.includes(a.user))s.views.push(a.user);break;}
    case 'statusDelete': state.statuses=state.statuses.filter(x=>!(x.id===a.sid&&x.user===a.user));break;
    case 'call': {
      if(a.from!==actor?.id&&a.to!==actor?.id)throw Error('Panggilan tidak valid');
      if(a.callId&&state.calls.some(x=>x.callId===a.callId))break;
      state.calls.push({id:id(),callId:a.callId||null,from:a.from||a.user,to:a.to,mode:a.mode,result:a.result,duration:Math.max(0,Number(a.duration)||0),time:now()});break;
    }
    case 'report': state.reports.push({id:id(),user:a.user,subject:a.subject,reason:a.reason,time:now(),resolved:false});break;
    case 'resolve': {if(actor?.role!=='admin')throw Error('Akses admin diperlukan');const r=state.reports.find(x=>x.id===a.rid);if(r)r.resolved=true;break;}
    case 'settings': {
      if(a.uploadMB!==undefined&&actor?.role!=='admin')throw Error('Akses admin diperlukan');
      if(Number(a.uploadMB)>0)state.settings.uploadMB=Number(a.uploadMB);
      if(['id','en'].includes(a.language))state.settings.language=a.language;
      break;
    }
    default: throw Error('Aksi tidak dikenal');
  }
}
const mime = {'.html':'text/html; charset=utf-8','.js':'text/javascript; charset=utf-8','.css':'text/css; charset=utf-8','.svg':'image/svg+xml','.pdf':'application/pdf','.webmanifest':'application/manifest+json'};
const server = http.createServer(async(req,res)=>{
  const original=typeof req.headers['x-original-url']==='string'?req.headers['x-original-url']:req.url;
  const url = new URL(original,'http://localhost');
  const base=('/'+(process.env.WAHIDCHAT_BASE_PATH??'wahid-chat').replace(/^\/+|\/+$/g,'')).replace(/\/$/,'');
  if(base && url.pathname===base){res.writeHead(302,{Location:base+'/'+url.search});res.end();return;}
  if(base && url.pathname.startsWith(base+'/'))url.pathname=url.pathname.slice(base.length);
  const json = (code,obj,headers={})=>{res.writeHead(code,{'Content-Type':'application/json',...headers});res.end(JSON.stringify(obj));};
  if(url.pathname==='/api/register'&&req.method==='POST'){
    try{
      let body='';for await(const chunk of req)body+=chunk;
      const {name,username,password,confirm}=JSON.parse(body);
      const dispName=String(name??'').trim(),wanted=String(username??'').trim();
      if(!dispName||!wanted||!password||!confirm)throw Error('Nama, username, password, dan konfirmasi wajib diisi');
      if(String(password)!==String(confirm))throw Error('Konfirmasi password berbeda');
      if(String(password).length<6)throw Error('Password minimal 6 karakter');
      if(state.users.some(x=>x.username.toLowerCase()===wanted.toLowerCase()))throw Error('Username sudah digunakan');
      const created={id:id(),name:dispName,username:wanted,initials:dispName.split(/\s+/).map(s=>s[0]).slice(0,2).join('').toUpperCase(),bio:'',phone:'',skin:'#bd896b',online:false,...makePassword(password)};
      state.users.push(created);state.contacts[created.id]=[];
      return json(200,{user:created.id},cookieHeader(openSession(created.id)));
    }catch(e){return json(400,{error:e.message});}
  }
  if(url.pathname==='/api/login'&&req.method==='POST'){
    try{
      let body='';for await(const chunk of req)body+=chunk;
      const {username,password}=JSON.parse(body);
      if(!String(username??'').trim()||!password)throw Error('Username dan password wajib diisi');
      const found=state.users.find(x=>x.username.toLowerCase()===String(username).trim().toLowerCase());
      if(!found||!verifyPassword(password,found))throw Error('Username atau password salah');
      return json(200,{user:found.id},cookieHeader(openSession(found.id)));
    }catch(e){return json(400,{error:e.message});}
  }
  if(url.pathname==='/api/logout'&&req.method==='POST'){
    const token=sessionToken(req);
    if(token&&state.sessions[token]){delete state.sessions[token];save();}
    return json(200,{ok:true},cookieHeader('',0));
  }
  if(url.pathname==='/api/session'){
    const signed=actorOf(req);
    return signed?json(200,{user:signed.id}):json(401,{error:'Belum masuk'});
  }
  const actor=actorOf(req);
  const needsAuth=(url.pathname.startsWith('/api/')&&!['/api/register','/api/login','/api/logout','/api/session'].includes(url.pathname))||url.pathname.startsWith('/uploads/');
  if(needsAuth&&!actor)return json(401,{error:'Silakan masuk terlebih dahulu'});
  if(url.pathname==='/api/state')return json(200,snapshot(actor.id));
  if(url.pathname==='/api/uploads' && req.method==='POST'){
    try{
      let body='';for await(const chunk of req)body+=chunk;
      const {name,type,size}=JSON.parse(body);
      if(!name||!Number.isSafeInteger(size)||size<=0||size>state.settings.uploadMB*1024*1024)throw Error('Ukuran file tidak sesuai batas');
      const uid=id();
      fs.writeFileSync(path.join(uploadDir,uid+'.part'),Buffer.alloc(0));
      activeUploads.set(uid,{name,type:type||'application/octet-stream',size,received:0});
      return json(200,{id:uid});
    }catch(e){return json(400,{error:e.message});}
  }
  const uploadPart=url.pathname.match(/^\/api\/uploads\/([a-f0-9-]+)\/(part|complete)$/);
  if(uploadPart){
    const [,uid,operation]=uploadPart, upload=activeUploads.get(uid);
    if(!upload)return json(404,{error:'Unggahan tidak ditemukan'});
    try{
      const partial=path.join(uploadDir,uid+'.part');
      if(operation==='part'&&req.method==='POST'){
        const chunks=[];let length=0;
        for await(const chunk of req){length+=chunk.length;if(length>512*1024)throw Error('Bagian file terlalu besar');chunks.push(chunk);}
        if(Number(url.searchParams.get('offset'))!==upload.received||upload.received+length>upload.size)throw Error('Urutan unggahan tidak sesuai');
        fs.appendFileSync(partial,Buffer.concat(chunks));upload.received+=length;
        return json(200,{received:upload.received});
      }
      if(operation==='complete'&&req.method==='POST'){
        if(upload.received!==upload.size)throw Error('File belum lengkap');
        fs.renameSync(partial,path.join(uploadDir,uid));
        const attachment={name:upload.name,type:upload.type,size:upload.size,url:'/uploads/'+uid};
        state.uploads[uid]=attachment;activeUploads.delete(uid);save();
        return json(200,{attachment});
      }
      return json(405,{error:'Metode tidak tersedia'});
    }catch(e){return json(400,{error:e.message});}
  }
  const uploadedFile=url.pathname.match(/^\/uploads\/([a-f0-9-]+)$/);
  if(uploadedFile&&req.method==='GET'){
    const uid=uploadedFile[1], attachment=state.uploads[uid], file=path.join(uploadDir,uid);
    if(!attachment||!fs.existsSync(file))return json(404,{error:'File tidak ditemukan'});
    res.writeHead(200,{'Content-Type':attachment.type,'Content-Length':attachment.size});
    fs.createReadStream(file).pipe(res);return;
  }
  if(url.pathname==='/api/updates'){
    const sameInstance=url.searchParams.get('instance')===instanceId;
    const since=Number(url.searchParams.get('revision')??-1);
    const sequence=Number(url.searchParams.get('sequence')??0);
    return json(200,{
      instance:instanceId,revision,sequence:signalSequence,
      state:!sameInstance||since!==revision?snapshot(actor.id):null,
      changes:sameInstance?recentChanges.filter(x=>x.revision>since).map(x=>x.message):[],
      signals:sameInstance?recentSignals.filter(x=>x.sequence>sequence).map(x=>x.payload):[]
    });
  }
  if(url.pathname==='/api/history'){
    const cid=url.searchParams.get('cid'), before=url.searchParams.get('before');
    const conversation=state.conversations.find(c=>c.id===cid);
    if(!conversation||!conversation.members.includes(actor.id))return json(403,{error:'Bukan anggota percakapan'});
    const all=state.messages.filter(m=>m.cid===cid);
    const end=before?all.findIndex(m=>m.id===before):all.length;
    if(end<0)return json(400,{error:'Pesan tidak ditemukan'});
    const start=Math.max(0,end-PAGE_SIZE);
    return json(200,{messages:all.slice(start,end),hasMore:start>0});
  }
  if(url.pathname==='/api/search'){
    const q=(url.searchParams.get('q')||'').trim().toLocaleLowerCase();
    const cid=url.searchParams.get('cid');
    const allowed=new Set(state.conversations.filter(c=>c.members.includes(actor.id)&&(!cid||c.id===cid)).map(c=>c.id));
    const results=q?state.messages.filter(m=>allowed.has(m.cid)&&!m.deleted&&m.text?.toLocaleLowerCase().includes(q)).slice(-100).reverse():[];
    return json(200,{messages:results});
  }
  if(url.pathname==='/api/action' && req.method==='POST'){
    try{
      let body='';for await(const chunk of req)body+=chunk;
      const a=JSON.parse(body);
      if(a.type==='admin-profile'){
        if(actor.role!=='admin')throw Error('Akses admin diperlukan');
        if(!state.users.some(x=>x.id===a.target))throw Error('Pengguna tidak ditemukan');
        a.type='profile';a.user=a.target;
      }else a.user=actor.id;
      const result=action(a,actor);save();
      const changed=state.messages.find(m=>m.id===a.mid);
      broadcast({kind:'state',changed:changed||null});
      return json(200,{result:result||null});
    }catch(e){return json(400,{error:e.message});}
  }
  if(url.pathname==='/api/signal' && req.method==='POST'){
    try{
      let body='';for await(const chunk of req)body+=chunk;
      const payload=JSON.parse(body);
      if(!state.users.some(x=>x.id===payload.to))return json(400,{error:'Penerima tidak ditemukan'});
      broadcast({kind:'signal',...payload,from:actor.id});
      return json(200,{ok:true});
    }catch{return json(400,{error:'Invalid signal'});}
  }
  const name = url.pathname==='/' ? 'index.html' : url.pathname.slice(1);
  const file = path.join(root,'public',name);
  if(!file.startsWith(path.join(root,'public')+path.sep) || !fs.existsSync(file) || !fs.statSync(file).isFile()){res.writeHead(404);res.end('Not found');return;}
  res.writeHead(200,{'Content-Type':mime[path.extname(file)]||'application/octet-stream'});fs.createReadStream(file).pipe(res);
});
const address=process.env.PORT||'3000';
const onListen=()=>{
  const bound=server.address();
  console.log('WahidChat running at '+(typeof bound==='string'?bound:'http://127.0.0.1:'+bound.port));
};
if(/^\d+$/.test(address))server.listen(Number(address),'127.0.0.1',onListen);
else server.listen(address,onListen);
