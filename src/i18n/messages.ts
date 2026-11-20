const en = {
  meta: {
    title: 'Ozan Utku Yılmaz | Software Engineer',
    description: 'Ozan Utku Yılmaz is a software engineer based in Istanbul. Explore his software projects, experience, and the problems he has worked on.',
    locale: 'en_US',
  },
  common: { skip: 'Skip to content', home: 'Return to Home', notFound: 'This page could not be found.' },
  nav: {
    label: 'Main navigation', top: 'Ozan Utku Yılmaz, back to top', work: 'Projects', about: 'About', contact: 'Contact',
    language: 'Site language', english: 'Read in English', turkish: 'Türkçe oku',
  },
  hero: {
    role: 'Software Engineer', location: 'Istanbul, Türkiye',
    intro: 'I build software for clients, teams, and my own projects. My work ranges from prototyping new ideas to improving existing systems.',
    work: 'View projects', portraitAlt: 'Portrait of Ozan Utku Yılmaz',
  },
  work: {
    title: 'Projects', more: 'All repositories on GitHub', details: 'Code & details', gameplay: 'Gameplay', story: 'Project story',
    technologies: 'Technologies for {title}', githubLabel: '{title} on GitHub', videoLabel: 'Watch {title} gameplay', storyLabel: 'Read the {title} project story',
  },
  about: {
    title: 'About',
    intro: 'I start by understanding the problem, then learn what I need to solve it. I’ve built tools from scratch for business owners and helped engineering teams improve systems already in use.',
    education: 'Education', degree: 'BSc, Computer Engineering', university: 'MEF University · 2021–2025', honors: 'Honors · GPA 3.22 / 4.00',
    experience: 'Experience', linkedin: 'LinkedIn profile',
    jobs: [
      { company: 'PEILABS', date: 'Part-time · Nov 2024–Oct 2025', text: 'Built multiplayer systems in C# and Unity while finishing university. Replaced polling with an event-driven AI architecture, improving AI system performance by 30%.' },
      { company: 'Omni Factors', date: 'Internship · Aug–Sep 2024', text: 'Built full-stack features and CRM automations with Node.js and Zendesk APIs. Resolved an API rate-limiting issue affecting system stability.' },
      { company: 'Microsoft', date: 'Internship · Jul–Aug 2024', text: 'Worked on time-series models in Python and PyTorch: preparing data, training LSTM and GRU models, and evaluating the results.' },
    ],
  },
  contact: {
    title: 'Contact',
    copyLabel: 'Copy email address', copy: 'Copy email', copied: 'Copied', success: 'Email copied.',
    failure: 'Select the email address to copy it, or click it to open your email app.',
  },
  footer: { top: 'Back to top' },
  artwork: {
    commerce: { alt: 'Architecture illustration: API, queue, worker, database, and cache', caption: 'Order confirmation pipeline' },
    outreach: { alt: 'Workflow illustration: discover creators, deduplicate leads, send outreach, track follow-ups', caption: 'YouTube → Apps Script → Google Sheets' },
    spline: { alt: 'Illustration of two Bézier splines with control points and a generated road mesh', caption: 'Control points → curves → mesh' },
    valet: { alt: 'Illustration of ValetOps data relationships between staff, tickets, cars, and parking', caption: 'Valet operations data model' },
    workshop: { alt: 'Illustration of four players connected to one shared multiplayer workshop', caption: 'Shared orders and budget for up to four players' },
    compression: { alt: 'Conceptual illustration of repeated data becoming dictionary codes with LZW', caption: 'Text and bitmap compression' },
    assembly: { alt: 'A five-by-five tic-tac-toe board illustrating the configurable MIPS assembly game', caption: 'Configurable board size' },
    circles: { alt: 'Illustration of circles packed without overlapping', caption: 'Non-overlapping circle placement' },
    arcade: { alt: 'Illustration for a mobile idle arcade prototype; see the gameplay video for the actual game', caption: 'Mobile prototype in Unity' },
    queue: 'QUEUE', worker: 'WORKER', email: 'Email', discover: 'Discover', connect: 'Contact', follow: 'Track replies',
    staff: 'Staff', cars: 'Cars', tickets: 'Tickets', parking: 'Parking', workshopSteps: 'Cut → Paint → Deliver',
  },
};

// The shared shape makes missing interface translations a TypeScript error.
const tr: typeof en = {
  meta: {
    title: 'Ozan Utku Yılmaz | Yazılım Mühendisi',
    description: 'Ozan Utku Yılmaz, İstanbul’da yaşayan bir yazılım mühendisidir. Geliştirdiği yazılım projelerine, deneyimine ve üzerinde çalıştığı problemlere göz atın.',
    locale: 'tr_TR',
  },
  common: { skip: 'İçeriğe geç', home: 'Ana sayfaya dön', notFound: 'Bu sayfa bulunamadı.' },
  nav: {
    label: 'Ana gezinme', top: 'Ozan Utku Yılmaz, sayfanın başına dön', work: 'Projeler', about: 'Hakkımda', contact: 'İletişim',
    language: 'Site dili', english: 'Read in English', turkish: 'Türkçe oku',
  },
  hero: {
    role: 'Yazılım Mühendisi', location: 'İstanbul, Türkiye',
    intro: 'Müşteri projelerinde, ekip içinde ve kendi projelerimde yazılım geliştiriyorum. Yeni fikirleri prototipe dönüştürüyor, mevcut sistemleri iyileştiriyorum.',
    work: 'Projeleri incele', portraitAlt: 'Ozan Utku Yılmaz’ın portresi',
  },
  work: {
    title: 'Projeler', more: 'GitHub’daki tüm depolar', details: 'Kod ve detaylar', gameplay: 'Oynanış', story: 'Projenin hikâyesi',
    technologies: '{title} için kullanılan teknolojiler', githubLabel: '{title} GitHub deposu', videoLabel: '{title} oynanışını izle', storyLabel: '{title} projesinin hikâyesini oku',
  },
  about: {
    title: 'Hakkımda',
    intro: 'Önce problemi anlamaya, ardından çözüm için gerekenleri öğrenmeye odaklanıyorum. İşletme sahipleri için sıfırdan araçlar geliştirdim ve mühendislik ekipleriyle kullanımda olan sistemleri iyileştirdim.',
    education: 'Eğitim', degree: 'Bilgisayar Mühendisliği Lisans Derecesi', university: 'MEF Üniversitesi · 2021–2025', honors: 'Onur derecesi · GNO 3,22 / 4,00',
    experience: 'Deneyim', linkedin: 'LinkedIn profili',
    jobs: [
      { company: 'PEILABS', date: 'Yarı zamanlı · Kas 2024–Eki 2025', text: 'Üniversitenin son yılında C# ve Unity ile çok oyunculu sistemler geliştirdim. Sürekli sorgulama yerine olay güdümlü bir mimari kullanarak yapay zekâ sisteminin performansını %30 artırdım.' },
      { company: 'Omni Factors', date: 'Staj · Ağu–Eyl 2024', text: 'Node.js ve Zendesk API’leriyle uygulamanın hem arayüzünde hem sunucu tarafında çalıştım ve CRM otomasyonları geliştirdim. Sistemin kararlılığını etkileyen bir API istek sınırı sorununu çözdüm.' },
      { company: 'Microsoft', date: 'Staj · Tem–Ağu 2024', text: 'Python ve PyTorch ile zaman serisi modelleri üzerinde çalıştım. Veri hazırlama, LSTM ve GRU modellerini eğitme ve sonuçları değerlendirme süreçlerinde yer aldım.' },
    ],
  },
  contact: {
    title: 'İletişim',
    copyLabel: 'E-posta adresini kopyala', copy: 'E-postayı kopyala', copied: 'Kopyalandı', success: 'E-posta adresi kopyalandı.',
    failure: 'Kopyalamak için e-posta adresini seçebilir veya e-posta uygulamanı açmak için adrese tıklayabilirsin.',
  },
  footer: { top: 'Başa dön' },
  artwork: {
    commerce: { alt: 'Mimari çizimi: API, kuyruk, arka plan servisi, veritabanı ve önbellek', caption: 'Sipariş onay akışı' },
    outreach: { alt: 'İş akışı çizimi: içerik üreticilerini bul, tekrarları ayıkla, iletişim kur ve takip et', caption: 'YouTube → Apps Script → Google Sheets' },
    spline: { alt: 'Kontrol noktaları ve oluşturulan yol ağıyla iki Bézier eğrisinin çizimi', caption: 'Kontrol noktaları → eğriler → geometri' },
    valet: { alt: 'ValetOps’ta çalışanlar, biletler, araçlar ve otoparklar arasındaki ilişkilerin çizimi', caption: 'Vale operasyonları veri modeli' },
    workshop: { alt: 'Ortak bir atölyeye bağlanan dört oyuncunun çizimi', caption: 'Dört oyuncuya kadar ortak sipariş ve bütçe' },
    compression: { alt: 'Tekrarlayan verilerin LZW ile sözlük kodlarına dönüştürülmesini anlatan çizim', caption: 'Metin ve bitmap sıkıştırma' },
    assembly: { alt: 'Ayarlanabilir MIPS oyununu anlatan beşe beşlik XOX tahtası', caption: 'Ayarlanabilir tahta boyutu' },
    circles: { alt: 'Birbirleriyle çakışmadan yerleştirilmiş dairelerin çizimi', caption: 'Dairelerin çakışmasız yerleşimi' },
    arcade: { alt: 'Unity ile geliştirilen mobil idle arcade prototipinin temsili çizimi', caption: 'Unity ile mobil prototip' },
    queue: 'KUYRUK', worker: 'SERVİS', email: 'E-posta', discover: 'Keşfet', connect: 'İletişim kur', follow: 'Yanıtları izle',
    staff: 'Çalışanlar', cars: 'Araçlar', tickets: 'Biletler', parking: 'Otopark', workshopSteps: 'Kes → Boya → Teslim et',
  },
};

export const messages = { en, tr };
