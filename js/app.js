/* Watcharapong นาฬิกาหรู — ระบบหน้าร้าน ล็อกอินจำลอง และหลังบ้านแอดมิน
   ข้อมูลทั้งหมดเก็บใน localStorage ของเบราว์เซอร์ */

/* ป้ายหัวคอลัมน์สำหรับตารางบนมือถือ */
new MutationObserver(()=>{for(const c of document.querySelectorAll('.stack td:not([data-l])')){let i=0,p=c;while(p=p.previousElementSibling)i+=p.colSpan;c.dataset.l=c.closest('table').rows[0].cells[i]?.textContent||''}}).observe(document,{childList:true,subtree:true})

{
const $=s=>document.querySelector(s),$$=s=>[...document.querySelectorAll(s)];
const esc=s=>String(s??'').replace(/[&<>"']/g,c=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[c]));
const baht=n=>'฿'+Math.round(+n||0).toLocaleString('th-TH');
const uid=p=>p+Date.now().toString(36)+Math.random().toString(36).slice(2,6);
const ymd=d=>`${d.getFullYear()}-${String(d.getMonth()+1).padStart(2,'0')}-${String(d.getDate()).padStart(2,'0')}`;
const dt=ts=>{const d=new Date(ts);return d.toLocaleDateString('th-TH',{day:'numeric',month:'short',year:'2-digit'})+' '+d.toLocaleTimeString('th-TH',{hour:'2-digit',minute:'2-digit'})};
const dday=s=>new Date(s+'T00:00').toLocaleDateString('th-TH',{weekday:'short',day:'numeric',month:'short',year:'2-digit'});
const safeImg=s=>/^(img\/[\w.-]+|data:image\/(webp|jpeg|png);base64,[A-Za-z0-9+/=]+)$/.test(s||'')?s:'img/w1.webp';
const PROV=['กรุงเทพมหานคร','นนทบุรี','ปทุมธานี','สมุทรปราการ','ชลบุรี','นครราชสีมา','บุรีรัมย์','ขอนแก่น','เชียงใหม่','ภูเก็ต','สงขลา','สุราษฎร์ธานี'];
const PAY={bank:'โอนผ่านธนาคาร (จำลอง)',inst:'ผ่อน 0% (จำลอง)',store:'ชำระที่บูทีค'};
const OST={pending:'รอยืนยัน',confirmed:'ยืนยันแล้ว',shipping:'กำลังจัดส่ง',delivered:'ส่งมอบแล้ว',cancelled:'ยกเลิกแล้ว'};
const OSTP={...OST,shipping:'พร้อมรับที่บูทีค',delivered:'รับเรือนแล้ว'};
const AST={pending:'รอยืนยัน',confirmed:'ยืนยันแล้ว',done:'มาตามนัดแล้ว',cancelled:'ยกเลิกแล้ว'};
const FLOW=['pending','confirmed','shipping','delivered'];

/* ================= seed data ================= */
function seed(){
 const C=[['heritage','Heritage','เรือนแต่งกายคลาสสิก เรียบและบาง','img/w2.webp'],['marina','Marina','นาฬิกาดำน้ำ กันน้ำ 300 เมตร','img/w4.webp'],['chrono','Chrono R','โครโนกราฟกลไกอัตโนมัติ','img/w7.webp'],['octa','Octa','ตัวเรือนแปดเหลี่ยม สายในตัว','img/w8.webp'],['atelier','Atelier','กลไกโครงโปร่ง งานฝีมือ','img/w10.webp'],['luna','Luna','เรือนเล็กสำหรับข้อมือเรียว','img/w12.webp'],['acc','Accessories','สายและอุปกรณ์เสริม','img/w14.webp']].map((c,i)=>({id:c[0],name:c[1],th:c[2],img:c[3],order:i,show:c[0]!=='acc'}));
 const R=[
 ['heritage','Heritage Or 40','KH-4001-YG',690000,'w1','ทองคำ 18K',40,'40 มม.','10.4 มม.','ทองซันเรย์ ไม่มีตัวเลข','อัตโนมัติ KT-12','70 ชั่วโมง',50,'สายทองคำ 18K สามข้อ','',0,0,'เรือนทองคำทั้งเรือน หน้าปัดซันเรย์เรียบสนิท ไม่มีตัวเลขกวนสายตา ให้สีทองทำหน้าที่ทั้งหมด',2],
 ['heritage','Heritage Classique 38','KH-3802-SS',89000,'w2','สแตนเลสสตีล 904L',38,'38 มม.','9.8 มม.','สีเงินโอปอล ช่องวันที่ที่ 3 นาฬิกา','อัตโนมัติ KT-08','42 ชั่วโมง',30,'สายหนังกระเบนสีดำ','สายหนังกระเบนสีดำ | 0\nสายหนังลูกวัวสีน้ำตาล | 0\nสายเหล็กมิลานีส | 6500',0,0,'เรือนแต่งกายขนาด 38 มม. กระจกแซฟไฟร์ทรงโดม เข้ากับเชิ้ตทุกแบบ เป็นเรือนแรกที่เราแนะนำ',8],
 ['heritage','Heritage Bleu Nuit 40','KH-4003-SS',112000,'w3','สแตนเลสสตีล 904L',40,'40 มม.','10.9 มม.','น้ำเงินซันเรย์ หลักชั่วโมงทอง','อัตโนมัติ KT-12','70 ชั่วโมง',50,'สายหนังจระเข้สีน้ำเงินเข้ม','สายหนังจระเข้สีน้ำเงิน | 0\nสายเหล็กห้าข้อ | 9800',0,1,'หน้าปัดน้ำเงินที่เปลี่ยนเฉดตามแสง จากน้ำเงินสดกลางวันเป็นเกือบดำยามค่ำ',5],
 ['marina','Marina 300 Abysse','KM-4401-SS',175000,'w4','สแตนเลสสตีล 904L',44,'44 มม.','13.6 มม.','ไล่เฉดน้ำเงิน–ดำ เรืองแสง','อัตโนมัติ KT-21','80 ชั่วโมง',300,'สายเหล็กสามข้อ ปรับความยาวได้','สายเหล็กสามข้อ | 0\nสายเหล็ก และสายยางสำรอง | 7900',0,0,'นาฬิกาดำน้ำเต็มรูปแบบ ขอบหมุนทางเดียว ตัวชี้และหลักชั่วโมงเรืองแสงอ่านค่าได้ในน้ำลึก',6],
 ['marina','Marina 300 Sable','KM-4102-SS',189000,'w5','สแตนเลสสตีล 904L',41,'41 มม.','12.8 มม.','ทองเนื้อทราย ช่องวันที่','อัตโนมัติ KT-21','80 ชั่วโมง',300,'สายเหล็กสามข้อ ปรับความยาวได้','',0,1,'หน้าปัดสีทรายผิวหยาบ ตัดกับขอบเซรามิกสีดำ ใส่ดำน้ำได้จริงและใส่ไปงานได้',4],
 ['chrono','Chrono R Tabac','KC-4001-SS',169000,'w6','สแตนเลสสตีล 904L',40,'40 มม.','13.2 มม.','น้ำตาลยาสูบ สองวงย่อย','โครโนกราฟอัตโนมัติ KT-C2','58 ชั่วโมง',100,'สายหนังวินเทจสีน้ำตาล','สายหนังวินเทจสีน้ำตาล | 0\nสายหนังสีดำ | 0',0,0,'โครโนกราฟสไตล์ทศวรรษ 1960 ตัวเลขอารบิกขนาดใหญ่ ขอบวัดความเร็วรอบตัวเรือน',5],
 ['chrono','Chrono R Bicolore','KC-4202-TT',219000,'w7','สแตนเลสสตีลและทองคำ 18K',42,'42 มม.','13.9 มม.','น้ำเงิน สามวงย่อย','โครโนกราฟอัตโนมัติ KT-C3','58 ชั่วโมง',200,'สายเหล็กสองกษัตริย์','',0,0,'ตัวเรือนสองกษัตริย์ สแตนเลสสตีลสลับทองคำ 18K จับเวลาได้ 12 ชั่วโมง',3],
 ['octa','Octa 40 Or Rose','KO-4001-RG',890000,'w8','ทองชมพู 18K',40,'40 มม.','9.6 มม.','เทาเข้มซันเรย์','อัตโนมัติบางพิเศษ KT-09','60 ชั่วโมง',100,'สายทองชมพู 18K ในตัวเรือน','',0,0,'ตัวเรือนแปดเหลี่ยมกับสายในตัวที่ต่อเป็นชิ้นเดียว ทองชมพูขัดด้านสลับเงา หนาเพียง 9.6 มม.',1],
 ['atelier','Atelier Squelette Or','KA-4201-YG',459000,'w9','ทองคำ 18K',42,'42 มม.','12.1 มม.','ขาว เปิดโชว์กลไก ประดับเพชร 8 เม็ด','อัตโนมัติโครงโปร่ง KT-S1','48 ชั่วโมง',50,'สายหนังจระเข้สีดำ','สายหนังจระเข้สีดำ | 0\nสายหนังจระเข้สีน้ำตาล | 0',0,0,'หน้าปัดเว้าเผยกลไกที่ขัดลายด้วยมือ มองเห็นจักรกลทำงานตลอดเวลา',2],
 ['atelier','Atelier Émeraude','KA-4202-CE',520000,'w10','เซรามิกและทองชมพู 18K',42,'42 มม.','11.8 มม.','เขียวมรกต โครงโปร่ง','อัตโนมัติโครงโปร่ง KT-S1','48 ชั่วโมง',50,'สายหนังลูกวัวสีดำ','',88,1,'รุ่นจำกัด 88 เรือน ตัวเรือนเซรามิกสีเขียวเข้มตัดกับกลไกสีทอง สลักหมายเลขเรือนที่ฝาหลัง',3],
 ['luna','Luna 34 Rose Diamant','KL-3401-RG',329000,'w11','ทองชมพู 18K',34,'34 มม.','9.2 มม.','มุกขาว เลขโรมัน ขอบเพชร 96 เม็ด','ควอตซ์ความเที่ยงตรงสูง KT-Q1','แบตเตอรี่ราว 5 ปี',30,'สายทองชมพูลายเกล็ด ประดับเพชร','',0,0,'ขอบเพชร 96 เม็ด กับเลขโรมันสีดำบนหน้าปัดมุก เรือนสำหรับโอกาสพิเศษ',2],
 ['luna','Luna 36 Émeraude','KL-3602-YG',265000,'w12','ทองคำ 18K',36,'36 มม.','9.4 มม.','เขียวมรกต วงเพชรด้านใน','ควอตซ์ความเที่ยงตรงสูง KT-Q1','แบตเตอรี่ราว 5 ปี',50,'สายทองคำ 18K สามข้อ','',0,1,'หน้าปัดเขียวมรกตซันเรย์ ล้อมด้วยวงเพชรด้านใน สีทองคำเข้ากับผิวเอเชีย',3],
 ['luna','Luna Carré','KL-2203-YG',298000,'w13','ทองคำ 18K',22,'22 × 28 มม.','7.8 มม.','งาช้าง ทรงสี่เหลี่ยม','ควอตซ์ความเที่ยงตรงสูง KT-Q1','แบตเตอรี่ราว 5 ปี',30,'สายทองคำ 18K ห้าข้อ','',0,0,'ทรงสี่เหลี่ยมแบบนาฬิกาข้อมือยุคแรก บางเพียง 7.8 มม. ใส่คู่กับกำไลได้ดี',2],
 ['acc','สายยางเปลี่ยนสลับ ชุด 6 เส้น','KS-RB06',7900,'w14','',0,'','','','','',0,'ยางไวไนต์ หัวเข็มขัดสแตนเลส','ความกว้าง 20 มม. | 0\nความกว้าง 22 มม. | 0',0,0,'สายยางหกสีพร้อมสปริงบาร์ปลดเร็ว เปลี่ยนเองได้โดยไม่ต้องใช้เครื่องมือ ใช้กับ Marina และ Chrono R',20]];
 const P=R.map((r,i)=>({id:'k'+(i+1),col:r[0],name:r[1],ref:r[2],price:r[3],img:'img/'+r[4]+'.webp',mat:r[5],sz:r[6],szl:r[7],th:r[8],dial:r[9],mov:r[10],res:r[11],wr:r[12],strap:r[13],opts:r[14],ltd:r[15],isNew:!!r[16],desc:r[17],stock:r[18],acc:r[0]==='acc',active:true,created:i}));
 return {v:3,seq:1004,
  settings:{name:'Watcharapong',sub:'วัชรพงศ์ · Bangkok',ann:'จัดส่งฟรีพร้อมประกันเต็มมูลค่า · รับประกันสากล 5 ปี · ผ่อน 0% นาน 10 เดือน',
   heroK:'คอลเลกชันใหม่ Atelier 2027',heroT:'เวลาที่ถูก\nประกอบด้วยมือ',heroP:'นาฬิกากลไกจากบูทีคกรุงเทพฯ ทุกเรือนผ่านการตั้งเวลาเดินก่อนส่งมอบ พร้อมใบรับรองหมายเลขเครื่องและการรับประกันสากล 5 ปี',heroImg:'img/h6.webp',
   feat:'k10',edK:'คอลเลกชัน Luna',edT:'เรียบ เบา และอยู่กับคุณได้ทุกวัน',edP:'ตัวเรือน 22 ถึง 36 มิลลิเมตร กลไกควอตซ์ความเที่ยงตรงสูง อายุแบตเตอรี่ราว 5 ปี เหมาะกับข้อมือเรียวเล็กและการใส่ทุกวัน',edCol:'luna',edImg:'img/h3.webp',
   svT:'บริการหลังการขาย',svP:'ดูแลโดยช่างนาฬิกาประจำบูทีค ตลอดอายุการใช้งานของนาฬิกา',svImg:'img/h5.webp',
   services:[{v:'5 ปี',t:'รับประกันสากล',p:'ครอบคลุมกลไกและตัวเรือนจากการใช้งานปกติ ลงทะเบียนหมายเลขเครื่องให้ทันทีที่ส่งมอบ'},{v:'฿18,000',t:'ล้างและตั้งเครื่อง',p:'แนะนำทุก 5–7 ปี ถอดล้าง หล่อลื่น เปลี่ยนซีล ทดสอบกันน้ำ และตั้งเวลาเดินใหม่ ราคาเริ่มต้นสำหรับกลไกอัตโนมัติ'},{v:'ฟรี',t:'ปรับขนาดสายและขัดเงา',p:'ปรับข้อสายเหล็กได้ตลอดเวลา และขัดเงาตัวเรือนฟรีหนึ่งครั้งในปีแรก'},{v:'เทิร์น',t:'รับเทิร์นนาฬิกาเดิม',p:'นำนาฬิกาเรือนเดิมของร้านมาประเมินราคาเพื่อเป็นส่วนลดสำหรับเรือนใหม่ได้ที่บูทีค'}],
   bqImg:'img/h4.webp',bqIntro:'ลองสวมจริง ปรับขนาดสาย และพูดคุยกับผู้เชี่ยวชาญแบบส่วนตัว ใช้เวลาประมาณ 45 นาทีต่อนัด',addr:'ชั้น 1 อาคารวัชรพงศ์ ถนนสุขุมวิท กรุงเทพฯ',hours:'ทุกวัน 11:00–20:00 น.',phone:'02-000-0000',times:'11:00, 13:00, 15:00, 17:00, 19:00',
   about:'บูทีคนาฬิกากลไกในกรุงเทพฯ ทุกเรือนตั้งเวลาเดินและตรวจสอบก่อนส่งมอบ',eng:2500,instM:10,instMin:30000,maxQty:2,warranty:'5 ปี'},
  cols:C,products:P,users:[],orders:[],appts:[]};
}
async function hashPw(pw,salt){try{const b=await crypto.subtle.digest('SHA-256',new TextEncoder().encode(salt+':'+pw));return [...new Uint8Array(b)].map(x=>x.toString(16).padStart(2,'0')).join('')}catch(e){let h=5381;for(const c of salt+':'+pw)h=(h*33^c.charCodeAt(0))>>>0;return 'f'+h.toString(16)}}
async function mkUser(name,email,phone,pw,role){const salt=Math.random().toString(36).slice(2,10);return {id:uid('u'),name,email:email.toLowerCase(),phone,line:'',prov:'กรุงเทพมหานคร',zip:'',role,salt,hash:await hashPw(pw,salt),created:Date.now(),cart:[],wish:[]}}
async function seedPeople(db){
 const a=await mkUser('ผู้ดูแลร้าน','admin@watcharapong.demo','0800000000','Admin1234','admin');
 const c=await mkUser('สมชาย ใจดี','somchai@example.com','0812345678','Demo1234','customer');
 c.line='99 ถนนมิตรภาพ ต.ในเมือง อ.เมือง';c.prov='นครราชสีมา';c.zip='30000';
 db.users=[a,c];
 const P=Object.fromEntries(db.products.map(p=>[p.id,p])),day=864e5,now=Date.now();
 const mk=(no,ago,ids,status,dl,pay)=>{const items=ids.map(([id,opt,q])=>({id,name:P[id].name,ref:P[id].ref,img:P[id].img,opt,eng:'',q,u:P[id].price}));return {no:'KT'+no,uid:c.id,ts:now-ago*day,items,total:items.reduce((s,i)=>s+i.u*i.q,0),dl,pay,gift:false,buyer:{name:c.name,phone:c.phone,mail:c.email,line:c.line,prov:c.prov,zip:c.zip},status,sample:true,log:[{ts:now-ago*day,s:'pending'}]}};
 db.orders=[mk(1003,1,[['k3','สายหนังจระเข้สีน้ำเงิน',1]],'pending','ship','inst'),mk(1002,6,[['k4','สายเหล็กสามข้อ',1],['k14','ความกว้าง 22 มม.',1]],'shipping','ship','bank'),mk(1001,21,[['k2','สายหนังกระเบนสีดำ',1]],'delivered','pick','store')];
 const d1=new Date(now+2*day),d2=new Date(now+5*day);
 db.appts=[{id:uid('a'),uid:c.id,name:c.name,phone:c.phone,date:ymd(d1),time:'15:00',model:'k10',note:'ข้อมือ 17 ซม.',status:'confirmed',ts:now-day,sample:true},{id:uid('a'),uid:null,name:'คุณลูกค้าตัวอย่าง',phone:'0899999999',date:ymd(d2),time:'13:00',model:'',note:'งบประมาณราว 2 แสน',status:'pending',ts:now,sample:true}];
}

/* ================= storage ================= */
const KEY='kalanthorn-db-v3',SKEY='kalanthorn-sess-v1';
let DB=null,SESS={uid:null,cart:[],wish:[],f:{col:'',mat:'',sz:'',sort:'rec',q:''},dl:'ship',pay:'bank',gift:false,last:''},cur=null,next='';
function save(){try{localStorage.setItem(KEY,JSON.stringify(DB));return true}catch(e){toast('บันทึกไม่สำเร็จ พื้นที่เก็บข้อมูลของเบราว์เซอร์อาจเต็ม ลองใช้รูปขนาดเล็กลง');return false}}
function saveS(){try{localStorage.setItem(SKEY,JSON.stringify(SESS))}catch(e){}}
const S=()=>DB.settings;
const me=()=>DB.users.find(u=>u.id===SESS.uid)||null;
const isAdmin=()=>me()?.role==='admin';
const cart=()=>me()?me().cart:SESS.cart;
const wish=()=>me()?me().wish:SESS.wish;
const persist=()=>{me()?save():saveS()};
const P=id=>DB.products.find(p=>p.id===id);
const COL=id=>DB.cols.find(c=>c.id===id)||{name:'—',th:''};
const live=()=>DB.products.filter(p=>p.active);
const opts=p=>(p.opts||'').split('\n').map(l=>l.split('|')).filter(x=>x[0].trim()).map(x=>[x[0].trim(),+(x[1]||0)||0]);
const unit=c=>{const p=P(c.id);if(!p)return 0;const o=opts(p).find(x=>x[0]===c.opt);return p.price+(o?o[1]:0)+(c.eng?+S().eng:0)};
const inst=n=>Math.ceil(n/(+S().instM||10));
const toast=m=>{const t=$('#toast');t.textContent=m;t.classList.add('show');clearTimeout(toast.h);toast.h=setTimeout(()=>t.classList.remove('show'),2200)};
const img=(src,alt='',eager)=>`<img src="${esc(safeImg(src))}" alt="${esc(alt)}" ${eager?'':'loading="lazy"'} decoding="async">`;
const heart=`<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.6"><path d="M12 20s-7-4.4-7-10a4 4 0 0 1 7-2.6A4 4 0 0 1 19 10c0 5.6-7 10-7 10z"/></svg>`;
function ask(msg,ok='ยืนยัน',danger){return new Promise(r=>{const d=$('#dlg');d.classList.add('sm');$('#dlgb').innerHTML=`<h2>${esc(msg)}</h2><div class="ft"><button class="btn o" id="dn">ยกเลิก</button><button class="btn ${danger?'d':''}" id="dy">${esc(ok)}</button></div>`;d.hidden=false;$('#dy').focus();const end=v=>{d.hidden=true;d.classList.remove('sm');r(v)};$('#dy').onclick=()=>end(true);$('#dn').onclick=()=>end(false)})}
function closeDlg(){$('#dlg').hidden=true;$('#dlg').classList.remove('sm')}

/* ================= storefront ================= */
function renderChrome(){const s=S();
 $('#ann').textContent=s.ann;$('#ann').hidden=!s.ann;
 for(const id of ['#lg-name','#ft-name','#ft-name2','#pd-brand'])$(id).textContent=s.name;
 $('#lg-sub').textContent=s.sub;document.title=s.name+' นาฬิกาหรู';
 $('#ft-about').textContent=s.about;$('#ft-inst').textContent=`ผ่อน 0% ${s.instM} เดือน`;
 const u=me();$('#who').textContent=u?'สวัสดี '+u.name.split(' ')[0]:'';
 $('#hd-adm').hidden=$('#nav-adm').hidden=!isAdmin();
 dots()}
function renderHome(){const s=S();
 $('#hero-img').src=safeImg(s.heroImg);$('#hero-k').textContent=s.heroK;$('#hero-t').textContent=s.heroT;$('#hero-p').textContent=s.heroP;
 $('#facts').innerHTML=`<div><b>${live().filter(p=>!p.acc).length}</b><span>รุ่นในบูทีค</span></div><div><b>${esc(s.warranty)}</b><span>รับประกันสากล</span></div><div><b>0%</b><span>ผ่อนนาน ${esc(s.instM)} เดือน</span></div>`;
 const cols=[...DB.cols].sort((a,b)=>a.order-b.order);
 $('#colgrid').innerHTML=cols.filter(c=>c.show).map(c=>`<button class="col" data-col="${esc(c.id)}">${img(c.img)}<em>${live().filter(p=>p.col===c.id).length} รุ่น</em><div><b>${esc(c.name)}</b><span>${esc(c.th)}</span></div></button>`).join('');
 $('#fcol').innerHTML=cols.map(c=>`<p><button data-col="${esc(c.id)}">${esc(c.name)}</button></p>`).join('');
 const f=P(s.feat);$('#featsec').hidden=!(f&&f.active);
 if(f&&f.active)$('#feat').innerHTML=`<div class="ph">${img(f.img,f.name)}</div>
 <div>${f.ltd?`<span class="tag">รุ่นจำกัด ${esc(f.ltd)} เรือน</span>`:f.isNew?'<span class="tag">มาใหม่</span>':''}<h2>${esc(f.name)}</h2><p>${esc(f.desc)}</p>
 ${f.acc?'':`<div class="spec"><div><span>ตัวเรือน</span>${esc(f.szl)} · ${esc(f.mat)}</div><div><span>กลไก</span>${esc(f.mov)}</div><div><span>กำลังสำรอง</span>${esc(f.res)}</div><div><span>กันน้ำ</span>${esc(f.wr)} เมตร</div></div>`}
 <div class="pr">${baht(f.price)}</div><div class="inst">หรือผ่อน ${baht(inst(f.price))} × ${esc(s.instM)} เดือน 0%</div>
 <div class="cta" style="margin-top:24px"><button class="btn" data-id="${f.id}">ดูรายละเอียด</button><button class="btn o" data-appt="${f.id}">นัดชมเรือนจริง</button></div></div>`;
 $('#ed-img').src=safeImg(s.edImg);$('#ed-k').textContent=s.edK;$('#ed-t').textContent=s.edT;$('#ed-p').textContent=s.edP;$('#ed-btn').textContent='ดูคอลเลกชัน '+COL(s.edCol).name;$('#ed-btn').dataset.col=s.edCol;
 $('#sv-img').src=safeImg(s.svImg);$('#sv-t').textContent=s.svT;$('#sv-p').textContent=s.svP;
 $('#svl').innerHTML=s.services.filter(x=>x.t).map(x=>`<div><b>${esc(x.v)}</b><section><h3>${esc(x.t)}</h3><p>${esc(x.p)}</p></section></div>`).join('');
 $('#bq-img').src=safeImg(s.bqImg);
 $('#bq-info').innerHTML=`<p>${esc(s.bqIntro)}</p><p><b>บูทีค</b>${esc(s.addr)}</p><p><b>เวลาทำการ</b>${esc(s.hours)}</p><p><b>โทร</b>${esc(s.phone)}</p><p style="font-size:13px;color:#9ea3b0">ที่อยู่และเบอร์โทรเป็นข้อมูลตัวอย่าง</p>`;
 $('#ap-time').innerHTML='<option value="">เลือกเวลา</option>'+s.times.split(',').map(t=>t.trim()).filter(Boolean).map(t=>`<option>${esc(t)}</option>`).join('');
 const keep=$('#ap-model').value;$('#ap-model').innerHTML='<option value="">ยังไม่แน่ใจ อยากให้แนะนำ</option>'+live().filter(p=>!p.acc).map(p=>`<option value="${p.id}">${esc(p.name)} (${esc(p.ref)})</option>`).join('');$('#ap-model').value=keep;
 const d=new Date();d.setDate(d.getDate()+1);$('#ap-date').min=ymd(d);
 const u=me();if(u){if(!$('#ap-name').value)$('#ap-name').value=u.name;if(!$('#ap-phone').value)$('#ap-phone').value=u.phone}
 renderAppts();renderGrid()}
function card(p){const w=wish().includes(p.id),out=p.stock<=0;
 return `<article class="card ${out?'out':''}" data-id="${p.id}" tabindex="0" aria-label="${esc(p.name)}">
 <div class="im">${out?'<span class="bdg x">สินค้าหมด</span>':p.ltd?`<span class="bdg l">จำกัด ${esc(p.ltd)} เรือน</span>`:p.isNew?'<span class="bdg">มาใหม่</span>':''}${img(p.img)}</div>
 <button class="hrt ${w?'on':''}" data-wish="${p.id}" aria-label="${w?'นำออกจากรายการที่ชื่นชอบ':'เพิ่มในรายการที่ชื่นชอบ'}" aria-pressed="${w}">${heart}</button>
 <div class="bd"><div class="c">${esc(COL(p.col).name)}</div><h3>${esc(p.name)}</h3><div class="r">${esc([p.ref,p.szl,p.mat].filter(Boolean).join(' · '))}</div>
 <div class="p">${baht(p.price)}${p.price>=+S().instMin?`<small>หรือ ${baht(inst(p.price))} × ${esc(S().instM)} เดือน</small>`:''}</div></div></article>`}
function list(){const f=SESS.f,q=f.q.trim().toLowerCase();
 let a=live().filter(p=>(!f.col||p.col===f.col)&&(!f.mat||p.mat===f.mat)&&(!f.sz||(f.sz==='s'?p.sz&&p.sz<=36:f.sz==='m'?p.sz>=37&&p.sz<=40:p.sz>=41))&&(!q||(p.name+' '+p.ref+' '+COL(p.col).name+' '+p.mat).toLowerCase().includes(q)));
 if(f.sort==='asc')a.sort((x,y)=>x.price-y.price);else if(f.sort==='desc')a.sort((x,y)=>y.price-x.price);else if(f.sort==='new')a.sort((x,y)=>(y.isNew-x.isNew)||(y.created-x.created));else a.sort((x,y)=>(x.stock<=0)-(y.stock<=0)||x.created-y.created);
 return a}
function renderGrid(){const f=SESS.f,a=list(),cols=[...DB.cols].sort((x,y)=>x.order-y.order);
 $('#cchips').innerHTML=`<button class="chip ${!f.col?'on':''}" data-fc="">ทั้งหมด</button>`+cols.map(c=>`<button class="chip ${f.col===c.id?'on':''}" data-fc="${esc(c.id)}">${esc(c.name)}</button>`).join('');
 const mats=[...new Set(live().map(p=>p.mat).filter(Boolean))];
 $('#fmat').innerHTML='<option value="">วัสดุทั้งหมด</option>'+mats.map(m=>`<option value="${esc(m)}">${esc(m)}</option>`).join('');
 $('#fmat').value=f.mat;$('#fsz').value=f.sz;$('#fsort').value=f.sort;if(document.activeElement!==$('#q'))$('#q').value=f.q;
 $('#cnt').textContent=`${a.length} รุ่น`;
 $('#grid').innerHTML=a.length?a.map(card).join(''):`<div class="empty" style="grid-column:1/-1"><p>ไม่พบรุ่นที่ตรงกับเงื่อนไข</p><button class="btn o" data-clear>ล้างตัวกรอง</button></div>`}

/* ---------- product detail ---------- */
function openP(id){const p=P(id);if(!p||(!p.active&&!isAdmin()))return;const o=opts(p);cur={p,opt:o[0]?.[0]||'',eng:false,txt:''};drawP();$('#pd').hidden=false;$('#pd').scrollTop=0;document.body.style.overflow='hidden';setTimeout(()=>$('#pdx').focus(),30)}
function closeP(){if($('#pd').hidden)return;$('#pd').hidden=true;document.body.style.overflow='';cur=null}
function drawP(){const {p,opt,eng,txt}=cur,s=S(),w=wish().includes(p.id),o=opts(p),total=unit({id:p.id,opt,eng});
 const rows=!p.acc?[['หมายเลขอ้างอิง',p.ref],['ขนาดตัวเรือน',p.szl],['ความหนา',p.th],['วัสดุตัวเรือน',p.mat],['หน้าปัด',p.dial],['กลไก',p.mov],['กำลังสำรอง / แบตเตอรี่',p.res],['กันน้ำ',p.wr?p.wr+' เมตร':''],['กระจก','แซฟไฟร์ เคลือบกันแสงสะท้อน'],['สายมาตรฐาน',p.strap]]:[['หมายเลขอ้างอิง',p.ref],['วัสดุ',p.strap]];
 const stk=p.stock<=0?'<div class="stk out">สินค้าหมดชั่วคราว นัดชมหรือสั่งจองได้ที่บูทีค</div>':p.stock<=2?`<div class="stk low">เหลือ ${p.stock} เรือนสุดท้าย</div>`:'<div class="stk">มีสินค้าพร้อมส่ง</div>';
 $('#pdg').innerHTML=`<div class="zoom" id="zoom">${img(p.img,p.name,1)}</div>
 <div class="pdi">
  ${!p.active?'<div class="tag">ซ่อนจากหน้าร้าน (แอดมินเห็นเท่านั้น)</div>':''}
  <div class="c">${esc(COL(p.col).name)}${p.ltd?` · รุ่นจำกัด ${esc(p.ltd)} เรือน`:''}${p.isNew?' · มาใหม่':''}</div>
  <h1>${esc(p.name)}</h1><div class="r">${esc(p.ref)}</div>
  <div class="pr sf">${baht(total)}</div>
  ${total>=+s.instMin?`<div class="inst">หรือผ่อน ${baht(inst(total))} × ${esc(s.instM)} เดือน ดอกเบี้ย 0%</div>`:''}${stk}
  <p class="d">${esc(p.desc)}</p>
  ${o.length?`<div class="lbl">${p.acc?'เลือกตัวเลือก':'เลือกสาย'}</div><div class="opts">${o.map(x=>`<button data-opt="${esc(x[0])}" class="${x[0]===opt?'on':''}" aria-pressed="${x[0]===opt}">${esc(x[0])}<small>${x[1]?(x[1]>0?'+':'')+baht(x[1]):'รวมในราคา'}</small></button>`).join('')}</div>`:''}
  ${!p.acc?`<div class="lbl">สลักข้อความที่ฝาหลัง</div><div class="eng"><label><input type="checkbox" id="engck" ${eng?'checked':''}>เพิ่มการสลัก (+${baht(s.eng)})</label>${eng?`<input type="text" id="engtx" maxlength="20" placeholder="ไม่เกิน 20 ตัวอักษร" value="${esc(txt)}" aria-label="ข้อความสลัก">`:''}</div>`:''}
  <div class="cta"><button class="btn" data-addc ${p.stock<=0?'disabled':''}>เพิ่มลงตะกร้า</button>${!p.acc?`<button class="btn o" data-appt="${p.id}">นัดชมที่บูทีค</button>`:''}<button class="btn o" data-wish="${p.id}" style="flex:none;padding:0 16px" aria-label="ชื่นชอบ">${w?'♥':'♡'}</button>${isAdmin()?`<button class="btn o" data-edp="${p.id}" style="flex:none">แก้ไขสินค้านี้</button>`:''}</div>
  <div class="assure"><div><b>รับประกันสากล ${esc(s.warranty)}</b><span>ลงทะเบียนหมายเลขเครื่องให้</span></div><div><b>จัดส่งพร้อมประกัน</b><span>เต็มมูลค่า ฟรีทั่วประเทศ</span></div><div><b>ใบรับรองความแท้</b><span>พร้อมกล่องและเอกสารครบ</span></div><div><b>คืนได้ใน 14 วัน</b><span>สภาพสมบูรณ์ ยังไม่สลัก</span></div></div>
  <table class="sp"><caption>รายละเอียดทางเทคนิค</caption><tbody>${rows.filter(r=>r[1]!==''&&r[1]!=null).map(r=>`<tr><th scope="row">${r[0]}</th><td>${esc(r[1])}</td></tr>`).join('')}</tbody></table>
  <p class="sm" style="margin-top:14px">รุ่น ราคา และสเปกเป็นข้อมูลสมมติ ภาพเป็นภาพประกอบ</p>
 </div>`}

/* ---------- cart ---------- */
function inCart(id){return cart().filter(c=>c.id===id).reduce((a,c)=>a+c.q,0)}
function addCart(){const {p,opt,eng,txt}=cur;
 if(eng&&!txt.trim()){toast('กรุณาพิมพ์ข้อความที่ต้องการสลัก');$('#engtx')?.focus();return false}
 if(inCart(p.id)>=p.stock){toast(`สินค้าคงเหลือ ${p.stock} เรือน อยู่ในตะกร้าครบแล้ว`);return false}
 const key=[p.id,opt,eng?txt.trim():''].join('|'),it=cart().find(c=>c.key===key),max=p.acc?5:+S().maxQty||2;
 if(it){if(it.q>=max){toast(`สั่งได้สูงสุด ${max} ชิ้นต่อรายการ`);return false}it.q++}else cart().push({key,id:p.id,opt,eng:eng?txt.trim():'',q:1});
 persist();dots();return true}
function dots(){const n=cart().reduce((a,c)=>a+c.q,0),w=wish().length;$('#cdot').textContent=n;$('#cdot').hidden=!n;$('#wdot').textContent=w;$('#wdot').hidden=!w}
const subtotal=()=>cart().reduce((a,c)=>a+unit(c)*c.q,0);
function cleanCart(){const c=cart(),n=c.length;for(let i=c.length-1;i>=0;i--){const p=P(c[i].id);if(!p||!p.active)c.splice(i,1)}if(c.length!==n)persist()}
function renderCart(){cleanCart();const el=$('#cartbody');
 if(!cart().length){el.innerHTML=`<div class="empty"><p>ยังไม่มีนาฬิกาในตะกร้า</p><button class="btn" data-sc="watches">เลือกชมนาฬิกา</button></div>`;return}
 const s=subtotal();
 el.innerHTML=`<div class="cl"><div>${cart().map((c,i)=>{const p=P(c.id);return `<div class="ci"><div class="th" data-id="${p.id}">${img(p.img)}</div>
  <div><div class="sm" style="color:var(--acc)">${esc(COL(p.col).name)}</div><h3>${esc(p.name)}</h3><div class="m"><div>${esc(p.ref)}</div>${c.opt?`<div>${esc(c.opt)}</div>`:''}${c.eng?`<div>สลัก: “${esc(c.eng)}”</div>`:''}</div></div>
  <div class="rt"><b>${baht(unit(c)*c.q)}</b><div class="qty"><button data-cq="${i}|-1" aria-label="ลดจำนวน">−</button><span>${c.q}</span><button data-cq="${i}|1" aria-label="เพิ่มจำนวน">+</button></div><button class="lnk" data-rm="${i}">นำออก</button></div></div>`}).join('')}</div>
  <aside class="box"><h2>สรุปยอด</h2><div class="row"><span>ราคาสินค้า</span><span>${baht(s)}</span></div><div class="row"><span>จัดส่งพร้อมประกัน</span><span>ฟรี</span></div><div class="row t"><span>ยอดรวม</span><b>${baht(s)}</b></div><p class="sm">รวมภาษีมูลค่าเพิ่มแล้ว · ผ่อนได้ ${baht(inst(s))} × ${esc(S().instM)} เดือน</p>
  <button class="btn" data-go="checkout" style="width:100%;margin-top:10px">${me()?'ดำเนินการชำระเงิน':'เข้าสู่ระบบเพื่อชำระเงิน'}</button><button class="btn o" data-sc="watches" style="width:100%;margin-top:10px">เลือกชมต่อ</button></aside></div>`}

/* ---------- checkout ---------- */
const KMAP={'k-name':'name','k-phone':'phone','k-mail':'email','k-line':'line','k-prov':'prov','k-zip':'zip'};
let BUY={};
function renderCheckout(){cleanCart();if(!cart().length){location.hash='cart';return}
 const u=me();BUY={name:u.name,phone:u.phone,email:u.email,line:u.line,prov:u.prov||PROV[0],zip:u.zip};
 $('#k-prov').innerHTML=PROV.map(p=>`<option>${p}</option>`).join('');
 for(const [id,k] of Object.entries(KMAP))$('#'+id).value=BUY[k]||'';
 $(`input[name=dl][value=${SESS.dl}]`).checked=true;$(`input[name=pay][value=${SESS.pay}]`).checked=true;$('#gift').checked=SESS.gift;
 $('#inst-b').textContent=`ผ่อน 0% นาน ${S().instM} เดือน (จำลอง)`;
 $('#k-items').innerHTML=cart().map(c=>{const p=P(c.id);return `<div class="oi"><div class="th">${img(p.img)}</div><div>${esc(p.name)}<small>${[c.opt,c.eng?'สลัก “'+c.eng+'”':''].filter(Boolean).map(esc).join(' · ')}${c.q>1?' · ×'+c.q:''}</small></div><b>${baht(unit(c)*c.q)}</b></div>`}).join('');
 drawSum()}
function drawSum(){const s=subtotal(),m=S().instM;
 $('#instline').textContent=`${baht(inst(s))} ต่อเดือน นาน ${m} เดือน ผ่านบัตรเครดิตที่ร่วมรายการ`;
 $('#k-sum').innerHTML=`<div class="row" style="margin-top:10px"><span>ราคาสินค้า</span><span>${baht(s)}</span></div><div class="row"><span>${SESS.dl==='pick'?'รับที่บูทีค':'จัดส่งพร้อมประกัน'}</span><span>ฟรี</span></div>${SESS.gift?'<div class="row"><span>ห่อของขวัญ</span><span>ฟรี</span></div>':''}<div class="row t"><span>ยอดชำระ</span><b>${baht(s)}</b></div>${SESS.pay==='inst'?`<p class="sm">ผ่อนเดือนละ ${baht(inst(s))}</p>`:''}`}
function place(){const b=BUY,err=[];const bad=(id,x)=>{$('#'+id).classList.toggle('bad',x);return x};
 if(bad('k-name',(b.name||'').trim().length<2))err.push('ชื่อ');
 if(bad('k-phone',!/^0\d{8,9}$/.test((b.phone||'').replace(/\D/g,''))))err.push('เบอร์โทร 9–10 หลัก');
 if(bad('k-mail',!/^\S+@\S+\.\S+$/.test((b.email||'').trim())))err.push('อีเมล');
 if(SESS.dl==='ship'){if(bad('k-line',(b.line||'').trim().length<5))err.push('ที่อยู่');if(bad('k-zip',!/^\d{5}$/.test(b.zip||'')))err.push('รหัสไปรษณีย์ 5 หลัก')}else{bad('k-line',false);bad('k-zip',false)}
 if(SESS.pay==='store'&&SESS.dl!=='pick')err.push('การชำระที่บูทีคต้องเลือกรับที่บูทีค');
 for(const c of cart()){const p=P(c.id);if(inCart(c.id)>p.stock)err.push(`${p.name} เหลือเพียง ${p.stock} เรือน`)}
 if(err.length){$('#k-err').textContent='กรุณาตรวจสอบ: '+[...new Set(err)].join(', ');$('#k-name').scrollIntoView({block:'center'});return}
 $('#k-err').textContent='';const u=me();
 const items=cart().map(c=>{const p=P(c.id);return {id:c.id,name:p.name,ref:p.ref,img:p.img,opt:c.opt,eng:c.eng,q:c.q,u:unit(c)}});
 for(const i of items)P(i.id).stock-=i.q;
 const no='KT'+(++DB.seq);
 DB.orders.unshift({no,uid:u.id,ts:Date.now(),items,total:subtotal(),dl:SESS.dl,pay:SESS.pay,gift:SESS.gift,buyer:{...b},status:'pending',log:[{ts:Date.now(),s:'pending'}]});
 if($('#k-save').checked)Object.assign(u,{name:b.name,phone:b.phone,line:b.line,prov:b.prov,zip:b.zip});
 u.cart=[];SESS.last=no;save();saveS();dots();renderChrome();location.hash='done'}
function renderDone(){const o=DB.orders.find(x=>x.no===SESS.last);if(!o){location.hash='';return}
 $('#donebody').innerHTML=`<div class="ok"><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.6"><path d="M5 12.5l4.5 4.5L19 7.5"/></svg></div><h1>ขอบคุณที่เลือกเรา</h1>
 <p>ช่างนาฬิกาจะตรวจสอบและตั้งเวลาเดินก่อนส่งมอบ ทีมงานจะยืนยันคำสั่งซื้อกับคุณ${esc(o.buyer.name)}ภายใน 1 วันทำการ</p><div class="no">คำสั่งซื้อ ${esc(o.no)}</div>
 <p>ยอดชำระ ${baht(o.total)} · ${PAY[o.pay]}</p><p>${o.dl==='pick'?'รับที่บูทีค':'จัดส่งพร้อมประกันไปยัง'+esc(o.buyer.prov)}</p>
 <div class="cta" style="justify-content:center;margin-top:26px"><button class="btn o" data-go="home">กลับหน้าแรก</button><button class="btn" data-acc="orders">ดูคำสั่งซื้อ</button></div>`}
function renderWish(){const a=wish().map(P).filter(p=>p&&p.active);
 $('#wgrid').innerHTML=a.length?a.map(card).join(''):`<div class="empty" style="grid-column:1/-1"><p>ยังไม่มีนาฬิกาที่ชื่นชอบ กดรูปหัวใจบนนาฬิกาเพื่อเก็บไว้ดูภายหลัง</p><button class="btn" data-sc="watches">เลือกชมนาฬิกา</button></div>`}

/* ---------- appointments (storefront) ---------- */
function renderAppts(){const u=me(),a=u?DB.appts.filter(x=>x.uid===u.id&&x.status!=='cancelled'&&x.status!=='done'):[];
 $('#appts').innerHTML=a.length?'<div class="sm" style="color:#c3c7d1">นัดหมายของคุณ</div>'+a.map(x=>`<div class="ap"><span><b>${dday(x.date)} เวลา ${esc(x.time)} น.</b> · ${AST[x.status]}<br>${x.model?esc(P(x.model)?.name||''):'ให้ผู้เชี่ยวชาญแนะนำ'}</span>${x.status==='pending'?`<button type="button" class="lnk" data-apx="${x.id}">ยกเลิก</button>`:''}</div>`).join(''):(u?'':'<p class="sm" style="color:#9ea3b0;margin:0">เข้าสู่ระบบเพื่อดูและจัดการนัดหมายของคุณภายหลัง</p>')}
function book(e){e.preventDefault();const v=id=>$('#'+id).value.trim(),err=[];const bad=(id,x)=>{$('#'+id).classList.toggle('bad',x);return x};
 if(bad('ap-name',v('ap-name').length<2))err.push('ชื่อ');
 if(bad('ap-phone',!/^0\d{8,9}$/.test(v('ap-phone').replace(/\D/g,''))))err.push('เบอร์โทร');
 if(bad('ap-date',!v('ap-date')||v('ap-date')<$('#ap-date').min))err.push('วันที่ (ตั้งแต่พรุ่งนี้)');
 if(bad('ap-time',!v('ap-time')))err.push('เวลา');
 if(!err.length&&DB.appts.some(a=>a.date===v('ap-date')&&a.time===v('ap-time')&&a.status!=='cancelled'))err.push('ช่วงเวลานี้มีผู้จองแล้ว กรุณาเลือกเวลาอื่น');
 if(err.length){$('#ap-err').textContent='กรุณาตรวจสอบ: '+err.join(', ');return}
 $('#ap-err').textContent='';
 DB.appts.unshift({id:uid('a'),uid:me()?.id||null,name:v('ap-name'),phone:v('ap-phone'),date:v('ap-date'),time:v('ap-time'),model:v('ap-model'),note:v('ap-note'),status:'pending',ts:Date.now()});save();renderAppts();
 for(const id of ['ap-date','ap-time','ap-note'])$('#'+id).value='';
 toast('ส่งคำขอนัดหมายแล้ว รอบูทีคยืนยัน (จำลอง)')}

/* ================= auth ================= */
let auTab='in';
function renderLogin(){$$('[data-au]').forEach(b=>b.classList.toggle('on',b.dataset.au===auTab));$('#f-in').hidden=auTab!=='in';$('#f-up').hidden=auTab!=='up';$('#au-h').textContent=auTab==='in'?'ยินดีต้อนรับ':'สร้างบัญชีใหม่';
 $('#au-msg').textContent=next==='admin'?'หน้านี้สำหรับแอดมินเท่านั้น กรุณาเข้าสู่ระบบด้วยบัญชีแอดมิน':next==='checkout'?'เข้าสู่ระบบหรือสมัครสมาชิกเพื่อชำระเงิน สินค้าในตะกร้าจะอยู่ครบ':'เข้าสู่ระบบเพื่อสั่งซื้อ ติดตามคำสั่งซื้อ และจัดการนัดหมาย'}
function signIn(u){const g=SESS.cart.splice(0);for(const c of g){const ex=u.cart.find(x=>x.key===c.key);ex?ex.q=Math.max(ex.q,c.q):u.cart.push(c)}for(const w of SESS.wish.splice(0))if(!u.wish.includes(w))u.wish.push(w);
 SESS.uid=u.id;u.lastLogin=Date.now();save();saveS();renderChrome();toast('ยินดีต้อนรับ คุณ'+u.name);
 const n=next;next='';location.hash=(n==='admin'&&u.role!=='admin')?'account':(n||(u.role==='admin'?'admin':'account'))}
async function doLogin(e){e.preventDefault();const m=$('#in-mail').value.trim().toLowerCase(),pw=$('#in-pw').value;const u=DB.users.find(x=>x.email===m);
 if(!m||!pw){$('#in-err').textContent='กรุณากรอกอีเมลและรหัสผ่าน';return}
 if(!u||u.hash!==await hashPw(pw,u.salt)){$('#in-err').textContent='อีเมลหรือรหัสผ่านไม่ถูกต้อง';$('#in-pw').value='';return}
 if(u.disabled){$('#in-err').textContent='บัญชีนี้ถูกระงับ กรุณาติดต่อร้าน';return}
 $('#in-err').textContent='';$('#in-pw').value='';signIn(u)}
async function doSignup(e){e.preventDefault();const v=id=>$('#'+id).value.trim(),err=[];const bad=(id,x)=>{$('#'+id).classList.toggle('bad',x);return x};
 if(bad('up-name',v('up-name').length<2))err.push('ชื่อ');
 if(bad('up-mail',!/^\S+@\S+\.\S+$/.test(v('up-mail'))))err.push('อีเมล');
 else if(bad('up-mail',DB.users.some(u=>u.email===v('up-mail').toLowerCase())))err.push('อีเมลนี้มีบัญชีอยู่แล้ว');
 if(bad('up-phone',!/^0\d{8,9}$/.test(v('up-phone').replace(/\D/g,''))))err.push('เบอร์โทร');
 const pw=$('#up-pw').value;if(bad('up-pw',pw.length<8||!/[A-Za-z]/.test(pw)||!/\d/.test(pw)))err.push('รหัสผ่านอย่างน้อย 8 ตัว มีตัวอักษรและตัวเลข');
 if(bad('up-pw2',pw!==$('#up-pw2').value))err.push('ยืนยันรหัสผ่านไม่ตรงกัน');
 if(err.length){$('#up-err').textContent='กรุณาตรวจสอบ: '+err.join(', ');return}
 const u=await mkUser(v('up-name'),v('up-mail'),v('up-phone'),pw,'customer');DB.users.push(u);
 for(const id of ['up-pw','up-pw2'])$('#'+id).value='';$('#up-err').textContent='';signIn(u)}
function logout(){SESS.uid=null;SESS.cart=[];SESS.wish=[];saveS();renderChrome();toast('ออกจากระบบแล้ว');go('home')}

/* ================= account ================= */
let accTab='orders';
function renderAccount(){const u=me();if(!u){next='account';location.hash='login';return}
 $('#acc-side').innerHTML=`<div class="nm">${esc(u.name)}</div><div class="sm">${esc(u.email)}</div><span class="rl">${u.role==='admin'?'แอดมิน':'สมาชิก'}</span>
 <nav>${[['orders','คำสั่งซื้อ'],['appts','นัดหมาย'],['profile','ข้อมูลส่วนตัว'],['pw','เปลี่ยนรหัสผ่าน']].map(([k,t])=>`<button data-acc="${k}" class="${accTab===k?'on':''}">${t}</button>`).join('')}${u.role==='admin'?'<button data-go="admin">หลังบ้านแอดมิน</button>':''}<button id="logout">ออกจากระบบ</button></nav>`;
 const m=$('#acc-main');
 if(accTab==='orders'){const os=DB.orders.filter(o=>o.uid===u.id);
  m.innerHTML=os.length?os.map(orderCard).join(''):`<div class="box empty"><p>ยังไม่มีคำสั่งซื้อ</p><button class="btn" data-sc="watches">เลือกชมนาฬิกา</button></div>`}
 else if(accTab==='appts'){const as=DB.appts.filter(a=>a.uid===u.id);
  m.innerHTML=`<div class="box"><h2>นัดหมายของฉัน</h2>${as.length?`<div class="scroll"><table class="t stack"><thead><tr><th>วันและเวลา</th><th>รุ่นที่สนใจ</th><th>สถานะ</th><th></th></tr></thead><tbody>${as.map(a=>`<tr><td>${dday(a.date)} ${esc(a.time)} น.</td><td>${a.model?esc(P(a.model)?.name||'—'):'ให้แนะนำ'}</td><td><span class="st ${a.status}">${AST[a.status]}</span></td><td>${a.status==='pending'?`<button class="lnk" data-apx="${a.id}">ยกเลิก</button>`:''}</td></tr>`).join('')}</tbody></table></div>`:'<p class="sm">ยังไม่มีนัดหมาย</p>'}<button class="btn o" data-sc="boutique" style="margin-top:14px">จองนัดหมายใหม่</button></div>`}
 else if(accTab==='profile'){m.innerHTML=`<form class="box" id="f-prof" novalidate><h2>ข้อมูลส่วนตัว</h2><div class="fk">
  <label>ชื่อ-นามสกุล<input id="pf-name" value="${esc(u.name)}" autocomplete="name"></label><label>เบอร์โทรศัพท์<input id="pf-phone" value="${esc(u.phone)}" inputmode="tel" autocomplete="tel"></label>
  <label class="w">อีเมล (ใช้เข้าสู่ระบบ)<input value="${esc(u.email)}" disabled></label>
  <label class="w">ที่อยู่จัดส่ง<input id="pf-line" value="${esc(u.line)}" autocomplete="street-address"></label>
  <label>จังหวัด<select id="pf-prov">${PROV.map(p=>`<option ${p===u.prov?'selected':''}>${p}</option>`).join('')}</select></label><label>รหัสไปรษณีย์<input id="pf-zip" value="${esc(u.zip)}" inputmode="numeric" maxlength="5"></label></div>
  <div class="errk" id="pf-err"></div><button class="btn">บันทึกข้อมูล</button></form>`}
 else{m.innerHTML=`<form class="box" id="f-pw" novalidate><h2>เปลี่ยนรหัสผ่าน</h2><div class="fk" style="grid-template-columns:1fr">
  <label>รหัสผ่านปัจจุบัน<input id="pw-old" type="password" autocomplete="current-password"></label>
  <label>รหัสผ่านใหม่ (อย่างน้อย 8 ตัว มีตัวอักษรและตัวเลข)<input id="pw-new" type="password" autocomplete="new-password"></label>
  <label>ยืนยันรหัสผ่านใหม่<input id="pw-new2" type="password" autocomplete="new-password"></label></div>
  <div class="errk" id="pw-err"></div><button class="btn">เปลี่ยนรหัสผ่าน</button></form>`}}
function orderCard(o){const L=o.dl==='pick'?OSTP:OST,i=FLOW.indexOf(o.status);
 return `<div class="ord"><div class="oh"><span>${esc(o.no)} · ${dt(o.ts)}</span><span class="st ${o.status}">${L[o.status]}</span></div>
 ${o.status==='cancelled'?'':`<div class="tl">${FLOW.map((s,k)=>`<div class="${k<=i?'on':''}">${L[s]}</div>`).join('')}</div>`}
 <div class="ob">${o.items.map(x=>`<div class="oi"><div class="th">${img(x.img)}</div><div>${esc(x.name)}<small>${[x.ref,x.opt,x.eng?'สลัก “'+x.eng+'”':''].filter(Boolean).map(esc).join(' · ')}${x.q>1?' · ×'+x.q:''}</small></div><b>${baht(x.u*x.q)}</b></div>`).join('')}</div>
 <div class="of"><span class="t">ยอดรวม<b>${baht(o.total)}</b></span><span class="sm">${PAY[o.pay]} · ${o.dl==='pick'?'รับที่บูทีค':'จัดส่งพร้อมประกัน'}</span>${o.status==='pending'?`<button class="btn o s" data-ocx="${esc(o.no)}">ยกเลิกคำสั่งซื้อ</button>`:''}</div></div>`}
function setOrder(o,s){if(o.status===s)return;if(s==='cancelled'&&o.status!=='cancelled')for(const i of o.items){const p=P(i.id);if(p)p.stock+=i.q}
 if(o.status==='cancelled'&&s!=='cancelled')for(const i of o.items){const p=P(i.id);if(p)p.stock=Math.max(0,p.stock-i.q)}
 o.status=s;o.log=(o.log||[]).concat({ts:Date.now(),s})}

/* ================= admin ================= */
let adTab='dash',adQ='',adF='';
const AD=[['dash','ภาพรวม'],['products','สินค้า'],['cols','คอลเลกชัน'],['orders','คำสั่งซื้อ'],['appts','นัดหมาย'],['users','ผู้ใช้'],['store','ตั้งค่าหน้าร้าน'],['data','ข้อมูลระบบ']];
function renderAdmin(){if(!isAdmin()){next='admin';location.hash='login';return}
 const pend=DB.orders.filter(o=>o.status==='pending').length,ap=DB.appts.filter(a=>a.status==='pending').length;
 $('#adn').innerHTML=`<b>${esc(S().name)}</b>`+AD.map(([k,t])=>`<button data-ad="${k}" class="${adTab===k?'on':''}">${t}${k==='orders'&&pend?`<em>${pend}</em>`:k==='appts'&&ap?`<em>${ap}</em>`:''}</button>`).join('');
 ({dash:adDash,products:adProducts,cols:adCols,orders:adOrders,appts:adAppts,users:adUsers,store:adStore,data:adData})[adTab]()}
function adDash(){const ok=DB.orders.filter(o=>o.status!=='cancelled'),rev=ok.reduce((a,o)=>a+o.total,0);
 const by={};for(const o of ok)for(const i of o.items){const c=P(i.id)?.col||'?';by[c]=(by[c]||0)+i.u*i.q}
 const mx=Math.max(1,...Object.values(by));const qty={};for(const o of ok)for(const i of o.items)qty[i.name]=(qty[i.name]||0)+i.q;
 const top=Object.entries(qty).sort((a,b)=>b[1]-a[1]).slice(0,5),low=DB.products.filter(p=>p.active&&p.stock<=1);
 const up=DB.appts.filter(a=>a.status!=='cancelled'&&a.status!=='done'&&a.date>=ymd(new Date())).sort((a,b)=>(a.date+a.time).localeCompare(b.date+b.time));
 $('#adm').innerHTML=`<div class="kpi"><div><span>ยอดขายรวม</span><b>${baht(rev)}</b><small>${ok.length} คำสั่งซื้อที่ไม่ถูกยกเลิก</small></div><div><span>รอยืนยัน</span><b>${DB.orders.filter(o=>o.status==='pending').length}</b><small>คำสั่งซื้อ</small></div><div><span>ยอดเฉลี่ยต่อออร์เดอร์</span><b>${baht(ok.length?rev/ok.length:0)}</b><small>&nbsp;</small></div><div><span>สมาชิก</span><b>${DB.users.length}</b><small>${DB.users.filter(u=>u.role==='admin').length} แอดมิน</small></div></div>
 <div class="ap2"><h2>ยอดขายตามคอลเลกชัน</h2><div class="bars">${Object.keys(by).length?Object.entries(by).sort((a,b)=>b[1]-a[1]).map(([c,v])=>`<div><span>${esc(COL(c).name)}</span><i style="width:${v/mx*100}%"></i><span>${baht(v)}</span></div>`).join(''):'<p class="sm">ยังไม่มียอดขาย</p>'}</div></div>
 <div class="kpi" style="grid-template-columns:repeat(2,minmax(0,1fr))">
  <div><span>ขายดีที่สุด (จำนวนเรือน)</span>${top.length?top.map(([n,q])=>`<div class="row"><span>${esc(n)}</span><b style="font:inherit">${q}</b></div>`).join(''):'<p class="sm">—</p>'}</div>
  <div><span>สต็อกใกล้หมด (≤ 1 เรือน)</span>${low.length?low.map(p=>`<div class="row"><span>${esc(p.name)}</span><button class="lnk" data-edp="${p.id}">${p.stock} · แก้ไข</button></div>`).join(''):'<p class="sm">สต็อกเพียงพอทุกรุ่น</p>'}</div></div>
 <div class="ap2"><h2>นัดหมายที่กำลังจะมาถึง</h2>${up.length?up.slice(0,6).map(a=>`<div class="row"><span>${dday(a.date)} ${esc(a.time)} น. · ${esc(a.name)}</span><span class="st ${a.status}">${AST[a.status]}</span></div>`).join(''):'<p class="sm">ไม่มีนัดหมาย</p>'}</div>
 ${DB.orders.some(o=>o.sample)?'<p class="note">คำสั่งซื้อและนัดหมายที่ติดป้าย “ตัวอย่าง” เป็นข้อมูลสาธิต ลบได้ที่ ข้อมูลระบบ</p>':''}`}
function adProducts(){const q=adQ.toLowerCase(),a=DB.products.filter(p=>(!adF||p.col===adF)&&(!q||(p.name+' '+p.ref).toLowerCase().includes(q)));
 $('#adm').innerHTML=`<div class="ap2"><div class="aph"><h2>สินค้า (${DB.products.length})</h2><button class="btn s" data-edp="">+ เพิ่มสินค้า</button></div>
 <div class="f2" style="margin-bottom:12px"><input id="adq" type="search" placeholder="ค้นหาชื่อหรือรหัสอ้างอิง" value="${esc(adQ)}" aria-label="ค้นหาสินค้า"><select id="adf" class="sel" aria-label="คอลเลกชัน"><option value="">ทุกคอลเลกชัน</option>${DB.cols.map(c=>`<option value="${esc(c.id)}" ${adF===c.id?'selected':''}>${esc(c.name)}</option>`).join('')}</select></div>
 <div class="scroll"><table class="t stack"><thead><tr><th>รูป</th><th>ชื่อรุ่น</th><th>คอลเลกชัน</th><th>ราคา</th><th>สต็อก</th><th>สถานะ</th><th>จัดการ</th></tr></thead><tbody>
 ${a.map(p=>`<tr><td>${img(p.img).replace('<img','<img class="mini"')}</td><td><b style="font-weight:500">${esc(p.name)}</b><div class="sm">${esc(p.ref)}</div></td><td>${esc(COL(p.col).name)}</td><td class="n">${baht(p.price)}</td>
 <td class="n"><input class="sel" type="number" min="0" value="${p.stock}" data-stk="${p.id}" style="width:76px" aria-label="สต็อก ${esc(p.name)}"></td>
 <td><button class="tg ${p.active?'on':''}" data-act="${p.id}" style="background:none;min-height:32px">${p.active?'แสดงอยู่':'ซ่อน'}</button></td>
 <td><div class="acts"><button class="btn o s" data-edp="${p.id}">แก้ไข</button><button class="btn o s" data-dup="${p.id}">คัดลอก</button><button class="btn d s" data-delp="${p.id}">ลบ</button></div></td></tr>`).join('')}</tbody></table></div>
 ${a.length?'':'<p class="sm">ไม่พบสินค้า</p>'}</div>`}
let ED=null;
function editProduct(id){const p=id?P(id):null;ED=p?{...p}:{id:'',col:DB.cols[0]?.id||'',name:'',ref:'',price:0,img:'img/w1.webp',mat:'',sz:0,szl:'',th:'',dial:'',mov:'',res:'',wr:0,strap:'',opts:'',ltd:0,isNew:true,desc:'',stock:1,acc:false,active:true};
 const f=(k,l,t='text',cls='')=>`<label class="${cls}">${l}<input id="e-${k}" type="${t}" value="${esc(ED[k])}" ${t==='number'?'min="0" step="any"':''}></label>`;
 const mats=[...new Set(DB.products.map(x=>x.mat).filter(Boolean))];
 $('#dlgb').innerHTML=`<h2>${p?'แก้ไขสินค้า':'เพิ่มสินค้าใหม่'}</h2><form id="f-ed" novalidate><div class="fx">
 <div class="w3 up"><img id="e-prev" src="${esc(safeImg(ED.img))}" alt="ตัวอย่างรูปสินค้า"><label class="btn o s" style="cursor:pointer">อัปโหลดรูปใหม่<input type="file" accept="image/*" id="e-file" hidden></label><span class="note">ระบบจะครอปเป็นสี่เหลี่ยมจัตุรัส 800 px ให้อัตโนมัติ</span></div>
 ${f('name','ชื่อรุ่น *','text','w2')}${f('ref','หมายเลขอ้างอิง *')}
 <label>คอลเลกชัน<select id="e-col">${DB.cols.map(c=>`<option value="${esc(c.id)}" ${c.id===ED.col?'selected':''}>${esc(c.name)}</option>`).join('')}</select></label>
 ${f('price','ราคา (บาท) *','number')}${f('stock','สต็อก (เรือน)','number')}
 <label class="w3">รายละเอียด<textarea id="e-desc" rows="3">${esc(ED.desc)}</textarea></label>
 <label class="cb"><input type="checkbox" id="e-active" ${ED.active?'checked':''}>แสดงบนหน้าร้าน</label><label class="cb"><input type="checkbox" id="e-isNew" ${ED.isNew?'checked':''}>ติดป้าย “มาใหม่”</label><label class="cb"><input type="checkbox" id="e-acc" ${ED.acc?'checked':''}>เป็นอุปกรณ์เสริม (ไม่แสดงสเปกนาฬิกา)</label>
 ${f('ltd','รุ่นจำกัด (จำนวนเรือน, 0 = ไม่จำกัด)','number')}
 <label>วัสดุตัวเรือน<input id="e-mat" list="matl" value="${esc(ED.mat)}"><datalist id="matl">${mats.map(m=>`<option value="${esc(m)}">`).join('')}</datalist></label>
 ${f('sz','ขนาดสำหรับตัวกรอง (มม.)','number')}${f('szl','ขนาดที่แสดง เช่น 40 มม.')}${f('th','ความหนา')}${f('dial','หน้าปัด','text','w2')}${f('mov','กลไก')}${f('res','กำลังสำรอง')}${f('wr','กันน้ำ (เมตร)','number')}${f('strap','สายมาตรฐาน / วัสดุ','text','w3')}
 <label class="w3">ตัวเลือกสาย หนึ่งบรรทัดต่อหนึ่งตัวเลือก รูปแบบ “ชื่อ | ราคาเพิ่ม”<textarea id="e-opts" rows="3" placeholder="สายหนังสีดำ | 0&#10;สายเหล็ก | 9800">${esc(ED.opts)}</textarea></label>
 </div><div class="errk" id="e-err"></div><div class="ft"><button type="button" class="btn o" data-closedlg>ยกเลิก</button><button class="btn">บันทึกสินค้า</button></div></form>`;
 $('#dlg').hidden=false;$('#e-name').focus()}
async function readImg(file,w,h){const bm=await createImageBitmap(file);const c=document.createElement('canvas');c.width=w;c.height=h;const x=c.getContext('2d');const r=Math.max(w/bm.width,h/bm.height),sw=w/r,sh=h/r;x.drawImage(bm,(bm.width-sw)/2,(bm.height-sh)/2,sw,sh,0,0,w,h);let u=c.toDataURL('image/webp',.78);if(!u.startsWith('data:image/webp'))u=c.toDataURL('image/jpeg',.8);return u}
function saveProduct(e){e.preventDefault();const g=k=>$('#e-'+k),err=[];
 for(const k of ['name','ref','mat','szl','th','dial','mov','res','strap'])ED[k]=g(k).value.trim();
 for(const k of ['price','stock','ltd','sz','wr'])ED[k]=Math.max(0,+g(k).value||0);
 ED.col=g('col').value;ED.desc=g('desc').value.trim();ED.opts=g('opts').value.trim();ED.active=g('active').checked;ED.isNew=g('isNew').checked;ED.acc=g('acc').checked;ED.stock=Math.round(ED.stock);
 if(!ED.name)err.push('ชื่อรุ่น');if(!ED.ref)err.push('หมายเลขอ้างอิง');if(!ED.price)err.push('ราคา');
 if(DB.products.some(p=>p.ref.toLowerCase()===ED.ref.toLowerCase()&&p.id!==ED.id))err.push('หมายเลขอ้างอิงซ้ำกับสินค้าอื่น');
 if(err.length){$('#e-err').textContent='กรุณาตรวจสอบ: '+err.join(', ');return}
 const old=ED.id?P(ED.id):null;
 if(old)Object.assign(old,ED);else{ED.id=uid('k');ED.created=Date.now();DB.products.push(ED)}
 if(save()){closeDlg();toast('บันทึกสินค้าแล้ว');refresh()}}
function adCols(){const cols=[...DB.cols].sort((a,b)=>a.order-b.order);
 $('#adm').innerHTML=`<div class="ap2"><div class="aph"><h2>คอลเลกชัน</h2><button class="btn s" data-edc="">+ เพิ่มคอลเลกชัน</button></div>
 <div class="scroll"><table class="t stack"><thead><tr><th>รูป</th><th>ชื่อ</th><th>คำโปรย</th><th>สินค้า</th><th>หน้าแรก</th><th>ลำดับ</th><th>จัดการ</th></tr></thead><tbody>
 ${cols.map((c,i)=>`<tr><td>${img(c.img).replace('<img','<img class="mini"')}</td><td>${esc(c.name)}</td><td class="sm">${esc(c.th)}</td><td class="n">${DB.products.filter(p=>p.col===c.id).length}</td><td><span class="tg ${c.show?'on':''}">${c.show?'แสดง':'ซ่อน'}</span></td>
 <td><div class="acts"><button class="btn o s" data-mvc="${esc(c.id)}|-1" ${i?'':'disabled'} aria-label="เลื่อนขึ้น">↑</button><button class="btn o s" data-mvc="${esc(c.id)}|1" ${i<cols.length-1?'':'disabled'} aria-label="เลื่อนลง">↓</button></div></td>
 <td><div class="acts"><button class="btn o s" data-edc="${esc(c.id)}">แก้ไข</button><button class="btn d s" data-delc="${esc(c.id)}">ลบ</button></div></td></tr>`).join('')}</tbody></table></div></div>`}
let EC=null;
function editCol(id){const c=id?DB.cols.find(x=>x.id===id):null;EC=c?{...c}:{id:'',name:'',th:'',img:'img/w2.webp',order:DB.cols.length,show:true};
 $('#dlgb').innerHTML=`<h2>${c?'แก้ไขคอลเลกชัน':'เพิ่มคอลเลกชัน'}</h2><form id="f-ec" novalidate><div class="fx">
 <div class="w3 up wide"><img id="c-prev" src="${esc(safeImg(EC.img))}" alt="ตัวอย่างรูปคอลเลกชัน"><label class="btn o s" style="cursor:pointer">อัปโหลดรูป<input type="file" accept="image/*" id="c-file" hidden></label></div>
 <label>ชื่อคอลเลกชัน *<input id="c-name" value="${esc(EC.name)}"></label><label class="w2">คำโปรย<input id="c-th" value="${esc(EC.th)}"></label>
 <label class="cb w3"><input type="checkbox" id="c-show" ${EC.show?'checked':''}>แสดงเป็นการ์ดบนหน้าแรก</label></div>
 <div class="errk" id="c-err"></div><div class="ft"><button type="button" class="btn o" data-closedlg>ยกเลิก</button><button class="btn">บันทึก</button></div></form>`;
 $('#dlg').hidden=false;$('#c-name').focus()}
function adOrders(){const fs=adF&&OST[adF]?adF:'',q=adQ.toLowerCase(),a=DB.orders.filter(o=>(!fs||o.status===fs)&&(!q||(o.no+' '+o.buyer.name+' '+o.buyer.phone).toLowerCase().includes(q)));
 $('#adm').innerHTML=`<div class="ap2"><div class="aph"><h2>คำสั่งซื้อ (${DB.orders.length})</h2></div>
 <div class="chips" style="margin-bottom:10px"><button class="chip ${!fs?'on':''}" data-ofs="">ทั้งหมด</button>${Object.entries(OST).map(([k,t])=>`<button class="chip ${fs===k?'on':''}" data-ofs="${k}">${t} (${DB.orders.filter(o=>o.status===k).length})</button>`).join('')}</div>
 <div class="f2" style="margin-bottom:12px"><input id="adq" type="search" placeholder="ค้นหาเลขคำสั่งซื้อ ชื่อ หรือเบอร์โทร" value="${esc(adQ)}" aria-label="ค้นหาคำสั่งซื้อ"></div>
 ${a.length?a.map(o=>`<div class="ord"><div class="oh"><span><b style="font-weight:600">${esc(o.no)}</b> · ${dt(o.ts)}${o.sample?' · <span class="tg">ตัวอย่าง</span>':''}</span>
 <label style="display:flex;gap:8px;align-items:center">สถานะ<select class="sel" data-ost="${esc(o.no)}">${Object.entries(o.dl==='pick'?OSTP:OST).map(([k,t])=>`<option value="${k}" ${o.status===k?'selected':''}>${t}</option>`).join('')}</select></label></div>
 <div class="ob">${o.items.map(x=>`<div class="oi"><div class="th">${img(x.img)}</div><div>${esc(x.name)}<small>${[x.ref,x.opt,x.eng?'สลัก “'+x.eng+'”':''].filter(Boolean).map(esc).join(' · ')} · ×${x.q}</small></div><b>${baht(x.u*x.q)}</b></div>`).join('')}</div>
 <div class="of" style="justify-content:space-between"><span class="sm">${esc(o.buyer.name)} · ${esc(o.buyer.phone)} · ${esc(o.buyer.email||o.buyer.mail||'')}<br>${o.dl==='pick'?'รับที่บูทีค':esc([o.buyer.line,o.buyer.prov,o.buyer.zip].filter(Boolean).join(' '))} · ${PAY[o.pay]}${o.gift?' · ห่อของขวัญ':''}</span><span class="t" style="margin:0">ยอดรวม<b>${baht(o.total)}</b></span><button class="btn d s" data-delo="${esc(o.no)}">ลบ</button></div></div>`).join(''):'<p class="sm">ไม่พบคำสั่งซื้อ</p>'}
 <p class="note">เปลี่ยนเป็น “ยกเลิกแล้ว” ระบบจะคืนสต็อกให้อัตโนมัติ</p></div>`}
function adAppts(){const a=[...DB.appts].sort((x,y)=>(y.date+y.time).localeCompare(x.date+x.time));
 $('#adm').innerHTML=`<div class="ap2"><div class="aph"><h2>นัดหมาย (${a.length})</h2></div>${a.length?`<div class="scroll"><table class="t stack"><thead><tr><th>วันและเวลา</th><th>ลูกค้า</th><th>รุ่นที่สนใจ</th><th>หมายเหตุ</th><th>สถานะ</th><th></th></tr></thead><tbody>
 ${a.map(x=>`<tr><td>${dday(x.date)} ${esc(x.time)} น.${x.sample?' <span class="tg">ตัวอย่าง</span>':''}</td><td>${esc(x.name)}<div class="sm">${esc(x.phone)}${x.uid?' · สมาชิก':''}</div></td><td>${x.model?esc(P(x.model)?.name||'—'):'ให้แนะนำ'}</td><td class="sm">${esc(x.note)}</td>
 <td><select class="sel" data-ast="${x.id}" aria-label="สถานะนัดหมาย">${Object.entries(AST).map(([k,t])=>`<option value="${k}" ${x.status===k?'selected':''}>${t}</option>`).join('')}</select></td><td><button class="btn d s" data-dela="${x.id}">ลบ</button></td></tr>`).join('')}</tbody></table></div>`:'<p class="sm">ยังไม่มีนัดหมาย</p>'}</div>`}
function adUsers(){const u0=me();
 $('#adm').innerHTML=`<div class="ap2"><div class="aph"><h2>ผู้ใช้ (${DB.users.length})</h2><button class="btn s" data-newu>+ เพิ่มผู้ใช้</button></div><div class="scroll"><table class="t stack"><thead><tr><th>ชื่อ</th><th>อีเมล</th><th>บทบาท</th><th>คำสั่งซื้อ</th><th>สถานะ</th><th>จัดการ</th></tr></thead><tbody>
 ${DB.users.map(u=>`<tr><td>${esc(u.name)}${u.id===u0.id?' <span class="tg on">คุณ</span>':''}<div class="sm">${esc(u.phone)}</div></td><td>${esc(u.email)}</td>
 <td><select class="sel" data-role="${u.id}" ${u.id===u0.id?'disabled':''} aria-label="บทบาท"><option value="customer" ${u.role==='customer'?'selected':''}>ลูกค้า</option><option value="admin" ${u.role==='admin'?'selected':''}>แอดมิน</option></select></td>
 <td class="n">${DB.orders.filter(o=>o.uid===u.id).length}</td><td>${u.id===u0.id?'<span class="tg on">ใช้งาน</span>':`<button class="tg ${u.disabled?'':'on'}" data-dis="${u.id}" style="background:none;min-height:32px">${u.disabled?'ระงับอยู่':'ใช้งาน'}</button>`}</td>
 <td><div class="acts"><button class="btn o s" data-rpw="${u.id}">ตั้งรหัสผ่านใหม่</button>${u.id===u0.id?'':`<button class="btn d s" data-delu="${u.id}">ลบ</button>`}</div></td></tr>`).join('')}</tbody></table></div>
 <p class="note">ระบบจำลอง: รหัสผ่านเก็บแบบแฮชในเบราว์เซอร์เครื่องนี้ ใครที่เปิดเครื่องมือนักพัฒนาก็แก้ข้อมูลได้ จึงไม่ปลอดภัยสำหรับร้านจริง</p></div>`}
function userDlg(id){const u=id?DB.users.find(x=>x.id===id):null;
 $('#dlg').classList.add('sm');$('#dlgb').innerHTML=`<h2>${u?'ตั้งรหัสผ่านใหม่ให้ '+esc(u.name):'เพิ่มผู้ใช้'}</h2><form id="f-u" data-u="${u?u.id:''}" novalidate><div class="fk" style="grid-template-columns:1fr">
 ${u?'':`<label>ชื่อ-นามสกุล<input id="nu-name"></label><label>อีเมล<input id="nu-mail" type="email"></label><label>เบอร์โทรศัพท์<input id="nu-phone" inputmode="tel"></label><label>บทบาท<select id="nu-role"><option value="customer">ลูกค้า</option><option value="admin">แอดมิน</option></select></label>`}
 <label>รหัสผ่าน${u?'ใหม่':''} (อย่างน้อย 8 ตัว มีตัวอักษรและตัวเลข)<input id="nu-pw" type="password" autocomplete="new-password"></label></div>
 <div class="errk" id="nu-err"></div><div class="ft"><button type="button" class="btn o" data-closedlg>ยกเลิก</button><button class="btn">บันทึก</button></div></form>`;$('#dlg').hidden=false;$('#dlgb input').focus()}
async function saveUser(e){e.preventDefault();const id=e.target.dataset.u,pw=$('#nu-pw').value,err=[];
 if(pw.length<8||!/[A-Za-z]/.test(pw)||!/\d/.test(pw))err.push('รหัสผ่านอย่างน้อย 8 ตัว มีตัวอักษรและตัวเลข');
 if(!id){const n=$('#nu-name').value.trim(),m=$('#nu-mail').value.trim().toLowerCase(),ph=$('#nu-phone').value.trim();
  if(n.length<2)err.push('ชื่อ');if(!/^\S+@\S+\.\S+$/.test(m))err.push('อีเมล');else if(DB.users.some(u=>u.email===m))err.push('อีเมลซ้ำ');
  if(err.length){$('#nu-err').textContent=err.join(', ');return}
  DB.users.push(await mkUser(n,m,ph,pw,$('#nu-role').value))}
 else{if(err.length){$('#nu-err').textContent=err.join(', ');return}const u=DB.users.find(x=>x.id===id);u.salt=Math.random().toString(36).slice(2,10);u.hash=await hashPw(pw,u.salt)}
 save();closeDlg();toast(id?'ตั้งรหัสผ่านใหม่แล้ว':'เพิ่มผู้ใช้แล้ว');renderAdmin()}
function adStore(){const s=S(),t=(k,l,cls='')=>`<label class="${cls}">${l}<input data-st="${k}" value="${esc(s[k])}"></label>`,a=(k,l,r=2)=>`<label class="w3">${l}<textarea data-st="${k}" rows="${r}">${esc(s[k])}</textarea></label>`;
 const up=(k,l)=>`<div class="w3 up wide"><img src="${esc(safeImg(s[k]))}" alt="${l}" id="si-${k}"><div><div style="font-size:14px;margin-bottom:6px">${l}</div><label class="btn o s" style="cursor:pointer">เปลี่ยนรูป<input type="file" accept="image/*" data-simg="${k}" hidden></label></div></div>`;
 $('#adm').innerHTML=`<form id="f-store" novalidate>
 <div class="ap2"><h2>แบรนด์และแถบประกาศ</h2><div class="fx">${t('name','ชื่อร้าน')}${t('sub','คำใต้โลโก้','w2')}${a('ann','แถบประกาศด้านบน (เว้นว่างเพื่อซ่อน)',1)}${a('about','คำอธิบายร้านในส่วนท้าย',2)}</div></div>
 <div class="ap2"><h2>ส่วนหัวหน้าแรก</h2><div class="fx">${up('heroImg','รูปพื้นหลัง')}${t('heroK','ข้อความเล็กด้านบน','w3')}${a('heroT','หัวข้อใหญ่ (ขึ้นบรรทัดใหม่ได้)',2)}${a('heroP','คำอธิบาย',3)}
 <label class="w3">นาฬิกาที่แนะนำ<select data-st="feat">${DB.products.map(p=>`<option value="${p.id}" ${p.id===s.feat?'selected':''}>${esc(p.name)}</option>`).join('')}</select></label></div></div>
 <div class="ap2"><h2>แถบเรื่องเด่น</h2><div class="fx">${up('edImg','รูปประกอบ')}${t('edK','ข้อความเล็ก')}${t('edT','หัวข้อ','w2')}${a('edP','คำอธิบาย',2)}
 <label>ปุ่มพาไปคอลเลกชัน<select data-st="edCol">${DB.cols.map(c=>`<option value="${esc(c.id)}" ${c.id===s.edCol?'selected':''}>${esc(c.name)}</option>`).join('')}</select></label></div></div>
 <div class="ap2"><h2>บริการหลังการขาย</h2><div class="fx">${up('svImg','รูปประกอบ')}${t('svT','หัวข้อ')}${t('svP','คำอธิบาย','w2')}</div>
 <div style="margin-top:14px">${s.services.map((x,i)=>`<div class="svr"><input data-sv="${i}|v" value="${esc(x.v)}" aria-label="ตัวเลขเด่น ${i+1}" placeholder="ตัวเลขเด่น"><input data-sv="${i}|t" value="${esc(x.t)}" aria-label="ชื่อบริการ ${i+1}" placeholder="ชื่อบริการ"><input data-sv="${i}|p" value="${esc(x.p)}" aria-label="คำอธิบาย ${i+1}" placeholder="คำอธิบาย"></div>`).join('')}<p class="note">เว้นชื่อบริการว่างเพื่อซ่อนแถวนั้น</p></div></div>
 <div class="ap2"><h2>บูทีคและนัดหมาย</h2><div class="fx">${up('bqImg','รูปพื้นหลัง')}${a('bqIntro','คำแนะนำ',2)}${t('addr','ที่อยู่','w3')}${t('hours','เวลาทำการ')}${t('phone','เบอร์โทร')}${t('times','ช่วงเวลาให้จอง (คั่นด้วย ,)')}</div></div>
 <div class="ap2"><h2>ราคาและเงื่อนไข</h2><div class="fx"><label>ค่าสลักข้อความ (บาท)<input data-st="eng" type="number" min="0" value="${esc(s.eng)}"></label><label>จำนวนเดือนผ่อน 0%<input data-st="instM" type="number" min="1" value="${esc(s.instM)}"></label><label>ยอดขั้นต่ำที่แสดงการผ่อน<input data-st="instMin" type="number" min="0" value="${esc(s.instMin)}"></label><label>จำนวนสูงสุดต่อรายการ (นาฬิกา)<input data-st="maxQty" type="number" min="1" value="${esc(s.maxQty)}"></label>${t('warranty','ระยะรับประกัน เช่น 5 ปี')}</div></div>
 <div class="ap2" style="position:sticky;bottom:0;display:flex;gap:10px;align-items:center;justify-content:flex-end;margin:0"><span class="okk" id="st-ok"></span><button type="button" class="btn o" data-go="home">ดูหน้าร้าน</button><button class="btn">บันทึกการตั้งค่า</button></div></form>`}
function adData(){$('#adm').innerHTML=`<div class="ap2"><h2>สำรองและกู้คืนข้อมูล</h2><p class="sm">คัดลอกข้อมูลทั้งหมดของร้านเป็น JSON เพื่อเก็บไว้ หรือวางข้อมูลที่สำรองไว้เพื่อกู้คืน</p>
 <textarea class="code" id="dj" aria-label="ข้อมูล JSON"></textarea><div class="cta" style="margin-top:10px"><button class="btn o s" id="dj-load">แสดงข้อมูลปัจจุบัน</button><button class="btn o s" id="dj-copy">คัดลอก</button><button class="btn s" id="dj-imp">นำเข้าข้อมูลจากช่องนี้</button></div></div>
 <div class="ap2"><h2>ข้อมูลตัวอย่าง</h2><p class="sm">ลบคำสั่งซื้อและนัดหมายตัวอย่างที่ติดมากับระบบ หรือรีเซ็ตร้านกลับเป็นค่าเริ่มต้นทั้งหมด</p><div class="cta"><button class="btn o s" id="rm-sample">ลบข้อมูลตัวอย่าง</button><button class="btn d s" id="reset">รีเซ็ตทั้งหมดเป็นค่าเริ่มต้น</button></div>
 <p class="note">ใช้พื้นที่เก็บข้อมูลประมาณ ${Math.round(JSON.stringify(DB).length/1024)} KB จากราว 5,000 KB ของเบราว์เซอร์ รูปที่อัปโหลดใช้พื้นที่มากที่สุด</p></div>`}

/* ================= routing ================= */
const VIEWS=['home','cart','checkout','done','wish','login','account','admin'];
const view=()=>{const v=location.hash.slice(1);return VIEWS.includes(v)?v:'home'};
function route(){let v=view();
 if(v==='checkout'&&!me()){next='checkout';location.replace('#login');return}
 if(v==='admin'&&!isAdmin()){next='admin';if(me())toast('บัญชีนี้ไม่มีสิทธิ์แอดมิน');location.replace('#login');return}
 if(v==='login'&&me()&&!next){location.replace('#account');return}
 for(const k of VIEWS)$('#v-'+k).hidden=k!==v;
 ({home:renderHome,cart:renderCart,checkout:renderCheckout,done:renderDone,wish:renderWish,login:renderLogin,account:renderAccount,admin:renderAdmin})[v]();
 if(v!=='home')scrollTo(0,0)}
function refresh(){renderChrome();const v=view();if(v==='admin')renderAdmin();else route()}
const go=v=>{closeP();closeDlg();$('#nav').classList.remove('open');const h=v==='home'?'':v;if(location.hash.slice(1)===h)route();else location.hash=h};
function sc(id){closeP();$('#nav').classList.remove('open');const f=()=>document.getElementById(id)?.scrollIntoView({behavior:'smooth'});if(view()!=='home'){location.hash='';setTimeout(f,60)}else f()}

/* ================= events ================= */
document.addEventListener('click',async e=>{const t=e.target,c=s=>t.closest(s);let b;
 if(b=c('[data-wish]')){e.stopPropagation();const id=b.dataset.wish,w=wish(),i=w.indexOf(id);i<0?w.push(id):w.splice(i,1);persist();dots();toast(i<0?'เพิ่มในรายการที่ชื่นชอบแล้ว':'นำออกจากรายการที่ชื่นชอบแล้ว');if(view()==='home')renderGrid();if(view()==='wish')renderWish();if(cur)drawP();return}
 if(c('[data-closedlg]')){closeDlg();return}
 if(b=c('[data-edp]')){closeP();if(!isAdmin())return;if(view()!=='admin'){adTab='products';location.hash='admin';setTimeout(()=>editProduct(b.dataset.edp),80)}else editProduct(b.dataset.edp);return}
 if(b=c('[data-go]')){e.preventDefault();go(b.dataset.go);return}
 if(b=c('[data-acc]')){accTab=b.dataset.acc;if(view()!=='account')go('account');else renderAccount();return}
 if(b=c('[data-sc]')){e.preventDefault();sc(b.dataset.sc);return}
 if(c('#home')){e.preventDefault();go('home');scrollTo({top:0,behavior:'smooth'});return}
 if(c('#menu')){const n=$('#nav');n.classList.toggle('open');$('#menu').setAttribute('aria-expanded',n.classList.contains('open'));return}
 if(c('#pdx')){closeP();return}
 if(c('#logout')){logout();return}
 if(b=c('[data-appt]')){$('#ap-model').value=b.dataset.appt;sc('boutique');setTimeout(()=>$('#ap-name').focus({preventScroll:true}),600);return}
 if(cur){
  if(b=c('[data-opt]')){cur.opt=b.dataset.opt;drawP();return}
  if(c('[data-addc]')){if(addCart()){toast('เพิ่ม '+cur.p.name+' ลงตะกร้าแล้ว');closeP();if(view()==='cart')renderCart()}return}
  if(c('#zoom')){$('#zoom').classList.toggle('z');return}
 }
 if(b=c('[data-au]')){auTab=b.dataset.au;renderLogin();return}
 if(b=c('[data-demo]')){auTab='in';renderLogin();$('#in-mail').value=b.dataset.demo==='admin'?'admin@watcharapong.demo':'somchai@example.com';$('#in-pw').value=b.dataset.demo==='admin'?'Admin1234':'Demo1234';$('#f-in .btn').focus();return}
 if(b=c('[data-ad]')){adTab=b.dataset.ad;adQ='';adF='';renderAdmin();return}
 if(b=c('[data-id]')){openP(b.dataset.id);return}
 if(b=c('[data-col]')){SESS.f={...SESS.f,col:b.dataset.col,q:'',mat:'',sz:''};saveS();renderGrid();sc('watches');return}
 if(b=c('[data-fc]')){SESS.f.col=b.dataset.fc;saveS();renderGrid();return}
 if(c('[data-clear]')){SESS.f={col:'',mat:'',sz:'',sort:'rec',q:''};saveS();renderGrid();return}
 if(c('#sbtn')){sc('watches');setTimeout(()=>$('#q').focus({preventScroll:true}),500);return}
 if(b=c('[data-cq]')){const [i,d]=b.dataset.cq.split('|').map(Number),it=cart()[i],p=P(it.id),max=Math.min(p.acc?5:+S().maxQty||2,p.stock-inCart(p.id)+it.q);it.q=Math.max(1,Math.min(max,it.q+d));if(d>0&&it.q===max)toast(`สั่งได้สูงสุด ${max} ชิ้นสำหรับรายการนี้`);persist();dots();renderCart();return}
 if(b=c('[data-rm]')){cart().splice(+b.dataset.rm,1);persist();dots();renderCart();return}
 if(c('#place')){place();return}
 if(b=c('[data-ocx]')){const o=DB.orders.find(x=>x.no===b.dataset.ocx);if(o&&o.status==='pending'&&o.uid===me()?.id&&await ask('ยกเลิกคำสั่งซื้อ '+o.no+'?','ยกเลิกคำสั่งซื้อ',1)){setOrder(o,'cancelled');save();renderAccount();toast('ยกเลิกคำสั่งซื้อแล้ว')}return}
 if(b=c('[data-apx]')){const a=DB.appts.find(x=>x.id===b.dataset.apx);if(a&&a.status==='pending'&&a.uid===me()?.id){a.status='cancelled';save();renderAppts();if(view()==='account')renderAccount();toast('ยกเลิกนัดหมายแล้ว')}return}
 /* admin actions */
 if(!isAdmin())return;
 if(b=c('[data-act]')){const p=P(b.dataset.act);p.active=!p.active;save();renderAdmin();return}
 if(b=c('[data-dup]')){const p=P(b.dataset.dup);DB.products.push({...p,id:uid('k'),ref:p.ref+'-COPY',name:p.name+' (สำเนา)',active:false,created:Date.now()});save();renderAdmin();toast('คัดลอกแล้ว สำเนาถูกซ่อนไว้ก่อน');return}
 if(b=c('[data-delp]')){const p=P(b.dataset.delp);if(await ask(`ลบ “${p.name}” ออกถาวร?`,'ลบสินค้า',1)){DB.products=DB.products.filter(x=>x.id!==p.id);for(const u of DB.users){u.cart=u.cart.filter(x=>x.id!==p.id);u.wish=u.wish.filter(x=>x!==p.id)}if(S().feat===p.id)S().feat=DB.products[0]?.id||'';save();renderAdmin();toast('ลบสินค้าแล้ว')}return}
 if(b=c('[data-edc]')){editCol(b.dataset.edc);return}
 if(b=c('[data-mvc]')){const [id,d]=b.dataset.mvc.split('|'),cols=[...DB.cols].sort((a,b)=>a.order-b.order),i=cols.findIndex(x=>x.id===id),j=i+ +d;if(cols[j]){[cols[i],cols[j]]=[cols[j],cols[i]];cols.forEach((x,k)=>x.order=k);save();renderAdmin()}return}
 if(b=c('[data-delc]')){const col=DB.cols.find(x=>x.id===b.dataset.delc),n=DB.products.filter(p=>p.col===col.id).length;if(n){await ask(`ยังมีสินค้า ${n} รุ่นในคอลเลกชัน “${col.name}” ย้ายสินค้าไปคอลเลกชันอื่นก่อนจึงจะลบได้`,'รับทราบ');return}if(await ask(`ลบคอลเลกชัน “${col.name}”?`,'ลบ',1)){DB.cols=DB.cols.filter(x=>x!==col);save();renderAdmin()}return}
 if(b=c('[data-ofs]')){adF=b.dataset.ofs;renderAdmin();return}
 if(b=c('[data-delo]')){if(await ask('ลบคำสั่งซื้อ '+b.dataset.delo+' ออกถาวร? (สต็อกจะไม่ถูกคืน)','ลบ',1)){DB.orders=DB.orders.filter(o=>o.no!==b.dataset.delo);save();renderAdmin()}return}
 if(b=c('[data-dela]')){if(await ask('ลบนัดหมายนี้ออกถาวร?','ลบ',1)){DB.appts=DB.appts.filter(a=>a.id!==b.dataset.dela);save();renderAdmin()}return}
 if(c('[data-newu]')){userDlg('');return}
 if(b=c('[data-rpw]')){userDlg(b.dataset.rpw);return}
 if(b=c('[data-dis]')){const u=DB.users.find(x=>x.id===b.dataset.dis);u.disabled=!u.disabled;save();renderAdmin();return}
 if(b=c('[data-delu]')){const u=DB.users.find(x=>x.id===b.dataset.delu);if(await ask(`ลบบัญชี ${u.email}? คำสั่งซื้อเดิมจะยังอยู่`,'ลบบัญชี',1)){DB.users=DB.users.filter(x=>x!==u);save();renderAdmin()}return}
 if(c('#dj-load')){$('#dj').value=JSON.stringify(DB,null,1);return}
 if(c('#dj-copy')){const v=$('#dj').value||JSON.stringify(DB);try{await navigator.clipboard.writeText(v);toast('คัดลอกแล้ว')}catch(x){$('#dj').value=v;$('#dj').select();toast('เลือกข้อความไว้แล้ว กด Ctrl+C เพื่อคัดลอก')}return}
 if(c('#dj-imp')){let d;try{d=JSON.parse($('#dj').value)}catch(x){toast('ข้อมูล JSON ไม่ถูกต้อง');return}
  if(!d||!Array.isArray(d.products)||!Array.isArray(d.users)||!d.settings){toast('ข้อมูลไม่ครบ ต้องมี settings, products และ users');return}
  if(!d.users.some(u=>u.role==='admin')){toast('ข้อมูลที่นำเข้าต้องมีแอดมินอย่างน้อยหนึ่งบัญชี');return}
  if(await ask('แทนที่ข้อมูลทั้งหมดด้วยข้อมูลที่นำเข้า?','นำเข้า',1)){DB={...seed(),...d,v:3};save();if(!me()){SESS.uid=null;saveS()}refresh();toast('นำเข้าข้อมูลแล้ว')}return}
 if(c('#rm-sample')){DB.orders=DB.orders.filter(o=>!o.sample);DB.appts=DB.appts.filter(a=>!a.sample);save();renderAdmin();toast('ลบข้อมูลตัวอย่างแล้ว');return}
 if(c('#reset')){if(await ask('รีเซ็ตร้านทั้งหมดเป็นค่าเริ่มต้น? สินค้า คำสั่งซื้อ ผู้ใช้ และการตั้งค่าที่แก้ไว้จะหายทั้งหมด','รีเซ็ต',1)){DB=seed();await seedPeople(DB);SESS={...SESS,uid:DB.users[0].id,cart:[],wish:[]};save();saveS();adTab='dash';refresh();toast('รีเซ็ตแล้ว คุณเข้าสู่ระบบด้วยบัญชีแอดมินเริ่มต้น')}return}
});
document.addEventListener('change',async e=>{const t=e.target;
 if(t.id==='engck'&&cur){cur.eng=t.checked;drawP();if(cur.eng)$('#engtx')?.focus();return}
 if(t.name==='dl'){SESS.dl=t.value;if(SESS.dl!=='pick'&&SESS.pay==='store'){SESS.pay='bank';$('input[name=pay][value=bank]').checked=true}saveS();drawSum();return}
 if(t.name==='pay'){SESS.pay=t.value;if(t.value==='store'){SESS.dl='pick';$('input[name=dl][value=pick]').checked=true}saveS();drawSum();return}
 if(t.id==='gift'){SESS.gift=t.checked;saveS();drawSum();return}
 if(t.id==='fmat'){SESS.f.mat=t.value;saveS();renderGrid();return}
 if(t.id==='fsz'){SESS.f.sz=t.value;saveS();renderGrid();return}
 if(t.id==='fsort'){SESS.f.sort=t.value;saveS();renderGrid();return}
 if(!isAdmin())return;
 if(t.dataset.stk){const p=P(t.dataset.stk);p.stock=Math.max(0,Math.round(+t.value||0));t.value=p.stock;save();toast('อัปเดตสต็อกแล้ว');return}
 if(t.id==='adf'){adF=t.value;renderAdmin();return}
 if(t.dataset.ost){const o=DB.orders.find(x=>x.no===t.dataset.ost);if(t.value==='cancelled'&&!(await ask('ยกเลิกคำสั่งซื้อ '+o.no+' และคืนสต็อก?','ยกเลิกคำสั่งซื้อ',1))){t.value=o.status;return}setOrder(o,t.value);save();renderAdmin();toast('อัปเดตสถานะเป็น “'+OST[o.status]+'” แล้ว');return}
 if(t.dataset.ast){const a=DB.appts.find(x=>x.id===t.dataset.ast);a.status=t.value;save();renderAdmin();return}
 if(t.dataset.role){const u=DB.users.find(x=>x.id===t.dataset.role);u.role=t.value;save();toast('เปลี่ยนบทบาทแล้ว');return}
 if(t.id==='e-file'||t.id==='c-file'||t.dataset.simg){const f=t.files?.[0];if(!f)return;try{
   if(t.id==='e-file'){ED.img=await readImg(f,800,800);$('#e-prev').src=ED.img}
   else if(t.id==='c-file'){EC.img=await readImg(f,1000,750);$('#c-prev').src=EC.img}
   else{const k=t.dataset.simg;S()[k]=await readImg(f,1600,1000);if(save()){$('#si-'+k).src=S()[k];toast('เปลี่ยนรูปแล้ว')}}
  }catch(x){toast('อ่านไฟล์รูปไม่ได้ ลองใช้ไฟล์ JPG หรือ PNG')}return}
});
document.addEventListener('input',e=>{const t=e.target;
 if(t.id==='engtx'&&cur){cur.txt=t.value;return}
 if(t.id==='q'){SESS.f.q=t.value;saveS();clearTimeout(t.h);t.h=setTimeout(renderGrid,150);return}
 if(KMAP[t.id]){BUY[KMAP[t.id]]=t.value;t.classList.remove('bad');return}
 if(t.id==='adq'){adQ=t.value;clearTimeout(t.h);t.h=setTimeout(()=>{renderAdmin();const q=$('#adq');q.focus();q.setSelectionRange(q.value.length,q.value.length)},250);return}
 t.classList?.remove('bad');
});
document.addEventListener('submit',async e=>{const id=e.target.id;
 if(id==='apform')return book(e);
 if(id==='f-in')return doLogin(e);
 if(id==='f-up')return doSignup(e);
 e.preventDefault();const u=me();
 if(id==='f-prof'&&u){const n=$('#pf-name').value.trim(),ph=$('#pf-phone').value.trim(),z=$('#pf-zip').value.trim();
  if(n.length<2||!/^0\d{8,9}$/.test(ph.replace(/\D/g,''))||(z&&!/^\d{5}$/.test(z))){$('#pf-err').textContent='กรุณาตรวจสอบชื่อ เบอร์โทร 9–10 หลัก และรหัสไปรษณีย์ 5 หลัก';return}
  Object.assign(u,{name:n,phone:ph,line:$('#pf-line').value.trim(),prov:$('#pf-prov').value,zip:z});save();renderChrome();renderAccount();toast('บันทึกข้อมูลแล้ว');return}
 if(id==='f-pw'&&u){const o=$('#pw-old').value,n=$('#pw-new').value;
  if(u.hash!==await hashPw(o,u.salt)){$('#pw-err').textContent='รหัสผ่านปัจจุบันไม่ถูกต้อง';return}
  if(n.length<8||!/[A-Za-z]/.test(n)||!/\d/.test(n)){$('#pw-err').textContent='รหัสผ่านใหม่อย่างน้อย 8 ตัว มีตัวอักษรและตัวเลข';return}
  if(n!==$('#pw-new2').value){$('#pw-err').textContent='ยืนยันรหัสผ่านไม่ตรงกัน';return}
  u.salt=Math.random().toString(36).slice(2,10);u.hash=await hashPw(n,u.salt);save();accTab='orders';renderAccount();toast('เปลี่ยนรหัสผ่านแล้ว');return}
 if(!isAdmin())return;
 if(id==='f-ed')return saveProduct(e);
 if(id==='f-ec'){const n=$('#c-name').value.trim();if(!n){$('#c-err').textContent='กรุณาใส่ชื่อคอลเลกชัน';return}
  EC.name=n;EC.th=$('#c-th').value.trim();EC.show=$('#c-show').checked;
  const old=DB.cols.find(x=>x.id===EC.id);if(old)Object.assign(old,EC);else{EC.id=uid('c');DB.cols.push(EC)}
  if(save()){closeDlg();renderAdmin();toast('บันทึกคอลเลกชันแล้ว')}return}
 if(id==='f-u')return saveUser(e);
 if(id==='f-store'){const s=S();
  for(const el of $$('[data-st]')){const k=el.dataset.st;s[k]=el.type==='number'?Math.max(el.min?+el.min:0,+el.value||0):el.value.trim()}
  for(const el of $$('[data-sv]')){const [i,k]=el.dataset.sv.split('|');s.services[i][k]=el.value.trim()}
  if(!s.name)s.name='Watcharapong';
  if(save()){renderChrome();$('#st-ok').textContent='บันทึกแล้ว '+new Date().toLocaleTimeString('th-TH',{hour:'2-digit',minute:'2-digit'});toast('บันทึกการตั้งค่าหน้าร้านแล้ว')}return}
});
document.addEventListener('keydown',e=>{
 if(e.key==='Escape'){if(!$('#dlg').hidden){closeDlg();return}closeP()}
 if(e.key==='Enter'&&e.target.classList?.contains('card'))openP(e.target.dataset.id);
});
document.addEventListener('mousemove',e=>{const z=e.target.closest?.('#zoom.z');if(!z)return;const r=z.getBoundingClientRect(),im=z.querySelector('img');im.style.transformOrigin=`${(e.clientX-r.left)/r.width*100}% ${(e.clientY-r.top)/r.height*100}%`});

async function start(){
 try{DB=JSON.parse(localStorage.getItem(KEY)||'null')}catch(e){DB=null}
 if(!DB||DB.v!==3||!Array.isArray(DB.products)){DB=seed();await seedPeople(DB);save()}
 try{const s=JSON.parse(localStorage.getItem(SKEY)||'null');if(s)SESS={...SESS,...s,f:{...SESS.f,...(s.f||{})}}}catch(e){}
 {const st=DB.settings;let ch=0;if(st.name==='KALANTHORN'){st.name='Watcharapong';st.sub='วัชรพงศ์ · Bangkok';ch=1}if(/กาลันธร/.test(st.addr||'')){st.addr=st.addr.replace(/กาลันธร/g,'วัชรพงศ์');ch=1}const ad=DB.users.find(u=>u.email==='admin@kalanthorn.demo');if(ad){ad.email='admin@watcharapong.demo';ch=1}if(ch)save()}
 if(SESS.uid&&!me())SESS.uid=null;if(me()?.disabled)SESS.uid=null;
 renderChrome();route();addEventListener('hashchange',route)}
start();
}
