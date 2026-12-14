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
 ["dashboard","🏠","لوحة تنفيذية","اليوم والربح والمتابعات وأهم القرارات"],
 ["clients","👥","العملاء","الاستفسارات والمتابعات ودرجة الاهتمام"],
 ["booking_requests","📝","طلبات الحجز","طلبات داخلية تتحول لحجوزات فعلية"],
 ["bookings","📅","الحجوزات","المواعيد والمبالغ والمدفوع والحضور"],
 ["catalog","💈","الكتالوج","84 خدمة وباقة بالأسعار المؤكدة"],
 ["branches","📍","الفروع والصفحات","الفروع والأرقام الرسمية وخط أساس الصفحات"],
 ["ads","📣","الإعلانات والصرف","الحملات والمحادثات وتكلفة النتيجة"],
 ["finance","💰","المالية والربح","الإيراد والمصروف والصافي لكل فرع وخدمة"],
 ["operations","🧾","نقطة البيع والفواتير","بيع سريع وفواتير وإقفال وردية"],
 ["content","🎬","المحتوى والتقويم","السكريبتات والتصوير والنشر والأداء"],
 ["inventory","📦","المخزون وإعادة الطلب","الكميات وحدود التنبيه والموردون"],
 ["staff","🧑‍🤝‍🧑","الموظفون والجداول","الأدوار والورديات والتقييم والعمولات"],
 ["photos","📷","صور قبل وبعد","روابط الصور وموافقة النشر"],
 ["reminders","⏰","التذكيرات والمتابعات","مهام الرد والتذكير اليدوي بواتساب"],
 ["reports","📊","التقارير والمقارنات","توقع وتنبيه خطر وترتيب فروع وخدمات"],
 ["brand","🏷️","إدارة البراند","مستندات وشكاوى وعروض وولاء ومنافسون"],
 ["automation","🤖","الأتمتة وn8n","قواعد داخلية ومحاكاة تجريبية فقط"],
 ["setup","✅","إعداد النظام","ما اكتمل وما ينقص لتشغيل كامل"],
 ["help","❓","المساعدة","روتين يومي وشرح الأرقام والصلاحيات"],
 ["settings","⚙️","الإعدادات","الصلاحيات والربط وحالة النظام"]
];
const fields = {
 clients:[["name","اسم العميل","text",1],["phone","رقم الموبايل","tel"],["service","الخدمة","text"],["branch","الفرع","branch"],["status","الحالة","select:استفسار,متابعة,حجز,تمت الخدمة,لم يكمل"],["follow_up","تاريخ المتابعة","date"],["source","المصدر","select:فيسبوك,إنستجرام,تيك توك,واتساب,زيارة,إحالة,أخرى"],["interest_score","درجة الاهتمام من 100","number"],["notes","ملاحظات","textarea"]],
 bookings:[["client_name","اسم العميل","text",1],["phone","رقم الموبايل","tel"],["service","الخدمة","service"],["branch","الفرع","branch"],["booking_date","التاريخ","date",1],["booking_time","الوقت","time"],["amount","المبلغ","number"],["paid","المدفوع","number"],["staff_name","الموظف","text"],["status","الحالة","select:مؤكد,حضر,تمت الخدمة,ملغي,لم يحضر"],["cancellation_reason","سبب الإلغاء إن وجد","text"],["notes","ملاحظات","textarea"]],
 ads:[["name","اسم الحملة","text",1],["service","الخدمة","text"],["branch","الفرع","branch"],["spend","الصرف","number"],["views","المشاهدات","number"],["conversations","المحادثات","number"],["bookings_count","الحجوزات","number"],["daily_budget","الميزانية اليومية","number"],["clients_count","عملاء دفعوا","number"],["status","الحالة","select:تعمل,متوقفة,انتهت"],["notes","ملاحظات","textarea"]],
 finance:[["title","البيان","text",1],["kind","النوع","select:إيراد,مصروف"],["category","التصنيف","text"],["branch","الفرع","branch"],["amount","المبلغ","number",1],["entry_date","التاريخ","date"],["payment_method","طريقة الدفع","select:نقدي,تحويل,بطاقة,أخرى"],["notes","ملاحظات","textarea"]],
 content:[["title","عنوان المحتوى","text",1],["service","الخدمة","text"],["platform","المنصة","select:فيسبوك,إنستجرام,تيك توك,الكل"],["status","الحالة","select:فكرة,سكريبت,تصوير,مونتاج,مجدول,منشور"],["publish_date","تاريخ النشر","date"],["hook","الهوك","text"],["script","السكريبت الكامل","textarea"],["views","المشاهدات","number"],["conversations","المحادثات","number"],["bookings_count","حجوزات من المحتوى","number"],["notes","ملاحظات","textarea"]],
 inventory:[["name","الصنف","text",1],["branch","الفرع","branch"],["quantity","الكمية","number"],["alert_at","حد التنبيه","number"],["unit","الوحدة","text"],["supplier","المورد","text"],["unit_cost","تكلفة الوحدة","number"],["notes","ملاحظات","textarea"]],
 staff:[["name","اسم الموظف","text",1],["role","الدور","select:مالك,مدير,موظف,حلاق,أخصائي شبكية,أخصائي SMP,استقبال"],["branch","الفرع","branch"],["phone","رقم الموبايل","tel"],["salary","الراتب","number"],["commission_rate","نسبة العمولة %","number"],["active","نشط","select:نعم,لا"],["notes","ملاحظات","textarea"]] ,
 booking_requests:[["client_name","اسم العميل","text",1],["phone","رقم الموبايل","tel"],["service","الخدمة","service"],["branch","الفرع","branch"],["requested_date","التاريخ المطلوب","date"],["requested_time","الوقت المطلوب","time"],["deposit","العربون اليدوي","number"],["status","الحالة","select:جديد,تم التواصل,تم التأكيد,تحول لحجز,ملغي"],["notes","ملاحظات","textarea"]],
 invoices:[["invoice_no","رقم الفاتورة","text"],["client_name","اسم العميل","text",1],["phone","رقم الموبايل","tel"],["service","الخدمة أو المنتج","service"],["branch","الفرع","branch"],["subtotal","قبل الخصم","number"],["discount","الخصم","number"],["total","الإجمالي","number"],["paid","المدفوع","number"],["payment_method","طريقة الدفع","select:نقدي,تحويل,بطاقة,أخرى"],["status","الحالة","select:مدفوعة,جزئية,ملغية"],["notes","ملاحظات","textarea"]],
 shift_closings:[["branch","الفرع","branch"],["closing_date","التاريخ","date",1],["shift","الوردية","text"],["expected_cash","النقدي المتوقع","number"],["counted_cash","النقدي المعدود","number"],["expected_transfer","التحويل المتوقع","number"],["counted_transfer","التحويل المعدود","number"],["status","الحالة","select:مسودة,معتمدة,بها فرق"],["notes","ملاحظات","textarea"]],
 reorder_requests:[["item_name","الصنف","text",1],["branch","الفرع","branch"],["quantity_needed","الكمية المطلوبة","number"],["supplier","المورد","text"],["estimated_cost","التكلفة التقديرية","number"],["status","الحالة","select:مطلوب,معتمد,تم الطلب,تم الاستلام,ملغي"],["notes","ملاحظات","textarea"]],
 staff_schedules:[["staff_name","اسم الموظف","text",1],["branch","الفرع","branch"],["schedule_date","التاريخ","date",1],["start_time","من","time"],["end_time","إلى","time"],["shift_type","النوع","select:وردية,إجازة,تدريب,غياب"],["notes","ملاحظات","textarea"]],
 client_photos:[["client_name","اسم العميل","text",1],["service","الخدمة","service"],["photo_type","النوع","select:قبل,بعد,قبل وبعد"],["photo_url","رابط الصورة","url"],["consent_status","موافقة النشر","select:لا توجد موافقة,موافقة شفوية,موافقة مكتوبة,تم سحب الموافقة"],["publish_status","حالة النشر","select:خاصة,جاهزة للنشر,منشورة"],["notes","ملاحظات","textarea"]],
 reminders:[["title","التذكير","text",1],["client_name","العميل","text"],["phone","رقم الموبايل","tel"],["service","الخدمة","service"],["branch","الفرع","branch"],["due_date","تاريخ الاستحقاق","date"],["priority","الأولوية","select:عالية,متوسطة,منخفضة"],["status","الحالة","select:مفتوح,تم,مؤجل,ملغي"],["message","رسالة واتساب جاهزة","textarea"],["notes","ملاحظات","textarea"]],
 brand_records:[["title","العنوان","text",1],["record_type","النوع","select:مستند أو ترخيص,شكوى,استرجاع,موافقة مصروف,بطاقة هدايا,عضوية,ضمان أو صيانة,تقويم تسويق,منافس,خزينة أو تحويل,أصل أو صيانة,مورد أو مشتريات,عرض أو كوبون,تقييم,إحالة,ولاء,قائمة انتظار,هدف شهري,أخرى"],["branch","الفرع","branch"],["amount","المبلغ","number"],["start_date","تاريخ البداية","date"],["expiry_date","تاريخ الانتهاء","date"],["status","الحالة","select:مفتوح,قيد التنفيذ,مكتمل,منتهي,ملغي"],["notes","ملاحظات","textarea"]],
 automation_rules:[["name","اسم القاعدة","text",1],["trigger_event","الحدث","select:عميل جديد,حجز جديد,متابعة مستحقة,نقص مخزون,تقييم جديد,عرض قرب ينتهي,تقرير يومي"],["service","الخدمة","text"],["branch","الفرع","branch"],["action_type","الإجراء","select:مهمة متابعة,تنبيه داخلي,قالب واتساب يدوي"],["template_text","نص القالب","textarea"],["active","مفعلة","select:نعم,لا"],["notes","ملاحظات","textarea"]]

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

let lastSync=null;
function setSync(text,ok=true){ const el=$("#syncStatus"); if(el){el.textContent=text; el.classList.toggle("offline",!ok); el.title=text;} }
async function loadRemote(){
  if (!supabase) { setSync(demo?"● محلي":"● غير مرتبط",true); return; }
  setSync(navigator.onLine?"⟳ مزامنة…":"● دون اتصال",navigator.onLine);
  window.__missingTables=[];
  for (const table of tables) {
    const {data,error} = await supabase.from(table).select("*").order("created_at",{ascending:false});
    if (error) { window.__missingTables.push(table); state[table]=state[table]||[]; continue; }
    state[table] = data || [];
  }
  lastSync=new Date();
  setSync(navigator.onLine?"● متصل ومُزامن":"● دون اتصال",navigator.onLine);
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

const ui={filters:{},bookingMode:"calendar",calendarCursor:new Date(),selectedDate:today(),reportPeriod:"month"};
const dateOf=r=>r.booking_date||r.requested_date||r.entry_date||r.publish_date||r.due_date||r.follow_up||r.closing_date||r.schedule_date||String(r.created_at||"").slice(0,10);
const fmtDate=d=>d?new Date(d+"T12:00:00").toLocaleDateString("ar-EG",{weekday:"short",day:"numeric",month:"short"}):"بدون تاريخ";
const waLink=phone=>phone?`https://wa.me/2${String(phone).replace(/\D/g,"").replace(/^2/,"")}`:"";
function download(name,content,type="text/plain;charset=utf-8"){const a=document.createElement("a");a.href=URL.createObjectURL(new Blob(["\ufeff"+content],{type}));a.download=name;a.click();setTimeout(()=>URL.revokeObjectURL(a.href),500);}
function csvOf(rows){if(!rows.length)return"";const keys=[...new Set(rows.flatMap(r=>Object.keys(r)))];const cell=v=>`"${String(v??"").replace(/"/g,'""')}"`;return [keys.join(","),...rows.map(r=>keys.map(k=>cell(r[k])).join(","))].join("\n");}
function exportBackup(){download(`motasem-backup-${today()}.json`,JSON.stringify({exported_at:new Date().toISOString(),baseline,catalog,branches,...state},null,2),"application/json;charset=utf-8");toast("تم تنزيل النسخة الاحتياطية");}
function printDoc(title,body){const w=window.open("","_blank");if(!w)return toast("اسمح بالنوافذ المنبثقة للطباعة");w.document.write(`<!doctype html><html lang="ar" dir="rtl"><head><meta charset="utf-8"><title>${esc(title)}</title><style>body{font-family:system-ui,Tahoma;padding:28px;color:#0B2A22}header{display:flex;align-items:center;gap:16px;border-bottom:3px solid #C8863F;padding-bottom:14px}img{width:82px;height:82px;border-radius:16px}table{width:100%;border-collapse:collapse;margin-top:18px}th,td{border:1px solid #ddd;padding:10px;text-align:right}th{background:#eaf3ee}.total{font-size:1.25rem;font-weight:900;color:#0B2A22}@media print{button{display:none}}</style></head><body><header><img src="${location.origin}${location.pathname.replace(/[^/]*$/,"")}icons/logo-original.png"><div><h1>معتصم</h1><p>شكلك يرجع، من غير ما حد يلاحظ</p></div></header><h2>${esc(title)}</h2>${body}<p>طُبع في ${new Date().toLocaleString("ar-EG")}</p><script>onload=()=>print()<\/script></body></html>`);w.document.close();}
function printInvoice(x){printDoc(`فاتورة ${x.invoice_no||""}`,`<table><tr><th>العميل</th><td>${esc(x.client_name||"")}</td><th>الموبايل</th><td>${esc(x.phone||"")}</td></tr><tr><th>الخدمة</th><td>${esc(x.service||"")}</td><th>الفرع</th><td>${esc(branchName(x.branch))}</td></tr><tr><th>قبل الخصم</th><td>${money(x.subtotal)}</td><th>الخصم</th><td>${money(x.discount)}</td></tr><tr><th>الإجمالي</th><td class="total">${money(x.total)}</td><th>المدفوع / المتبقي</th><td>${money(x.paid)} / ${money(Number(x.total||0)-Number(x.paid||0))}</td></tr><tr><th>الدفع</th><td>${esc(x.payment_method||"")}</td><th>الحالة</th><td>${esc(x.status||"")}</td></tr></table>${x.notes?`<p>${esc(x.notes)}</p>`:""}`);}
async function saveRow(table,row,patch,msg="تم التحديث"){try{if(demo){Object.assign(row,patch);saveLocal();}else{const {error}=await supabase.from(table).update(patch).eq("id",row.id);if(error)throw error;await loadRemote();}toast(msg);render();}catch(e){toast(e.message||"تعذر التحديث");}}
const emptyGuide={
 clients:["ابدأ بتسجيل أول استفسار","سجل الاسم والخدمة والمصدر وموعد المتابعة حتى لا تضيع أي محادثة."],
 bookings:["لا حجوزات في هذا العرض","أنشئ حجزًا من الكتالوج أو اضغط يومًا في التقويم."],
 booking_requests:["لا طلبات حجز","سجل الطلب هنا ثم حوّله لحجز مؤكد بضغطة واحدة."],
 ads:["لا حملات مسجلة","عند بدء أي إعلان سجل الصرف والمحادثات والحجوزات لقياس النتيجة."],
 finance:["لا قيود مالية","سجل الإيراد والمصروف يوميًا ليظهر الصافي الحقيقي."],
 content:["لا محتوى مخطط","ابدأ بفكرة واحدة وحدد الهوك وموعد التصوير والنشر."],
 inventory:["المخزون فارغ","أضف الأصناف وحد التنبيه لتظهر إعادة الطلب تلقائيًا."],
 staff:["بيانات الموظفين لم تُدخل بعد","أضف الاسم والفرع والدور، ثم اربط الحجوزات والجداول به."],
 reminders:["لا تذكيرات مفتوحة","أنشئ متابعة أو راجع المتابعات المولدة من العملاء والحجوزات."],
 brand_records:["لا سجلات براند","سجل المستندات والعروض والشكاوى والأهداف وتواريخ الانتهاء."],
 automation_rules:["لا قواعد أتمتة","أنشئ قاعدة داخلية، وn8n يظل محاكاة حتى قرار الربط."],
 client_photos:["لا صور مسجلة","أضف رابط الصورة وحالة موافقة العميل قبل أي نشر."],
 invoices:["لا فواتير","ابدأ بيعًا سريعًا من الكتالوج وسيتم ملء الخدمة والسعر."],
 shift_closings:["لا إقفالات وردية","اقفل الوردية بمقارنة المعدود بالمتوقع."],
 reorder_requests:["لا طلبات إعادة طلب","ستظهر هنا الأصناف الناقصة أو أنشئ طلبًا يدويًا."],
 staff_schedules:["لا جداول","أضف ورديات الموظفين وسيتم كشف التعارض."]};
function guidedEmpty(table){const [t,n]=emptyGuide[table]||["لا سجلات بعد","ابدأ بإضافة أول سجل."];return `<div class="empty guided"><div class="empty-icon">✦</div><h3>${t}</h3><p>${n}</p><button class="primary" data-add="${table}">＋ إضافة الآن</button></div>`;}

function render(){
  setHeader();
  const views={dashboard,clients:()=>records("clients"),booking_requests:()=>records("booking_requests"),bookings:bookingsView,catalog:catalogView,branches:branchView,
    ads:()=>records("ads"),finance,operations,content:contentView,inventory:inventoryView,
    staff:staffView,photos:()=>records("client_photos"),reminders:remindersView,reports,brand:()=>records("brand_records"),automation,setup,help,settings,more};
  (views[current]||dashboard)();
}
function hero(title,text){ return `<section class="hero"><h3>${title}</h3><p>${text}</p></section>`; }
function metric(label,value,note=""){ return `<article class="card"><div class="metric-label">${label}</div><div class="metric">${value}</div><p class="muted">${note}</p></article>`; }
function dashboard(){
  const t=totals(), td=today();
  const todays=state.bookings.filter(x=>x.booking_date===td).sort((a,b)=>String(a.booking_time||"").localeCompare(String(b.booking_time||"")));
  const followups=state.clients.filter(x=>x.follow_up&&x.follow_up<=td&&!["حجز","تمت الخدمة"].includes(x.status));
  const openRequests=state.booking_requests.filter(x=>!["تحول لحجز","ملغي"].includes(x.status));
  const unpaid=state.bookings.filter(x=>x.status!=="ملغي"&&Number(x.amount||0)>Number(x.paid||0));
  const alerts=todayAlerts();
  $("#content").innerHTML=`
  <section class="exec-hero"><div><p class="eyebrow light">${new Date().toLocaleDateString("ar-EG",{weekday:"long",day:"numeric",month:"long",year:"numeric"})}</p>
  <h3>صباح التشغيل يا طارق</h3><p>${todays.length} حجز اليوم • ${followups.length} متابعة مستحقة • ${openRequests.length} طلب حجز مفتوح</p></div>
  <div class="hero-actions"><button class="gold-btn" data-add="bookings">＋ حجز</button><button class="outline-light" data-add="clients">＋ عميل</button><button class="outline-light" data-add="invoices">بيع سريع</button></div></section>
  <div class="grid cards kpi-grid">
    ${metric("حجوزات اليوم",todays.length,`${todays.filter(x=>x.status==="تمت الخدمة").length} منجزة`)}
    ${metric("متابعات مستحقة",followups.length,"رد اليوم قبل ما تبرد")}
    ${metric("مبالغ متبقية",money(unpaid.reduce((a,x)=>a+Number(x.amount||0)-Number(x.paid||0),0)),`${unpaid.length} حجز غير مكتمل الدفع`)}
    ${metric("الصافي المسجل",money(t.profit),`إيراد ${money(t.revenue)} • إعلان ${money(t.adSpend)}`)}
  </div>
  <div class="grid two dashboard-grid">
    <article class="card"><div class="card-head"><h3>📅 جدول اليوم</h3><button class="ghost small" data-go="bookings">التقويم</button></div>
      ${todays.length?`<div class="timeline">${todays.slice(0,7).map(x=>`<button class="timeline-row" data-go="bookings"><time>${esc(x.booking_time||"—")}</time><span><strong>${esc(x.client_name)}</strong><small>${esc(x.service||"")} • ${esc(branchName(x.branch))}</small></span><em>${esc(x.status||"مؤكد")}</em></button>`).join("")}</div>`:`<div class="mini-empty">لا حجوزات اليوم.<button class="primary small" data-add="bookings">إضافة حجز</button></div>`}
    </article>
    <article class="card"><div class="card-head"><h3>🎯 أهم 3 قرارات</h3><button class="ghost small" data-go="reports">التقارير</button></div><ol class="decision-list">${decisions().map(x=>`<li>${esc(x)}</li>`).join("")}</ol>
      <div class="funnel"><span>محادثات الأساس <b>${baseline.conversations.toLocaleString("ar-EG")}</b></span><span>عملاء مسجلون <b>${state.clients.length}</b></span><span>حجوزات <b>${state.bookings.length}</b></span><span>منجزة <b>${state.bookings.filter(x=>x.status==="تمت الخدمة").length}</b></span></div>
    </article>
  </div>
  <article class="card alerts-card"><div class="card-head"><h3>🔔 يحتاج انتباهك</h3><span class="tag">${alerts.length} تنبيه</span></div>
  ${alerts.length?`<div class="list">${alerts.slice(0,8).map(a=>`<button class="row alert-row" data-go="${a.go}"><div><h4>${esc(a.title)}</h4><p>${esc(a.note)}</p></div><span class="tag">${esc(a.tag)}</span></button>`).join("")}</div>`:'<p class="muted">لا تنبيهات مستحقة من البيانات المدخلة.</p>'}</article>
  <div class="quick-grid action-grid">
    <button class="card" data-add="clients">👥<strong>عميل</strong><small>استفسار جديد</small></button>
    <button class="card" data-add="booking_requests">📝<strong>طلب حجز</strong><small>قبل التأكيد</small></button>
    <button class="card" data-go="catalog">💈<strong>الكتالوج</strong><small>بيع وحجز بالسعر</small></button>
    <button class="card" data-go="operations">🧾<strong>نقطة البيع</strong><small>فاتورة وإقفال</small></button>
    <button class="card" data-go="content">🎬<strong>المحتوى</strong><small>خطة ونشر</small></button>
    <button class="card" data-go="reports">📊<strong>التقارير</strong><small>طباعة وتصدير</small></button>
  </div>
  <p class="baseline-note">خط الأساس قبل النظام: ${baseline.views.toLocaleString("ar-EG")} مشاهدة و${baseline.conversations.toLocaleString("ar-EG")} محادثة في 30 يومًا.</p>`;
  bindAdds(); $$("[data-go]").forEach(b=>b.onclick=()=>navigate(b.dataset.go));
}
function todayAlerts(){
  const out=[], t=today();
  state.bookings.filter(x=>x.booking_date===t && !["ملغي","تمت الخدمة"].includes(x.status)).slice(0,5)
    .forEach(x=>out.push({title:`حجز اليوم: ${x.client_name||""}`,note:`${x.service||""} • ${x.booking_time||""} • ${branchName(x.branch)}`,tag:"حجز",go:"bookings"}));
  state.clients.filter(x=>x.follow_up && x.follow_up<=t && !["حجز","تمت الخدمة"].includes(x.status)).slice(0,5)
    .forEach(x=>out.push({title:`متابعة مستحقة: ${x.name||""}`,note:`${x.service||""} • ${x.phone||""}`,tag:"متابعة",go:"clients"}));
  state.reminders.filter(x=>x.status==="مفتوح" && (!x.due_date || x.due_date<=t)).slice(0,5)
    .forEach(x=>out.push({title:x.title||"تذكير",note:`${x.client_name||""} • ${x.due_date||""}`,tag:x.priority||"تذكير",go:"reminders"}));
  state.inventory.filter(x=>Number(x.quantity||0)<=Number(x.alert_at||0)).slice(0,5)
    .forEach(x=>out.push({title:`مخزون منخفض: ${x.name||""}`,note:`المتبقي ${x.quantity||0} ${x.unit||""} • ${branchName(x.branch)}`,tag:"مخزون",go:"inventory"}));
  state.brand_records.filter(x=>x.expiry_date && x.expiry_date>=t && x.expiry_date<=new Date(Date.now()+30*864e5).toISOString().slice(0,10)).slice(0,5)
    .forEach(x=>out.push({title:`ينتهي قريبًا: ${x.title||""}`,note:`تاريخ الانتهاء ${x.expiry_date}`,tag:"براند",go:"brand"}));
  return out;
}
function summaryFor(table,row){
  if(table==="clients") return [row.name,`${row.service||"خدمة غير محددة"} • ${branchName(row.branch)} • ${row.status||"استفسار"}`,row.phone||""];
  if(table==="bookings") return [row.client_name,`${row.service||""} • ${branchName(row.branch)} • ${row.booking_date||""} ${row.booking_time||""} • ${row.status||""}`,`${money(row.paid)} / ${money(row.amount)}`];
  if(table==="ads") return [row.name,`${row.service||""} • ${branchName(row.branch)} • ${row.conversations||0} محادثة • ${row.bookings_count||0} حجز`,money(row.spend)];
  if(table==="finance") return [row.title,`${row.kind||""} • ${row.category||""} • ${branchName(row.branch)} • ${row.entry_date||""}`,money(row.amount)];
  if(table==="content") return [row.title,`${row.service||""} • ${row.platform||""} • ${row.status||""} • ${row.views||0} مشاهدة`,row.publish_date||""];
  if(table==="inventory") return [row.name,`${branchName(row.branch)} • حد التنبيه ${row.alert_at||0}`,`${row.quantity||0} ${row.unit||""}`];
  if(table==="staff") return [row.name,`${row.role||""} • ${branchName(row.branch)} • ${row.active||"نعم"}`,row.phone||""];
  if(table==="booking_requests") return [row.client_name,`${row.service||""} • ${branchName(row.branch)} • ${row.requested_date||""} ${row.requested_time||""} • ${row.status||""}`,money(row.deposit)];
  if(table==="invoices") return [row.invoice_no||row.client_name,`${row.client_name||""} • ${row.service||""} • ${branchName(row.branch)} • ${row.status||""}`,`${money(row.paid)} / ${money(row.total)}`];
  if(table==="shift_closings") return [`إقفال ${row.shift||"وردية"}`,`${branchName(row.branch)} • ${row.closing_date||""} • ${row.status||""}`,money(Number(row.counted_cash||0)+Number(row.counted_transfer||0)-Number(row.expected_cash||0)-Number(row.expected_transfer||0))];
  if(table==="reorder_requests") return [row.item_name,`${branchName(row.branch)} • ${row.supplier||"بدون مورد"} • ${row.status||""}`,`${row.quantity_needed||0}`];
  if(table==="staff_schedules") return [row.staff_name,`${branchName(row.branch)} • ${row.schedule_date||""} ${row.start_time||""}-${row.end_time||""} • ${row.shift_type||""}`,""];
  if(table==="client_photos") return [row.client_name,`${row.service||""} • ${row.photo_type||""} • ${row.consent_status||""} • ${row.publish_status||""}`,""];
  if(table==="reminders") return [row.title,`${row.client_name||""} • ${row.service||""} • ${row.due_date||""} • ${row.priority||""} • ${row.status||""}`,row.phone||""];
  if(table==="brand_records") return [row.title,`${row.record_type||""} • ${branchName(row.branch)} • ${row.status||""} • انتهاء ${row.expiry_date||"-"}`,money(row.amount)];
  if(table==="automation_rules") return [row.name,`${row.trigger_event||""} ← ${row.action_type||""} • مفعلة: ${row.active||"نعم"}`,""];
  return [row.name||row.title||row.client_name||"سجل","",""];
}
function rowActions(table,row){
  const phone=row.phone||"";
  let extra="";
  if(phone) extra+=`<a class="ghost small action-link" href="tel:${esc(phone)}">اتصال</a><a class="ghost small action-link" target="_blank" rel="noopener" href="${waLink(phone)}">واتساب</a>`;
  if(table==="clients") extra+=`<button class="ghost small" data-client-booking="${row.id}">حجز له</button>`;
  if(table==="booking_requests"&&row.status!=="تحول لحجز") extra+=`<button class="primary small" data-convert-request="${row.id}">تحويل لحجز</button>`;
  if(table==="bookings"&&row.status!=="تمت الخدمة") extra+=`<button class="ghost small" data-complete-booking="${row.id}">تمت الخدمة</button>`;
  if(table==="invoices") extra+=`<button class="ghost small" data-print-invoice="${row.id}">طباعة</button>`;
  if(table==="reminders"&&row.status==="مفتوح") extra+=`<button class="ghost small" data-done-reminder="${row.id}">تم</button>`;
  if(table==="client_photos"&&row.photo_url) extra+=`<a class="ghost small action-link" target="_blank" rel="noopener" href="${esc(row.photo_url)}">فتح الصورة</a>`;
  return extra;
}
function records(table,opts={}){
  if(table==="finance"&&!canFinance()){$("#content").innerHTML=hero("المالية والربح","هذه الشاشة للمالك والمدير فقط.")+`<div class="empty guided"><h3>صلاحية محدودة</h3><p>اطلب من المالك أو المدير مراجعة المالية.</p></div>`;return;}
  const label=opts.label||(sections.find(x=>x[0]===table)||[])[2]||table;
  const rowsAll=state[table]||[];
  const statuses=[...new Set(rowsAll.map(r=>r.status).filter(Boolean))];
  const hasBranch=rowsAll.some(r=>r.branch)||fields[table].some(f=>f[0]==="branch");
  ui.filters[table]={q:"",status:"",branch:"",period:"all",sort:"new",...(ui.filters[table]||{})};
  const f=ui.filters[table];
  $("#content").innerHTML=(opts.before||"")+(opts.noHero?"":hero(label,opts.subtitle||"بحث وفلاتر وإجراءات مباشرة، والبيانات الفعلية فقط."))
   +`<section class="workbar"><div class="workbar-main"><strong id="recordCount"></strong><span>${rowsAll.length} سجل إجمالًا</span></div>
     <div class="workbar-actions"><button class="ghost" id="exportRows">تصدير CSV</button><button class="primary" data-add="${table}">＋ إضافة</button></div>
     <div class="filter-grid"><input id="search" type="search" placeholder="ابحث بالاسم أو الخدمة أو الرقم…" value="${esc(f.q)}">
     ${statuses.length?`<select id="statusFilter"><option value="">كل الحالات</option>${statuses.map(x=>`<option ${f.status===x?"selected":""}>${esc(x)}</option>`).join("")}</select>`:""}
     ${hasBranch?`<select id="branchFilter"><option value="">كل الفروع</option>${branches.map(b=>`<option value="${b.id}" ${f.branch===b.id?"selected":""}>${b.name}</option>`).join("")}</select>`:""}
     <select id="periodFilter"><option value="all">كل التواريخ</option><option value="today">اليوم</option><option value="week">آخر 7 أيام</option><option value="month">آخر 30 يومًا</option><option value="upcoming">القادم</option></select>
     <select id="sortFilter"><option value="new">الأحدث</option><option value="old">الأقدم</option><option value="date">حسب الموعد</option><option value="amount">الأعلى مبلغًا</option></select></div></section>
   <div id="recordList" class="list"></div>`;
  $("#periodFilter").value=f.period; $("#sortFilter").value=f.sort;
  let visible=[];
  const inPeriod=r=>{const d=dateOf(r);if(f.period==="all")return true;if(!d)return false;const diff=(new Date(today())-new Date(d))/864e5;return f.period==="today"?d===today():f.period==="week"?diff>=0&&diff<7:f.period==="month"?diff>=0&&diff<30:d>=today();};
  const draw=()=>{
    f.q=$("#search").value.trim().toLowerCase(); f.status=$("#statusFilter")?.value||""; f.branch=$("#branchFilter")?.value||""; f.period=$("#periodFilter").value; f.sort=$("#sortFilter").value;
    visible=rowsAll.filter(r=>(!f.q||JSON.stringify(r).toLowerCase().includes(f.q))&&(!f.status||r.status===f.status)&&(!f.branch||r.branch===f.branch)&&inPeriod(r));
    visible.sort((a,b)=>f.sort==="old"?String(a.created_at||"").localeCompare(String(b.created_at||"")):f.sort==="date"?String(dateOf(a)).localeCompare(String(dateOf(b))):f.sort==="amount"?Number(b.amount||b.total||b.spend||0)-Number(a.amount||a.total||a.spend||0):String(b.created_at||dateOf(b)).localeCompare(String(a.created_at||dateOf(a))));
    $("#recordCount").textContent=`عرض ${visible.length}`;
    $("#recordList").innerHTML=visible.length?visible.map(row=>{const [title,sub,side]=summaryFor(table,row);return `<article class="row record-card"><div class="record-main"><div class="record-title"><h4>${esc(title||"سجل")}</h4>${row.status?`<span class="status-pill">${esc(row.status)}</span>`:""}</div><p>${esc(sub)}</p>${row.notes?`<p class="note-line">${esc(row.notes)}</p>`:""}<small>${fmtDate(dateOf(row))}</small></div>
      <div class="record-side"><div class="price">${esc(side)}</div><div class="row-actions">${rowActions(table,row)}
      ${canWrite()?`<button class="ghost small" data-edit="${row.id}">تعديل</button>`:""}${canDelete()?`<button class="ghost small danger" data-delete="${row.id}">حذف</button>`:""}</div></div></article>`;}).join("")
      :(rowsAll.length?`<div class="empty guided"><h3>لا نتائج بهذه الفلاتر</h3><p>جرّب توسيع الفترة أو مسح البحث.</p><button class="ghost" id="clearFilters">مسح الفلاتر</button></div>`:guidedEmpty(table));
    bindAdds();
    const clear=$("#clearFilters"); if(clear)clear.onclick=()=>{ui.filters[table]={q:"",status:"",branch:"",period:"all",sort:"new"};records(table,opts);};
    $$("[data-edit]").forEach(b=>b.onclick=()=>openRecord(table,rowsAll.find(x=>x.id===b.dataset.edit)));
    $$("[data-delete]").forEach(b=>b.onclick=()=>deleteRecord(table,b.dataset.delete));
    $$("[data-client-booking]").forEach(b=>b.onclick=()=>{const r=rowsAll.find(x=>x.id===b.dataset.clientBooking);openRecord("bookings",null,{client_name:r.name,phone:r.phone,service:r.service,branch:r.branch});});
    $$("[data-convert-request]").forEach(b=>b.onclick=()=>{const r=rowsAll.find(x=>x.id===b.dataset.convertRequest);openRecord("bookings",null,{client_name:r.client_name,phone:r.phone,service:r.service,branch:r.branch,booking_date:r.requested_date,booking_time:r.requested_time,paid:r.deposit,status:"مؤكد",notes:r.notes});});
    $$("[data-complete-booking]").forEach(b=>b.onclick=()=>{const r=rowsAll.find(x=>x.id===b.dataset.completeBooking);saveRow(table,r,{status:"تمت الخدمة",paid:Number(r.amount||r.paid||0)},"تم إنجاز الحجز وتسجيل المدفوع");});
    $$("[data-print-invoice]").forEach(b=>b.onclick=()=>printInvoice(rowsAll.find(x=>x.id===b.dataset.printInvoice)));
    $$("[data-done-reminder]").forEach(b=>b.onclick=()=>saveRow(table,rowsAll.find(x=>x.id===b.dataset.doneReminder),{status:"تم"},"تم إغلاق التذكير"));
  };
  ["search","statusFilter","branchFilter","periodFilter","sortFilter"].forEach(id=>{const el=document.getElementById(id);if(el)el.oninput=draw;});
  $("#exportRows").onclick=()=>{if(!visible.length)return toast("لا سجلات للتصدير");download(`motasem-${table}-${today()}.csv`,csvOf(visible),"text/csv;charset=utf-8");};
  bindAdds(); draw();
}
function bookingsView(){
  const cursor=ui.calendarCursor, y=cursor.getFullYear(), m=cursor.getMonth();
  const first=new Date(y,m,1), startDay=(first.getDay()+6)%7, days=new Date(y,m+1,0).getDate();
  const byDate={}; state.bookings.forEach(b=>{(byDate[b.booking_date]??=[]).push(b);});
  const cells=[...Array(startDay).fill(null),...Array.from({length:days},(_,i)=>i+1)];
  const selected=(byDate[ui.selectedDate]||[]).sort((a,b)=>String(a.booking_time||"").localeCompare(String(b.booking_time||"")));
  $("#content").innerHTML=hero("تقويم الحجوزات","اضغط أي يوم لعرض مواعيده أو إضافة حجز فيه، وبدّل للقائمة للفلاتر والتصدير.")
   +`<div class="segmented"><button class="active">📅 تقويم</button><button id="bookingListMode">☰ قائمة وفلاتر</button><button class="primary" data-add="bookings">＋ حجز</button></div>
   <section class="card calendar-card"><div class="calendar-head"><button class="icon-btn" id="prevMonth" aria-label="الشهر السابق">›</button><h3>${cursor.toLocaleDateString("ar-EG",{month:"long",year:"numeric"})}</h3><button class="icon-btn" id="nextMonth" aria-label="الشهر التالي">‹</button></div>
   <div class="calendar-week">${["الاثنين","الثلاثاء","الأربعاء","الخميس","الجمعة","السبت","الأحد"].map(d=>`<span>${d}</span>`).join("")}</div>
   <div class="calendar-grid">${cells.map(d=>{if(!d)return"<span></span>";const iso=`${y}-${String(m+1).padStart(2,"0")}-${String(d).padStart(2,"0")}`;const list=byDate[iso]||[];return `<button class="calendar-day ${iso===today()?"today":""} ${iso===ui.selectedDate?"selected":""}" data-date="${iso}"><b>${d}</b>${list.length?`<small>${list.length} حجز</small><i>${list.slice(0,2).map(x=>esc(x.booking_time||x.client_name||"")).join(" • ")}</i>`:""}</button>`;}).join("")}</div></section>
   <section class="card day-panel"><div class="card-head"><h3>${fmtDate(ui.selectedDate)} — ${selected.length} حجز</h3><button class="primary small" id="addSelectedDay">＋ حجز في اليوم</button></div>
   ${selected.length?`<div class="timeline">${selected.map(x=>`<article class="timeline-row static"><time>${esc(x.booking_time||"—")}</time><span><strong>${esc(x.client_name)}</strong><small>${esc(x.service||"")} • ${esc(branchName(x.branch))} • ${money(x.paid)} / ${money(x.amount)}</small></span><em>${esc(x.status||"مؤكد")}</em></article>`).join("")}</div>`:'<p class="muted">لا حجوزات في هذا اليوم.</p>'}</section>`;
  bindAdds();
  $("#bookingListMode").onclick=()=>{ui.bookingMode="list";records("bookings",{label:"الحجوزات",subtitle:"قائمة قابلة للبحث والفلترة والتصدير."});};
  $("#prevMonth").onclick=()=>{ui.calendarCursor=new Date(y,m-1,1);bookingsView();};
  $("#nextMonth").onclick=()=>{ui.calendarCursor=new Date(y,m+1,1);bookingsView();};
  $$("[data-date]").forEach(b=>b.onclick=()=>{ui.selectedDate=b.dataset.date;bookingsView();});
  $("#addSelectedDay").onclick=()=>openRecord("bookings",null,{booking_date:ui.selectedDate});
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
    $("#catList").innerHTML=rows.length?rows.map(x=>`<article class="row record-card"><div><span class="tag">${esc(x.category)}</span><h4>${esc(x.name)}</h4>
      <p>${x.branch==="mohandessin"?"فرعا المهندسين":branchName(x.branch)}${x.note?` • ${esc(x.note)}`:""}</p></div>
      <div class="record-side"><div class="price">${money(x.price)}</div><div class="row-actions"><button class="primary small" data-cat-book="${x.id}">حجز</button><button class="ghost small" data-cat-sale="${x.id}">بيع</button><button class="ghost small" data-cat-client="${x.id}">عميل</button></div></div></article>`).join(""):'<div class="empty guided"><h3>لا خدمة مطابقة</h3><p>غيّر البحث أو القسم أو الفرع.</p></div>';
    const branchFor=x=>x.branch==="nasr"?"nasr":x.branch==="mohandessin"?"tersana":"tersana";
    $$("[data-cat-book]").forEach(b=>b.onclick=()=>{const x=catalog.find(i=>i.id===b.dataset.catBook);openRecord("bookings",null,{service:x.name,branch:branchFor(x),amount:x.price,booking_date:today()});});
    $$("[data-cat-sale]").forEach(b=>b.onclick=()=>{const x=catalog.find(i=>i.id===b.dataset.catSale);openRecord("invoices",null,{service:x.name,branch:branchFor(x),subtotal:x.price,total:x.price,paid:x.price,status:"مدفوعة"});});
    $$("[data-cat-client]").forEach(b=>b.onclick=()=>{const x=catalog.find(i=>i.id===b.dataset.catClient);openRecord("clients",null,{service:x.name,branch:branchFor(x),status:"استفسار",follow_up:today()});});
  };
  ["catSearch","catFilter","branchFilter"].forEach(id=>$("#"+id).oninput=draw); draw();
}
function branchView(){
  $("#content").innerHTML=hero("الفروع الثلاثة","الساونا والجاكوزي في فرعي المهندسين فقط.")
   +`<div class="grid two">${branches.map(b=>`<article class="card"><h3>${esc(b.name)}</h3><p>${esc(b.address)}</p>
   <p><strong>الهاتف:</strong> <span dir="ltr">${esc(b.phone)}</span></p><p><span class="tag">${esc(b.facilities)}</span></p><div class="row-actions"><a class="ghost small action-link" href="tel:${b.phone}">اتصال</a><a class="ghost small action-link" target="_blank" rel="noopener" href="${waLink(b.phone)}">واتساب</a><a class="ghost small action-link" target="_blank" rel="noopener" href="https://www.google.com/maps/search/?api=1&query=${encodeURIComponent("معتصم صالون "+b.address)}">الاتجاهات</a><button class="primary small" data-branch-booking="${b.id}">حجز هنا</button></div></article>`).join("")}</div>
   <h3 style="margin:22px 0 10px">الأرقام الرسمية وخط أساس الصفحات</h3><div class="grid two">
   <article class="card"><h3>واتساب كل خدمة</h3><p>الصالون: <span dir="ltr">01037869494</span><br>الشبكية: <span dir="ltr">01142888936</span><br>SMP: <span dir="ltr">01126192929</span></p><p class="muted">رقم واحد لكل خدمة حتى لا يتلخبط العميل.</p></article>
   <article class="card"><h3>آخر 30 يومًا قبل النظام</h3><p>الصالون: 67,391 مشاهدة و382 محادثة و983 متابعًا.<br>الشبكية: 84,596 مشاهدة و412 محادثة و17,445 متابعًا.<br>SMP: 43,803 مشاهدة و282 محادثة و2,030 متابعًا.</p><p><strong>الإجمالي: 195,790 مشاهدة و1,076 محادثة.</strong></p></article>
   <article class="card"><h3>أسماء الصفحات المعتمدة</h3><p>معتصم | تركيب الشبكية الفرنسية للرجال<br>معتصم صالون- Moatasim salon<br>معتصم SMP | صبغ مجهري لفروة الرأس<br>إنستجرام وتيك توك: حساب واحد للخدمات الثلاث بتنظيم واضح.</p></article>
   <article class="card"><h3>قواعد لا تتغير</h3><p>لا وعود «علاج الصلع» أو «حل نهائي» أو «للأبد». المحتوى القديم لا يتغير. سعر السيرفيس الداخلي لا يظهر في المحتوى. الإعلانات مؤجلة حتى قرار صريح.</p></article></div>`;
  $$("[data-branch-booking]").forEach(b=>b.onclick=()=>openRecord("bookings",null,{branch:b.dataset.branchBooking,booking_date:today()}));
}
function finance(){
  if(!canFinance()) return records("finance");
  const t=totals();
  records("finance",{label:"المالية والربح",subtitle:"قيود قابلة للبحث والفلترة والتصدير، والصافي من البيانات الفعلية فقط.",before:`<div class="grid cards" style="margin-bottom:14px">${metric("الإيراد",money(t.revenue))}${metric("المصروفات",money(t.expenses))}${metric("الإعلانات",money(t.adSpend))}${metric("الصافي",money(t.profit))}</div>`});
}
function reports(){
  const t=totals(), period=ui.reportPeriod;
  const days=period==="today"?0:period==="week"?6:period==="month"?29:99999;
  const within=r=>{const d=dateOf(r);return period==="all"||(d&&(new Date(today())-new Date(d))/864e5>=0&&(new Date(today())-new Date(d))/864e5<=days);};
  const bks=state.bookings.filter(within), fins=state.finance.filter(within), ads=state.ads.filter(within);
  const revenue=fins.filter(x=>x.kind==="إيراد").reduce((a,x)=>a+Number(x.amount||0),0)+bks.filter(x=>x.status==="تمت الخدمة").reduce((a,x)=>a+Number(x.paid||0),0);
  const expenses=fins.filter(x=>x.kind==="مصروف").reduce((a,x)=>a+Number(x.amount||0),0), adSpend=ads.reduce((a,x)=>a+Number(x.spend||0),0);
  const label={today:"اليوم",week:"آخر 7 أيام",month:"آخر 30 يومًا",all:"كل الفترة"}[period];
  const text=`تقرير معتصم الداخلي — ${label}\nالحجوزات: ${bks.length} (${bks.filter(x=>x.status==="تمت الخدمة").length} منجزة)\nالإيراد المسجل: ${money(revenue)}\nالمصروفات: ${money(expenses)}\nصرف الإعلانات: ${money(adSpend)}\nالصافي التقديري: ${money(revenue-expenses-adSpend)}\nخط الأساس: ${baseline.views.toLocaleString("ar-EG")} مشاهدة و${baseline.conversations.toLocaleString("ar-EG")} محادثة (${baseline.label})`;
  const byBranch=branches.map(b=>{const rev=bks.filter(x=>x.branch===b.id&&x.status==="تمت الخدمة").reduce((a,x)=>a+Number(x.paid||0),0)+fins.filter(x=>x.branch===b.id&&x.kind==="إيراد").reduce((a,x)=>a+Number(x.amount||0),0);const exp=fins.filter(x=>x.branch===b.id&&x.kind==="مصروف").reduce((a,x)=>a+Number(x.amount||0),0)+ads.filter(x=>x.branch===b.id).reduce((a,x)=>a+Number(x.spend||0),0);return [b.name,rev,exp,rev-exp];});
  const day=new Date().getDate(), mdays=new Date(new Date().getFullYear(),new Date().getMonth()+1,0).getDate(), forecast=day?Math.round(t.revenue/day*mdays):0;
  const conv=ads.reduce((a,x)=>a+Number(x.conversations||0),0);
  $("#content").innerHTML=hero("التقارير والمقارنات","اختر الفترة، راجع الفروع والمخاطر، ثم انسخ أو اطبع أو صدّر.")
   +`<div class="segmented">${[["today","اليوم"],["week","7 أيام"],["month","30 يومًا"],["all","الكل"]].map(([v,l])=>`<button data-period="${v}" class="${period===v?"active":""}">${l}</button>`).join("")}</div>
   <div class="grid cards">${metric("إيراد الفترة",money(revenue),label)}${metric("صافي الفترة",money(revenue-expenses-adSpend),"بعد المصروف والإعلان")}${metric("حجوزات الفترة",bks.length,`${bks.filter(x=>x.status==="تمت الخدمة").length} منجزة`)}${metric("تكلفة المحادثة",conv?money(adSpend/conv):"لا بيانات",`${conv} محادثة من الحملات`)}</div>
   <div class="grid two" style="margin-top:14px"><article class="card"><h3>مقارنة الفروع — ${label}</h3><div class="table-wrap"><table><tr><th>الفرع</th><th>إيراد</th><th>مصروف وإعلان</th><th>صافي</th></tr>${byBranch.map(r=>`<tr><td>${esc(r[0])}</td><td>${money(r[1])}</td><td>${money(r[2])}</td><td>${money(r[3])}</td></tr>`).join("")}</table></div></article>
   <article class="card"><h3>تنبيهات الخطر وأهم القرارات</h3><ul>${decisions().map(x=>`<li>${esc(x)}</li>`).join("")}</ul><p class="muted">توقع إيراد نهاية الشهر: <strong>${money(forecast)}</strong> — تقدير من معدل الإدخال الحالي وليس وعدًا.</p></article></div>
   <article class="card" style="margin-top:14px"><h3>ملخص جاهز للإرسال</h3><textarea id="reportText" readonly>${esc(text)}</textarea>
   <div class="toolbar" style="margin-top:12px"><button class="primary" id="copyReport">نسخ التقرير</button><button class="ghost" id="printReport">طباعة التقرير</button>
   <button class="ghost" id="exportCsv">تصدير حجوزات CSV</button><button class="ghost" id="exportJson">نسخة احتياطية JSON</button></div></article>`;
  $$("[data-period]").forEach(b=>b.onclick=()=>{ui.reportPeriod=b.dataset.period;reports();});
  $("#copyReport").onclick=async()=>{await navigator.clipboard.writeText(text);toast("تم نسخ التقرير");};
  $("#printReport").onclick=()=>printDoc(`تقرير التشغيل — ${label}`,`<pre style="white-space:pre-wrap;font:inherit">${esc(text)}</pre><table><tr><th>الفرع</th><th>إيراد</th><th>مصروف وإعلان</th><th>صافي</th></tr>${byBranch.map(r=>`<tr><td>${esc(r[0])}</td><td>${money(r[1])}</td><td>${money(r[2])}</td><td>${money(r[3])}</td></tr>`).join("")}</table>`);
  $("#exportCsv").onclick=()=>bks.length?download(`motasem-bookings-${today()}.csv`,csvOf(bks),"text/csv;charset=utf-8"):toast("لا حجوزات في الفترة");
  $("#exportJson").onclick=exportBackup;
}
function settings(){
  $("#content").innerHTML=hero("الإعدادات والصلاحيات","المالك يدير كل شيء، المدير يدير التشغيل والمالية، والموظف يسجل ويتابع دون حذف أو مالية.")
   +`<div class="grid two">
    <article class="card"><h3>حالة النظام</h3><p>${demo?"وضع تجريبي محلي على هذا الجهاز.":"مرتبط بـ Supabase."}</p>
    <p class="muted">${window.__missingTables?.length?"جداول جديدة لم تُنشأ بعد في Supabase: "+esc(window.__missingTables.join("، "))+" — شغّل أحدث schema.sql.":"كل جداول النظام موجودة في Supabase."}</p><p class="muted">الصلاحية الحالية: ${demo?"مالك تجريبي":esc(profile?.role||"غير محددة")}</p></article>
    <article class="card"><h3>الربط الحي</h3><p>املأ config.js بمفاتيح Supabase، وشغّل supabase/schema.sql، ثم أنشئ حسابات المالك والمدير والموظفين واربط كل حساب بصف في profiles.</p></article>
    <article class="card"><h3>الصلاحيات</h3><table><tr><th>الدور</th><th>المتاح</th></tr>
    <tr><td>مالك</td><td>كل شيء</td></tr><tr><td>مدير</td><td>تشغيل ومالية وتقارير</td></tr><tr><td>موظف</td><td>تسجيل ومتابعة يومية</td></tr></table></article>
    <article class="card"><h3>بيانات الأساس</h3><p>${baseline.views.toLocaleString("ar-EG")} مشاهدة و${baseline.conversations.toLocaleString("ar-EG")} محادثة في ${baseline.label}.</p></article>
    <article class="card"><h3>نسخ احتياطي وتصدير</h3><p class="muted">نزّل نسخة JSON كاملة أو اطبع ملخص النظام. آخر مزامنة: ${lastSync?lastSync.toLocaleString("ar-EG"):"غير متاحة"}.</p><div class="row-actions"><button class="primary small" id="backupBtn">تنزيل نسخة احتياطية</button><button class="ghost small" id="printSettings">طباعة ملخص</button><button class="ghost small" id="installSettings">تثبيت التطبيق</button></div></article>
   </div>`;
  $("#backupBtn").onclick=exportBackup;
  $("#printSettings").onclick=()=>printDoc("ملخص نظام إدارة معتصم",`<p>الأقسام: ${sections.length}</p><p>الكتالوج: ${catalog.length} خدمة وباقة</p><p>العملاء: ${state.clients.length} • الحجوزات: ${state.bookings.length} • الفواتير: ${state.invoices.length}</p>`);
  $("#installSettings").onclick=()=>doInstall();
}
function decisions(){
  const out=[];
  const follow=state.clients.filter(x=>x.follow_up&&x.follow_up<=today()&&!["حجز","تمت الخدمة"].includes(x.status)).length;
  if(follow) out.push(`متابعة ${follow} عميل مستحق الرد اليوم`);
  const unpaid=state.bookings.filter(x=>Number(x.amount||0)>Number(x.paid||0)&&x.status!=="ملغي").length;
  if(unpaid) out.push(`تحصيل أو تأكيد ${unpaid} حجز به مبلغ متبقٍ`);
  const low=state.inventory.filter(x=>Number(x.quantity||0)<=Number(x.alert_at||0)).length;
  if(low) out.push(`إعادة طلب ${low} صنف مخزون عند حد التنبيه`);
  const exp=state.brand_records.filter(x=>x.expiry_date&&x.expiry_date<=today()&&x.status!=="مكتمل").length;
  if(exp) out.push(`مراجعة ${exp} مستند أو عرض منتهٍ أو مستحق`);
  const ads=state.ads.filter(x=>x.status==="تعمل"&&Number(x.conversations||0)===0&&Number(x.spend||0)>0).length;
  if(ads) out.push(`مراجعة ${ads} حملة تصرف دون محادثات مسجلة`);
  if(!state.clients.length) out.push("إدخال أول عملاء ومحادثات اليوم لبدء قياس التحويل");
  if(!state.bookings.length) out.push("إدخال حجوزات اليوم وربط كل حجز بمصدره");
  if(!state.staff.length) out.push("إدخال الموظفين وفروعهم عند جاهزية البيانات");
  return out.slice(0,3).length?out.slice(0,3):["لا تنبيهات تشغيلية من البيانات الحالية"];
}
function operations(){
  $("#content").innerHTML=hero("نقطة البيع والفواتير وإقفال الوردية","بيع سريع من الكتالوج، فاتورة برقم ثابت، وإقفال بمعدود ومتوقع وفرق واضح.")
   +`<div class="grid cards">${metric("فواتير",state.invoices.length)}${metric("محصل الفواتير",money(state.invoices.filter(x=>x.status!=="ملغية").reduce((a,x)=>a+Number(x.paid||0),0)))}${metric("إقفالات وردية",state.shift_closings.length)}${metric("طلبات حجز",state.booking_requests.length)}</div>
   <div class="toolbar" style="margin-top:14px"><button class="primary" data-add="invoices">بيع / فاتورة جديدة</button><button class="ghost" data-add="shift_closings">إقفال وردية</button><button class="ghost" data-add="booking_requests">طلب حجز</button></div>
   <div class="grid two"><article class="card"><h3>أحدث الفواتير</h3>${state.invoices.slice(0,8).map(x=>`<div class="invoice-line"><span><strong>${esc(x.invoice_no||"فاتورة")}</strong> — ${esc(x.client_name)}<small>${esc(x.service||"")} • ${money(x.paid)} / ${money(x.total)}</small></span><button class="ghost small" data-print-invoice="${x.id}">طباعة</button></div>`).join("")||'<p class="muted">لا فواتير بعد.</p>'}</article>
   <article class="card"><h3>أحدث إقفالات الوردية</h3>${state.shift_closings.slice(0,8).map(x=>`<p>${esc(branchName(x.branch))} • ${esc(x.closing_date||"")} • فرق ${money(Number(x.counted_cash||0)+Number(x.counted_transfer||0)-Number(x.expected_cash||0)-Number(x.expected_transfer||0))}</p>`).join("")||'<p class="muted">لا إقفالات بعد.</p>'}</article></div>`;
  bindAdds();
  $$("[data-print-invoice]").forEach(b=>b.onclick=()=>printInvoice(state.invoices.find(x=>x.id===b.dataset.printInvoice)));
}
function contentView(){
  records("content");
  $("#content").insertAdjacentHTML("beforeend",`<article class="card" style="margin-top:14px"><h3>نظام المحتوى المعتمد</h3>
  <p><strong>النيش:</strong> شكلك يرجع، من غير ما حد يلاحظ. مستر إسلام معتصم هو وجه الشبكية وSMP والصالون، ومعه شخص من الصالون لليوميات والكوميديا الخفيفة.</p>
  <p><strong>الشبكية:</strong> اختيار الكثافة وخط الشعر والتجربة المجانية والتركيب وأول صيانة. <strong>SMP:</strong> مظهر كثافة لا زراعة، الجلسة الثانية خصم 30% والعناية بعد الجلسة. <strong>الصالون:</strong> عرسان وصحاب العريس وسبا فرعي المهندسين.</p>
  <p><strong>أفكار جاهزة:</strong> ليه الشبكية تبدأ من 4,000؟ جرّب قبل ما تقرر، غلطة الكثافة الزيادة، SMP مش زراعة، أول 3 أيام بعد SMP، اختار باكدج العريس، صحاب العريس، جولة السبا، أسعار الفروع بوضوح، ومحتوى رأس السنة السريع بلقطة واحدة.</p>
  <p class="muted">إنستجرام وتيك توك حساب واحد للخدمات الثلاث بعناوين وهايلايت منفصلة حتى لا يتلخبط العميل. لا سعر سيرفيس داخلي في المحتوى.</p></article>`);
}
function inventoryView(){
  records("inventory");
  $("#content").insertAdjacentHTML("afterbegin",`<div class="toolbar"><button class="ghost" id="makeReorders">إنشاء طلبات إعادة طلب للناقص</button><button class="ghost" data-add="reorder_requests">طلب إعادة طلب يدوي</button></div>`);
  bindAdds();
  $("#makeReorders").onclick=async()=>{
    const low=state.inventory.filter(x=>Number(x.quantity||0)<=Number(x.alert_at||0));
    if(!low.length) return toast("لا أصناف عند حد التنبيه");
    for(const x of low){
      if(state.reorder_requests.some(r=>r.item_name===x.name&&r.branch===x.branch&&!["تم الاستلام","ملغي"].includes(r.status))) continue;
      const row={item_name:x.name,branch:x.branch,quantity_needed:Math.max(1,Number(x.alert_at||0)*2-Number(x.quantity||0)),supplier:x.supplier||null,estimated_cost:0,status:"مطلوب",notes:"تولد من حد تنبيه المخزون"};
      if(demo){state.reorder_requests.unshift({id:uid(),...row});saveLocal();}
      else{const {error}=await supabase.from("reorder_requests").insert(row);if(error)return toast(error.message);}
    }
    if(!demo) await loadRemote(); toast("تم إنشاء طلبات إعادة الطلب"); render();
  };
}
function staffView(){
  records("staff");
  const evalRows=state.staff.map(m=>{
    const bookings=state.bookings.filter(x=>x.staff_name===m.name);
    const revenue=bookings.filter(x=>x.status==="تمت الخدمة").reduce((a,x)=>a+Number(x.paid||0),0);
    const noShow=bookings.filter(x=>x.status==="لم يحضر").length;
    const shifts=state.staff_schedules.filter(x=>x.staff_name===m.name&&x.shift_type==="وردية").length;
    return `<tr><td>${esc(m.name)}</td><td>${esc(branchName(m.branch))}</td><td>${bookings.length}</td><td>${money(revenue)}</td><td>${noShow}</td><td>${shifts}</td><td>${money(revenue*Number(m.commission_rate||0)/100)}</td></tr>`;
  }).join("");
  $("#content").insertAdjacentHTML("beforeend",`<div class="toolbar" style="margin-top:14px"><button class="primary" data-add="staff_schedules">إضافة وردية أو جدول</button></div>
  <article class="card"><h3>تقييم الموظفين من الشغل الفعلي</h3>${state.staff.length?`<table><tr><th>الموظف</th><th>الفرع</th><th>حجوزات</th><th>إيراد منجز</th><th>لم يحضر</th><th>ورديات</th><th>عمولة تقديرية</th></tr>${evalRows}</table>`:'<p class="muted">بيانات الموظفين مؤجلة حتى يرسلها طارق، وستظهر التقييمات هنا من الحجوزات والجداول الفعلية.</p>'}</article>`);
  bindAdds();
}
function remindersView(){
  records("reminders");
  const auto=[
   ...state.clients.filter(x=>x.follow_up&&x.follow_up<=today()&&!["حجز","تمت الخدمة"].includes(x.status)).map(x=>`متابعة ${x.name} — ${x.service||""} — ${x.phone||""}`),
   ...state.bookings.filter(x=>x.booking_date===today()&&x.status==="مؤكد").map(x=>`تأكيد حجز اليوم ${x.client_name} — ${x.service||""} — ${x.phone||""}`)
  ];
  $("#content").insertAdjacentHTML("beforeend",`<article class="card" style="margin-top:14px"><h3>متابعات مولدة من البيانات الحالية</h3>${auto.length?`<ul>${auto.map(x=>`<li>${esc(x)}</li>`).join("")}</ul>`:'<p class="muted">لا متابعات مستحقة من العملاء أو حجوزات اليوم.</p>'}<p class="muted">الإرسال يدوي بواتساب الآن؛ الربط التلقائي مؤجل حتى العرض على صاحب البراند.</p></article>`);
}
function automation(){
  $("#content").innerHTML=hero("الأتمتة وn8n التجريبي","قواعد داخلية ومحاكاة للفهم فقط، دون أي ربط خارجي أو إرسال فعلي الآن.")
   +`<div class="toolbar"><button class="primary" data-add="automation_rules">قاعدة أتمتة جديدة</button><button class="ghost" id="runSim">تشغيل محاكاة n8n</button></div>
   <div class="grid two">
   <article class="card"><h3>تدفقات مقترحة للعرض</h3><ol><li>ليد واتساب جديد ← تسجيل عميل ومهمة متابعة وتنبيه مدير.</li><li>حجز جديد ← تأكيد وتذكير قبل الموعد ومتابعة بعد الخدمة.</li><li>تقرير يومي ← حجوزات وإيراد وصرف وأهم 3 قرارات.</li></ol><p class="tag">تجريبي — لا ربط حقيقي</p></article>
   <article class="card"><h3>نتيجة المحاكاة</h3><div id="simOut"><p class="muted">اضغط تشغيل المحاكاة لعرض الخطوات دون حفظ أو إرسال.</p></div></article></div>
   <h3 style="margin:20px 0 10px">القواعد الداخلية</h3>`;
  const intro=$("#content").innerHTML; records("automation_rules",{before:intro,noHero:true,label:"قواعد الأتمتة"});
  $("#runSim").onclick=()=>{$("#simOut").innerHTML="<ol><li>استلام ليد تجريبي</li><li>إنشاء سجل عميل ومهمة متابعة</li><li>تجهيز رسالة واتساب يدوية</li><li>تنبيه المدير داخل النظام</li></ol><p class='tag'>محاكاة فقط — لم يُرسل شيء</p>";};
  bindAdds();
}
function setup(){
  const items=[
   ["الكتالوج والأسعار والباقات",catalog.length>=84,`${catalog.length} خدمة وباقة`,"catalog"],
   ["الفروع والأرقام الرسمية",true,"3 فروع وأرقام الخدمات","branches"],
   ["ساعات وسعة الفروع",false,"تحتاج تأكيدًا من التشغيل","branches"],
   ["الموظفون والرواتب والعمولات",state.staff.length>0,state.staff.length?`${state.staff.length} موظف`:"مؤجلة بقرار طارق","staff"],
   ["العملاء والحجوزات الحالية",state.clients.length+state.bookings.length>0,`${state.clients.length} عميل و${state.bookings.length} حجز`,"clients"],
   ["الحملات والصرف اليومي",state.ads.length>0,`${state.ads.length} حملة`,"ads"],
   ["المصروفات والخزينة",state.finance.length>0,`${state.finance.length} قيد مالي`,"finance"],
   ["المخزون والموردون",state.inventory.length>0,`${state.inventory.length} صنف`,"inventory"],
   ["الأهداف الشهرية",state.brand_records.some(x=>x.record_type==="هدف شهري"),"تُدخل من إدارة البراند","brand"],
   ["مسؤول واتساب ومواعيد الرد",false,"يحتاج تحديد مسؤول كل رقم","reminders"],
   ["خطة المحتوى",state.content.length>0,`${state.content.length} عنصر محتوى`,"content"],
   ["المستندات وتواريخ الانتهاء",state.brand_records.some(x=>x.record_type==="مستند أو ترخيص"),"تُدخل من إدارة البراند","brand"]
  ];
  const done=items.filter(x=>x[1]).length;
  $("#content").innerHTML=hero("إعداد النظام",`اكتمل ${done} من ${items.length} بنود من البيانات الفعلية.`)
   +`<div class="list">${items.map(([name,ok,note,go])=>`<article class="row"><div><h4>${ok?"✅":"⏳"} ${esc(name)}</h4><p>${esc(note)}</p></div><button class="ghost small" data-go="${go}">فتح</button></article>`).join("")}</div>`;
  $$("[data-go]").forEach(b=>b.onclick=()=>navigate(b.dataset.go));
}
function help(){
  $("#content").innerHTML=hero("المساعدة وبداية التشغيل","روتين بسيط: سجل كل محادثة، حولها لحجز، أكد قبل الموعد، وسجل المدفوع والمصروف في نفس اليوم.")
   +`<div class="grid two">
   <article class="card"><h3>روتين يومي</h3><ol><li>راجع متابعات اليوم وحجوزات اليوم.</li><li>سجل كل عميل جديد ومصدره وخدمته.</li><li>حول طلب الحجز لحجز مؤكد بعربون إن وجد.</li><li>اصدر فاتورة وسجل المدفوع وطريقة الدفع.</li><li>سجل صرف الإعلانات والمصروفات.</li><li>اقفل الوردية وقارن المعدود بالمتوقع.</li></ol></article>
   <article class="card"><h3>شرح الأرقام</h3><p>الأساس 195,790 مشاهدة و1,076 محادثة في 30 يومًا قبل النظام. الصافي = الإيراد المسجل − المصروفات − صرف الإعلانات. التوقع تقدير من معدل الإدخال الحالي وليس وعدًا.</p></article>
   <article class="card"><h3>الصلاحيات</h3><p>المالك: كل شيء. المدير: تشغيل ومالية وتقارير وحذف. الموظف: تسجيل ومتابعة دون مالية أو حذف. الدخول الحالي بحساب Supabase وملف صلاحيات مرتبط.</p></article>
   <article class="card"><h3>حدود واضحة</h3><p>لا ربط واتساب أو دفع إلكتروني أو حجز عام الآن. n8n محاكاة للعرض. أي أرقام تشغيلية تظهر فقط بعد إدخالها فعليًا.</p></article></div>`;
}

function more(){
  const groups=[["التشغيل اليومي",["dashboard","clients","booking_requests","bookings","reminders"]],["البيع والمال",["catalog","operations","finance","ads","reports"]],["المحتوى والبراند",["content","photos","branches","brand","automation"]],["الإدارة",["inventory","staff","setup","help","settings"]]];
  $("#content").innerHTML=hero("كل الأقسام","ابحث أو اختر مجموعة؛ التنقل السفلي للمهام اليومية، وهذه الخريطة لباقي النظام.")
   +`<div class="toolbar"><input id="moreSearch" type="search" placeholder="ابحث عن قسم…"></div><div id="moreGroups">${groups.map(([g,ids])=>`<h3 class="group-title">${g}</h3><div class="grid two">${ids.map(id=>{const [sid,icon,label,sub]=sections.find(x=>x[0]===id);return `<button class="card section-card" data-more="${sid}" data-search="${label} ${sub}"><span class="section-icon">${icon}</span><span><strong>${label}</strong><small>${sub}</small></span><em>‹</em></button>`;}).join("")}</div>`).join("")}</div>`;
  $$("[data-more]").forEach(b=>b.onclick=()=>navigate(b.dataset.more));
  $("#moreSearch").oninput=e=>{const q=e.target.value.trim();$$("[data-more]").forEach(b=>b.classList.toggle("hidden",q&&!b.dataset.search.includes(q)));};
}
function bindAdds(){ $$("[data-add]").forEach(b=>b.onclick=()=>openRecord(b.dataset.add)); }
function fieldHtml([key,label,type,required],value=""){
  const req=required?' <span class="required">*</span>':"";
  if(type==="branch") return `<label>${label}${req}<select name="${key}">${branches.map(b=>`<option value="${b.id}" ${value===b.id?"selected":""}>${b.name}</option>`).join("")}</select></label>`;
  if(type==="service"){const cats=[...new Set(catalog.map(x=>x.category))];return `<label>${label}${req}<select name="${key}"><option value="">اختر من الكتالوج…</option>${value&&!catalog.some(x=>x.name===value)?`<option selected>${esc(value)}</option>`:""}${cats.map(c=>`<optgroup label="${esc(c)}">${catalog.filter(x=>x.category===c).map(x=>`<option value="${esc(x.name)}" data-price="${x.price}" data-branch="${x.branch}" ${value===x.name?"selected":""}>${esc(x.name)} — ${money(x.price)}</option>`).join("")}</optgroup>`).join("")}</select><small class="field-hint">اختيار الخدمة يملأ السعر والفرع المناسب تلقائيًا.</small></label>`;}
  if(type.startsWith("select:")) return `<label>${label}${req}<select name="${key}">${type.slice(7).split(",").map(o=>`<option ${value===o?"selected":""}>${o}</option>`).join("")}</select></label>`;
  if(type==="textarea") return `<label class="full-field">${label}${req}<textarea name="${key}">${esc(value)}</textarea></label>`;
  const mode=type==="number"?'inputmode="decimal"':type==="tel"?'inputmode="tel" autocomplete="tel"':"";
  return `<label>${label}${req}<input name="${key}" type="${type}" value="${esc(value)}" ${required?"required":""} ${type==="number"?'min="0" step="any"':""} ${mode}></label>`;
}
function openRecord(table,row=null,defaults={}){
  if(!canWrite()) return toast("صلاحيتك لا تسمح بالإدخال");
  const dialog=$("#recordDialog"), form=$("#recordForm");
  $("#dialogTitle").textContent=(row?"تعديل ":"إضافة ")+((sections.find(s=>s[0]===table)||[])[2]||table);
  $("#dialogFields").innerHTML=`<div class="form-grid">${fields[table].map(f=>fieldHtml(f,row?.[f[0]] ?? defaults[f[0]] ?? (f[0].includes("date")?today():""))).join("")}</div><p id="formHint" class="form-hint"></p>`;
  const serviceInput=form.elements.service;
  const applyService=()=>{
    const item=catalog.find(x=>x.name===serviceInput?.value); if(!item)return;
    if(form.elements.amount&&!row)form.elements.amount.value=item.price;
    if(form.elements.subtotal&&!row){form.elements.subtotal.value=item.price;form.elements.total.value=Math.max(0,item.price-Number(form.elements.discount?.value||0));if(!form.elements.paid.value)form.elements.paid.value=form.elements.total.value;}
    if(form.elements.branch&&item.branch!=="all")form.elements.branch.value=item.branch==="mohandessin"?"tersana":item.branch;
    updateHint();
  };
  const updateHint=()=>{
    const hint=$("#formHint"); if(!hint)return;
    if(table==="bookings")hint.textContent=`المتبقي: ${money(Number(form.elements.amount?.value||0)-Number(form.elements.paid?.value||0))}`;
    else if(table==="invoices"){const total=Math.max(0,Number(form.elements.subtotal?.value||0)-Number(form.elements.discount?.value||0));form.elements.total.value=total;hint.textContent=`الإجمالي ${money(total)} • المتبقي ${money(total-Number(form.elements.paid?.value||0))}`;}
    else if(table==="shift_closings")hint.textContent=`فرق الإقفال: ${money(Number(form.elements.counted_cash?.value||0)+Number(form.elements.counted_transfer?.value||0)-Number(form.elements.expected_cash?.value||0)-Number(form.elements.expected_transfer?.value||0))}`;
    else hint.textContent="الحقول بعلامة * مطلوبة. راجع الرقم والفرع قبل الحفظ.";
  };
  if(serviceInput)serviceInput.onchange=applyService;
  $$("input,select",form).forEach(el=>el.addEventListener("input",updateHint)); updateHint();
  form.onsubmit=async(event)=>{
    if(event.submitter?.value==="cancel") return;
    event.preventDefault();
    const data=Object.fromEntries(new FormData(form).entries());
    fields[table].forEach(([key,,type])=>{ if(type==="number") data[key]=Number(data[key]||0); if(data[key]==="") data[key]=null; });
    if(table==="bookings" && Number(data.paid)>Number(data.amount)) return toast("المدفوع لا يمكن أن يكون أكبر من المبلغ");
    if(table==="invoices"){ if(!data.invoice_no) data.invoice_no="INV-"+String(state.invoices.length+1).padStart(5,"0"); if(!Number(data.total)) data.total=Math.max(0,Number(data.subtotal||0)-Number(data.discount||0)); if(Number(data.paid)>Number(data.total)) return toast("المدفوع أكبر من إجمالي الفاتورة"); }
    if(table==="client_photos" && data.publish_status!=="خاصة" && !String(data.consent_status||"").includes("موافقة")) return toast("لا نشر دون موافقة العميل");
    if(table==="client_photos" && data.consent_status==="تم سحب الموافقة") data.publish_status="خاصة";
    if(table==="staff_schedules" && state.staff_schedules.some(x=>x.id!==row?.id&&x.staff_name===data.staff_name&&x.schedule_date===data.schedule_date&&x.shift_type==="وردية"&&data.shift_type==="وردية"&&String(data.start_time||"")<String(x.end_time||"99")&&String(x.start_time||"")<String(data.end_time||"99"))) return toast("يوجد تعارض في جدول هذا الموظف");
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

// ===== التثبيت كتطبيق + بحث شامل + إضافة سريعة + مزامنة =====
let installPrompt=null;
const isIOS=/iphone|ipad|ipod/i.test(navigator.userAgent);
const isStandalone=window.matchMedia("(display-mode: standalone)").matches || navigator.standalone===true;
function installStepsHtml(){
  if(isStandalone) return `<p>✅ النظام يعمل الآن كتطبيق مثبت على الشاشة الرئيسية.</p>`;
  if(isIOS) return `<ol class="install-steps">
    <li>افتح هذا الرابط في <strong>Safari</strong> (ليس داخل فيسبوك أو واتساب).</li>
    <li>اضغط زر <strong>المشاركة ⤴</strong> أسفل الشاشة.</li>
    <li>اختر <strong>«إضافة إلى الشاشة الرئيسية»</strong>.</li>
    <li>اضغط <strong>«إضافة»</strong> — ستظهر أيقونة «معتصم» كتطبيق.</li></ol>
    <p class="muted">ملحوظة: iPhone لا يعرض زر تثبيت تلقائي؛ هذه هي طريقة Apple الرسمية.</p>`;
  return `<ol class="install-steps">
    <li>اضغط <strong>«تثبيت الآن»</strong> إن ظهر أسفل.</li>
    <li>أو من قائمة المتصفح ⋮ اختر <strong>«تثبيت التطبيق»</strong> أو <strong>«إضافة إلى الشاشة الرئيسية»</strong>.</li>
    <li>أكد التثبيت، وستظهر أيقونة «معتصم» كتطبيق.</li></ol>`;
}
function openInstall(){
  $("#installSteps").innerHTML=installStepsHtml();
  $("#installNow").classList.toggle("hidden",!installPrompt);
  $("#installDialog").showModal();
}
async function doInstall(){
  if(installPrompt){ installPrompt.prompt(); const choice=await installPrompt.userChoice; installPrompt=null;
    if(choice.outcome==="accepted") toast("تم بدء التثبيت ✅"); return; }
  openInstall();
}
window.addEventListener("beforeinstallprompt",event=>{event.preventDefault();installPrompt=event;});
window.addEventListener("appinstalled",()=>{installPrompt=null;toast("تم تثبيت التطبيق ✅");const c=$("#installCard");if(c)c.classList.add("hidden");});
["#installBtn","#installBtnLogin"].forEach(sel=>{const b=$(sel); if(b) b.onclick=doInstall;});
$("#installNow").onclick=async()=>{ $("#installDialog").close(); await doInstall(); };
if(isStandalone){ const c=$("#installCard"); if(c)c.classList.add("hidden"); }
else if(!isIOS){ const h=$("#installHint"); if(h)h.textContent="اضغط «تثبيت التطبيق»، أو من قائمة المتصفح اختر «تثبيت التطبيق / إضافة إلى الشاشة الرئيسية»."; }
$$("[data-close]").forEach(b=>b.onclick=()=>document.getElementById(b.dataset.close).close());

// بحث شامل
function globalSearch(q){
  q=q.trim().toLowerCase(); const box=$("#searchResults");
  if(q.length<2){box.innerHTML='<p class="muted">اكتب حرفين على الأقل…</p>';return;}
  const hits=[];
  sections.forEach(([id,icon,label,sub])=>{ if((label+" "+sub).toLowerCase().includes(q)) hits.push({title:`${icon} ${label}`,note:sub,go:id}); });
  catalog.filter(x=>x.name.toLowerCase().includes(q)).slice(0,8).forEach(x=>hits.push({title:x.name,note:`${x.category} • ${money(x.price)}`,go:"catalog"}));
  const tableSection={clients:"clients",bookings:"bookings",booking_requests:"booking_requests",ads:"ads",finance:"finance",content:"content",inventory:"inventory",staff:"staff",invoices:"operations",reminders:"reminders",brand_records:"brand"};
  Object.entries(tableSection).forEach(([table,go])=>{
    (state[table]||[]).filter(r=>JSON.stringify(r).toLowerCase().includes(q)).slice(0,6)
      .forEach(r=>{const [t,n]=summaryFor(table,r);hits.push({title:t,note:n,go});});
  });
  box.innerHTML=hits.length?hits.slice(0,30).map((h,i)=>`<button class="row" data-hit="${i}" style="text-align:right"><div><h4>${esc(h.title)}</h4><p>${esc(h.note||"")}</p></div></button>`).join("")
    :'<p class="muted">لا نتائج مطابقة في البيانات المدخلة.</p>';
  $$("[data-hit]").forEach(b=>b.onclick=()=>{$("#searchDialog").close();navigate(hits[Number(b.dataset.hit)].go);});
}
$("#searchBtn").onclick=()=>{ $("#searchDialog").showModal(); $("#globalSearch").value=""; globalSearch(""); setTimeout(()=>$("#globalSearch").focus(),50); };
$("#globalSearch").oninput=e=>globalSearch(e.target.value);
// إضافة سريعة
$("#quickBtn").onclick=()=>$("#quickDialog").showModal();
$$("[data-quick]").forEach(b=>b.onclick=()=>{$("#quickDialog").close();openRecord(b.dataset.quick);});
// تحديث البيانات وحالة الاتصال
$("#refreshBtn").onclick=async()=>{ setSync("⟳ تحديث…"); await loadRemote(); render(); toast(demo?"تم التحديث من الجهاز":"تم تحديث البيانات ✅"); };
window.addEventListener("online",()=>{setSync("● عاد الاتصال"); if(!demo && user) loadRemote().then(render);});
window.addEventListener("offline",()=>setSync("● دون اتصال",false));
setSync(navigator.onLine?(demo?"● محلي":"● متصل"):"● دون اتصال",navigator.onLine);
// اختصارات لوحة المفاتيح
document.addEventListener("keydown",e=>{
  if(e.target.matches("input,textarea,select")) return;
  if((e.ctrlKey||e.metaKey)&&e.key.toLowerCase()==="k"){e.preventDefault();$("#searchBtn").click();}
  else if(e.key==="/"&&!$("#appView").classList.contains("hidden")){e.preventDefault();$("#searchBtn").click();}
  else if(e.key.toLowerCase()==="n"&&!$("#appView").classList.contains("hidden")) $("#quickBtn").click();
  else if(e.key==="Escape") $$("dialog[open]").forEach(d=>d.close());
});
// فتح قسم من اختصار التطبيق #section
const hashSection=location.hash.replace("#","");
if(sections.some(s=>s[0]===hashSection)) current=hashSection;
if("serviceWorker" in navigator) window.addEventListener("load",async()=>{
  try{
    const reg=await navigator.serviceWorker.register("service-worker.js");
    reg.update();
    reg.addEventListener("updatefound",()=>{
      const worker=reg.installing;
      if(worker) worker.addEventListener("statechange",()=>{
        if(worker.state==="installed" && navigator.serviceWorker.controller) toast("وصل تحديث جديد — حدّث الصفحة مرة");
      });
    });
  }catch{}
});
window.MOTASEM_APP={catalog,branches,baseline,sections};
})();
