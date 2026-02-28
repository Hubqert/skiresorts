/**
 * ESTONIA SKI - Complete Ski Guide
 * Interactive Animations & Functionality
 * ========================================
 */

// Translation Data
const translations = {
  et: {
    // Navigation
    "nav.resorts": "Kuurordid",
    "nav.prices": "Hinnad",
    "nav.compare": "Võrdle",
    "nav.tips": "Nõuanded",
    
    // Hero
    "hero.season": "Talv 2025-2026",
    "hero.title1": "Suusatamine",
    "hero.title2": "Eestis",
    "hero.subtitle": "Sinu täielik juhend suusatamiseks Eestis. Leia parimad kuurordid, võrrelda piletihindu, rajateavet, varustuse renti ja tunde - kõik ühes kohas.",
    "hero.explore": "Uuri Kuurorde",
    "hero.prices": "Vaata Hindu",
    "hero.stats.resorts": "Kuurorti",
    "hero.stats.trails": "Radasid",
    "hero.stats.from": "Alates päevapiletist",
    "hero.scroll": "Kerimi avastamiseks",
    
    // Essentials
    "essentials.title": "Oluline",
    "essentials.subtitle1": "Suusatamine",
    "essentials.subtitle2": "Nagu kohalik.",
    "essentials.bestTime.title": "Parim aeg suusatamiseks",
    "essentials.bestTime.text": "Eesti suusahooaeg kestab detsembrist märtsini. Parimad tingimused on tavaliselt jaanuaris-veebruaris.",
    "essentials.budget.title": "Taskukohane",
    "essentials.budget.text": "Eesti pakub kõige odavamat suusatamist Euroopas. Päevapiletid algavad €25, rent €15, tunnid €30.",
    "essentials.access.title": "Lihtne ligipääs",
    "essentials.access.text": "Kõik suuremad kuurordid asuvad 2-3 tunni autosõidu kaugusel Tallinnast. Piiramatud liftijad.",
    
    // Resorts
    "resorts.title": "Kõik Kuurordid",
    "resorts.subtitle1": "Leia Oma",
    "resorts.subtitle2": "Perfektne Kuurort.",
    "resort.badge.beginner": "Algajatele",
    "resort.badge.intermediate": "Edasijõudnutele",
    "resort.badge.advanced": "XC & Laskesuusatamine",
    "resort.badge.unique": "Kordumatu",
    "resort.badge.family": "Pere Sõbralik",
    "resort.badge.scenery": "Panoraamvaated",
    "resort.stats.trails": "Radasid",
    "resort.stats.lifts": "Tõstuke",
    "resort.stats.elevation": "Kõrgus",
    "resort.stats.difficulty": "Raskus:",
    "resort.difficulty.easy": "Kerge-Keskmine",
    "resort.difficulty.all": "Kõik tasemed",
    "resort.difficulty.beginner": "Algaja",
    "resort.price.day": "Päevapilet",
    "resort.price.halfDay": "Pool päeva",
    "resort.price.rent": "Varustuse rent",
    "resort.price.lesson": "Tund (1h)",
    
    // Compare
    "compare.title": "Võrdle",
    "compare.subtitle1": "Pileti",
    "compare.subtitle2": "Võrdlus.",
    "compare.table.resort": "Kuurort",
    "compare.table.day": "Päev",
    "compare.table.halfDay": "Pool päeva",
    "compare.table.evening": "Õhtu",
    "compare.table.weekly": "Nädal",
    "compare.table.season": "Hooaeg",
    "compare.note": "* Hinnad on täiskasvanutele. Lapsed (alla 12) saavad 50% soodustust. Üliõpilased ja pensionärid 20% soodustust ID-ga.",
    
    // Equipment
    "equipment.title": "Kulud",
    "equipment.subtitle1": "Varustus",
    "equipment.subtitle2": "& Tunnid.",
    "equipment.rent.title": "Varustuse Rent",
    "equipment.rent.text": "Täis komplekt (suusad, saapad, kepid, kiiver): €15-18/päev. Üksikud asjad €5-st. Broneeri veebis 10% soodustusega.",
    "equipment.lessons.title": "Suusatunni",
    "equipment.lessons.text": "Grupitunnid (4-8 inimest): €25-30/tund. Eratunnid: €40-50/tund. Lastele alates €20/tund. Broneeri hooajaajal ette.",
    "equipment.transport.title": "Transport",
    "equipment.transport.text": "Ühistransport: €10-15 Tallinnast. Autorent: €30-50/päev. Ühine transport: €20/inimene. Isesõit - kõik kuurordid tasuta parkimisega.",
    "equipment.accommodation.title": "Majutus",
    "equipment.accommodation.text": "Budget hostell: €20-30/öö. Keskklassi hotell: €60-100/öö. Puhkemökud: €80-150/öö. Otepää pakub parimaid võimalusi.",
    
    // Tips
    "tips.title": "Nõuanded",
    "tips.subtitle1": "Suusatamine",
    "tips.subtitle2": "Targalt.",
    "tips.tip1.title": "Parim Väärtus: Kääriku",
    "tips.tip1.text": "Väldi rahvahulki Otepää ja mine Kääriku. Sama kvaliteediga nõlvad, madalamad hinded ja parem lumekindlus. Metsarajad on legendilised.",
    "tips.tip2.title": "Ajastus on Kõik",
    "tips.tip2.text": "Nädalavahetused on kõige rahvarohkemad. Mine nädala keskel tühjade nõlvade jaoks. Januar on parim lumi. Õhtune suusatamine on odav ja imeline.",
    "tips.tip3.title": "Too Oma Varustus",
    "tips.tip3.text": "Kui suusatad regulaarselt, too kaasa oma varustus. Lennufirmad lubavad ühte suusakotti tasuta spordivarustuse lisatasu eest.",
    "tips.tip4.title": "Proovi Öist Suusatamist",
    "tips.tip4.text": "Otepää pakub valgustatud suusatamist kella 21-ni. See on odavam kui päevapiletid ja atmosfäär on uskumatu. Sobib pärast tööd.",
    
    // Newsletter
    "newsletter.tag": "Ole Kursis",
    "newsletter.title1": "Viimased",
    "newsletter.title2": "Hinnad & Olud.",
    "newsletter.text": "Telli hooajalistele uuendustele lumeolude, hinnaämuenduste ja eripakkumiste kohta Eesti suusakuurortides.",
    "newsletter.btn": "Telli",
    "newsletter.note": "Liitunud 1200+ suusatajaga",
    
    // Footer
    "footer.tagline": "Sinu täielik juhend suusatamiseks Eestis. Kõik hinnad, rajad ja nõuanded ühes kohas.",
    "footer.col1.title": "Kuurordid",
    "footer.col2.title": "Info",
    "footer.col3.title": "Kontakt",
    "footer.privacy": "Privaatsus",
    "footer.terms": "Tingimused"
  },
  
  en: {
    // Navigation
    "nav.resorts": "Resorts",
    "nav.prices": "Prices",
    "nav.compare": "Compare",
    "nav.tips": "Tips",
    
    // Hero
    "hero.season": "Winter 2025-2026",
    "hero.title1": "Ski",
    "hero.title2": "Estonia",
    "hero.subtitle": "Your complete guide to skiing in Estonia. Find the best resorts, compare lift prices, trail info, equipment rental, and lessons - all in one place.",
    "hero.explore": "Explore Resorts",
    "hero.prices": "View Prices",
    "hero.stats.resorts": "Resorts",
    "hero.stats.trails": "Trails",
    "hero.stats.from": "From Day Pass",
    "hero.scroll": "Scroll to explore",
    
    // Essentials
    "essentials.title": "Essentials",
    "essentials.subtitle1": "Ski Estonia",
    "essentials.subtitle2": "Like a Local.",
    "essentials.bestTime.title": "Best Time to Ski",
    "essentials.bestTime.text": "Estonian ski season runs from December to March. Best conditions typically in January-February with reliable snow coverage.",
    "essentials.budget.title": "Budget-Friendly",
    "essentials.budget.text": "Estonia offers Europe's most affordable skiing. Day passes start at €25, rental from €15, lessons from €30/hour.",
    "essentials.access.title": "Easy Access",
    "essentials.access.text": "All major resorts within 2-3 hours drive from Tallinn. No lift lines, uncrowded slopes, and family-friendly atmospheres.",
    
    // Resorts
    "resorts.title": "All Resorts",
    "resorts.subtitle1": "Find Your",
    "resorts.subtitle2": "Perfect Resort.",
    "resort.badge.beginner": "Beginner Friendly",
    "resort.badge.intermediate": "Best for Intermediates",
    "resort.badge.advanced": "XC & Biathlon",
    "resort.badge.unique": "Unique Experience",
    "resort.badge.family": "Family Favorite",
    "resort.badge.scenery": "Scenic Views",
    "resort.stats.trails": "Trails",
    "resort.stats.lifts": "Lifts",
    "resort.stats.elevation": "Elevation",
    "resort.stats.difficulty": "Difficulty:",
    "resort.difficulty.easy": "Easy-Moderate",
    "resort.difficulty.all": "All Levels",
    "resort.difficulty.beginner": "Beginner",
    "resort.price.day": "Day Pass",
    "resort.price.halfDay": "Half Day",
    "resort.price.rent": "Equipment Rental",
    "resort.price.lesson": "Lesson (1hr)",
    
    // Compare
    "compare.title": "Compare",
    "compare.subtitle1": "Lift Pass",
    "compare.subtitle2": "Comparison.",
    "compare.table.resort": "Resort",
    "compare.table.day": "Day",
    "compare.table.halfDay": "Half Day",
    "compare.table.evening": "Evening",
    "compare.table.weekly": "Weekly",
    "compare.table.season": "Season",
    "compare.note": "* Prices shown are for adults. Children (under 12) receive 50% discount. Students & seniors 20% off with ID.",
    
    // Equipment
    "equipment.title": "Costs",
    "equipment.subtitle1": "Equipment",
    "equipment.subtitle2": "& Lessons.",
    "equipment.rent.title": "Equipment Rental",
    "equipment.rent.text": "Full ski set (skis, boots, poles, helmet): €15-18/day. Single items from €5. Best to book online for 10% discount.",
    "equipment.lessons.title": "Ski Lessons",
    "equipment.lessons.text": "Group lessons (4-8 people): €25-30/hr. Private lessons: €40-50/hr. Children's lessons from €20/hr. Book in advance during peak season.",
    "equipment.transport.title": "Transport",
    "equipment.transport.text": "Public bus: €10-15 from Tallinn. Rental car: €30-50/day. Shared transfer: €20/person. Drive yourself - all resorts have free parking.",
    "equipment.accommodation.title": "Accommodation",
    "equipment.accommodation.text": "Budget hostel: €20-30/night. Mid-range hotel: €60-100/night. Holiday cottage: €80-150/night. Otepää has best options.",
    
    // Tips
    "tips.title": "Pro Tips",
    "tips.subtitle1": "Ski Estonia",
    "tips.subtitle2": "Smart.",
    "tips.tip1.title": "Best Value: Kääriku",
    "tips.tip1.text": "Skip the crowds at Otepää and head to Kääriku. Same quality slopes, lower prices, and better snow reliability. The forest trails are legendary.",
    "tips.tip2.title": "Timing is Everything",
    "tips.tip2.text": "Weekends are busiest. Go mid-week for empty slopes. January-February has the best snow. Evening skiing is budget-friendly and magical.",
    "tips.tip3.title": "Bring Your Gear",
    "tips.tip3.text": "If you ski regularly, bringing your equipment from home saves money. Airlines allow one ski bag free with sports equipment allowance.",
    "tips.tip4.title": "Try Night Skiing",
    "tips.tip4.text": "Otepää offers floodlit skiing until 9pm. It's cheaper than day passes and the atmosphere is incredible. Perfect for after-work sessions.",
    
    // Newsletter
    "newsletter.tag": "Stay Updated",
    "newsletter.title1": "Get Latest",
    "newsletter.title2": "Prices & Conditions.",
    "newsletter.text": "Subscribe for seasonal updates on snow conditions, price changes, and special offers at Estonian ski resorts.",
    "newsletter.btn": "Subscribe",
    "newsletter.note": "Join 1,200+ skiers getting updates",
    
    // Footer
    "footer.tagline": "Your complete guide to skiing in Estonia. All prices, trails, and tips in one place.",
    "footer.col1.title": "Resorts",
    "footer.col2.title": "Info",
    "footer.col3.title": "Contact",
    "footer.privacy": "Privacy",
    "footer.terms": "Terms"
  },
  
  ru: {
    // Navigation
    "nav.resorts": "Курорты",
    "nav.prices": "Цены",
    "nav.compare": "Сравнить",
    "nav.tips": "Советы",
    
    // Hero
    "hero.season": "Зима 2025-2026",
    "hero.title1": "Катание",
    "hero.title2": "Эстония",
    "hero.subtitle": "Ваш полный гид по катанию на лыжах в Эстонии. Найдите лучшие курорты, сравните цены на подъемники, информацию о трассах, аренду оборудования и уроки - всё в одном месте.",
    "hero.explore": "Изучить Курорты",
    "hero.prices": "Посмотреть Цены",
    "hero.stats.resorts": "Курортов",
    "hero.stats.trails": "Трасс",
    "hero.stats.from": "От дневного абонемента",
    "hero.scroll": "Прокрутите для изучения",
    
    // Essentials
    "essentials.title": "Основное",
    "essentials.subtitle1": "Катайтесь",
    "essentials.subtitle2": "Как местные.",
    "essentials.bestTime.title": "Лучшее время для катания",
    "essentials.bestTime.text": "Лыжный сезон в Эстонии длится с декабря по март. Лучшие условия обычно в январе-феврале со стабильным снежным покровом.",
    "essentials.budget.title": "Доступные цены",
    "essentials.budget.text": "Эстония предлагает самое доступное катание в Европе. Дневные абонементы от €25, аренда от €15, уроки от €30.",
    "essentials.access.title": "Удобный доступ",
    "essentials.access.text": "Все крупные курорты в 2-3 часах езды от Таллина. Нет очередей на подъемники, мало народу, семейная атмосфера.",
    
    // Resorts
    "resorts.title": "Все Курорты",
    "resorts.subtitle1": "Найдите",
    "resorts.subtitle2": "Свой Курорт.",
    "resort.badge.beginner": "Для начинающих",
    "resort.badge.intermediate": "Для среднего уровня",
    "resort.badge.advanced": "Лыжи и биатлон",
    "resort.badge.unique": "Уникальный опыт",
    "resort.badge.family": "Семейный",
    "resort.badge.scenery": "Живописные виды",
    "resort.stats.trails": "Трасс",
    "resort.stats.lifts": "Подъёмников",
    "resort.stats.elevation": "Высота",
    "resort.stats.difficulty": "Сложность:",
    "resort.difficulty.easy": "Лёгкий-Средний",
    "resort.difficulty.all": "Все уровни",
    "resort.difficulty.beginner": "Начинающий",
    "resort.price.day": "Дневной",
    "resort.price.halfDay": "Полдня",
    "resort.price.rent": "Аренда",
    "resort.price.lesson": "Урок (1ч)",
    
    // Compare
    "compare.title": "Сравнить",
    "compare.subtitle1": "Цены на",
    "compare.subtitle2": "Подъёмники.",
    "compare.table.resort": "Курорт",
    "compare.table.day": "День",
    "compare.table.halfDay": "Полдня",
    "compare.table.evening": "Вечер",
    "compare.table.weekly": "Неделя",
    "compare.table.season": "Сезон",
    "compare.note": "* Цены указаны для взрослых. Дети (до 12 лет) получают 50% скидку. Студенты и пенсионеры 20% скидку по удостоверению.",
    
    // Equipment
    "equipment.title": "Расходы",
    "equipment.subtitle1": "Оборудование",
    "equipment.subtitle2": "И Уроки.",
    "equipment.rent.title": "Аренда оборудования",
    "equipment.rent.text": "Полный комплект (лыжи, ботинки, палки, шлем): €15-18/день. Отдельные предметы от €5. Бронируйте онлайн для 10% скидки.",
    "equipment.lessons.title": "Уроки катания",
    "equipment.lessons.text": "Групповые уроки (4-8 чел): €25-30/час. Индивидуальные: €40-50/час. Детские от €20/час. Бронируйте заранее в пиковый сезон.",
    "equipment.transport.title": "Транспорт",
    "equipment.transport.text": "Автобус: €10-15 из Таллина. Аренда авто: €30-50/день. Групповой трансфер: €20/чел. Езжайте сами - на всех курортах бесплатная парковка.",
    "equipment.accommodation.title": "Проживание",
    "equipment.accommodation.text": "Бюджетный хостел: €20-30/ночь. Средний отель: €60-100/ночь. Коттедж: €80-150/ночь. Лучшие варианты в Отепяэ.",
    
    // Tips
    "tips.title": "Советы",
    "tips.subtitle1": "Катайтесь",
    "tips.subtitle2": "С умом.",
    "tips.tip1.title": "Лучшая цена: Кяэрику",
    "tips.tip1.text": "Пропустите толпы в Отепяэ и поезжайте в Кяэрику. Та же качество трасс, ниже цены и более стабильный снег. Лесные трассы легендарны.",
    "tips.tip2.title": "Время решает всё",
    "tips.tip2.text": "Выходные самые загруженные. Ездите в середине недели для пустых склонов. Январь-февраль лучший снег. Вечернее катание бюджетное и волшебное.",
    "tips.tip3.title": "Вездите своё оборудование",
    "tips.tip3.text": "Если катаетесь регулярно, экономите деньги. Авиакомпании позволяют один лыжный багаж бесплатно по тарифу спортоборудования.",
    "tips.tip4.title": "Попробуйте ночное катание",
    "tips.tip4.text": "Отепяэ предлагает освещённое катание до 21:00. Это дешевле дневных абонементов и атмосфера невероятная. Идеально после работы.",
    
    // Newsletter
    "newsletter.tag": "Будьте в курсе",
    "newsletter.title1": "Последние",
    "newsletter.title2": "Цены и Условия.",
    "newsletter.text": "Подпишитесь на сезонные обновления о снежных условиях, изменениях цен и специальных предложениях на эстонских лыжных курортах.",
    "newsletter.btn": "Подписаться",
    "newsletter.note": "Присоединились 1200+ лыжников",
    
    // Footer
    "footer.tagline": "Ваш полный гид по катанию на лыжах в Эстонии. Все цены, трассы и советы в одном месте.",
    "footer.col1.title": "Курорты",
    "footer.col2.title": "Информация",
    "footer.col3.title": "Контакт",
    "footer.privacy": "Конфиденциальность",
    "footer.terms": "Условия"
  }
};

// Current language
let currentLang = 'et';

// Function to apply translations
function applyTranslations(lang) {
  const elements = document.querySelectorAll('[data-i18n]');
  elements.forEach(el => {
    const key = el.getAttribute('data-i18n');
    if (translations[lang] && translations[lang][key]) {
      el.textContent = translations[lang][key];
    }
  });
  
  // Update document lang attribute
  document.documentElement.lang = lang;
  
  // Update title based on language
  const titles = {
    et: 'Estonia Ski | Suusatamine Eestis',
    en: 'Estonia Ski | Skiing in Estonia',
    ru: 'Estonia Ski | Катание на лыжах в Эстонии'
  };
  if (titles[lang]) {
    document.title = titles[lang];
  }
}

// Initialize language switching
function initLanguageSwitcher() {
  const langBtns = document.querySelectorAll('.lang-btn');
  
  langBtns.forEach(btn => {
    btn.addEventListener('click', () => {
      const lang = btn.getAttribute('data-lang');
      if (lang === currentLang) return;
      
      // Update active state
      langBtns.forEach(b => b.classList.remove('active'));
      btn.classList.add('active');
      
      // Apply translations
      currentLang = lang;
      applyTranslations(lang);
    });
  });
}

document.addEventListener('DOMContentLoaded', () => {
  initCustomCursor();
  initNavigation();
  initScrollAnimations();
  initParallax();
  initTiltEffects();
  initFormHandling();
  initResortsReveal();
  initLanguageSwitcher();
});

/**
 * Custom Cursor
 */
function initCustomCursor() {
  const cursor = document.querySelector('.cursor');
  const follower = document.querySelector('.cursor-follower');
  
  if (!cursor || !follower) return;
  
  let mouseX = 0;
  let mouseY = 0;
  let cursorX = 0;
  let cursorY = 0;
  let followerX = 0;
  let followerY = 0;
  
  document.addEventListener('mousemove', (e) => {
    mouseX = e.clientX;
    mouseY = e.clientY;
  });
  
  function animateCursor() {
    cursorX += (mouseX - cursorX) * 0.2;
    cursorY += (mouseY - cursorY) * 0.2;
    followerX += (mouseX - followerX) * 0.1;
    followerY += (mouseY - followerY) * 0.1;
    
    cursor.style.transform = `translate(${cursorX - 4}px, ${cursorY - 4}px)`;
    follower.style.transform = `translate(${followerX - 20}px, ${followerY - 20}px)`;
    
    requestAnimationFrame(animateCursor);
  }
  
  animateCursor();
  
  const interactiveElements = document.querySelectorAll('a, button, input, .resort-card, .feature-card, .value-card, .tip-card');
  
  interactiveElements.forEach(el => {
    el.addEventListener('mouseenter', () => follower.classList.add('hover'));
    el.addEventListener('mouseleave', () => follower.classList.remove('hover'));
  });
  
  document.addEventListener('mouseleave', () => {
    cursor.style.opacity = '0';
    follower.style.opacity = '0';
  });
  
  document.addEventListener('mouseenter', () => {
    cursor.style.opacity = '1';
    follower.style.opacity = '0.5';
  });
}

/**
 * Navigation
 */
function initNavigation() {
  const nav = document.getElementById('nav');
  if (!nav) return;
  
  let lastScroll = 0;
  const scrollThreshold = 50;
  
  window.addEventListener('scroll', () => {
    const currentScroll = window.pageYOffset;
    
    if (currentScroll > scrollThreshold) {
      nav.classList.add('scrolled');
    } else {
      nav.classList.remove('scrolled');
    }
    
    if (currentScroll > lastScroll && currentScroll > 200) {
      nav.style.transform = 'translateY(-100%)';
    } else {
      nav.style.transform = 'translateY(0)';
    }
    
    lastScroll = currentScroll;
  });
  
  document.querySelectorAll('.nav-link').forEach(link => {
    link.addEventListener('click', (e) => {
      const href = link.getAttribute('href');
      if (href && href.startsWith('#')) {
        e.preventDefault();
        const target = document.querySelector(href);
        if (target) {
          target.scrollIntoView({ behavior: 'smooth', block: 'start' });
        }
      }
    });
  });
}

/**
 * Scroll Animations
 */
function initScrollAnimations() {
  const animatedElements = document.querySelectorAll('.value-card, .feature-card, .tip-card, .resort-card');
  
  const observerOptions = { root: null, rootMargin: '0px', threshold: 0.1 };
  
  const observer = new IntersectionObserver((entries) => {
    entries.forEach((entry, index) => {
      if (entry.isIntersecting) {
        const siblings = Array.from(entry.target.parentElement.children);
        const siblingIndex = siblings.indexOf(entry.target);
        
        setTimeout(() => entry.target.classList.add('revealed'), siblingIndex * 100);
        observer.unobserve(entry.target);
      }
    });
  }, observerOptions);
  
  animatedElements.forEach(el => {
    el.classList.add('reveal');
    observer.observe(el);
  });
  
  const sections = document.querySelectorAll('section');
  sections.forEach(section => section.classList.add('section-reveal'));
  
  const sectionObserver = new IntersectionObserver((entries) => {
    entries.forEach(entry => {
      if (entry.isIntersecting) entry.target.classList.add('section-revealed');
    });
  }, { threshold: 0.1 });
  
  sections.forEach(section => sectionObserver.observe(section));
}

/**
 * Parallax Effects
 */
function initParallax() {
  const heroParticles = document.querySelectorAll('.particle');
  const ctaOrbs = document.querySelectorAll('.cta-orb');
  
  if (heroParticles.length) {
    window.addEventListener('scroll', () => {
      const scrollY = window.pageYOffset;
      heroParticles.forEach((particle, index) => {
        const speed = 0.1 + (index * 0.05);
        particle.style.transform = `translateY(${scrollY * speed}px)`;
      });
    });
  }
  
  if (ctaOrbs.length) {
    window.addEventListener('scroll', () => {
      const scrollY = window.pageYOffset;
      const cta = document.querySelector('.cta');
      
      if (cta) {
        const rect = cta.getBoundingClientRect();
        if (rect.top < window.innerHeight && rect.bottom > 0) {
          const progress = (window.innerHeight - rect.top) / (window.innerHeight + rect.height);
          ctaOrbs.forEach((orb, index) => {
            const speed = index === 0 ? 0.05 : -0.05;
            orb.style.transform = `translate(-50%, -50%) translateY(${progress * 100 * speed * 10}px)`;
          });
        }
      }
    });
  }
}

/**
 * Tilt Effects
 */
function initTiltEffects() {
  const tiltCards = document.querySelectorAll('[data-tilt]');
  
  tiltCards.forEach(card => {
    card.addEventListener('mousemove', handleTilt);
    card.addEventListener('mouseleave', resetTilt);
  });
  
  function handleTilt(e) {
    const card = e.currentTarget;
    const rect = card.getBoundingClientRect();
    const x = e.clientX - rect.left;
    const y = e.clientY - rect.top;
    const centerX = rect.width / 2;
    const centerY = rect.height / 2;
    const rotateX = (y - centerY) / 20;
    const rotateY = (centerX - x) / 20;
    
    card.style.setProperty('--mouse-x', `${(x / rect.width) * 100}%`);
    card.style.setProperty('--mouse-y', `${(y / rect.height) * 100}%`);
    card.style.transform = `perspective(1000px) rotateX(${rotateX}deg) rotateY(${rotateY}deg) scale(1.02)`;
  }
  
  function resetTilt(e) {
    e.currentTarget.style.transform = 'perspective(1000px) rotateX(0) rotateY(0) scale(1)';
  }
}

/**
 * Form Handling
 */
function initFormHandling() {
  const form = document.getElementById('newsletter-form');
  if (!form) return;
  
  form.addEventListener('submit', (e) => {
    e.preventDefault();
    
    const email = form.querySelector('input[type="email"]');
    const button = form.querySelector('button');
    
    if (!email || !email.value) return;
    
    const originalText = button.innerHTML;
    button.innerHTML = '<span>✓</span>';
    button.disabled = true;
    button.style.background = '#22c55e';
    
    setTimeout(() => {
      button.innerHTML = originalText;
      button.disabled = false;
      button.style.background = '';
      email.value = '';
    }, 3000);
    
    console.log('Newsletter signup:', email.value);
  });
}

/**
 * Resorts Reveal Animation
 */
function initResortsReveal() {
  const resorts = document.querySelectorAll('.resort-card');
  
  const observerOptions = { root: null, rootMargin: '0px', threshold: 0.2 };
  
  const observer = new IntersectionObserver((entries) => {
    entries.forEach(entry => {
      if (entry.isIntersecting) {
        const index = Array.from(resorts).indexOf(entry.target);
        setTimeout(() => entry.target.classList.add('resort-revealed'), index * 150);
        observer.unobserve(entry.target);
      }
    });
  }, observerOptions);
  
  resorts.forEach(resort => {
    resort.classList.add('resort-reveal');
    observer.observe(resort);
  });
}

// Inject reveal CSS
const revealStyles = `
  .reveal { opacity: 0; transform: translateY(30px); transition: opacity 0.6s ease, transform 0.6s ease; }
  .reveal.revealed { opacity: 1; transform: translateY(0); }
  .section-reveal { opacity: 0; transition: opacity 0.8s ease; }
  .section-revealed { opacity: 1; }
  .resort-reveal { opacity: 0; transform: translateY(30px); transition: opacity 0.6s ease, transform 0.6s ease; }
  .resort-revealed { opacity: 1; transform: translateY(0); }
`;

const styleSheet = document.createElement('style');
styleSheet.textContent = revealStyles;
document.head.appendChild(styleSheet);
