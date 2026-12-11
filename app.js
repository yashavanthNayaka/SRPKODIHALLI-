/* Shree Kshetra Kodihally — V4.0 public site.
   Reads everything from data/site.json (published through GitHub by the admin panel).
   The admin tools live in assets/admin.js and are only loaded after the five-tap login. */
'use strict';
const T={
kn:{heritage:"ನಮ್ಮೂರ ಗತವೈಭವ",darshanTitle:"ಅಮ್ಮನವರ ದಿವ್ಯ ದರ್ಶನ",darshanSub:"",darshanCaption1:"ಉತ್ಸವ ಮೂರ್ತಿ",darshanCaption2:"ಮೂಲ ಮೂರ್ತಿ",uploadVideo:"ವೀಡಿಯೊ ಅಪ್‌ಲೋಡ್",uploadPhoto:"ಫೋಟೋ ಅಪ್‌ಲೋಡ್",qualityAdminHint:"ಐಚ್ಛಿಕ: ಪ್ರತಿ ಗುಣಮಟ್ಟದ ಪ್ರತ್ಯೇಕ ವೀಡಿಯೊ ಫೈಲ್ ಸೇರಿಸಿ. ಖಾಲಿ ಬಿಟ್ಟರೆ ಆ ಗುಣಮಟ್ಟದ ಆಯ್ಕೆ ತೋರಿಸಲಾಗುವುದಿಲ್ಲ.",shortBrand:"ಶ್ರೀ ಕ್ಷೇತ್ರ ಕೋಡಿಹಳ್ಳಿ",admin:"Admin Login",welcome:"ಭಕ್ತಿಪೂರ್ವಕ ಸ್ವಾಗತ",temple:"ಶ್ರೀ ರೇಣುಕಾಪರಮೇಶ್ವರಿ (ಕೋಡಿಹಳ್ಳಮ್ಮ)",village:"ಶ್ರೀ ಕ್ಷೇತ್ರ ಕೋಡಿಹಳ್ಳಿ",intro:"ನಮ್ಮ ಊರಿನ ಹಬ್ಬಗಳು, ಕಾರ್ಯಕ್ರಮಗಳು, ವೀಡಿಯೊಗಳು, ಛಾಯಾಚಿತ್ರಗಳು ಮತ್ತು ಪ್ರಮುಖ ಪ್ರಕಟಣೆಗಳನ್ನು ಒಂದೇ ಸ್ಥಳದಲ್ಲಿ ವೀಕ್ಷಿಸಿ.",seeEvents:"ಮುಂಬರುವ ಕಾರ್ಯಕ್ರಮಗಳು",seeVideos:"ವೀಡಿಯೊಗಳನ್ನು ವೀಕ್ಷಿಸಿ",locationBtn:"📍 ಸ್ಥಳದ ದಾರಿ",eventsTitle:"ಮುಂಬರುವ ಹಬ್ಬಗಳು ಮತ್ತು ಕಾರ್ಯಕ್ರಮಗಳು",eventsSub:"ಮುಖ್ಯ ದಿನಾಂಕಗಳು ಮತ್ತು ಊರಿನ ವಿಶೇಷ ಕಾರ್ಯಕ್ರಮಗಳು",updates:"ನವೀಕರಣಗಳು",noticeTitle:"ಪ್ರಮುಖ ಪ್ರಕಟಣೆಗಳು",noticeSub:"ಊರಿನ ಜನರಿಗೆ ಅಗತ್ಯವಾದ ಮಾಹಿತಿ",videoTitle:"ವೀಡಿಯೊ ಸಂಗ್ರಹ",videoSub:"ವೀಡಿಯೊಗಳನ್ನು ಇಲ್ಲಿ ವೀಕ್ಷಿಸಿ ಅಥವಾ ಡೌನ್‌ಲೋಡ್ ಮಾಡಿ",photoTitle:"ಫೋಟೋ ಸಂಗ್ರಹ",photoSub:"ದೇವಾಲಯ, ಹಬ್ಬಗಳು ಮತ್ತು ನಮ್ಮ ಊರಿನ ನೆನಪುಗಳು",footer:"ನಮ್ಮ ಊರು • ನಮ್ಮ ಸಂಸ್ಕೃತಿ • ನಮ್ಮ ಹೆಮ್ಮೆ",adminTitle:"ವೆಬ್‌ಸೈಟ್ ನಿರ್ವಹಣೆ",loginInfo:"ನಿರ್ವಹಣಾ ಪ್ಯಾನೆಲ್ ತೆರೆಯಲು ನಿಮ್ಮ ಆಡಳಿತ ಪ್ರವೇಶ ಕೋಡ್ ನಮೂದಿಸಿ.",passcode:"ಆಡಳಿತ ಪ್ರವೇಶ ಕೋಡ್",login:"ಲಾಗಿನ್",addEvent:"ಕಾರ್ಯಕ್ರಮ ಸೇರಿಸಿ",addNotice:"ಪ್ರಕಟಣೆ ಸೇರಿಸಿ",uploadMedia:"ಮೀಡಿಯಾ ಅಪ್‌ಲೋಡ್",titleKn:"ಶೀರ್ಷಿಕೆ (ಕನ್ನಡ)",titleEn:"Title (English)",date:"ದಿನಾಂಕ ಮತ್ತು ಸಮಯ",dateOnly:"ದಿನಾಂಕ",timeOnly:"ಸಮಯ",dayAuto:"ವಾರದ ದಿನ (ಸ್ವಯಂಚಾಲಿತ)",descKn:"ವಿವರಣೆ (ಕನ್ನಡ)",descEn:"Description (English)",publish:"ಪ್ರಕಟಿಸಿ",mediaType:"ವೀಡಿಯೊ ಅಥವಾ ಫೋಟೋ",chooseFile:"ಫೈಲ್ ಆಯ್ಕೆಮಾಡಿ",upload:"ಅಪ್‌ಲೋಡ್",storageHint:"ಡೆಮೊ: ಫೈಲ್ ಈ ಬ್ರೌಸರ್‌ನಲ್ಲೇ ತಾತ್ಕಾಲಿಕವಾಗಿ ಕಾಣಿಸುತ್ತದೆ. ಎಲ್ಲರಿಗೂ ಲಿಂಕ್ ಮೂಲಕ ವೀಕ್ಷಣೆ/ಡೌನ್‌ಲೋಡ್ ಮಾಡಲು ಕ್ಲೌಡ್ ಸ್ಟೋರೇಜ್ ಮತ್ತು ಹೋಸ್ಟಿಂಗ್ ಜೋಡಿಸಬೇಕು.",noEvents:"ಸದ್ಯಕ್ಕೆ ಕಾರ್ಯಕ್ರಮಗಳನ್ನು ಪ್ರಕಟಿಸಿಲ್ಲ.",noNotices:"ಸದ್ಯಕ್ಕೆ ಪ್ರಕಟಣೆಗಳಿಲ್ಲ.",noVideos:"ಇನ್ನೂ ವೀಡಿಯೊಗಳನ್ನು ಸೇರಿಸಿಲ್ಲ.",noPhotos:"ಇನ್ನೂ ಫೋಟೋಗಳನ್ನು ಸೇರಿಸಿಲ್ಲ.",download:"ಡೌನ್‌ಲೋಡ್",watch:"ವೀಕ್ಷಿಸಿ",dateLabel:"ದಿನಾಂಕ",loginWrong:"ತಪ್ಪಾದ ಪಾಸ್‌ಕೋಡ್."},
en:{heritage:"THE GLORIOUS HERITAGE OF OUR VILLAGE",darshanTitle:"DIVINE DARSHAN OF THE DEITY",darshanSub:"",darshanCaption1:"Adorned in golden ornaments",darshanCaption2:"A divine floral decoration",uploadVideo:"Upload Video",uploadPhoto:"Upload Photo",qualityAdminHint:"Optional: add a separate video file for each quality. A quality option appears to visitors only when its file is supplied.",shortBrand:"Shree Kshetra Kodihally",admin:"Admin Login",welcome:"A DEVOTIONAL WELCOME",temple:"Shree Renukaparameshwari (Kodihallamma)",village:"Shree Kshetra Kodihally",intro:"Explore village festivals, events, videos, photographs and important announcements — all in one place.",seeEvents:"Upcoming Events",seeVideos:"Watch Videos",locationBtn:"📍 Get Directions",eventsTitle:"Upcoming Festivals & Events",eventsSub:"Important dates and special village programmes",updates:"UPDATES",noticeTitle:"Important Announcements",noticeSub:"Useful information for our village community",videoTitle:"Video Gallery",videoSub:"Watch or download village videos",photoTitle:"Photo Gallery",photoSub:"Temple, festivals and memories of our village",footer:"OUR VILLAGE • OUR CULTURE • OUR PRIDE",adminTitle:"Website Administration",loginInfo:"Enter your admin access code to open the control panel.",passcode:"Admin access code",login:"Login",addEvent:"Add Event",addNotice:"Add Announcement",uploadMedia:"Upload Media",titleKn:"Title (Kannada)",titleEn:"Title (English)",date:"Date and time",dateOnly:"Date",timeOnly:"Time",dayAuto:"Day of week (automatic)",descKn:"Description (Kannada)",descEn:"Description (English)",publish:"Publish",mediaType:"Video or photo",chooseFile:"Choose file",upload:"Upload",storageHint:"Demo: files appear temporarily in this browser only. Cloud storage and hosting must be connected for everyone to view/download through a public link.",noEvents:"No events have been published yet.",noNotices:"No announcements yet.",noVideos:"No videos added yet.",noPhotos:"No photos added yet.",download:"Download",watch:"Watch",dateLabel:"Date",loginWrong:"Incorrect passcode."}
};
Object.assign(T.kn,{
 nearbyTitle:'📍 Nearby Must Visit Places', nearbySub:'ಶ್ರೀ ಕ್ಷೇತ್ರ ಕೋಡಿಹಳ್ಳಿಯ ಸುತ್ತಲಿನ ದೇವಾಲಯಗಳು ಮತ್ತು ವಿಶೇಷ ಸ್ಥಳಗಳು.',
 templesTitle:'🛕 ದೇವಾಲಯಗಳು', templesSub:'ದೇವಾಲಯಗಳ ಇತಿಹಾಸ, ಸ್ಥಳ ಮತ್ತು ಚಿತ್ರಗಳು',
 festivalTitle:'🎊 ಹಬ್ಬದ ಗ್ಯಾಲರಿ', festivalSub:'ಹಬ್ಬ ಮತ್ತು ಉತ್ಸವಗಳ ಚಿತ್ರಗಳು ಮತ್ತು ವೀಡಿಯೊಗಳು',
 decorationTitle:'🌸 ದೇವಾಲಯ ಅಲಂಕಾರ ಗ್ಯಾಲರಿ', decorationSub:'ದೇವಾಲಯ ಮತ್ತು ದೇವಿಯ ಅಲಂಕಾರದ ಚಿತ್ರಗಳು'});
Object.assign(T.en,{
 nearbyTitle:'📍 Nearby Must Visit Places', nearbySub:'Explore temples and special places around Shree Kshetra Kodihally.',
 templesTitle:'🛕 Temples', templesSub:'History, location and photos of our temples',
 festivalTitle:'🎊 Festival Gallery', festivalSub:'Photos and videos of festivals and utsavas',
 decorationTitle:'🌸 Temple Decoration Gallery', decorationSub:'Decorations of the temple and the Goddess'});

const $=id=>document.getElementById(id);
const esc=(s='')=>String(s==null?'':s).replace(/[&<>"']/g,c=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[c]));
let lang='kn';try{lang=localStorage.getItem('kdhLang')||'kn'}catch(e){}
let SITE=null;const previews={};let ADMIN_MODE=false;
const L=(en,kn)=>lang==='kn'?kn:en;
const src=p=>!p?'':/^(https?:|blob:|data:)/.test(p)?p:(previews[p]||p);
const pick=(o,k)=>{if(!o)return'';const kn=o[k+'Kn']||'',en=o[k+'En']||'';return lang==='kn'?(kn||en):(en||kn)};
const locale=()=>lang==='kn'?'kn-IN':'en-IN';
const todayStr=()=>{const d=new Date();return d.getFullYear()+'-'+String(d.getMonth()+1).padStart(2,'0')+'-'+String(d.getDate()).padStart(2,'0')};
function normalize(d){d=d&&typeof d==='object'?d:{};const arr=k=>Array.isArray(d[k])?d[k]:[];return{meta:d.meta||{},settings:d.settings||{},slideshow:{photos:(d.slideshow&&d.slideshow.photos)||[],audio:(d.slideshow&&d.slideshow.audio)||null},temples:arr('temples'),places:arr('places'),events:arr('events'),notices:arr('notices'),jatra:arr('jatra'),gallery:arr('gallery'),layout:(d.layout&&Array.isArray(d.layout.hidden))?d.layout:{hidden:[]},credits:(d.credits&&Array.isArray(d.credits.links))?d.credits:null}}
const num=v=>(v===''||v==null||!isFinite(Number(v)))?null:Number(v);
const validLL=(a,b)=>num(a)!=null&&num(b)!=null&&Math.abs(a)<=90&&Math.abs(b)<=180;
function haversineKm(a,b,c,d){const R=6371,r=v=>v*Math.PI/180,dl=r(c-a),dn=r(d-b),x=Math.sin(dl/2)**2+Math.cos(r(a))*Math.cos(r(c))*Math.sin(dn/2)**2;return 2*R*Math.asin(Math.sqrt(x))}
function distKm(p){const s=SITE.settings||{};if(validLL(s.templeLat,s.templeLng)&&validLL(p.lat,p.lng))return haversineKm(+s.templeLat,+s.templeLng,+p.lat,+p.lng);return null}
const fmtKm=k=>k<10?k.toFixed(1)+' km':Math.round(k)+' km';
function ytId(u){const m=String(u||'').match(/(?:youtu\.be\/|youtube\.com\/(?:watch\?(?:.*&)?v=|embed\/|shorts\/|live\/))([A-Za-z0-9_-]{11})/);return m?m[1]:(/^[A-Za-z0-9_-]{11}$/.test(u||'')?u:null)}

/* ---------- language ---------- */
function setLang(l){lang=l;try{localStorage.setItem('kdhLang',l)}catch(e){}document.documentElement.lang=l;document.querySelectorAll('[data-i18n]').forEach(el=>{const k=el.dataset.i18n;if(T[l][k]!=null)el.textContent=T[l][k]});$('knBtn').classList.toggle('active',l==='kn');$('enBtn').classList.toggle('active',l==='en');if(SITE)renderAll()}

/* ---------- media helpers ---------- */
const lists={};let listSeq=0;
function reg(items){const k='l'+(++listSeq);lists[k]=items;return k}
function thumb(m){
 if(m.type==='youtube')return `<img src="https://i.ytimg.com/vi/${esc(m.yt)}/hqdefault.jpg" alt="" loading="lazy"><span class="play-badge">▶</span>`;
 if(m.type==='video')return `<video src="${esc(src(m.src))}#t=0.1" muted playsinline preload="metadata"></video><span class="play-badge">▶</span>`;
 return `<img src="${esc(src(m.src))}" alt="${esc(pick(m,'caption')||pick(m,'title'))}" loading="lazy">`}
function tiles(items){
 if(!items.length)return '';const key=reg(items);
 return items.map((m,i)=>`<figure class="v4-tile" tabindex="0" role="button" onclick="openList('${key}',${i})" onkeydown="if(event.key==='Enter')openList('${key}',${i})"><div class="tile-media">${thumb(m)}</div>${(pick(m,'title')||pick(m,'caption'))?`<p>${esc(pick(m,'title')||pick(m,'caption'))}</p>`:''}</figure>`).join('')}
function strip(items){if(!items||!items.length)return'';const key=reg(items);return `<div class="ev-media">${items.map((m,i)=>`<button type="button" class="ev-thumb" onclick="openList('${key}',${i})" aria-label="Open">${thumb(m)}</button>`).join('')}</div>`}
const emptyBox=t=>`<p class="v4-empty">${t}</p>`;

/* ---------- renderers ---------- */
function renderEvents(){
 const t=todayStr();let list=SITE.events.slice().sort((a,b)=>(a.date||'9999').localeCompare(b.date||'9999')||(a.time||'').localeCompare(b.time||''));
 if(!ADMIN_MODE)list=list.filter(e=>!e.date||e.date>=t);
 const icon={festival:'🎉',pooja:'🪔',event:'📅'};
 $('eventList').innerHTML=list.length?list.map(e=>{const past=e.date&&e.date<t;const d=e.date?new Date(e.date+'T12:00:00'):null;
  const dl=d?d.toLocaleDateString(locale(),{weekday:'long'})+' · '+d.toLocaleDateString(locale(),{day:'2-digit',month:'long',year:'numeric'}):'';
  const tm=e.time?(()=>{const[h,m]=e.time.split(':').map(Number),x=new Date();x.setHours(h,m,0,0);return ' · '+x.toLocaleTimeString(locale(),{hour:'numeric',minute:'2-digit'})})():'';
  return `<article class="event-card${past?' is-past':''}"><div class="event-date">${icon[e.kind]||'📅'} ${esc(dl)}${esc(tm)}${past?' · '+L('Past','ಮುಗಿದಿದೆ'):''}</div><h3>${esc(pick(e,'title'))}</h3><p>${esc(pick(e,'desc'))}</p>${strip(e.media)}</article>`}).join(''):`<div class="empty">${T[lang].noEvents}</div>`}
function renderNotices(){
 const t=todayStr();let list=SITE.notices.filter(n=>ADMIN_MODE||!n.until||n.until>=t);const icon={announcement:'📢',festival:'🎊',pooja:'🪔'};
 $('noticeList').innerHTML=list.length?list.map(n=>`<div class="notice" style="margin-bottom:12px"><div class="notice-icon">${icon[n.kind]||'📢'}</div><div><h3>${esc(pick(n,'title'))}</h3><p>${esc(pick(n,'desc'))}</p>${strip(n.media)}</div></div>`).join(''):`<div class="empty">${T[lang].noNotices}</div>`}
function mediaCards(cat,type,emptyTxt){
 const items=SITE.gallery.filter(g=>g.cat===cat).slice().reverse();if(!items.length)return `<div class="empty">${emptyTxt}</div>`;const key=reg(items);
 return items.map((m,i)=>{const title=esc(pick(m,'title')||'');const when=m.added?new Date(m.added).toLocaleDateString(locale()):'';
  const open=`openList('${key}',${i})`;
  return `<article class="media-card"><div class="media-preview"><button class="video-open-btn" onclick="${open}" aria-label="Open">${type==='photo'?`<img src="${esc(src(m.src))}" alt="${title}" loading="lazy">`:thumb(m)}</button></div><div class="media-info"><h3>${title}</h3><small>${esc(when)}</small><div class="media-actions">${type==='photo'?`<a class="small-btn" href="${esc(src(m.src))}" download>${T[lang].download}</a>`:`<button class="small-btn" onclick="${open}">${L('▶ Watch video','▶ ವೀಕ್ಷಿಸಿ')}</button>`}</div></div></article>`}).join('')}
function renderGalleries(){
 $('videoList').innerHTML=mediaCards('video','video',T[lang].noVideos);
 $('photoList').innerHTML=mediaCards('photo','photo',T[lang].noPhotos);
 const set=(id,cat,txt)=>{$(id).innerHTML=tiles(SITE.gallery.filter(g=>g.cat===cat).slice().reverse())||emptyBox(txt)};
 set('festivalGalleryList','festival',L('Festival photos and videos will be added soon.','ಹಬ್ಬದ ಚಿತ್ರಗಳನ್ನು ಶೀಘ್ರದಲ್ಲೇ ಸೇರಿಸಲಾಗುತ್ತದೆ.'));
 set('decorationGalleryList','decoration',L('Temple decoration photos will be added soon.','ದೇವಾಲಯ ಅಲಂಕಾರದ ಚಿತ್ರಗಳನ್ನು ಶೀಘ್ರದಲ್ಲೇ ಸೇರಿಸಲಾಗುತ್ತದೆ.'));
 set('dailyDarshanGallery','daily','ದರ್ಶನದ ಚಿತ್ರಗಳನ್ನು ಶೀಘ್ರದಲ್ಲೇ ಸೇರಿಸಲಾಗುತ್ತದೆ.');
 set('weeklyPoojaGallery','weekly','ವಾರದ ಪೂಜೆಯ ಚಿತ್ರಗಳನ್ನು ಶೀಘ್ರದಲ್ಲೇ ಸೇರಿಸಲಾಗುತ್ತದೆ.')}
function renderJatra(){
 $('jatraPublicList').innerHTML=SITE.jatra.map(x=>{const meta=x.date?new Date(x.date+'T00:00:00').toLocaleDateString(locale(),{day:'2-digit',month:'long',year:'numeric'})+(x.time?' · '+esc(x.time):''):'ದಿನಾಂಕ ಪ್ರಕಟವಾಗಿಲ್ಲ · Date not announced';
  return `<article class="v4-jatra-item"><h3>${esc(x.nameKn||x.nameEn)}</h3>${x.nameKn&&x.nameEn?`<div>${esc(x.nameEn)}</div>`:''}<div class="v4-jatra-meta">${meta}</div>${pick(x,'desc')?`<p>${esc(pick(x,'desc'))}</p>`:''}${strip(x.media)}</article>`}).join('')}
function renderTemples(){
 const sec=$('temples');const show=SITE.temples.length>0;sec.classList.toggle('hidden',!show);if(!show)return;
 $('templeList').innerHTML=SITE.temples.map(t=>{const c=(t.media||[]).find(m=>m.type==='image');return `<button type="button" class="temple-card" onclick="openDetail('temple','${esc(t.id)}')"><div class="temple-cover">${c?`<img src="${esc(src(c.src))}" alt="${esc(pick(t,'name'))}" loading="lazy">`:'<span>🛕</span>'}</div><div class="temple-body"><h3>${esc(pick(t,'name'))}</h3>${pick(t,'loc')?`<p>📍 ${esc(pick(t,'loc'))}</p>`:''}</div></button>`}).join('')}
function renderNearby(){
 const host=$('nearbyPlacesList');if(!SITE.places.length){host.innerHTML=`<div class="nearby-empty">📍 ${L('No places added yet.','ಇನ್ನೂ ಸ್ಥಳಗಳನ್ನು ಸೇರಿಸಿಲ್ಲ.')}<br>${L('New temples and places added by the admin will appear here.','ಹೊಸ ದೇವಾಲಯಗಳು ಮತ್ತು ಸ್ಥಳಗಳು ಇಲ್ಲಿ ಕಾಣಿಸುತ್ತವೆ.')}</div>`;return}
 const rows=SITE.places.map(p=>({p,d:distKm(p)})).sort((a,b)=>(a.d==null)-(b.d==null)||(a.d||0)-(b.d||0));
 host.innerHTML='<div class="nearby-name-list">'+rows.map(({p,d})=>`<button class="nearby-name-button" type="button" onclick="openDetail('place','${esc(p.id)}')"><span class="place-name">${p.kind==='tourist'?'🏞️':'🛕'} ${esc(pick(p,'name'))}</span><span class="place-right">${d!=null?`<span class="place-dist">${fmtKm(d)}</span>`:''}<span class="place-chevron" aria-hidden="true">›</span></span></button>`).join('')+'</div>'}
function renderDirectionsBtn(){const s=SITE.settings||{};const a=$('directionsBtn');if(!a)return;if(validLL(s.templeLat,s.templeLng))a.href=`https://www.google.com/maps/dir/?api=1&destination=${s.templeLat},${s.templeLng}&travelmode=driving`;else if(s.templeMapsUrl)a.href=s.templeMapsUrl}
const LAYOUT_ITEMS=[
['btnEvents','Button: Upcoming events (top)','.hero-actions a[href="#events"]','Buttons'],
['btnVideos','Button: Watch videos (top)','.hero-actions a[href="#videos"]','Buttons'],
['btnDirections','Button: Location / directions (top)','#directionsBtn','Buttons'],
['btnLang','Buttons: Kannada / English switch','.topbar .lang','Buttons'],
['btnNearbyMore','Button: Nearby places "see all"','.nearby-slide-cta-wrap,.hero-nearby-controls','Buttons'],
['secNearby','Section: Nearby Must Visit Places','#nearbyMustVisit','Sections'],
['secDeity','Section: Divya Darshana slideshow & song','.deity-showcase','Sections'],
['secTemples','Section: Temples','#temples','Sections'],
['secEvents','Section: Events','#events','Sections'],
['secNotices','Section: Announcements','#announcements','Sections'],
['secVideos','Section: Video gallery','#videos','Sections'],
['secPhotos','Section: Photo gallery','#photos','Sections'],
['secFestival','Section: Festival gallery','#festivalGallery','Sections'],
['secDecoration','Section: Temple decoration gallery','#decorationGallery','Sections'],
['secDarshan','Section: Daily darshan','#dailyDarshan','Sections'],
['secPooja','Section: Weekly pooja','#weeklyPooja','Sections'],
['secJatra','Section: Jatra Mahotsava','#jatraMahotsava','Sections'],
['footSocial','Footer: social / credit links','.social-heading,.social-links','Footer']];
function applyLayout(){const hid=new Set((SITE.layout&&SITE.layout.hidden)||[]);LAYOUT_ITEMS.forEach(it=>{document.querySelectorAll(it[2]).forEach(el=>{const off=hid.has(it[0]);el.classList.toggle('kdh-off',off&&!ADMIN_MODE);el.classList.toggle('kdh-off-preview',off&&ADMIN_MODE)})})}
function renderCredits(){const c=SITE.credits;const box=document.querySelector('.social-links');if(!box||!c)return;box.innerHTML='';c.links.forEach(l=>{if(!l||!/^https:\/\//i.test(l.url||''))return;const a=document.createElement('a');a.href=l.url;a.target='_blank';a.rel='noopener noreferrer';a.textContent=l.label||l.url;box.appendChild(a)});const h=document.querySelector('.social-heading');if(h&&c.heading)h.textContent=c.heading}
function renderAll(){if(!SITE)return;lists&&Object.keys(lists).forEach(k=>delete lists[k]);renderEvents();renderNotices();renderGalleries();renderJatra();renderTemples();renderNearby();renderDirectionsBtn();setupDevotional();renderCredits();applyLayout()}

/* ---------- temple / place detail overlay ---------- */
function mapsLinks(p){
 const has=validLL(p.lat,p.lng),s=SITE.settings||{},q=encodeURIComponent((pick(p,'name')+' '+pick(p,'loc')).trim());
 const view=has?`https://www.google.com/maps/search/?api=1&query=${p.lat},${p.lng}`:(p.mapsUrl&&/^https?:/.test(p.mapsUrl)?p.mapsUrl:`https://www.google.com/maps/search/?api=1&query=${q}`);
 const dest=has?`${p.lat},${p.lng}`:q;const nav=`https://www.google.com/maps/dir/?api=1&destination=${dest}&travelmode=driving`;
 const fromTemple=validLL(s.templeLat,s.templeLng)?`${nav}&origin=${s.templeLat},${s.templeLng}`:null;return{view,nav,fromTemple}}
function openDetail(kind,id){
 const p=(kind==='temple'?SITE.temples:SITE.places).find(x=>x.id===id);if(!p)return;
 const page=$('nearbyPlaceDetail'),box=$('nearbyPlaceDetailContent');$('detailBack').textContent=L('← Back to Kodihally website','← ವೆಬ್‌ಸೈಟ್‌ಗೆ ಹಿಂತಿರುಗಿ');
 const ml=mapsLinks(p),d=distKm(p),media=p.media||[];const imgs=media.filter(m=>m.type==='image'),vids=media.filter(m=>m.type!=='image');
 const text=t=>t?`<div class="nearby-history">${esc(t)}</div>`:'';
 box.innerHTML=`<h1>${kind==='place'?(p.kind==='tourist'?'🏞️ ':'🛕 '):'🛕 '}${esc(pick(p,'name'))}</h1><div class="nearby-meta"><div>📍 <strong>${L('Location','ಸ್ಥಳ')}</strong><br>${esc(pick(p,'loc')||L('Location not added','ಸ್ಥಳ ಸೇರಿಸಿಲ್ಲ'))}</div>${d!=null?`<div style="margin-top:9px">🚗 <strong>${L('Distance from Shree Kshetra Kodihally','ಶ್ರೀ ಕ್ಷೇತ್ರ ಕೋಡಿಹಳ್ಳಿಯಿಂದ ದೂರ')}</strong><br>${fmtKm(d)} <small>(${L('approx., straight line','ಸುಮಾರು, ನೇರ ದೂರ')})</small></div>`:''}</div>
 <div class="nearby-actions detail-actions"><a class="nearby-map-btn" href="${esc(ml.view)}" target="_blank" rel="noopener noreferrer">📍 ${L('View location','ಸ್ಥಳ ನೋಡಿ')} <span aria-hidden="true">↗</span></a><a class="nearby-map-btn" href="${esc(ml.nav)}" target="_blank" rel="noopener noreferrer">🧭 ${L('Navigate (from my location)','ದಾರಿ ತೋರಿಸಿ (ನನ್ನ ಸ್ಥಳದಿಂದ)')} <span aria-hidden="true">↗</span></a>${ml.fromTemple?`<a class="nearby-map-btn" href="${esc(ml.fromTemple)}" target="_blank" rel="noopener noreferrer">🛕 ${L('Directions from Kodihally','ಕೋಡಿಹಳ್ಳಿಯಿಂದ ದಾರಿ')} <span aria-hidden="true">↗</span></a>`:''}</div>
 ${pick(p,'desc')?`<h2 class="nearby-gallery-title">${L('About','ವಿವರ')}</h2>${text(pick(p,'desc'))}`:''}
 <h2 class="nearby-gallery-title">${L('History & Importance','ಇತಿಹಾಸ ಮತ್ತು ಮಹತ್ವ')}</h2>${text(pick(p,'history')||L('History will be added soon.','ಇತಿಹಾಸವನ್ನು ಶೀಘ್ರದಲ್ಲೇ ಸೇರಿಸಲಾಗುತ್ತದೆ.'))}
 <h2 class="nearby-gallery-title">📷 ${L('Photo Gallery','ಫೋಟೋ ಗ್ಯಾಲರಿ')}</h2><div class="v4-gallery">${tiles(imgs)||emptyBox(L('No photos added yet.','ಇನ್ನೂ ಫೋಟೋಗಳನ್ನು ಸೇರಿಸಿಲ್ಲ.'))}</div>
 <h2 class="nearby-gallery-title">🎥 ${L('Video Gallery','ವೀಡಿಯೊ ಗ್ಯಾಲರಿ')}</h2><div class="v4-gallery">${tiles(vids)||emptyBox(L('No videos added yet.','ಇನ್ನೂ ವೀಡಿಯೊಗಳನ್ನು ಸೇರಿಸಿಲ್ಲ.'))}</div>`;
 page.classList.remove('hidden');page.scrollTop=0;document.body.style.overflow='hidden';try{history.replaceState(null,'','#'+kind+'-'+encodeURIComponent(id))}catch(e){}}
function closeDetail(){$('nearbyPlaceDetail').classList.add('hidden');document.body.style.overflow='';try{history.replaceState(null,'',location.pathname+location.search)}catch(e){}}
function openFromHash(){const m=decodeURIComponent(location.hash||'').match(/^#(temple|place)-(.+)$/);if(m)openDetail(m[1],m[2])}

/* ---------- media viewer (photo / video / YouTube) ---------- */
let viewer={list:[],i:0};
function openList(key,i){viewer={list:lists[key]||[],i};showMedia()}
function mkey(m){return m.id||m.src||m.yt}
function likes(){try{return JSON.parse(localStorage.getItem('kdhLikes')||'{}')}catch(e){return{}}}
function showMedia(){
 const m=viewer.list[viewer.i];if(!m)return;const st=$('mvStage');
 $('mvTitle').textContent=pick(m,'title')||pick(m,'caption')||(m.type==='image'?L('Photo','ಫೋಟೋ'):L('Video','ವೀಡಿಯೊ'));
 st.innerHTML=m.type==='youtube'?`<iframe src="https://www.youtube-nocookie.com/embed/${esc(m.yt)}?rel=0" title="YouTube video" allow="accelerometer; encrypted-media; picture-in-picture; fullscreen" allowfullscreen></iframe>`:m.type==='video'?`<video src="${esc(src(m.src))}" controls playsinline preload="metadata"></video>`:`<img src="${esc(src(m.src))}" alt="">`;
 const dl=$('mvDownload');dl.style.display=m.type==='youtube'?'none':'';dl.href=src(m.src);dl.textContent='⬇ '+T[lang].download;
 $('mvPrev').style.display=$('mvNext').style.display=viewer.list.length>1?'':'none';
 const liked=!!likes()[mkey(m)];$('mvLike').firstChild.textContent=liked?'♥ ':'♡ ';$('mvLike').classList.toggle('liked',liked);$('mvLikeLabel').textContent=L('Like','ಇಷ್ಟವಾಯಿತು');
 $('mediaViewer').classList.add('open')}
function stepMedia(d){const n=viewer.list.length;if(!n)return;viewer.i=(viewer.i+d+n)%n;showMedia()}
function toggleLike(){const m=viewer.list[viewer.i];if(!m)return;const l=likes();l[mkey(m)]=!l[mkey(m)];try{localStorage.setItem('kdhLikes',JSON.stringify(l))}catch(e){}showMedia()}
function closeMedia(){$('mvStage').innerHTML='';$('mediaViewer').classList.remove('open')}
document.addEventListener('keydown',e=>{if(e.key==='Escape'){if($('mediaViewer').classList.contains('open'))closeMedia();else if(!$('nearbyPlaceDetail').classList.contains('hidden'))closeDetail()}});

/* ---------- devotional slideshow + audio (same behaviour as V3.17) ---------- */
const dev={audio:new Audio(),slides:[],idx:0,timer:null,bound:false,audioSrc:''};
const fmtT=t=>{if(!Number.isFinite(t))return'0:00';const m=Math.floor(t/60),s=Math.floor(t%60);return m+':'+String(s).padStart(2,'0')};
function devRender(){const a=dev.audio,playing=!a.paused;document.querySelectorAll('[data-audio-control]').forEach(c=>{const b=c.querySelector('.murti-play');b.textContent=playing?'Ⅱ':'▶';b.setAttribute('aria-label',playing?'Pause devotional audio':'Play devotional audio');c.querySelector('.murti-time').textContent=fmtT(a.currentTime)+' / '+fmtT(a.duration);c.querySelector('.murti-progress').value=a.duration?a.currentTime/a.duration*100:0})}
async function devPlay(){try{await dev.audio.play();devRender()}catch(e){devRender();const t=document.querySelector('.murti-time');if(t)t.textContent='Tap ▶ to play'}}
function devToggle(){if(!dev.audioSrc)return;if(dev.audio.paused)devPlay();else dev.audio.pause()}
function devNext(){if(dev.slides.length<2)return;dev.slides[dev.idx].classList.remove('active');dev.idx=(dev.idx+1)%dev.slides.length;dev.slides[dev.idx].classList.add('active')}
function devStart(){if(dev.timer||dev.slides.length<2)return;dev.timer=setInterval(devNext,4800)}
function devStop(){if(dev.timer){clearInterval(dev.timer);dev.timer=null}}
function setupDevotional(){
 const wrap=$('deitySlideshow'),ph=(SITE.slideshow&&SITE.slideshow.photos)||[];
 if(ph.length){const sig=ph.map(p=>src(p.src)).join('|');if(wrap.dataset.sig!==sig){wrap.dataset.sig=sig;wrap.innerHTML=ph.map((p,i)=>`<img class="devotional-slide${i?'':' active'}" src="${esc(src(p.src))}" alt="${esc(pick(p,'alt')||'Temple photo')}"${i?' loading="lazy"':''}>`).join('');dev.idx=0}}
 dev.slides=[...wrap.querySelectorAll('.devotional-slide')];if(dev.idx>=dev.slides.length)dev.idx=0;
 const au=SITE.slideshow&&SITE.slideshow.audio&&SITE.slideshow.audio.src;const ctl=document.querySelector('.murti-audio');
 if(ctl)ctl.style.display=au?'':'none';
 const full=au?src(au):'';if(full!==dev.audioSrc){const wasPlaying=!dev.audio.paused;dev.audio.pause();dev.audioSrc=full;if(full){dev.audio.src=full;dev.audio.preload='metadata';dev.audio.load()}else dev.audio.removeAttribute('src');if(wasPlaying&&full)devPlay();devRender()}
 if(!dev.bound){dev.bound=true;
  document.querySelectorAll('[data-audio-control]').forEach(c=>{c.querySelector('.murti-play').addEventListener('click',e=>{e.stopPropagation();devToggle()});c.querySelector('.murti-progress').addEventListener('input',e=>{if(Number.isFinite(dev.audio.duration))dev.audio.currentTime=dev.audio.duration*(Number(e.target.value)/100)})});
  ['timeupdate','loadedmetadata','play','pause','ended','seeked'].forEach(ev=>dev.audio.addEventListener(ev,devRender));
  dev.audio.addEventListener('play',devStart);dev.audio.addEventListener('pause',devStop);dev.audio.addEventListener('ended',devStop);
  $('deitySlideshow').addEventListener('click',devToggle);
  const row=document.querySelector('.deity-photos');
  if(row&&'IntersectionObserver'in window){let inView=false;new IntersectionObserver(es=>{for(const en of es){if(en.isIntersecting&&!inView){inView=true;if(dev.audioSrc)devPlay()}else if(!en.isIntersecting&&inView){inView=false;if(!dev.audio.paused)dev.audio.pause();devStop()}}},{threshold:.18}).observe(row)}}
}

/* ---------- hero ↔ nearby swipe slides (kept from V3.17) ---------- */
function initHeroNearbySwipe(){
 const hero=document.querySelector('main > .hero'),nearby=$('nearbyMustVisit');if(!hero||!nearby||hero.closest('.hero-nearby-carousel'))return;
 const deity=document.querySelector('main > .deity-showcase');
 const carousel=document.createElement('section');carousel.className='hero-nearby-carousel';carousel.setAttribute('aria-label','Homepage slides');
 const track=document.createElement('div');track.className='hero-nearby-track';track.id='heroNearbyTrack';track.setAttribute('role','region');track.setAttribute('aria-roledescription','carousel');track.setAttribute('aria-label','Swipe between Hero and Nearby Must Visit Places');
 hero.parentNode.insertBefore(carousel,hero);track.appendChild(hero);track.appendChild(nearby);carousel.appendChild(track);
 const controls=document.createElement('div');controls.className='hero-nearby-controls';controls.innerHTML='<div class="hero-nearby-dots" aria-label="Homepage slide position"><button type="button" data-slide="0" aria-label="Hero" aria-current="true"></button><button type="button" data-slide="1" aria-label="Nearby Must Visit Places" aria-current="false"></button></div>';carousel.appendChild(controls);
 const dots=[...controls.querySelectorAll('.hero-nearby-dots button')];const go=i=>track.scrollTo({left:Math.max(0,Math.min(1,i))*track.clientWidth,behavior:'smooth'});
 controls.addEventListener('click',e=>{const b=e.target.closest('button[data-slide]');if(b)go(Number(b.dataset.slide))});
 let tick=false;track.addEventListener('scroll',()=>{if(tick)return;tick=true;requestAnimationFrame(()=>{const i=track.scrollLeft>=track.clientWidth*.5?1:0;dots.forEach((d,j)=>d.setAttribute('aria-current',String(j===i)));tick=false})},{passive:true});
 if(deity&&carousel.nextSibling!==deity)carousel.parentNode.insertBefore(deity,carousel.nextSibling);
 const wrap=document.createElement('div');wrap.className='nearby-slide-cta-wrap';wrap.innerHTML='<button type="button" class="nearby-slide-cta" aria-label="Open Nearby Must Visit Places"><span data-i18n="nearbyTitle">'+T[lang].nearbyTitle+'</span><span class="cta-arrow" aria-hidden="true">→</span></button>';hero.appendChild(wrap);wrap.querySelector('button').addEventListener('click',()=>go(1))}

/* ---------- admin entry: five taps on the creator name ---------- */
function openAdmin(){$('adminModal').classList.add('open');if(window.KdhAdmin){window.KdhAdmin.show();return}
 const s=document.createElement('script');s.src='admin.js?v=4.1';s.onload=()=>window.KdhAdmin.show();s.onerror=()=>{$('adminRoot').innerHTML='<p class="hint">Could not load the admin tools. Check your internet connection and try again.</p>'};document.head.appendChild(s)}
function closeAdmin(){$('adminModal').classList.remove('open')}
(function(){const t=$('creatorSecretTrigger');if(!t)return;let first=0,n=0;
 function tap(e){if(e)e.preventDefault();const now=Date.now();if(!first||now-first>5000){first=now;n=1;return}n++;if(n>=5){first=0;n=0;openAdmin()}}
 t.style.cursor='pointer';t.addEventListener('click',tap);t.addEventListener('keydown',e=>{if(e.key==='Enter'||e.key===' ')tap(e)});
 const q=new URLSearchParams(location.search);if(q.get('admin')==='qr'){q.delete('admin');history.replaceState({},document.title,location.pathname+(q.toString()?'?'+q:'')+location.hash);window.addEventListener('load',openAdmin)}})();

/* ---------- start ---------- */
window.Kdh={LAYOUT_ITEMS,getSite:()=>SITE,setSite:d=>{SITE=normalize(d);renderAll()},renderAll,previews,setAdminMode:v=>{ADMIN_MODE=!!v;renderAll()},esc,pick,src,ytId,validLL,haversineKm,distKm,fmtKm,num,todayStr,lang:()=>lang,L};
async function boot(){
 initHeroNearbySwipe();
 try{const r=await fetch('site.json?cb='+Date.now(),{cache:'no-store'});if(!r.ok)throw new Error(r.status);SITE=normalize(await r.json())}catch(e){console.warn('Could not load data/site.json — showing the built-in page only.',e);SITE=normalize(null)}
 setLang(lang);openFromHash()}
if(document.readyState==='loading')document.addEventListener('DOMContentLoaded',boot);else boot();
