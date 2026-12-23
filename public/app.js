const appBase=new URL('.',import.meta.url);
const appUrl=relative=>new URL(relative,appBase).href;
const localUrl=url=>typeof url==='string'&&url.startsWith('/')?appUrl(url.slice(1)):url;
const makeId=()=>globalThis.crypto?.randomUUID?.()||('id-'+Date.now().toString(36)+'-'+Math.random().toString(36).slice(2)+'-'+Math.random().toString(36).slice(2));
const icons = {
  chat:'<path d="M21 11.5a8.5 8.5 0 0 1-8.5 8.5H8l-5 3v-7a8.5 8.5 0 1 1 18-4.5Z"/>',
  contacts:'<path d="M16 21v-2a5 5 0 0 0-5-5H8a5 5 0 0 0-5 5v2"/><circle cx="9.5" cy="7" r="4"/><path d="M17 3a4 4 0 0 1 0 8m3 10v-2a5 5 0 0 0-3-4.6"/>',
  status:'<circle cx="12" cy="12" r="9" stroke-dasharray="4 3"/><circle cx="12" cy="12" r="4"/>',
  phone:'<path d="M22 16.9v3a2 2 0 0 1-2.2 2 19.8 19.8 0 0 1-17.7-17.7 2 2 0 0 1 2-2.2h3a2 2 0 0 1 2 1.7l.6 3a2 2 0 0 1-.6 1.8L7.8 10a16 16 0 0 0 6.2 6.2l1.5-1.3a2 2 0 0 1 1.8-.6l3 .6a2 2 0 0 1 1.7 2Z"/>',
  settings:'<path d="m9 3 1-1h4l1 3 2 .9 2.8-1.3 2 3.4-2.1 2.2v2.5l2.1 2.2-2 3.4-2.8-1.3-2 .9-1 3h-4l-1-3-2-.9-2.8 1.3-2-3.4 2.1-2.2v-2.5L2.2 9l2-3.4L7 6.9l2-.9z"/><circle cx="12" cy="11.5" r="3"/>',
  admin:'<path d="M12 22s8-4 8-11V5l-8-3-8 3v6c0 7 8 11 8 11Z"/><path d="m9 12 2 2 4-5"/>',
  compose:'<path d="M12 4H5a2 2 0 0 0-2 2v13a2 2 0 0 0 2 2h13a2 2 0 0 0 2-2v-7"/><path d="m15 4 5 5M9 15l1-4 9-9 4 4-9 9z"/>',
  search:'<circle cx="10.5" cy="10.5" r="6.5"/><path d="m16 16 5 5"/>',
  video:'<rect x="2" y="5" width="14" height="14" rx="3"/><path d="m16 10 6-4v12l-6-4z"/>',
  info:'<circle cx="12" cy="12" r="9"/><path d="M12 11v5m0-9v.2"/>',
  paperclip:'<path d="m8 13 7-7a4 4 0 0 1 6 6L10 23a6 6 0 0 1-8-8L14 3a2.8 2.8 0 0 1 4 4L7 18"/>',
  smile:'<circle cx="12" cy="12" r="9"/><path d="M8 14a4.5 4.5 0 0 0 8 0M8.5 9h.1m6.8 0h.1"/>',
  send:'<path d="m22 2-7 20-4-9-9-4zM22 2 11 13"/>',
  check:'<path d="m2 12 4 4 8-9m-3 9 2 2 9-11"/>',
  more:'<circle cx="5" cy="12" r="1"/><circle cx="12" cy="12" r="1"/><circle cx="19" cy="12" r="1"/>',
  download:'<path d="M12 3v12m-5-5 5 5 5-5M4 17v4h16v-4"/>',
  group:'<circle cx="9" cy="8" r="4"/><path d="M2 21v-2a7 7 0 0 1 14 0v2m1-17a4 4 0 0 1 0 8m2 3a6 6 0 0 1 3 6"/>',
  back:'<path d="m15 5-7 7 7 7"/>',
  close:'<path d="m6 6 12 12M18 6 6 18"/>',
  pin:'<path d="m9 3 9 9-3 1-2 4-6-6 4-2zM9 15l-6 6"/>',
  archive:'<rect x="3" y="3" width="18" height="5" rx="1"/><path d="M5 8v13h14V8m-10 4h6"/>',
  mute:'<path d="M5 9a7 7 0 0 1 12-5m2 5v5l2 3h-5M8 20a4 4 0 0 0 7 0M2 2l20 20"/>',
  reply:'<path d="m9 5-7 7 7 7m-7-7h11a8 8 0 0 1 8 8"/>',
  edit:'<path d="m4 16 12-12 4 4L8 20l-5 1zM14 6l4 4"/>',
  trash:'<path d="M3 6h18M9 6V3h6v3M6 6l1 15h10l1-15M10 10v7m4-7v7"/>',
  plus:'<path d="M12 4v16M4 12h16"/>'
};
const icon = name => '<svg class="icon" viewBox="0 0 24 24" aria-hidden="true">'+(icons[name]||'')+'</svg>';
const esc = value => String(value??'').replace(/[&<>"']/g,c=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[c]));
const english={
  'Selamat datang di WahidChat':'Welcome to WahidChat',
  'Masuk dengan akun Anda untuk melanjutkan percakapan.':'Sign in with your account to continue your chats.',
  'Buat akun baru untuk memulai percakapan.':'Create a new account to start chatting.',
  'Masuk':'Sign in','Daftar':'Sign up','Konfirmasi password':'Confirm password','Password':'Password',
  'Username dan password wajib diisi':'Username and password are required',
  'Nama, username, password, dan konfirmasi wajib diisi':'Name, username, password and confirmation are required',
  'Konfirmasi password berbeda':'Password confirmation does not match',
  'Password minimal 6 karakter':'Password must be at least 6 characters',
  'Username atau password salah':'Incorrect username or password',
  'Memproses…':'Processing…','Cari kontak':'Find contacts','Cari username':'Search username',
  'Kembali ke halaman masuk.':'Return to the sign-in page.',
  'Kelola profil dan preferensi akun Anda.':'Manage your profile and account preferences.',
  'Keluar':'Log out','Keluar dari grup':'Leave group',
  'Ruang percakapan yang aman untuk tim dan keluarga':'A safe conversation space for teams and family.',
  'WahidChat mempertemukan Anda dan rekan dalam satu ruang: pesan teks, lampiran, undangan grup, status, hingga panggilan — berjalan lokal tanpa dependensi berat.':'WahidChat brings you and your contacts together in one place: text messages, attachments, group invitations, statuses, and calls — running locally without heavy dependencies.',
  'Daftar gratis':'Sign up free','Sudah punya akun? Masuk':'Already have an account? Sign in',
  'Akun contoh:':'Example account:','· kata sandi':'· password',
  'Percakapan pribadi & grup':'Personal & group chats',
  'Mulai chat satu lawan satu atau buat grup, lengkap dengan kelola anggota dan pengaturan.':'Start one-on-one chats or create groups with member and setting controls.',
  'Lampiran besar':'Large attachments',
  'Kirim dokumen, foto, dan video hingga 10 MB per berkas; unduhan dijaga sesi akun.':'Send documents, photos, and videos up to 10 MB each; downloads are protected by your session.',
  'Undangan grup':'Group invitations',
  'Undang rekan lewat username; mereka tinggal menerima atau menolak undangan.':'Invite teammates by username; they just accept or decline.',
  'Riwayat & pencarian':'History & search',
  'Riwayat dimuat bertahap dan pencarian menjangkau pesan lama.':'History loads progressively and search reaches older messages.',
  'Status 24 jam':'24-hour status',
  'Bagikan status teks, foto, atau video yang bertahan 24 jam dengan notifikasi browser.':'Share text, photo, or video status lasting 24 hours with browser notifications.',
  'Panggilan WebRTC':'WebRTC calls',
  'Panggilan suara dan video langsung antar peramban, lengkap dengan riwayat durasi.':'Direct voice and video calls between browsers with duration history.',
  'Dibuat dengan Node.js tanpa dependensi tambahan · Data tersimpan di workspace lokal':'Built with Node.js and no extra dependencies · Data stored in a local workspace',
  'Percakapan':'Chats','Percakapan baru':'New conversation','Cari percakapan':'Search chats','Semua':'All','Belum dibaca':'Unread','Grup':'Groups','Arsip':'Archived','Terbaru':'Recent',
  'Kontak':'Contacts','Status':'Status','Panggilan':'Calls','Administrasi':'Administration','Pengaturan':'Settings','Profil':'Profile','Profil dan akun':'Profile and account','Ruang kerja pribadi':'Personal workspace',
  'Cari pesan':'Search messages','Panggilan suara':'Voice call','Panggilan video':'Video call','Info percakapan':'Chat information','Online':'Online','Offline':'Offline',
  'Lampirkan file':'Attach file','Pilih emoji':'Choose emoji','Tulis pesan di sini…':'Write a message…','Tulis pesan':'Write a message','Kirim pesan':'Send message',
  'Hari ini':'Today','Kemarin':'Yesterday','HARI INI':'Today','Tidak ada percakapan.':'No conversations.','Belum ada pesan.':'No messages yet.','Mulai percakapan':'Start a conversation',
  'Kembali':'Back','Tutup':'Close','Batal':'Cancel','Simpan':'Save','Edit profil':'Edit profile','Nama':'Name','Username':'Username','Bio':'Bio','Foto profil':'Profile photo','Foto grup':'Group photo',
  'Bahasa':'Language','Edit pesan':'Edit message','Hapus pesan':'Delete message',
  'Balas':'Reply','Beri reaksi':'React','Teruskan':'Forward','Teruskan ke':'Forward to','Opsi pesan':'Message options','Opsi pesan':'Message options',
  'Sematkan percakapan':'Pin conversation','Lepas sematan':'Unpin conversation','Arsipkan percakapan':'Archive conversation','Keluarkan dari arsip':'Unarchive conversation',
  'Bisukan percakapan':'Mute conversation','Aktifkan suara':'Unmute conversation','Kelola grup':'Manage group','Buat grup':'Create group','Nama grup':'Group name','Anggota':'Members',
  'Buat status':'Create status','Isi status':'Status text','Foto atau video':'Photo or video','Lihat status':'View status','Hapus status':'Delete status',
  'Riwayat panggilan':'Call history','Belum ada panggilan.':'No calls yet.','Laporkan percakapan':'Report conversation','Alasan':'Reason','Pengaturan sistem':'System settings',
  'Batas file (MB)':'File limit (MB)','Pengguna':'Users','Pesan':'Messages','Laporan terbuka':'Open reports','Laporan pengguna':'User reports','Selesai':'Resolved',
  'Unduh file':'Download file','Pesan dihapus':'Message deleted','diedit':'edited','Pilih emoji':'Choose emoji','Buat grup':'Create group',
  'Notifikasi browser':'Browser notifications','Aktifkan':'Enable','Nonaktifkan':'Disable',
  'Nomor telepon':'Phone number','Edit profil pengguna':'Edit user profile','Manajemen pengguna':'User management',
  'Muat pesan sebelumnya':'Load earlier messages','Menunggu ·':'Pending ·','Undangan grup':'Group invitations',
  'Undang anggota':'Invite members','Terima':'Accept','Tolak':'Decline',
  'Kontak tersimpan':'Saved contacts','Temukan pengguna':'Discover users','Tambah':'Add','Hapus kontak':'Remove contact',
  'Kelola kontak dan mulai percakapan.':'Manage contacts and start conversations.',
  'Belum ada kontak tersimpan.':'No saved contacts yet.','Aktivitas pesan 7 hari':'Message activity over 7 days',
  'Suara pesan':'Message sounds','Pasang aplikasi':'Install app','Pasang':'Install',
  'Cari dalam percakapan':'Search this conversation','Tutup pencarian':'Close search',
  'Bagikan pembaruan yang tersedia selama 24 jam.':'Share updates that last 24 hours.',
  'Belum ada status aktif.':'No active statuses.','Keluar dari grup?':'Leave this group?',
  'Ringkasan operasional ruang kerja demo.':'Demo workspace activity overview.',
  'Tidak ada laporan terbuka.':'No open reports.','Keluar dari grup':'Leave group',
  'Membalas':'Replying to','Pesan dihapus':'Message deleted',
  'Panggil lagi':'Call again','Matikan mikrofon':'Mute microphone','Nyalakan mikrofon':'Unmute microphone',
  'Matikan kamera':'Turn camera off','Nyalakan kamera':'Turn camera on','Menghubungkan…':'Connecting…',
  'Terhubung':'Connected','Putar media':'Play media','Sebelumnya':'Previous','Berikutnya':'Next'
};
function localize(root){
  if(state?.settings.language!=='en'){document.documentElement.lang='id';return;}
  document.documentElement.lang='en';
  const walker=document.createTreeWalker(root,NodeFilter.SHOW_TEXT);
  const nodes=[];while(walker.nextNode())nodes.push(walker.currentNode);
  for(const n of nodes){
    if(n.parentElement?.closest('.message-text,.preview,.row-name,.brand-word,.brand-copy,.header-person h2'))continue;
    const key=n.textContent.trim();if(english[key])n.textContent=n.textContent.replace(key,english[key]);
  }
  for(const el of root.querySelectorAll('[title],[aria-label],[placeholder]')){
    for(const attr of ['title','aria-label','placeholder']){const value=el.getAttribute(attr);if(english[value])el.setAttribute(attr,english[value]);}
  }
}
let state, me='', current='', section='chat', filter='all', query='', userQuery='', draft='', reply=null, mobileChat=false, searchThread=false, threadQuery='', lastThread='', pendingFile=null;
let authenticated=false, authMode='login', authView='landing';
let searchMatches=new Set(), searchTimer, threadTimer, threadResults=null;
let outbox=[], flushing=false, database;
const uploadStatus=new Map();
async function uploadAttachment(attachment,onProgress=()=>{}){
  if(!attachment)return null;
  let blob=attachment.blob;
  if(!blob&&attachment.url?.startsWith('data:'))blob=await (await fetch(attachment.url)).blob();
  if(!blob)return attachment;
  async function request(route,options){
    const response=await fetch(appUrl(route),options);
    const result=await response.json().catch(()=>({}));
    if(!response.ok)throw Error(result.error||'Unggahan gagal ('+response.status+')');
    return result;
  }
  const {id}=await request('api/uploads',{method:'POST',headers:{'Content-Type':'application/json'},body:JSON.stringify({name:attachment.name,type:attachment.type,size:blob.size})});
  for(let offset=0;offset<blob.size;offset+=512*1024){
    const part=blob.slice(offset,offset+512*1024);
    await request('api/uploads/'+id+'/part?offset='+offset,{method:'POST',body:part});
    onProgress(Math.min(100,Math.round((offset+part.size)/blob.size*100)));
  }
  return (await request('api/uploads/'+id+'/complete',{method:'POST'})).attachment;
}
function openStore(){
  if(database)return database;
  database=new Promise((resolve,reject)=>{
    const r=indexedDB.open('wahidchat-local',1);
    r.onupgradeneeded=()=>{r.result.createObjectStore('cache',{keyPath:'id'});r.result.createObjectStore('outbox',{keyPath:'id'});};
    r.onsuccess=()=>resolve(r.result);r.onerror=()=>reject(r.error);
  });
  return database;
}
async function storeOp(name,method,value){
  const db=await openStore();
  return new Promise((resolve,reject)=>{
    const tx=db.transaction(name,method==='get'||method==='getAll'?'readonly':'readwrite');
    const req=tx.objectStore(name)[method](value);
    tx.oncomplete=()=>resolve(req.result);tx.onerror=()=>reject(tx.error);tx.onabort=()=>reject(tx.error);
  });
}
function cacheState(){storeOp('cache','put',{id:'state',value:state}).catch(()=>{});}
async function flushOutbox(){
  if(flushing||!authenticated||!navigator.onLine)return;
  flushing=true;
  try{
    while(authenticated){
      const item=outbox.find(x=>x.from===me);if(!item)break;
      if(uploadStatus.get(item.id)?.error)break;
      try{
        if(item.attachment){
          item.attachment=await uploadAttachment(item.attachment,percent=>{
            uploadStatus.set(item.id,{percent});
            const indicator=document.querySelector('[data-upload-progress="'+item.id+'"]');
            if(indicator)indicator.textContent='Mengunggah '+percent+'%';
          });
          await storeOp('outbox','put',item);
        }
        await act('send',{user:item.from,cid:item.cid,text:item.text,attachment:item.attachment,reply:item.reply,clientMessageId:item.id});
        await storeOp('outbox','delete',item.id);outbox=outbox.filter(x=>x.id!==item.id);uploadStatus.delete(item.id);
      }catch(err){uploadStatus.set(item.id,{error:err.message||'Pengiriman gagal'});toast('Pengiriman gagal. Tekan Coba lagi pada pesan.');break;}
    }
  }finally{flushing=false;if(state)render();}
}
const messageById=id=>state.messages.find(m=>m.id===id)||threadResults?.find(m=>m.id===id);
function mergeMessages(existing,incoming){
  const map=new Map(existing.map(m=>[m.id,m]));
  for(const m of incoming)map.set(m.id,m);
  return [...map.values()].sort((a,b)=>new Date(a.time)-new Date(b.time));
}
async function findMessages(q,cid=''){
  const params=new URLSearchParams({q,user:me});if(cid)params.set('cid',cid);
  const r=await fetch(appUrl('api/search?'+params));return (await r.json()).messages||[];
}
const user = id => state?.users.find(u=>u.id===id)||{name:'Pengguna',username:'user',id};
const mine = () => user(me);
const conv = id => state.conversations.find(c=>c.id===id);
const title = c => c?.group ? c.title : user(c?.members.find(x=>x!==me)).name;
const peer = c => user(c?.members.find(x=>x!==me));
const initials = name => name.split(' ').map(x=>x[0]).slice(0,2).join('').toUpperCase();
function avatar(u, size='', online=false) {
  const idx=Math.max(0,state.users.findIndex(x=>x.id===u.id));
  const colors=['#d4e5d5','#efd8c8','#d9e2e7','#e8d8e8','#d6e5df','#eedcc6','#dbe1ef','#ead7cb'];
  const skin=u.skin||'#b98265', hair=['#263c37','#322a2c','#242e35','#382c33'][idx%4], shirt=['#476c64','#a45e4d','#516b7b','#775a77'][idx%4];
  const long=[1,3,5,7].includes(idx%8);
  const svg='<svg viewBox="0 0 64 64" aria-hidden="true"><rect width="64" height="64" fill="'+colors[idx%8]+'"/><circle cx="52" cy="13" r="15" fill="#ffffff" opacity=".18"/>'+
    (long?'<path d="M15 42V25Q15 7 32 7t17 19v17Z" fill="'+hair+'"/>':'')+
    '<path d="M4 65q2-17 21-20h14q19 3 21 20" fill="'+shirt+'"/><path d="M26 39h12v9q-6 7-12 0z" fill="'+skin+'"/><path d="M26 40q6 5 12 0v4q-6 4-12 0" fill="#000" opacity=".1"/>'+
    '<ellipse cx="19" cy="29" rx="3" ry="5" fill="'+skin+'"/><ellipse cx="45" cy="29" rx="3" ry="5" fill="'+skin+'"/><path d="M19 22q0-13 13-13t13 13v9q-1 13-13 15-12-2-13-15z" fill="'+skin+'"/>'+
    '<path d="M18 25Q15 8 31 7q17-1 16 18-5-4-7-11-8 10-22 11z" fill="'+hair+'"/>'+
    '<path d="M24 28h4m8 0h4" stroke="'+hair+'" stroke-width="1.6" stroke-linecap="round"/><circle cx="26" cy="30" r="1.1" fill="'+hair+'"/><circle cx="38" cy="30" r="1.1" fill="'+hair+'"/><path d="M29 37q3 2 6 0" fill="none" stroke="#804c42" stroke-width="1.4" stroke-linecap="round"/>'+
    '<path d="M23 49l9 8 9-8" fill="none" stroke="#fff" stroke-opacity=".28" stroke-width="2"/></svg>';
  return '<span class="avatar '+size+'">'+(u.photo?'<img src="'+esc(u.photo)+'" alt="">':svg)+(online&&u.online?'<i class="presence"></i>':'')+'</span>';
}
function groupAvatar(size=''){return '<span class="avatar group-avatar '+size+'">'+icon('group')+'</span>';}
function cAvatar(c,size='',online=false){return c.group?(c.photo?'<span class="avatar '+size+'"><img src="'+esc(c.photo)+'" alt=""></span>':groupAvatar(size)):avatar(peer(c),size,online);}
const time = t => new Date(t).toLocaleTimeString('id-ID',{hour:'2-digit',minute:'2-digit'}).replace('.',':');
const sameDay = (a,b) => new Date(a).toDateString()===new Date(b).toDateString();
function dayLabel(t){const d=new Date(t),y=new Date();y.setDate(y.getDate()-1);return sameDay(d,new Date())?'Hari ini':sameDay(d,y)?'Kemarin':d.toLocaleDateString('id-ID',{day:'numeric',month:'long',year:'numeric'});}
const shortTime = t => sameDay(t,new Date())?time(t):dayLabel(t)==='Kemarin'?'Kemarin':new Date(t).toLocaleDateString('id-ID',{day:'numeric',month:'short'});
const btn = (action,name,label,extra='') => '<button type="button" class="icon-btn" data-action="'+action+'" title="'+esc(label)+'" aria-label="'+esc(label)+'" '+extra+'>'+icon(name)+'</button>';
async function act(type, data={}) {
  const r=await fetch(appUrl('api/action'),{method:'POST',headers:{'Content-Type':'application/json'},body:JSON.stringify({type,user:me,...data})});
  const result=await r.json();if(!r.ok)throw Error(result.error||'Terjadi kesalahan');
  return result.result;
}
function toast(message){const el=document.querySelector('#toast');el.textContent=message;el.style.display='block';clearTimeout(toast.timer);toast.timer=setTimeout(()=>el.style.display='none',3000);}
async function downloadAttachment(attachment){
  if(!attachment?.url)throw Error('File tidak tersedia');
  const response=await fetch(localUrl(attachment.url));
  if(!response.ok)throw Error('File tidak tersedia ('+response.status+')');
  if(response.headers.get('content-type')?.includes('text/html'))throw Error('Server tidak mengirim file');
  const blob=await response.blob();
  if(!blob.size)throw Error('File kosong');
  const url=URL.createObjectURL(blob), link=document.createElement('a');
  link.href=url;link.download=attachment.name;document.body.append(link);link.click();link.remove();
  setTimeout(()=>URL.revokeObjectURL(url),60000);
}
const latest = cid => state.messages.filter(m=>m.cid===cid).at(-1);
const flag = c => c.flags?.[me]||{};
function rail(){
  const items=[['chat','chat','Percakapan'],['contacts','contacts','Kontak'],['statuses','status','Status'],['calls','phone','Panggilan']];
  const bottom=[['settings','settings','Pengaturan']];
  if(mine().role==='admin')bottom.unshift(['admin','admin','Administrasi']);
  return '<nav class="rail" aria-label="Navigasi utama"><button class="rail-brand" data-action="nav" data-section="chat" aria-label="WahidChat"><img src="'+appUrl('mark.svg')+'" width="43" height="43" alt=""></button>'+
  items.map(([s,i,l])=>'<button class="rail-btn '+(section===s?'active':'')+'" data-action="nav" data-section="'+s+'" title="'+l+'" aria-label="'+l+'">'+icon(i)+'</button>').join('')+
  '<div class="rail-spacer"></div><div class="rail-divider"></div>'+
  bottom.map(([s,i,l])=>'<button class="rail-btn '+(section===s?'active':'')+'" data-action="nav" data-section="'+s+'" title="'+l+'" aria-label="'+l+'">'+icon(i)+'</button>').join('')+
  '<button class="rail-profile" data-action="profile" title="Profil">'+avatar(mine())+'</button></nav>';
}
function chatRows(){
  const list=state.conversations.filter(c=>c.members.includes(me)).filter(c=>filter==='archive'?flag(c).archive:!flag(c).archive)
    .filter(c=>filter==='unread'?flag(c).unread:filter==='groups'?c.group:true)
    .filter(c=>!query||title(c).toLowerCase().includes(query.toLowerCase())||searchMatches.has(c.id))
    .sort((a,b)=>Number(!!flag(b).pin)-Number(!!flag(a).pin)||new Date(b.updatedAt)-new Date(a.updatedAt));
  return list.map(c=>{
    const m=latest(c.id),f=flag(c);
    return '<button class="chat-row '+(current===c.id?'selected':'')+'" data-action="open-chat" data-id="'+c.id+'">'+cAvatar(c,'big',true)+
    '<span class="row-text"><span class="row-top"><span class="row-name">'+esc(title(c))+'</span><span class="row-time">'+shortTime(c.updatedAt)+'</span></span>'+
    '<span class="row-bottom"><span class="preview">'+(m?.from===me?'Anda: ':'')+esc(m?.deleted?'Pesan dihapus':m?.text||m?.attachment?.name||'Mulai percakapan')+'</span>'+
    (f.unread?'<span class="unread">'+f.unread+'</span>':f.pin?icon('pin'):'')+'</span></span></button>';
  }).join('')||'<div class="empty">Tidak ada percakapan.</div>';
}
function sidebar(){
  const labels={chat:'Percakapan',contacts:'Kontak',statuses:'Status',calls:'Panggilan',settings:'Pengaturan',admin:'Administrasi'};
  let contents='';
  if(section==='chat'){
    contents='<div class="side-head"><div class="side-title"><h1>Percakapan</h1><button class="square primary" data-action="compose" title="Percakapan baru" aria-label="Percakapan baru">'+icon('compose')+'</button></div>'+
      '<div class="searchbox">'+icon('search')+'<input id="chat-search" placeholder="Cari percakapan" value="'+esc(query)+'" aria-label="Cari percakapan"></div></div>'+
      '<div class="filters">'+[['all','Semua'],['unread','Belum dibaca'],['groups','Grup'],['archive','Arsip']].map(([v,l])=>'<button class="chip '+(filter===v?'active':'')+'" data-action="filter" data-value="'+v+'">'+l+'</button>').join('')+'</div>'+
      ((state.invitations||[]).some(i=>i.target===me&&i.status==='pending')?'<button class="older" style="margin:0 20px 12px" data-action="invitations">Undangan grup</button>':'')+
      '<div class="list-label"><span>Terbaru</span>'+icon('chat')+'</div><div class="chat-list" id="chat-list">'+chatRows()+'</div>';
  }else{
    contents='<div class="side-head"><div class="side-title"><h1>'+labels[section]+'</h1></div></div><div class="chat-list">'+
      [['chat','Percakapan'],['contacts','Kontak'],['statuses','Status'],['calls','Panggilan'],['settings','Pengaturan'],['admin','Administrasi']].map(([s,l])=>'<button class="chat-row '+(s===section?'selected':'')+'" data-action="nav" data-section="'+s+'"><span class="square">'+icon(s==='statuses'?'status':s==='calls'?'phone':s)+'</span><span class="row-name">'+l+'</span></button>').join('')+'</div>';
  }
  return '<aside class="sidebar"><div class="brand"><span class="brand-word">Wahid<span>Chat</span></span><span class="brand-tag">WEB</span></div>'+contents+
    '<div class="side-foot">'+avatar(mine(),'small',true)+'<span><strong>'+esc(mine().name)+'</strong>Ruang kerja pribadi</span>'+btn('profile','more','Profil dan akun')+'</div></aside>';
}
function attachment(a){
  if(!a)return '';
  const ext=a.name.split('.').at(-1).toUpperCase();
  const preview=a.preview==='brand'?'<div class="brand-preview"><div class="brand-copy"><small>BRAND STUDY / 02</small><b>Form &amp; Field</b><small>VISUAL DIRECTION</small></div></div>':
    a.url&&a.type?.startsWith('image/')?'<img class="media-preview" src="'+esc(localUrl(a.url))+'" alt="'+esc(a.name)+'">':'';
  return '<button class="attachment" data-action="attachment" data-id="'+esc(a.id||'')+'" data-mid="'+esc(a.mid||'')+'">'+preview+
    '<span class="file-row"><span class="file-icon">'+esc(ext.slice(0,4))+'</span><span class="file-details"><b>'+esc(a.name)+'</b><small>'+ext+' · '+Math.max(1,Math.round((a.size||0)/1024))+' KB</small></span>'+icon('download')+'</span></button>';
}
function message(m,c){
  const own=m.from===me, replied=messageById(m.reply);
  const reactions=Object.entries(m.reactions||{}).filter(([,v])=>v.length);
  return '<div class="message-line '+(own?'mine':'')+'">'+(!own?avatar(user(m.from),'small'):'')+
    '<div class="bubble-wrap"><div class="bubble">'+(replied?'<div class="reply-quote">'+esc(user(replied.from).name)+': '+esc(replied.text||replied.attachment?.name)+'</div>':'')+
    (c.group&&!own?'<div class="meta" style="justify-content:flex-start;color:#087e70;font-weight:700">'+esc(user(m.from).name)+'</div>':'')+
    (m.deleted?'<div class="message-text" style="color:#78887d;font-style:italic">Pesan dihapus</div>':(m.text?'<div class="message-text">'+esc(m.text)+'</div>':'')+(m.attachment?attachment({...m.attachment,mid:m.id}):''))+
    '<div class="meta">'+(m.pending?(uploadStatus.get(m.id)?.error?'<button data-action="retry-outbox" data-mid="'+esc(m.id)+'" title="'+esc(uploadStatus.get(m.id).error)+'">Gagal · Coba lagi</button>':'<span data-upload-progress="'+esc(m.id)+'">'+(uploadStatus.has(m.id)?'Mengunggah '+uploadStatus.get(m.id).percent+'%':'Menunggu')+'</span>')+' · ':'')+(m.edited?'diedit · ':'')+time(m.time)+(own&&!m.pending?(m.reads?.some(u=>u!==me)?icon('check'):'<svg class="icon" viewBox="0 0 24 24"><path d="m3 12 5 5L20 5"/></svg>'):'')+'</div></div>'+
    (!m.deleted&&!m.pending?'<button class="message-menu" data-action="message-menu" data-mid="'+m.id+'" title="Opsi pesan" aria-label="Opsi pesan">'+icon('more')+'</button>':'')+
    reactions.map(([e,ids])=>'<button class="reaction" data-action="react" data-mid="'+m.id+'" data-emoji="'+esc(e)+'">'+esc(e)+' '+ids.length+'</button>').join('')+
    '</div></div>';
}
function chatMain(){
  const c=conv(current);
  if(!c)return '<main class="main"><div class="page"><h2>Mulai percakapan</h2><p>Belum ada percakapan di akun ini. Cari kontak untuk memulai chat.</p><button class="primary" data-action="nav" data-section="contacts">Cari kontak</button></div></main>';
  const p=peer(c), all=state.messages.filter(m=>m.cid===c.id);
  const pending=outbox.filter(m=>m.cid===c.id&&m.from===me&&!all.some(x=>x.id===m.id)).map(m=>({...m,pending:true}));
  const msgs=threadQuery?(threadResults||[]):[...all,...pending];
  let prev=null, thread='';
  if(!threadQuery&&(state.messageCounts?.[c.id]||0)>all.length)thread+='<button class="older" data-action="older">Muat pesan sebelumnya</button>';
  for(const m of msgs){if(!prev||!sameDay(prev,m.time))thread+='<div class="day-pill">'+dayLabel(m.time)+'</div>';thread+=message(m,c);prev=m.time;}
  return '<main class="main"><header class="chat-header"><button type="button" class="icon-btn back-mobile" data-action="back" aria-label="Kembali">'+icon('back')+'</button>'+
    cAvatar(c,'big',true)+'<div class="header-person"><h2>'+esc(title(c))+'</h2><div class="online-text">'+(c.group?c.members.length+' anggota':p.online?'Online':'Offline')+'</div></div>'+
    '<div class="header-actions">'+btn('thread-search','search','Cari pesan')+(!c.group?btn('call-audio','phone','Panggilan suara')+btn('call-video','video','Panggilan video'):'')+btn('chat-info','info','Info percakapan')+'</div></header>'+
    (searchThread?'<div class="searchbox" style="margin:10px 20px">'+icon('search')+'<input id="thread-search" placeholder="Cari dalam percakapan" value="'+esc(threadQuery)+'">'+btn('close-search','close','Tutup pencarian')+'</div>':'')+
    '<div class="thread" id="thread"><div class="thread-inner">'+(thread||'<div class="empty">Belum ada pesan.</div>')+'</div></div>'+
    '<div class="composer-area">'+(reply?'<div class="reply-quote">Membalas '+esc(state.messages.find(m=>m.id===reply)?.text||'lampiran')+' <button data-action="cancel-reply">×</button></div>':'')+
    (pendingFile?'<div class="reply-quote">'+esc(pendingFile.name)+' <button data-action="cancel-file">×</button></div>':'')+
    '<form class="composer" id="composer">'+btn('attach','paperclip','Lampirkan file')+btn('emoji','smile','Pilih emoji')+
    '<textarea id="draft" rows="1" placeholder="Tulis pesan di sini…" aria-label="Tulis pesan">'+esc(draft)+'</textarea><button class="send" type="submit" title="Kirim pesan" aria-label="Kirim pesan">'+icon('send')+'</button></form>'+
    '<div class="composer-note">Tekan <kbd>Enter</kbd> untuk mengirim · <kbd>Shift + Enter</kbd> untuk baris baru</div></div></main>';
}
function pageMain(){
  let body='';
  if(section==='contacts'){
    const saved=state.contacts?.[me]||[];
    const q=userQuery.trim().toLocaleLowerCase();
    const match=u=>!q||u.username.toLocaleLowerCase().includes(q)||u.name.toLocaleLowerCase().includes(q);
    const savedUsers=saved.map(x=>user(x)).filter(match);
    const discover=state.users.filter(u=>u.id!==me&&!saved.includes(u.id)).filter(match);
    const row=(u,action,label,extra='')=>'<div class="page-row">'+avatar(u,'',true)+'<div class="row-text"><b>'+esc(u.name)+'</b><div class="preview">@'+esc(u.username)+'</div></div><button class="secondary" data-action="'+action+'" data-id="'+u.id+'" '+extra+'>'+label+'</button>'+(action==='start-user'?'<button class="icon-btn" data-action="remove-contact" data-id="'+u.id+'" title="Hapus kontak" aria-label="Hapus kontak">'+icon('trash')+'</button>':'')+'</div>';
    body='<h2>Kontak</h2><p>Kelola kontak dan mulai percakapan.</p>'+
      '<div class="card"><h3>Temukan pengguna</h3><div class="searchbox">'+icon('search')+'<input id="user-search" placeholder="Cari username" value="'+esc(userQuery)+'" aria-label="Cari username"></div>'+
      (discover.length?discover.map(u=>row(u,'add-contact','Tambah')).join(''):'<p>Tidak ada pengguna yang cocok.</p>')+'</div>'+
      '<div class="card" style="margin-top:16px"><h3>Kontak tersimpan</h3>'+
      (savedUsers.length?savedUsers.map(u=>row(u,'start-user','Chat')).join(''):'<p>Belum ada kontak tersimpan.</p>')+'</div>';
  }else if(section==='statuses'){
    const active=state.statuses.filter(s=>Date.now()-new Date(s.time)<86400000);
    body='<h2>Status</h2><p>Bagikan pembaruan yang tersedia selama 24 jam.</p><button class="primary" data-action="new-status">Buat status</button><div class="cards">'+(active.map(s=>'<div class="card"><div class="page-row">'+avatar(user(s.user))+'<div class="row-text"><b>'+esc(user(s.user).name)+'</b><div class="preview">'+time(s.time)+'</div></div></div><p>'+esc(s.text)+'</p>'+(s.attachment?attachment({...s.attachment,id:s.id}):'')+'<button class="secondary" data-action="view-status" data-id="'+s.id+'">Lihat status</button></div>').join('')||'<div class="empty">Belum ada status aktif.</div>')+'</div>';
  }else if(section==='calls'){
    const calls=state.calls.filter(c=>c.from===me||c.to===me).slice().reverse();
    body='<h2>Riwayat panggilan</h2><p>Pilih kontak dari percakapan untuk memulai panggilan.</p><div class="card">'+(calls.map(c=>{
      const other=c.from===me?c.to:c.from;
      return '<div class="page-row">'+avatar(user(other))+'<div class="row-text"><b>'+esc(user(other).name)+'</b><div class="preview">'+(c.from===me?'Keluar':'Masuk')+' · '+esc(c.result)+' · '+dayLabel(c.time)+' '+time(c.time)+(c.duration?' · '+durationLabel(c.duration):'')+'</div></div>'+btn('call-again',c.mode==='video'?'video':'phone','Panggil lagi','data-id="'+esc(other)+'" data-mode="'+esc(c.mode)+'"')+'</div>';
    }).join('')||'<div class="empty">Belum ada panggilan.</div>')+'</div>';
  }else if(section==='settings'){
    body='<h2>Pengaturan</h2><p>Kelola profil dan preferensi akun Anda.</p><div class="card"><div class="page-row">'+avatar(mine(),'big')+'<div class="row-text"><b>'+esc(mine().name)+'</b><div class="preview">@'+esc(mine().username)+'</div></div><button class="secondary" data-action="profile">Edit profil</button></div><div class="page-row"><div class="row-text"><b>Keluar</b><div class="preview">Kembali ke halaman masuk.</div></div><button class="secondary" data-action="logout">Keluar</button></div><div class="page-row"><div class="row-text"><b>Bahasa</b></div><select id="language" aria-label="Bahasa"><option value="id" '+(state.settings.language==='id'?'selected':'')+'>Indonesia</option><option value="en" '+(state.settings.language==='en'?'selected':'')+'>English</option></select></div><div class="page-row"><div class="row-text"><b>Notifikasi browser</b></div><button class="secondary" data-action="notifications">'+(localStorage.getItem('wahid-notify')==='on'?'Nonaktifkan':'Aktifkan')+'</button></div></div>';
    body+='<div class="card" style="margin-top:16px"><div class="page-row"><div class="row-text"><b>Suara pesan</b></div><button class="secondary" data-action="sound">'+(localStorage.getItem('wahid-sound')==='on'?'Nonaktifkan':'Aktifkan')+'</button></div>'+
      (installPrompt?'<div class="page-row"><div class="row-text"><b>Pasang aplikasi</b></div><button class="secondary" data-action="install">Pasang</button></div>':'')+'</div>';
  }else if(section==='admin'){
    if(mine().role!=='admin'){
      body='<h2>Administrasi</h2><p>Akses admin diperlukan.</p>';
    }else{
    const activity=state.activity||[];
    const peak=Math.max(1,...activity.map(d=>d.count));
    body='<h2>Administrasi</h2><p>Ringkasan operasional ruang kerja demo.</p><div class="cards">'+[['Pengguna',state.users.length],['Percakapan',state.conversations.length],['Pesan',state.totalMessages??state.messages.length],['Laporan terbuka',state.reports.filter(r=>!r.resolved).length]].map(([l,n])=>'<div class="card"><h3>'+l+'</h3><div class="big-number">'+n+'</div></div>').join('')+'</div>'+
      '<div class="card" style="margin-bottom:16px"><h3>Aktivitas pesan 7 hari</h3><div class="activity-chart">'+activity.map(d=>'<div class="activity-column"><b>'+d.count+'</b><span style="height:'+Math.max(3,100*d.count/peak)+'px"></span><small>'+esc(d.day)+'</small></div>').join('')+'</div></div>'+
      '<div class="card"><h3>Laporan pengguna</h3>'+(state.reports.filter(r=>!r.resolved).map(r=>'<div class="page-row"><div class="row-text"><b>'+esc(r.subject)+'</b><div class="preview">'+esc(r.reason)+'</div></div><button class="secondary" data-action="resolve" data-id="'+r.id+'">Selesai</button></div>').join('')||'<p>Tidak ada laporan terbuka.</p>')+'<button class="secondary" data-action="system-settings">Pengaturan sistem</button></div>';
    body+='<div class="card" style="margin-top:16px"><h3>Manajemen pengguna</h3>'+state.users.map(u=>'<div class="page-row">'+avatar(u,'small')+'<div class="row-text"><b>'+esc(u.name)+'</b><div class="preview">@'+esc(u.username)+'</div></div><button class="secondary" data-action="admin-profile" data-id="'+u.id+'">Edit profil</button></div>').join('')+'</div>';
  }
  }
  return '<main class="main"><div class="page">'+body+'</div></main>';
}
function landingScreen(){
  const card=(ic,title,text)=>'<article class="landing-card"><div class="landing-icon">'+icon(ic)+'</div><h3>'+esc(title)+'</h3><p>'+esc(text)+'</p></article>';
  return '<div class="landing-shell">'+
    '<header class="landing-nav"><img src="'+appUrl('mark.svg')+'" width="36" height="36" alt=""><b>WahidChat</b>'+
      '<button type="button" class="landing-login" data-action="auth-mode" data-mode="login">Masuk</button></header>'+
    '<main class="landing">'+
      '<section class="landing-hero">'+
        '<span class="landing-badge">Percakapan pribadi &amp; grup</span>'+
        '<h1>Ruang percakapan yang aman untuk tim dan keluarga</h1>'+
        '<p>WahidChat mempertemukan Anda dan rekan dalam satu ruang: pesan teks, lampiran, undangan grup, status, hingga panggilan — berjalan lokal tanpa dependensi berat.</p>'+
        '<div class="landing-cta">'+
          '<button type="button" class="primary" data-action="auth-mode" data-mode="register">Daftar gratis</button>'+
          '<button type="button" class="secondary" data-action="auth-mode" data-mode="login">Sudah punya akun? Masuk</button>'+
        '</div>'+
        '<p class="landing-note">Akun contoh: <b>wahid</b> · kata sandi <b>wahid123</b></p>'+
      '</section>'+
      '<section class="landing-features">'+
        card('chat','Percakapan pribadi & grup','Mulai chat satu lawan satu atau buat grup, lengkap dengan kelola anggota dan pengaturan.')+
        card('paperclip','Lampiran besar','Kirim dokumen, foto, dan video hingga 10 MB per berkas; unduhan dijaga sesi akun.')+
        card('group','Undangan grup','Undang rekan lewat username; mereka tinggal menerima atau menolak undangan.')+
        card('search','Riwayat & pencarian','Riwayat dimuat bertahap dan pencarian menjangkau pesan lama.')+
        card('status','Status 24 jam','Bagikan status teks, foto, atau video yang bertahan 24 jam dengan notifikasi browser.')+
        card('phone','Panggilan WebRTC','Panggilan suara dan video langsung antar peramban, lengkap dengan riwayat durasi.')+
      '</section>'+
    '</main>'+
    '<footer class="landing-footer">Dibuat dengan Node.js tanpa dependensi tambahan · Data tersimpan di workspace lokal</footer>'+
  '</div>';
}
function authScreen(){
  const login=authMode==='login';
  const form=login?
    '<form class="auth-form" data-form="login" novalidate>'+
      '<label for="a-username">Username</label><input id="a-username" name="username" autocomplete="username" autocapitalize="none" spellcheck="false" required>'+
      '<label for="a-password">Password</label><input id="a-password" name="password" type="password" autocomplete="current-password" required>'+
      '<div class="form-error" role="alert" hidden></div>'+
      '<button class="primary auth-submit" type="submit">Masuk</button>'+
    '</form>':
    '<form class="auth-form" data-form="register" novalidate>'+
      '<label for="a-name">Nama</label><input id="a-name" name="name" autocomplete="name" required>'+
      '<label for="a-username">Username</label><input id="a-username" name="username" autocomplete="username" autocapitalize="none" spellcheck="false" required>'+
      '<label for="a-password">Password</label><input id="a-password" name="password" type="new-password" autocomplete="new-password" required>'+
      '<label for="a-confirm">Konfirmasi password</label><input id="a-confirm" name="confirm" type="password" autocomplete="new-password" required>'+
      '<div class="form-error" role="alert" hidden></div>'+
      '<button class="primary auth-submit" type="submit">Daftar</button>'+
    '</form>';
  return '<main class="account-screen"><section class="account-panel">'+
    '<button type="button" class="auth-back" data-action="landing">'+icon('back')+'Kembali</button>'+
    '<img src="'+appUrl('mark.svg')+'" width="54" height="54" alt="">'+
    '<h1>Selamat datang di WahidChat</h1>'+
    '<p>'+(login?'Masuk dengan akun Anda untuk melanjutkan percakapan.':'Buat akun baru untuk memulai percakapan.')+'</p>'+
    '<div class="auth-tabs" role="tablist" aria-label="Pilih halaman akun">'+
      '<button type="button" class="auth-tab'+(login?' active':'')+'" data-action="auth-mode" data-mode="login" role="tab" aria-selected="'+login+'">Masuk</button>'+
      '<button type="button" class="auth-tab'+(login?'':' active')+'" data-action="auth-mode" data-mode="register" role="tab" aria-selected="'+(!login)+'">Daftar</button>'+
    '</div>'+form+
    '<p class="auth-hint">Akun contoh: <b>wahid</b> · kata sandi <b>wahid123</b></p>'+
    '</section></main>';
}
function render(){
  if(!authenticated){
    document.querySelector('#app').innerHTML=authView==='landing'?landingScreen():authScreen();
    localize(document.querySelector('#app'));
    return;
  }
  if(!state)return;
  const oldThread=document.querySelector('#thread'), oldTop=oldThread?.scrollTop||0;
  const nearBottom=!oldThread||oldThread.scrollHeight-oldThread.clientHeight-oldTop<65;
  const active=document.activeElement, activeId=active?.id, selection=active?.selectionStart;
  document.querySelector('#app').innerHTML='<div class="shell '+(mobileChat?'mobile-chat':'')+'">'+rail()+sidebar()+(section==='chat'?chatMain():pageMain())+'</div>';
  localize(document.querySelector('#app'));
  const thread=document.querySelector('#thread');
  if(thread)thread.scrollTop=(nearBottom||lastThread!==current)?thread.scrollHeight:oldTop;
  lastThread=current;
  if(activeId){const el=document.getElementById(activeId);if(el){el.focus({preventScroll:true});if(typeof selection==='number'&&el.setSelectionRange)el.setSelectionRange(selection,selection);}}
}
function dialog(heading,html){
  document.querySelector('#overlay').innerHTML='<div class="overlay"><section class="dialog" role="dialog" aria-modal="true" aria-label="'+esc(heading)+'"><div class="dialog-head"><h2>'+esc(heading)+'</h2>'+btn('dismiss','close','Tutup')+'</div>'+html+'</section></div>';
  localize(document.querySelector('#overlay'));
  document.querySelector('.dialog input,.dialog textarea,.dialog button')?.focus();
}
function dismiss(){if(call||incoming)return;clearTimeout(storyTimer);storyState=null;document.querySelector('#overlay').innerHTML='';}
const menuItem=(action,i,label,extra='')=>'<button data-action="'+action+'" '+extra+'>'+icon(i)+esc(label)+'</button>';
function menu(heading,items){dialog(heading,'<div class="menu-list">'+items.join('')+'</div>');}
function formDialog(heading,fields,kind,extra=''){
  dialog(heading,'<form data-form="'+kind+'" '+extra+'>'+fields+'<div class="dialog-actions"><button type="button" class="secondary" data-action="dismiss">Batal</button><button class="primary" type="submit">Simpan</button></div></form>');
}
const field=(label,name,value='',type='text')=>'<label for="f-'+name+'">'+esc(label)+'</label><input id="f-'+name+'" name="'+name+'" type="'+type+'" value="'+esc(value)+'">';
async function openChat(cid){
  current=cid;section='chat';mobileChat=true;filter='all';query='';threadQuery='';searchThread=false;reply=null;draft='';pendingFile=null;dismiss();render();await act('read',{cid});
}
async function startUser(uid){
  const cid=await act('conversation',{members:[uid]});await openChat(cid);
}
async function sendMessage(){
  if(!draft.trim()&&!pendingFile)return;
  const text=draft, attachment=pendingFile, replying=reply;
  const item={id:makeId(),cid:current,from:me,text,attachment,reply:replying,time:new Date().toISOString()};
  await storeOp('outbox','put',item);
  outbox.push(item);
  draft='';pendingFile=null;reply=null;render();
  flushOutbox();
  document.querySelector('#draft')?.focus();
}
const emojis=['😀','😊','😂','🥰','😍','😎','👍','👏','🙌','❤️','✨','🔥','🎉','🙏','👋','💚','🤔','👌','🚀','💯','🙂','😄','🌟','✅'];
function emojiPicker(callback){
  dialog('Pilih emoji','<div class="emoji-grid">'+emojis.map((e,i)=>'<button data-action="pick-emoji" data-index="'+i+'">'+e+'</button>').join('')+'</div>');
  emojiCallback=callback;
}
let emojiCallback=null;
function readFile(file){
  if(file.size>state.settings.uploadMB*1024*1024){toast('File melebihi batas '+state.settings.uploadMB+' MB');return;}
  if(!file.size){toast('File kosong');return;}
  pendingFile={name:file.name,type:file.type,size:file.size,blob:file};render();document.querySelector('#draft')?.focus();
}
function chooseFile(){
  const input=document.createElement('input');input.type='file';input.accept='image/*,video/*,audio/*,application/*,text/*,.doc,.docx,.xls,.xlsx,.ppt,.pptx,.pdf,.txt,.mkv,.mov';
  input.onchange=()=>{if(input.files[0])readFile(input.files[0]);};input.click();
}
function messageMenu(mid){
  const m=messageById(mid);if(!m)return;
  const extra='data-mid="'+mid+'"';
  const items=[menuItem('reply','reply','Balas',extra),menuItem('message-react','smile','Beri reaksi',extra),menuItem('forward','send','Teruskan',extra)];
  if(m.from===me)items.push(menuItem('edit','edit','Edit pesan',extra),menuItem('delete','trash','Hapus pesan',extra));
  menu('Opsi pesan',items);
}
function chatInfo(){
  const c=conv(current), f=flag(c);
  const items=[menuItem('flag','pin',f.pin?'Lepas sematan':'Sematkan percakapan','data-key="pin"'),menuItem('flag','archive',f.archive?'Keluarkan dari arsip':'Arsipkan percakapan','data-key="archive"'),menuItem('flag','mute',f.mute?'Aktifkan suara':'Bisukan percakapan','data-key="mute"')];
  if(c.group&&c.owner===me)items.push(menuItem('group-edit','edit','Kelola grup'));
  if(c.group&&c.owner===me)items.push(menuItem('invite-group','group','Undang anggota'));
  if(c.group)items.push(menuItem('leave-group','back','Keluar dari grup'));
  items.push(menuItem('report','info','Laporkan percakapan'));
  menu(title(c),items);
}
function composeDialog(){
  const people=state.users.filter(u=>u.id!==me);
  dialog('Percakapan baru','<div class="menu-list">'+people.map(u=>'<button data-action="start-user" data-id="'+u.id+'">'+avatar(u,'small',true)+'<span>'+esc(u.name)+'</span></button>').join('')+
    '<button data-action="new-group">'+icon('group')+'Buat grup</button></div>');
}
function groupDialog(edit=false){
  const c=edit?conv(current):null;
  const fields=field('Nama grup','title',c?.title||'')+(edit?'<label>Foto grup</label><input type="file" name="photo" accept="image/*">':'')+'<label>Anggota</label>'+state.users.filter(u=>u.id!==me).map(u=>'<label><input type="checkbox" name="members" value="'+u.id+'" '+(c?.members.includes(u.id)?'checked':'')+'> '+esc(u.name)+'</label>').join('');
  formDialog(edit?'Kelola grup':'Buat grup',fields,edit?'group-edit':'group-new');
}
function inviteDialog(){
  const c=conv(current);
  const people=state.users.filter(u=>!c.members.includes(u.id));
  formDialog('Undang anggota',people.map(u=>'<label><input type="checkbox" name="targets" value="'+u.id+'"> '+esc(u.name)+'</label>').join('')||'<p>Tidak ada pengguna lain.</p>','invite');
}
function invitationsDialog(){
  const invites=(state.invitations||[]).filter(i=>i.target===me&&i.status==='pending');
  dialog('Undangan grup','<div class="menu-list">'+invites.map(i=>'<div class="page-row"><div class="row-text">'+esc(conv(i.cid)?.title||'Grup')+'</div><button class="secondary" data-action="accept-invite" data-id="'+i.id+'">Terima</button><button class="secondary" data-action="decline-invite" data-id="'+i.id+'">Tolak</button></div>').join('')+'</div>');
}
function profileDialog(){
  formDialog('Profil',field('Nama','name',mine().name)+field('Username','username',mine().username)+field('Nomor telepon','phone',mine().phone||'','tel')+field('Bio','bio',mine().bio)+'<label>Foto profil</label><input type="file" name="photo" accept="image/*">','profile');
}
let storyState=null,storyTimer;
async function openStory(id){
  const stories=state.statuses.filter(s=>Date.now()-new Date(s.time)<86400000).sort((a,b)=>new Date(a.time)-new Date(b.time));
  const index=stories.findIndex(s=>s.id===id);if(index<0){dismiss();toast('Status sudah kedaluwarsa');return;}
  clearTimeout(storyTimer);storyState={ids:stories.map(s=>s.id),index};
  const s=stories[index],a=s.attachment;
  if(!s.views.includes(me))await act('statusView',{sid:id});
  const media=a?.type?.startsWith('image/')?'<img src="'+esc(localUrl(a.url))+'" alt="Status">':
    a?.type?.startsWith('video/')?'<video src="'+esc(localUrl(a.url))+'" controls autoplay playsinline></video>':'';
  dialog(user(s.user).name,'<div class="story-progress">'+stories.map((_,i)=>'<span class="'+(i<=index?'filled':'')+'"></span>').join('')+'</div>'+
    '<div class="story-content">'+media+(s.text?'<p>'+esc(s.text)+'</p>':'')+'</div>'+
    '<div class="dialog-actions"><button class="secondary" data-action="story-prev" '+(index===0?'disabled':'')+'>Sebelumnya</button><button class="secondary" data-action="story-next">'+(index===stories.length-1?'Selesai':'Berikutnya')+'</button></div>'+
    (s.user===me?'<div class="story-viewers"><b>'+s.views.length+' penonton</b>'+s.views.map(uid=>'<span>'+esc(user(uid).name)+'</span>').join('')+'<button class="secondary" data-action="delete-status" data-id="'+id+'">Hapus status</button></div>':''));
  const video=document.querySelector('.story-content video');
  if(video){video.addEventListener('ended',()=>moveStory(1),{once:true});}
  else storyTimer=setTimeout(()=>moveStory(1),10000);
}
function moveStory(delta){
  if(!storyState)return;
  const id=storyState.ids[storyState.index+delta];
  if(id)openStory(id).catch(err=>toast(err.message));else if(delta>0)dismiss();
}
async function onAction(el){
  const a=el.dataset.action, id=el.dataset.id, mid=el.dataset.mid;
  switch(a){
    case 'dismiss':dismiss();break;
    case 'nav':section=el.dataset.section;mobileChat=false;render();break;
    case 'back':mobileChat=false;render();break;
    case 'filter':filter=el.dataset.value;render();break;
    case 'open-chat':await openChat(id);break;
    case 'compose':composeDialog();break;
    case 'start-user':await startUser(id);break;
    case 'new-group':groupDialog();break;
    case 'group-edit':groupDialog(true);break;
    case 'invite-group':inviteDialog();break;
    case 'invitations':invitationsDialog();break;
    case 'accept-invite':case 'decline-invite':
      await act('invitation',{iid:id,accept:a==='accept-invite'});dismiss();break;
    case 'leave-group':
      dialog('Keluar dari grup','<p>Keluar dari '+esc(title(conv(current)))+'?</p><div class="dialog-actions"><button class="secondary" data-action="dismiss">Batal</button><button class="primary" data-action="confirm-leave">Keluar dari grup</button></div>');break;
    case 'confirm-leave':
      await act('leave-group',{cid:current});current='';dismiss();render();break;
    case 'add-contact':case 'remove-contact':
      await act('contact',{target:id,add:a==='add-contact'});break;
    case 'older':{
      const items=state.messages.filter(m=>m.cid===current);
      const r=await fetch(appUrl('api/history?'+new URLSearchParams({cid:current,before:items[0].id})));
      const older=await r.json(), thread=document.querySelector('#thread'), height=thread.scrollHeight, top=thread.scrollTop;
      state.messages=mergeMessages(state.messages,older.messages||[]);render();
      const next=document.querySelector('#thread');next.scrollTop=top+next.scrollHeight-height;break;
    }
    case 'profile':profileDialog();break;
    case 'admin-profile':{
      const u=user(id);
      formDialog('Edit profil pengguna',field('Nama','name',u.name)+field('Username','username',u.username)+field('Nomor telepon','phone',u.phone||'','tel')+field('Bio','bio',u.bio),'admin-profile','data-user="'+u.id+'"');break;
    }
    case 'auth-mode':authMode=el.dataset.mode;authView='auth';render();document.querySelector('.auth-form input')?.focus();break;
    case 'landing':authView='landing';render();break;
    case 'logout':
      if(call||incoming){toast('Akhiri panggilan terlebih dahulu');break;}
      try{await fetch(appUrl('api/logout'),{method:'POST'});}catch{}
      authenticated=false;me='';current='';section='chat';sessionStorage.removeItem('wahid-user');
      authView='landing';
      draft='';reply=null;pendingFile=null;query='';userQuery='';dismiss();
      storeOp('cache','delete','state').catch(()=>{});
      render();break;
    case 'thread-search':searchThread=true;render();document.querySelector('#thread-search')?.focus();break;
    case 'close-search':searchThread=false;threadQuery='';render();break;
    case 'chat-info':chatInfo();break;
    case 'flag':await act('flag',{cid:current,key:el.dataset.key});dismiss();toast('Pengaturan percakapan diperbarui');break;
    case 'attach':chooseFile();break;
    case 'emoji':emojiPicker(e=>{draft+=e;render();document.querySelector('#draft')?.focus();});break;
    case 'pick-emoji':dismiss();emojiCallback?.(emojis[Number(el.dataset.index)]);break;
    case 'cancel-file':pendingFile=null;render();break;
    case 'retry-outbox':uploadStatus.delete(mid);render();flushOutbox();break;
    case 'cancel-reply':reply=null;render();break;
    case 'message-menu':messageMenu(mid);break;
    case 'reply':reply=mid;dismiss();render();document.querySelector('#draft')?.focus();break;
    case 'message-react':emojiPicker(e=>act('react',{mid,emoji:e}));break;
    case 'react':await act('react',{mid,emoji:el.dataset.emoji});break;
    case 'edit':{
      const m=messageById(mid);
      formDialog('Edit pesan','<label>Pesan</label><textarea name="text" rows="4">'+esc(m.text)+'</textarea>','edit','data-mid="'+mid+'"');break;
    }
    case 'delete':await act('delete',{mid});dismiss();toast('Pesan dihapus');break;
    case 'forward':
      dialog('Teruskan ke','<div class="menu-list">'+state.conversations.filter(c=>c.members.includes(me)).map(c=>'<button data-action="forward-to" data-id="'+c.id+'" data-mid="'+mid+'">'+cAvatar(c,'small')+esc(title(c))+'</button>').join('')+'</div>');break;
    case 'forward-to':{
      const m=messageById(mid);await act('send',{cid:id,text:m.text,attachment:m.attachment});dismiss();toast('Pesan diteruskan');break;
    }
    case 'attachment':{
      const a=messageById(mid)?.attachment||state.statuses.find(s=>s.id===id)?.attachment;if(!a)break;
      let preview=a.preview==='brand'?'<div class="brand-preview"><div class="brand-copy"><small>BRAND STUDY / 02</small><b>Form &amp; Field</b></div></div>':a.type?.startsWith('image/')?'<img class="media-preview" src="'+esc(localUrl(a.url))+'">':a.type?.startsWith('video/')?'<video class="media-preview" controls src="'+esc(localUrl(a.url))+'"></video>':a.type?.startsWith('audio/')?'<audio controls src="'+esc(localUrl(a.url))+'"></audio>':'';
      dialog(a.name,preview+'<div class="dialog-actions"><button class="primary" data-action="download-attachment" data-id="'+esc(id)+'" data-mid="'+esc(mid)+'">Unduh file</button></div>');break;
    }
    case 'download-attachment':{
      const attachment=messageById(mid)?.attachment||state.statuses.find(s=>s.id===id)?.attachment;
      try{await downloadAttachment(attachment);}catch(err){toast(err.message||'Unduhan gagal');}break;
    }
    case 'new-status':formDialog('Buat status','<label>Isi status</label><textarea name="text" rows="4"></textarea><label>Foto atau video</label><input type="file" name="media" accept="image/*,video/*">','status');break;
    case 'view-status':{
      await openStory(id);break;
    }
    case 'story-prev':moveStory(-1);break;
    case 'story-next':moveStory(1);break;
    case 'delete-status':await act('statusDelete',{sid:id});dismiss();break;
    case 'report':formDialog('Laporkan percakapan','<label>Alasan</label><textarea name="reason" required></textarea>','report');break;
    case 'resolve':await act('resolve',{rid:id});break;
    case 'system-settings':formDialog('Pengaturan sistem',field('Batas file (MB)','uploadMB',state.settings.uploadMB,'number'),'settings');break;
    case 'notifications':
      if(localStorage.getItem('wahid-notify')==='on'){localStorage.setItem('wahid-notify','off');render();break;}
      if(!('Notification' in window)){toast('Notifikasi tidak didukung browser ini');break;}
      if(await Notification.requestPermission()==='granted'){localStorage.setItem('wahid-notify','on');render();}
      else toast('Izin notifikasi belum diberikan');
      break;
    case 'sound':
      localStorage.setItem('wahid-sound',localStorage.getItem('wahid-sound')==='on'?'off':'on');
      if(localStorage.getItem('wahid-sound')==='on')playTone();
      render();break;
    case 'install':
      if(installPrompt){await installPrompt.prompt();installPrompt=null;render();}break;
    case 'call-audio':await startCall('audio');break;
    case 'call-video':await startCall('video');break;
    case 'call-again':await startCall(el.dataset.mode,id);break;
    case 'accept-call':await acceptCall();break;
    case 'reject-call':await endCall('Ditolak');break;
    case 'end-call':await endCall('Selesai');break;
    case 'toggle-mic':if(call?.stream){call.stream.getAudioTracks().forEach(t=>t.enabled=!t.enabled);updateCallControls();}break;
    case 'toggle-cam':if(call?.stream){call.stream.getVideoTracks().forEach(t=>t.enabled=!t.enabled);updateCallControls();}break;
    case 'play-media':await document.querySelector('#remote-media')?.play();el.hidden=true;break;
  }
}
document.addEventListener('click',e=>{
  const el=e.target.closest('[data-action]');
  if(el){e.preventDefault();Promise.resolve(onAction(el)).catch(err=>toast(err.message));}
  else if(e.target.classList.contains('overlay'))dismiss();
});
document.addEventListener('input',e=>{
  if(e.target.id==='draft'){draft=e.target.value;announceTyping();}
  if(e.target.id==='user-search'){userQuery=e.target.value;render();}
  if(e.target.id==='chat-search'){
    query=e.target.value;searchMatches.clear();document.querySelector('#chat-list').innerHTML=chatRows();
    clearTimeout(searchTimer);const q=query;
    if(q.trim())searchTimer=setTimeout(async()=>{
      try{const found=await findMessages(q);if(query!==q)return;searchMatches=new Set(found.map(m=>m.cid));const list=document.querySelector('#chat-list');if(list)list.innerHTML=chatRows();}catch(err){toast(err.message);}
    },250);
  }
  if(e.target.id==='thread-search'){
    threadQuery=e.target.value;threadResults=[];render();clearTimeout(threadTimer);
    const q=threadQuery,cid=current;
    if(q.trim())threadTimer=setTimeout(async()=>{
      try{const found=await findMessages(q,cid);if(threadQuery===q&&current===cid){threadResults=found.reverse();render();}}catch(err){toast(err.message);}
    },250);
  }
});
document.addEventListener('change',e=>{if(e.target.id==='language')act('settings',{language:e.target.value}).catch(err=>toast(err.message));});
function fileData(file){
  if(!file?.size)return Promise.resolve(null);
  if(file.size>state.settings.uploadMB*1024*1024)return Promise.reject(Error('File melebihi batas ukuran'));
  return new Promise((resolve,reject)=>{const r=new FileReader();r.onload=()=>resolve({name:file.name,type:file.type,size:file.size,url:r.result});r.onerror=reject;r.readAsDataURL(file);});
}
document.addEventListener('keydown',e=>{
  if(e.key==='Escape'){if(call||incoming)endCall(call?'Selesai':'Ditolak').catch(err=>toast(err.message));else dismiss();}
  if(e.target.id==='draft'&&e.key==='Enter'&&!e.shiftKey&&!e.isComposing){e.preventDefault();sendMessage().catch(err=>toast(err.message));}
});
document.addEventListener('submit',async e=>{
  e.preventDefault();
  try{
    if(e.target.id==='composer'){await sendMessage();return;}
    const f=e.target.dataset.form, data=new FormData(e.target), obj=Object.fromEntries(data);
    if(f==='login'||f==='register'){
      const box=e.target.querySelector('.form-error'), button=e.target.querySelector('button[type=submit]');
      const fail=message=>{if(box){box.textContent=message;box.hidden=false;}if(button){button.disabled=false;button.textContent=f==='login'?'Masuk':'Daftar';}};
      if(f==='login'&&!obj.username?.trim()||f==='login'&&!obj.password){fail('Username dan password wajib diisi');return;}
      if(f==='register'&&(!obj.name?.trim()||!obj.username?.trim()||!obj.password||!obj.confirm)){fail('Nama, username, password, dan konfirmasi wajib diisi');return;}
      if(f==='register'&&obj.password!==obj.confirm){fail('Konfirmasi password berbeda');return;}
      if(f==='register'&&String(obj.password).length<6){fail('Password minimal 6 karakter');return;}
      if(button){button.disabled=true;button.textContent='Memproses…';}
      try{
        const r=await fetch(appUrl('api/'+f),{method:'POST',headers:{'Content-Type':'application/json'},body:JSON.stringify({name:obj.name,username:obj.username,password:obj.password,confirm:obj.confirm})});
        const result=await r.json().catch(()=>({}));
        if(!r.ok)throw Error(result.error||'Permintaan gagal');
        await enterApp(result.user);
      }catch(err){fail(err.message||'Permintaan gagal');}
      return;
    }
    if(f==='profile'){const photo=await fileData(data.get('photo'));await act('profile',{name:obj.name,username:obj.username,phone:obj.phone,bio:obj.bio,photo:photo?.url});}
    if(f==='admin-profile')await act('admin-profile',{target:e.target.dataset.user,name:obj.name,username:obj.username,phone:obj.phone,bio:obj.bio});
    if(f==='group-new'){const cid=await act('conversation',{group:true,title:obj.title,members:data.getAll('members')});await openChat(cid);return;}
    if(f==='invite')await act('invite',{cid:current,targets:data.getAll('targets')});
    if(f==='group-edit'){const photo=await fileData(data.get('photo'));await act('group',{cid:current,title:obj.title,members:data.getAll('members'),photo:photo?.url});}
    if(f==='edit')await act('edit',{mid:e.target.dataset.mid,text:obj.text});
    if(f==='status'){const media=data.get('media');const attachment=media?.size?await uploadAttachment({name:media.name,type:media.type,blob:media}):null;if(!obj.text?.trim()&&!attachment)throw Error('Isi status masih kosong');await act('status',{text:obj.text,attachment});}
    if(f==='report')await act('report',{subject:title(conv(current)),reason:obj.reason});
    if(f==='settings')await act('settings',{uploadMB:obj.uploadMB});
    dismiss();toast('Perubahan disimpan');
  }catch(err){toast(err.message);}
});
const clientId=makeId();
let call=null, incoming=null;
let installPrompt=null, audioContext;
window.addEventListener('beforeinstallprompt',e=>{e.preventDefault();installPrompt=e;if(state)render();});
function playTone(){
  try{
    audioContext??=new AudioContext();
    const oscillator=audioContext.createOscillator(),gain=audioContext.createGain(),t=audioContext.currentTime;
    oscillator.type='sine';oscillator.frequency.setValueAtTime(660,t);oscillator.frequency.setValueAtTime(880,t+.08);
    gain.gain.setValueAtTime(.035,t);gain.gain.exponentialRampToValueAtTime(.001,t+.2);
    oscillator.connect(gain);gain.connect(audioContext.destination);oscillator.start(t);oscillator.stop(t+.2);
  }catch{}
}
const earlyCandidates=new Map();
let signalQueue=Promise.resolve();
let typingAt=0, typingTimer;
function announceTyping(){
  const c=conv(current);if(!c||Date.now()-typingAt<1000)return;
  typingAt=Date.now();
  for(const target of c.members.filter(u=>u!==me))signal(target,'typing',{cid:c.id}).catch(()=>{});
}
async function signal(to,kind,payload={}){
  const r=await fetch(appUrl('api/signal'),{method:'POST',headers:{'Content-Type':'application/json'},body:JSON.stringify({from:me,to,clientId,kind,...payload})});
  if(!r.ok)throw Error('Panggilan tidak dapat dihubungkan');
}
function durationLabel(seconds){
  const n=Math.max(0,Math.floor(seconds||0));
  return String(Math.floor(n/60)).padStart(2,'0')+':'+String(n%60).padStart(2,'0');
}
async function mediaPeer(other,mode,details){
  if(!navigator.mediaDevices?.getUserMedia)throw Error('Perangkat media tidak tersedia di browser ini');
  const stream=await navigator.mediaDevices.getUserMedia({audio:true,video:mode==='video'});
  const pc=new RTCPeerConnection();
  const session={other,mode,stream,pc,ice:[],...details};
  call=session;
  stream.getTracks().forEach(t=>pc.addTrack(t,stream));
  pc.onicecandidate=e=>{if(e.candidate)signal(other,'ice',{callId:session.id,candidate:e.candidate.toJSON()}).catch(()=>{});};
  pc.ontrack=e=>{
    session.remote=e.streams[0];
    const remote=document.querySelector('#remote-media');if(remote){remote.srcObject=session.remote;remote.play().catch(()=>{const b=document.querySelector('#play-media');if(b)b.hidden=false;});}
  };
  pc.onconnectionstatechange=()=>{
    if(call!==session)return;
    if(pc.connectionState==='connected'){
      session.connectedAt??=Date.now();clearTimeout(session.timeout);updateCallControls();
    }else if(pc.connectionState==='failed')endCall('Gagal').catch(err=>toast(err.message));
  };
  return session;
}
function callDialog(){
  dialog('Panggilan '+(call.mode==='video'?'video':'suara'),'<p>'+esc(user(call.other).name)+'</p><div id="call-status" class="call-status"></div>'+
    (call.mode==='video'?'<div class="call-video"><video id="remote-media" autoplay playsinline></video><video id="local-media" autoplay muted playsinline></video></div>':'<audio id="remote-media" autoplay></audio>')+
    '<button id="play-media" class="secondary" data-action="play-media" hidden>Putar media</button>'+
    '<div class="dialog-actions"><button class="secondary" data-action="toggle-mic" id="mic-control">Mikrofon</button>'+
    (call.mode==='video'?'<button class="secondary" data-action="toggle-cam" id="cam-control">Kamera</button>':'')+
    '<button class="primary" data-action="end-call" style="background:#a74338">Akhiri</button></div>');
  document.querySelector('.dialog-head [data-action="dismiss"]').dataset.action='end-call';
  const local=document.querySelector('#local-media');if(local)local.srcObject=call.stream;
  updateCallControls();
  call.clock=setInterval(updateCallControls,1000);
}
function updateCallControls(){
  if(!call)return;
  const status=document.querySelector('#call-status');
  if(status)status.textContent=call.connectedAt?'Terhubung · '+durationLabel((Date.now()-call.connectedAt)/1000):'Menghubungkan…';
  const mic=document.querySelector('#mic-control'),cam=document.querySelector('#cam-control');
  if(mic){const on=call.stream.getAudioTracks().some(t=>t.enabled);mic.textContent=on?'Matikan mikrofon':'Nyalakan mikrofon';mic.setAttribute('aria-pressed',String(!on));}
  if(cam){const on=call.stream.getVideoTracks().some(t=>t.enabled);cam.textContent=on?'Matikan kamera':'Nyalakan kamera';cam.setAttribute('aria-pressed',String(!on));}
}
async function startCall(mode,recipient){
  if(call)return;
  const other=recipient||peer(conv(current)).id;
  const session=await mediaPeer(other,mode,{id:makeId(),from:me,to:other});
  try{
    callDialog();
    const offer=await session.pc.createOffer();await session.pc.setLocalDescription(offer);
    await signal(other,'offer',{callId:session.id,mode,description:session.pc.localDescription.toJSON()});
    session.timeout=setTimeout(()=>{if(call===session&&!session.connectedAt)endCall('Tidak dijawab').catch(()=>{});},35000);
  }catch(err){await endCall('Gagal',false);throw err;}
}
async function acceptCall(){
  if(!incoming)return;
  const inc=incoming;
  const session=await mediaPeer(inc.from,inc.mode,{id:inc.callId,from:inc.from,to:me});
  incoming=null;
  try{
    callDialog();await session.pc.setRemoteDescription(inc.description);
    for(const candidate of inc.ice||[])await session.pc.addIceCandidate(candidate);
    const answer=await session.pc.createAnswer();await session.pc.setLocalDescription(answer);
    await signal(inc.from,'answer',{callId:session.id,description:session.pc.localDescription.toJSON()});
  }catch(err){await endCall('Gagal');throw err;}
}
async function endCall(result,notify=true){
  const session=call, inc=incoming;
  const other=session?.other||inc?.from,mode=session?.mode||inc?.mode;
  const callId=session?.id||inc?.callId,from=session?.from||inc?.from,to=session?.to||me;
  if(session){clearInterval(session.clock);clearTimeout(session.timeout);session.stream.getTracks().forEach(t=>t.stop());session.pc.close();}
  call=null;incoming=null;dismiss();
  if(other){
    const duration=session?.connectedAt?Math.floor((Date.now()-session.connectedAt)/1000):0;
    if(notify)await signal(other,'end',{callId,result}).catch(()=>{});
    await act('call',{callId,from,to,mode,result,duration});
  }
}
async function receiveSignal(s){
  if(!authenticated)return;
  if(s.to!==me||s.clientId===clientId)return;
  if(s.kind==='typing'){
    if(section==='chat'&&current===s.cid){
      const status=document.querySelector('.online-text');
      if(status){status.textContent=user(s.from).name+' sedang mengetik…';clearTimeout(typingTimer);typingTimer=setTimeout(()=>render(),2200);}
    }
    return;
  }
  if(s.kind==='offer'&&!call&&!incoming){
    const key=s.from+'|'+(s.callId||'');
    incoming={...s,callId:s.callId||makeId(),ice:earlyCandidates.get(key)||[]};earlyCandidates.delete(key);
    dialog('Panggilan masuk','<p>'+esc(user(s.from).name)+' · '+(s.mode==='video'?'Video':'Suara')+'</p><div class="dialog-actions"><button class="secondary" data-action="reject-call">Tolak</button><button class="primary" data-action="accept-call">Terima</button></div>');
    document.querySelector('.dialog-head [data-action="dismiss"]').dataset.action='reject-call';
  }else if(s.kind==='answer'&&call&&call.other===s.from&&(!s.callId||call.id===s.callId)){
    await call.pc.setRemoteDescription(s.description);
    for(const c of call.ice)await call.pc.addIceCandidate(c);call.ice=[];
  }else if(s.kind==='ice'&&(!call||!s.callId||call.id===s.callId)){
    if(call?.other===s.from&&call.pc.remoteDescription)await call.pc.addIceCandidate(s.candidate);
    else if(call?.other===s.from)call.ice.push(s.candidate);
    else if(incoming?.from===s.from&&(!s.callId||incoming.callId===s.callId))incoming.ice.push(s.candidate);
    else {const key=s.from+'|'+(s.callId||''),list=earlyCandidates.get(key)||[];list.push(s.candidate);earlyCandidates.set(key,list);setTimeout(()=>earlyCandidates.delete(key),15000);}
  }else if(s.kind==='end'&&(call?.other===s.from||incoming?.from===s.from)&&(!s.callId||s.callId===(call?.id||incoming?.callId)))await endCall(s.result||'Selesai',false);
}
function handleUpdate(data){
  if(!authenticated||!state)return;
  if(data.kind==='state'){
    const known=new Set(state.messages.map(m=>m.id));
    const fresh=data.state.messages.filter(m=>!known.has(m.id)&&m.from!==me&&data.state.conversations.some(c=>c.id===m.cid&&c.members.includes(me)));
    const incomingIds=new Set(data.state.messages.map(m=>m.id));
    const retained=state.messages.filter(m=>!incomingIds.has(m.id));
    const changed=new Map((data.changes||[]).map(m=>[m.id,m]));
    for(let i=0;i<retained.length;i++)if(changed.has(retained[i].id))retained[i]=changed.get(retained[i].id);
    state=data.state;
    if(retained.length)state.messages=mergeMessages(retained,state.messages);
    cacheState();
    for(const m of fresh){
      const c=conv(m.cid);
      if(localStorage.getItem('wahid-sound')==='on'&&!flag(c).mute&&(document.hidden||section!=='chat'||current!==m.cid))playTone();
      if(localStorage.getItem('wahid-notify')==='on'&&Notification.permission==='granted'&&(document.hidden||section!=='chat'||current!==m.cid)&&!flag(c).mute){
        try{new Notification(title(c),{body:m.text||m.attachment?.name||'Pesan baru',icon:appUrl('mark.svg')});}catch{}
      }
      if(!document.hidden&&section==='chat'&&current===m.cid)act('read',{cid:m.cid}).catch(()=>{});
    }
    render();
  }
  if(data.kind==='signal')signalQueue=signalQueue.then(()=>receiveSignal(data)).catch(err=>toast(err.message));
}
let polling=false;
function startPolling(){
  if(polling||!authenticated)return;
  polling=true;
  let instance='',revision=-1,sequence=0;
  const poll=async()=>{
    if(!authenticated){polling=false;return;}
    try{
      const params=new URLSearchParams({instance,revision:String(revision),sequence:String(sequence)});
      const r=await fetch(appUrl('api/updates?'+params),{cache:'no-store'});
      if(r.status===401){authenticated=false;me='';sessionStorage.removeItem('wahid-user');render();polling=false;return;}
      if(!r.ok)throw Error('Pembaruan gagal');
      const update=await r.json();
      instance=update.instance;revision=update.revision;sequence=update.sequence;
      if(update.state)handleUpdate({kind:'state',state:update.state,changes:update.changes});
      for(const signal of update.signals)handleUpdate(signal);
      if(outbox.length)flushOutbox();
    }catch{}
    if(authenticated)setTimeout(poll,1200);else polling=false;
  };
  poll();
}
async function enterApp(userId){
  const r=await fetch(appUrl('api/state'));
  if(r.status===401)throw Error('Silakan masuk terlebih dahulu');
  if(!r.ok)throw Error('Gagal memuat data percakapan');
  state=await r.json();cacheState();
  me=userId;authenticated=true;sessionStorage.setItem('wahid-user',me);
  current=state.conversations.filter(c=>c.members.includes(me)).sort((a,b)=>new Date(b.updatedAt)-new Date(a.updatedAt))[0]?.id||'';
  section='chat';mobileChat=false;filter='all';query='';userQuery='';threadQuery='';searchThread=false;draft='';reply=null;pendingFile=null;
  dismiss();render();startPolling();flushOutbox();
}
async function init(){
  try{outbox=await storeOp('outbox','getAll');}catch{}
  window.addEventListener('online',flushOutbox);
  if('serviceWorker' in navigator)navigator.serviceWorker.register(appUrl('sw.js')).catch(()=>{});
  let sessionUser=null;
  try{
    const r=await fetch(appUrl('api/session'),{cache:'no-store'});
    if(r.ok)sessionUser=(await r.json()).user;
    else sessionStorage.removeItem('wahid-user');
  }catch{sessionUser=sessionStorage.getItem('wahid-user');}
  if(sessionUser){
    try{
      const r=await fetch(appUrl('api/state'));
      if(r.ok)state=await r.json();
      else if(r.status===401)sessionUser=null;
    }catch{}
    if(!state&&sessionUser){try{state=(await storeOp('cache','get','state'))?.value;}catch{}}
    if(state){me=sessionUser;authenticated=true;sessionStorage.setItem('wahid-user',me);cacheState();}
  }
  if(!authenticated){render();return;}
  if(!conv(current)?.members.includes(me))current=state.conversations.filter(c=>c.members.includes(me)).sort((a,b)=>new Date(b.updatedAt)-new Date(a.updatedAt))[0]?.id||'';
  render();
  const initialThread=document.querySelector('#thread');
  if(initialThread && current==='c1' && me==='u1')initialThread.scrollTop=0;
  startPolling();
}
init().catch(err=>{document.querySelector('#app').innerHTML='<div class="loading">Gagal memuat aplikasi. Jalankan server WahidChat terlebih dahulu.</div>';console.error(err);});
