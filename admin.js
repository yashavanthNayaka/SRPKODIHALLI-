/* Shree Kshetra Kodihally — V4.0 admin panel (loaded only after the five-tap login).
   Edits a draft of site.json in the browser, then publishes it to your GitHub repository
   (one commit = backup of the old data + new media + new site.json). Hosting redeploys from GitHub.
   Nothing is stored on any third-party server. */
(function(){
'use strict';
const K=window.Kdh,$=id=>document.getElementById(id),esc=K.esc,L=(en,kn)=>K.lang()==='kn'?kn:en;
const VAULT='kdhAdminVault',MAX_BACKUPS=40,MAX_VIDEO_MB=90,MAX_TOTAL_MB=150,MAX_AUDIO_MB=15,MAX_SLIDES=20;
const KN_CONS={"ಕ":"k","ಖ":"kh","ಗ":"g","ಘ":"gh","ಙ":"ng","ಚ":"ch","ಛ":"chh","ಜ":"j","ಝ":"jh","ಞ":"ny","ಟ":"t","ಠ":"th","ಡ":"d","ಢ":"dh","ಣ":"n","ತ":"t","ಥ":"th","ದ":"d","ಧ":"dh","ನ":"n","ಪ":"p","ಫ":"ph","ಬ":"b","ಭ":"bh","ಮ":"m","ಯ":"y","ರ":"r","ಲ":"l","ವ":"v","ಶ":"sh","ಷ":"sh","ಸ":"s","ಹ":"h","ಳ":"l","ಱ":"r"};
const KN_VOW={"ಅ":"a","ಆ":"a","ಇ":"i","ಈ":"i","ಉ":"u","ಊ":"u","ಋ":"ru","ಎ":"e","ಏ":"e","ಐ":"ai","ಒ":"o","ಓ":"o","ಔ":"au"};
const KN_SIGN={"ಾ":"a","ಿ":"i","ೀ":"i","ು":"u","ೂ":"u","ೃ":"ru","ೆ":"e","ೇ":"e","ೈ":"ai","ೊ":"o","ೋ":"o","ೌ":"au"};
function transliterateKannada(text){
 const ch=[...String(text||'')];let out='';
 for(let i=0;i<ch.length;i++){const c=ch[i],n=ch[i+1];
  if(KN_CONS[c]!==undefined){const base=KN_CONS[c];
   if(n==='\u0CCD'){out+=base;i++;continue}            // virama: consonant without vowel
   if(KN_SIGN[n]!==undefined){out+=base+KN_SIGN[n];i++;continue}
   out+=base+'a';continue}
  if(KN_VOW[c]!==undefined){out+=KN_VOW[c];continue}
  if(c==='\u0C82'){const nx=ch[i+1]||'';out+=(nx>='\u0C95'&&nx<='\u0CA8')?'n':'m';continue}  // anusvara
  if(c==='\u0C83'){out+='h';continue}
  out+=c}
 return out.replace(/(^|[\s(,.-])([a-z])/g,(m,p,l)=>p+l.toUpperCase())}
async function translateKannadaDescriptionToEnglish(text){
 const q=(text||'').trim();
 if(!q)return '';
 // Translate the complete Kannada description (not Roman transliteration).
 const url='https://api.mymemory.translated.net/get?q='+encodeURIComponent(q)+'&langpair=kn|en';
 const response=await fetch(url,{headers:{'Accept':'application/json'}});
 if(!response.ok) throw new Error('Translation service unavailable');
 const data=await response.json();
 const translated=data?.responseData?.translatedText;
 if(!translated || data?.responseStatus===403) throw new Error('Translation unavailable');
 return translated.replace(/&#39;/g,"'").replace(/&quot;/g,'"').replace(/&amp;/g,'&').replace(/&lt;/g,'<').replace(/&gt;/g,'>');
}

const S={unlocked:false,token:null,repo:null,draft:null,baseText:'',baseRevision:'',tab:'events',dirty:false,pending:new Map(),form:null,gcat:'all',busy:false,log:[],liveState:null,backups:null};
const te=new TextEncoder(),td=new TextDecoder();
const uid=()=>Math.random().toString(36).slice(2,8)+Date.now().toString(36).slice(-4);
const clone=o=>JSON.parse(JSON.stringify(o));
const b64=u8=>{let s='';const n=0x8000;for(let i=0;i<u8.length;i+=n)s+=String.fromCharCode.apply(null,u8.subarray(i,i+n));return btoa(s)};
const unb64=s=>Uint8Array.from(atob(s),c=>c.charCodeAt(0));
const blobB64=blob=>new Promise((res,rej)=>{const r=new FileReader();r.onload=()=>res(String(r.result).split(',')[1]);r.onerror=()=>rej(r.error);r.readAsDataURL(blob)});

/* ================= secure token vault (AES-GCM, key from your passcode) ================= */
async function deriveKey(pass,salt){const km=await crypto.subtle.importKey('raw',te.encode(pass),'PBKDF2',false,['deriveKey']);return crypto.subtle.deriveKey({name:'PBKDF2',salt,iterations:250000,hash:'SHA-256'},km,{name:'AES-GCM',length:256},false,['encrypt','decrypt'])}
async function vaultSave(token,repo,pass){const salt=crypto.getRandomValues(new Uint8Array(16)),iv=crypto.getRandomValues(new Uint8Array(12));const ct=await crypto.subtle.encrypt({name:'AES-GCM',iv},await deriveKey(pass,salt),te.encode(token));localStorage.setItem(VAULT,JSON.stringify({v:1,salt:b64(salt),iv:b64(iv),ct:b64(new Uint8Array(ct)),repo}))}
const vaultGet=()=>{try{return JSON.parse(localStorage.getItem(VAULT)||'null')}catch(e){return null}};
async function vaultOpen(pass){const v=vaultGet();if(!v)throw new Error('No saved connection');const pt=await crypto.subtle.decrypt({name:'AES-GCM',iv:unb64(v.iv)},await deriveKey(pass,unb64(v.salt)),unb64(v.ct));return{token:td.decode(pt),repo:v.repo}}
function failState(){try{return JSON.parse(localStorage.getItem('kdhAdminFail')||'{"n":0,"t":0}')}catch(e){return{n:0,t:0}}}
function lockedFor(){const f=failState();if(f.n<3)return 0;const wait=Math.min(300,Math.pow(2,f.n-2)*5)*1000;return Math.max(0,f.t+wait-Date.now())}

/* ================= GitHub API ================= */
async function api(path,opt={}){
 const r=await fetch('https://api.github.com'+path,{method:opt.method||'GET',headers:Object.assign({'Authorization':'Bearer '+S.token,'Accept':opt.accept||'application/vnd.github+json','X-GitHub-Api-Version':'2022-11-28'},opt.body?{'Content-Type':'application/json'}:{}),body:opt.body?JSON.stringify(opt.body):undefined,cache:'no-store'});
 if(!r.ok){let m='';try{m=(await r.json()).message}catch(e){}const err=new Error('GitHub '+r.status+(m?': '+m:''));err.status=r.status;throw err}
 if(r.status===204)return null;return opt.text?r.text():r.json()}
const R=()=>`/repos/${S.repo.owner}/${S.repo.name}`;
async function readFile(path,ref){try{return await api(`${R()}/contents/${path.split('/').map(encodeURIComponent).join('/')}?ref=${encodeURIComponent(ref)}`,{accept:'application/vnd.github.raw+json',text:true})}catch(e){if(e.status===404)return null;throw e}}
async function listBackups(ref){try{const l=await api(`${R()}/contents/backups?ref=${encodeURIComponent(ref)}`);return l.filter(x=>x.type==='file'&&/^site-.*\.json$/.test(x.name)).map(x=>x.name).sort()}catch(e){if(e.status===404)return[];throw e}}
function guessRepo(){const h=location.hostname;if(h.endsWith('.github.io')){const o=h.split('.')[0],p=location.pathname.split('/').filter(Boolean)[0];return{owner:o,name:p&&!/\.html?$/.test(p)?p:h,branch:'main'}}return{owner:'',name:'',branch:'main'}}

/* ================= data helpers ================= */
function fullNormalize(d){d=d&&typeof d==='object'?d:{};const a=k=>Array.isArray(d[k])?d[k]:[];d.meta=d.meta||{};d.settings=d.settings||{};d.slideshow=d.slideshow||{};d.slideshow.photos=Array.isArray(d.slideshow.photos)?d.slideshow.photos:[];d.slideshow.audio=d.slideshow.audio||null;d.layout=(d.layout&&Array.isArray(d.layout.hidden))?d.layout:{hidden:[]};['temples','places','events','notices','jatra','gallery'].forEach(k=>d[k]=a(k));return d}
function touch(){S.dirty=true;K.setSite(S.draft);refreshBar();if(S.tab!=='publish'&&S.tab!=='layout'&&S.tab!=='credits')renderTab(true)}
function refreshBar(){const d=$('admDirty');if(d)d.innerHTML=S.dirty?'<span class="adm-dirty">● '+L('Unpublished changes','ಪ್ರಕಟಿಸದ ಬದಲಾವಣೆಗಳಿವೆ')+'</span>':'<span class="adm-help">✓ '+L('No unpublished changes','ಎಲ್ಲವೂ ಪ್ರಕಟವಾಗಿದೆ')+'</span>';const f=$('admFab');if(f)f.classList.toggle('show',S.dirty&&!$('adminModal').classList.contains('open'));const pb=$('admPublishBtn');if(pb)pb.disabled=!S.dirty||S.busy}
window.addEventListener('beforeunload',e=>{if(S.dirty){e.preventDefault();e.returnValue=''}});
function referenced(d){return new Set((JSON.stringify(d).match(/uploads\/[^"\\]+/g)||[]))}
function parseCoords(t){t=String(t||'').trim();if(!t)return null;let m;
 const ok=(a,b)=>K.validLL(+a,+b)?[+a,+b]:null;
 if((m=t.match(/!3d(-?\d+(?:\.\d+)?)!4d(-?\d+(?:\.\d+)?)/)))return ok(m[1],m[2]);
 if((m=t.match(/@(-?\d{1,3}(?:\.\d+)?),(-?\d{1,3}(?:\.\d+)?)/)))return ok(m[1],m[2]);
 if((m=t.match(/[?&](?:q|ll|query|destination|center)=(-?\d{1,3}(?:\.\d+)?)(?:,|%2C)\s*(-?\d{1,3}(?:\.\d+)?)/i)))return ok(m[1],m[2]);
 if((m=t.match(/^\s*(-?\d{1,3}(?:\.\d+)?)\s*[,\s]\s*(-?\d{1,3}(?:\.\d+)?)\s*$/)))return ok(m[1],m[2]);
 return null}
const isShortMaps=t=>/(maps\.app\.goo\.gl|goo\.gl\/maps)/i.test(t||'');

/* ================= media processing ================= */
async function compress(file,edge){
 const bmp=await createImageBitmap(file,{imageOrientation:'from-image'});const s=Math.min(1,edge/Math.max(bmp.width,bmp.height));
 const c=document.createElement('canvas');c.width=Math.round(bmp.width*s);c.height=Math.round(bmp.height*s);const x=c.getContext('2d');x.fillStyle='#fff';x.fillRect(0,0,c.width,c.height);x.drawImage(bmp,0,0,c.width,c.height);
 return new Promise((res,rej)=>c.toBlob(b=>b?res(b):rej(new Error('Could not process this image')),'image/jpeg',.82))}
function newPath(folder,ext){const d=new Date(),p=n=>String(n).padStart(2,'0');return `uploads/${folder}/${d.getFullYear()}${p(d.getMonth()+1)}${p(d.getDate())}-${p(d.getHours())}${p(d.getMinutes())}${p(d.getSeconds())}-${uid()}.${ext}`}
function toast(text,kind){const h=$('admMsg');if(!h)return;h.innerHTML=text?`<div class="adm-msg ${kind||''}">${text}</div>`:'';if(text&&h.scrollIntoView)h.scrollIntoView({block:'nearest'})}
/* Turns chosen files into media entries (images are resized; videos are size-checked). */
async function ingest(files,folder,opts={}){
 const out=[];
 for(const f of files){
  try{
   if(f.type.startsWith('image/')){const blob=await compress(f,opts.edge||1600);const path=newPath(folder,'jpg');S.pending.set(path,{blob});K.previews[path]=URL.createObjectURL(blob);out.push({id:uid(),type:'image',src:path})}
   else if(f.type.startsWith('video/')&&opts.video!==false){if(f.size>MAX_VIDEO_MB*1048576)throw new Error(`"${f.name}" is ${(f.size/1048576).toFixed(0)} MB. The limit is ${MAX_VIDEO_MB} MB per video (GitHub allows 100 MB per file). For a bigger or longer video, upload it to YouTube and paste its link instead.`);const ext=(f.name.split('.').pop()||'mp4').toLowerCase().replace(/[^a-z0-9]/g,'').slice(0,5)||'mp4';const path=newPath(folder,ext);S.pending.set(path,{blob:f});K.previews[path]=URL.createObjectURL(f);out.push({id:uid(),type:'video',src:path})}
   else throw new Error(`"${f.name}": this file type is not allowed here.`)
  }catch(e){toast(esc(e.message||String(e)),'err')}
 }
 return out}

/* ================= field definitions ================= */
const KIND_EVENT=[['festival','🎉 Festival · ಹಬ್ಬ'],['pooja','🪔 Pooja · ಪೂಜೆ'],['event','📅 Event · ಕಾರ್ಯಕ್ರಮ']];
const GCATS=[['photo','📷 Photo Gallery · ಫೋಟೋ ಸಂಗ್ರಹ'],['video','🎥 Video Gallery · ವೀಡಿಯೊ ಸಂಗ್ರಹ'],['festival','🎊 Festival Gallery · ಹಬ್ಬದ ಗ್ಯಾಲರಿ'],['decoration','🌸 Temple Decoration Gallery · ಅಲಂಕಾರ ಗ್ಯಾಲರಿ'],['daily','🪔 Daily Darshan · ನಿತ್ಯ ದರ್ಶನ'],['weekly','🌺 Weekly Pooja Darshan · ವಾರದ ಪೂಜೆ']];
const gcatName=c=>(GCATS.find(x=>x[0]===c)||[c,c])[1];
const thumbHtml=m=>!m?'<div class="th">🛕</div>':m.type==='image'?`<div class="th"><img src="${esc(K.src(m.src))}" alt=""></div>`:m.type==='youtube'?`<div class="th"><img src="https://i.ytimg.com/vi/${esc(m.yt)}/default.jpg" alt=""></div>`:`<div class="th"><video src="${esc(K.src(m.src))}#t=0.1" muted preload="metadata"></video></div>`;

const DEFS={
 events:{label:L('event','ಕಾರ್ಯಕ್ರಮ'),get:()=>S.draft.events,set:v=>S.draft.events=v,
  heading:'📅 Events, festivals & pooja information',intro:'Past events are hidden from visitors automatically after their date.',
  fields:[{k:'kind',t:'select',label:'Type',opts:KIND_EVENT},[{k:'titleKn',t:'text',label:'Title (Kannada) · ಹೆಸರು'},{k:'titleEn',t:'text',label:'Title (English)',auto:{from:'titleKn',mode:'translit'}}],[{k:'date',t:'date',label:'Date · ದಿನಾಂಕ *'},{k:'time',t:'time',label:'Time · ಸಮಯ'}],{k:'descKn',t:'textarea',label:'Description (Kannada)'},{k:'descEn',t:'textarea',label:'Description (English)',auto:{from:'descKn',mode:'translate'}},{k:'media',t:'media',label:'Photos & videos of this event',folder:'events',accept:'image/*,video/*',yt:true}],
  row:i=>({t:i.titleKn||i.titleEn,s:(i.kind||'event')+' · '+(i.date||'no date')+(i.date&&i.date<K.todayStr()?' · past':''),m:(i.media||[])[0]}),
  validate:o=>!(o.titleKn||o.titleEn)?'Enter a title (Kannada or English).':!o.date?'Choose a date.':'' },
 notices:{label:'announcement',get:()=>S.draft.notices,set:v=>S.draft.notices=v,heading:'📢 Announcements (festival announcements, pooja information, notices)',intro:'Optional “show until” date hides the notice automatically.',
  fields:[{k:'kind',t:'select',label:'Type',opts:[['announcement','📢 Announcement'],['festival','🎊 Festival announcement'],['pooja','🪔 Pooja information']]},[{k:'titleKn',t:'text',label:'Title (Kannada)'},{k:'titleEn',t:'text',label:'Title (English)',auto:{from:'titleKn',mode:'translit'}}],{k:'descKn',t:'textarea',label:'Description (Kannada)'},{k:'descEn',t:'textarea',label:'Description (English)',auto:{from:'descKn',mode:'translate'}},{k:'until',t:'date',label:'Show until (optional)'},{k:'media',t:'media',label:'Photos & videos',folder:'notices',accept:'image/*,video/*',yt:true}],
  row:i=>({t:i.titleKn||i.titleEn,s:(i.kind||'announcement')+(i.until?' · until '+i.until:''),m:(i.media||[])[0]}),validate:o=>!(o.titleKn||o.titleEn)?'Enter a title.':''},
 temples:{label:'temple',get:()=>S.draft.temples,set:v=>S.draft.temples=v,heading:'🛕 Temples',intro:'Each temple gets its own detail view on the website.',
  fields:[[{k:'nameKn',t:'text',label:'Temple name (Kannada)'},{k:'nameEn',t:'text',label:'Temple name (English)',auto:{from:'nameKn',mode:'translit'}}],[{k:'locKn',t:'text',label:'Location (Kannada)'},{k:'locEn',t:'text',label:'Location (English)',auto:{from:'locKn',mode:'translit'}}],{k:'coords',t:'coords'},{k:'descKn',t:'textarea',label:'Description (Kannada)'},{k:'descEn',t:'textarea',label:'Description (English)',auto:{from:'descKn',mode:'translate'}},{k:'historyKn',t:'textarea',rows:6,label:'History (Kannada)'},{k:'historyEn',t:'textarea',rows:6,label:'History (English)',auto:{from:'historyKn',mode:'translate'}},{k:'media',t:'media',label:'Photos & videos',folder:'temples',accept:'image/*,video/*',yt:true}],
  row:i=>({t:i.nameKn||i.nameEn,s:i.locKn||i.locEn||'',m:(i.media||[])[0]}),validate:o=>!(o.nameKn||o.nameEn)?'Enter the temple name.':''},
 places:{label:'place',get:()=>S.draft.places,set:v=>S.draft.places=v,heading:'📍 Nearby Must Visit Places',intro:'Distance from Shree Kshetra Kodihally is calculated automatically from the coordinates.',
  fields:[{k:'kind',t:'select',label:'Type',opts:[['temple','🛕 Temple'],['tourist','🏞️ Tourist place']]},[{k:'nameKn',t:'text',label:'Name (Kannada)'},{k:'nameEn',t:'text',label:'Name (English)',auto:{from:'nameKn',mode:'translit'}}],[{k:'locKn',t:'text',label:'Location (Kannada)'},{k:'locEn',t:'text',label:'Location (English)',auto:{from:'locKn',mode:'translit'}}],{k:'coords',t:'coords'},{k:'historyKn',t:'textarea',rows:6,label:'History / importance (Kannada)'},{k:'historyEn',t:'textarea',rows:6,label:'History / importance (English)',auto:{from:'historyKn',mode:'translate'}},{k:'media',t:'media',label:'Photos & videos',folder:'places',accept:'image/*,video/*',yt:true}],
  row:i=>{const d=K.distKm(i);return{t:i.nameKn||i.nameEn,s:(i.kind==='tourist'?'Tourist place':'Temple')+(d!=null?' · '+K.fmtKm(d):' · no distance (add coordinates)'),m:(i.media||[])[0]}},validate:o=>!(o.nameKn||o.nameEn)?'Enter the name of the place.':''},
 jatra:{label:'activity',get:()=>S.draft.jatra,set:v=>S.draft.jatra=v,movable:true,heading:'🎉 Jatra Mahotsava',intro:'Leave the date empty until it is announced — visitors will see “Date not announced”.',
  fields:[[{k:'nameKn',t:'text',label:'Activity (Kannada)'},{k:'nameEn',t:'text',label:'Activity (English)',auto:{from:'nameKn',mode:'translit'}}],[{k:'date',t:'date',label:'Date'},{k:'time',t:'time',label:'Time'}],{k:'descKn',t:'textarea',label:'Description (Kannada)'},{k:'descEn',t:'textarea',label:'Description (English)',auto:{from:'descKn',mode:'translate'}},{k:'media',t:'media',label:'Photos & videos',folder:'jatra',accept:'image/*,video/*',yt:true}],
  row:i=>({t:i.nameKn||i.nameEn,s:i.date||'date not announced',m:(i.media||[])[0]}),validate:o=>!(o.nameKn||o.nameEn)?'Enter the activity name.':''},
 gallery:{label:'media',get:()=>S.draft.gallery,set:v=>S.draft.gallery=v,heading:'🖼️ Galleries — Photo, Video, Festival, Temple Decoration, Darshan',intro:'Pick the gallery, then choose files. Photos are resized automatically to load fast on mobile.',gallery:true,
  fields:[{k:'cat',t:'select',label:'Gallery',opts:GCATS},[{k:'titleKn',t:'text',label:'Title (Kannada)'},{k:'titleEn',t:'text',label:'Title (English)',auto:{from:'titleKn',mode:'translit'}}],{k:'media',t:'media',label:'Files',folder:'gallery',accept:'image/*',yt:true,edge:1800}],
  row:i=>({t:i.titleKn||i.titleEn||(i.type==='image'?'Photo':'Video'),s:gcatName(i.cat)+(i.added?' · '+i.added.slice(0,10):''),m:i}),validate:()=>''}
};

/* ================= forms ================= */
const flat=def=>def.fields.flat();
function fieldHtml(f,v,item){
 const id='f_'+f.k,lab=t=>`<label for="${id}">${t}</label>`;
 if(f.t==='select')return `<div class="field">${lab(f.label)}<select id="${id}">${f.opts.map(o=>`<option value="${esc(o[0])}"${(v||f.opts[0][0])===o[0]?' selected':''}>${esc(o[1])}</option>`).join('')}</select></div>`;
 if(f.t==='textarea')return `<div class="field">${lab(f.label)}<textarea id="${id}" rows="${f.rows||4}">${esc(v||'')}</textarea></div>`;
 if(f.t==='media')return `<div class="field"><label>${f.label}</label><div id="mediaChips" class="adm-chips"></div><input id="mediaFiles" type="file" multiple accept="${f.accept}">${f.yt?`<div class="adm-inline" id="ytRow" style="margin-top:8px"><input id="ytUrl" type="text" placeholder="YouTube link (optional) · https://youtu.be/…"><button type="button" class="adm-btn" id="ytAdd">＋ Add YouTube video</button></div>`:''}<p class="sub">Photos: any size (resized automatically). Videos: up to ${MAX_VIDEO_MB} MB, or paste a YouTube link for longer videos.</p></div>`;
 if(f.t==='coords')return `<div class="field"><label for="f_mapsUrl">Google Maps link or coordinates</label><input id="f_mapsUrl" type="text" value="${esc(item&&item.mapsUrl||'')}" placeholder="Paste the full Google Maps link, or coordinates like 14.2345, 76.1234"></div><div class="form-row"><div class="field"><label for="f_lat">Latitude</label><input id="f_lat" type="number" step="any" value="${esc(item&&item.lat!=null?item.lat:'')}"></div><div class="field"><label for="f_lng">Longitude</label><input id="f_lng" type="number" step="any" value="${esc(item&&item.lng!=null?item.lng:'')}"></div></div><div id="coordStatus" class="adm-help"></div>`;
 return `<div class="field">${lab(f.label)}<input id="${id}" type="${f.t||'text'}" value="${esc(v||'')}"></div>`}
function openForm(name,item){
 const def=DEFS[name],isNew=!item;let cur=item?clone(item):{};
 if(name==='gallery'&&isNew)cur={cat:S.gcat!=='all'?S.gcat:'photo'};
 S.form={name,def,isNew,item:cur,media:clone(cur.media||[])};
 const fields=def.fields.filter(f=>!(name==='gallery'&&!isNew&&f.t==='media'));
 const rows=fields.map(f=>Array.isArray(f)?`<div class="form-row">${f.map(g=>fieldHtml(g,cur[g.k],cur)).join('')}</div>`:fieldHtml(f,cur[f.k],cur)).join('');
 $('formHost').innerHTML=`<div class="adm-card" id="theForm"><h3>${isNew?'＋ Add':'✏️ Edit'} — ${esc(def.heading.replace(/^[^\w\u0C80-\u0CFF]+/,''))}</h3>${rows}<div class="adm-inline"><button type="button" class="adm-btn primary" id="saveBtn">${isNew?'Add':'Save changes'}</button><button type="button" class="adm-btn" id="cancelBtn">Cancel</button></div></div>`;
 $('saveBtn').onclick=saveForm;$('cancelBtn').onclick=()=>{S.form=null;$('formHost').innerHTML=''};
 wireAuto(fields,cur);wireCoords();wireMedia(def);renderChips();
 const g=$('f_cat');if(g)g.onchange=()=>{const mf=$('mediaFiles');if(mf)mf.accept=g.value==='photo'?'image/*':g.value==='video'?'video/*':'image/*,video/*';const yr=$('ytRow');if(yr)yr.style.display=g.value==='photo'?'none':''},g&&g.onchange();
 $('theForm').scrollIntoView({behavior:'smooth',block:'start'})}
function wireAuto(fields,cur){
 flat({fields}).forEach(f=>{if(!f.auto)return;const tgt=$('f_'+f.k),srcEl=$('f_'+f.auto.from);if(!tgt||!srcEl)return;if(tgt.value)tgt.dataset.edited='1';
  tgt.addEventListener('input',()=>{tgt.dataset.edited='1'});let timer=null,req=0;
  srcEl.addEventListener('input',()=>{if(tgt.dataset.edited==='1'&&tgt.value)return;const v=srcEl.value;
   if(f.auto.mode==='translit'){tgt.value=transliterateKannada(v);return}
   clearTimeout(timer);const my=++req;if(!v.trim()){tgt.value='';return}tgt.placeholder='Translating…';
   timer=setTimeout(async()=>{try{const t=await translateKannadaDescriptionToEnglish(v);if(my===req&&tgt.dataset.edited!=='1')tgt.value=t}catch(e){tgt.placeholder='Automatic translation unavailable — please type the English text.'}},650)})})}
function coordsStatusText(lat,lng,link){
 const s=S.draft.settings;if(!K.validLL(lat,lng)){return isShortMaps(link)?'<span style="color:#ffd9a0">Short links (maps.app.goo.gl) cannot be read. Open the link, copy the full address-bar URL — or long-press the spot in Google Maps and copy the two numbers.</span>':'No valid coordinates yet.'}
 let t='✓ Coordinates '+(+lat).toFixed(5)+', '+(+lng).toFixed(5)+'.';
 if(K.validLL(s.templeLat,s.templeLng))t+=' Distance from Kodihally: <b>'+K.fmtKm(K.haversineKm(+s.templeLat,+s.templeLng,+lat,+lng))+'</b> (straight line).';else t+=' <span style="color:#ffd9a0">Set the Kodihally temple coordinates (Publish &amp; Backup tab) to see distances.</span>';return t}
function wireCoords(){
 const link=$('f_mapsUrl'),la=$('f_lat'),ln=$('f_lng'),st=$('coordStatus');if(!link)return;
 const upd=()=>{st.innerHTML=coordsStatusText(la.value,ln.value,link.value)};
 link.addEventListener('input',()=>{const c=parseCoords(link.value);if(c){la.value=c[0];ln.value=c[1]}upd()});la.addEventListener('input',upd);ln.addEventListener('input',upd);upd()}
function wireMedia(def){
 const mf=$('mediaFiles');if(!mf)return;const f=flat(def).find(x=>x.t==='media');
 mf.onchange=async()=>{const files=[...mf.files];mf.value='';if(!files.length)return;toast('Processing '+files.length+' file(s)…');const got=await ingest(files,f.folder,{edge:f.edge||1600,video:($('f_cat')&&$('f_cat').value==='photo')?false:true});S.form.media.push(...got);renderChips();if(got.length)toast('')};
 const yb=$('ytAdd');if(yb)yb.onclick=()=>{const id=K.ytId($('ytUrl').value.trim());if(!id)return toast('That does not look like a YouTube link.','err');S.form.media.push({id:uid(),type:'youtube',yt:id,src:''});$('ytUrl').value='';renderChips();toast('')}}
function renderChips(){const h=$('mediaChips');if(!h||!S.form)return;h.innerHTML=S.form.media.map((m,i)=>`<div class="adm-chip">${thumbHtml(m)}<button type="button" data-rm="${i}" aria-label="Remove">×</button><small>${m.type}</small></div>`).join('')||'<span class="adm-help">No files added yet.</span>';h.querySelectorAll('[data-rm]').forEach(b=>b.onclick=()=>{S.form.media.splice(+b.dataset.rm,1);renderChips()})}
function saveForm(){
 const {name,def,isNew,item}=S.form;const o=Object.assign({},item);
 flat(def).forEach(f=>{if(f.t==='media'||f.t==='coords')return;const el=$('f_'+f.k);if(el)o[f.k]=el.value.trim()});
 if($('f_lat')){const link=$('f_mapsUrl').value.trim(),la=$('f_lat').value.trim(),ln=$('f_lng').value.trim();
  if((la||ln)&&!K.validLL(la===''?NaN:+la,ln===''?NaN:+ln))return toast('Latitude must be −90…90 and longitude −180…180.','err');
  o.lat=la===''?null:+la;o.lng=ln===''?null:+ln;o.mapsUrl=/^https?:/i.test(link)?link:''}
 const err=def.validate(o);if(err)return toast(esc(err),'err');
 if(name==='gallery'){
  if(isNew){if(!S.form.media.length)return toast('Choose at least one photo or video.','err');if(o.cat==='photo'&&S.form.media.some(m=>m.type!=='image'))return toast('The Photo Gallery accepts photos only.','err');
   const now=new Date().toISOString();S.draft.gallery.push(...S.form.media.map(m=>({id:uid(),cat:o.cat,type:m.type,src:m.src,yt:m.yt||'',titleKn:o.titleKn,titleEn:o.titleEn,added:now})))}
  else{const i=S.draft.gallery.findIndex(x=>x.id===item.id);if(o.cat==='photo'&&item.type!=='image')return toast('Videos cannot be moved into the Photo Gallery.','err');if(i>=0)S.draft.gallery[i]=Object.assign({},S.draft.gallery[i],{cat:o.cat,titleKn:o.titleKn,titleEn:o.titleEn})}
 }else{
  if(flat(def).some(f=>f.t==='media'))o.media=S.form.media;
  if(isNew){o.id=uid();def.get().push(o)}else{const arr=def.get(),i=arr.findIndex(x=>x.id===item.id);if(i>=0)arr[i]=o}}
 S.form=null;touch();toast(isNew?'Added. Remember to press <b>Publish</b> to put it on the website.':'Saved. Remember to press <b>Publish</b>.','ok')}
function renderCrud(name){
 const def=DEFS[name];let items=def.get().map((it,idx)=>({it,idx}));
 if(def.gallery&&S.gcat!=='all')items=items.filter(x=>x.it.cat===S.gcat);
 const list=items.map(({it,idx})=>{const r=def.row(it);return `<div class="adm-row"><div style="display:flex;gap:10px;align-items:center;min-width:0">${thumbHtml(r.m).replace('class="th"','class="th" style="width:54px;height:42px;flex:0 0 54px;border-radius:8px;overflow:hidden;border:1px solid #665638;display:grid;place-items:center"')}<div style="min-width:0"><b>${esc(r.t||'(untitled)')}</b><small>${esc(r.s||'')}</small></div></div><div class="acts">${def.movable?`<button class="adm-btn" data-mv="${idx}:-1" aria-label="Move up">↑</button><button class="adm-btn" data-mv="${idx}:1" aria-label="Move down">↓</button>`:''}<button class="adm-btn" data-ed="${esc(it.id)}">Edit</button><button class="adm-btn danger" data-del="${esc(it.id)}">Delete</button></div></div>`}).join('')||'<p class="adm-help">Nothing here yet.</p>';
 const filter=def.gallery?`<div class="field"><label>Show gallery</label><select id="gfilter"><option value="all">All galleries</option>${GCATS.map(c=>`<option value="${c[0]}"${S.gcat===c[0]?' selected':''}>${esc(c[1])}</option>`).join('')}</select></div>`:'';
 const warn=(name==='places'||name==='temples')&&!K.validLL(S.draft.settings.templeLat,S.draft.settings.templeLng)?`<div class="adm-msg warn">To calculate distances, set the Kodihally temple coordinates once in the <b>Publish &amp; Backup</b> tab.</div>`:'';
 $('admBody').innerHTML=`<div class="adm-card"><h3>${def.heading}</h3><p class="adm-help">${def.intro||''}</p>${warn}${filter}<div class="adm-list">${list}</div><button class="adm-btn primary" id="addNew">＋ Add new</button></div><div id="formHost"></div>`;
 $('addNew').onclick=()=>openForm(name,null);
 const gf=$('gfilter');if(gf)gf.onchange=()=>{S.gcat=gf.value;renderCrud(name)};
 document.querySelectorAll('[data-ed]').forEach(b=>b.onclick=()=>openForm(name,def.get().find(x=>x.id===b.dataset.ed)));
 document.querySelectorAll('[data-del]').forEach(b=>b.onclick=()=>{const it=def.get().find(x=>x.id===b.dataset.del);if(!it||!confirm('Delete this item from the website?\n(The old version stays in your backups.)'))return;def.set(def.get().filter(x=>x.id!==it.id));touch()});
 document.querySelectorAll('[data-mv]').forEach(b=>b.onclick=()=>{const[i,d]=b.dataset.mv.split(':').map(Number),a=def.get(),j=i+d;if(j<0||j>=a.length)return;[a[i],a[j]]=[a[j],a[i]];touch()})}

/* ================= slideshow & music ================= */
function renderLayout(){
 const hid=new Set(S.draft.layout.hidden),groups=['Buttons','Sections','Footer'];
 $('admBody').innerHTML=`<div class="adm-card"><h3>🧩 Layout & Buttons</h3><p class="adm-help">Tick = shown on the website. Untick = hidden from visitors. Hidden items look faded here. Then press <b>Publish</b>.</p>${groups.map(g=>`<h4 style="margin:14px 0 6px">${g}</h4>`+K.LAYOUT_ITEMS.filter(i=>i[3]===g).map(i=>`<label style="display:flex;gap:10px;align-items:center;padding:8px 0;border-bottom:1px solid #4a3d28"><input type="checkbox" data-lk="${i[0]}" ${hid.has(i[0])?'':'checked'} style="width:22px;height:22px"> <span>${esc(i[1])}</span></label>`).join('')).join('')}<p class="adm-help" style="margin-top:12px">The creator name at the bottom cannot be hidden (it opens this admin).</p></div>`;
 $('admBody').onchange=e=>{const c=e.target.closest('[data-lk]');if(!c)return;const h=new Set(S.draft.layout.hidden);c.checked?h.delete(c.dataset.lk):h.add(c.dataset.lk);S.draft.layout.hidden=[...h];touch()}}
const DEF_CREDITS=[{label:'Instagram · PGT Edits',url:'https://www.instagram.com/pgt_edits?rpxt=NXpsbXg3bzlmaG8='},{label:'Instagram · Yashavanth Official',url:'https://www.instagram.com/yashavanth.official?cplk=MXV3cGExOWZydzB4aA=='}];
function renderCredits(){
 if(!S.draft.credits)S.draft.credits={heading:'For temple-related videos, follow',links:DEF_CREDITS.map(x=>({...x}))};
 const c=S.draft.credits,ok=u=>/^https:\/\/[^\s]+\.[^\s]+/i.test(u);
 $('admBody').innerHTML=`<div class="adm-card"><h3>🔗 Credits & Links (bottom of website)</h3><p class="adm-help">Add your YouTube channel here. Link must start with https://</p>
 <div class="field"><label>Heading</label><input id="cr_head" value="${esc(c.heading||'')}"></div>
 ${c.links.map((l,i)=>`<div class="adm-row" style="display:block"><div class="field"><label>Name</label><input data-cl="${i}:label" value="${esc(l.label)}"></div><div class="field"><label>Link (https://…)</label><input data-cl="${i}:url" value="${esc(l.url)}" autocapitalize="off"></div><div class="acts"><button class="adm-btn" data-cm="${i}:-1">↑</button><button class="adm-btn" data-cm="${i}:1">↓</button><button class="adm-btn danger" data-cd="${i}">Delete</button></div></div>`).join('')}
 <div class="adm-inline" style="margin-top:12px"><button class="adm-btn primary" id="cr_yt">➕ Add YouTube channel</button><button class="adm-btn" id="cr_add">➕ Add another link</button></div><div id="crMsg"></div></div>`;
 const body=$('admBody');
 $('cr_head').oninput=e=>{c.heading=e.target.value;touch()};
 body.oninput=e=>{const t=e.target.dataset&&e.target.dataset.cl;if(!t)return;const[i,k]=t.split(':');c.links[+i][k]=e.target.value.trim();const bad=c.links.some(l=>l.url&&!ok(l.url));$('crMsg').innerHTML=bad?'<div class="adm-msg warn">A link must start with https:// — links that do not will not be shown.</div>':'';touch()};
 body.onclick=e=>{const m=e.target.closest('[data-cm]'),d=e.target.closest('[data-cd]');
  if(m){const[i,s]=m.dataset.cm.split(':').map(Number),j=i+s;if(j<0||j>=c.links.length)return;[c.links[i],c.links[j]]=[c.links[j],c.links[i]];touch();renderCredits()}
  else if(d){c.links.splice(+d.dataset.cd,1);touch();renderCredits()}
  else if(e.target.id==='cr_yt'){c.links.push({label:'YouTube · Kodihally',url:'https://www.youtube.com/@'});touch();renderCredits()}
  else if(e.target.id==='cr_add'){c.links.push({label:'',url:'https://'});touch();renderCredits()}};
 body.onchange=null}
function renderSlideshow(){
 const sl=S.draft.slideshow,au=sl.audio;
 $('admBody').innerHTML=`<div class="adm-card"><h3>🎞️ Divya Darshana slideshow (max ${MAX_SLIDES} photos)</h3><div class="adm-list">${sl.photos.map((p,i)=>`<div class="adm-row"><div style="display:flex;gap:10px;align-items:center">${thumbHtml({type:'image',src:p.src}).replace('class="th"','class="th" style="width:54px;height:42px;border-radius:8px;overflow:hidden;border:1px solid #665638"')}<b>Photo ${i+1}</b></div><div class="acts"><button class="adm-btn" data-m="${i}:-1">↑</button><button class="adm-btn" data-m="${i}:1">↓</button><button class="adm-btn danger" data-r="${i}">Remove</button></div></div>`).join('')||'<p class="adm-help">No slideshow photos.</p>'}</div>
 <div class="field"><label>Add photos</label><input id="slFiles" type="file" accept="image/*" multiple></div></div>
 <div class="adm-card"><h3>🎵 Devotional song</h3><p class="adm-help">${au&&au.src?'Current song is set. ':'No song set. '}Visitors see a Play button; browsers never auto-play sound without a tap.</p>
 <div class="field"><label>Upload song (MP3 / M4A, up to ${MAX_AUDIO_MB} MB)</label><input id="auFile" type="file" accept="audio/*"></div>${au&&au.src?'<button class="adm-btn danger" id="auRm">Remove song</button>':''}</div>`;
 document.querySelectorAll('[data-m]').forEach(b=>b.onclick=()=>{const[i,d]=b.dataset.m.split(':').map(Number),a=sl.photos,j=i+d;if(j<0||j>=a.length)return;[a[i],a[j]]=[a[j],a[i]];touch();renderSlideshow()});
 document.querySelectorAll('[data-r]').forEach(b=>b.onclick=()=>{if(!confirm('Remove this photo from the slideshow?'))return;sl.photos.splice(+b.dataset.r,1);touch();renderSlideshow()});
 $('slFiles').onchange=async e=>{const files=[...e.target.files];e.target.value='';if(sl.photos.length+files.length>MAX_SLIDES)return toast('Maximum '+MAX_SLIDES+' slideshow photos.','err');toast('Processing…');const got=await ingest(files,'slideshow',{edge:1600,video:false});got.forEach(m=>sl.photos.push({id:uid(),src:m.src,altKn:'',altEn:''}));touch();renderSlideshow();toast('')};
 $('auFile').onchange=e=>{const f=e.target.files[0];e.target.value='';if(!f)return;if(!f.type.startsWith('audio/'))return toast('Choose an audio file.','err');if(f.size>MAX_AUDIO_MB*1048576)return toast('Audio is larger than '+MAX_AUDIO_MB+' MB.','err');const ext=(f.name.split('.').pop()||'mp3').toLowerCase().replace(/[^a-z0-9]/g,'').slice(0,4)||'mp3',path=newPath('audio',ext);S.pending.set(path,{blob:f});K.previews[path]=URL.createObjectURL(f);sl.audio={src:path,title:f.name};touch();renderSlideshow()};
 const rm=$('auRm');if(rm)rm.onclick=()=>{sl.audio=null;touch();renderSlideshow()}}

/* ================= publish, backup, settings ================= */
function logLine(t){S.log.push(new Date().toLocaleTimeString()+'  '+t);let l=$('admLog');if(!l&&S.tab==='publish'&&$('admBody')){renderPublish();l=$('admLog')}if(l){l.textContent=S.log.join('\n');l.scrollTop=l.scrollHeight}}
async function blobEntry(path,content,isBlob){const b=isBlob?await blobB64(content):b64(te.encode(content));const r=await api(`${R()}/git/blobs`,{method:'POST',body:{content:b,encoding:'base64'}});return{path,mode:'100644',type:'blob',sha:r.sha}}
async function publish(){
 if(S.busy||!S.dirty)return;{let tot=0;S.pending.forEach(v=>{tot+=(v.blob&&v.blob.size)||0});if(tot>MAX_TOTAL_MB*1048576){setTab('publish');return toast(`Too much new media at once (${(tot/1048576).toFixed(0)} MB). Publish in smaller parts (under ${MAX_TOTAL_MB} MB each time): remove some videos, press Publish, then add the rest.`,'err')}}S.busy=true;S.log=[];S.liveState='working';refreshBar();renderTab();
 try{
  const{owner,name,branch}=S.repo;logLine(`Connecting to GitHub (${owner}/${name}, branch ${branch})…`);
  const ref=await api(`${R()}/git/ref/heads/${encodeURIComponent(branch)}`),head=ref.object.sha;
  const hc=await api(`${R()}/git/commits/${head}`);
  logLine('Checking nobody changed the website data in the meantime…');
  const curText=await readFile('site.json',head);let curRev='';try{curRev=JSON.parse(curText).meta.revision||''}catch(e){}
  if(curText&&curRev!==S.baseRevision)throw new Error('The website data was changed somewhere else after you opened the admin panel (current revision “'+curRev+'”). Nothing was published. Reload the page, open admin again and redo your last edits.');
  const stamp=new Date().toISOString().replace(/\..+/,'').replace(/[-:]/g,'').replace('T','-');const tree=[];
  if(curText){logLine('Backing up the current website data → backups/site-'+stamp+'.json');tree.push(await blobEntry(`backups/site-${stamp}.json`,curText))}
  const used=referenced(S.draft);let n=0;
  for(const[path,{blob}]of S.pending){if(!used.has(path))continue;n++;logLine(`Uploading ${path} (${(blob.size/1024).toFixed(0)} KB)…`);tree.push(await blobEntry(path,blob,true))}
  const rev=stamp+'-'+uid();S.draft.meta={version:'4.0',revision:rev,updatedAt:new Date().toISOString()};const text=JSON.stringify(S.draft,null,1);
  tree.push(await blobEntry('site.json',text));
  const bk=await listBackups(head);const old=bk.slice(0,Math.max(0,bk.length-(MAX_BACKUPS-1)));old.forEach(nm=>tree.push({path:'backups/'+nm,mode:'100644',type:'blob',sha:null}));
  logLine('Creating the commit…');
  const nt=await api(`${R()}/git/trees`,{method:'POST',body:{base_tree:hc.tree.sha,tree}});
  const cm=await api(`${R()}/git/commits`,{method:'POST',body:{message:`Admin update ${stamp} (V4.0): ${n} new media file(s)`,tree:nt.sha,parents:[head]}});
  await api(`${R()}/git/refs/heads/${encodeURIComponent(branch)}`,{method:'PATCH',body:{sha:cm.sha}});
  S.baseRevision=rev;S.baseText=text;S.dirty=false;S.pending.clear();S.backups=null;
  logLine('✔ Saved to GitHub (commit '+cm.sha.slice(0,7)+'). Waiting for the website to go live…');S.liveState='waiting';S.commitUrl=`https://github.com/${owner}/${name}/commit/${cm.sha}`;S.busy=false;refreshBar();renderTab();
  await verifyLive(rev)
 }catch(e){S.busy=false;S.liveState='failed';logLine('✖ '+(e.message||e));toast('<b>Publishing failed — nothing was changed on the website.</b><br>'+esc(e.message||String(e)),'err');refreshBar();renderTab()}}
async function verifyLive(rev){
 for(let i=0;i<40;i++){
  try{const r=await fetch('site.json?cb='+Date.now(),{cache:'no-store'});if(r.ok){const j=await r.json();if(j&&j.meta&&j.meta.revision===rev){S.liveState='live';logLine('✔ Confirmed: the live website now serves your update.');renderTab();toast('<b>✅ Published and live.</b> Visitors now see your changes (they may need to refresh once).','ok');return}}}catch(e){}
  if(i===0)logLine('Hosting is rebuilding the site (usually 30–90 seconds)…');await new Promise(r=>setTimeout(r,5000))}
 S.liveState='timeout';logLine('⚠ Saved to GitHub, but the live website has not shown the update yet.');renderTab();
 toast('<b>Saved to GitHub, but not confirmed live yet.</b> Hosting can take a few minutes. Press “Check again” below. If it never appears, see the troubleshooting section in PUBLISHING.md.','warn')}
async function loadBackups(){try{S.backups=await listBackups(S.repo.branch)}catch(e){S.backups=[];toast('Could not list backups: '+esc(e.message),'err')}renderTab()}
async function restore(nm){
 if(!confirm('Load backup “'+nm+'” into the editor?\nYour current unpublished edits will be replaced. Nothing goes live until you press Publish.'))return;
 try{const t=await readFile('backups/'+nm,S.repo.branch);S.draft=fullNormalize(JSON.parse(t));S.dirty=true;K.setSite(S.draft);refreshBar();toast('Backup loaded into the editor. Review it, then press <b>Publish</b>.','ok')}catch(e){toast('Could not load the backup: '+esc(e.message),'err')}}
function renderPublish(){
 const s=S.draft.settings,b=S.backups;
 const live={working:'⏳ Publishing…',waiting:'⏳ Waiting for the website to go live…',live:'✅ Live',timeout:'⚠ Saved to GitHub — live check timed out',failed:'✖ Last publish failed'}[S.liveState]||'';
 $('admBody').innerHTML=`
 <div class="adm-card"><h3>☁️ Publish to your live website</h3>
  <p class="adm-help">Press Publish to save everything to your GitHub repository <b>${esc(S.repo.owner)}/${esc(S.repo.name)}</b> (branch <code>${esc(S.repo.branch)}</code>). A backup of the previous data is stored automatically in the same step. The site is only shown as “live” after the real website serves the new data.</p>
  <div class="adm-inline"><button class="adm-btn primary" id="pubNow" ${S.dirty&&!S.busy?'':'disabled'}>${S.busy?'Publishing…':'🚀 Publish now'}</button>${S.liveState==='timeout'?'<button class="adm-btn" id="recheck">Check again</button>':''}<b>${live}</b>${S.commitUrl?`<a class="adm-btn" href="${esc(S.commitUrl)}" target="_blank" rel="noopener noreferrer">View commit ↗</a>`:''}</div>
  ${S.log.length?`<pre class="adm-log" id="admLog">${esc(S.log.join('\n'))}</pre>`:''}</div>
 <div class="adm-card"><h3>📍 Shree Kshetra Kodihally — temple coordinates (set once)</h3><p class="adm-help">All “Nearby Must Visit Places” distances are measured from here. In Google Maps, long-press the temple and copy the two numbers, or paste the full map link.</p>
  <div class="field"><label for="tc_link">Google Maps link or coordinates</label><input id="tc_link" type="text" placeholder="e.g. 14.2345, 76.1234"></div><div class="form-row"><div class="field"><label>Latitude</label><input id="tc_lat" type="number" step="any" value="${s.templeLat==null?'':esc(s.templeLat)}"></div><div class="field"><label>Longitude</label><input id="tc_lng" type="number" step="any" value="${s.templeLng==null?'':esc(s.templeLng)}"></div></div>
  <div class="adm-inline"><button class="adm-btn primary" id="tcSave">Save coordinates</button><span class="adm-help" id="tcStat">${K.validLL(s.templeLat,s.templeLng)?'✓ Set':'Not set yet'}</span></div></div>
 <div class="adm-card"><h3>🗄️ Backups</h3><p class="adm-help">A backup is created before every publish (the newest ${MAX_BACKUPS} are kept in the <code>backups/</code> folder of your repository).</p>
  <div class="adm-inline"><button class="adm-btn" id="dlDraft">⬇ Download current data (JSON)</button><button class="adm-btn" id="listBk">${b?'Refresh list':'Show backups to restore'}</button></div>
  ${b?`<div class="adm-list">${b.slice().reverse().map(n=>`<div class="adm-row"><b>${esc(n)}</b><div class="acts"><button class="adm-btn" data-rs="${esc(n)}">Restore into editor</button></div></div>`).join('')||'<p class="adm-help">No backups yet — the first one is created at your next publish.</p>'}</div>`:''}</div>
 <div class="adm-card"><h3>🔐 Connection & security</h3><p class="adm-help">Your GitHub key is stored encrypted in this browser only and is unlocked with your passcode. Anyone without the key cannot change the website, even if they find the login.</p>
  <div class="adm-inline"><button class="adm-btn" id="lockBtn">🔒 Lock admin</button><button class="adm-btn danger" id="forgetBtn">Forget this device</button></div></div>`;
 $('pubNow').onclick=publish;const rc=$('recheck');if(rc)rc.onclick=()=>{S.liveState='waiting';renderTab();verifyLive(S.baseRevision)};
 const tl=$('tc_link');tl.oninput=()=>{const c=parseCoords(tl.value);if(c){$('tc_lat').value=c[0];$('tc_lng').value=c[1]}else if(isShortMaps(tl.value))$('tcStat').textContent='Short links cannot be read — use the full URL or the two coordinate numbers.'};
 $('tcSave').onclick=()=>{const a=$('tc_lat').value,o=$('tc_lng').value;if(!K.validLL(a===''?NaN:+a,o===''?NaN:+o))return toast('Enter valid latitude (−90…90) and longitude (−180…180).','err');S.draft.settings.templeLat=+a;S.draft.settings.templeLng=+o;touch();renderPublish();toast('Coordinates saved in the editor. Press <b>Publish</b> to apply.','ok')};
 $('dlDraft').onclick=()=>{const a=document.createElement('a');a.href=URL.createObjectURL(new Blob([JSON.stringify(S.draft,null,1)],{type:'application/json'}));a.download='kodihally-site-'+new Date().toISOString().slice(0,10)+'.json';a.click()};
 $('listBk').onclick=loadBackups;document.querySelectorAll('[data-rs]').forEach(x=>x.onclick=()=>restore(x.dataset.rs));
 $('lockBtn').onclick=()=>{if(S.dirty&&!confirm('You have unpublished changes. Lock anyway and discard them?'))return;S.dirty=false;location.reload()};
 $('forgetBtn').onclick=()=>{if(!confirm('Remove the saved GitHub key from this device? You will need your token again to log in.'))return;try{localStorage.removeItem(VAULT)}catch(e){}S.dirty=false;location.reload()}}

/* ================= shell, tabs, login ================= */
const TABS=[['events','📅 Events'],['notices','📢 Announcements'],['gallery','🖼️ Galleries'],['temples','🛕 Temples'],['places','📍 Nearby Places'],['jatra','🎉 Jatra'],['slideshow','🎞️ Slideshow & Music'],['layout','🧩 Layout & Buttons'],['credits','🔗 Credits & Links'],['publish','☁️ Publish & Backup']];
function renderPanel(){
 $('adminRoot').innerHTML=`<div class="adm-tabs" id="admTabs">${TABS.map(t=>`<button type="button" data-tab="${t[0]}" class="${S.tab===t[0]?'active':''}">${t[1]}</button>`).join('')}</div><div id="admMsg"></div><div id="admBody"></div>
 <div class="adm-bar"><div id="admDirty"></div><div class="adm-inline"><button class="adm-btn primary" id="admPublishBtn">🚀 Publish</button></div></div>`;
 $('admTabs').onclick=e=>{const b=e.target.closest('[data-tab]');if(b)setTab(b.dataset.tab)};
 $('admPublishBtn').onclick=()=>{setTab('publish');publish()};refreshBar();renderTab()}
function setTab(t){S.tab=t;S.form=null;document.querySelectorAll('#admTabs button').forEach(b=>b.classList.toggle('active',b.dataset.tab===t));toast('');renderTab()}
function renderTab(keepForm){
 if(!$('admBody'))return;if(keepForm&&S.form&&$('theForm'))return;
 const t=S.tab;const bd=$('admBody');bd.oninput=bd.onclick=bd.onchange=null;if(DEFS[t])renderCrud(t);else if(t==='slideshow')renderSlideshow();else if(t==='layout')renderLayout();else if(t==='credits')renderCredits();else renderPublish()}
function loginHtml(){
 const v=vaultGet();if(v){const wait=lockedFor();return `<div class="adm-card"><h3>🔐 Admin login</h3><p class="adm-help">Connected to <b>${esc(v.repo.owner)}/${esc(v.repo.name)}</b>. Enter your admin passcode.</p><div class="field"><label for="lg_pass">Passcode</label><input id="lg_pass" type="password" autocomplete="current-password"></div><div class="adm-inline"><button class="adm-btn primary" id="lg_go">Unlock</button><button class="adm-btn danger" id="lg_reset">Forget this device</button></div><div id="admMsg">${wait?`<div class="adm-msg err">Too many wrong attempts. Try again in ${Math.ceil(wait/1000)} s.</div>`:''}</div></div>`}
 const g=guessRepo();return `<div class="adm-card"><h3>🔐 First-time setup (once per device)</h3><p class="adm-help">The website is published through your GitHub repository. Create a <b>fine-grained personal access token</b> limited to <b>this one repository</b> with <b>Contents: Read and write</b>. Steps are in PUBLISHING.md. The token is encrypted with a passcode of your choice and never leaves this browser except to talk to GitHub.</p>
 <div class="form-row"><div class="field"><label for="su_owner">GitHub user / organisation</label><input id="su_owner" value="${esc(g.owner)}" autocapitalize="off"></div><div class="field"><label for="su_repo">Repository name</label><input id="su_repo" value="${esc(g.name)}" autocapitalize="off"></div></div>
 <div class="field"><label for="su_branch">Branch</label><input id="su_branch" value="${esc(g.branch)}" autocapitalize="off"></div>
 <div class="field"><label for="su_token">GitHub token</label><input id="su_token" type="password" autocomplete="off" placeholder="github_pat_…"></div>
 <div class="form-row"><div class="field"><label for="su_pass">Choose an admin passcode (8+ characters)</label><input id="su_pass" type="password" autocomplete="new-password"></div><div class="field"><label for="su_pass2">Repeat passcode</label><input id="su_pass2" type="password" autocomplete="new-password"></div></div>
 <div class="adm-inline"><button class="adm-btn primary" id="su_go">Connect & save</button></div><div id="admMsg"></div></div>`}
function renderLogin(){
 if(!window.crypto||!crypto.subtle){$('adminRoot').innerHTML='<div class="adm-msg err"><b>Admin login needs a secure address.</b> Open your website with <code>https://</code> (for example your github.io address), not as a file or plain http.</div>';return}
 $('adminRoot').innerHTML=loginHtml();
 const go=$('lg_go');
 if(go){const run=async()=>{const w=lockedFor();if(w)return toast('Too many wrong attempts. Try again in '+Math.ceil(w/1000)+' s.','err');toast('Unlocking…');
   try{const o=await vaultOpen($('lg_pass').value);localStorage.removeItem('kdhAdminFail');S.token=o.token;S.repo=o.repo;await startSession()}
   catch(e){const f=failState();f.n++;f.t=Date.now();try{localStorage.setItem('kdhAdminFail',JSON.stringify(f))}catch(x){}toast('Wrong passcode.','err')}};go.onclick=run;$('lg_pass').addEventListener('keydown',e=>{if(e.key==='Enter')run()});$('lg_pass').focus();
   $('lg_reset').onclick=()=>{if(confirm('Remove the saved GitHub key from this device?')){localStorage.removeItem(VAULT);renderLogin()}}}
 const su=$('su_go');
 if(su)su.onclick=async()=>{const owner=$('su_owner').value.trim(),name=$('su_repo').value.trim(),branch=$('su_branch').value.trim()||'main',token=$('su_token').value.trim(),p1=$('su_pass').value,p2=$('su_pass2').value;
  if(!owner||!name||!token)return toast('Fill in the repository and token.','err');if(p1.length<8)return toast('Passcode must be at least 8 characters.','err');if(p1!==p2)return toast('The two passcodes do not match.','err');
  toast('Checking your GitHub access…');S.token=token;S.repo={owner,name,branch};
  try{const r=await api(R());if(!r.permissions||!r.permissions.push)throw new Error('This token can read the repository but cannot write to it. Give it “Contents: Read and write”.');await api(`${R()}/branches/${encodeURIComponent(branch)}`);await vaultSave(token,S.repo,p1);await startSession()}
  catch(e){S.token=null;if(!e.status)return toast('<b>Could not reach GitHub.</b> Check your internet. Admin login only works on your real website address (https://…). It does not work inside a preview page or when index.html is opened as a file.','err');toast('<b>Could not connect.</b> '+esc(e.status===404?'Repository or branch not found (or the token has no access to it).':e.status===401?'GitHub rejected the token.':e.message),'err')}}}
async function startSession(){
 toast('Loading your website data from GitHub…');
 try{const t=await readFile('site.json',S.repo.branch);if(t==null)throw new Error('site.json was not found in the repository — upload all V4.0 files first (see PUBLISHING.md).');S.baseText=t;S.draft=fullNormalize(JSON.parse(t));S.baseRevision=S.draft.meta.revision||''}
 catch(e){S.token=null;S.unlocked=false;return toast('<b>Could not load data.</b> '+esc(e.message),'err')}
 S.unlocked=true;S.dirty=false;K.setAdminMode(true);K.setSite(S.draft);
 if(!$('admFab')){const f=document.createElement('button');f.id='admFab';f.className='adm-fab';f.type='button';f.textContent='● Publish changes';f.onclick=()=>{$('adminModal').classList.add('open');setTab('publish')};document.body.appendChild(f)}
 renderPanel()}
const closeObserver=new MutationObserver(()=>refreshBar());closeObserver.observe($('adminModal'),{attributes:true,attributeFilter:['class']});
window.KdhAdmin={show(){if(S.unlocked)renderPanel();else renderLogin()}};
})();
