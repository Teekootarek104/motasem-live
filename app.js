(() => {
"use strict";
const $ = (s, r=document) => r.querySelector(s);
const $$ = (s, r=document) => [...r.querySelectorAll(s)];
const money = n => `${Number(n||0).toLocaleString("ar-EG")} ج.م`;
const esc = v => String(v ?? "").replace(/[&<>"']/g, c => ({"&":"&amp;","<":"&lt;",">":"&gt;",'"':"&quot;","'":"&#39;"}[c]));
const uid = () => crypto.randomUUID ? crypto.randomUUID() : `${Date.now()}-${Math.random()}`;
const today = () => new Date().toISOString().slice(0,10);

const branches = [
  {id:"tersana", name:"المهندسين — الترسانة", address:"بجوار البوابة الرئيسية لنادي الترسانة وأمام نادي الزمالك", phone:"01037869494", facilities:"ساونا وجاكوزي"},
  {id:"orabi", name:"المهندسين — أحمد عرابي", address:"آخر امتداد شارع أحمد عرابي بجوار محطة مصر الصعيد الجديدة", phone:"01142888936", facilities:"ساونا وجاكوزي"},
  {id:"nasr", name:"مدينة نصر — مصطفى النحاس", address:"مصطفى النحاس بجوار مدرسة المنهل", phone:"01142888533", facilities:"صالون وخدمات الشعر"}
];
const branchName = id => branches.find(b=>b.id===id)?.name || id || "كل الفروع";
const make = (category, branch, rows) => rows.map(([name,price,note=""]) => ({id:uid(),category,branch,name,price,note,active:true}));

const catalog = [
 ...make("الشبكية الفرنسية","all",[
  ["شبكية اقتصادية — 80% طبيعي",4000,"ضمان 6 شهور، تركيب وأول صيانة وتجربة مجانية"],
  ["شبكية اقتصادية — مستوى أعلى",6000,"80% طبيعي، ضمان 6 شهور"],
  ["شبكية متوسطة — 100% طبيعي",7500,"ضمان 12 شهر وخط شعر مخفي"],
  ["شبكية متوسطة — مستوى ثانٍ",9500,"100% طبيعي، ضمان 12 شهر"],
  ["شبكية متوسطة — مستوى ثالث",12000,"100% طبيعي، ضمان 12 شهر"],
  ["شبكية متوسطة — مستوى رابع",13000,"100% طبيعي، ضمان 12 شهر"],
  ["شبكية VIP برو — شعر أوروبي HD",14000,"الفئة الأعلى"],
  ["شبكية VIP برو — مستوى ثانٍ",16000,"شعر أوروبي HD"],
  ["شبكية VIP برو — مستوى ثالث",19000,"شعر أوروبي HD"],
  ["شبكية ويفي",8000,""],["شبكية كيرلي",11000,""]
 ]),
 ...make("SMP","all",[
  ["جلسة SMP — منطقة صغيرة",3000,"بدل 5000، الجلسة الثانية خصم 30%"],
  ["جلسة SMP — منطقة متوسطة",3500,"بدل 5500، الجلسة الثانية خصم 30%"],
  ["جلسة SMP — منطقة كبيرة",4500,"بدل 7000، الجلسة الثانية خصم 30%"],
  ["جلسة SMP — تغطية واسعة",5500,"بدل 9000، الجلسة الثانية خصم 30%"]
 ]),
 ...make("صالون مدينة نصر","nasr",[
  ["قص شعر",200],["حلاقة دقن",100],["استشوار",150],["شمع وجه كامل",150],["لزقة أنف",100],
  ["باديكير يد",150],["باديكير قدم",200],["تنظيف بشرة بخار",300],["تنظيف ميديكال 10 مراحل",1000],
  ["صبغة سيلفر تبدأ من",700],["صبغة شعر",200],["بروتين يبدأ من",700],["توبيك",200],["كيرلي",200]
 ]),
 ...make("صالون المهندسين","mohandessin",[
  ["قص شعر",250],["حلاقة دقن",200],["حلاقة طفل",150],["تحديد وتدريج دقن",200],["استشوار",200],
  ["غسيل وتجفيف",100],["صبغة شعر",300],["صبغة أبل",400],["صبغة سيلفر تبدأ من",750],["حنة شعر",200],
  ["حنة دقن",150],["تنظيف بشرة بخار",500],["تنظيف هيدرا 7 مراحل",700],
  ["تنظيف ميديكال 11 مرحلة + أكسجين VIP",1500],["باديكير يد",200],["باديكير قدم",300],
  ["شمع وجه كامل",150],["حمام زيت",350],["كيرلي",250],["توبيك",200],["كريم فرد أمريكي GK",300],
  ["رنساج للشعر",200],["بروتين يبدأ من",900],["حمام كريم",150]
 ]),
 ...make("فئة VIP اختيارية","all",[
  ["VIP — قص شعر",300],["VIP — تحديد وتدريج دقن",200],["VIP — استشوار",300],["VIP — صبغة شعر",400],
  ["VIP — صبغة أبل",550],["VIP — صبغة أبل دقن",300],["VIP — صبغة سيلفر تبدأ من",750],
  ["VIP — باديكير يد",250],["VIP — باديكير قدم",350],["VIP — شمع وجه كامل",150],
  ["VIP — حمام زيت",400],["VIP — كيرلي",350],["VIP — توبيك",300],["VIP — كريم فرد أمريكي GK",300],
  ["VIP — رنساج",250],["VIP — بروتين يبدأ من",1500],["VIP — حمام كريم",200],
  ["VIP — تنظيف بشرة بخار",500],["VIP — تنظيف هيدرا 7 مراحل",700],
  ["VIP — تنظيف ميديكال 11 مرحلة + أكسجين",1500],["VIP — سيرفيس شبكية داخلي",1000,"داخلي فقط"]
 ]),
 ...make("باقات العرسان والعناية","mohandessin",[
  ["باكدج صحاب العريس — للفرد",499,"قص ودقن وتنظيف بخار وفوطة نعناع واسكرب واستشوار"],
  ["باكدج صاحب العريس",500,"قص وتصميم لوك ودقن وتنظيف عميق 7 مراحل واستشوار"],
  ["الباكدج الفضية",999,"قص ودقن وصبغة وتنظيف 13 مرحلة وشمع وحمام زيت وشاور واستشوار"],
  ["باكدج العريس الذهبي",1700,"شعر ودقن واستشوار وتنظيف 13 مرحلة وباديكير ومساج وليفة وشاور"],
  ["باكدج الروقان",1700,"قص ودقن وتنظيف وباديكير وسبا ومساج وساونا وجاكوزي وحمام مغربي"],
  ["باكدج العريس السوبر",2000,"شعر ودقن واستشوار وصبغة وشمع وبروتين وتنظيف وباديكير ومساج"],
  ["باكدج صحاب العريس — 3 أفراد",2000,"قص ودقن وتنظيف وسبا ومساج وساونا وجاكوزي وحمام مغربي"],
  ["باكدج الدلع",2500,"هيدرافيشيال وأكسجين وسبا وساونا وجاكوزي ومساج وقص ودقن وباديكير"],
  ["باكدج VIP",3000,"أعلى باقة عناية وسبا وقص ودقن وباديكير وفينيش احترافي"]
 ]),
 {id:uid(),category:"داخلي",branch:"all",name:"سيرفيس شبكية داخلي",price:600,note:"داخلي فقط ولا يظهر في المحتوى أو العروض",active:true}
];

const sections = [
 ["dashboard","🏠","لوحة اليوم","ملخص التشغيل وأهم ما يحتاج قرارًا"],
 ["clients","👥","العملاء","الاستفسارات والمتابعات والحالة"],
 ["bookings","📅","الحجوزات","المواعيد والمبالغ والمدفوع"],
 ["catalog","💈","الكتالوج","84 خدمة وباقة بالأسعار المؤكدة"],
 ["branches","📍","الفروع","ثلاثة فروع وعناوينها وخدماتها"],
 ["ads","📣","الإعلانات والصرف","الحملات والمحادثات وتكلفة النتيجة"],
 ["finance","💰","المالية والربح","الإيراد والمصروف والصافي"],
 ["content","🎬","المحتوى","الأفكار والتصوير والنشر والأداء"],
 ["inventory","📦","المخزون","الكميات وحدود التنبيه"],
 ["staff","🧑‍🤝‍🧑","الموظفون","الفروع والأدوار والعمولات"],
 ["reports","📊","التقارير","ملخصات جاهزة للنسخ والتصدير"],
 ["settings","⚙️","الإعدادات","الصلاحيات والربط وحالة النظام"]
];
const fields = {
 clients:[["name","اسم العميل","text",1],["phone","رقم الموبايل","tel"],["service","الخدمة","text"],["branch","الفرع","branch"],["status","الحالة","select:استفسار,متابعة,حجز,تمت الخدمة,لم يكمل"],["follow_up","تاريخ المتابعة","date"],["notes","ملاحظات","textarea"]],
 bookings:[["client_name","اسم العميل","text",1],["phone","رقم الموبايل","tel"],["service","الخدمة","service"],["branch","الفرع","branch"],["booking_date","التاريخ","date",1],["booking_time","الوقت","time"],["amount","المبلغ","number"],["paid","المدفوع","number"],["status","الحالة","select:مؤكد,حضر,تمت الخدمة,ملغي,لم يحضر"],["notes","ملاحظات","textarea"]],
 ads:[["name","اسم الحملة","text",1],["service","الخدمة","text"],["branch","الفرع","branch"],["spend","الصرف","number"],["views","المشاهدات","number"],["conversations","المحادثات","number"],["bookings_count","الحجوزات","number"],["status","الحالة","select:تعمل,متوقفة,انتهت"],["notes","ملاحظات","textarea"]],
 finance:[["title","البيان","text",1],["kind","النوع","select:إيراد,مصروف"],["category","التصنيف","text"],["branch","الفرع","branch"],["amount","المبلغ","number",1],["entry_date","التاريخ","date"],["payment_method","طريقة الدفع","select:نقدي,تحويل,بطاقة,أخرى"],["notes","ملاحظات","textarea"]],
 content:[["title","عنوان المحتوى","text",1],["service","الخدمة","text"],["platform","المنصة","select:فيسبوك,إنستجرام,تيك توك,الكل"],["status","الحالة","select:فكرة,سكريبت,تصوير,مونتاج,مجدول,منشور"],["publish_date","تاريخ النشر","date"],["views","المشاهدات","number"],["conversations","المحادثات","number"],["notes","ملاحظات","textarea"]],
 inventory:[["name","الصنف","text",1],["branch","الفرع","branch"],["quantity","الكمية","number"],["alert_at","حد التنبيه","number"],["unit","الوحدة","text"],["notes","ملاحظات","textarea"]],
 staff:[["name","اسم الموظف","text",1],["role","الدور","select:مالك,مدير,موظف,حلاق,أخصائي شبكية,أخصائي SMP,استقبال"],["branch","الفرع","branch"],["phone","رقم الموبايل","tel"],["salary","الراتب","number"],["commission_rate","نسبة العمولة %","number"],["active","نشط","select:نعم,لا"],["notes","ملاحظات","textarea"]]
};
const tables = Object.keys(fields);
const baseline = {views:195790, conversations:1076, label:"آخر 30 يومًا قبل بدء النظام"};
const config = window.MOTASEM_CONFIG || {};
const configured = config.SUPABASE_URL && !config.SUPABASE_URL.includes("YOUR_") && config.SUPABASE_ANON_KEY && !config.SUPABASE_ANON_KEY.includes("YOUR_");
let supabase = null;
if (configured && window.supabase) supabase = window.supabase.createClient(config.SUPABASE_URL, config.SUPABASE_ANON_KEY);
let demo = !supabase;
let user = null, profile = null, current = "dashboard", historyStack = [];
let state = loadLocal();

function blankState(){ return Object.fromEntries(tables.map(t=>[t,[]])); }
function loadLocal(){
  try { return {...blankState(), ...JSON.parse(localStorage.getItem("motasem-live-demo") || "{}")}; }
  catch { return blankState(); }
}
function saveLocal(){ localStorage.setItem("motasem-live-demo", JSON.stringify(state)); }
function toast(msg){ const el=$("#toast"); el.textContent=msg; el.classList.add("show"); setTimeout(()=>el.classList.remove("show"),2600); }
function canWrite(){ return demo || ["owner","manager","employee"].includes(profile?.role); }
function canDelete(){ return demo || ["owner","manager"].includes(profile?.role); }
function canFinance(){ return demo || ["owner","manager"].includes(profile?.role); }

async function loadRemote(){
  if (!supabase) return;
  for (const table of tables) {
    const {data,error} = await supabase.from(table).select("*").order("created_at",{ascending:false});
    if (error) throw error;
    state[table] = data || [];
  }
}
async function enterApp(){
  $("#loginView").classList.add("hidden"); $("#appView").classList.remove("hidden");
  $("#demoBanner").classList.toggle("hidden", !demo);
  buildNav(); await loadRemote(); render();
}
function buildNav(){
  const main = sections.slice(0,4).concat([["more","☰","المزيد","كل الأقسام"]]);
  $("#bottomNav").innerHTML = main.map(([id,icon,label])=>`<button data-nav="${id}"><span>${icon}</span><small>${label}</small></button>`).join("");
  $("#sideNav").innerHTML = sections.map(([id,icon,label])=>`<button data-nav="${id}">${icon} ${label}</button>`).join("");
  $$("[data-nav]").forEach(btn=>btn.onclick=()=>navigate(btn.dataset.nav));
}
function navigate(id, push=true){
  if (push && id !== current) historyStack.push(current);
  current=id; render(); window.scrollTo({top:0,behavior:"smooth"});
}
function setHeader(){
  const found = sections.find(s=>s[0]===current) || ["more","☰","المزيد","كل الأقسام"];
  $("#pageTitle").textContent=found[2]; $("#pageSubtitle").textContent=found[3];
  $$("[data-nav]").forEach(b=>b.classList.toggle("active", b.dataset.nav===current));
}
function totals(){
  const revenue = state.finance.filter(x=>x.kind==="إيراد").reduce((a,x)=>a+Number(x.amount||0),0)
    + state.bookings.filter(x=>x.status==="تمت الخدمة").reduce((a,x)=>a+Number(x.paid||0),0);
  const expenses = state.finance.filter(x=>x.kind==="مصروف").reduce((a,x)=>a+Number(x.amount||0),0);
  const adSpend = state.ads.reduce((a,x)=>a+Number(x.spend||0),0);
  return {revenue,expenses,adSpend,profit:revenue-expenses-adSpend};
}
function render(){
  setHeader();
  const views={dashboard,clients:()=>records("clients"),bookings:()=>records("bookings"),catalog:catalogView,branches:branchView,
    ads:()=>records("ads"),finance,content:()=>records("content"),inventory:()=>records("inventory"),
    staff:()=>records("staff"),reports,settings,more};
  (views[current]||dashboard)();
}
function hero(title,text){ return `<section class="hero"><h3>${title}</h3><p>${text}</p></section>`; }
function metric(label,value,note=""){ return `<article class="card"><div class="metric-label">${label}</div><div class="metric">${value}</div><p class="muted">${note}</p></article>`; }
function dashboard(){
  const t=totals(), todayBookings=state.bookings.filter(x=>x.booking_date===today()).length;
  const followups=state.clients.filter(x=>x.follow_up && x.follow_up<=today() && !["حجز","تمت الخدمة"].includes(x.status)).length;
  const low=state.inventory.filter(x=>Number(x.quantity||0)<=Number(x.alert_at||0)).length;
  $("#content").innerHTML = hero("لوحة اليوم","كل التشغيل في مكان واحد: العملاء والحجوزات والإعلانات والربح والمحتوى.")
   + `<div class="grid cards">
      ${metric("مشاهدات الأساس",baseline.views.toLocaleString("ar-EG"),baseline.label)}
      ${metric("محادثات الأساس",baseline.conversations.toLocaleString("ar-EG"),baseline.label)}
      ${metric("حجوزات اليوم",todayBookings,"من البيانات المدخلة فعليًا")}
      ${metric("متابعات مستحقة",followups,"عملاء يحتاجون ردًا أو متابعة")}
      ${metric("الإيراد المسجل",money(t.revenue),"حجوزات منجزة وإيرادات أخرى")}
      ${metric("صرف الإعلانات",money(t.adSpend),"من الحملات المدخلة")}
      ${metric("الصافي التقديري",money(t.profit),"بعد المصروفات والإعلانات المدخلة")}
      ${metric("تنبيهات مخزون",low,"أصناف عند حد التنبيه أو أقل")}
    </div>
    <div class="grid two" style="margin-top:14px">
      <article class="card"><h3>إدخال سريع</h3><p class="muted">ابدأ من أكثر خطوتين تتكرران كل يوم.</p>
      <button class="primary" data-add="clients">عميل جديد</button> <button class="ghost" data-add="bookings">حجز جديد</button></article>
      <article class="card"><h3>حالة الربط</h3><p>${demo?"وضع تجريبي محلي. املأ config.js وشغّل schema.sql للربط الحي.":"مرتبط بـ Supabase، والبيانات محفوظة في قاعدة البيانات."}</p></article>
    </div>`;
  bindAdds();
}
function summaryFor(table,row){
  if(table==="clients") return [row.name,`${row.service||"خدمة غير محددة"} • ${branchName(row.branch)} • ${row.status||"استفسار"}`,row.phone||""];
  if(table==="bookings") return [row.client_name,`${row.service||""} • ${branchName(row.branch)} • ${row.booking_date||""} ${row.booking_time||""} • ${row.status||""}`,`${money(row.paid)} / ${money(row.amount)}`];
  if(table==="ads") return [row.name,`${row.service||""} • ${branchName(row.branch)} • ${row.conversations||0} محادثة • ${row.bookings_count||0} حجز`,money(row.spend)];
  if(table==="finance") return [row.title,`${row.kind||""} • ${row.category||""} • ${branchName(row.branch)} • ${row.entry_date||""}`,money(row.amount)];
  if(table==="content") return [row.title,`${row.service||""} • ${row.platform||""} • ${row.status||""} • ${row.views||0} مشاهدة`,row.publish_date||""];
  if(table==="inventory") return [row.name,`${branchName(row.branch)} • حد التنبيه ${row.alert_at||0}`,`${row.quantity||0} ${row.unit||""}`];
  if(table==="staff") return [row.name,`${row.role||""} • ${branchName(row.branch)} • ${row.active||"نعم"}`,row.phone||""];
  return [row.name||"سجل","",""];
}
function records(table){
  if(table==="finance" && !canFinance()){ $("#content").innerHTML=hero("المالية والربح","هذه الشاشة للمالك والمدير فقط.")+`<div class="empty">صلاحيتك الحالية لا تسمح بعرض المالية.</div>`; return; }
  const label=sections.find(s=>s[0]===table)[2];
  $("#content").innerHTML = hero(label,"سجلات فعلية فقط، وتبدأ فارغة حتى يتم إدخال الشغل الحقيقي.")
   + `<div class="toolbar"><input id="search" type="search" placeholder="ابحث هنا"><button class="primary" data-add="${table}">إضافة</button></div><div id="recordList" class="list"></div>`;
  const draw=()=>{
    const q=$("#search").value.trim().toLowerCase();
    const rows=state[table].filter(r=>JSON.stringify(r).toLowerCase().includes(q));
    $("#recordList").innerHTML=rows.length?rows.map(row=>{
      const [title,sub,side]=summaryFor(table,row);
      return `<article class="row"><div><h4>${esc(title)}</h4><p>${esc(sub)}</p>${row.notes?`<p>${esc(row.notes)}</p>`:""}</div>
      <div><div class="price">${esc(side)}</div><div class="row-actions">
      ${canWrite()?`<button class="ghost small" data-edit="${row.id}">تعديل</button>`:""}
      ${canDelete()?`<button class="ghost small danger" data-delete="${row.id}">حذف</button>`:""}
      </div></div></article>`;
    }).join(""):`<div class="empty">لا توجد سجلات بعد.<br><button class="primary" data-add="${table}" style="margin-top:12px">إضافة أول سجل</button></div>`;
    bindAdds();
    $$("[data-edit]").forEach(b=>b.onclick=()=>openRecord(table,state[table].find(x=>x.id===b.dataset.edit)));
    $$("[data-delete]").forEach(b=>b.onclick=()=>deleteRecord(table,b.dataset.delete));
  };
  $("#search").oninput=draw; bindAdds(); draw();
}
function catalogView(){
  const cats=[...new Set(catalog.map(x=>x.category))];
  $("#content").innerHTML=hero("كتالوج الخدمات والباقات",`${catalog.length} خدمة وباقة بالأسعار المؤكدة، مربوطة بالخدمة والفرع.`)
   +`<div class="toolbar"><input id="catSearch" type="search" placeholder="ابحث عن خدمة أو باقة">
     <select id="catFilter"><option value="">كل الأقسام</option>${cats.map(c=>`<option>${esc(c)}</option>`).join("")}</select>
     <select id="branchFilter"><option value="">كل الفروع</option><option value="all">كل الفروع</option><option value="mohandessin">المهندسين</option><option value="nasr">مدينة نصر</option></select></div>
     <p id="catCount" class="muted"></p><div id="catList" class="list"></div>`;
  const draw=()=>{
    const q=$("#catSearch").value.trim().toLowerCase(), cat=$("#catFilter").value, br=$("#branchFilter").value;
    const rows=catalog.filter(x=>(!cat||x.category===cat)&&(!br||x.branch===br||x.branch==="all")&&JSON.stringify(x).toLowerCase().includes(q));
    $("#catCount").textContent=`عرض ${rows.length} من ${catalog.length}`;
    $("#catList").innerHTML=rows.map(x=>`<article class="row"><div><span class="tag">${esc(x.category)}</span><h4>${esc(x.name)}</h4>
      <p>${x.branch==="mohandessin"?"فرعا المهندسين":branchName(x.branch)}${x.note?` • ${esc(x.note)}`:""}</p></div><div class="price">${money(x.price)}</div></article>`).join("");
  };
  ["catSearch","catFilter","branchFilter"].forEach(id=>$("#"+id).oninput=draw); draw();
}
function branchView(){
  $("#content").innerHTML=hero("الفروع الثلاثة","الساونا والجاكوزي في فرعي المهندسين فقط.")
   +`<div class="grid two">${branches.map(b=>`<article class="card"><h3>${esc(b.name)}</h3><p>${esc(b.address)}</p>
   <p><strong>الهاتف:</strong> <span dir="ltr">${esc(b.phone)}</span></p><p><span class="tag">${esc(b.facilities)}</span></p></article>`).join("")}</div>`;
}
function finance(){
  if(!canFinance()) return records("finance");
  const t=totals();
  $("#content").innerHTML=hero("المالية والربح","الصافي محسوب فقط من الإيرادات والمصروفات وصرف الإعلانات المدخلة فعليًا.")
   +`<div class="grid cards">${metric("الإيراد",money(t.revenue))}${metric("المصروفات",money(t.expenses))}${metric("الإعلانات",money(t.adSpend))}${metric("الصافي",money(t.profit))}</div><div style="height:14px"></div><div id="financeRecords"></div>`;
  const summary=$("#content").innerHTML; records("finance"); $("#content").insertAdjacentHTML("afterbegin",summary);
}
function reports(){
  const t=totals();
  const text=`تقرير معتصم الداخلي\nالأساس: ${baseline.views.toLocaleString("ar-EG")} مشاهدة و${baseline.conversations.toLocaleString("ar-EG")} محادثة (${baseline.label})\nالعملاء المسجلون: ${state.clients.length}\nالحجوزات: ${state.bookings.length}\nالإيراد المسجل: ${money(t.revenue)}\nالمصروفات: ${money(t.expenses)}\nصرف الإعلانات: ${money(t.adSpend)}\nالصافي التقديري: ${money(t.profit)}`;
  $("#content").innerHTML=hero("التقارير","ملخص من البيانات الفعلية فقط، جاهز للنسخ أو التصدير.")
   +`<article class="card"><h3>ملخص التشغيل</h3><textarea id="reportText" readonly>${esc(text)}</textarea>
   <div class="toolbar" style="margin-top:12px"><button class="primary" id="copyReport">نسخ التقرير</button>
   <button class="ghost" id="exportJson">تصدير نسخة JSON</button><button class="ghost" onclick="window.print()">طباعة</button></div></article>`;
  $("#copyReport").onclick=async()=>{await navigator.clipboard.writeText(text);toast("تم نسخ التقرير");};
  $("#exportJson").onclick=()=>{
    const blob=new Blob([JSON.stringify({exported_at:new Date().toISOString(),baseline,catalog,branches,...state},null,2)],{type:"application/json"});
    const a=document.createElement("a");a.href=URL.createObjectURL(blob);a.download="motasem-backup.json";a.click();URL.revokeObjectURL(a.href);
  };
}
function settings(){
  $("#content").innerHTML=hero("الإعدادات والصلاحيات","المالك يدير كل شيء، المدير يدير التشغيل والمالية، والموظف يسجل ويتابع دون حذف أو مالية.")
   +`<div class="grid two">
    <article class="card"><h3>حالة النظام</h3><p>${demo?"وضع تجريبي محلي على هذا الجهاز.":"مرتبط بـ Supabase."}</p>
    <p class="muted">الصلاحية الحالية: ${demo?"مالك تجريبي":esc(profile?.role||"غير محددة")}</p></article>
    <article class="card"><h3>الربط الحي</h3><p>املأ config.js بمفاتيح Supabase، وشغّل supabase/schema.sql، ثم أنشئ حسابات المالك والمدير والموظفين واربط كل حساب بصف في profiles.</p></article>
    <article class="card"><h3>الصلاحيات</h3><table><tr><th>الدور</th><th>المتاح</th></tr>
    <tr><td>مالك</td><td>كل شيء</td></tr><tr><td>مدير</td><td>تشغيل ومالية وتقارير</td></tr><tr><td>موظف</td><td>تسجيل ومتابعة يومية</td></tr></table></article>
    <article class="card"><h3>بيانات الأساس</h3><p>${baseline.views.toLocaleString("ar-EG")} مشاهدة و${baseline.conversations.toLocaleString("ar-EG")} محادثة في ${baseline.label}.</p></article>
   </div>`;
}
function more(){
  $("#content").innerHTML=hero("كل الأقسام","اختر القسم المطلوب، وزر الرجوع في الأعلى يرجعك لمكانك.")
   +`<div class="grid two">${sections.map(([id,icon,label,sub])=>`<button class="card" data-more="${id}" style="text-align:right"><h3>${icon} ${label}</h3><p class="muted">${sub}</p></button>`).join("")}</div>`;
  $$("[data-more]").forEach(b=>b.onclick=()=>navigate(b.dataset.more));
}
function bindAdds(){ $$("[data-add]").forEach(b=>b.onclick=()=>openRecord(b.dataset.add)); }
function fieldHtml([key,label,type,required],value=""){
  if(type==="branch") return `<label>${label}<select name="${key}">${branches.map(b=>`<option value="${b.id}" ${value===b.id?"selected":""}>${b.name}</option>`).join("")}</select></label>`;
  if(type==="service") return `<label>${label}<input name="${key}" list="serviceList" value="${esc(value)}"><datalist id="serviceList">${catalog.map(x=>`<option value="${esc(x.name)}">`).join("")}</datalist></label>`;
  if(type.startsWith("select:")) return `<label>${label}<select name="${key}">${type.slice(7).split(",").map(o=>`<option ${value===o?"selected":""}>${o}</option>`).join("")}</select></label>`;
  if(type==="textarea") return `<label>${label}<textarea name="${key}">${esc(value)}</textarea></label>`;
  return `<label>${label}<input name="${key}" type="${type}" value="${esc(value)}" ${required?"required":""} ${type==="number"?'min="0" step="any"':""}></label>`;
}
function openRecord(table,row=null){
  if(!canWrite()) return toast("صلاحيتك لا تسمح بالإدخال");
  const dialog=$("#recordDialog"), form=$("#recordForm");
  $("#dialogTitle").textContent=(row?"تعديل ":"إضافة ")+sections.find(s=>s[0]===table)[2];
  $("#dialogFields").innerHTML=fields[table].map(f=>fieldHtml(f,row?.[f[0]] ?? (f[0].includes("date")?today():""))).join("");
  const serviceInput=form.elements.service, amountInput=form.elements.amount;
  if(serviceInput && amountInput) serviceInput.onchange=()=>{
    const item=catalog.find(x=>x.name===serviceInput.value); if(item && !amountInput.value) amountInput.value=item.price;
  };
  form.onsubmit=async(event)=>{
    if(event.submitter?.value==="cancel") return;
    event.preventDefault();
    const data=Object.fromEntries(new FormData(form).entries());
    fields[table].forEach(([key,,type])=>{ if(type==="number") data[key]=Number(data[key]||0); if(data[key]==="") data[key]=null; });
    if(table==="bookings" && Number(data.paid)>Number(data.amount)) return toast("المدفوع لا يمكن أن يكون أكبر من المبلغ");
    try{
      if(demo){
        if(row) Object.assign(row,data); else state[table].unshift({id:uid(),created_at:new Date().toISOString(),...data});
        saveLocal();
      } else if(row){
        const {error}=await supabase.from(table).update(data).eq("id",row.id); if(error) throw error; await loadRemote();
      } else {
        const {error}=await supabase.from(table).insert(data); if(error) throw error; await loadRemote();
      }
      dialog.close(); toast("تم الحفظ"); render();
    }catch(e){ toast(e.message||"تعذر الحفظ"); }
  };
  dialog.showModal();
}
async function deleteRecord(table,id){
  if(!confirm("هتحذف السجل نهائيًا ومش هيرجع. متأكد؟")) return;
  try{
    if(demo){ state[table]=state[table].filter(x=>x.id!==id); saveLocal(); }
    else { const {error}=await supabase.from(table).delete().eq("id",id); if(error) throw error; await loadRemote(); }
    toast("تم الحذف"); render();
  }catch(e){ toast(e.message||"تعذر الحذف"); }
}

$("#modeBadge").textContent=demo?"وضع تجريبي محلي — لم يتم ربط Supabase بعد":"مرتبط بـ Supabase";
$("#demoLogin").onclick=async()=>{demo=true;user={email:"demo@local"};profile={role:"owner"};await enterApp();};
$("#loginForm").onsubmit=async(event)=>{
  event.preventDefault(); $("#loginError").textContent="";
  if(!supabase){ $("#loginError").textContent="املأ config.js أولًا، أو استخدم الوضع التجريبي المحلي."; return; }
  const {data,error}=await supabase.auth.signInWithPassword({email:$("#email").value.trim(),password:$("#password").value});
  if(error){ $("#loginError").textContent=error.message; return; }
  user=data.user; demo=false;
  const {data:prof,error:profError}=await supabase.from("profiles").select("*").eq("id",user.id).single();
  if(profError){ $("#loginError").textContent="الحساب موجود لكن لا يوجد ملف صلاحيات مرتبط به في profiles."; return; }
  profile=prof; await enterApp();
};
async function logout(){ if(supabase && !demo) await supabase.auth.signOut(); location.reload(); }
$("#logoutSide").onclick=logout;
$("#backBtn").onclick=()=>{ const prev=historyStack.pop(); if(prev){current=prev;render();} else navigate("dashboard",false); };

let installPrompt=null;
window.addEventListener("beforeinstallprompt",event=>{event.preventDefault();installPrompt=event;$("#installBtn").classList.remove("hidden");});
$("#installBtn").onclick=async()=>{ if(!installPrompt) return; installPrompt.prompt(); await installPrompt.userChoice; installPrompt=null; $("#installBtn").classList.add("hidden"); };
if("serviceWorker" in navigator) window.addEventListener("load",()=>navigator.serviceWorker.register("service-worker.js").catch(()=>{}));
window.MOTASEM_APP={catalog,branches,baseline,sections};
})();
