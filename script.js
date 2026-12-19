var C=['ar','en','hi'];
var S={
ar:{n:'اللغة العربية',i:'📖',p:['تأثير وسائل التواصل على سلامة العربية','الذكاء الاصطناعي وتحليل النصوص العربية','القيم الإنسانية والوطنية في الشعر الحديث','فن الخطابة والإقناع','الأمثال الشعبية وجذورها الفصيحة','أدب الرحلات','لغة الإعلانات بين الفصحى والعامية','تطور القصة القصيرة','الترجمة والتعريب','الخط العربي كفن وهوية']},
en:{n:'اللغة الإنجليزية',i:'🔤',p:['History Told Through School Life','Food as a Historical Archive','A School Day That Supports Sleep','A Calmer Examination Week','Movement Within a Crowded School','The Reading Escape Room','The Mini Arts Festival','Choosing What to Share','Where a School’s Electricity Goes','Trees or Shade Structures']},
hi:{n:'التاريخ الوطني',i:'🏛️',p:['دور مصر في مساندة ليبيا وتونس والجزائر والمغرب واليمن','العدوان الثلاثي: المقاومة الشعبية أم التوازنات الدولية؟','قناة السويس بعد 1968 ومواقف بريطانيا وفرنسا','أحمس الأول وطرد الهكسوس','دور مصر في مواجهة المغول','أثر ثورة 1919 اجتماعيا','أثر ثورة 1952 اجتماعيا','الإرادة الشعبية ومواجهة الاحتلال البريطاني','أثر الحرب العالمية الأولى على مصر','تلاحم الشعب والجيش 1967–1989']},
ma:{n:'الرياضيات',i:'📐',p:['كثيرات الحدود وكفاءة نقل البيانات','المتتابعات في استهلاك الكهرباء','الأعداد المركبة والمعادلات التربيعية في الجهد الكهربائي','المستقيمات والدوائر في أبراج الاتصالات','الدوال المثلثية وأمواج البحر','الدوال الأسية واللوغاريتمات وتناقص الدواء','التكامل المحدد والطاقة الشمسية','المتغيرات العشوائية ونتائج العمليات الجراحية','التفاضل والتكامل وترشيد الري','كثيرات الحدود وتحليل إشارات ECG']},
ph:{n:'الفيزياء',i:'⚛️',p:['تتبع الشمس للألواح الشمسية','العزل الحراري لمواد البناء','الموجات فوق الصوتية والسونار','الضوضاء وحواجز صوتية بالمدرسة','مقارنة كفاءة LED بالمصابيح التقليدية','توليد الكهرباء الكهرومغناطيسية','انكسار الضوء والألياف الضوئية','ديناميكا المقذوفات','الكهرباء الساكنة ومرشحات الهواء','الطفو والكثافة في السفن والغواصات']},
pr:{n:'البرمجة والذكاء الاصطناعي',i:'💻',p:['قانون مور وطاقة الخوادم','الحوسبة الطرفية والمدن الذكية','التسلسل الهيكلي لتقنيات الذكاء الاصطناعي','المراجعة البشرية وهلوسة الذكاء التوليدي','تنوع البيانات والتحيز في الذكاء التوليدي','التشفير وHTTPS/TLS','الصلاحيات الأقل وحماية الملفات','عزل الأجهزة المصابة بالفيروسات','الهيكلية ثلاثية الطبقات لتطبيقات الويب','تصميم UX/UI والتحسين التكراري']},
ch:{n:'الكيمياء',i:'🧪',p:['تحليل جودة مياه الشرب المحلية','مرشح مائي طبيعي منخفض التكلفة','الإيثانول من المخلفات الزراعية','كيمياء المنظفات المنزلية','معدل صدأ الحديد وطرق الحماية','فيتامين C في العصائر','حفظ الأغذية الطبيعي مقابل الصناعي','كيمياء التربة الزراعية','المؤشرات الطبيعية للحموضة من النباتات','كيمياء البطاريات الجافة وإعادة التدوير']},
bu:{n:'إدارة الأعمال',i:'📊',p:['التسويق الأخضر وسلوك المستهلك','التحول الرقمي والدفع الإلكتروني في المشروعات الصغيرة','تحليل مزيج التسويق 4Ps لعلامة محلية','إدارة الوقت بنظام Kanban','محركات ولاء العملاء وميثاق الخدمة','مخطط نموذج العمل التجاري BMC','إدارة الجودة الشاملة وتقليل الهدر','فعالية الفيديوهات القصيرة مقابل الإعلانات','المسؤولية المجتمعية للشركات CSR','مصفوفة إدارة المخاطر']},
ac:{n:'المحاسبة',i:'🧾',p:['تصميم الدورة المحاسبية','القوائم المالية المبسطة لمنشأة فردية','تبويب عناصر المركز المالي','التسويات الجردية','إهلاك الأصول بالقسط الثابت','مذكرة تسوية البنك','الخصم التجاري والنقدي','اتفاقية الشراكة وتوزيع الأرباح','تسويات الربح بين الشركاء','الشهرة عند انضمام شريك أو انسحابه']},
ps:{n:'علم النفس والاجتماع',i:'🧠',p:['تأثير الفيديوهات القصيرة على الانتباه','الاحتراق الدراسي وضغوط الامتحانات','التنمر الإلكتروني وآثاره','دور الأنشطة الرياضية والفنية في الصحة النفسية','تأثير القدوة والمؤثرين الرقميين','التنشئة الأسرية والاستقلالية','سيكولوجية الشائعات الرقمية','العمل التطوعي والانتماء','التسويف الأكاديمي','التكيف الاجتماعي مع نظام البكالوريا']},
fr:{n:'اللغة الفرنسية',i:'🇫🇷',p:['Mon journal du matin: الإفطار والطاقة','Supermarché ou souk ?','Mon style change-t-il avec l’occasion ?','Jour de travail ou week-end ?','Une image pour mieux retenir','Comment aller au monument ?','Il fait beau, il pleut… et nous ?','Moins de plastique en classe','Moins d’écran le soir, plus d’énergie le matin','Quel métier pour demain ?']}
};
var T=[
{id:'med',n:'الطب وعلوم الحياة',i:'🩺',el:['ma','ph']},
{id:'eng',n:'الهندسة وعلوم الحاسب',i:'⚙️',el:['pr','ch']},
{id:'bus',n:'الأعمال',i:'📈',fx:['bu','ac']},
{id:'art',n:'الآداب والفنون',i:'🎨',fx:['ps','fr']}];
var PH=[['التهيئة','تحديد الفكرة والأدوات وتوزيع الأدوار'],['جمع المادة','جمع البيانات والمصادر أو إجراء التجربة والاستطلاع'],['التحليل','تحليل النتائج والإجابة عن سؤال البحث'],['المنتج النهائي','إخراج التقرير أو العرض وتجهيزه للمناقشة']];
var CR=['خطة البحث (3)','جمع المادة والتحليل (3)','التعاون والتنفيذ (3)','المخرج النهائي (3)','العرض والمناقشة (3)'];
var TIPS=['كوّنوا فريقا من 3 إلى 5 طلاب، واعملوا اجتماعا قصيرا كل أسبوع.','اكتبوا سؤال البحث في جملة واحدة واضحة قبل ما تبدأوا.','وثّقوا كل مصدر وكل رقم في وقته.','راجعوا شغل بعض قبل التسليم، وجهّزوا نقاط للمناقشة مع المعلم.','سلّموا قبل الموعد بيومين على الأقل (التسليم مارس 2027).'];
var db={users:{},cur:null},v={s:'auth'},msg='';
function ld(){try{var r=localStorage.getItem('bk_db');if(r)db=JSON.parse(r)}catch(e){}}
function sv(){try{localStorage.setItem('bk_db',JSON.stringify(db))}catch(e){}}
function esc(t){var d=document.createElement('div');d.textContent=t==null?'':t;return d.innerHTML}
function U(){return db.users[db.cur]}
function trk(){return T.filter(function(t){return t.id==U().track})[0]}
function mine(){var t=trk();return C.concat(t.fx||[U().el]).filter(Boolean)}
function pd(k){var u=U();u.d=u.d||{};return u.d[k]=u.d[k]||{nm:['','','','',''],ck:[],nt:''}}
function go(s,o){v=o||{};v.s=s;msg='';R()}
function hdr(t,back){return '<div class="top"><button class="l" onclick="'+back+'">→ رجوع</button><button class="l" onclick="out()">خروج</button></div><h1>'+t+'</h1>'}
function out(){db.cur=null;sv();go('auth')}
function R(){
var a=document.getElementById('app'),h='';
if(!db.cur)v.s='auth';
else if(!U().track&&v.s!='track')v.s='track';
if(v.s=='auth'){
h='<h1>📚 مشروعات البكالوريا البحثية</h1><p class="mu">تانية ثانوي • 2026/2027</p><div class="card"><input id="u" placeholder="اسم المستخدم" autocomplete="username"><input id="p" type="password" placeholder="كلمة المرور" autocomplete="current-password"><div class="err">'+esc(msg)+'</div><button class="p" onclick="auth(0)">دخول</button><button class="l" onclick="auth(1)">إنشاء حساب جديد</button></div><p class="mu">الحسابات بتتحفظ على الجهاز ده بس.</p>';
}else if(v.s=='track'){
h='<h1>اختار مسارك</h1><div class="grid">'+T.map(function(t){return '<button class="tile" onclick="pickT(\''+t.id+'\')"><b>'+t.i+'</b>'+t.n+'</button>'}).join('')+'</div>';
}else if(v.s=='el'){
var t=trk();
h=hdr('اختار مادتك الاختيارية','go(\'track\')')+'<p class="mu">اختار المادة المسجلة عندك في المدرسة.</p><div class="grid">'+t.el.map(function(k){return '<button class="tile" onclick="pickE(\''+k+'\')"><b>'+S[k].i+'</b>'+S[k].n+'</button>'}).join('')+'</div>';
}else if(v.s=='home'){
var t=trk();
h='<div class="top"><span class="mu">أهلا '+esc(db.cur)+'</span><button class="l" onclick="out()">خروج</button></div><h1>'+t.i+' '+t.n+'</h1><div class="grid">'+mine().map(function(k){return '<button class="tile" onclick="go(\'list\',{k:\''+k+'\'})"><b>'+S[k].i+'</b>'+S[k].n+'</button>'}).join('')+'</div><button class="l" onclick="chg()">تغيير المسار أو المادة الاختيارية</button>';
}else if(v.s=='list'){
var s=S[v.k];
h=hdr(s.i+' '+s.n,'go(\'home\')')+s.p.map(function(p,i){var c=pd(v.k+i).ck.length;return '<button class="row" onclick="go(\'det\',{k:\''+v.k+'\',i:'+i+'})"><span class="n'+(c==4?' d':'')+'">'+(i+1)+'</span><span dir="auto" style="flex:1">'+esc(p)+'</span><span class="mu">'+c+'/4</span></button>'}).join('');
}else if(v.s=='det'){
var s=S[v.k],d=pd(v.k+v.i);
h=hdr('مشروع '+(v.i+1),'go(\'list\',{k:\''+v.k+'\'})')+'<div class="card"><div class="mu">'+s.n+'</div><h2 dir="auto" style="margin:.2em 0">'+esc(s.p[v.i])+'</h2></div>';
h+='<h2>مراحل التنفيذ</h2>'+PH.map(function(p,j){return '<div class="card"><b>'+(j+1)+'. '+p[0]+'</b><div class="mu">'+p[1]+'</div></div>'}).join('');
h+='<h2>توزيع المهام والمتابعة</h2><div class="card sc"><table><tr><th>الطالب</th>'+PH.map(function(p){return '<th>'+p[0]+'</th>'}).join('')+'</tr>'+d.nm.map(function(n,r){return '<tr><td><input type="text" value="'+esc(n)+'" placeholder="طالب '+(r+1)+'" onchange="pd(\''+v.k+v.i+'\').nm['+r+']=this.value;sv()"></td>'+PH.map(function(p,j){var id=r+'-'+j;return '<td><input type="checkbox" '+(d.ck.indexOf(id)>-1?'checked':'')+' onchange="tg(\''+id+'\',this.checked)"></td>'}).join('')+'</tr>'}).join('')+'</table></div><p class="mu">الفريق من 3 إلى 5 طلاب، سيب الصفوف الفاضية لو أقل.</p>';
h+='<h2>معايير التقييم (15 درجة)</h2><div class="card">'+CR.map(function(c){return '<div>• '+c+'</div>'}).join('')+'</div>';
h+='<h2>نصائح</h2><div class="card">'+TIPS.map(function(c){return '<div>• '+c+'</div>'}).join('')+'</div><h2>ملاحظاتك</h2><textarea rows="4" onchange="pd(\''+v.k+v.i+'\').nt=this.value;sv()">'+esc(d.nt)+'</textarea>';
}
a.innerHTML=h;window.scrollTo(0,0);
}
function tg(id,on){var d=pd(v.k+v.i),x=d.ck.indexOf(id);if(on&&x<0)d.ck.push(id);if(!on&&x>-1)d.ck.splice(x,1);sv()}
function auth(n){
var u=document.getElementById('u').value.trim(),p=document.getElementById('p').value;
if(!u||p.length<4){msg='اكتب اسم مستخدم وكلمة مرور (4 حروف على الأقل)';return R()}
var h=btoa(unescape(encodeURIComponent(p)));
if(n){if(db.users[u]){msg='الاسم ده مستخدم';return R()}db.users[u]={pw:h,track:null,el:null,d:{}}}
else if(!db.users[u]||db.users[u].pw!=h){msg='بيانات غلط';return R()}
db.cur=u;sv();go(U().track&&(trk().fx||U().el)?'home':'track');
}
function pickT(id){var u=U();u.track=id;u.el=null;sv();trk().el?go('el'):go('home')}
function pickE(k){U().el=k;sv();go('home')}
function chg(){U().track=null;sv();go('track')}
ld();db.cur&&db.users[db.cur]?go(U().track&&(trk().fx||U().el)?'home':'track'):go('auth');
