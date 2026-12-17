(function(){const r=document.createElement("link").relList;if(r&&r.supports&&r.supports("modulepreload"))return;for(const s of document.querySelectorAll('link[rel="modulepreload"]'))E(s);new MutationObserver(s=>{for(const g of s)if(g.type==="childList")for(const a of g.addedNodes)a.tagName==="LINK"&&a.rel==="modulepreload"&&E(a)}).observe(document,{childList:!0,subtree:!0});function o(s){const g={};return s.integrity&&(g.integrity=s.integrity),s.referrerPolicy&&(g.referrerPolicy=s.referrerPolicy),s.crossOrigin==="use-credentials"?g.credentials="include":s.crossOrigin==="anonymous"?g.credentials="omit":g.credentials="same-origin",g}function E(s){if(s.ep)return;s.ep=!0;const g=o(s);fetch(s.href,g)}})();const st="modulepreload",it=function(e,r){return new URL(e,r).href},Be={},We=function(r,o,E){let s=Promise.resolve();if(o&&o.length>0){let a=function(I){return Promise.all(I.map(M=>Promise.resolve(M).then(T=>({status:"fulfilled",value:T}),T=>({status:"rejected",reason:T}))))};const u=document.getElementsByTagName("link"),C=document.querySelector("meta[property=csp-nonce]"),_=(C==null?void 0:C.nonce)||(C==null?void 0:C.getAttribute("nonce"));s=a(o.map(I=>{if(I=it(I,E),I in Be)return;Be[I]=!0;const M=I.endsWith(".css"),T=M?'[rel="stylesheet"]':"";if(!!E)for(let F=u.length-1;F>=0;F--){const O=u[F];if(O.href===I&&(!M||O.rel==="stylesheet"))return}else if(document.querySelector(`link[href="${I}"]${T}`))return;const w=document.createElement("link");if(w.rel=M?"stylesheet":st,M||(w.as="script"),w.crossOrigin="",w.href=I,_&&w.setAttribute("nonce",_),document.head.appendChild(w),M)return new Promise((F,O)=>{w.addEventListener("load",F),w.addEventListener("error",()=>O(new Error(`Unable to preload CSS for ${I}`)))})}))}function g(a){const u=new Event("vite:preloadError",{cancelable:!0});if(u.payload=a,window.dispatchEvent(u),!u.defaultPrevented)throw a}return s.then(a=>{for(const u of a||[])u.status==="rejected"&&g(u.reason);return r().catch(g)})};function ot(e={}){const{immediate:r=!1,onNeedReload:o,onNeedRefresh:E,onOfflineReady:s,onRegistered:g,onRegisteredSW:a,onRegisterError:u}=e;let C,_;const I=async(T=!0)=>{await _};async function M(){if("serviceWorker"in navigator){if(C=await We(async()=>{const{Workbox:T}=await import("./workbox-window.prod.es5-BBnX5xw4.js");return{Workbox:T}},[],import.meta.url).then(({Workbox:T})=>new T("./sw.js",{scope:"./",type:"classic"})).catch(T=>{u==null||u(T)}),!C)return;C.addEventListener("activated",T=>{(T.isUpdate||T.isExternal)&&(o?o():window.location.reload())}),C.addEventListener("installed",T=>{T.isUpdate||s==null||s()}),C.register({immediate:r}).then(T=>{a?a("./sw.js",T):g==null||g(T)}).catch(T=>{u==null||u(T)})}}return _=M(),I}const te={lang:"infocalc.lang",theme:"infocalc.theme",lastProgram:"infocalc.lastProgram",programs:"infocalc.programs"},Pe=new Map;function we(e){try{if(typeof window<"u"&&window.localStorage){const r=window.localStorage.getItem(e);if(r!==null)return r}}catch{}return Pe.has(e)?Pe.get(e):null}function ue(e,r){Pe.set(e,r);try{typeof window<"u"&&window.localStorage&&window.localStorage.setItem(e,r)}catch{}}function lt(){const e=we(te.lang);return e==="fr"||e==="en"||e==="ar"?e:"fr"}function dt(e){ue(te.lang,e)}function ct(){const e=we(te.theme);if(e==="dark"||e==="light")return e;try{if(typeof window<"u"&&typeof window.matchMedia=="function"&&window.matchMedia("(prefers-color-scheme: light)").matches)return"light"}catch{}return"dark"}function ut(e){ue(te.theme,e==="light"?"light":"dark")}function Ve(e){typeof document>"u"||document.documentElement.classList.toggle("dark",e!=="light")}function He(){return we(te.lastProgram)}function Ce(e){e&&ue(te.lastProgram,e)}function Re(){const e=we(te.programs);if(!e)return{};try{const r=JSON.parse(e);return r&&typeof r=="object"?r:{}}catch{return{}}}function Ye(e){const o=Re()[e];return!o||typeof o!="object"?{grades:{},tpEnabled:{}}:{grades:o.grades&&typeof o.grades=="object"?o.grades:{},tpEnabled:o.tpEnabled&&typeof o.tpEnabled=="object"?o.tpEnabled:{}}}function gt(e,r){const o=Re();o[e]={grades:(r==null?void 0:r.grades)??{},tpEnabled:(r==null?void 0:r.tpEnabled)??{}},ue(te.programs,JSON.stringify(o))}function ft(e){const r=Re();delete r[e],ue(te.programs,JSON.stringify(r))}const mt={appName:"InfoCalc",systemBadge:"Système LMD Algérie",heroSubtitle:"Une application pensée pour aider les étudiants algériens à calculer leurs moyennes semestrielles, crédits UE et bilan annuel LMD avec précision — rapide, claire et 100% hors ligne.",homeTagOffline:"100% Hors ligne",homeTagExact:"Calcul LMD exact",homeTagPdf:"Relevé PDF",footerText:"© 2026 Developed by nrdbns",switchLangLabel:"Changer la langue",switchThemeLabel:"Changer le thème",comingSoon:"Bientôt disponible",departmentsTitle:"Choisissez votre département",departmentsSubtitle:"Sélectionnez votre département pour accéder au calculateur LMD.",backToDepartments:"Départements",stepCycleTitle:"Cycle",stepSpecialtyTitle:"Départements",stepYearTitle:"Année d'étude",stepTrackTitle:"Spécialité Master",masterSpecialtiesLabel:"Choisissez votre spécialité",searchSpecialtyLabel:"Rechercher un département",searchSpecialtyPlaceholder:"Rechercher un département...",noSpecialtyResults:"Aucun département ne correspond à votre recherche.",continueCta:"Continuer — {label}",selectAvailablePrompt:"Sélectionnez une année disponible",homeLabel:"Accueil",backToSelector:"Retour à l'accueil",changeProgram:"Accueil",semestersLabel:"Semestres",semester1:"Semestre 1",semester2:"Semestre 2",semesterTab:"Semestre {n}",semesterSummaryLabel:"Résumé du semestre",semesterCredits:"Crédits Semestre",semesterAverage:"Moyenne Semestre",coefLabel:"COEF",creditsLabel:"CRÉDITS",tpLabel:"TP",tpToggleLabel:"Inclure TP pour {module}",invalidGradeError:"Note invalide : entrez une valeur entre 0 et 20 (max 2 décimales).",annualAverage:"Moyenne Annuelle",creditsDockLabel:"Crédits",viewResultLabel:"Voir le bilan annuel détaillé",weight_ex:"Examen",weight_td:"TD",weight_tp:"TP",weight_cc:"Contrôle continu",weight_jury:"Soutenance",ue_UEF:"Fondamentale",ue_UEM:"Méthodologique",ue_UED:"Découverte",ue_UET:"Transversale",verdict_admis:"ADMIS",verdict_dettes:"DETTES",verdict_ajourne:"AJOURNÉ",verdict_pending:"En attente",resultSubtitle:"Bilan Annuel LMD",closeResult:"Fermer le bilan",annualAverageLabel:"Moyenne annuelle",creditsAcquired:"{earned} / {total} crédits acquis",creditsShort:"{earned} / {total} crédits",pendingHint:"Saisissez au moins une note dans chacun des deux semestres pour calculer la moyenne annuelle et le verdict.",semesterBreakdownLabel:"Détail par semestre",modifyLabel:"Modifier",editSemesterHint:"Modifier les notes",moduleCol:"MODULE",creditCol:"CRÉDIT",coefCol:"COEF",avgCol:"MOY",ueBreakdownTitle:"Unités d'Enseignement (UE)",shareResult:"Partager",exportPdf:"Exporter PDF",pdfReady:"PDF prêt !",pdfExported:"PDF prêt !",pdfDisabledHint:"Remplissez toutes les notes des deux semestres pour exporter le relevé PDF.",copied:"Copié !",resetGrades:"Réinitialiser",resetConfirmTitle:"Réinitialiser les notes ?",resetConfirmDesc:"Toutes les notes enregistrées pour ce parcours seront effacées.",confirmReset:"Confirmer",cancelReset:"Annuler",shareSummaryTitle:"InfoCalc — Bilan {program}",shareSummaryLine:"Moyenne annuelle : {avg}/20 | Crédits : {earned}/{total} | Verdict : {verdict}"},pt={appName:"InfoCalc",systemBadge:"Algerian LMD System",heroSubtitle:"Built to help Algerian university students calculate semester averages, unit credits, and annual LMD results effortlessly — fast, clear, and 100% offline.",homeTagOffline:"100% Offline",homeTagExact:"Exact LMD Rules",homeTagPdf:"PDF Transcript",footerText:"© 2026 Developed by nrdbns",switchLangLabel:"Switch language",switchThemeLabel:"Toggle theme",comingSoon:"Coming soon",departmentsTitle:"Choose your department",departmentsSubtitle:"Select your department to access the LMD grade calculator.",backToDepartments:"Departments",stepCycleTitle:"Cycle",stepSpecialtyTitle:"Departments",stepYearTitle:"Study year",stepTrackTitle:"Master Specialty",masterSpecialtiesLabel:"Choose your specialty",searchSpecialtyLabel:"Search for a department",searchSpecialtyPlaceholder:"Search a department...",noSpecialtyResults:"No department matches your search.",continueCta:"Continue — {label}",selectAvailablePrompt:"Select an available year",homeLabel:"Home",backToSelector:"Back to home",changeProgram:"Home",semestersLabel:"Semesters",semester1:"Semester 1",semester2:"Semester 2",semesterTab:"Semester {n}",semesterSummaryLabel:"Semester summary",semesterCredits:"Semester Credits",semesterAverage:"Semester Average",coefLabel:"COEF",creditsLabel:"CREDITS",tpLabel:"TP",tpToggleLabel:"Include TP for {module}",invalidGradeError:"Invalid grade: enter a value between 0 and 20 (max 2 decimals).",annualAverage:"Annual Average",creditsDockLabel:"Credits",viewResultLabel:"View detailed annual result",weight_ex:"Exam",weight_td:"TD",weight_tp:"TP",weight_cc:"Continuous Assessment",weight_jury:"Defense (Jury)",ue_UEF:"Fundamental",ue_UEM:"Methodological",ue_UED:"Discovery",ue_UET:"Transversal",verdict_admis:"PASSED",verdict_dettes:"DEBT",verdict_ajourne:"FAILED",verdict_pending:"Pending",resultSubtitle:"Annual LMD Summary",closeResult:"Close summary",annualAverageLabel:"Annual average",creditsAcquired:"{earned} / {total} credits earned",creditsShort:"{earned} / {total} credits",pendingHint:"Enter at least one grade in both semesters to compute the annual average and verdict.",semesterBreakdownLabel:"Breakdown by semester",modifyLabel:"Edit",editSemesterHint:"Edit grades",moduleCol:"MODULE",creditCol:"CREDIT",coefCol:"COEF",avgCol:"AVG",ueBreakdownTitle:"Teaching Units (UE)",shareResult:"Share",exportPdf:"Export PDF",pdfExported:"PDF ready!",pdfDisabledHint:"Fill in all grades across both semesters to unlock PDF export.",copied:"Copied!",resetGrades:"Reset",resetConfirmTitle:"Reset all grades?",resetConfirmDesc:"All saved grades for this program will be cleared.",confirmReset:"Confirm",cancelReset:"Cancel",shareSummaryTitle:"InfoCalc — {program} Summary",shareSummaryLine:"Annual average: {avg}/20 | Credits: {earned}/{total} | Verdict: {verdict}"},ht={appName:"InfoCalc",systemBadge:"نظام ل م د الجزائر",heroSubtitle:"تطبيق مصمم لمساعدة الطلبة الجزائريين على حساب المعدلات السداسية وأرصدة الوحدات والنتيجة السنوية ل م د بدقة وسهولة — سريع ويعمل دون إنترنت.",homeTagOffline:"دون إنترنت",homeTagExact:"حساب دقيق ل م د",homeTagPdf:"كشف PDF",footerText:"© 2026 Developed by nrdbns",switchLangLabel:"تغيير اللغة",switchThemeLabel:"تغيير المظهر",comingSoon:"قريباً",departmentsTitle:"اختر القسم الجامعي",departmentsSubtitle:"اختر قسمك للوصول إلى حاسبة المعدل ل م د.",backToDepartments:"الأقسام",stepCycleTitle:"الطور الجامعي",stepSpecialtyTitle:"الأقسام",stepYearTitle:"السنة الدراسية",stepTrackTitle:"تخصص الماستر",masterSpecialtiesLabel:"اختر التخصص",searchSpecialtyLabel:"ابحث عن قسم",searchSpecialtyPlaceholder:"ابحث عن قسم...",noSpecialtyResults:"لا يوجد قسم يطابق بحثك.",continueCta:"متابعة — {label}",selectAvailablePrompt:"اختر سنة متاحة",homeLabel:"الرئيسية",backToSelector:"العودة إلى الرئيسية",changeProgram:"الرئيسية",semestersLabel:"السداسيات",semester1:"السداسي 1",semester2:"السداسي 2",semesterTab:"السداسي {n}",semesterSummaryLabel:"ملخص السداسي",semesterCredits:"أرصدة السداسي",semesterAverage:"معدل السداسي",coefLabel:"المعامل",creditsLabel:"الأرصدة",tpLabel:"تطبيق",tpToggleLabel:"تفعيل الأعمال التطبيقية لمادة {module}",invalidGradeError:"علامة غير صالحة: أدخل قيمة بين 0 و 20 (رقمان عشريان كحد أقصى).",annualAverage:"المعدل السنوي",creditsDockLabel:"الأرصدة",viewResultLabel:"عرض النتيجة السنوية المفصلة",weight_ex:"الامتحان",weight_td:"أعمال موجهة",weight_tp:"أعمال تطبيقية",weight_cc:"مراقبة مستمرة",weight_jury:"المناقشة",ue_UEF:"أساسية",ue_UEM:"منهجية",ue_UED:"استكشافية",ue_UET:"أفقية",verdict_admis:"ناجح",verdict_dettes:"انتقال بديون",verdict_ajourne:"راسب",verdict_pending:"قيد الانتظار",resultSubtitle:"الحصيلة السنوية ل م د",closeResult:"إغلاق الحصيلة",annualAverageLabel:"المعدل السنوي",creditsAcquired:"{earned} / {total} رصيد مكتسب",creditsShort:"{earned} / {total} رصيد",pendingHint:"أدخل علامة واحدة على الأقل في كل من السداسيين لحساب المعدل السنوي والقرار.",semesterBreakdownLabel:"تفصيل السداسيات",modifyLabel:"تعديل",editSemesterHint:"تعديل العلامات",moduleCol:"المادة",creditCol:"الرصيد",coefCol:"المعامل",avgCol:"المعدل",ueBreakdownTitle:"الوحدات التعليمية (UE)",shareResult:"مشاركة",exportPdf:"تصدير PDF",pdfExported:"PDF جاهز!",pdfDisabledHint:"أدخل جميع العلامات في السداسيين لتفعيل تصدير PDF.",copied:"تم النسخ!",resetGrades:"إعادة ضبط",resetConfirmTitle:"تأكيد إعادة الضبط؟",resetConfirmDesc:"سيتم مسح جميع العلامات المسجلة لهذا المسار.",confirmReset:"تأكيد",cancelReset:"إلغاء",shareSummaryTitle:"InfoCalc — حصيلة {program}",shareSummaryLine:"المعدل السنوي: {avg}/20 | الأرصدة: {earned}/{total} | القرار: {verdict}"},he=["fr","en","ar"],Le={fr:mt,en:pt,ar:ht};let ee="fr";function bt(e){return he.includes(e)}function Ue(){return ee}function xt(e=ee){return e==="ar"?"rtl":"ltr"}function vt(e=ee){if(typeof document>"u")return;const r=document.documentElement;r.setAttribute("lang",e),r.setAttribute("dir",xt(e))}function Ke(e){return ee=bt(e)?e:"fr",vt(ee),ee}function kt(e=ee){const r=he.indexOf(e);return he[(r+1)%he.length]}function c(e,r={}){let E=(Le[ee]??Le.fr)[e]??Le.fr[e]??e;for(const[s,g]of Object.entries(r))E=E.replaceAll(`{${s}}`,String(g));return E}function B(e,r=""){return e?e[ee]??e.fr??e.en??r:r}const yt={id:"informatique-licence-L1",semesters:[{id:"S1",ues:[{id:"UEF11",type:"UEF",name:{fr:"Mathématiques 1",en:"Mathematics 1",ar:"الرياضيات 1"},modules:[{id:"analyse1",name:{fr:"Analyse 1",en:"Analysis 1",ar:"التحليل 1"},coef:4,credits:6,weights:{ex:.6,td:.4}},{id:"algebre1",name:{fr:"Algèbre 1",en:"Algebra 1",ar:"الجبر 1"},coef:2,credits:4,weights:{ex:.6,td:.4}}]},{id:"UEF12",type:"UEF",name:{fr:"Informatique 1",en:"Computer Science 1",ar:"الإعلام الآلي 1"},modules:[{id:"asd1",name:{fr:"Algorithmique et structure de données 1",en:"Algorithms and Data Structures 1",ar:"الخوارزميات وهياكل المعطيات 1"},coef:5,credits:7,weights:{ex:.6,td:.4},tp:{optional:!0,weights:{ex:.6,td:.2,tp:.2}}},{id:"structure-machine-1",name:{fr:"Structure machine 1",en:"Computer Structure 1",ar:"بنية الآلة 1"},coef:3,credits:5,weights:{ex:.6,td:.4}}]},{id:"UEM11",type:"UEM",modules:[{id:"logiciels-libres",name:{fr:"Logiciels libres (Open source)",en:"Free Software (Open Source)",ar:"البرمجيات الحرة (المصدر المفتوح)"},coef:1,credits:2,weights:{ex:1}}]},{id:"UET11",type:"UET",modules:[{id:"langue-etrangere",name:{fr:"Langue étrangère",en:"Foreign Language",ar:"لغة أجنبية"},coef:1,credits:2,weights:{ex:1}}]},{id:"UED11",type:"UED",modules:[{id:"electricite-generale",name:{fr:"Électricité générale",en:"General Electricity",ar:"الكهرباء العامة"},coef:2,credits:4,weights:{ex:.6,td:.4}}]}]},{id:"S2",ues:[{id:"UEF21",type:"UEF",name:{fr:"Mathématiques 2",en:"Mathematics 2",ar:"الرياضيات 2"},modules:[{id:"analyse2",name:{fr:"Analyse 2",en:"Analysis 2",ar:"التحليل 2"},coef:4,credits:6,weights:{ex:.6,td:.4}},{id:"algebre2",name:{fr:"Algèbre 2",en:"Algebra 2",ar:"الجبر 2"},coef:2,credits:4,weights:{ex:.6,td:.4}}]},{id:"UEF22",type:"UEF",name:{fr:"Informatique 2",en:"Computer Science 2",ar:"الإعلام الآلي 2"},modules:[{id:"asd2",name:{fr:"Algorithmique et structure de données 2",en:"Algorithms and Data Structures 2",ar:"الخوارزميات وهياكل المعطيات 2"},coef:5,credits:7,weights:{ex:.6,td:.4},tp:{optional:!0,weights:{ex:.6,td:.2,tp:.2}}},{id:"structure-machine-2",name:{fr:"Structure machine 2",en:"Computer Structure 2",ar:"بنية الآلة 2"},coef:3,credits:5,weights:{ex:.6,td:.4}}]},{id:"UEM21",type:"UEM",modules:[{id:"logique-mathematique",name:{fr:"Logique mathématique",en:"Mathematical Logic",ar:"المنطق الرياضي"},coef:1,credits:2,weights:{ex:.6,td:.4}},{id:"intro-ia",name:{fr:"Introduction à l'intelligence artificielle",en:"Introduction to Artificial Intelligence",ar:"مدخل إلى الذكاء الاصطناعي"},coef:1,credits:2,weights:{ex:.6,td:.4}}]},{id:"UED21",type:"UED",modules:[{id:"electronique-fondamentale",name:{fr:"Électronique fondamentale",en:"Fundamental Electronics",ar:"الإلكترونيك الأساسي"},coef:2,credits:4,weights:{ex:.6,td:.4}}]}]}]},wt=Object.freeze(Object.defineProperty({__proto__:null,default:yt},Symbol.toStringTag,{value:"Module"})),St={id:"informatique-licence-L2",semesters:[{id:"S3",ues:[{id:"UEF31",type:"UEF",modules:[{id:"architecture-ordinateurs",name:{fr:"Architecture des ordinateurs",en:"Computer Architecture",ar:"هندسة الحواسيب"},coef:3,credits:5,weights:{ex:.6,td:.4},tp:{optional:!0,weights:{ex:.6,td:.2,tp:.2}}},{id:"asd3",name:{fr:"Algorithmique et structure de données 3",en:"Algorithms and Data Structures 3",ar:"الخوارزميات وهياكل المعطيات 3"},coef:4,credits:6,weights:{ex:.6,td:.4},tp:{optional:!0,weights:{ex:.6,td:.2,tp:.2}}}]},{id:"UEF32",type:"UEF",modules:[{id:"systemes-information",name:{fr:"Systèmes d'information",en:"Information Systems",ar:"نظم المعلومات"},coef:2,credits:4,weights:{ex:.6,td:.4}},{id:"poo1",name:{fr:"Programmation orientée objet 1",en:"Object-Oriented Programming 1",ar:"البرمجة كائنية التوجه 1"},coef:4,credits:5,weights:{ex:.6,tp:.4}}]},{id:"UEM31",type:"UEM",modules:[{id:"methodes-numeriques",name:{fr:"Méthodes numériques",en:"Numerical Methods",ar:"الطرق العددية"},coef:2,credits:4,weights:{ex:.6,td:.4},tp:{optional:!0,weights:{ex:.6,td:.2,tp:.2}}},{id:"proba-stat-1",name:{fr:"Probabilités et statistique 1",en:"Probability and Statistics 1",ar:"الاحتمالات والإحصاء 1"},coef:2,credits:4,weights:{ex:.6,td:.4},tp:{optional:!0,weights:{ex:.6,td:.2,tp:.2}}}]},{id:"UET31",type:"UET",modules:[{id:"gestion-projets",name:{fr:"Gestion de projets",en:"Project Management",ar:"تسيير المشاريع"},coef:1,credits:2,weights:{ex:.6,td:.4}}]}]},{id:"S4",ues:[{id:"UEF41",type:"UEF",modules:[{id:"systeme-exploitation-1",name:{fr:"Système d'exploitation 1",en:"Operating Systems 1",ar:"أنظمة التشغيل 1"},coef:4,credits:5,weights:{ex:.6,td:.4},tp:{optional:!0,weights:{ex:.6,td:.2,tp:.2}}},{id:"theorie-langages",name:{fr:"Théorie des langages",en:"Language Theory",ar:"نظرية اللغات"},coef:3,credits:5,weights:{ex:.6,td:.4}}]},{id:"UEF42",type:"UEF",modules:[{id:"bases-donnees",name:{fr:"Bases de données",en:"Databases",ar:"قواعد البيانات"},coef:3,credits:5,weights:{ex:.6,td:.4},tp:{optional:!0,weights:{ex:.6,td:.2,tp:.2}}},{id:"poo2",name:{fr:"Programmation orientée objet 2",en:"Object-Oriented Programming 2",ar:"البرمجة كائنية التوجه 2"},coef:3,credits:5,weights:{ex:.6,tp:.4}}]},{id:"UEM41",type:"UEM",modules:[{id:"programmation-lineaire",name:{fr:"Programmation linéaire",en:"Linear Programming",ar:"البرمجة الخطية"},coef:2,credits:4,weights:{ex:.6,td:.4}},{id:"proba-stat-2",name:{fr:"Probabilités et statistique 2",en:"Probability and Statistics 2",ar:"الاحتمالات والإحصاء 2"},coef:2,credits:4,weights:{ex:.6,td:.4}}]},{id:"UET41",type:"UET",modules:[{id:"entreprenariat",name:{fr:"Entreprenariat",en:"Entrepreneurship",ar:"ريادة الأعمال"},coef:1,credits:2,weights:{ex:1}}]}]}]},$t=Object.freeze(Object.defineProperty({__proto__:null,default:St},Symbol.toStringTag,{value:"Module"})),Ct={id:"informatique-licence-L3-si",semesters:[{id:"S5",ues:[{id:"UEF51",type:"UEF",modules:[{id:"reseaux",name:{fr:"Réseaux",en:"Networks",ar:"الشبكات"},coef:4,credits:5,weights:{ex:.6,td:.4},tp:{optional:!0,weights:{ex:.6,td:.2,tp:.2}}},{id:"compilation",name:{fr:"Compilation",en:"Compilation",ar:"الترجمة (المترجمات)"},coef:3,credits:5,weights:{ex:.6,td:.4},tp:{optional:!0,weights:{ex:.6,td:.2,tp:.2}}}]},{id:"UEF52",type:"UEF",modules:[{id:"genie-logiciel",name:{fr:"Génie logiciel",en:"Software Engineering",ar:"هندسة البرمجيات"},coef:3,credits:5,weights:{ex:.6,td:.4}},{id:"dev-web",name:{fr:"Développement d'applications web",en:"Web Application Development",ar:"تطوير تطبيقات الويب"},coef:3,credits:5,weights:{ex:.6,tp:.4}}]},{id:"UEM51",type:"UEM",modules:[{id:"outils-prog-scientifique",name:{fr:"Outils de programmation scientifique",en:"Scientific Programming Tools",ar:"أدوات البرمجة العلمية"},coef:2,credits:4,weights:{ex:.6,td:.4},tp:{optional:!0,weights:{ex:.6,td:.2,tp:.2}}},{id:"theorie-graphes",name:{fr:"Théorie des graphes",en:"Graph Theory",ar:"نظرية المبيانات"},coef:2,credits:4,weights:{ex:.6,td:.4},tp:{optional:!0,weights:{ex:.6,td:.2,tp:.2}}}]},{id:"UET51",type:"UET",modules:[{id:"redaction-scientifique",name:{fr:"Rédaction scientifique",en:"Scientific Writing",ar:"الكتابة العلمية"},coef:1,credits:2,weights:{cc:1}}]}]},{id:"S6",ues:[{id:"UEF61",type:"UEF",modules:[{id:"systeme-exploitation-2",name:{fr:"Système d'exploitation 2",en:"Operating Systems 2",ar:"أنظمة التشغيل 2"},coef:3,credits:5,weights:{ex:.6,td:.4},tp:{optional:!0,weights:{ex:.6,td:.2,tp:.2}}},{id:"securite-informatique",name:{fr:"Sécurité informatique",en:"Computer Security",ar:"الأمن المعلوماتي"},coef:3,credits:5,weights:{ex:.6,td:.4}}]},{id:"UEF62",type:"UEF",modules:[{id:"recherche-information",name:{fr:"Recherche d'information",en:"Information Retrieval",ar:"البحث عن المعلومات"},coef:3,credits:5,weights:{ex:.6,td:.4}},{id:"fondements-ia",name:{fr:"Fondements de l'intelligence artificielle",en:"Foundations of Artificial Intelligence",ar:"أسس الذكاء الاصطناعي"},coef:3,credits:5,weights:{ex:.6,td:.4}}]},{id:"UEM61",type:"UEM",modules:[{id:"projet",name:{fr:"Projet",en:"Project",ar:"مشروع"},coef:4,credits:6,weights:{jury:1}},{id:"intelligence-metier",name:{fr:"Intelligence métier (BI)",en:"Business Intelligence (BI)",ar:"ذكاء الأعمال"},coef:1,credits:2,weights:{ex:1}}]},{id:"UET61",type:"UET",modules:[{id:"deontologie",name:{fr:"Déontologie de l'informatique",en:"Computing Ethics and Deontology",ar:"أخلاقيات ومهنية الإعلام الآلي"},coef:1,credits:2,weights:{ex:1}}]}]}]},Lt=Object.freeze(Object.defineProperty({__proto__:null,default:Ct},Symbol.toStringTag,{value:"Module"})),Et=Object.assign({"./informatique/licence/L1.js":wt,"./informatique/licence/L2.js":$t,"./informatique/licence/L3-si.js":Lt}),Ne={};for(const[e,r]of Object.entries(Et)){if(e.endsWith(".test.js"))continue;const o=r==null?void 0:r.default;o!=null&&o.id&&Array.isArray(o.semesters)&&o.semesters.some(E=>Array.isArray(E.ues)&&E.ues.some(s=>Array.isArray(s.modules)&&s.modules.length>0))&&(Ne[o.id]=o)}const De=[{id:"licence",status:"available",names:{fr:"Licence",en:"Licence",ar:"ليسانس"},subtitle:{fr:"L1 • L2 • L3 (180 cr.)",en:"L1 • L2 • L3 (180 cr.)",ar:"ل1 • ل2 • ل3 (180 رصيد)"}},{id:"master",status:"coming_soon",names:{fr:"Master",en:"Master",ar:"ماستر"},subtitle:{fr:"M1 • M2 (120 cr.)",en:"M1 • M2 (120 cr.)",ar:"م1 • م2 (120 رصيد)"}}],Se=[{id:"informatique",status:"available",icon:"terminal",names:{fr:"Département d'Informatique",en:"Computer Science Department",ar:"قسم الإعلام الآلي"},shortNames:{fr:"Informatique",en:"Computer Science",ar:"الإعلام الآلي"},subtitle:{fr:"Licence L1 • L2 • L3",en:"Licence L1 • L2 • L3",ar:"ليسانس ل1 • ل2 • ل3"},cycles:{licence:[{id:"L1",status:"available",names:{fr:"L1",en:"L1",ar:"ل1"},semestersLabel:"S1 • S2",programId:"informatique-licence-L1"},{id:"L2",status:"available",names:{fr:"L2",en:"L2",ar:"ل2"},semestersLabel:"S3 • S4",programId:"informatique-licence-L2"},{id:"L3",status:"available",names:{fr:"L3",en:"L3",ar:"ل3"},semestersLabel:"S5 • S6",programId:"informatique-licence-L3-si"}],master:[{id:"M1",status:"coming_soon",names:{fr:"M1",en:"M1",ar:"م1"},semestersLabel:"S1 • S2",tracks:[{id:"master-placeholder",status:"coming_soon",names:{fr:"Spécialités Master",en:"Master tracks",ar:"تخصصات الماستر"}}]},{id:"M2",status:"coming_soon",names:{fr:"M2",en:"M2",ar:"م2"},semestersLabel:"S3 • S4",tracks:[{id:"master-placeholder",status:"coming_soon",names:{fr:"Spécialités Master",en:"Master tracks",ar:"تخصصات الماستر"}}]}]}},{id:"mathematiques",status:"coming_soon",icon:"functions",names:{fr:"Département de Mathématiques",en:"Mathematics Department",ar:"قسم الرياضيات"},shortNames:{fr:"Mathématiques",en:"Mathematics",ar:"الرياضيات"},subtitle:{fr:"Licence • Master",en:"Licence • Master",ar:"ليسانس • ماستر"},cycles:{licence:[],master:[]}},{id:"autres-departements",status:"coming_soon",icon:"school",names:{fr:"Autres départements",en:"Other departments",ar:"أقسام أخرى"},shortNames:{fr:"Autres",en:"Others",ar:"أخرى"},subtitle:{fr:"Physique • Chimie • Biologie • Génie Civil...",en:"Physics • Chemistry • Biology • Civil Eng...",ar:"الفيزياء • الكيمياء • البيولوجيا • الهندسة المدنية..."},cycles:{licence:[],master:[]}}];function ie(e){return!!(e&&Ne[e])}function At(e){return Ne[e]??null}function Tt(){return De}function Ee(){return Se}function Je(e){return(e==null?void 0:e.status)==="available"}function ne(e,r){var s;const o=Se.find(g=>g.id===r);if(!o)return[];const E=(s=o.cycles)==null?void 0:s[e];return Array.isArray(E)&&E.length>0?E:e==="master"?[{id:"M1",status:"coming_soon",names:{fr:"M1",en:"M1",ar:"م1"},semestersLabel:"S1 • S2"},{id:"M2",status:"coming_soon",names:{fr:"M2",en:"M2",ar:"م2"},semestersLabel:"S3 • S4"}]:[{id:"L1",status:"coming_soon",names:{fr:"L1",en:"L1",ar:"ل1"},semestersLabel:"S1 • S2"},{id:"L2",status:"coming_soon",names:{fr:"L2",en:"L2",ar:"ل2"},semestersLabel:"S3 • S4"},{id:"L3",status:"coming_soon",names:{fr:"L3",en:"L3",ar:"ل3"},semestersLabel:"S5 • S6"}]}function ve(e){return(e==null?void 0:e.status)==="available"&&ie(e.programId)}function _e(e){return!e||e.status!=="available"?!1:Array.isArray(e.tracks)&&e.tracks.length>0?e.tracks.some(r=>ve(r)):ie(e.programId)}function Ge(e,r,o){const s=ne(e,r).find(g=>g.id===o);return Array.isArray(s==null?void 0:s.tracks)?s.tracks:[]}function Ae(e,r,o,E=null){const s=Se.find(u=>u.id===r);if(!Je(s))return null;const a=ne(e,r).find(u=>u.id===o);if(!_e(a))return null;if(Array.isArray(a.tracks)&&a.tracks.length>0){const u=a.tracks.find(C=>C.id===E);return ve(u)?u.programId:null}return ie(a.programId)?a.programId:null}function je(e){const r=At(e);if(!r)return null;for(const o of Se)for(const[E,s]of Object.entries(o.cycles??{})){const g=De.find(a=>a.id===E);for(const a of s){if(a.programId===e)return{cycle:g,specialty:o,year:a,track:null,program:r};if(Array.isArray(a.tracks)){const u=a.tracks.find(C=>C.programId===e);if(u)return{cycle:g,specialty:o,year:a,track:u,program:r}}}}return{cycle:De[0],specialty:null,year:null,track:null,program:r}}function Mt(e=window.location.hash){const r=(e||"").replace(/^#/,""),[o,E=""]=r.split("?"),s=o.split("/").filter(Boolean),g=s[0]||"",a=s[1]?decodeURIComponent(s[1]):null,C=new URLSearchParams(E).get("sem"),_=C!==null&&/^\d+$/.test(C)?Number(C):null;return g==="calc"&&a?{view:"calc",programId:a,semIndex:_}:g==="result"&&a?{view:"result",programId:a,semIndex:null}:g==="select"?{view:"select",programId:null,semIndex:null}:{view:null,programId:null,semIndex:null}}function ae(e){const r=e.startsWith("#")?e:`#${e}`;window.location.hash===r?window.dispatchEvent(new HashChangeEvent("hashchange")):window.location.hash=r}function W(e,r="w-5 h-5"){return`<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" class="block shrink-0 ${r}" aria-hidden="true">${e}</svg>`}const N={logo:(e="w-12 h-12")=>`
    <svg xmlns="http://www.w3.org/2000/svg" viewBox="6 6 54 54" class="block shrink-0 ${e}" aria-hidden="true">
      <defs>
        <linearGradient id="icLogoBody" x1="0%" y1="0%" x2="0%" y2="100%">
          <stop offset="0%" stop-color="#354054" />
          <stop offset="100%" stop-color="#171D28" />
        </linearGradient>
        <linearGradient id="icLogoGold" x1="0%" y1="0%" x2="100%" y2="100%">
          <stop offset="0%" stop-color="#FFE49E" />
          <stop offset="55%" stop-color="#FFC665" />
          <stop offset="100%" stop-color="#D99126" />
        </linearGradient>
      </defs>
      <rect x="9" y="13" width="38" height="44" rx="8" fill="url(#icLogoBody)" stroke="#788EB2" stroke-opacity="0.7" stroke-width="1.4" />
      <rect x="13" y="17" width="30" height="14" rx="3.5" fill="#0A0E17" stroke="#425069" stroke-opacity="0.75" stroke-width="0.9" />
      <path d="M 22.5 27 A 5.2 5.2 0 1 1 30.5 27" fill="none" stroke="url(#icLogoGold)" stroke-width="2.1" stroke-linecap="round" />
      <circle cx="38.5" cy="26.5" r="1.5" fill="#4AE176" />
      <rect x="13" y="34" width="8.5" height="8" rx="2.2" fill="#262E3E" stroke="#4A5872" stroke-width="0.7" />
      <rect x="23.7" y="34" width="8.5" height="8" rx="2.2" fill="#262E3E" stroke="#4A5872" stroke-width="0.7" />
      <rect x="34.5" y="34" width="8.5" height="8" rx="2.2" fill="#262E3E" stroke="#4A5872" stroke-width="0.7" />
      <rect x="13" y="44" width="8.5" height="8" rx="2.2" fill="#262E3E" stroke="#4A5872" stroke-width="0.7" />
      <rect x="23.7" y="44" width="8.5" height="8" rx="2.2" fill="#262E3E" stroke="#4A5872" stroke-width="0.7" />
      <rect x="34.5" y="44" width="8.5" height="8" rx="2.2" fill="url(#icLogoGold)" />
      <path d="M 36.8 47 H 40.7 M 36.8 49.2 H 40.7" stroke="#2A1A00" stroke-width="1.4" stroke-linecap="round" />
      <g transform="translate(44, 15) rotate(22)">
        <path d="M -5.5 2 V 5.8 C -5.5 7.4 5.5 7.4 5.5 5.8 V 2 Z" fill="#C48828" />
        <path d="M 0 -4.8 L 11 0 L 0 4.8 L -11 0 Z" fill="url(#icLogoGold)" stroke="#FFF0C3" stroke-opacity="0.65" stroke-width="0.6" />
        <circle cx="0" cy="0" r="1.1" fill="#FFF5D7" />
        <path d="M 0 0 L 6.5 4.2 L 5.8 9.2" fill="none" stroke="#FFDE94" stroke-width="1" stroke-linecap="round" />
        <circle cx="5.8" cy="9.6" r="1.4" fill="#E5A93C" />
      </g>
    </svg>
  `,home:(e="w-5 h-5")=>W('<path d="M15 21v-8a1 1 0 0 0-1-1h-4a1 1 0 0 0-1 1v8"/><path d="M3 10a2 2 0 0 1 .709-1.528l7-5.999a2 2 0 0 1 2.582 0l7 5.999A2 2 0 0 1 21 10v9a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2z"/>',e),school:(e="w-4 h-4")=>W('<path d="M22 10v6M2 10l10-5 10 5-10 5z"/><path d="M6 12v5c3 3 9 3 12 0v-5"/>',e),sun:(e="w-5 h-5")=>W('<circle cx="12" cy="12" r="4"/><path d="M12 2v2M12 20v2M4.93 4.93l1.41 1.41M17.66 17.66l1.41 1.41M2 12h2M20 12h2M6.34 17.66l-1.41 1.41M19.07 4.93l-1.41 1.41"/>',e),moon:(e="w-5 h-5")=>W('<path d="M12 3a6 6 0 0 0 9 9 9 9 0 1 1-9-9Z"/>',e),search:(e="w-5 h-5")=>W('<circle cx="11" cy="11" r="8"/><path d="m21 21-4.3-4.3"/>',e),terminal:(e="w-5 h-5")=>W('<polyline points="4 17 10 11 4 5"/><line x1="12" x2="20" y1="19" y2="19"/>',e),functions:(e="w-5 h-5")=>W('<path d="M18 4H7l6 8-6 8h11"/>',e),arrowForward:(e="w-5 h-5")=>W('<path d="M5 12h14"/><path d="m12 5 7 7-7 7"/>',e),arrowBack:(e="w-4 h-4")=>W('<path d="M19 12H5"/><path d="m12 19-7-7 7-7"/>',e),filePdf:(e="w-5 h-5")=>W('<path d="M15 2H6a2 2 0 0 0-2 2v16a2 2 0 0 0 2 2h12a2 2 0 0 0 2-2V7Z"/><path d="M14 2v4a2 2 0 0 0 2 2h4"/><path d="M10 9H8"/><path d="M16 13H8"/><path d="M16 17H8"/>',e),edit:(e="w-3.5 h-3.5")=>W('<path d="M12 20h9"/><path d="M16.5 3.5a2.12 2.12 0 0 1 3 3L7 19l-4 1 1-4Z"/>',e),expandMore:(e="w-5 h-5")=>W('<path d="m6 9 6 6 6-6"/>',e),expandLess:(e="w-5 h-5")=>W('<path d="m18 15-6-6-6 6"/>',e),close:(e="w-5 h-5")=>W('<path d="M18 6 6 18"/><path d="m6 6 12 12"/>',e),verified:(e="w-4 h-4")=>W('<path d="M3.85 8.62a4 4 0 0 1 4.78-4.77 4 4 0 0 1 6.74 0 4 4 0 0 1 4.78 4.78 4 4 0 0 1 0 6.74 4 4 0 0 1-4.77 4.78 4 4 0 0 1-6.75 0 4 4 0 0 1-4.78-4.77 4 4 0 0 1 0-6.76Z"/><path d="m9 12 2 2 4-4"/>',e),clock:(e="w-4 h-4")=>W('<circle cx="12" cy="12" r="10"/><polyline points="12 6 12 12 16 14"/>',e),alert:(e="w-4 h-4")=>W('<circle cx="12" cy="12" r="10"/><line x1="12" x2="12" y1="8" y2="12"/><line x1="12" x2="12.01" y1="16" y2="16"/>',e),share:(e="w-5 h-5")=>W('<circle cx="18" cy="5" r="3"/><circle cx="6" cy="12" r="3"/><circle cx="18" cy="19" r="3"/><line x1="8.59" x2="15.42" y1="13.51" y2="17.49"/><line x1="15.41" x2="8.59" y1="6.51" y2="10.49"/>',e),reset:(e="w-5 h-5")=>W('<path d="M3 12a9 9 0 1 0 9-9 9.75 9.75 0 0 0-6.74 2.74L3 8"/><path d="M3 3v5h5"/>',e)},Ft=["ex","td","tp","cc","jury"],ce={licence:{passAverage:10,debtMinCredits:30},master:{passAverage:10,debtMinCredits:30}};function It(e="licence"){return ce[e]??ce.licence}function ge(e){return Math.round((e+Number.EPSILON*Math.max(1,Math.abs(e)))*100)/100}function V(e){return e==null||Number.isNaN(e)?"--":ge(e).toFixed(2)}function Ze(e){if(e===""||e===null||e===void 0)return{entered:!1,value:0};if(typeof e=="number")return Number.isFinite(e)?{entered:!0,value:e}:{entered:!1,value:0};if(typeof e=="string"){const r=e.trim().replace(",",".");if(r==="")return{entered:!1,value:0};const o=Number(r);return Number.isFinite(o)?{entered:!0,value:o}:{entered:!1,value:0}}return{entered:!1,value:0}}function Qe(e,r=!1){var o;return(o=e==null?void 0:e.tp)!=null&&o.optional&&r&&e.tp.weights?e.tp.weights:e.weights}function de(e,r=!1){const o=Qe(e,r);return Ft.filter(E=>Object.prototype.hasOwnProperty.call(o,E))}function Pt(e,r={},o=!1,E=ce.licence){const s=Qe(e,o),g=de(e,o);let a=0,u=!1;for(const M of g){const{entered:T,value:j}=Ze(r[M]);T&&(u=!0),a+=s[M]*j}const C=u?a:0,_=u?ge(C):null,I=u?_>=E.passAverage:!1;return{id:e.id,coef:e.coef,credits:e.credits,hasGrades:u,rawAverage:C,average:_,passed:I,earnedCredits:I?e.credits:0,activeWeights:s,activeKeys:g}}function Dt(e,r={},o={},E=ce.licence){const s=e.modules.map(w=>Pt(w,r[w.id],!!o[w.id],E)),g=s.reduce((w,F)=>w+F.coef,0),a=s.reduce((w,F)=>w+F.credits,0),u=s.some(w=>w.hasGrades),C=s.reduce((w,F)=>w+F.rawAverage*F.coef,0),_=u&&g>0?C/g:0,I=u?ge(_):null,M=u?I>=E.passAverage:!1,T=s.reduce((w,F)=>w+F.earnedCredits,0),j=u?M?a:T:0;return{id:e.id,type:e.type,hasGrades:u,totalCoef:g,totalCredits:a,rawAverage:_,average:I,passed:M,ownEarnedCredits:j,earnedCredits:j,modules:s}}function _t(e,r={},o={},E=ce.licence){const s=e.ues.map(w=>Dt(w,r,o,E)),g=s.reduce((w,F)=>w+F.totalCoef,0),a=s.reduce((w,F)=>w+F.totalCredits,0),u=s.some(w=>w.hasGrades),C=s.reduce((w,F)=>w+F.modules.reduce((O,Z)=>O+Z.rawAverage*Z.coef,0),0),_=u&&g>0?C/g:0,I=u?ge(_):null,M=u?I>=E.passAverage:!1,T=M?s.map(w=>({...w,earnedCredits:w.totalCredits})):s,j=u?M?a:T.reduce((w,F)=>w+F.ownEarnedCredits,0):0;return{id:e.id,hasGrades:u,totalCoef:g,totalCredits:a,rawAverage:_,average:I,passed:M,earnedCredits:j,ues:T}}function be(e,r={},o={}){const E=o.cycle??"licence",s=It(E),g=r.grades??{},a=r.tpEnabled??{},u=e.semesters.map(w=>_t(w,g,a,s)),C=u.reduce((w,F)=>w+F.totalCredits,0),_=u.reduce((w,F)=>w+F.earnedCredits,0),I=u.length>0&&u.every(w=>w.hasGrades);let M=null,T=null,j="pending";return I&&(M=u.reduce((w,F)=>w+F.rawAverage,0)/u.length,T=ge(M),T>=s.passAverage?j="admis":_>=s.debtMinCredits?j="dettes":j="ajourne"),{id:e.id,cycle:E,config:s,semesters:u,totalCredits:C,annualCredits:_,hasAllSemesters:I,rawAnnualAverage:M,annualAverage:T,verdict:j}}function qt(e,r={}){var s;if(!((s=e==null?void 0:e.semesters)!=null&&s.length))return!1;const o=r.grades??{},E=r.tpEnabled??{};for(const g of e.semesters)for(const a of g.ues)for(const u of a.modules){const C=de(u,!!E[u.id]),_=o[u.id]??{};for(const I of C)if(!Ze(_[I]).entered)return!1}return!0}function Xe(e,r=0){const o=typeof(e==null?void 0:e.id)=="string"?e.id.match(/\d+/):null;return o?Number(o[0]):r+1}function xe(e,r=0){const o=Xe(e,r);return c("semesterTab",{n:o})}function n(e){return String(e).replaceAll("&","&amp;").replaceAll("<","&lt;").replaceAll(">","&gt;").replaceAll('"',"&quot;").replaceAll("'","&#39;")}function ke(){return`
    <footer class="mt-auto pt-gutter-sm pb-gutter-xs text-center">
      <p class="font-label text-label-sm text-light-on-surface-variant dark:text-dark-on-surface-variant">
        ${n(c("footerText"))}
      </p>
    </footer>
  `}function Rt(e){const r=Ue().toUpperCase(),o=e!=="light";return`
    <div class="flex items-center gap-gutter-sm shrink-0">
      <button
        type="button"
        data-action="cycle-lang"
        aria-label="${n(c("switchLangLabel"))}"
        class="inline-flex items-center justify-center px-gutter-md min-h-[44px] min-w-[44px] rounded-full bg-light-surface-container dark:bg-dark-surface-container border border-light-outline-variant/40 dark:border-white/10 text-light-on-surface dark:text-dark-on-surface hover:border-brand-gold/50 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-brand-gold transition-colors duration-state-change"
      >
        <span class="font-label text-label-sm leading-none">${n(r)}</span>
      </button>

      <button
        type="button"
        data-action="toggle-theme"
        aria-label="${n(c("switchThemeLabel"))}"
        class="inline-flex items-center justify-center min-h-[44px] min-w-[44px] rounded-full bg-light-surface-container dark:bg-dark-surface-container border border-light-outline-variant/40 dark:border-white/10 text-light-on-surface dark:text-dark-on-surface hover:border-brand-gold/50 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-brand-gold transition-colors duration-state-change"
      >
        ${o?N.sun("w-5 h-5"):N.moon("w-5 h-5")}
      </button>
    </div>
  `}function ye({leftHtml:e="",theme:r}){return`
    <div class="grid grid-cols-[1fr_auto_1fr] items-center gap-2 w-full">
      <div class="justify-self-start min-w-0 max-w-full">
        ${e}
      </div>
      <div class="justify-self-center shrink-0">
        ${N.logo("w-10 h-10")}
      </div>
      <div class="justify-self-end shrink-0">
        ${Rt(r)}
      </div>
    </div>
  `}function et(e){switch(e){case"UEF":return{badge:"bg-brand-gold/20 text-light-primary dark:text-dark-primary border border-brand-gold/30",accent:"border-s-4 border-s-brand-gold"};case"UEM":return{badge:"bg-brand-slate/20 text-light-secondary dark:text-dark-secondary border border-brand-slate/30",accent:"border-s-4 border-s-brand-slate"};case"UED":return{badge:"bg-brand-violet/20 text-light-tertiary dark:text-dark-tertiary border border-brand-violet/30",accent:"border-s-4 border-s-brand-violet"};case"UET":default:return{badge:"bg-brand-teal/20 text-teal-700 dark:text-brand-teal border border-brand-teal/30",accent:"border-s-4 border-s-brand-teal"}}}function J(e){return e==null?"text-light-on-surface-variant dark:text-dark-on-surface-variant":e>=10?"text-light-success dark:text-dark-success":"text-light-danger dark:text-dark-danger"}function Ut(e){switch(e){case"admis":return{classes:"bg-light-success-container/40 dark:bg-dark-success-container/70 border-light-success/40 dark:border-dark-success/40 text-light-success dark:text-dark-success",icon:N.verified("w-4 h-4"),label:c("verdict_admis")};case"dettes":return{classes:"bg-light-warning-container/60 dark:bg-dark-warning-container/70 border-light-warning/40 dark:border-dark-warning/40 text-light-warning dark:text-dark-warning",icon:N.alert("w-4 h-4"),label:c("verdict_dettes")};case"ajourne":return{classes:"bg-light-danger-container/50 dark:bg-dark-danger-container/70 border-light-danger/40 dark:border-dark-danger/40 text-light-danger dark:text-dark-danger",icon:N.alert("w-4 h-4"),label:c("verdict_ajourne")};default:return{classes:"bg-light-surface-container-high dark:bg-dark-surface-container-high border-light-outline-variant/40 dark:border-white/15 text-light-on-surface-variant dark:text-dark-on-surface-variant",icon:N.clock("w-4 h-4"),label:c("verdict_pending")}}}function qe(e,r="sm"){const o=Ut(e),E=r==="lg"?"px-gutter-lg py-gutter-xs":"px-gutter-md py-gutter-xs",s=r==="lg"?"text-label-lg":"text-label-sm";return`
    <span role="status" class="inline-flex items-center gap-gutter-xs whitespace-nowrap ${E} rounded-full border ${o.classes}">
      ${o.icon}
      <span class="font-label ${s} uppercase tracking-wider leading-none">${n(o.label)}</span>
    </span>
  `}function tt(e){if(!e)return"";const r=[];if(e.specialty&&r.push(B(e.specialty.shortNames??e.specialty.names)),e.year&&r.push(B(e.year.names)),e.track){const o=e.track.shortName?B(e.track.shortName):B(e.track.names);r.push(o)}return r.join(" • ")}function Nt({getTheme:e,onToggleTheme:r,onCycleLang:o,onSelectProgram:E,initialProgramId:s}){var O,Z,re,Q;const g=s?je(s):null,a={page:"departments",cycleId:((O=g==null?void 0:g.cycle)==null?void 0:O.id)??"licence",specialtyId:((Z=g==null?void 0:g.specialty)==null?void 0:Z.id)??"informatique",yearId:((re=g==null?void 0:g.year)==null?void 0:re.id)??"L1",trackId:((Q=g==null?void 0:g.track)==null?void 0:Q.id)??null,searchQuery:""};let u=null;function C(){const A=ne(a.cycleId,a.specialtyId);let D=A.find(l=>l.id===a.yearId);D||(D=A.find(l=>_e(l))??A[0]??null,a.yearId=(D==null?void 0:D.id)??null);const P=D?Ge(a.cycleId,a.specialtyId,D.id):[];if(P.length>0){if(!P.find(m=>m.id===a.trackId)){const m=P.find(t=>ve(t))??P[0];a.trackId=(m==null?void 0:m.id)??null}}else a.trackId=null}C();function _(){const D=Ee().find(y=>y.id===a.specialtyId),l=ne(a.cycleId,a.specialtyId).find(y=>y.id===a.yearId),t=(l?Ge(a.cycleId,a.specialtyId,l.id):[]).find(y=>y.id===a.trackId),v=[];return D&&v.push(B(D.shortNames??D.names)),l&&v.push(B(l.names)),t&&ve(t)&&v.push(t.shortName?B(t.shortName):B(t.names)),v.join(" ")}function I(){const A=a.searchQuery.trim().toLowerCase(),D=Ee().filter(P=>{var m,t,v,y,b,q,f,d,S;return A?[(m=P.names)==null?void 0:m.fr,(t=P.names)==null?void 0:t.en,(v=P.names)==null?void 0:v.ar,(y=P.shortNames)==null?void 0:y.fr,(b=P.shortNames)==null?void 0:b.en,(q=P.shortNames)==null?void 0:q.ar,(f=P.subtitle)==null?void 0:f.fr,(d=P.subtitle)==null?void 0:d.en,(S=P.subtitle)==null?void 0:S.ar].filter(Boolean).join(" ").toLowerCase().includes(A):!0});return D.length===0?`
        <p class="text-center py-gutter-lg font-body text-body-md text-light-on-surface-variant dark:text-dark-on-surface-variant">
          ${n(c("noSpecialtyResults"))}
        </p>
      `:D.map(P=>{const l=Je(P),m=N[P.icon]??N.school,t=l?"bg-light-surface-container-lowest dark:bg-dark-surface-container border-brand-gold/60 hover:border-brand-gold active:scale-[0.985]":"bg-light-surface-container-low dark:bg-dark-surface-container-low border-light-outline-variant/40 dark:border-white/10 opacity-75 cursor-not-allowed";return`
          <button
            type="button"
            data-spec="${n(P.id)}"
            ${l?"":'disabled aria-disabled="true"'}
            class="w-full rounded-card border p-4 sm:p-5 text-start flex items-center justify-between gap-3 min-h-[72px] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-brand-gold transition-transform duration-state-change ${t}"
          >
            <div class="flex items-center gap-3.5 min-w-0">
              <span class="inline-flex items-center justify-center w-11 h-11 rounded-lg shrink-0 ${l?"bg-brand-gold/15 text-light-primary dark:text-dark-primary border border-brand-gold/30":"bg-light-surface-container-high dark:bg-dark-surface-container-high text-light-on-surface-variant dark:text-dark-on-surface-variant"}">
                ${m("w-5 h-5")}
              </span>
              <div class="flex flex-col gap-0.5 min-w-0">
                <span class="font-title text-title-sm text-light-on-surface dark:text-dark-on-surface truncate">
                  ${n(B(P.names))}
                </span>
                <span class="font-label text-label-sm text-light-on-surface-variant dark:text-dark-on-surface-variant truncate">
                  ${n(B(P.subtitle))}
                </span>
              </div>
            </div>

            ${l?`<span class="rtl:rotate-180 inline-flex items-center justify-center w-9 h-9 rounded-full bg-gradient-to-r from-dark-primary to-brand-gold text-dark-background shrink-0">
                    ${N.arrowForward("w-4 h-4")}
                  </span>`:`<span class="shrink-0 px-2.5 py-1 rounded-full bg-light-surface-container-high dark:bg-dark-surface-container-high text-light-on-surface-variant dark:text-dark-on-surface-variant font-label text-label-sm whitespace-nowrap">
                    ${n(c("comingSoon"))}
                  </span>`}
          </button>
        `}).join("")}function M(A,D=!1){var t,v;const P=`
      <div class="inline-flex items-center gap-1.5 px-3 min-h-[40px] rounded-full bg-light-surface-container dark:bg-dark-surface-container border border-light-outline-variant/40 dark:border-white/10 max-w-full">
        <span class="text-brand-gold shrink-0">${N.school("w-4 h-4")}</span>
        <span class="font-label text-label-sm text-light-on-surface dark:text-dark-on-surface truncate">LMD</span>
      </div>
    `;A.innerHTML=`
      <div class="${D?"ic-screen-enter ":""}relative min-h-screen w-full overflow-x-hidden flex flex-col">
        <div class="relative z-10 w-full max-w-lg md:max-w-2xl mx-auto px-4 sm:px-page-margin pt-gutter-lg pb-gutter-xl flex-1 flex flex-col gap-gutter-lg">
          ${ye({leftHtml:P,theme:e()})}

          <!-- Home Welcome Hero Card -->
          <section class="rounded-card bg-light-surface-container-lowest dark:bg-dark-surface-container border border-light-outline-variant/50 dark:border-white/10 p-5 flex flex-col gap-3 shadow-sm">
            <div class="flex items-center justify-between gap-3">
              <div class="min-w-0">
                <span class="font-label text-label-sm text-brand-gold uppercase tracking-wider">
                  ${n(c("systemBadge"))}
                </span>
                <h1 class="font-display text-display-lg-mobile md:text-display-lg tracking-tight infocalc-title-gradient leading-tight">
                  ${n(c("appName"))}
                </h1>
              </div>
              <div class="shrink-0">
                ${N.logo("w-14 h-14")}
              </div>
            </div>

            <p class="font-body text-body-md text-light-on-surface-variant dark:text-dark-on-surface-variant leading-relaxed">
              ${n(c("heroSubtitle"))}
            </p>

            <div class="flex flex-wrap items-center gap-2 pt-1">
              <span class="inline-flex items-center gap-1 px-2.5 py-1 rounded-full bg-light-success-container/70 dark:bg-dark-success-container/50 text-light-success dark:text-dark-success font-label text-label-sm">
                ${N.verified("w-3.5 h-3.5")}
                <span>${n(c("homeTagExact"))}</span>
              </span>
              <span class="inline-flex items-center gap-1 px-2.5 py-1 rounded-full bg-light-secondary-container/70 dark:bg-dark-secondary-container/60 text-light-secondary dark:text-dark-secondary font-label text-label-sm">
                ${N.clock("w-3.5 h-3.5")}
                <span>${n(c("homeTagOffline"))}</span>
              </span>
              <span class="inline-flex items-center gap-1 px-2.5 py-1 rounded-full bg-brand-gold/15 text-light-primary dark:text-dark-primary font-label text-label-sm">
                ${N.filePdf("w-3.5 h-3.5")}
                <span>${n(c("homeTagPdf"))}</span>
              </span>
            </div>
          </section>

          <!-- Departments Section -->
          <section class="flex flex-col gap-gutter-md" aria-labelledby="dep-heading">
            <div class="flex items-center justify-between gap-2">
              <h2 id="dep-heading" class="font-title text-title-sm text-light-on-surface dark:text-dark-on-surface">
                ${n(c("departmentsTitle"))}
              </h2>
            </div>

            <label class="relative flex items-center w-full">
              <span class="sr-only">${n(c("searchSpecialtyLabel"))}</span>
              <span class="absolute start-4 text-light-on-surface-variant dark:text-dark-on-surface-variant pointer-events-none inline-flex items-center">
                ${N.search("w-4 h-4")}
              </span>
              <input
                id="specialty-search"
                type="search"
                value="${n(a.searchQuery)}"
                placeholder="${n(c("searchSpecialtyPlaceholder"))}"
                class="w-full min-h-[44px] rounded-full bg-light-surface-container-lowest dark:bg-dark-surface-container border border-light-outline-variant/50 dark:border-white/10 ps-11 pe-4 py-gutter-sm font-body text-body-md text-light-on-surface dark:text-dark-on-surface placeholder:text-light-outline dark:placeholder:text-dark-outline focus:outline-none focus:border-brand-gold focus:ring-2 focus:ring-brand-gold/35"
              />
            </label>

            <div id="specialty-grid" class="flex flex-col gap-gutter-md">
              ${I()}
            </div>
          </section>

          ${ke()}
        </div>
      </div>
    `,(t=A.querySelector('[data-action="cycle-lang"]'))==null||t.addEventListener("click",()=>{o(),F(A)}),(v=A.querySelector('[data-action="toggle-theme"]'))==null||v.addEventListener("click",()=>{r(),F(A)});const l=A.querySelector("#specialty-search"),m=A.querySelector("#specialty-grid");l&&m&&l.addEventListener("input",y=>{a.searchQuery=y.target.value,m.innerHTML=I(),T(A)}),T(A)}function T(A){A.querySelectorAll("[data-spec]").forEach(D=>{D.addEventListener("click",()=>{D.disabled||(a.specialtyId=D.dataset.spec,a.cycleId="licence",a.yearId=null,a.trackId=null,a.page="years",F(A))})})}function j(A){const D=Ae("licence",a.specialtyId,a.yearId,a.trackId),P=D?c("continueCta",{label:_()}):c("selectAvailablePrompt");A.querySelectorAll("[data-year]").forEach(m=>{if(m.disabled)return;const t=m.dataset.year===a.yearId;m.setAttribute("aria-pressed",t?"true":"false"),m.className=`min-h-[64px] rounded-card border p-3 flex flex-col items-center justify-center gap-0.5 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-brand-gold transition-colors transition-transform duration-state-change active:scale-[0.97] ${t?"bg-gradient-to-br from-dark-primary to-brand-gold text-dark-background border-brand-gold shadow-sm":"bg-light-surface-container-low dark:bg-dark-surface-container-high border-light-outline-variant/50 dark:border-white/10 text-light-on-surface dark:text-dark-on-surface hover:border-brand-gold/50"}`;const v=m.querySelector("[data-year-sub]");v&&(v.className=`font-mono text-mono-sm ${t?"text-dark-background/80":"text-light-on-surface-variant dark:text-dark-on-surface-variant"}`)});const l=A.querySelector("#continue-cta");if(l){const m=l.querySelector("[data-cta-label]");m&&(m.textContent=P),l.disabled=!D}}function w(A,D=!1){var S,i,p,x,$;C();const P=Ee().find(h=>h.id===a.specialtyId),l=Tt(),m=l.find(h=>h.id==="licence"),t=l.find(h=>h.id==="master"),v=ne("licence",a.specialtyId),y=ne("master",a.specialtyId),b=((S=y[0])==null?void 0:S.tracks)??[],q=Ae("licence",a.specialtyId,a.yearId,a.trackId),f=q?c("continueCta",{label:_()}):c("selectAvailablePrompt"),d=`
      <button
        type="button"
        id="back-to-departments"
        aria-label="${n(c("backToDepartments"))}"
        class="inline-flex items-center gap-1.5 px-3 min-h-[44px] rounded-full bg-light-surface-container dark:bg-dark-surface-container border border-light-outline-variant/40 dark:border-white/10 text-light-on-surface dark:text-dark-on-surface hover:border-brand-gold/50 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-brand-gold transition-colors duration-state-change max-w-full"
      >
        <span class="rtl:rotate-180 inline-flex items-center shrink-0">${N.arrowBack("w-4 h-4")}</span>
        <span class="font-label text-label-sm truncate">${n(c("backToDepartments"))}</span>
      </button>
    `;A.innerHTML=`
      <div class="${D?"ic-screen-enter ":""}relative min-h-screen w-full overflow-x-hidden flex flex-col">
        <div class="relative z-10 w-full max-w-lg md:max-w-2xl mx-auto px-4 sm:px-page-margin pt-gutter-lg pb-gutter-xl flex-1 flex flex-col gap-gutter-lg">
          ${ye({leftHtml:d,theme:e()})}

          <!-- Chosen Department Header -->
          <section class="flex items-center gap-3 pt-1">
            <span class="inline-flex items-center justify-center w-11 h-11 rounded-lg bg-brand-gold/15 text-light-primary dark:text-dark-primary border border-brand-gold/30 shrink-0">
              ${(N[P==null?void 0:P.icon]??N.terminal)("w-5 h-5")}
            </span>
            <div class="min-w-0">
              <span class="font-label text-label-sm text-brand-gold uppercase tracking-wider">
                ${n(c("systemBadge"))}
              </span>
              <h1 class="font-headline text-headline-lg text-light-on-surface dark:text-dark-on-surface truncate">
                ${n(B(P==null?void 0:P.names))}
              </h1>
            </div>
          </section>

          <!-- Licence Section (L1, L2, L3) -->
          <section class="rounded-card bg-light-surface-container-lowest dark:bg-dark-surface-container border border-light-outline-variant/50 dark:border-white/10 p-4 sm:p-5 flex flex-col gap-gutter-md" aria-labelledby="licence-heading">
            <div>
              <h2 id="licence-heading" class="font-headline text-headline-md text-light-on-surface dark:text-dark-on-surface">
                ${n(B(m==null?void 0:m.names))}
              </h2>
              <p class="font-label text-label-sm text-light-on-surface-variant dark:text-dark-on-surface-variant">
                ${n(B(m==null?void 0:m.subtitle))}
              </p>
            </div>

            <div class="grid grid-cols-3 gap-gutter-sm">
              ${v.map(h=>{const k=_e(h),L=k&&h.id===a.yearId;return`
                    <button
                      type="button"
                      data-year="${n(h.id)}"
                      ${k?"":'disabled aria-disabled="true"'}
                      aria-pressed="${L?"true":"false"}"
                      class="min-h-[64px] rounded-card border p-3 flex flex-col items-center justify-center gap-0.5 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-brand-gold transition-transform duration-state-change active:scale-[0.97] ${L?"bg-gradient-to-br from-dark-primary to-brand-gold text-dark-background border-brand-gold shadow-sm":k?"bg-light-surface-container-low dark:bg-dark-surface-container-high border-light-outline-variant/50 dark:border-white/10 text-light-on-surface dark:text-dark-on-surface hover:border-brand-gold/50":"bg-light-surface-container-low/60 dark:bg-dark-surface-container-low/50 border-light-outline-variant/20 dark:border-white/5 text-light-outline dark:text-dark-outline opacity-60 cursor-not-allowed"}"
                    >
                      <span class="font-mono text-mono-md font-bold">${n(B(h.names))}</span>
                      ${h.semestersLabel?`<span data-year-sub class="font-mono text-mono-sm ${L?"text-dark-background/80":"text-light-on-surface-variant dark:text-dark-on-surface-variant"}">${n(h.semestersLabel)}</span>`:""}
                    </button>
                  `}).join("")}
            </div>

            <button
              type="button"
              id="continue-cta"
              ${q?"":"disabled"}
              class="w-full min-h-[50px] inline-flex items-center justify-center gap-gutter-sm px-gutter-xl py-gutter-md rounded-full font-label transition-transform duration-state-change focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-brand-gold ${q?"bg-gradient-to-r from-dark-primary to-brand-gold text-dark-background hover:opacity-95 active:scale-[0.98]":"bg-light-surface-container-high dark:bg-dark-surface-container-high text-light-outline dark:text-dark-outline cursor-not-allowed opacity-70"}"
            >
              <span data-cta-label class="text-label-lg">${n(f)}</span>
              <span class="rtl:rotate-180 inline-flex items-center">${N.arrowForward("w-5 h-5")}</span>
            </button>
          </section>

          <!-- Master Section (Specialties first, then M1 / M2 — Coming Soon) -->
          <section class="rounded-card bg-light-surface-container-low dark:bg-dark-surface-container-low border border-light-outline-variant/40 dark:border-white/10 p-4 sm:p-5 flex flex-col gap-gutter-md opacity-80" aria-labelledby="master-heading">
            <div class="flex items-center justify-between gap-2">
              <div>
                <h2 id="master-heading" class="font-headline text-headline-md text-light-on-surface dark:text-dark-on-surface">
                  ${n(B(t==null?void 0:t.names))}
                </h2>
                <p class="font-label text-label-sm text-light-on-surface-variant dark:text-dark-on-surface-variant">
                  ${n(B(t==null?void 0:t.subtitle))}
                </p>
              </div>
              <span class="px-2.5 py-1 rounded-full bg-light-surface-container-high dark:bg-dark-surface-container-high text-light-on-surface-variant dark:text-dark-on-surface-variant font-label text-label-sm whitespace-nowrap">
                ${n(c("comingSoon"))}
              </span>
            </div>

            <div class="flex flex-col gap-1.5">
              <span class="font-label text-label-sm text-light-on-surface-variant dark:text-dark-on-surface-variant">
                ${n(c("stepTrackTitle"))}
              </span>
              <div class="w-full rounded-card border border-light-outline-variant/30 dark:border-white/10 bg-light-surface-container dark:bg-dark-surface-container px-4 py-3 flex items-center justify-between gap-2">
                <span class="font-body text-body-md text-light-on-surface-variant dark:text-dark-on-surface-variant">
                  ${n(b[0]?B(b[0].names):c("masterSpecialtiesLabel"))}
                </span>
                <span class="px-2 py-0.5 rounded-full bg-light-surface-container-high dark:bg-dark-surface-container-high text-light-on-surface-variant dark:text-dark-on-surface-variant font-label text-label-sm whitespace-nowrap">
                  ${n(c("comingSoon"))}
                </span>
              </div>
            </div>

            <div class="grid grid-cols-2 gap-gutter-sm">
              ${y.map(h=>`
                <button
                  type="button"
                  data-year="${n(h.id)}"
                  disabled
                  aria-disabled="true"
                  class="min-h-[54px] rounded-card border border-light-outline-variant/25 dark:border-white/5 bg-light-surface-container dark:bg-dark-surface-container px-3 py-2 flex flex-col items-center justify-center gap-0.5 text-light-outline dark:text-dark-outline cursor-not-allowed"
                >
                  <span class="font-mono text-mono-md">${n(B(h.names))}</span>
                  <span class="font-label text-label-sm opacity-80">${n(c("comingSoon"))}</span>
                </button>
              `).join("")}
            </div>
          </section>

          ${ke()}
        </div>
      </div>
    `,(i=A.querySelector('[data-action="cycle-lang"]'))==null||i.addEventListener("click",()=>{o(),F(A)}),(p=A.querySelector('[data-action="toggle-theme"]'))==null||p.addEventListener("click",()=>{r(),F(A)}),(x=A.querySelector("#back-to-departments"))==null||x.addEventListener("click",()=>{a.page="departments",F(A)}),A.querySelectorAll("[data-year]").forEach(h=>{h.addEventListener("click",()=>{h.disabled||(a.cycleId="licence",a.yearId=h.dataset.year,a.trackId=null,j(A))})}),($=A.querySelector("#continue-cta"))==null||$.addEventListener("click",()=>{const h=Ae("licence",a.specialtyId,a.yearId,a.trackId);h&&E(h)})}function F(A){const D=u!==null&&u!==a.page,P=u===null;u=a.page;const l=P||D,m=()=>{a.page==="departments"?M(A,l):w(A,l)};D&&typeof document.startViewTransition=="function"?document.startViewTransition(m):m()}return{render:F}}const jt=/^\d*(?:[.,]\d{0,2})?$/;function le(e){var r;return typeof((r=globalThis.CSS)==null?void 0:r.escape)=="function"?globalThis.CSS.escape(e):String(e).replace(/[^a-zA-Z0-9_-]/g,"\\$&")}function Bt(e){const r=String(e??"").trim();if(r==="")return{valid:!0,isEmpty:!0,normalized:""};if(!jt.test(r))return{valid:!1,isEmpty:!1,normalized:r};if(r==="."||r===",")return{valid:!1,isEmpty:!1,normalized:r};const o=Number(r.replace(",","."));return!Number.isFinite(o)||o<0||o>20?{valid:!1,isEmpty:!1,normalized:r}:{valid:!0,isEmpty:!1,normalized:r}}function Ht({programId:e,initialSemIndex:r=0,getTheme:o,onToggleTheme:E,onCycleLang:s,onChangeProgram:g}){const a=je(e);if(!a)return null;const{program:u,cycle:C}=a;let _=Number.isInteger(r)&&r>=0&&r<u.semesters.length?r:0;const I=new Set;for(const d of u.semesters)for(const S of d.ues)I.add(S.id);let M=Ye(u.id),T=!1;const j=new Map;function w(){gt(u.id,M)}function F(d,S){var p,x;const i=`${d}:${S}`;return j.has(i)?j.get(i):((x=(p=M.grades)==null?void 0:p[d])==null?void 0:x[S])??""}function O(d,S){return S.some(i=>j.has(`${d}:${i}`))}const Z={ex:{label:"text-light-primary dark:text-dark-primary",focus:"focus:border-brand-gold focus:ring-brand-gold/35"},td:{label:"text-light-secondary dark:text-dark-secondary",focus:"focus:border-brand-slate focus:ring-brand-slate/35"},tp:{label:"text-teal-700 dark:text-brand-teal",focus:"focus:border-brand-teal focus:ring-brand-teal/35"},cc:{label:"text-light-tertiary dark:text-dark-tertiary",focus:"focus:border-brand-violet focus:ring-brand-violet/35"},jury:{label:"text-light-warning dark:text-dark-warning",focus:"focus:border-brand-gold focus:ring-brand-gold/35"}};function re(d,S){return`
      <div class="grid ${S.length===1?"grid-cols-1":S.length===3?"grid-cols-3":"grid-cols-2"} gap-gutter-sm mod-inputs-grid">
        ${S.map(p=>{const x=`${d.id}:${p}`,$=j.has(x),h=F(d.id,p),k=Z[p]??Z.ex,L=$?"border-light-danger dark:border-dark-danger ring-2 ring-light-danger/30 dark:ring-dark-danger/30":`border-light-outline-variant/50 dark:border-white/10 ${k.focus} focus:ring-2`;return`
              <label class="flex flex-col gap-1">
                <span class="font-label text-label-sm ${k.label} text-center truncate">
                  ${n(c(`weight_${p}`))}
                </span>
                <input
                  type="text"
                  inputmode="decimal"
                  autocomplete="off"
                  autocorrect="off"
                  autocapitalize="off"
                  spellcheck="false"
                  dir="ltr"
                  placeholder="0.00"
                  value="${n(h)}"
                  data-mod-id="${n(d.id)}"
                  data-weight-key="${n(p)}"
                  aria-invalid="${$?"true":"false"}"
                  class="grade-input w-full h-12 rounded-input bg-light-surface-container-low dark:bg-dark-surface-container-lowest border text-center font-mono text-mono-md tabular-nums px-2 focus:outline-none transition-colors duration-state-change ${L}"
                />
              </label>
            `}).join("")}
      </div>
    `}function Q(d){return d.hasGrades?d.passed?"bg-light-success-container/20 dark:bg-dark-success-container/35 border-light-success/40 dark:border-dark-success/40":"bg-light-danger-container/20 dark:bg-dark-danger-container/35 border-light-danger/40 dark:border-dark-danger/40":"bg-light-surface-container-lowest dark:bg-dark-surface-container border-light-outline-variant/40 dark:border-white/10"}function A(d){const S=be(u,M,{cycle:(C==null?void 0:C.id)??"licence"}),i=S.semesters[_],p=d.querySelector("#box-credits"),x=d.querySelector("#box-average"),$=d.querySelector("#sem-credits"),h=d.querySelector("#sem-credits-total"),k=d.querySelector("#sem-average");if($&&h&&k&&p&&x){const U=String(i.earnedCredits),R=`/ ${i.totalCredits}`,H=V(i.average);$.textContent!==U&&($.textContent=U),h.textContent!==R&&(h.textContent=R),k.textContent!==H&&(k.textContent=H);const Y=`rounded-card border p-gutter-md sm:p-gutter-lg flex flex-col gap-gutter-xs transition-colors duration-state-change ${Q(i)}`;p.className!==Y&&(p.className=Y),x.className!==Y&&(x.className=Y);const K=`font-mono text-mono-lg tabular-nums ${i.hasGrades?i.earnedCredits===i.totalCredits?"text-light-success dark:text-dark-success":i.earnedCredits>0?"text-light-warning dark:text-dark-warning":"text-light-danger dark:text-dark-danger":"text-light-on-surface-variant dark:text-dark-on-surface-variant"}`;$.className!==K&&($.className=K);const X=`font-mono text-mono-lg tabular-nums ${J(i.average)}`;k.className!==X&&(k.className=X)}for(const U of i.ues){const R=d.querySelector(`[data-ue-avg="${le(U.id)}"]`);if(R){const H=V(U.average),Y=`font-mono text-mono-md tabular-nums ${J(U.average)}`;R.textContent!==H&&(R.textContent=H),R.className!==Y&&(R.className=Y)}for(const H of U.modules){const Y=d.querySelector(`[data-mod-avg="${le(H.id)}"]`);if(Y){const K=V(H.average),X=`font-mono text-mono-md tabular-nums ${J(H.average)}`;Y.textContent!==K&&(Y.textContent=K),Y.className!==X&&(Y.className=X)}}}const L=d.querySelector("#dock-annual-avg"),G=d.querySelector("#dock-credits"),z=d.querySelector("#dock-verdict-wrap");if(L){const U=V(S.annualAverage),R=`font-mono text-mono-md tabular-nums ${S.hasAllSemesters?J(S.annualAverage):"text-light-on-surface dark:text-dark-on-surface"}`;L.textContent!==U&&(L.textContent=U),L.className!==R&&(L.className=R)}if(G){const U=`${S.annualCredits}/${S.totalCredits}`;G.textContent!==U&&(G.textContent=U)}if(z){const U=qe(S.verdict,"sm");z.dataset.verdict!==S.verdict&&(z.dataset.verdict=S.verdict,z.innerHTML=U)}}const D="min-h-[44px] py-gutter-sm px-gutter-md rounded-full transition-colors duration-state-change focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-brand-gold",P="bg-gradient-to-r from-dark-primary to-brand-gold text-dark-background shadow-md shadow-brand-gold/20",l="text-light-on-surface-variant dark:text-dark-on-surface-variant hover:text-light-on-surface dark:hover:text-dark-on-surface";function m(d,S){return d.ues.map((i,p)=>{const x=S.ues[p],$=I.has(i.id),h=et(i.type),k=i.name?B(i.name):c(`ue_${i.type}`);return`
          <article class="ue-card rounded-card bg-light-surface-container-lowest dark:bg-dark-surface-container border border-light-outline-variant/40 dark:border-white/10 overflow-hidden shadow-sm ${h.accent}">
            <button
              type="button"
              class="ue-toggle w-full min-h-[56px] p-4 sm:p-5 flex items-center justify-between gap-gutter-md text-start focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-inset focus-visible:ring-brand-gold"
              data-ue-id="${n(i.id)}"
              aria-expanded="${$?"true":"false"}"
            >
              <div class="flex flex-col gap-1 min-w-0">
                <div class="flex items-center gap-gutter-sm flex-wrap">
                  <span class="px-2.5 py-0.5 rounded-full font-label text-label-sm ${h.badge}">${n(i.id)}</span>
                  <span class="font-title text-title-sm text-light-on-surface dark:text-dark-on-surface">${n(k)}</span>
                </div>
                <span class="font-mono text-mono-sm text-light-on-surface-variant dark:text-dark-on-surface-variant" dir="ltr">
                  ${n(c("coefLabel"))} ${x.totalCoef} • ${x.totalCredits} ${n(c("creditsLabel"))}
                </span>
              </div>

              <div class="flex items-center gap-gutter-sm shrink-0">
                <span data-ue-avg="${n(i.id)}" dir="ltr" class="font-mono text-mono-md tabular-nums ${J(x.average)}">
                  ${V(x.average)}
                </span>
                <span class="ue-chevron inline-flex items-center justify-center text-light-on-surface-variant dark:text-dark-on-surface-variant transition-transform duration-state-change ${$?"rotate-180":""}">
                  ${N.expandMore("w-5 h-5")}
                </span>
              </div>
            </button>

            <div class="ue-body ${$?"":"hidden"} px-4 sm:px-5 pb-4 sm:pb-5 flex flex-col gap-gutter-md border-t border-light-outline-variant/20 dark:border-white/10 pt-gutter-md">
              ${i.modules.map((L,G)=>{var Y,K;const z=x.modules[G],U=!!((Y=M.tpEnabled)!=null&&Y[L.id]),R=de(L,U),H=O(L.id,R);return`
                    <div class="module-row flex flex-col gap-gutter-sm ${G>0?"pt-gutter-md border-t border-light-outline-variant/20 dark:border-white/10":""}" data-mod-row="${n(L.id)}">
                      <div class="flex items-start justify-between gap-gutter-sm">
                        <div class="min-w-0">
                          <h3 class="font-title text-title-sm text-light-on-surface dark:text-dark-on-surface">
                            ${n(B(L.name))}
                          </h3>
                          <p class="font-mono text-mono-sm text-light-on-surface-variant dark:text-dark-on-surface-variant" dir="ltr">
                            ${n(c("coefLabel"))} ${L.coef} | ${L.credits} ${n(c("creditsLabel"))}
                          </p>
                        </div>

                        <div class="flex items-center gap-gutter-sm shrink-0">
                          ${(K=L.tp)!=null&&K.optional?`
                            <label class="inline-flex items-center gap-1.5 cursor-pointer min-h-[44px] px-1">
                              <span class="font-label text-label-sm text-light-on-surface-variant dark:text-dark-on-surface-variant">${n(c("tpLabel"))}</span>
                              <input
                                type="checkbox"
                                class="tp-toggle sr-only peer"
                                data-mod-id="${n(L.id)}"
                                aria-label="${n(c("tpToggleLabel",{module:B(L.name)}))}"
                                ${U?"checked":""}
                              />
                              <span class="w-9 h-5 rounded-full bg-light-surface-container-high dark:bg-dark-surface-container-highest peer-checked:bg-brand-gold/40 border border-light-outline-variant/40 dark:border-white/10 relative transition-colors peer-focus-visible:ring-2 peer-focus-visible:ring-brand-gold after:content-[''] after:absolute after:top-1/2 after:-translate-y-1/2 after:start-0.5 after:w-3.5 after:h-3.5 after:rounded-full after:bg-light-on-surface dark:after:bg-dark-on-surface peer-checked:after:translate-x-4 rtl:peer-checked:after:-translate-x-4 after:transition-transform"></span>
                            </label>
                          `:""}
                          <span data-mod-avg="${n(L.id)}" dir="ltr" class="min-w-[3rem] text-end font-mono text-mono-md tabular-nums ${J(z.average)}">
                            ${V(z.average)}
                          </span>
                        </div>
                      </div>

                      <div data-inputs-wrap="${n(L.id)}">
                        ${re(L,R)}
                      </div>

                      <p data-mod-error="${n(L.id)}" role="alert" class="${H?"":"hidden"} font-label text-label-sm text-light-danger dark:text-dark-danger">
                        ${n(c("invalidGradeError"))}
                      </p>
                    </div>
                  `}).join("")}
            </div>
          </article>
        `}).join("")}function t(d,S=!0){const i=be(u,M,{cycle:(C==null?void 0:C.id)??"licence"}),p=u.semesters[_],x=i.semesters[_],$=C?B(C.names):"Licence",h=tt(a)||u.id,k=S&&!T,L=`
      <button
        type="button"
        id="change-program-btn"
        aria-label="${n(c("homeLabel"))}"
        title="${n(c("homeLabel"))}"
        class="inline-flex items-center justify-center min-h-[44px] min-w-[44px] rounded-full bg-light-surface-container dark:bg-dark-surface-container border border-light-outline-variant/40 dark:border-white/10 text-light-on-surface dark:text-dark-on-surface hover:border-brand-gold/50 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-brand-gold transition-colors duration-state-change"
      >
        ${N.home("w-5 h-5")}
      </button>
    `;d.innerHTML=`
      <div class="${k?"ic-screen-enter ":""}relative min-h-screen w-full overflow-x-hidden flex flex-col pb-28">
        <div class="relative z-10 w-full max-w-lg md:max-w-3xl mx-auto px-4 sm:px-page-margin pt-gutter-lg pb-gutter-xl flex-1 flex flex-col gap-gutter-lg">
          <!-- Top Bar: Home | Centered Logo | Language & Theme -->
          ${ye({leftHtml:L,theme:o()})}

          <!-- Program Identity Header -->
          <header class="flex flex-col min-w-0">
            <span class="font-label text-label-sm text-light-secondary dark:text-dark-secondary uppercase tracking-wider">
              ${n($)}
            </span>
            <h1 class="font-headline text-headline-lg text-light-on-surface dark:text-dark-on-surface truncate">
              ${n(h)}
            </h1>
          </header>

          <!-- Semester Tabs -->
          <div role="tablist" aria-label="${n(c("semestersLabel"))}" class="grid grid-cols-2 p-1.5 rounded-full bg-light-surface-container dark:bg-dark-surface-container border border-light-outline-variant/40 dark:border-white/10 gap-1.5">
            ${u.semesters.map((G,z)=>{const U=z===_,R=xe(G,z);return`
                  <button
                    type="button"
                    role="tab"
                    data-sem-index="${z}"
                    aria-selected="${U?"true":"false"}"
                    class="${D} ${U?P:l}"
                  >
                    <span class="font-label text-label-lg">${n(R)}</span>
                  </button>
                `}).join("")}
          </div>

          <!-- Semester Summary Stat Boxes -->
          <section class="grid grid-cols-2 gap-gutter-md" aria-label="${n(c("semesterSummaryLabel"))}">
            <article id="box-credits" class="rounded-card border p-gutter-md sm:p-gutter-lg flex flex-col gap-gutter-xs ${Q(x)}">
              <span class="font-label text-label-sm text-light-on-surface-variant dark:text-dark-on-surface-variant uppercase tracking-wider">
                ${n(c("semesterCredits"))}
              </span>
              <div class="flex items-baseline gap-gutter-xs" dir="ltr">
                <span id="sem-credits" class="font-mono text-mono-lg tabular-nums">${x.earnedCredits}</span>
                <span id="sem-credits-total" class="font-mono text-mono-sm text-light-on-surface-variant dark:text-dark-on-surface-variant">/ ${x.totalCredits}</span>
              </div>
            </article>

            <article id="box-average" class="rounded-card border p-gutter-md sm:p-gutter-lg flex flex-col gap-gutter-xs ${Q(x)}">
              <span class="font-label text-label-sm text-light-on-surface-variant dark:text-dark-on-surface-variant uppercase tracking-wider">
                ${n(c("semesterAverage"))}
              </span>
              <div class="flex items-baseline gap-gutter-xs" dir="ltr">
                <span id="sem-average" class="font-mono text-mono-lg tabular-nums ${J(x.average)}">${V(x.average)}</span>
                <span class="font-mono text-mono-sm text-light-on-surface-variant dark:text-dark-on-surface-variant">/ 20</span>
              </div>
            </article>
          </section>

          <!-- Collapsible UE Cards -->
          <main id="ue-list" class="flex flex-col gap-gutter-md">
            ${m(p,x)}
          </main>

          ${ke()}
        </div>

        <!-- Always-visible Floating Bottom Dock -->
        <div class="fixed bottom-[max(0.75rem,env(safe-area-inset-bottom))] inset-x-0 z-30 px-4 sm:px-page-margin pointer-events-none">
          <a
            href="#/result/${encodeURIComponent(u.id)}"
            aria-label="${n(c("viewResultLabel"))}"
            class="pointer-events-auto max-w-lg md:max-w-3xl mx-auto min-h-[58px] rounded-dock bg-light-surface-container-lowest dark:bg-dark-surface-container-high border border-light-outline-variant/60 dark:border-white/15 px-5 py-3 shadow-md flex items-center justify-between gap-3 hover:border-brand-gold/60 active:scale-[0.99] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-brand-gold transition-transform duration-state-change"
          >
            <div class="flex items-center gap-5 sm:gap-8">
              <div class="flex flex-col">
                <span class="font-label text-label-sm text-light-on-surface-variant dark:text-dark-on-surface-variant">
                  ${n(c("annualAverage"))}
                </span>
                <span id="dock-annual-avg" dir="ltr" class="font-mono text-mono-md tabular-nums text-light-on-surface dark:text-dark-on-surface">
                  ${V(i.annualAverage)}
                </span>
              </div>
              <div class="flex flex-col">
                <span class="font-label text-label-sm text-light-on-surface-variant dark:text-dark-on-surface-variant">
                  ${n(c("creditsDockLabel"))}
                </span>
                <span id="dock-credits" dir="ltr" class="font-mono text-mono-md tabular-nums text-light-on-surface dark:text-dark-on-surface">
                  ${i.annualCredits}/${i.totalCredits}
                </span>
              </div>
            </div>

            <div class="flex items-center gap-2 shrink-0">
              <div id="dock-verdict-wrap">
                ${qe(i.verdict,"sm")}
              </div>
              <span class="inline-flex items-center justify-center text-light-on-surface-variant dark:text-dark-on-surface-variant">
                ${N.expandLess("w-5 h-5")}
              </span>
            </div>
          </a>
        </div>
      </div>
    `,T=!0,A(d),f(d)}function v(d){for(const S of u.semesters)for(const i of S.ues){const p=i.modules.find(x=>x.id===d);if(p)return p}return null}function y(d,S){d.querySelectorAll(".grade-input").forEach(i=>{i.addEventListener("input",()=>{var z;const p=i.dataset.modId,x=i.dataset.weightKey,$=`${p}:${x}`,h=Bt(i.value);h.valid?(j.delete($),i.setAttribute("aria-invalid","false"),i.classList.remove("border-light-danger","dark:border-dark-danger","ring-2","ring-light-danger/30","dark:ring-dark-danger/30"),i.classList.add("border-light-outline-variant/40","dark:border-white/10","focus:border-brand-gold","focus:ring-brand-gold/40"),M.grades[p]||(M.grades[p]={}),h.isEmpty?delete M.grades[p][x]:M.grades[p][x]=h.normalized,w()):(j.set($,i.value),i.setAttribute("aria-invalid","true"),i.classList.remove("border-light-outline-variant/40","dark:border-white/10","focus:border-brand-gold","focus:ring-brand-gold/40"),i.classList.add("border-light-danger","dark:border-dark-danger","ring-2","ring-light-danger/30","dark:ring-dark-danger/30"));const k=v(p),L=k?de(k,!!((z=M.tpEnabled)!=null&&z[p])):[],G=S.querySelector(`[data-mod-error="${le(p)}"]`);G&&G.classList.toggle("hidden",!O(p,L)),A(S)}),i.addEventListener("keydown",p=>{if(!["ArrowLeft","ArrowRight","ArrowUp","ArrowDown"].includes(p.key))return;const x=Array.from(S.querySelectorAll(".grade-input")).filter(R=>!R.closest(".ue-body.hidden")),$=x.indexOf(i);if($===-1)return;if(p.key==="ArrowRight"){(i.selectionStart===null||i.selectionStart===i.value.length&&i.selectionEnd===i.value.length)&&$+1<x.length&&(p.preventDefault(),x[$+1].focus(),x[$+1].select());return}if(p.key==="ArrowLeft"){(i.selectionStart===null||i.selectionStart===0&&i.selectionEnd===0)&&$-1>=0&&(p.preventDefault(),x[$-1].focus(),x[$-1].select());return}p.preventDefault();const h=Array.from(S.querySelectorAll(".module-row")).filter(R=>!R.closest(".ue-body.hidden")),k=i.closest(".module-row"),L=h.indexOf(k);if(L===-1)return;const z=Array.from(k.querySelectorAll(".grade-input")).indexOf(i),U=p.key==="ArrowDown"?L+1:L-1;if(U>=0&&U<h.length){const R=Array.from(h[U].querySelectorAll(".grade-input"));if(R.length>0){const H=R[Math.min(z,R.length-1)];H.focus(),H.select()}}})})}function b(d,S){d.querySelectorAll(".ue-toggle").forEach(i=>{i.addEventListener("click",()=>{const p=i.dataset.ueId,$=!(i.getAttribute("aria-expanded")==="true");$?I.add(p):I.delete(p),i.setAttribute("aria-expanded",$?"true":"false");const h=i.parentElement.querySelector(".ue-body"),k=i.querySelector(".ue-chevron");h==null||h.classList.toggle("hidden",!$),k==null||k.classList.toggle("rotate-180",$)})}),d.querySelectorAll(".tp-toggle").forEach(i=>{i.addEventListener("change",()=>{const p=i.dataset.modId;M.tpEnabled[p]=i.checked,w();const x=v(p),$=d.querySelector(`[data-inputs-wrap="${le(p)}"]`);if(x&&$){const h=de(x,i.checked);$.innerHTML=re(x,h),y($,S);const k=d.querySelector(`[data-mod-error="${le(p)}"]`);k&&k.classList.toggle("hidden",!O(p,h))}A(S)})}),y(d,S)}function q(d,S){_=S,d.querySelectorAll("[data-sem-index]").forEach(h=>{const k=Number(h.dataset.semIndex)===_;h.setAttribute("aria-selected",k?"true":"false"),h.className=`${D} ${k?P:l}`});const i=d.querySelector("#ue-list");if(!i){t(d,!1);return}const p=be(u,M,{cycle:(C==null?void 0:C.id)??"licence"}),x=u.semesters[_],$=p.semesters[_];i.innerHTML=m(x,$),b(i,d),A(d)}function f(d){var i,p,x;(i=d.querySelector('[data-action="cycle-lang"]'))==null||i.addEventListener("click",()=>{s(),t(d,!1)}),(p=d.querySelector('[data-action="toggle-theme"]'))==null||p.addEventListener("click",()=>{E(),t(d,!1)}),(x=d.querySelector("#change-program-btn"))==null||x.addEventListener("click",()=>{g()}),d.querySelectorAll("[data-sem-index]").forEach($=>{$.addEventListener("click",()=>{const h=Number($.dataset.semIndex);!Number.isNaN(h)&&h!==_&&q(d,h)})});const S=d.querySelector("#ue-list")||d;b(S,d)}return{render:t}}function Gt({programId:e,getTheme:r,onToggleTheme:o,onCycleLang:E,onOpenSemester:s}){const g=je(e);if(!g)return null;const{program:a,cycle:u}=g;let C=!1,_=!1,I=null,M=!1,T=null,j=!1;async function w(l){var v;if((v=navigator.clipboard)!=null&&v.writeText)return await navigator.clipboard.writeText(l),!0;const m=document.createElement("textarea");m.value=l,m.setAttribute("readonly",""),m.style.position="fixed",m.style.opacity="0",document.body.appendChild(m),m.select();const t=document.execCommand("copy");return document.body.removeChild(m),t}function F(l,m){const t=c(`verdict_${l.verdict}`),v=V(l.annualAverage),y=[c("shareSummaryTitle",{program:m}),c("shareSummaryLine",{avg:v,earned:l.annualCredits,total:l.totalCredits,verdict:t})];for(let b=0;b<l.semesters.length;b++){const q=l.semesters[b],f=xe(q,b);y.push(`${f}: ${V(q.average)}/20 (${q.earnedCredits}/${q.totalCredits})`)}return y.join(`
`)}function O(l,m){return Ue()==="ar"?(l==null?void 0:l.fr)??(l==null?void 0:l.en)??m:B(l,m)}async function Z(l){const{jsPDF:m}=await We(async()=>{const{jsPDF:k}=await import("./jspdf.es.min-DjRw8E-G.js").then(L=>L.j);return{jsPDF:k}},[],import.meta.url),t=new m({orientation:"portrait",unit:"mm",format:"a4"}),v=t.internal.pageSize.getWidth(),y=t.internal.pageSize.getHeight(),b=14,q=v-b*2;let f=0;const d=g.specialty?O(g.specialty.shortNames??g.specialty.names,""):"",S=g.year?O(g.year.names,""):"",p=[g.cycle?O(g.cycle.names,"Licence"):"Licence",d,S].filter(Boolean).join(" • ")||a.id,x=new Date().toLocaleDateString("fr-FR");t.setFillColor(9,13,20),t.rect(0,0,v,32,"F"),t.setFillColor(229,169,60),t.rect(0,32,v,1.4,"F"),t.setFillColor(38,46,62),t.setDrawColor(120,142,178),t.roundedRect(b,6.5,14,18,2.5,2.5,"FD"),t.setFillColor(10,14,23),t.roundedRect(b+2,8.5,10,5,1,1,"F"),t.setFillColor(229,169,60),t.roundedRect(b+8.5,19.2,3.5,3.2,.8,.8,"F"),t.setTextColor(255,198,101),t.setFontSize(18),t.setFont("helvetica","bold"),t.text("InfoCalc",b+18,15),t.setTextColor(226,232,240),t.setFontSize(10.5),t.setFont("helvetica","normal"),t.text(`Releve de Notes LMD — ${p}`,b+18,23),t.setTextColor(148,163,184),t.setFontSize(8.5),t.text(x,v-b,15,{align:"right"}),t.text("Systeme LMD Algerie",v-b,23,{align:"right"}),f=40;const $=l.verdict==="admis"?{label:"ADMIS",bg:[220,252,231],fg:[21,128,61]}:l.verdict==="dettes"?{label:"DETTES",bg:[254,243,199],fg:[180,83,9]}:l.verdict==="ajourne"?{label:"AJOURNE",bg:[254,226,226],fg:[220,38,38]}:{label:"EN ATTENTE",bg:[226,232,240],fg:[71,85,105]};t.setFillColor(248,250,252),t.setDrawColor(203,213,225),t.roundedRect(b,f,q,22,3.5,3.5,"FD"),t.setFontSize(8.5),t.setFont("helvetica","bold"),t.setTextColor(100,116,139),t.text("MOYENNE ANNUELLE",b+6,f+7.5),t.text("CREDITS ACQUIS",b+66,f+7.5),t.text("DECISION",v-b-6,f+7.5,{align:"right"}),t.setFontSize(14),t.setTextColor(15,23,42),t.text(`${V(l.annualAverage)} / 20`,b+6,f+16.5),t.text(`${l.annualCredits} / ${l.totalCredits}`,b+66,f+16.5),t.setFillColor(...$.bg),t.roundedRect(v-b-42,f+10,36,8.5,4,4,"F"),t.setFontSize(10),t.setTextColor(...$.fg),t.text($.label,v-b-24,f+15.7,{align:"center"}),f+=29;const h=()=>{t.setFont("helvetica","normal"),t.setFontSize(8),t.setTextColor(148,163,184),t.text("Genere par InfoCalc • © 2026 Developed by nrdbns",v/2,y-8,{align:"center"})};for(let k=0;k<a.semesters.length;k++){const L=a.semesters[k],G=l.semesters[k];f>235&&(h(),t.addPage(),f=16);const z=k===0?[23,37,64]:[17,52,60];t.setFillColor(...z),t.roundedRect(b,f,q,10,2,2,"F"),t.setTextColor(255,198,101),t.setFontSize(10.5),t.setFont("helvetica","bold"),t.text(`Semestre ${Xe(L,k)}`,b+4,f+6.6),t.setTextColor(248,250,252),t.text(`Moyenne: ${V(G.average)} / 20   |   Credits: ${G.earnedCredits} / ${G.totalCredits}`,v-b-4,f+6.6,{align:"right"}),f+=13,t.setFillColor(241,245,249),t.rect(b,f,q,6.5,"F"),t.setFontSize(7.8),t.setFont("helvetica","bold"),t.setTextColor(71,85,105),t.text("MODULE",b+3,f+4.4),t.text("CREDITS",v-b-44,f+4.4,{align:"right"}),t.text("COEF",v-b-24,f+4.4,{align:"right"}),t.text("MOYENNE",v-b-3,f+4.4,{align:"right"}),f+=7;for(let U=0;U<L.ues.length;U++){const R=L.ues[U],H=G.ues[U],Y=8+R.modules.length*7;f+Math.min(Y,24)>y-16&&(h(),t.addPage(),f=16);const K=H.hasGrades&&H.passed,X=H.hasGrades&&!H.passed;K?t.setFillColor(220,252,231):X?t.setFillColor(254,226,226):t.setFillColor(226,232,240),t.rect(b,f,q,7.5,"F"),K?t.setFillColor(21,128,61):X?t.setFillColor(220,38,38):t.setFillColor(100,116,139),t.rect(b,f,1.5,7.5,"F"),t.setFontSize(8.8),t.setFont("helvetica","bold"),K?t.setTextColor(21,128,61):X?t.setTextColor(185,28,28):t.setTextColor(30,41,59);const at=R.name?`(${R.type}) ${R.id} — ${O(R.name,R.id)}`:`(${R.type}) ${R.id}`;t.text(at.slice(0,62),b+3.5,f+5.1),t.text(`${H.earnedCredits}/${H.totalCredits}`,v-b-44,f+5.1,{align:"right"}),t.text("-",v-b-24,f+5.1,{align:"right"}),t.text(V(H.average),v-b-3,f+5.1,{align:"right"}),f+=8;for(let oe=0;oe<R.modules.length;oe++){const $e=R.modules[oe],fe=H.modules[oe];f>y-16&&(h(),t.addPage(),f=16),oe%2===1&&(t.setFillColor(248,250,252),t.rect(b,f,q,6.8,"F")),t.setFont("helvetica","normal"),t.setFontSize(8.6),t.setTextColor(15,23,42);const nt=O($e.name,$e.id);t.text(nt.slice(0,66),b+4.5,f+4.7),t.text(String(fe.earnedCredits),v-b-44,f+4.7,{align:"right"}),t.text(String($e.coef),v-b-24,f+4.7,{align:"right"}),fe.hasGrades?fe.passed?t.setTextColor(21,128,61):t.setTextColor(220,38,38):t.setTextColor(100,116,139),t.setFont("helvetica","bold"),t.text(V(fe.average),v-b-3,f+4.7,{align:"right"}),t.setDrawColor(226,232,240),t.line(b,f+6.8,v-b,f+6.8),f+=7}f+=1.5}f+=5}return h(),t}async function re(l,m,t){var q;if(!m)return;const v=await Z(l),y=`InfoCalc_${a.id}.pdf`;if(typeof window<"u"&&((q=window.InfoCalcBridge)!=null&&q.sharePdf)){const d=v.output("datauristring").split(",")[1];if(d&&window.InfoCalcBridge.sharePdf(d,y)){Q(t);return}}const b=v.output("blob");if(typeof File<"u"&&navigator.canShare)try{const f=new File([b],y,{type:"application/pdf"});if(navigator.canShare({files:[f]})){await navigator.share({title:y,files:[f]}),Q(t);return}}catch(f){if((f==null?void 0:f.name)==="AbortError")return}v.save(y),Q(t)}function Q(l){j=!0;const m=l.querySelector("#pdf-text");m&&(m.textContent=c("pdfExported")),T&&clearTimeout(T),T=setTimeout(()=>{j=!1;const t=l.querySelector("#pdf-text");t&&(t.textContent=c("exportPdf"))},2200)}function A(l,m,t){const v=xe(l,t),y=t===0?"bg-brand-slate/10 border-b border-brand-slate/25":"bg-brand-teal/10 border-b border-brand-teal/25",b=m.hasGrades?m.passed?"bg-light-success-container dark:bg-dark-success-container text-light-success dark:text-dark-success":"bg-light-danger-container dark:bg-dark-danger-container text-light-danger dark:text-dark-danger":"bg-light-surface-container-high dark:bg-dark-surface-container-high text-light-on-surface-variant dark:text-dark-on-surface-variant";return`
      <section class="rounded-card bg-light-surface-container-lowest dark:bg-dark-surface-container border border-light-outline-variant/50 dark:border-white/10 overflow-hidden shadow-sm">
        <!-- Read-only Transcript Header (no duplicate edit button) -->
        <div class="px-4 py-3 flex flex-wrap items-center justify-between gap-2 ${y}">
          <div class="inline-flex items-center gap-2 px-3 py-1 rounded-full font-label text-label-lg ${b}">
            <span>${n(v)}</span>
            <span dir="ltr" class="font-mono font-bold">${V(m.average)}</span>
          </div>

          <span dir="ltr" class="inline-flex items-center px-3 py-1 rounded-full bg-light-surface-container dark:bg-dark-surface-container-high font-mono text-mono-sm text-light-on-surface dark:text-dark-on-surface border border-light-outline-variant/30 dark:border-white/10">
            ${n(c("creditsShort",{earned:m.earnedCredits,total:m.totalCredits}))}
          </span>
        </div>

        <!-- Column Headers -->
        <div class="grid grid-cols-[1fr_3.2rem_2.6rem_3.6rem] items-center gap-1.5 px-4 py-2 bg-light-surface-container-low dark:bg-dark-surface-container-low border-b border-light-outline-variant/30 dark:border-white/10 text-light-on-surface-variant dark:text-dark-on-surface-variant font-label text-[10px] tracking-wider uppercase">
          <span>${n(c("moduleCol"))}</span>
          <span class="text-center">${n(c("creditCol"))}</span>
          <span class="text-center">${n(c("coefCol"))}</span>
          <span class="text-end">${n(c("avgCol"))}</span>
        </div>

        <!-- UEs & All Modules 1 by 1 -->
        <div class="flex flex-col">
          ${l.ues.map((q,f)=>{const d=m.ues[f],S=d.hasGrades&&d.passed,i=d.hasGrades&&!d.passed,p=et(q.type),x=S?"bg-light-success-container/60 dark:bg-dark-success-container/45 border-s-4 border-s-light-success dark:border-s-dark-success":i?"bg-light-danger-container/60 dark:bg-dark-danger-container/45 border-s-4 border-s-light-danger dark:border-s-dark-danger":`bg-light-surface-container/60 dark:bg-dark-surface-container-high/60 ${p.accent}`,$=q.name?`${q.id} — ${B(q.name)}`:`${q.id} — ${c(`ue_${q.type}`)}`;return`
                <div>
                  <!-- UE Summary Row -->
                  <div class="grid grid-cols-[1fr_3.2rem_2.6rem_3.6rem] items-center gap-1.5 px-3.5 py-2.5 ${x}">
                    <div class="flex items-center gap-1.5 min-w-0">
                      <span class="px-1.5 py-0.5 rounded-sm font-label text-[10px] font-bold shrink-0 ${p.badge}">${n(q.type)}</span>
                      <span class="font-label text-label-sm font-bold text-light-on-surface dark:text-dark-on-surface truncate">${n($)}</span>
                    </div>
                    <span dir="ltr" class="text-center font-mono text-mono-sm font-semibold text-light-on-surface dark:text-dark-on-surface">
                      ${d.earnedCredits}/${d.totalCredits}
                    </span>
                    <span dir="ltr" class="text-center font-mono text-mono-sm text-light-on-surface-variant dark:text-dark-on-surface-variant">—</span>
                    <span dir="ltr" class="text-end font-mono text-mono-md font-bold tabular-nums ${J(d.average)}">
                      ${V(d.average)}
                    </span>
                  </div>

                  <!-- Individual Modules 1 by 1 -->
                  <div class="divide-y divide-light-outline-variant/20 dark:divide-white/5">
                    ${q.modules.map((h,k)=>{const L=d.modules[k];return`
                          <div class="grid grid-cols-[1fr_3.2rem_2.6rem_3.6rem] items-center gap-1.5 px-4 py-2.5 ${k%2===1?"bg-light-surface-container-low/50 dark:bg-dark-surface-container-low/40":"bg-light-surface-container-lowest dark:bg-dark-surface-container"}">
                            <span class="font-body text-body-md text-light-on-surface dark:text-dark-on-surface leading-snug">
                              ${n(B(h.name))}
                            </span>
                            <span dir="ltr" class="text-center font-mono text-mono-sm text-light-on-surface-variant dark:text-dark-on-surface-variant tabular-nums">
                              ${L.earnedCredits}
                            </span>
                            <span dir="ltr" class="text-center font-mono text-mono-sm text-light-on-surface-variant dark:text-dark-on-surface-variant tabular-nums">
                              ${h.coef}
                            </span>
                            <span dir="ltr" class="text-end font-mono text-mono-md font-semibold tabular-nums ${J(L.average)}">
                              ${V(L.average)}
                            </span>
                          </div>
                        `}).join("")}
                  </div>
                </div>
              `}).join("")}
        </div>
      </section>
    `}function D(l,m=!0){const t=m&&!_,v=Ye(a.id),y=be(a,v,{cycle:(u==null?void 0:u.id)??"licence"}),b=qt(a,v),q=tt(g)||a.id,f=60,d=Number((2*Math.PI*f).toFixed(2)),S=y.hasAllSemesters&&y.annualAverage!==null?Math.min(1,Math.max(0,y.annualAverage/20)):0,i=Number((d*(1-S)).toFixed(2)),p=y.totalCredits>0?Math.round(y.annualCredits/y.totalCredits*100):0,x=y.hasAllSemesters?y.annualAverage>=y.config.passAverage?"#FFC665":"#FB7185":"#94A3B8",$=y.hasAllSemesters?y.annualAverage>=y.config.passAverage?"#4ADE80":"#DC2626":"#60A5FA",h=`
      <a
        href="#/calc/${encodeURIComponent(a.id)}"
        aria-label="${n(c("closeResult"))}"
        class="inline-flex items-center justify-center min-h-[44px] min-w-[44px] rounded-full bg-light-surface-container dark:bg-dark-surface-container border border-light-outline-variant/40 dark:border-white/10 text-light-on-surface dark:text-dark-on-surface hover:border-brand-gold/50 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-brand-gold transition-colors duration-state-change"
      >
        ${N.close("w-5 h-5")}
      </a>
    `;if(l.innerHTML=`
      <div class="${t?"ic-screen-enter ":""}relative min-h-screen w-full overflow-x-hidden flex flex-col justify-end md:justify-center">
        <div class="relative z-10 w-full max-w-lg md:max-w-3xl mx-auto md:my-gutter-xl rounded-t-card md:rounded-card bg-light-surface-container-lowest dark:bg-dark-surface-container-low border-t md:border border-light-outline-variant/50 dark:border-white/15 px-4 sm:px-page-margin pt-gutter-md pb-gutter-xl shadow-md flex flex-col gap-gutter-lg">
          <!-- Mobile Sheet Handle -->
          <div class="flex justify-center md:hidden" aria-hidden="true">
            <span class="w-12 h-1.5 rounded-full bg-light-outline-variant dark:bg-white/20"></span>
          </div>

          <!-- Top Bar: Close | Centered Logo | Language & Theme -->
          ${ye({leftHtml:h,theme:r()})}

          <!-- Title -->
          <header class="min-w-0 text-center">
            <span class="font-label text-label-sm text-brand-gold uppercase tracking-wider">
              ${n(c("resultSubtitle"))}
            </span>
            <h1 class="font-headline text-headline-lg text-light-on-surface dark:text-dark-on-surface truncate">
              ${n(q)}
            </h1>
          </header>

          <!-- Hero Annual Summary Card (Gauge + Verdict + Credits Progress) -->
          <section class="rounded-card bg-light-surface-container-low dark:bg-dark-surface-container border border-light-outline-variant/40 dark:border-white/10 p-5 flex flex-col items-center gap-gutter-md" aria-label="${n(c("annualAverageLabel"))}">
            <div class="relative w-40 h-40 flex items-center justify-center">
              <svg class="w-40 h-40 -rotate-90" viewBox="0 0 140 140" aria-hidden="true">
                <defs>
                  <linearGradient id="gaugeGrad" x1="0%" y1="0%" x2="100%" y2="0%">
                    <stop offset="0%" stop-color="${x}"></stop>
                    <stop offset="100%" stop-color="${$}"></stop>
                  </linearGradient>
                </defs>
                <circle
                  cx="70"
                  cy="70"
                  r="${f}"
                  fill="none"
                  stroke="currentColor"
                  stroke-width="10"
                  class="text-light-surface-container-high dark:text-white/10"
                ></circle>
                <circle
                  id="gauge-arc"
                  cx="70"
                  cy="70"
                  r="${f}"
                  fill="none"
                  stroke="url(#gaugeGrad)"
                  stroke-width="10"
                  stroke-linecap="round"
                  stroke-dasharray="${d}"
                  stroke-dashoffset="${t?d:i}"
                  data-target-offset="${i}"
                  class="${t?"transition-[stroke-dashoffset] duration-gauge-fill delay-gauge-fill ease-gauge-fill":""}"
                ></circle>
              </svg>
              <div class="absolute inset-0 flex flex-col items-center justify-center" dir="ltr">
                <span class="font-mono text-mono-lg tabular-nums ${J(y.annualAverage)}">
                  ${V(y.annualAverage)}
                </span>
                <span class="font-mono text-mono-sm text-light-on-surface-variant dark:text-dark-on-surface-variant">
                  / 20.00
                </span>
              </div>
            </div>

            <div class="flex flex-wrap items-center justify-center gap-gutter-md">
              ${qe(y.verdict,"lg")}
              <span class="font-mono text-mono-sm font-semibold text-light-on-surface dark:text-dark-on-surface" dir="ltr">
                ${n(c("creditsAcquired",{earned:y.annualCredits,total:y.totalCredits}))}
              </span>
            </div>

            <!-- Credits progress bar -->
            <div class="w-full max-w-xs h-2 rounded-full bg-light-surface-container-high dark:bg-dark-surface-container-highest overflow-hidden">
              <div class="h-full rounded-full bg-gradient-to-r from-brand-gold to-dark-success transition-all duration-500" style="width: ${p}%"></div>
            </div>

            ${y.hasAllSemesters?"":`<p class="text-center font-body text-body-md text-light-on-surface-variant dark:text-dark-on-surface-variant max-w-md">
                    ${n(c("pendingHint"))}
                  </p>`}
          </section>

          <!-- ONE Modify Button Per Semester (Clickable Semester Jump Cards) -->
          <section class="grid grid-cols-2 gap-gutter-md" aria-label="${n(c("semesterBreakdownLabel"))}">
            ${y.semesters.map((k,L)=>{const G=xe(k,L);return`
                  <button
                    type="button"
                    data-open-sem="${L}"
                    class="rounded-card bg-light-surface-container-lowest dark:bg-dark-surface-container border border-light-outline-variant/50 dark:border-white/10 hover:border-brand-gold/70 active:scale-[0.98] p-4 flex flex-col gap-1.5 text-start focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-brand-gold transition-transform duration-state-change shadow-sm ${L===0?"border-t-2 border-t-brand-slate":"border-t-2 border-t-brand-teal"}"
                  >
                    <div class="flex items-center justify-between gap-1 w-full">
                      <span class="font-label text-label-sm font-semibold text-light-on-surface-variant dark:text-dark-on-surface-variant truncate">
                        ${n(G)}
                      </span>
                      <span class="inline-flex items-center gap-1 px-2 py-0.5 rounded-full bg-brand-gold/15 text-light-primary dark:text-dark-primary font-label text-[10px] shrink-0">
                        ${N.edit("w-3 h-3")}
                        <span>${n(c("modifyLabel"))}</span>
                      </span>
                    </div>
                    <span dir="ltr" class="font-mono text-mono-lg tabular-nums ${J(k.average)}">
                      ${V(k.average)}
                    </span>
                    <span dir="ltr" class="font-mono text-mono-sm text-light-on-surface-variant dark:text-dark-on-surface-variant">
                      ${n(c("creditsShort",{earned:k.earnedCredits,total:k.totalCredits}))}
                    </span>
                  </button>
                `}).join("")}
          </section>

          <!-- Divided Semester Transcripts (Read-only Webetu-style S1 & S2 tables) -->
          <div class="flex flex-col gap-gutter-lg">
            ${a.semesters.map((k,L)=>A(k,y.semesters[L],L)).join("")}
          </div>

          <!-- In-page Reset Confirmation -->
          ${C?`
            <div role="alertdialog" aria-labelledby="reset-confirm-title" class="rounded-card bg-light-danger-container/50 dark:bg-dark-danger-container/40 border border-light-danger/50 dark:border-dark-danger/50 p-gutter-lg flex flex-col gap-gutter-md">
              <div class="flex flex-col gap-gutter-xs">
                <h3 id="reset-confirm-title" class="font-title text-title-sm text-light-danger dark:text-dark-danger">
                  ${n(c("resetConfirmTitle"))}
                </h3>
                <p class="font-body text-body-md text-light-on-surface dark:text-dark-on-surface">
                  ${n(c("resetConfirmDesc"))}
                </p>
              </div>
              <div class="flex items-center justify-end gap-gutter-sm">
                <button
                  type="button"
                  id="cancel-reset-btn"
                  class="min-h-[44px] px-gutter-lg rounded-full bg-light-surface-container dark:bg-dark-surface-container-high border border-light-outline-variant/40 dark:border-white/10 font-label text-label-lg text-light-on-surface dark:text-dark-on-surface focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-brand-gold"
                >
                  ${n(c("cancelReset"))}
                </button>
                <button
                  type="button"
                  id="confirm-reset-btn"
                  class="min-h-[44px] px-gutter-lg rounded-full bg-light-danger dark:bg-dark-danger text-light-on-danger dark:text-dark-on-danger font-label text-label-lg focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-brand-gold"
                >
                  ${n(c("confirmReset"))}
                </button>
              </div>
            </div>
          `:""}

          <!-- Actions: Export PDF, Share, Reset -->
          <div class="flex flex-col gap-2">
            <div class="grid grid-cols-2 sm:grid-cols-3 gap-gutter-sm">
              <button
                id="export-pdf-btn"
                type="button"
                ${b?"":'disabled aria-disabled="true"'}
                class="col-span-2 sm:col-span-1 min-h-[48px] inline-flex items-center justify-center gap-2 px-4 py-3 rounded-full font-label focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-brand-gold transition-transform duration-state-change ${b?"bg-gradient-to-r from-dark-primary to-brand-gold text-dark-background hover:opacity-95 active:scale-[0.98]":"bg-light-surface-container-high dark:bg-dark-surface-container-high text-light-outline dark:text-dark-outline opacity-60 cursor-not-allowed"}"
              >
                ${N.filePdf("w-5 h-5")}
                <span id="pdf-text" class="font-label text-label-lg">
                  ${n(c(j?"pdfExported":"exportPdf"))}
                </span>
              </button>

              <button
                id="share-btn"
                type="button"
                class="min-h-[48px] inline-flex items-center justify-center gap-2 px-4 py-3 rounded-full bg-light-secondary-container/70 dark:bg-dark-secondary-container/70 border border-light-secondary/30 dark:border-dark-secondary/30 text-light-secondary dark:text-dark-secondary font-label hover:opacity-90 active:scale-[0.98] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-brand-gold transition-transform duration-state-change"
              >
                ${N.share("w-5 h-5")}
                <span id="share-text" class="font-label text-label-lg">
                  ${n(c(M?"copied":"shareResult"))}
                </span>
              </button>

              <button
                id="reset-btn"
                type="button"
                class="min-h-[48px] inline-flex items-center justify-center gap-2 px-4 py-3 rounded-full bg-light-danger-container/50 dark:bg-dark-danger-container/40 border border-light-danger/30 dark:border-dark-danger/30 text-light-danger dark:text-dark-danger font-label hover:opacity-90 active:scale-[0.98] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-brand-gold transition-transform duration-state-change"
              >
                ${N.reset("w-5 h-5")}
                <span class="font-label text-label-lg">${n(c("resetGrades"))}</span>
              </button>
            </div>
            ${b?"":`<p class="text-center font-label text-label-sm text-light-on-surface-variant dark:text-dark-on-surface-variant">
                    ${n(c("pdfDisabledHint"))}
                  </p>`}
          </div>

          ${ke()}
        </div>
      </div>
    `,t){const k=l.querySelector("#gauge-arc");k&&requestAnimationFrame(()=>{requestAnimationFrame(()=>{k.style.strokeDashoffset=k.dataset.targetOffset})})}_=!0,P(l,y,b,q)}function P(l,m,t,v){var y,b,q,f,d,S,i;(y=l.querySelector('[data-action="cycle-lang"]'))==null||y.addEventListener("click",()=>{E(),D(l,!1)}),(b=l.querySelector('[data-action="toggle-theme"]'))==null||b.addEventListener("click",()=>{o(),D(l,!1)}),l.querySelectorAll("[data-open-sem]").forEach(p=>{p.addEventListener("click",()=>{const x=Number(p.dataset.openSem);s&&s(x)})}),(q=l.querySelector("#export-pdf-btn"))==null||q.addEventListener("click",()=>{re(m,t,l)}),(f=l.querySelector("#share-btn"))==null||f.addEventListener("click",async()=>{const p=F(m,v);if(navigator.share)try{await navigator.share({title:c("shareSummaryTitle",{program:v}),text:p});return}catch(x){if((x==null?void 0:x.name)==="AbortError")return}try{await w(p),M=!0;const x=l.querySelector("#share-text");x&&(x.textContent=c("copied")),I&&clearTimeout(I),I=setTimeout(()=>{M=!1;const $=l.querySelector("#share-text");$&&($.textContent=c("shareResult"))},2e3)}catch{}}),(d=l.querySelector("#reset-btn"))==null||d.addEventListener("click",()=>{C=!0,D(l,!1)}),(S=l.querySelector("#cancel-reset-btn"))==null||S.addEventListener("click",()=>{C=!1,D(l,!1)}),(i=l.querySelector("#confirm-reset-btn"))==null||i.addEventListener("click",()=>{ft(a.id),C=!1,D(l,!1)})}return{render:D}}const me=document.getElementById("app");let se=ct();Ve(se);const Ot=lt();Ke(Ot);function Te(){return se}function Me(){se=se==="dark"?"light":"dark",Ve(se),ut(se)}function Fe(){const e=kt(Ue());Ke(e),dt(e)}let Oe=!1;function Ie(e){const r=Oe&&typeof document.startViewTransition=="function";if(Oe=!0,r)try{document.startViewTransition(e);return}catch{}e()}function rt(){if(!me)return;const{view:e,programId:r,semIndex:o}=Mt();if(e==="calc"&&r&&ie(r)){Ce(r);const s=Ht({programId:r,initialSemIndex:o??0,getTheme:Te,onToggleTheme:Me,onCycleLang:Fe,onChangeProgram:()=>ae("#/select")});s&&Ie(()=>s.render(me));return}if(e==="result"&&r&&ie(r)){Ce(r);const s=Gt({programId:r,getTheme:Te,onToggleTheme:Me,onCycleLang:Fe,onOpenSemester:g=>ae(`#/calc/${encodeURIComponent(r)}?sem=${g}`)});s&&Ie(()=>s.render(me));return}if(e===null){const s=He();if(s&&ie(s)){ae(`#/calc/${encodeURIComponent(s)}`);return}ae("#/select");return}if(e!=="select"){ae("#/select");return}const E=Nt({getTheme:Te,onToggleTheme:Me,onCycleLang:Fe,initialProgramId:He(),onSelectProgram:s=>{Ce(s),ae(`#/calc/${encodeURIComponent(s)}`)}});Ie(()=>E.render(me))}window.addEventListener("hashchange",rt);rt();var pe,ze;(ze=(pe=window.Capacitor)==null?void 0:pe.isNativePlatform)!=null&&ze.call(pe)||ot({immediate:!0});export{We as _};
