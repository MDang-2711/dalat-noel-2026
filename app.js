const tripStart = new Date('2026-12-22T22:00:00+07:00');
const tripEnd = new Date('2026-12-27T18:00:00+07:00');
const map = q => `https://www.google.com/maps/search/?api=1&query=${encodeURIComponent(q)}`;

const days = [
  {date:'2026-12-23', short:'23', title:'Ngày 1 · Đến Đà Lạt', subtitle:'Đi nhẹ, cà phê và chụp hình', events:[
    ['06:00','Tới Đà Lạt, gửi hành lý','LAPIT Đà Lạt','37 Nguyễn Văn Cừ, P.1','Gọi trước xin gửi đồ hoặc early check-in.','LAPIT Da Lat 37 Nguyen Van Cu','check-in'],
    ['06:30','Bánh căn nóng buổi sáng','Bánh căn Lệ','27/44 Yersin, P.10','Đi sớm đỡ chờ, gọi bánh căn trứng và xíu mại.','Bánh căn Lệ Đà Lạt','ăn'],
    ['08:30','Cà phê đẹp, ngồi nói chuyện','Tiệm cà phê Tỏi Đen','318 Bùi Thị Xuân, P.8','Ưu tiên bàn cửa sổ, ánh sáng sáng đẹp để chụp hình.','Tiệm cà phê Tỏi Đen Đà Lạt','cà phê'],
    ['10:30','Chụp hình kiến trúc cổ','Ga Đà Lạt','1 Quang Trung, P.10','Đi trước trưa để ánh sáng đẹp và ít người.','Ga Đà Lạt','chụp hình'],
    ['12:00','Bánh ướt lòng gà','Quán Thảo','9 Đồng Tâm, P.4','Ăn vừa đủ no để chiều còn cà phê.','Bánh ướt lòng gà Thảo Đà Lạt','ăn'],
    ['13:30','Check-in và ngủ bù','LAPIT','37 Nguyễn Văn Cừ, P.1','Sạc pin, thay outfit cho buổi chiều.','LAPIT Da Lat 37 Nguyen Van Cu','nghỉ'],
    ['16:00','Dạo hồ, đón hoàng hôn','Quảng trường Lâm Viên → hồ Xuân Hương','Trần Quốc Toản, P.1','Khung giờ ảnh đẹp khoảng 16:00–17:15.','Quảng trường Lâm Viên Đà Lạt','chụp hình'],
    ['18:00','Lẩu bò bốc khói','Lẩu bò Quán Gỗ','1 Hoàng Diệu, P.5','Đi sớm tránh xếp hàng.','Lẩu bò Quán Gỗ Đà Lạt','ăn'],
    ['20:00','Đi bộ chợ đêm, ăn vặt','Chợ đêm Đà Lạt','Nguyễn Thị Minh Khai, P.1','Bánh tráng nướng, sữa đậu nành, giữ đồ cẩn thận.','Chợ đêm Đà Lạt','đi dạo'],
    ['21:30','Mua bia và đồ nhắm về phòng','Khu Nguyễn Văn Cừ – Ba Tháng Hai','','Uống nhẹ, mở nhạc và nói chuyện.','','chill']
  ]},
  {date:'2026-12-24',short:'24',title:'Ngày 2 · Đêm Noel',subtitle:'Phố cũ, outfit đẹp và ánh đèn',events:[
    ['07:30','Bánh mì xíu mại','Bánh mì Hoàng Diệu','26 Hoàng Diệu, P.5','Một bữa sáng nóng cho ngày lạnh.','Bánh mì xíu mại Hoàng Diệu Đà Lạt','ăn'],
    ['08:30','Cà phê view hồ','OLLIN Cafe','25/1 Yersin, P.10','Nắng sáng đẹp, hợp outfit sáng màu.','OLLIN Cafe Đà Lạt','cà phê'],
    ['10:30','Đi bộ phố cũ, chụp Noel','Dốc Nhà Làng → Nhà thờ Con Gà','15 Trần Phú, P.3','Chụp ban ngày trước khi khu vực quá đông.','Nhà thờ Con Gà Đà Lạt','chụp hình'],
    ['12:00','Gà nướng cơm lam','Gà nướng Lửa Hồng','Đà Lạt','Kiểm tra đúng chi nhánh trước khi chạy.','Gà nướng Lửa Hồng Đà Lạt','ăn'],
    ['13:30','Về nghỉ, chuẩn bị outfit','LAPIT','37 Nguyễn Văn Cừ, P.1','Sạc pin và mang pin dự phòng.','LAPIT Da Lat 37 Nguyen Van Cu','nghỉ'],
    ['16:30','Hoàng hôn bên hồ','Dốc Sương Nguyệt Ánh','P.9, Đà Lạt','Chụp lúc trời còn sáng rồi đi bộ về trung tâm.','Dốc Sương Nguyệt Ánh Đà Lạt','chụp hình'],
    ['18:00','Lẩu gà lá é','Tao Ngộ','5 Đường 3 Tháng 4, P.3','Đêm Noel đông, nên ăn sớm.','Lẩu gà lá é Tao Ngộ Đà Lạt','ăn'],
    ['19:45','Nhà thờ Con Gà đêm Noel','Nhà thờ Chính Tòa','15 Trần Phú, P.3','Gửi xe xa rồi đi bộ vào.','Nhà thờ Con Gà Đà Lạt','Noel'],
    ['21:30','Dạo chợ đêm hoặc cocktail','Khu Hòa Bình / On The Rocks','Trung tâm','Tuỳ mood: dạo phố hoặc tìm góc ngồi nói chuyện.','On The Rocks Cocktail Bar Đà Lạt','chill']
  ]},
  {date:'2026-12-25',short:'25',title:'Ngày 3 · Săn mây',subtitle:'Bình minh, rừng thông và nhà lồng lên đèn',events:[
    ['04:45','Chạy đi săn mây','Đồi Đa Phú','P.7, Đà Lạt','Mặc thật ấm, đường tối nên đi chậm.','Đồi Đa Phú Đà Lạt','chụp hình'],
    ['07:30','Bún bò nóng','Ngọc Hiếu','128 Ngô Quyền, P.6','Làm ấm người sau khi săn mây.','Ngọc Hiếu 128 Ngô Quyền Đà Lạt','ăn'],
    ['09:00','Cung hồ Tuyền Lâm','Hồ Tuyền Lâm → dốc An Bình','P.4, Đà Lạt','Dừng ở điểm an toàn, không đi vào khu vực cấm.','Hồ Tuyền Lâm Đà Lạt','chụp hình'],
    ['12:00','Thịt nướng và lẩu cá tầm','Quán Dì 5','Đà Lạt','Lẩu cá tầm măng chua hoặc cá nướng muối ớt.','Quán Dì 5 Đà Lạt lẩu cá tầm','ăn'],
    ['13:30','Về ngủ bù','LAPIT','37 Nguyễn Văn Cừ, P.1','Một giấc ngắn sau buổi sáng dậy sớm.','LAPIT Da Lat 37 Nguyen Van Cu','nghỉ'],
    ['16:00','Hoàng hôn, BBQ và bia','Chạng Vạng Coffee & BBQ','119 Huỳnh Tấn Phát, P.11','Ngắm nhà lồng lên đèn, ngồi lâu nói chuyện.','Chạng Vạng Coffee BBQ Đà Lạt','chill'],
    ['20:30','Acoustic hoặc về phòng','Sense Café Acoustic','Trung tâm','Nếu mệt thì mua bia về phòng, không cần cố chạy lịch.','Sense Cafe Acoustic Đà Lạt','nhạc']
  ]},
  {date:'2026-12-26',short:'26',title:'Ngày 4 · Cung đường đẹp',subtitle:'Rừng thông, cà phê và hoàng hôn',events:[
    ['07:30','Mì và sủi cảo','Mì Vĩnh Lợi','10 Phan Đình Phùng, P.2','Ăn vừa đủ cho cung đường dài.','Mì Vĩnh Lợi Đà Lạt','ăn'],
    ['08:30','Chụp hình kiến trúc','Trường Cao đẳng Đà Lạt','109 Yersin, P.10','Kiểm tra quy định vào cổng.','Trường Cao đẳng Đà Lạt','chụp hình'],
    ['10:00','Cà phê view rừng','Kong Cà Phê','Dã Chiến, P.11','Chọn bàn ngoài trời nếu nắng dịu.','Kong Cafe Đà Lạt','cà phê'],
    ['12:00','Bánh căn Nhà Chung','Bánh căn Nhà Chung','13 Nhà Chung, P.3','Gần trung tâm, tiện quay về nghỉ.','Bánh căn Nhà Chung Đà Lạt','ăn'],
    ['13:30','Nghỉ trưa','LAPIT','37 Nguyễn Văn Cừ, P.1','Sạc pin, chuẩn bị outfit hoàng hôn.','LAPIT Da Lat 37 Nguyen Van Cu','nghỉ'],
    ['15:00','Cung Ankroet – Suối Vàng','Đường Ankroet','Hướng P.7 / Lạc Dương','Chỉ dừng chụp ở lề rộng, an toàn.','Đường Ankroet Đà Lạt','chụp hình'],
    ['16:45','Cà phê hoàng hôn','Tiệm cà phê Cheo Veooo','116 Hùng Vương, P.11','Đến sớm 30–45 phút để chọn chỗ.','Cheo Veooo Đà Lạt','cà phê'],
    ['19:30','Ăn tối nướng hoặc lẩu','Tiệm Nướng Khói Thông','Đà Lạt','Gọi trước nếu đông cuối tuần.','Tiệm Nướng Khói Thông Đà Lạt','ăn'],
    ['21:30','Đi dạo hoặc mua bia về phòng','Hồ Xuân Hương / khu Hòa Bình','Trung tâm','Chốt ngày bằng một vòng đi bộ và câu chuyện dài.','Hồ Xuân Hương Đà Lạt','chill']
  ]},
  {date:'2026-12-27',short:'27',title:'Ngày 5 · Hẹn gặp lại',subtitle:'Ăn sáng, mua quà và về Sài Gòn',events:[
    ['06:30','Ăn sáng và mua đặc sản','Chợ Đà Lạt','Nguyễn Thị Minh Khai, P.1','Mứt, atiso, dâu, trà; hỏi giá trước khi mua.','Chợ Đà Lạt','mua quà'],
    ['07:45','Cà phê cuối chuyến','Khu Hòa Bình / Nguyễn Văn Cừ','P.1, Đà Lạt','Chọn quán gần khách sạn và chụp vài tấm cuối.','Khu Hòa Bình Đà Lạt','cà phê'],
    ['09:00','Check-out và trả xe','LAPIT','37 Nguyễn Văn Cừ, P.1','Kiểm tra hành lý, sạc và đồ trong tủ.','LAPIT Da Lat 37 Nguyen Van Cu','check-out'],
    ['09:30','Lên xe về Sài Gòn','Điểm đón trên vé','','Mang nước và áo khoác lên xe.','','về nhà']
  ]}
];

const escapeHTML=s=>String(s||'').replace(/[&<>'"]/g,c=>({'&':'&amp;','<':'&lt;','>':'&gt;',"'":'&#39;','"':'&quot;'}[c]));
let selected='all';
const tabs=document.querySelector('#dayTabs'), timeline=document.querySelector('#timeline');
tabs.innerHTML=`<button class="day-tab active" data-day="all">All</button>`+days.map(d=>`<button class="day-tab" data-day="${d.date}">${d.short}</button>`).join('');
tabs.addEventListener('click',e=>{const b=e.target.closest('button');if(!b)return;selected=b.dataset.day;document.querySelectorAll('.day-tab').forEach(x=>x.classList.toggle('active',x===b));render();});

function eventDate(date,time){return new Date(`${date}T${time}:00+07:00`)}
function render(){
 const now=new Date();
 timeline.innerHTML=days.filter(d=>selected==='all'||d.date===selected).map(d=>`<div class="day-block"><div class="day-heading"><h3>${escapeHTML(d.title)}</h3><span>${escapeHTML(d.subtitle)}</span></div>${d.events.map((e,i)=>{const start=eventDate(d.date,e[0]);const next=d.events[i+1]?eventDate(d.date,d.events[i+1][0]):new Date(start.getTime()+90*60000);const state=now>=start&&now<next?'current':now>=next?'past':'';return `<article class="event ${state}"><time class="event-time">${e[0]}</time><div><h4>${escapeHTML(e[1])}</h4><p class="place">${escapeHTML(e[2])}${e[3]?` · ${escapeHTML(e[3])}`:''}</p><p>${escapeHTML(e[4])}</p><span class="tag">${escapeHTML(e[6])}</span></div>${e[5]?`<a href="${map(e[5])}" target="_blank" rel="noopener">Mở Maps ↗</a>`:''}</article>`}).join('')}</div>`).join('');
}

function updateClock(){
 const now=new Date(); let diff=tripStart-now;
 const ids=['days','hours','minutes','seconds'];
 if(diff>0){const vals=[Math.floor(diff/864e5),Math.floor(diff/36e5)%24,Math.floor(diff/6e4)%60,Math.floor(diff/1000)%60];ids.forEach((id,i)=>document.querySelector('#'+id).textContent=String(vals[i]).padStart(2,'0'));document.querySelector('#tripStatus').textContent='Đếm ngược tới lúc lên xe · 22:00, 22/12';}
 else if(now<tripEnd){ids.forEach(id=>document.querySelector('#'+id).textContent='•');document.querySelector('#tripStatus').textContent='Chuyến đi đang diễn ra.';}
 else{ids.forEach(id=>document.querySelector('#'+id).textContent='00');document.querySelector('#tripStatus').textContent='Chuyến đi đã kết thúc.';}
 const all=days.flatMap(d=>d.events.map(e=>({day:d,...{e},date:eventDate(d.date,e[0])}))).sort((a,b)=>a.date-b.date);
 const next=all.find(x=>x.date>now)||all[all.length-1];
 document.querySelector('#nowTitle').textContent=now<tripStart?'Lên xe đi Đà Lạt':now<tripEnd?next.e[1]:'Hẹn Đà Lạt lần sau';
 document.querySelector('#nowMeta').textContent=now<tripStart?'22:00 · 22/12 · Sài Gòn → Đà Lạt':now<tripEnd?`${next.e[0]} · ${next.e[2]}`:'Chuyến đi 23–27/12/2026';
 const a=document.querySelector('#nowMap'); if(now>=tripStart&&now<tripEnd&&next.e[5]){a.href=map(next.e[5]);a.target='_blank';a.textContent='Mở Maps ↗'} else {a.href='#timeline';a.removeAttribute('target');a.textContent='Xem lịch'}
}

let deferredPrompt;const install=document.querySelector('#installButton');window.addEventListener('beforeinstallprompt',e=>{e.preventDefault();deferredPrompt=e;install.hidden=false});install.addEventListener('click',async()=>{if(!deferredPrompt)return;deferredPrompt.prompt();await deferredPrompt.userChoice;deferredPrompt=null;install.hidden=true});
if('serviceWorker'in navigator)window.addEventListener('load',()=>navigator.serviceWorker.register('./sw.js'));
render();updateClock();setInterval(updateClock,1000);setInterval(render,60000);

const defaultPlaces=[
 'Bánh căn Lệ|ăn sáng|27/44 Yersin, P.10',
 'Lẩu bò Quán Gỗ|ăn tối|1 Hoàng Diệu, P.5',
 'OLLIN Cafe|cà phê|25/1 Yersin, P.10',
 'Tiệm cà phê Cheo Veooo|cà phê hoàng hôn|116 Hùng Vương, P.11',
 'Chạng Vạng Coffee & BBQ|nướng và bia|119 Huỳnh Tấn Phát, P.11',
 'Chợ đêm Đà Lạt|ăn đêm|Nguyễn Thị Minh Khai, P.1',
 'Ga Đà Lạt|chụp hình|1 Quang Trung, P.10',
 'Hồ Tuyền Lâm|ngắm cảnh|P.4, Đà Lạt',
 'Kong Cà Phê|cà phê view rừng|Dã Chiến, P.11',
 'Bánh mì xíu mại Hoàng Diệu|ăn sáng|26 Hoàng Diệu, P.5'
];
let placeLines=JSON.parse(localStorage.getItem('dalatPlaces')||'null')||defaultPlaces;
const parsedPlaces=()=>placeLines.map(line=>{const [name,type,address]=line.split('|');return{name:name?.trim(),type:type?.trim()||'địa điểm',address:address?.trim()||'Đà Lạt'}}).filter(x=>x.name);

const editDialog=document.querySelector('#editDialog'),placeEditor=document.querySelector('#placeEditor'),noteEditor=document.querySelector('#noteEditor');
function openEditor(){placeEditor.value=placeLines.join('\n');noteEditor.value=localStorage.getItem('dalatNote')||'';editDialog.showModal()}
document.querySelector('#editButton').addEventListener('click',openEditor);
document.querySelector('#secretEdit').addEventListener('dblclick',openEditor);
document.querySelector('#saveData').addEventListener('click',()=>{placeLines=placeEditor.value.split('\n').map(x=>x.trim()).filter(Boolean);localStorage.setItem('dalatPlaces',JSON.stringify(placeLines));localStorage.setItem('dalatNote',noteEditor.value);editDialog.close();renderDeck();document.querySelector('#wheelResult').textContent='Danh sách đã cập nhật.'});
document.querySelector('#resetData').addEventListener('click',()=>{placeLines=[...defaultPlaces];localStorage.removeItem('dalatPlaces');localStorage.removeItem('dalatNote');placeEditor.value=placeLines.join('\n')});

let wheelTurns=0;
document.querySelector('#spinButton').addEventListener('click',()=>{const choices=parsedPlaces();if(!choices.length)return;const selectedPlace=choices[Math.floor(Math.random()*choices.length)];wheelTurns+=1440+Math.floor(Math.random()*720);const wheel=document.querySelector('#wheel');wheel.style.transform=`rotate(${wheelTurns}deg)`;document.querySelector('#wheelLabel').textContent='Đang chọn';setTimeout(()=>{document.querySelector('#wheelLabel').textContent=selectedPlace.name;document.querySelector('#wheelResult').innerHTML=`${escapeHTML(selectedPlace.type)} · ${escapeHTML(selectedPlace.address)}<br><a href="${map(selectedPlace.name+' '+selectedPlace.address)}" target="_blank" rel="noopener">Mở Google Maps ↗</a>`},4000)});

let deckIndex=0,startX=0,dragging=false;
function renderDeck(){const choices=parsedPlaces();if(!choices.length)return;deckIndex%=choices.length;const deck=document.querySelector('#swipeDeck');deck.innerHTML=[2,1,0].map(offset=>{const p=choices[(deckIndex+offset)%choices.length];return `<article class="swipe-card" style="transform:translateY(${offset*6}px) scale(${1-offset*.025});z-index:${3-offset}" data-top="${offset===0}"><p>${escapeHTML(p.type)}</p><h3>${escapeHTML(p.name)}</h3><p>${escapeHTML(p.address)}</p></article>`}).join('');bindSwipe()}
function chooseCard(liked){const choices=parsedPlaces(),p=choices[deckIndex%choices.length],card=document.querySelector('.swipe-card[data-top="true"]');card.style.transform=`translateX(${liked?120:-120}%) rotate(${liked?12:-12}deg)`;card.style.opacity='0';document.querySelector('#matchText').innerHTML=liked?`Đã chọn <strong>${escapeHTML(p.name)}</strong> · <a href="${map(p.name+' '+p.address)}" target="_blank">Mở Maps ↗</a>`:'Đã bỏ qua.';setTimeout(()=>{deckIndex++;renderDeck()},260)}
function bindSwipe(){const card=document.querySelector('.swipe-card[data-top="true"]');card.addEventListener('pointerdown',e=>{dragging=true;startX=e.clientX;card.setPointerCapture(e.pointerId)});card.addEventListener('pointermove',e=>{if(!dragging)return;const dx=e.clientX-startX;card.style.transform=`translateX(${dx}px) rotate(${dx/25}deg)`});card.addEventListener('pointerup',e=>{dragging=false;const dx=e.clientX-startX;if(Math.abs(dx)>80)chooseCard(dx>0);else card.style.transform=''})}
document.querySelector('#passButton').addEventListener('click',()=>chooseCard(false));document.querySelector('#likeButton').addEventListener('click',()=>chooseCard(true));renderDeck();

function randomNearby(){const hour=new Date().getHours(),choices=parsedPlaces().filter(p=>hour>=20?p.type.includes('đêm')||p.type.includes('bia')||p.type.includes('ăn'):hour<10?p.type.includes('sáng')||p.type.includes('cà phê'):true);const pool=choices.length?choices:parsedPlaces(),p=pool[Math.floor(Math.random()*pool.length)];document.querySelector('#randomTitle').textContent=p.name;document.querySelector('#randomMeta').textContent=`${p.type} · ${p.address}`;document.querySelector('#nearbyButton').onclick=()=>window.open(map(p.name+' '+p.address),'_blank')}
document.querySelector('#nearbyButton').addEventListener('click',randomNearby);randomNearby();
const tiktokQueries=['đà lạt quán ăn đêm ngon 2026','đà lạt cafe view đẹp ít người','đà lạt chỗ chụp hình hoàng hôn','đà lạt quán nướng chill hai người','đà lạt cung đường rừng thông đẹp','đà lạt địa điểm mới hot 2026','đà lạt ăn sáng món nóng','đà lạt acoustic tối'];
document.querySelector('#tiktokButton').addEventListener('click',()=>{const q=tiktokQueries[Math.floor(Math.random()*tiktokQueries.length)];document.querySelector('#tiktokQuery').textContent=`Tìm: ${q}`;window.open(`https://www.tiktok.com/search?q=${encodeURIComponent(q)}`,'_blank','noopener')});

const observer=new IntersectionObserver(entries=>entries.forEach(e=>e.target.classList.toggle('visible',e.isIntersecting)),{threshold:.12});document.querySelectorAll('.reveal').forEach(el=>observer.observe(el));
window.addEventListener('scroll',()=>{const p=Math.min(window.scrollY/700,1);document.querySelector('.hero-copy').style.transform=`translateY(${p*42}px)`;document.querySelector('.hero-copy').style.opacity=String(1-p*.55)},{passive:true});

let ytPlayer,ytReady=false,musicPlaying=false;
window.onYouTubeIframeAPIReady=()=>{ytPlayer=new YT.Player('youtubePlayer',{height:'1',width:'1',videoId:'AlGP23srwmY',playerVars:{playsinline:1,loop:1,playlist:'AlGP23srwmY',controls:0,rel:0},events:{onReady:()=>{ytReady=true},onStateChange:e=>{musicPlaying=e.data===YT.PlayerState.PLAYING;syncMusicUI()}}})};
function syncMusicUI(){const panel=document.querySelector('#musicPlayer'),toggle=document.querySelector('#musicToggle'),status=document.querySelector('#musicStatus');panel.classList.toggle('playing',musicPlaying);toggle.setAttribute('aria-pressed',String(musicPlaying));toggle.setAttribute('aria-label',musicPlaying?'Tạm dừng nhạc':'Phát nhạc');status.textContent=musicPlaying?'Đang phát':'Đã dừng'}
document.querySelector('#musicToggle').addEventListener('click',()=>{if(!ytReady)return;musicPlaying?ytPlayer.pauseVideo():ytPlayer.playVideo()});
document.querySelector('#musicClose').addEventListener('click',()=>document.querySelector('#musicPlayer').classList.toggle('compact'));
