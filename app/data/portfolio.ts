import type { Locale } from './channel'

type L<T = string> = Record<Locale, T>

/** Screenshots of client projects (hosted on the previous portfolio until they are copied here). */

export const PERSON = {
  name: { ar: 'يمان مندو', en: 'Yaman Mando', tr: 'Yaman Mando' } as L,
  roleStrong: { ar: 'مطوّر ويب (Senior)', en: 'Senior Web Developer', tr: 'Kıdemli Web Geliştirici' } as L,
  role: {
    ar: 'أبني منصات ويب وتطبيقات جوّال سريعة، من الواجهة إلى الخادم وقاعدة البيانات، تدعم العربية والإنجليزية بالكامل وتخدم آلاف المستخدمين.',
    en: 'I build fast web platforms and mobile apps, from the interface to the server and database, with full Arabic and English support, used by thousands of people.',
    tr: 'Arayüzden sunucuya ve veritabanına kadar; Arapça ve İngilizceyi tam destekleyen, binlerce kişinin kullandığı hızlı web platformları ve mobil uygulamalar geliştiriyorum.',
  } as L,
  email: 'yaman@promptjicode.com',
  phone: '+90 553 003 71 45',
  whatsapp: 'https://wa.me/905530037145',
  linkedin: 'https://www.linkedin.com/in/yaman-mando',
  github: 'https://github.com/yaman-mando',
}

export const STATS: { value: string, label: L }[] = [
  { value: '~90,000', label: { ar: 'مستخدم لمنصة «اختبارات»', en: 'users on Ekhtibarat', tr: 'Ekhtibarat kullanıcısı' } },
  { value: '5,000+', label: { ar: 'تنزيل لتطبيق «مكتمل»', en: 'Muktamel app installs', tr: 'Muktamel uygulama indirmesi' } },
  { value: '~70%', label: { ar: 'أسرع في تحميل الصفحات', en: 'faster page loads', tr: 'daha hızlı sayfa yükleme' } },
  { value: '9+', label: { ar: 'سنوات خبرة في تطوير الويب', en: 'years in web development', tr: 'yıllık web geliştirme deneyimi' } },
]

export const ABOUT = {
  heading: { ar: 'من الفكرة الأولى حتى الإطلاق على المتاجر.', en: 'From the first idea to the App Store release.', tr: 'İlk fikirden App Store yayınına kadar.' } as L,
  text: {
    ar: 'أعمل في تطوير الويب منذ أكثر من تسع سنوات، وعملت في السنوات الخمس الأخيرة على Vue.js وNuxt.js، وقبلها على Angular وWordPress. بنيت منصات ويب وتطبيقات جوّال من الصفر وأطلقتها لمستخدمين حقيقيين، مع دعم كامل للغتين العربية والإنجليزية واتجاهَي الكتابة. أهتم بالأداء والتصيير من جهة الخادم وأتمتة النشر، وأعمل بتنسيق وثيق مع فرق تطوير الخوادم والتصميم وإدارة المشاريع.',
    en: 'I’ve worked in web development for more than nine years: the last five with Vue.js and Nuxt.js, and Angular and WordPress before that. I’ve built web platforms and mobile apps from scratch and shipped them to real users, with full Arabic and English support in both writing directions. I care about performance, server-side rendering and automated delivery, and I work closely with backend, design and project-management teams.',
    tr: 'Dokuz yılı aşkın süredir web geliştirme alanında çalışıyorum: son beş yıldır Vue.js ve Nuxt.js, öncesinde Angular ve WordPress ile. Web platformlarını ve mobil uygulamaları sıfırdan geliştirip gerçek kullanıcılara sundum; Arapça ve İngilizceyi her iki yazı yönüyle tam olarak destekledim. Performansa, sunucu taraflı render’a ve otomatik dağıtıma önem veriyor; backend, tasarım ve proje yönetimi ekipleriyle yakın çalışıyorum.',
  } as L,
}

export interface Project {
  id: string
  name: L
  kind: L
  kpiValue?: string
  kpiLabel?: L
  tags: string[]
  url: string
  urlLabel: string
  image: string
  imageAlt: string
  points: L<string[]>
  extraLink?: { url: string, label: L }
}

export const PROJECTS: Project[] = [
  {
    id: 'ekhtibarat',
    name: { ar: 'اختبارات', en: 'Ekhtibarat', tr: 'Ekhtibarat' },
    kind: { ar: 'منصة تعليمية للتحضير للاختبارات · المملكة العربية السعودية', en: 'Education and exam-preparation platform · Saudi Arabia', tr: 'Eğitim ve sınav hazırlık platformu · Suudi Arabistan' },
    kpiValue: '~90,000',
    kpiLabel: { ar: 'مستخدم', en: 'users', tr: 'kullanıcı' },
    tags: ['Vue.js', 'Nuxt.js', 'TypeScript', 'Firebase', 'Azure', 'GitHub Actions'],
    url: 'https://ekhtibarat.com',
    urlLabel: 'ekhtibarat.com',
    image: '/img/ekhtibarat.webp',
    imageAlt: 'Ekhtibarat',
    points: {
      ar: [
        'طوّرت الواجهة الأمامية بالكامل من الصفر دون الاعتماد على أي قالب جاهز.',
        'واجهة ثنائية اللغة تدعم الكتابة من اليمين إلى اليسار وبالعكس، باستخدام @nuxtjs/i18n.',
        'نفّذت مسارات التدريب والاختبار بأنماط تدريب متعددة، مع صفحات لمتابعة تقدّم كل مستخدم وإحصاءاته.',
        'ربطت المنصة بخدمات Firebase (التحليلات، الاستضافة، Firestore، التخزين، الإشعارات) وبمنصة Azure.',
        'أنشأت مسارات النشر الآلي عبر GitHub Actions، وتولّيت إصدارات بيئة الإنتاج.',
      ],
      en: [
        'Built the entire frontend from scratch, without any template.',
        'A fully bilingual Arabic/English interface with RTL and LTR support using @nuxtjs/i18n.',
        'Training and exam flows with several training modes, plus progress and analytics views for each user.',
        'Integrated Firebase (Analytics, Hosting, Firestore, Storage, Notifications) and Azure.',
        'Set up CI/CD with GitHub Actions and owned production releases.',
      ],
      tr: [
        'Tüm frontend’i hiçbir hazır şablon kullanmadan sıfırdan geliştirdim.',
        '@nuxtjs/i18n ile RTL ve LTR destekli, tamamen iki dilli Arapça/İngilizce arayüz.',
        'Farklı eğitim modlarıyla eğitim ve sınav akışları; her kullanıcı için ilerleme ve analiz ekranları.',
        'Firebase (Analytics, Hosting, Firestore, Storage, Bildirimler) ve Azure entegrasyonu.',
        'GitHub Actions ile CI/CD kurdum ve canlı ortam yayınlarını yönettim.',
      ],
    },
  },
  {
    id: 'muktamel',
    name: { ar: 'مكتمل', en: 'Muktamel', tr: 'Muktamel' },
    kind: { ar: 'منصة عقارية على الويب وتطبيق للجوّال', en: 'Real-estate web platform and mobile app', tr: 'Emlak web platformu ve mobil uygulama' },
    kpiValue: '~70%',
    kpiLabel: { ar: 'أسرع في تحميل الصفحات', en: 'faster page loads', tr: 'daha hızlı sayfa yükleme' },
    tags: ['Vue.js', 'Nuxt.js', 'TypeScript', 'Ionic', 'REST APIs'],
    url: 'https://www.muktamel.com',
    urlLabel: 'muktamel.com',
    image: '/img/muktamel.webp',
    imageAlt: 'Muktamel',
    points: {
      ar: [
        'شاركت في بناء منصة الويب وتطبيق Android وiOS من الصفر، ضمن فريق من مطوّرَين اثنين للواجهات (أكثر من 5,000 تنزيل).',
        'خفّضت زمن تحميل الصفحات بنحو 70% عبر ضغط الصور على الخادم (Nuxt Image وIPX) وتأجيل تحميل المحتوى.',
        'طوّرت البحث عن العقارات، والخرائط وتحديد المواقع، وحاسبة تفاعلية لمساحات الأراضي باللغتين.',
        'أدرت إصدارات التطبيق على App Store وGoogle Play.',
        'تولّيت في السنة الأخيرة تطوير الواجهة الأمامية وصيانتها بشكل مستقل.',
      ],
      en: [
        'Built the web platform and the Android/iOS app from scratch as one of two senior frontend developers (5,000+ installs).',
        'Cut page-load time by about 70% with server-side image compression (Nuxt Image + IPX) and lazy loading.',
        'Property search, maps and location features, and an interactive land-area calculator in Arabic and English.',
        'Managed releases to the App Store and Google Play.',
        'In the final year, owned frontend development and maintenance on my own.',
      ],
      tr: [
        'Web platformunu ve Android/iOS uygulamasını, iki kıdemli frontend geliştiriciden biri olarak sıfırdan geliştirdim (5.000+ indirme).',
        'Sunucu taraflı görsel sıkıştırma (Nuxt Image + IPX) ve lazy loading ile sayfa yükleme süresini yaklaşık %70 azalttım.',
        'Arapça ve İngilizce mülk arama, harita ve konum özellikleri ile interaktif arsa alanı hesaplayıcısı.',
        'App Store ve Google Play yayınlarını yönettim.',
        'Son yılda frontend geliştirmesini ve bakımını tek başıma üstlendim.',
      ],
    },
  },
  {
    id: 'emtihani',
    name: { ar: 'امتحاني', en: 'Emtihani', tr: 'Emtihani' },
    kind: {
      ar: 'منصة مجانية للتدرّب على أسئلة المنهاج السوري · مشروعي الخاص',
      en: 'Free practice platform for the Syrian school curriculum · my own product',
      tr: 'Suriye okul müfredatı için ücretsiz pratik platformu · kendi ürünüm',
    },
    tags: ['Nuxt 4', 'TypeScript', 'Tailwind CSS', 'Cloudflare Workers', 'Cloudflare D1', 'PWA', 'KaTeX', 'RTL'],
    url: 'https://emtihani.promptjicode.com',
    urlLabel: 'emtihani.promptjicode.com',
    image: '/img/emtihani.webp',
    imageAlt: 'Emtihani',
    points: {
      ar: [
        'منصة عربية مجانية ومن دون تسجيل لطلاب المدارس في سوريا، بدأت بالصف التاسع والبكالوريا بفرعيها، وأطلقتها في ذكرى التحرير، 8 كانون الأول 2026. الأسئلة مربوطة بالكتب المدرسية، ومع كل إجابة شرح ورقم الصفحة في الكتاب.',
        'اختيار أسئلة يتكيّف مع الطالب: يركّز على أخطائه السابقة وعلى صعوبة كل سؤال كما تقيسها إجابات الطلاب، ويبقى سجلّه على جهازه فقط.',
        'تدريب بتصحيح فوري، وامتحانات بوقت يرسلها الخادم سؤالًا بعد سؤال مع حماية من الغش، وخطة مراجعة بأرقام الصفحات بعد كل تدريب يمكن نسخها أو طباعتها أو مشاركتها.',
        'تحديات جماعية للصفوف والأصدقاء بترتيب مباشر ورسالة دعوة جاهزة للواتساب، وأدوات للتوجيه الجامعي واختيار التخصص.',
        'لوحة تحكم لإدخال الأسئلة ومراجعتها: رفع الصور، ومعادلات KaTeX، وتصدير Excel للمراجعين. وتعمل المنصة كتطبيق على الموبايل (PWA).',
      ],
      en: [
        'A free Arabic platform with no sign-up for school students in Syria, starting with grade 9 and both baccalaureate tracks, launched on 8 December 2026. Questions are tied to the school textbooks, and every answer comes with an explanation and the book page.',
        'Adaptive question selection that focuses on each student’s past mistakes and on every question’s difficulty as measured from students’ answers; a student’s history stays on their own device.',
        'Practice with instant feedback, timed exams served one question at a time with anti-cheating checks, and a review plan with page numbers after every session, ready to copy, print or share.',
        'Group challenges for classes and friends with a live ranking and a ready WhatsApp invite, plus university-guidance and choose-your-major tools.',
        'An admin panel for writing and reviewing questions: image uploads, KaTeX formulas and Excel export for reviewers. The platform also installs on phones as a PWA.',
      ],
      tr: [
        'Suriye’deki okul öğrencileri için kayıt gerektirmeyen, ücretsiz bir Arapça platform; 9. sınıf ve lise son sınıfın iki alanıyla başladı ve 8 Aralık 2026’da yayına girdi. Sorular okul ders kitaplarına bağlı; her cevapta açıklama ve kitaptaki sayfa var.',
        'Öğrencinin geçmiş hatalarına ve öğrenci cevaplarından ölçülen soru zorluğuna odaklanan uyarlanabilir soru seçimi; öğrencinin geçmişi yalnızca kendi cihazında kalır.',
        'Anında geri bildirimli pratik, sunucunun soruları tek tek gönderdiği kopyaya karşı korumalı süreli sınavlar ve her çalışmadan sonra kopyalanıp yazdırılabilen, sayfa numaralı tekrar planı.',
        'Sınıflar ve arkadaşlar için canlı sıralamalı grup yarışmaları ve hazır WhatsApp daveti; ayrıca üniversite yönlendirme ve bölüm seçme araçları.',
        'Soru yazma ve inceleme için yönetim paneli: görsel yükleme, KaTeX formülleri ve inceleyiciler için Excel dışa aktarma. Platform telefona PWA olarak da kurulur.',
      ],
    },
  },
  {
    id: 'promptjicode',
    name: { ar: 'PromptjiCode Interview', en: 'PromptjiCode Interview', tr: 'PromptjiCode Interview' },
    kind: {
      ar: 'منصة تدريب على مقابلات المطوّرين: Frontend وBackend وFull-stack · مشروعي الخاص',
      en: 'Developer interview practice: Frontend, Backend and Full-stack · my own product',
      tr: 'Geliştirici mülakat pratiği: Frontend, Backend ve Full-stack · kendi ürünüm',
    },
    kpiValue: '3',
    kpiLabel: { ar: 'مسارات · 19 موضوعًا · 3 لغات', en: 'tracks · 19 topics · 3 languages', tr: 'alan · 19 konu · 3 dil' },
    tags: ['Nuxt 4', 'TypeScript', 'Tailwind CSS', 'Cloudflare Workers', 'Cloudflare D1', 'i18n / RTL'],
    url: 'https://interview.promptjicode.com',
    urlLabel: 'interview.promptjicode.com',
    image: '/img/interview-desktop.webp',
    imageAlt: 'PromptjiCode Interview',
    extraLink: { url: 'https://github.com/yaman-mando/promptjicode-interview', label: { ar: 'الكود على GitHub', en: 'Code on GitHub', tr: 'Kod GitHub’da' } },
    points: {
      ar: [
        'منصة اختبارات لمقابلات العمل بثلاثة مسارات (Frontend وBackend وFull-stack) وثلاث لغات: العربية (RTL) والإنجليزية والتركية. تغطي JavaScript وReact وVue وAngular وTypeScript، وفي الباك اند SQL والـ APIs والمعمارية والأمان مع Node.js وPython وPHP/Laravel وC#/.NET.',
        'لكل مسار مستويات Junior وMid وSenior، واختبار مخصص حسب المواضيع أو لغة البرمجة مع مؤقت، واختبار مفتوح يتكيّف مع الإجابات ليقدّر مستوى المستخدم.',
        'التصحيح على الخادم برمز موقّع وخيارات مخلوطة لكل اختبار، فلا تصل الإجابات إلى المتصفح، وتُحفظ النتائج والنِّسب المئوية في Cloudflare D1.',
        'صفحة نتيجة فيها صورة مشاركة تُرسم في المتصفح، وطباعة مع مراجعة كاملة، وزر للإبلاغ عن الأخطاء مع فلتر للكلمات غير اللائقة.',
        'أداة فحص تشغّل كود JavaScript وPython وPHP في بنك الأسئلة وتتأكد أن الإجابة المعتمدة هي الناتج الحقيقي.',
        'لوحة تحكم فيها إحصاءات الاختبارات والزوار (الدول والأجهزة والمصادر) وصعوبة كل سؤال والبلاغات، وتعمل على Cloudflare Workers مع نشر تلقائي من GitHub.',
      ],
      en: [
        'An interview practice platform with three tracks (Frontend, Backend, Full-stack) in Arabic (RTL), English and Turkish. It covers JavaScript, React, Vue, Angular and TypeScript, and on the backend SQL, APIs, architecture and security with Node.js, Python, PHP/Laravel and C#/.NET.',
        'Each track has Junior, Mid and Senior tests, custom tests by topic or language with a timer, and an adaptive open test that estimates the user’s level.',
        'Grading runs on the server with signed tokens and per-test shuffled options, so answers never reach the browser; results and percentiles are stored in Cloudflare D1.',
        'A result page with a share image drawn in the browser, printing with a full review, and a report-a-mistake button with a bad-word filter.',
        'A verifier runs the JavaScript, Python and PHP code in the question bank and checks that the marked answer is the real output.',
        'An admin dashboard with test and visitor stats (countries, devices, sources), per-question difficulty and reports, running on Cloudflare Workers with automatic deploys from GitHub.',
      ],
      tr: [
        'Arapça (RTL), İngilizce ve Türkçe, üç alanlı (Frontend, Backend, Full-stack) bir mülakat pratik platformu. JavaScript, React, Vue, Angular ve TypeScript’i; backend’de ise Node.js, Python, PHP/Laravel ve C#/.NET ile SQL, API’ler, mimari ve güvenliği kapsar.',
        'Her alanda Junior, Mid ve Senior testleri, konuya veya dile göre zamanlı özel testler ve kullanıcının seviyesini tahmin eden uyarlanabilir açık test var.',
        'Değerlendirme imzalı token’larla ve her testte karıştırılan seçeneklerle sunucuda yapılır, cevaplar tarayıcıya hiç ulaşmaz; sonuçlar ve yüzdelikler Cloudflare D1’de saklanır.',
        'Tarayıcıda çizilen paylaşım görseli, tam incelemeyle yazdırma ve uygunsuz kelime filtresi olan bir hata bildirme butonu içeren sonuç sayfası.',
        'Soru bankasındaki JavaScript, Python ve PHP kodunu çalıştırıp işaretli cevabın gerçek çıktı olduğunu doğrulayan bir araç.',
        'Test ve ziyaretçi istatistikleri (ülkeler, cihazlar, kaynaklar), soru başına zorluk ve bildirimler içeren bir yönetim paneli; GitHub’dan otomatik dağıtımla Cloudflare Workers üzerinde çalışır.',
      ],
    },
  },
]

export const SKILLS: { title: L, text: L }[] = [
  { title: { ar: 'الواجهات الأمامية', en: 'Frontend', tr: 'Frontend' }, text: { ar: 'Vue.js 2 & 3, Nuxt.js 2 & 3, TypeScript, JavaScript (ES6+), HTML5, CSS/SASS', en: 'Vue.js 2 & 3, Nuxt.js 2 & 3, TypeScript, JavaScript (ES6+), HTML5, CSS/SASS', tr: 'Vue.js 2 & 3, Nuxt.js 2 & 3, TypeScript, JavaScript (ES6+), HTML5, CSS/SASS' } },
  { title: { ar: 'إدارة الحالة والبنية', en: 'State & architecture', tr: 'State ve mimari' }, text: { ar: 'Pinia, Vuex, Composables, SSR/SSG, Lazy loading, Nuxt Image (IPX)', en: 'Pinia, Vuex, Composables, SSR/SSG, Lazy loading, Nuxt Image (IPX)', tr: 'Pinia, Vuex, Composables, SSR/SSG, Lazy loading, Nuxt Image (IPX)' } },
  { title: { ar: 'تعدد اللغات وRTL', en: 'i18n & RTL', tr: 'i18n ve RTL' }, text: { ar: 'واجهات عربية وإنجليزية، ‎@nuxtjs/i18n، تخطيطات RTL/LTR، منتجات موجّهة لأسواق الخليج والشرق الأوسط', en: 'Arabic/English interfaces, @nuxtjs/i18n, RTL/LTR layouts, products for Gulf and MENA markets', tr: 'Arapça/İngilizce arayüzler, @nuxtjs/i18n, RTL/LTR düzenler, Körfez ve MENA pazarı ürünleri' } },
  { title: { ar: 'تطبيقات الجوّال', en: 'Mobile', tr: 'Mobil' }, text: { ar: 'Ionic، إصدارات Android وiOS، النشر على App Store وGoogle Play', en: 'Ionic, Android and iOS builds, App Store and Google Play releases', tr: 'Ionic, Android ve iOS derlemeleri, App Store ve Google Play yayınları' } },
  { title: { ar: 'الخادم والسحابة (Backend)', en: 'Backend & cloud', tr: 'Backend ve bulut' }, text: { ar: 'Node.js, Nuxt server (Nitro), REST APIs, SQL (SQLite/D1), Authentication, Cloudflare Workers, Firebase, Azure', en: 'Node.js, Nuxt server (Nitro), REST APIs, SQL (SQLite/D1), Authentication, Cloudflare Workers, Firebase, Azure', tr: 'Node.js, Nuxt server (Nitro), REST APIs, SQL (SQLite/D1), Authentication, Cloudflare Workers, Firebase, Azure' } },
  { title: { ar: 'النشر والتسليم', en: 'Delivery', tr: 'Teslimat' }, text: { ar: 'Git, GitHub, GitHub Actions, CI/CD', en: 'Git, GitHub, GitHub Actions, CI/CD', tr: 'Git, GitHub, GitHub Actions, CI/CD' } },
  { title: { ar: 'مهارات أخرى', en: 'Also', tr: 'Diğer' }, text: { ar: 'Angular لمدة سنتين، WordPress وPHP، تحسين الظهور في محركات البحث، Bootstrap', en: 'Angular (2 years), WordPress & PHP, SEO, Bootstrap', tr: 'Angular (2 yıl), WordPress ve PHP, SEO, Bootstrap' } },
  { title: { ar: 'أدوات الذكاء الاصطناعي', en: 'AI tools', tr: 'Yapay zekâ araçları' }, text: { ar: 'أستخدم Claude وChatGPT وGitHub Copilot وGemini في البحث وتتبّع الأخطاء وكتابة الاختبارات، مع مراجعة دقيقة لكل النتائج', en: 'Claude, ChatGPT, GitHub Copilot and Gemini for research, debugging and tests, always with careful review', tr: 'Araştırma, hata ayıklama ve test için Claude, ChatGPT, GitHub Copilot ve Gemini; her zaman dikkatli kontrolle' } },
]

export const JOBS: { when: L, title: L, org: string, text: L }[] = [
  {
    when: { ar: '2021 – الآن', en: '2021 – Present', tr: '2021 – Günümüz' },
    title: { ar: 'مطوّر واجهات أمامية', en: 'Frontend Developer', tr: 'Frontend Geliştirici' },
    org: 'ORBIT',
    text: {
      ar: 'المطوّر الرئيسي للواجهات الأمامية في منصتَي «اختبارات» و«مكتمل»، من تصميم البنية والتنفيذ إلى تحسين الأداء والإصدارات. أعمل على مشاريع Vue 2/Nuxt 2 وVue 3/Nuxt 3 باستخدام Vuex وPinia.',
      en: 'Lead frontend developer on Ekhtibarat and Muktamel, from architecture and implementation to performance and releases. I work on Vue 2/Nuxt 2 and Vue 3/Nuxt 3 codebases with Vuex and Pinia.',
      tr: 'Ekhtibarat ve Muktamel’in ana frontend geliştiricisiyim; mimari ve geliştirmeden performansa ve yayınlara kadar. Vuex ve Pinia ile Vue 2/Nuxt 2 ve Vue 3/Nuxt 3 projeleri üzerinde çalışıyorum.',
    },
  },
  {
    when: { ar: '2017 – 2021', en: '2017 – 2021', tr: '2017 – 2021' },
    title: { ar: 'مطوّر واجهات أمامية', en: 'Frontend Developer', tr: 'Frontend Geliştirici' },
    org: 'ADAM ICT',
    text: {
      ar: 'طوّرت ما بين 20 و50 موقعاً لعملاء الشركة وتولّيت صيانتها، معظمها على WordPress مع تخصيص القوالب وPHP وتصميم متجاوب وتحسين لمحركات البحث. كما طوّرت واجهة مشروع عقاري، وعملت بإطار Angular لمدة عامين.',
      en: 'Built and maintained 20–50 client websites, mostly on WordPress with custom themes and PHP, responsive design and SEO. I also built the frontend of a real-estate project and worked with Angular for two years.',
      tr: 'Çoğu WordPress tabanlı 20–50 müşteri sitesini özel tema, PHP, duyarlı tasarım ve SEO ile geliştirip bakımını yaptım. Ayrıca bir emlak projesinin frontend’ini geliştirdim ve iki yıl Angular ile çalıştım.',
    },
  },
  {
    when: { ar: '2009 – 2017', en: '2009 – 2017', tr: '2009 – 2017' },
    title: { ar: 'إدارة تقنية المعلومات', en: 'IT Management', tr: 'Bilgi Teknolojileri Yönetimi' },
    org: '',
    text: {
      ar: 'شغلت منصب مدير تقنية المعلومات في شركة باشا سراي، ومستشفى النور الخاص، وجمعية شباب الخير، وشركة أبو اللبن. طوّرت أنظمة داخلية للمحاسبة والمبيعات ومواقع إلكترونية للشركات، وأشرفت على العمليات التقنية اليومية.',
      en: 'IT Manager at Paşa Saray, Al-Noor Private Hospital, Shabab Al Kheer Charity and Aboullaban. Built internal accounting and sales systems and company websites, and ran daily IT operations.',
      tr: 'Paşa Saray, Al-Noor Özel Hastanesi, Shabab Al Kheer Derneği ve Aboullaban’da BT Müdürü. Dahili muhasebe ve satış sistemleri ile şirket web siteleri geliştirdim, günlük BT operasyonlarını yönettim.',
    },
  },
]

export const EDUCATION: { title: L, school: L, year: string }[] = [
  { title: { ar: 'بكالوريوس تكنولوجيا المعلومات (BIT)', en: 'Bachelor of Information Technology (BIT)', tr: 'Bilgi Teknolojileri Lisansı (BIT)' }, school: { ar: 'الجامعة الافتراضية السورية', en: 'Syrian Virtual University', tr: 'Suriye Sanal Üniversitesi' }, year: '2012' },
  { title: { ar: 'دبلوم تقني في هندسة الحاسوب', en: 'Technical Diploma in Computer Engineering', tr: 'Bilgisayar Mühendisliği Teknik Diploması' }, school: { ar: 'جامعة البعث', en: 'Al-Baath University', tr: 'Al-Baath Üniversitesi' }, year: '2009' },
]

export const LANGUAGES: { name: L, level: L }[] = [
  { name: { ar: 'العربية', en: 'Arabic', tr: 'Arapça' }, level: { ar: 'اللغة الأم', en: 'Native', tr: 'Ana dil' } },
  { name: { ar: 'الإنجليزية', en: 'English', tr: 'İngilizce' }, level: { ar: 'إتقان مهني', en: 'Professional working', tr: 'Profesyonel çalışma düzeyi' } },
  { name: { ar: 'التركية', en: 'Turkish', tr: 'Türkçe' }, level: { ar: 'إتقان مهني', en: 'Professional working', tr: 'Profesyonel çalışma düzeyi' } },
]

export interface Service {
  id: 'build' | 'rescue' | 'speed'
  title: L
  text: L
  points: L<string[]>
}

/** What I offer. Each card opens an email with the service as the subject. */
export const SERVICES: Service[] = [
  {
    id: 'build',
    title: { ar: 'تطوير مواقع وتطبيقات الويب', en: 'Web development', tr: 'Web geliştirme' },
    text: {
      ar: 'أبني الواجهة وحدها لفريقك، أو المشروع كاملًا من الواجهة إلى الخادم وقاعدة البيانات والنشر، بكود منظّم يسهل تطويره لاحقًا.',
      en: 'I build the interface for your team, or the whole project from the interface to the server, database and launch, with clean code that is easy to grow.',
      tr: 'Ekibiniz için yalnızca arayüzü ya da arayüzden sunucuya, veritabanına ve yayına kadar projenin tamamını, büyütmesi kolay temiz kodla geliştiririm.',
    },
    points: {
      ar: ['منصات تعليمية ومتاجر ومواقع شركات', 'لوحات تحكم وتطبيقات SaaS مع الخادم وقاعدة البيانات', 'دعم كامل للعربية وRTL وتعدد اللغات'],
      en: ['Learning platforms, stores and company sites', 'Dashboards and SaaS apps, server and database included', 'Full Arabic, RTL and multi-language support'],
      tr: ['Eğitim platformları, mağazalar ve kurumsal siteler', 'Sunucu ve veritabanıyla yönetim panelleri ve SaaS uygulamaları', 'Tam Arapça, RTL ve çok dilli destek'],
    },
  },
  {
    id: 'rescue',
    title: { ar: 'مراجعة الكود وتحسين جودته', en: 'Code review and quality', tr: 'Kod incelemesi ve kalite' },
    text: {
      ar: 'أراجع الكود، ومنه الكود المكتوب بأدوات الذكاء الاصطناعي، وأجد نقاط الضعف قبل أن تظهر مع المستخدمين أو مع نمو المشروع.',
      en: 'I review code, including code written with AI tools, and find the weak spots before users or growth expose them.',
      tr: 'Yapay zekâ araçlarıyla yazılanlar dahil kodu inceler, zayıf noktaları kullanıcılar ya da büyüme ortaya çıkarmadan önce bulurum.',
    },
    points: {
      ar: ['الأمان والأداء وقابلية الصيانة', 'إعادة هيكلة تدريجية دون إيقاف العمل', 'معايير مشتركة للفريق'],
      en: ['Security, performance and maintainability', 'Step-by-step refactoring without stopping work', 'Shared standards for the team'],
      tr: ['Güvenlik, performans ve bakım kolaylığı', 'İşi durdurmadan adım adım yeniden yapılandırma', 'Ekip için ortak standartlar'],
    },
  },
  {
    id: 'speed',
    title: { ar: 'الأداء والظهور في محركات البحث', en: 'Performance and SEO', tr: 'Performans ve SEO' },
    text: {
      ar: 'أقيس سرعة الموقع وأصلح ما يبطئه، وأجهّزه تقنيًا ليظهر في نتائج البحث.',
      en: 'I measure a site’s speed, fix what slows it down, and get it technically ready for search engines.',
      tr: 'Sitenin hızını ölçer, yavaşlatanı düzeltir ve arama motorları için teknik olarak hazırlarım.',
    },
    points: {
      ar: ['Core Web Vitals وسرعة التحميل', 'تحسين الصور والخطوط والتحميل الكسول', 'SEO تقني للمواقع متعددة اللغات'],
      en: ['Core Web Vitals and load speed', 'Images, fonts and lazy loading', 'Technical SEO for multi-language sites'],
      tr: ['Core Web Vitals ve yükleme hızı', 'Görseller, fontlar ve lazy loading', 'Çok dilli siteler için teknik SEO'],
    },
  },
]
