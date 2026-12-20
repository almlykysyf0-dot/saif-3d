// Shared project catalogue. Each pair contains Arabic, then English.
window.Saif = (() => {
  const github = 'https://github.com/almlykysyf0-dot';
  const site = 'https://saif-portfolio.comfytoast8.chatgpt.site/portfolio/';
  const projects = [
    {
      id: 'kinza', title: ['كينزا 3D', 'Kinza 3D'], kind: '3d',
      sub: ['ثماني نكهات في مشهد واحد', 'Eight flavours in one scene'],
      text: ['صمّمت تجربة عرض تتحرك فيها العبوة مع التمرير. بدّل النكهة لترى كيف تتغيّر ألوان المشهد والإضاءة حول المعدن. هذا تصوّر تصميمي مستقل.', 'I built a scroll-driven product study. Switch flavours to see the lighting and reflections change around the can. This is an independent design concept.'],
      tech: ['Three.js', 'React', 'GSAP'], image:'kinza.webp', demo:'demos/kinza.html',
      cv:['عرض تفاعلي لثماني نكهات مع انتقالات ثلاثية الأبعاد تتبع حركة التمرير.','A scroll-driven 3D product study with eight flavours and animated transitions.']
    },
    {
      id:'vision', title:['مختبر الرؤية', 'CNN Vision Lab'], kind:'3d',
      sub:['من البكسل إلى التصنيف', 'From pixels to predictions'],
      text:['حوّلت خطوات معالجة الصورة إلى 13 محطة تفاعلية بالعربية. حرّك المرشّح فوق المصفوفة، ثم دوّر الشبكة لتفحص مخرجات الطبقات خطوة بخطوة.', 'I turned image processing into 13 interactive lessons in Arabic. Move a filter across a pixel grid, then rotate the network to inspect its layers.'],
      tech:['Three.js','JavaScript','CNN'], image:'vision.webp',demo:'demos/vision.html',
      cv:['مختبر عربي يشرح الالتفاف والتجميع والتسطيح عبر 13 محطة تفاعلية.', 'An Arabic learning lab with 13 interactive stops on convolution, pooling and flattening.']
    },
    {
      id:'safarko', live:'https://safarko-travel-platform.onrender.com/', tour:'https://saif-portfolio.comfytoast8.chatgpt.site/safarko/', cta:['فتح منصة سفركو','Open Safarko'], title:['سفركو','Safarko'], kind:'web',
      sub:['البحث عن الرحلات والحجز', 'Travel search and booking'],
      text:['بدأت من سؤال المسافر عن الرحلة المناسبة بين اليمن والسعودية. جمعت مواعيد الانطلاق والأسعار والمقاعد في واجهة واحدة، وربطت الحجز التجريبي بمتابعة الطلبات لدى المكتب. البيانات تجريبية. يمكنك تجربة الموقع أو تصفّح صور الواجهات.', 'I designed a booking flow for travel between Yemen and Saudi Arabia, connecting schedules, prices and seat selection to an office dashboard. The demo uses sample data. Explore the live site or browse the interface tour.'],
      tech:['Laravel','MySQL','JavaScript'],image:'safarko.webp',
      cv:['منصة تجريبية تجمع البحث عن الرحلات وحجز المقاعد ومتابعة الطلبات من المكتب.', 'A travel demo for searching schedules, reserving seats and reviewing bookings at the office.']
    },
    {
      id:'waqar', live:'https://waqar-commerce.onrender.com/', tour:'https://saif-portfolio.comfytoast8.chatgpt.site/waqar/', cta:['فتح متجر وقار','Open WAQAR'], title:['وقار','WAQAR'], kind:'mobile',
      sub:['متجر للأزياء الرجالية', 'Menswear storefront'],
      text:['صمّمت رحلة الطلب من تصفّح الأزياء واختيار القطعة إلى متابعة التوصيل. يربط التطبيق واجهة العميل بلوحة الإدارة وواجهة السائق عبر خدمات Laravel. يمكنك زيارة المتجر أو تصفّح صور الواجهات.', 'I designed the path from browsing menswear to tracking a delivery. A Laravel API connects the Flutter storefront, admin workspace and driver view. Visit the storefront or take the interface tour.'],
      tech:['Flutter','Laravel','MySQL'],image:'waqar.webp', second:'catalog.webp',
      cv:['تطبيق متجر يربط العميل والإدارة والسائق بواجهات للمنتجات والطلبات والتوصيل.', 'A mobile shop connecting customers, store managers and drivers across orders and delivery.']
    },
    {
      id:'tactora', title:['تاكتورا','TACTORA'], kind:'desktop',
      sub:['حواف لوحة اللمس كأزرار تحكّم', 'Touchpad edge controls'],
      text:['حوّلت أطراف لوحة اللمس إلى مساحات مخصّصة للتحكم بالصوت والسطوع والوسائط على ويندوز، مع إعدادات مختلفة لكل تطبيق. الإصدار تجريبي واختبار توافق الإيماءات مع الأجهزة مستمر.', 'I mapped the edges of a Windows touchpad to audio, brightness and media controls, with profiles for different apps. This release candidate is still undergoing hardware compatibility tests.'],
      tech:['Flutter Desktop','C++17','Windows'],image:'tactora.webp',repo:'TACTORA',release:true,
      cv:['أداة تجريبية للتحكم بالصوت والسطوع والوسائط عبر حواف لوحة اللمس في ويندوز.', 'A Windows release candidate that maps touchpad edges to volume, brightness and media controls.']
    },
    {
      id:'nexora', title:['نيكسورا','Nexora'], kind:'mobile',
      sub:['استهلاك الإنترنت وباقات البيانات', 'Mobile data and plan tracking'],
      text:['صمّمت نيكسورا ليجيب عن سؤال يتكرر كل يوم. كم تبقّى من الباقة؟ يتيح التطبيق تتبّع استهلاك كل تطبيق على أندرويد، وضبط الحدود، وتصدير التقارير بصيغتَي PDF وExcel.', 'I built Nexora around a daily question. How much data is left? It tracks usage by Android app and lets people set limits and export PDF and Excel reports.'],
      tech:['Flutter','Android','Dart'], image:'nexora.svg',repo:'NetPulse',release:true,
      cv:['تطبيق أندرويد لمراقبة استهلاك البيانات حسب التطبيق وإدارة الباقات وتصدير التقارير.', 'An Android app for monitoring data by app, managing plans and exporting usage reports.']
    },
    {
      id:'riwaq', title:['رِواق','Riwaq'], kind:'desktop',
      sub:['إدارة المكتبة بالعربية', 'Arabic library management'],
      text:['في رِواق يتابع أمين المكتبة النسخة من تسجيلها في الفهرس إلى إعارتها وإرجاعها. أضفت إدارة المخزون والمبيعات وصلاحيات الموظفين والنسخ الاحتياطي على جهاز ويندوز واحد.', 'I built a Windows workspace that follows a book from cataloguing to checkout and return. It also handles inventory, sales, staff roles and local backups.'],
      tech:['C#','.NET','SQL Server'],image:'riwaq.webp',repo:'riwaq',release:true,
      cv:['برنامج ويندوز لإدارة فهرس الكتب والإعارة والمبيعات وصلاحيات الموظفين بالعربية.', 'An Arabic Windows tool for cataloguing books, processing loans and managing sales and staff roles.']
    },
    {
      id:'parcels', title:['توصيل الشحنات','Parcel Delivery'],kind:'web',
      sub:['تتبّع مراحل التوصيل','Tracking a delivery'],
      text:['درست كيف أعرض مسار الشحنة للمرسل والمستلم. في كل مرحلة يظهر ما حدث للشحنة وأين وصلت، من لحظة الاستلام حتى التسليم.', 'I explored how to show a parcel’s journey to both sender and recipient, keeping each step visible from pickup to delivery.'],
      tech:['UI Design','Prototyping'], image:'parcels.svg',
      cv:['تصوّر لواجهة تتبّع تُظهر للمرسل والمستلم مرحلة وصول الشحنة.', 'A tracking interface concept showing senders and recipients the current delivery stage.']
    },
    {
      id:'game',title:['تجربة ألعاب','Game prototype'],kind:'game',
      sub:['قيد التطوير','In development'],
      text:['أطوّر لعبة باستخدام Unreal Engine 5. خبرتي في المحرّك متوسطة، وأتعلّم بالممارسة من خلال بناء التجربة واختبارها. اللعبة ما زالت قيد التطوير.', 'I’m developing a game in Unreal Engine 5. I have intermediate experience with the engine and build on it through hands-on prototyping and testing. The game is still in development.'],
      tech:['Unreal Engine 5'], image:'terrain.svg',
      cv:['لعبة قيد التطوير بمحرك Unreal Engine 5. مستوى الخبرة في المحرك متوسط.', 'A game in development with Unreal Engine 5. Intermediate experience with the engine.']
    }
  ];
  return {github, site, projects};
})();
