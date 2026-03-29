/* ============================================
   MYBLOG - Main JavaScript
   ============================================ */

// ============================================
// BLOG DATA
// ============================================
const POSTS = [
  {
    id: 1,
    title: "Sun'iy intellekt kelajakni qanday o'zgartirmoqda",
    slug: "sun-iy-intellekt-kelajak",
    category: "Texnologiya",
    categorySlug: "texnologiya",
    badge: "badge-tech",
    date: "25 Mart, 2026",
    dateISO: "2026-03-25",
    readTime: "8 daqiqa",
    author: "Jasur Toshmatov",
    authorAvatar: "https://i.pravatar.cc/150?img=11",
    image: "https://images.unsplash.com/photo-1677442135703-1787eea5ce01?w=800&q=80",
    excerpt: "Bugungi kunda sun'iy intellekt faqat texnologiya sohasi bilan cheklanib qolmay, bizning kundalik hayotimizni, kasb-hunarlarimizni va jamiyat tuzilishini tubdan o'zgartirmoqda. Keling, bu o'zgarishlarni qanday tushunish va ularga tayyorlanish haqida gaplashamiz.",
    content: `
      <p>Sun'iy intellekt — bu XXI asrning eng muhim texnologik inqilobi. Har kuni yangi AI modellari, yangi imkoniyatlar va yangi savollar paydo bo'lmoqda. Lekin asosiy savol shuki: bu texnologiya insoniyat uchun xayr yoki sharmi?</p>

      <h2>AI ning hozirgi holati</h2>
      <p>ChatGPT, Gemini, Claude kabi katta til modellari (LLM) allaqachon millionlab odamlarning ish uslubini o'zgartirdi. Dasturchilar kod yozishda, yozuvchilar matn yaratishda, o'quvchilar ta'lim olishda AI dan foydalanmoqda.</p>

      <blockquote>"Kelajak allaqachon kelgan, u faqat teng taqsimlanmagan." — William Gibson</blockquote>

      <h2>Qaysi sohalar o'zgarmoqda?</h2>
      <ul>
        <li><strong>Sog'liqni saqlash:</strong> AI davolash tashxisotida shifokorlardan aniqroq natijalar ko'rsatmoqda</li>
        <li><strong>Ta'lim:</strong> Personallashtirilgan o'qitish tizimlari har bir o'quvchiga mos dastur yaratmoqda</li>
        <li><strong>Ishlab chiqarish:</strong> Robotlar va AI birgalikda fabrikalarni avtomatlashtirib, samaradorlikni oshirmoqda</li>
        <li><strong>San'at va ijod:</strong> AI rasm, musiqa va hikoyalar yaratmoqda — insonning ijodiy boshchiligida</li>
      </ul>

      <h2>Biz nima qilishimiz kerak?</h2>
      <p>Bugungi kunda eng muhim malaka — bu AI bilan samarali ishlash qobiliyati. "Prompt engineering" deb ataluvchi bu ko'nikma kelajakda yangi savod bo'lib qoladi.</p>

      <p>Shuningdek, insoniy qobiliyatlarimiz — empatiya, ijodiy fikrlash, muammolarni hal qilish — bu AI qila olmaydigan narsalar. Shu sababli ularni rivojlantirishga e'tibor qaratish zarur.</p>

      <h2>Xulosa</h2>
      <p>Sun'iy intellekt — xavf emas, imkoniyat. Uni to'g'ri tushungan va undan foydalana olgan insonlar kelajakda g'olib chiqadi. Siz bugundan boshlaysizmi?</p>
    `,
    tags: ["AI", "Texnologiya", "Kelajak", "Ish", "Raqamlashtirish"],
    views: "4.2K",
    featured: true
  },
  {
    id: 2,
    title: "Samarali o'qish texnikasi: Feynman usuli bilan bilimni saqlab qolish",
    slug: "feynman-usuli-bilim",
    category: "Ta'lim",
    categorySlug: "talim",
    badge: "badge-edu",
    date: "22 Mart, 2026",
    dateISO: "2026-03-22",
    readTime: "6 daqiqa",
    author: "Zulfiya Rahimova",
    authorAvatar: "https://i.pravatar.cc/150?img=5",
    image: "https://images.unsplash.com/photo-1456513080510-7bf3a84b82f8?w=800&q=80",
    excerpt: "Feynman usuli — oddiy va kuchli ta'lim texnikasi. Bu usul orqali siz har qanday mavzuni chuqur tushunib, uzoq muddat yodda saqlab qola olasiz. Darsliklar o'rniga ushbu 4 bosqichli metoddan foydalaning.",
    content: `
      <p>Richard Feynman — Nobel mukofoti sovrindori fizik bo'lib, u o'rganishning eng samarali usulini kashf qildi. Bu usul bugun ta'lim psixologiyasida "Feynman texnikasi" nomi bilan mashhur.</p>

      <h2>Feynman texnikasi nima?</h2>
      <p>Bu 4 bosqichdan iborat oddiy jarayon:</p>
      <ol>
        <li><strong>Mavzuni tanlang</strong> — o'rganmoqchi bo'lgan narsangizni aniq belgilang</li>
        <li><strong>Bolaga tushuntiring</strong> — mavzuni 12 yoshli bolaga tushuntirayotgandek yozing</li>
        <li><strong>Zaif joylarni toping</strong> — qayerda tushuntirishingiz chalkashsa, o'sha joyni qayta o'rganing</li>
        <li><strong>Soddalashtiring</strong> — murakkab atamalarni oddiy so'zlar bilan almashtiring</li>
      </ol>

      <blockquote>"Agar siz biror narsani oddiy tushuntira olmasangiz, siz uni to'liq tushunmaysiz." — Richard Feynman</blockquote>

      <h2>Nima uchun bu usul ishlaydi?</h2>
      <p>Bilimni boshqalarga tushuntirish orqali siz uni yanada mustahkamlaysiz. "Aktiv eslab qolish" degan hodisa sodir bo'ladi — passiv o'qishdan farqli ravishda, aktiv qayta ishlash miyaga yanada chuqur iz qoldiradi.</p>

      <h2>Amaliy mashq</h2>
      <p>Bugun bitta mavzuni tanlang va uni oldin qog'ozga yozing — bolaga tushuntirayotgandek. Qayerda to'xtab qolsangiz, o'sha jarayonni qayta ko'ring. Bir hafta ichida siz o'sha mavzuni mutaxassis darajasida tushunasiz.</p>
    `,
    tags: ["O'qish", "Ta'lim", "Feynman", "Bilim", "Miya"],
    views: "3.8K",
    featured: true
  },
  {
    id: 3,
    title: "Minimal yashashu: Kamroq narsalar, ko'proq baxt",
    slug: "minimal-hayot",
    category: "Hayot",
    categorySlug: "hayot",
    badge: "badge-life",
    date: "19 Mart, 2026",
    dateISO: "2026-03-19",
    readTime: "5 daqiqa",
    author: "Bobur Yusupov",
    authorAvatar: "https://i.pravatar.cc/150?img=8",
    image: "https://images.unsplash.com/photo-1484101403633-562f891dc89a?w=800&q=80",
    excerpt: "Minimalizm — bu shunchaki tartibli xona yoki kam kiyim emas. Bu hayot falsafasi. Kerakli narsalarga e'tiborni qaratib, ortiqchalardan voz kechish orqali siz chinakam erkinlikni his qilasiz.",
    content: `
      <p>Biz ko'pincha ko'proq narsa sotib olsak, ko'proq baxtli bo'lamiz deb o'ylaymiz. Lekin tadqiqotlar boshqacha gapiradi. Materiali boylik ma'lum darajadan keyin baxtga ta'sir qilmaydi. Aksincha, ortiqcha narsalar bizni band qilib, diqqatimizni tarqatib yuboradi.</p>

      <h2>Minimalizm nima?</h2>
      <p>Minimalizm — faqat qiymat qo'shadigan narsalarga joy berish. Bu pul tejash emas, balki e'tiborni to'g'ri yo'naltirish haqida. Siz baxtli bo'lishingiz uchun kerak bo'lgan barcha narsa allaqachon sizda bor.</p>

      <h2>Qaerdan boshlash kerak?</h2>
      <ul>
        <li>Kiyimlaringizni saralang — 30/30/30 qoidasini qo'llang</li>
        <li>Raqamli tartibsizlikni tozalang (keraksiz ilovalar, fayllar)</li>
        <li>Bir hafta yangi narsa sotib olmang va farqni his qiling</li>
        <li>Har kuni mayda vazifalarni 5 daqiqada bajaring</li>
      </ul>

      <blockquote>"Kamlik — bu ko'proq." — Ludwig Mies van der Rohe</blockquote>

      <p>Minimal hayot sizga vaqt, pul va eng muhimi — ruhiy tinchlik beradi. Bir narsani tashlashdan boshlang va kuzating.</p>
    `,
    tags: ["Minimalizm", "Hayot", "Baxt", "Psixologiya"],
    views: "2.9K",
    featured: false
  },
  {
    id: 4,
    title: "Python bilan ma'lumotlar tahlili: Pandas va Matplotlib asoslari",
    slug: "python-pandas-matplotlib",
    category: "Texnologiya",
    categorySlug: "texnologiya",
    badge: "badge-tech",
    date: "16 Mart, 2026",
    dateISO: "2026-03-16",
    readTime: "10 daqiqa",
    author: "Jasur Toshmatov",
    authorAvatar: "https://i.pravatar.cc/150?img=11",
    image: "https://images.unsplash.com/photo-1551288049-bebda4e38f71?w=800&q=80",
    excerpt: "Ma'lumotlar — bu XXI asrning nefti. Python bilan ma'lumotlarni tahlil qilishni o'rganing: CSV fayllarni o'qish, tozalash, vizualizatsiya qilish — barchasi Pandas va Matplotlib orqali.",
    content: `
      <p>Data science bugungi kunda eng talab qilinadigan sohalardan biri. Python esa bu sohada eng mashhur til bo'lib qoldi. Pandas va Matplotlib kutubxonalari bilan siz kuchli ma'lumotlar tahlilchisiga aylana olasiz.</p>

      <h2>Pandas nima?</h2>
      <p>Pandas — Python da jadval ko'rinishidagi ma'lumotlar bilan ishlash uchun kutubxona. DataFrame degan tuzilma CSV, Excel, SQL va boshqa formatlardan ma'lumotlarni oson qayta ishlash imkonini beradi.</p>

      <h2>Boshlang'ich misol</h2>
      <p>Ma'lumotlarni yuklash va ko'rish juda oson. Pandas sizga filter, group by, aggregate kabi kuchli operatsiyalarni bir qator kod bilan bajarishga imkon beradi.</p>

      <blockquote>"Ma'lumotlar yolg'on gapirmaydi, ularni noto'g'ri talqin qilish mumkin." — Statistika donolik</blockquote>

      <h2>Matplotlib bilan vizualizatsiya</h2>
      <p>Raqamlar ko'pincha chalkash tuyuladi. Grafik va diagrammalar esa trendlarni bir zumda ko'rsatib beradi. Matplotlib bilan chiziqli grafik, ustunli diagramma, tarqalish grafiklari yarating.</p>

      <p>Bugun bitta CSV faylni yuklab, Pandas bilan uni o'rnating va bitta grafik yarating. Dataga muhabbat shunday boshlanadi!</p>
    `,
    tags: ["Python", "Data Science", "Pandas", "Visualizatsiya"],
    views: "5.1K",
    featured: false
  },
  {
    id: 5,
    title: "Ruhiy salomatlik: Har kuni bajarishingiz kerak bo'lgan 7 adat",
    slug: "ruhiy-salomatlik-7-adat",
    category: "Hayot",
    categorySlug: "hayot",
    badge: "badge-life",
    date: "13 Mart, 2026",
    dateISO: "2026-03-13",
    readTime: "7 daqiqa",
    author: "Zulfiya Rahimova",
    authorAvatar: "https://i.pravatar.cc/150?img=5",
    image: "https://images.unsplash.com/photo-1506126613408-eca07ce68773?w=800&q=80",
    excerpt: "Ruhiy salomatlik jismoniy salomatlik kabi muhim. Lekin ko'pincha biz uni e'tiborsiz qoldiramiz. Mana 7 ta oddiy lekin kuchli adat butunlay o'zgarib ketishingizga yordam beradi.",
    content: `
      <p>Stres, tashvish, depressiya — bular zamonaviy hayotning ajralmas qismi bo'lib qoldi. Lekin bu holatni o'zgartirish mumkin. Kichik kundlik odatlar orqali siz ruhiy mustahkamlikni qura olasiz.</p>

      <h2>7 ta kuchli adat</h2>
      <ol>
        <li><strong>Ertalab mindfulness:</strong> Uyg'onishi bilan 5 daqiqa chuqur nafas oling</li>
        <li><strong>Qog'ozga yozing:</strong> Kundalik jurnal yuritish miyani tozalaydi</li>
        <li><strong>Tabiat bilan:</strong> Har kuni 20 daqiqa tashqarida yuring</li>
        <li><strong>Raqamli detoks:</strong> Telefonsiz 1 soat</li>
        <li><strong>Minnatdorchilik:</strong> Har kuni 3 ta narsa uchun shukr ayting</li>
        <li><strong>Ijtimoiy aloqa:</strong> Yaqin do'sting yoki qarindoshingizga qo'ng'iroq qiling</li>
        <li><strong>Uyqu gigienasi:</strong> Har kuni bir xil vaqtda yoting va turing</li>
      </ol>

      <blockquote>"Sog'lom aql — sog'lom tanada." — Antik Rim donolik</blockquote>

      <p>Bu 7 adatni bir oy davomida bajaring. Farqni o'zingiz his qilasiz.</p>
    `,
    tags: ["Ruhiy salomatlik", "Adat", "Mindfulness", "Psixologiya"],
    views: "6.3K",
    featured: false
  },
  {
    id: 6,
    title: "Ingliz tilini tez o'rganish: Input usuli va intensiv metod",
    slug: "ingliz-tilini-tez-organish",
    category: "Ta'lim",
    categorySlug: "talim",
    badge: "badge-edu",
    date: "10 Mart, 2026",
    dateISO: "2026-03-10",
    readTime: "9 daqiqa",
    author: "Bobur Yusupov",
    authorAvatar: "https://i.pravatar.cc/150?img=8",
    image: "https://images.unsplash.com/photo-1546410531-bb4caa6b424d?w=800&q=80",
    excerpt: "Ko'pchilik ingliz tilini o'rganishda grammatika kitoblari bilan boshlaydi va tezda zerikadi. Ammo tadqiqotlar ko'rsatdiki, til o'rganishning tabiiy yo'li — bu input, ya'ni eshitish va o'qishga ko'proq vaqt sarflash.",
    content: `
      <p>Stephen Krashen ning "Input hipotezi" bo'yicha biz yangi tilni eng yaxshi o'zimiz hozir tushunish darajasidan biroz yuqori bo'lgan materiallarni istе'mol qilib o'rganamiz. Bu "i+1" formulasi deb ataladi.</p>

      <h2>Input usuli</h2>
      <p>Har kuni kamida 1-2 soat inglizcha ma'ruza, podcast, video ko'ring. Boshlang'ichlar uchun ikonalar bilan lug'at, TED-Ed, YouTube kanallar ideal. Grammatikani alohida o'rganmang — u o'z-o'zidan singadi.</p>

      <h2>Shadowing texnikasi</h2>
      <p>Native speaker gapini eshiting va darhol ortidan takrorlang. Bu talaffuz va ritmni o'rganishning eng tezkor usuli. Oyiga bir marta o'zingizni yozib oling va taqqoslang.</p>

      <blockquote>"Tilni o'rganish — dam olish, sport emas. Maza qilib qiling." — Krashen</blockquote>

      <h2>Birinchi 3 oy uchun plan</h2>
      <ul>
        <li>1-oy: Faqat eshitish (podcast, video) — grammatikasiz</li>
        <li>2-oy: Oson kitoblar o'qish + lug'at yig'ish</li>
        <li>3-oy: Inglizcha yozish va gapirishni boshlash</li>
      </ul>

      <p>Bu usul bilan 6 oyda siz inglizcha ravon gaplasha olasiz. Asosiysi — har kuni davom eting!</p>
    `,
    tags: ["Ingliz tili", "Ta'lim", "Input", "Til o'rganish"],
    views: "7.8K",
    featured: false
  }
];

const CATEGORIES = [
  { name: "Barchasi", slug: "all", icon: "🌟", count: POSTS.length },
  { name: "Texnologiya", slug: "texnologiya", icon: "💻", count: POSTS.filter(p => p.categorySlug === "texnologiya").length },
  { name: "Hayot", slug: "hayot", icon: "🌿", count: POSTS.filter(p => p.categorySlug === "hayot").length },
  { name: "Ta'lim", slug: "talim", icon: "📚", count: POSTS.filter(p => p.categorySlug === "talim").length }
];

// ============================================
// UTILITY FUNCTIONS
// ============================================
function getParam(name) {
  return new URLSearchParams(window.location.search).get(name);
}

function timeAgo(dateStr) {
  const now = new Date();
  const date = new Date(dateStr);
  const diff = Math.floor((now - date) / 1000);
  if (diff < 3600) return Math.floor(diff / 60) + " daqiqa oldin";
  if (diff < 86400) return Math.floor(diff / 3600) + " soat oldin";
  return Math.floor(diff / 86400) + " kun oldin";
}

// ============================================
// HEADER SCROLL
// ============================================
function initHeader() {
  const header = document.querySelector('.header');
  const backTop = document.querySelector('.back-to-top');
  const progressBar = document.querySelector('.progress-bar');

  window.addEventListener('scroll', () => {
    const scrollY = window.scrollY;
    // Header
    if (header) header.classList.toggle('scrolled', scrollY > 20);
    // Back to top
    if (backTop) backTop.classList.toggle('visible', scrollY > 400);
    // Progress bar
    if (progressBar) {
      const docH = document.documentElement.scrollHeight - window.innerHeight;
      progressBar.style.width = docH > 0 ? (scrollY / docH * 100) + '%' : '0%';
    }
  });

  if (backTop) backTop.addEventListener('click', () => window.scrollTo({ top: 0, behavior: 'smooth' }));
}

// ============================================
// HAMBURGER MENU
// ============================================
function initMobileMenu() {
  const hamburger = document.querySelector('.hamburger');
  const mobileMenu = document.querySelector('.mobile-menu');
  if (!hamburger || !mobileMenu) return;

  hamburger.addEventListener('click', () => {
    mobileMenu.classList.toggle('open');
    const spans = hamburger.querySelectorAll('span');
    if (mobileMenu.classList.contains('open')) {
      spans[0].style.transform = 'rotate(45deg) translate(5px, 5px)';
      spans[1].style.opacity = '0';
      spans[2].style.transform = 'rotate(-45deg) translate(5px, -5px)';
    } else {
      spans.forEach(s => { s.style.transform = ''; s.style.opacity = ''; });
    }
  });

  document.addEventListener('click', (e) => {
    if (!hamburger.contains(e.target) && !mobileMenu.contains(e.target)) {
      mobileMenu.classList.remove('open');
      hamburger.querySelectorAll('span').forEach(s => { s.style.transform = ''; s.style.opacity = ''; });
    }
  });
}

// ============================================
// SEARCH
// ============================================
function initSearch() {
  const btnSearch = document.querySelector('.btn-search');
  const overlay = document.querySelector('.search-overlay');
  const input = document.querySelector('.search-input');
  const results = document.querySelector('.search-results');
  if (!overlay) return;

  const open = () => { overlay.classList.add('open'); setTimeout(() => input?.focus(), 100); };
  const close = () => overlay.classList.remove('open');

  if (btnSearch) btnSearch.addEventListener('click', open);
  overlay.addEventListener('click', (e) => { if (e.target === overlay) close(); });
  document.addEventListener('keydown', (e) => { if (e.key === 'Escape') close(); });

  if (input && results) {
    input.addEventListener('input', () => {
      const q = input.value.trim().toLowerCase();
      if (!q) { results.innerHTML = '<p style="color: var(--text-muted); font-size: 0.875rem; padding: 8px 12px;">Qidirish uchun yozing...</p>'; return; }
      const found = POSTS.filter(p =>
        p.title.toLowerCase().includes(q) ||
        p.excerpt.toLowerCase().includes(q) ||
        p.category.toLowerCase().includes(q)
      );
      if (found.length === 0) {
        results.innerHTML = `<p style="color: var(--text-muted); font-size:0.875rem; padding:8px 12px;">Hech narsa topilmadi: "<strong>${q}</strong>"</p>`;
        return;
      }
      results.innerHTML = found.map(p => `
        <div class="search-result-item" onclick="window.location='post.html?id=${p.id}'">
          <img class="search-result-img" src="${p.image}" alt="${p.title}" onerror="this.src='https://via.placeholder.com/48x48'">
          <div>
            <div class="search-result-title">${p.title}</div>
            <div class="search-result-cat">${p.category} · ${p.readTime}</div>
          </div>
        </div>
      `).join('');
    });
  }
}

// ============================================
// FADE IN ANIMATION
// ============================================
function initFadeIn() {
  const observer = new IntersectionObserver((entries) => {
    entries.forEach((entry, i) => {
      if (entry.isIntersecting) {
        setTimeout(() => entry.target.classList.add('visible'), i * 80);
        observer.unobserve(entry.target);
      }
    });
  }, { threshold: 0.1 });
  document.querySelectorAll('.fade-in').forEach(el => observer.observe(el));
}

// ============================================
// ACTIVE NAV LINK
// ============================================
function setActiveNav() {
  const page = window.location.pathname.split('/').pop() || 'index.html';
  document.querySelectorAll('.nav-links a, .mobile-menu a').forEach(link => {
    const href = link.getAttribute('href');
    if (href === page || (page === '' && href === 'index.html')) {
      link.classList.add('active');
    }
  });
}

// ============================================
// HOME PAGE
// ============================================
function renderHome() {
  renderFeatured();
  renderLatestPosts();
}

function renderFeatured() {
  const featuredPosts = POSTS.slice(0, 3);
  const container = document.getElementById('featured-grid');
  if (!container) return;

  const [main, ...side] = featuredPosts;

  const mainHtml = `
    <div class="card featured-main fade-in" onclick="window.location='post.html?id=${main.id}'">
      <div class="card-img-wrap">
        <img class="card-img" style="aspect-ratio:3/2" src="${main.image}" alt="${main.title}" loading="lazy" onerror="this.src='https://via.placeholder.com/800x533'">
        <span class="card-badge ${main.badge}">${main.category}</span>
      </div>
      <div class="card-body">
        <div class="card-meta">
          <span class="card-category">${main.category}</span>
          <span class="card-dot"></span>
          <span class="card-date">${main.date}</span>
        </div>
        <h2 class="card-title large">${main.title}</h2>
        <p class="card-desc">${main.excerpt}</p>
        <div class="card-footer">
          <div class="card-author">
            <img class="author-avatar" src="${main.authorAvatar}" alt="${main.author}" onerror="this.src='https://i.pravatar.cc/32'">
            <span class="author-name">${main.author}</span>
          </div>
          <span class="read-time">⏱ ${main.readTime}</span>
        </div>
      </div>
    </div>
  `;

  const sideHtml = side.map(p => `
    <div class="card-h fade-in" onclick="window.location='post.html?id=${p.id}'">
      <div class="card-img-wrap">
        <img class="card-img" src="${p.image}" alt="${p.title}" loading="lazy" onerror="this.src='https://via.placeholder.com/140x120'">
      </div>
      <div class="card-body">
        <div class="card-meta">
          <span class="card-category">${p.category}</span>
          <span class="card-dot"></span>
          <span class="card-date">${p.date}</span>
        </div>
        <h3 class="card-title">${p.title}</h3>
        <p class="card-desc">${p.excerpt}</p>
        <span class="read-time">⏱ ${p.readTime}</span>
      </div>
    </div>
  `).join('');

  container.innerHTML = mainHtml + sideHtml;
  initFadeIn();
}

function renderLatestPosts() {
  const container = document.getElementById('latest-posts');
  if (!container) return;
  const latest = POSTS.slice(3, 6);
  container.innerHTML = latest.map(p => `
    <div class="card fade-in" onclick="window.location='post.html?id=${p.id}'">
      <div class="card-img-wrap">
        <img class="card-img" src="${p.image}" alt="${p.title}" loading="lazy" onerror="this.src='https://via.placeholder.com/400x225'">
        <span class="card-badge ${p.badge}">${p.category}</span>
      </div>
      <div class="card-body">
        <div class="card-meta">
          <span class="card-category">${p.category}</span>
          <span class="card-dot"></span>
          <span class="card-date">${p.date}</span>
        </div>
        <h3 class="card-title">${p.title}</h3>
        <p class="card-desc">${p.excerpt}</p>
        <div class="card-footer">
          <div class="card-author">
            <img class="author-avatar" src="${p.authorAvatar}" alt="${p.author}" onerror="this.src='https://i.pravatar.cc/32'">
            <span class="author-name">${p.author}</span>
          </div>
          <span class="read-time">⏱ ${p.readTime}</span>
        </div>
      </div>
    </div>
  `).join('');
  initFadeIn();
}

// ============================================
// BLOG PAGE
// ============================================
function renderBlog() {
  renderFilterBtns();
  renderBlogPosts('all');
}

function renderFilterBtns() {
  const container = document.getElementById('filter-bar');
  if (!container) return;
  container.innerHTML = CATEGORIES.map(cat => `
    <button class="filter-btn ${cat.slug === 'all' ? 'active' : ''}" data-cat="${cat.slug}" onclick="filterPosts('${cat.slug}', this)">
      ${cat.icon} ${cat.name} (${cat.count})
    </button>
  `).join('');
}

function filterPosts(slug, btn) {
  document.querySelectorAll('.filter-btn').forEach(b => b.classList.remove('active'));
  if (btn) btn.classList.add('active');
  renderBlogPosts(slug);
}

function renderBlogPosts(catSlug) {
  const container = document.getElementById('blog-posts');
  if (!container) return;
  const filtered = catSlug === 'all' ? POSTS : POSTS.filter(p => p.categorySlug === catSlug);
  if (filtered.length === 0) {
    container.innerHTML = `<div class="text-center" style="grid-column:1/-1; padding: 60px 0; color: var(--text-muted)">Bu kategoriyada postlar yo'q.</div>`;
    return;
  }
  container.innerHTML = filtered.map(p => `
    <div class="card fade-in" onclick="window.location='post.html?id=${p.id}'">
      <div class="card-img-wrap">
        <img class="card-img" src="${p.image}" alt="${p.title}" loading="lazy" onerror="this.src='https://via.placeholder.com/400x225'">
        <span class="card-badge ${p.badge}">${p.category}</span>
      </div>
      <div class="card-body">
        <div class="card-meta">
          <span class="card-category">${p.category}</span>
          <span class="card-dot"></span>
          <span class="card-date">${p.date}</span>
        </div>
        <h3 class="card-title">${p.title}</h3>
        <p class="card-desc">${p.excerpt}</p>
        <div class="card-footer">
          <div class="card-author">
            <img class="author-avatar" src="${p.authorAvatar}" alt="${p.author}" onerror="this.src='https://i.pravatar.cc/32'">
            <span class="author-name">${p.author}</span>
          </div>
          <span class="read-time">⏱ ${p.readTime}</span>
        </div>
      </div>
    </div>
  `).join('');
  initFadeIn();
}

// ============================================
// SINGLE POST PAGE
// ============================================
function renderPost() {
  const id = parseInt(getParam('id'));
  const post = POSTS.find(p => p.id === id) || POSTS[0];

  // Set document title
  document.title = `${post.title} | MyBlog`;

  // Meta description
  let metaDesc = document.querySelector('meta[name="description"]');
  if (metaDesc) metaDesc.content = post.excerpt;

  // Breadcrumb
  const bc = document.getElementById('post-breadcrumb-title');
  if (bc) bc.textContent = post.title;

  // Category
  const cat = document.getElementById('post-category');
  if (cat) cat.textContent = post.category;

  // Title
  const title = document.getElementById('post-title');
  if (title) title.textContent = post.title;

  // Author info
  const authorImg = document.getElementById('post-author-img');
  if (authorImg) { authorImg.src = post.authorAvatar; authorImg.alt = post.author; }
  const authorName = document.getElementById('post-author-name');
  if (authorName) authorName.textContent = post.author;
  const authorDate = document.getElementById('post-author-date');
  if (authorDate) authorDate.textContent = post.date;

  // Stats
  const readTime = document.getElementById('post-read-time');
  if (readTime) readTime.textContent = post.readTime;
  const views = document.getElementById('post-views');
  if (views) views.textContent = post.views + ' ko\'rish';

  // Cover image
  const cover = document.getElementById('post-cover');
  if (cover) { cover.src = post.image; cover.alt = post.title; }

  // Content
  const content = document.getElementById('post-content');
  if (content) content.innerHTML = post.content;

  // Tags
  const tags = document.getElementById('post-tags');
  if (tags) tags.innerHTML = post.tags.map(t => `<span class="tag">#${t}</span>`).join('');

  // Sidebar recent posts
  const recent = document.getElementById('recent-posts');
  if (recent) {
    const others = POSTS.filter(p => p.id !== post.id).slice(0, 4);
    recent.innerHTML = others.map(p => `
      <div class="recent-post-item" onclick="window.location='post.html?id=${p.id}'">
        <img class="recent-post-img" src="${p.image}" alt="${p.title}" onerror="this.src='https://via.placeholder.com/56x56'">
        <div>
          <div class="recent-post-title">${p.title}</div>
          <div class="recent-post-date">${p.date}</div>
        </div>
      </div>
    `).join('');
  }

  // Sidebar tags
  const sidebarTags = document.getElementById('sidebar-tags');
  if (sidebarTags) {
    const allTags = [...new Set(POSTS.flatMap(p => p.tags))].slice(0, 12);
    sidebarTags.innerHTML = allTags.map(t => `<span class="tag" onclick="window.location='blog.html'">#${t}</span>`).join('');
  }
}

// ============================================
// CONTACT FORM
// ============================================
function initContactForm() {
  const form = document.getElementById('contact-form');
  if (!form) return;

  form.addEventListener('submit', (e) => {
    e.preventDefault();
    const btn = form.querySelector('.btn-submit');
    btn.textContent = 'Yuborilmoqda...';
    btn.disabled = true;

    setTimeout(() => {
      btn.textContent = 'Xabar yuborildi ✓';
      const msg = document.querySelector('.success-msg');
      if (msg) msg.style.display = 'block';
      form.reset();
      setTimeout(() => {
        btn.textContent = 'Xabar yuborish';
        btn.disabled = false;
        if (msg) msg.style.display = 'none';
      }, 4000);
    }, 1500);
  });
}

// ============================================
// NEWSLETTER FORM
// ============================================
function initNewsletter() {
  const form = document.querySelector('.newsletter-form');
  if (!form) return;
  form.addEventListener('submit', (e) => {
    e.preventDefault();
    const btn = form.querySelector('.newsletter-btn');
    const input = form.querySelector('.newsletter-input');
    btn.textContent = 'Obuna bo\'lindi! ✓';
    input.value = '';
    setTimeout(() => btn.textContent = 'Obuna bo\'lish', 3000);
  });
}

// ============================================
// INIT
// ============================================
document.addEventListener('DOMContentLoaded', () => {
  initHeader();
  initMobileMenu();
  initSearch();
  initFadeIn();
  setActiveNav();
  initNewsletter();
  initContactForm();

  // Page-specific
  const page = window.location.pathname.split('/').pop();
  if (!page || page === 'index.html') renderHome();
  if (page === 'blog.html') renderBlog();
  if (page === 'post.html') renderPost();
});
