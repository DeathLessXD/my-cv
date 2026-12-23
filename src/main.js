import './styles.css'

// Translations
const translations = {
  pl: {
    // Navigation
    'nav.about': 'O mnie',
    'nav.manifesto': 'Manifesto',
    'nav.skills': 'Umiejętności',
    'nav.automation': 'Automation Lab',
    'nav.experience': 'Doświadczenie',
    'nav.contact': 'Kontakt',

    // Hero
    'hero.role': 'Lider zespołów IT i koordynator projektów e-commerce',
    'hero.tagline': 'W Beliani prowadziłem zespół HTML/CSS. Wspólnie z marketingiem i programistami rozwijałem CRM, planowałem wdrożenia i testowałem nowe funkcje.',
    'hero.tagline_sub': 'Less copy-paste. More creativity.',
    'hero.cta': 'Poznaj mnie',
    'hero.linkedin': 'LinkedIn',
    'hero.linkedin_label': 'Połącz się ze mną',
    'hero.stat.years': 'lat doświadczenia',
    'hero.stat.countries': 'rynków europejskich',
    'hero.stat.focus': 'czasu na wybrane procesy po automatyzacji',

    // Manifesto
    'manifesto.title': 'Moje Podejście',
    'manifesto.subtitle': 'The Manifesto',
    'manifesto.card1.title': 'Stare Czasy Minęły',
    'manifesto.card1.text': '"Czasy się zmieniły. <span class="text-cyber-cyan font-semibold">\'Copy-paste\'</span> i powtarzalne, żmudne zadania to już nie jest praca dla ludzi."',
    'manifesto.card2.title': 'Nowe Podejście',
    'manifesto.card2.text': '"Wdrażam inne podejście: piszemy własne <span class="text-electric-purple font-semibold">Chrome Extensions</span> i zaprzęgamy do pracy <span class="text-cyber-cyan font-semibold">AI Agenty</span>. Efekt? Zespół ma większy fun z wymyślania \'automatu\', niż z obowiązku \'klepania\' zadań."',
    'manifesto.bullet1.title': 'Szybka adaptacja w chaosie',
    'manifesto.bullet1.text': 'Scrum to ramy, a nie religia.',
    'manifesto.bullet2.title': 'Inteligentna automatyzacja',
    'manifesto.bullet2.text': 'Eliminuję czynnik ludzki tam, gdzie jest zbędny (monotonia), żeby uwolnić go tam, gdzie jest niezbędny (kreatywność).',

    // Skills
    'skills.title': 'Tech Stack',
    'skills.subtitle': 'Narzędzia i kompetencje',
    'skills.ai.title': 'AI Agents',
    'skills.ai.desc': 'Projektowanie i wdrażanie inteligentnych agentów automatyzujących procesy zespołowe.',
    'skills.leadership.title': 'Team Leadership',
    'skills.leadership.desc': 'Budowanie i prowadzenie zespołów dev/PM',
    'skills.chrome.title': 'Chrome Extensions',
    'skills.chrome.desc': 'Tworzenie rozszerzeń automatyzujących workflow',
    'skills.lowcode.title': 'Low-Code Orchestration',
    'skills.lowcode.desc': 'Budowa zaawansowanych workflow automatyzujących procesy biznesowe z pełną kontrolą Human-in-the-Loop.',

    // Automation Lab
    'automation.title': 'Automation Lab',
    'automation.subtitle': 'Gdzie pomysły stają się automatami',
    'automation.stat1': 'Redukcja monotonnych zadań',
    'automation.stat2': 'Wzrost satysfakcji zespołu',
    'automation.stat3': 'Potencjał kreatywności',
    'automation.casestudy.title': 'Live Deployments',
    'automation.casestudy.subtitle': 'Prawdziwe projekty w akcji',
    'automation.casestudy.email.title': 'Smart Email AI Agent',
    'automation.casestudy.email.intro': 'Autonomiczny system obsługi zapytań z pełną weryfikacją (Human-in-the-Loop).',
    'automation.casestudy.email.logic.label': 'Logika:',
    'automation.casestudy.email.logic.text': 'Klasyfikacja intencji (Lead / Rekrutacja / Spam) przez model GPT-4o.',
    'automation.casestudy.email.security.label': 'Bezpieczeństwo:',
    'automation.casestudy.email.security.text': 'System generuje draft odpowiedzi, ale wstrzymuje wysyłkę do momentu zatwierdzenia przez człowieka.',
    'automation.casestudy.email.org.label': 'Organizacja:',
    'automation.casestudy.email.org.text': 'Automatyczne tagowanie i kategoryzacja w Gmailu.',

    // Timeline
    'timeline.title': 'Doświadczenie',
    'timeline.subtitle': 'Ścieżka kariery',
    'timeline.current': 'OBECNIE',
    'timeline.cofounder': 'CO-FOUNDER',
    'timeline.beliani.role': 'Project Manager / Team Leader',
    'timeline.beliani.desc': 'Prowadzenie zespołu projektowego, wdrażanie AI-driven automation, optymalizacja procesów.',
    'timeline.advisage.role': 'WebDev Team Leader',
    'timeline.advisage.desc': 'Kierowanie zespołem developerów, architektura rozwiązań webowych, mentoring juniorów.',
    'timeline.kopalnia.role': 'Współzałożyciel',
    'timeline.kopalnia.desc': 'Budowanie platformy edukacyjnej, rozwój produktu, zarządzanie zespołem startupowym.',

    // Timeline tabs
    'timeline.tab.leadership': 'Zarządzanie',
    'timeline.tab.it': 'Doświadczenie IT',
    'timeline.tab.graphic': 'Grafika komputerowa | DTP',

    // Leadership Path
    'timeline.lead.beliani.role': 'Project Manager HTML/CSS Team Leader',
    'timeline.lead.beliani.desc': 'Ustalałem priorytety w Jira i Trello, koordynowałem kampanie na 19 rynkach i prowadziłem testy odbiorowe CRM. Podczas spotkań 1:1 planowałem rozwój członków zespołu. Tworzyłem rozszerzenia Chrome do automatyzacji pracy.',
    'timeline.lead.advisage.role': 'WebDeveloper - Team Leader',
    'timeline.lead.advisage.desc': 'Projektowanie | DTP | Kodowanie stron WWW | Kontakt z klientem | QA | Manual testing | Dev tools',
    'timeline.lead.kopalnia.role': 'Współzałożyciel',
    'timeline.lead.kopalnia.desc': 'Marketing | Tworzenie marki | Projektowanie materiałów reklamowych | Pisanie wniosków do urzędów | Tworzenie strony WWW',

    // IT Path
    'timeline.it.ccc.role': 'Junior IT Specialist',
    'timeline.it.ccc.desc': 'Konfiguracja urządzeń sieciowych | Przeprowadzanie szkoleń | Praca pod presją czasu | Serwisowanie urządzeń | Rozwiązywanie problemów technicznych',
    'timeline.it.szpital.role': 'Informatyk',
    'timeline.it.szpital.desc': 'Konfiguracja urządzeń sieciowych | Przeprowadzanie szkoleń | Serwisowanie urządzeń | Rozwiązywanie problemów technicznych | Zgłaszanie błędów oprogramowania | Współpraca z personelem medycznym',
    'timeline.it.adawards.role': 'Informatyk',
    'timeline.it.adawards.desc': 'Projektowanie | DTP | Kodowanie stron WWW | Kontakt z klientem | QA | Manual testing',

    // Graphic Path
    'timeline.graphic.teb.role': 'Nauczyciel Grafiki komputerowej',
    'timeline.graphic.teb.desc': 'Nauczanie grafiki komputerowej | Szkolenia z SEO | Tworzenie dokumentacji',
    'timeline.graphic.agencja.role': 'Grafik komputerowy',
    'timeline.graphic.agencja.desc': 'Projektowanie | DTP | Kontakt z klientem | Produkcja reklam | Obsługa plotera drukującego/tnącego/laserowego | CNC',

    // About Section
    'about.title': 'O Mnie',
    'about.subtitle': 'Kontakt, Edukacja & Certyfikaty',
    'about.contact.title': 'Kontakt',
    'about.languages.title': 'Języki',
    'about.languages.polish': 'Polski',
    'about.languages.english': 'Angielski',
    'about.languages.native': 'Ojczysty',
    'about.languages.note': 'Codzienna praca w środowisku międzynarodowym',
    'about.certs.title': 'Certyfikaty',
    'about.education.title': 'Edukacja',
    'about.education.agile.field': 'Specjalista Agile, Agile - Zarządzanie w organizacjach',
    'about.education.agile.period': 'Luty 2023 - Marzec 2024',
    'about.education.pwsz.field': 'Inż. Grafika komputerowa',
    'about.education.pwsz.period': '2008 - 2011',
    'about.stats.title': 'W Skrócie',
    'about.stats.experience': 'Lat doświadczenia',
    'about.stats.teams': 'Zarządzanych zespołów',
    'about.stats.countries': 'Krajów we współpracy',

    // Publications
    'publications.title': 'Publikacje',
    'publications.subtitle': 'Moje wpisy na LinkedIn',

    // Phone Modal
    'phone.hidden': 'Kontakt telefoniczny',
    'phone.modal.title': 'Kontakt telefoniczny',
    'phone.modal.message': 'Preferuję kontakt mailowy. Numer telefonu podam po nawiązaniu kontaktu przez e-mail.',
    'phone.modal.email.cta': 'Napisz e-mail',
    'phone.modal.close': 'Zamknij',

    // Footer
    'footer.title': 'Połączmy się',
    'footer.subtitle': 'Zainteresowany współpracą? Porozmawiajmy!',
    'footer.cta': 'Połącz się na LinkedIn',
    'footer.role': 'IT Team Leader | Specjalista od Chaosu & Adaptacji',
    'footer.copyright': '© 2025 Rafał Kobus. Zbudowane z podejściem'
  },
  en: {
    // Navigation
    'nav.about': 'About',
    'nav.manifesto': 'Manifesto',
    'nav.skills': 'Skills',
    'nav.automation': 'Automation Lab',
    'nav.experience': 'Experience',
    'nav.contact': 'Contact',

    // Hero
    'hero.role': 'IT Team Leader & E-commerce Project Coordinator',
    'hero.tagline': 'At Beliani I led the HTML/CSS team. I worked with marketing and engineering to improve our CRM, plan releases and test new features.',
    'hero.tagline_sub': 'Mniej copy-paste. Więcej kreatywności.',
    'hero.cta': 'Get to know me',
    'hero.linkedin': 'LinkedIn',
    'hero.linkedin_label': 'Connect with me',
    'hero.stat.years': 'years of experience',
    'hero.stat.countries': 'European markets',
    'hero.stat.focus': 'time spent on selected workflows after automation',

    // Manifesto
    'manifesto.title': 'My Approach',
    'manifesto.subtitle': 'The Manifesto',
    'manifesto.card1.title': 'Old Times Are Gone',
    'manifesto.card1.text': '"Times have changed. <span class="text-cyber-cyan font-semibold">\'Copy-paste\'</span> and repetitive, tedious tasks are no longer work for humans."',
    'manifesto.card2.title': 'New Approach',
    'manifesto.card2.text': '"I implement a different approach: we write our own <span class="text-electric-purple font-semibold">Chrome Extensions</span> and put <span class="text-cyber-cyan font-semibold">AI Agents</span> to work. The result? The team has more fun inventing \'automations\' than being obligated to \'grind\' tasks."',
    'manifesto.bullet1.title': 'Fast adaptation in chaos',
    'manifesto.bullet1.text': 'Scrum is a framework, not a religion.',
    'manifesto.bullet2.title': 'Intelligent automation',
    'manifesto.bullet2.text': 'I eliminate the human factor where it\'s unnecessary (monotony) to free it where it\'s essential (creativity).',

    // Skills
    'skills.title': 'Tech Stack',
    'skills.subtitle': 'Tools and competencies',
    'skills.ai.title': 'AI Agents',
    'skills.ai.desc': 'Designing and implementing intelligent agents that automate team processes.',
    'skills.leadership.title': 'Team Leadership',
    'skills.leadership.desc': 'Building and leading dev/PM teams',
    'skills.chrome.title': 'Chrome Extensions',
    'skills.chrome.desc': 'Creating extensions that automate workflows',
    'skills.lowcode.title': 'Low-Code Orchestration',
    'skills.lowcode.desc': 'Building advanced workflows automating business processes with full Human-in-the-Loop control.',

    // Automation Lab
    'automation.title': 'Automation Lab',
    'automation.subtitle': 'Where ideas become automations',
    'automation.stat1': 'Reduction of monotonous tasks',
    'automation.stat2': 'Increase in team satisfaction',
    'automation.stat3': 'Creativity potential',
    'automation.casestudy.title': 'Live Deployments',
    'automation.casestudy.subtitle': 'Real projects in action',
    'automation.casestudy.email.title': 'Smart Email AI Agent',
    'automation.casestudy.email.intro': 'Autonomous query handling system with full verification (Human-in-the-Loop).',
    'automation.casestudy.email.logic.label': 'Logic:',
    'automation.casestudy.email.logic.text': 'Intent classification (Lead / Recruitment / Spam) via GPT-4o model.',
    'automation.casestudy.email.security.label': 'Security:',
    'automation.casestudy.email.security.text': 'System generates draft response, but holds sending until approved by human.',
    'automation.casestudy.email.org.label': 'Organization:',
    'automation.casestudy.email.org.text': 'Automatic tagging and categorization in Gmail.',

    // Timeline
    'timeline.title': 'Experience',
    'timeline.subtitle': 'Career path',
    'timeline.current': 'CURRENT',
    'timeline.cofounder': 'CO-FOUNDER',
    'timeline.beliani.role': 'Project Manager / Team Leader',
    'timeline.beliani.desc': 'Leading project team, implementing AI-driven automation, process optimization.',
    'timeline.advisage.role': 'WebDev Team Leader',
    'timeline.advisage.desc': 'Leading developer team, web solutions architecture, junior mentoring.',
    'timeline.kopalnia.role': 'Co-founder',
    'timeline.kopalnia.desc': 'Building educational platform, product development, startup team management.',

    // Timeline tabs
    'timeline.tab.leadership': 'Leadership',
    'timeline.tab.it': 'IT Experience',
    'timeline.tab.graphic': 'Graphic Design | DTP',

    // Leadership Path
    'timeline.lead.beliani.role': 'Project Manager HTML/CSS Team Leader',
    'timeline.lead.beliani.desc': 'I prioritised work in Jira and Trello, coordinated campaigns across 19 markets and ran CRM acceptance tests. I coached team members in one-to-ones and built Chrome extensions to automate repetitive work.',
    'timeline.lead.advisage.role': 'WebDeveloper - Team Leader',
    'timeline.lead.advisage.desc': 'Design | DTP | Website coding | Client contact | QA | Manual testing | Dev tools',
    'timeline.lead.kopalnia.role': 'Co-founder',
    'timeline.lead.kopalnia.desc': 'Marketing | Brand creation | Marketing materials design | Government applications | Website development',

    // IT Path
    'timeline.it.ccc.role': 'Junior IT Specialist',
    'timeline.it.ccc.desc': 'Network device configuration | Training sessions | Working under pressure | Device maintenance | Technical problem solving',
    'timeline.it.szpital.role': 'IT Specialist',
    'timeline.it.szpital.desc': 'Network device configuration | Training sessions | Device maintenance | Technical problem solving | Software bug reporting | Medical staff collaboration',
    'timeline.it.adawards.role': 'IT Specialist',
    'timeline.it.adawards.desc': 'Design | DTP | Website coding | Client contact | QA | Manual testing',

    // Graphic Path
    'timeline.graphic.teb.role': 'Computer Graphics Teacher',
    'timeline.graphic.teb.desc': 'Teaching computer graphics | SEO training | Documentation creation',
    'timeline.graphic.agencja.role': 'Graphic Designer',
    'timeline.graphic.agencja.desc': 'Design | DTP | Client contact | Ad production | Printing/cutting/laser plotter operation | CNC',

    // About Section
    'about.title': 'About Me',
    'about.subtitle': 'Contact, Education & Certifications',
    'about.contact.title': 'Contact',
    'about.languages.title': 'Languages',
    'about.languages.polish': 'Polish',
    'about.languages.english': 'English',
    'about.languages.native': 'Native',
    'about.languages.note': 'Daily work in international environment',
    'about.certs.title': 'Certifications',
    'about.education.title': 'Education',
    'about.education.agile.field': 'Agile Specialist, Agile - Organization Management',
    'about.education.agile.period': 'Feb 2023 - Mar 2024',
    'about.education.pwsz.field': 'Eng. Computer Graphics',
    'about.education.pwsz.period': '2008 - 2011',
    'about.stats.title': 'At a Glance',
    'about.stats.experience': 'Years of experience',
    'about.stats.teams': 'Teams managed',
    'about.stats.countries': 'Countries in collaboration',

    // Publications
    'publications.title': 'Publications',
    'publications.subtitle': 'My LinkedIn posts',

    // Phone Modal
    'phone.hidden': 'Phone contact',
    'phone.modal.title': 'Phone Contact',
    'phone.modal.message': 'I prefer email contact. I will share my phone number after initial email communication.',
    'phone.modal.email.cta': 'Send e-mail',
    'phone.modal.close': 'Close',

    // Footer
    'footer.title': 'Let\'s Connect',
    'footer.subtitle': 'Interested in collaboration? Let\'s talk!',
    'footer.cta': 'Connect on LinkedIn',
    'footer.role': 'IT Team Leader | Chaos & Adaptation Specialist',
    'footer.copyright': ' 2025 Rafał Kobus. Built with'
  }
};

// Current state
let currentLang = localStorage.getItem('lang') || 'pl';

// Apply translations
const theme = document.getElementById('theme')
function updateTheme(lang) {
  const dark = document.documentElement.dataset.theme === 'dark'
  theme.textContent = dark ? '☀' : '☾'
  theme.setAttribute('aria-pressed', String(dark))
  theme.setAttribute('aria-label', lang === 'en' ? 'Dark mode' : 'Tryb ciemny')
}
theme.addEventListener('click', () => {
  const root = document.documentElement
  root.dataset.theme = root.dataset.theme === 'dark' ? 'light' : 'dark'
  try { localStorage.setItem('cv-theme', root.dataset.theme) } catch {}
  updateTheme(currentLang)
})
function applyTranslations(lang) {
  document.documentElement.lang = lang
  updateTheme(lang)
  const t = translations[lang];
  document.querySelectorAll('[data-i18n]').forEach(el => {
    const key = el.getAttribute('data-i18n');
    if (t[key]) {
      el.innerHTML = t[key];
    }
  });
}

// Toggle language
function toggleLanguage() {
  currentLang = currentLang === 'pl' ? 'en' : 'pl';
  localStorage.setItem('lang', currentLang);

  // Update language indicators
  document.getElementById('current-lang').textContent = currentLang.toUpperCase();
  document.getElementById('current-lang-mobile').textContent = currentLang.toUpperCase();

  applyTranslations(currentLang);
}

// Mobile menu toggle
document.addEventListener('DOMContentLoaded', () => {
  // Initialize language
  document.getElementById('current-lang').textContent = currentLang.toUpperCase();
  document.getElementById('current-lang-mobile').textContent = currentLang.toUpperCase();
  applyTranslations(currentLang);

  // Language toggle buttons
  document.getElementById('lang-toggle')?.addEventListener('click', toggleLanguage);
  document.getElementById('lang-toggle-mobile')?.addEventListener('click', toggleLanguage);

  // Phone modal functionality
  const phoneRevealBtn = document.getElementById('phone-reveal-btn');
  const phoneModal = document.getElementById('phone-modal');
  const phoneModalClose = document.getElementById('phone-modal-close');

  if (phoneRevealBtn && phoneModal) {
    phoneRevealBtn.addEventListener('click', () => {
      phoneModal.classList.remove('hidden');
      document.body.style.overflow = 'hidden'; // Prevent background scroll
    });
  }

  if (phoneModalClose && phoneModal) {
    phoneModalClose.addEventListener('click', () => {
      phoneModal.classList.add('hidden');
      document.body.style.overflow = ''; // Restore scroll
    });
  }

  // Close modal on overlay click
  if (phoneModal) {
    phoneModal.addEventListener('click', (e) => {
      if (e.target === phoneModal) {
        phoneModal.classList.add('hidden');
        document.body.style.overflow = '';
      }
    });
  }

  // Close modal on Escape key
  document.addEventListener('keydown', (e) => {
    if (e.key === 'Escape' && phoneModal && !phoneModal.classList.contains('hidden')) {
      phoneModal.classList.add('hidden');
      document.body.style.overflow = '';
    }
  });

  // Career path toggle buttons
  document.querySelectorAll('.career-path-btn').forEach(btn => {
    btn.addEventListener('click', () => {
      const path = btn.getAttribute('data-path');

      // Update active button
      document.querySelectorAll('.career-path-btn').forEach(b => b.classList.remove('active'));
      btn.classList.add('active');

      // Show selected path content
      document.querySelectorAll('.career-path-content').forEach(content => {
        content.classList.add('hidden');
      });
      const targetContent = document.getElementById(`path-${path}`);
      if (targetContent) {
        targetContent.classList.remove('hidden');
      }
    });
  });

  const mobileMenuBtn = document.getElementById('mobile-menu-btn');
  const mobileMenu = document.getElementById('mobile-menu');
  let mobileMenuOpen = false;

  function openMobileMenu() {
    mobileMenuOpen = true;
    mobileMenu.classList.add('active');
    mobileMenuBtn.classList.add('menu-open');
    mobileMenuBtn.setAttribute('aria-expanded', 'true');
    document.body.style.overflow = 'hidden';
  }

  function closeMobileMenu() {
    mobileMenuOpen = false;
    mobileMenu.classList.remove('active');
    mobileMenuBtn.classList.remove('menu-open');
    mobileMenuBtn.setAttribute('aria-expanded', 'false');
    document.body.style.overflow = '';
  }

  if (mobileMenuBtn && mobileMenu) {
    mobileMenuBtn.addEventListener('click', () => {
      if (mobileMenuOpen) {
        closeMobileMenu();
      } else {
        openMobileMenu();
      }
    });

    // Close menu when clicking a link
    mobileMenu.querySelectorAll('a').forEach(link => {
      link.addEventListener('click', () => {
        closeMobileMenu();
      });
    });

    // Close menu on Escape key
    document.addEventListener('keydown', (e) => {
      if (e.key === 'Escape' && mobileMenuOpen) {
        closeMobileMenu();
      }
    });
  }

  // Smooth scroll for anchor links
  document.querySelectorAll('a[href^="#"]').forEach(anchor => {
    anchor.addEventListener('click', function (e) {
      e.preventDefault();
      const target = document.querySelector(this.getAttribute('href'));
      if (target) {
        target.scrollIntoView({
          behavior: 'smooth',
          block: 'start'
        });
      }
    });
  });

  // Header background on scroll
  const header = document.querySelector('header');
  if (header) {
    window.addEventListener('scroll', () => {
      if (window.scrollY > 50) {
        header.classList.add('shadow-lg');
      } else {
        header.classList.remove('shadow-lg');
      }
    });
  }

  // Intersection Observer for fade-in animations (show/hide on scroll)
  const observerOptions = {
    threshold: 0.1,
    rootMargin: '0px 0px -50px 0px'
  };

  const observer = new IntersectionObserver((entries) => {
    entries.forEach(entry => {
      if (entry.isIntersecting) {
        entry.target.classList.add('animate-fade-in');
        entry.target.classList.remove('animate-fade-out');
      } else {
        entry.target.classList.remove('animate-fade-in');
        entry.target.classList.add('animate-fade-out');
      }
    });
  }, observerOptions);

  // Observe elements for animation
  document.querySelectorAll('.animate-on-scroll').forEach(el => {
    observer.observe(el);
  });

  // Make hero visible immediately
  const hero = document.getElementById('hero');
  if (hero) {
    hero.style.opacity = '1';
  }

  // Slide-in cards animation for About section
  const slideDirections = ['from-left', 'from-right', 'from-top', 'from-bottom'];
  const aboutSection = document.getElementById('about');

  if (aboutSection) {
    const cards = aboutSection.querySelectorAll('.glass');

    // Assign random direction to each card
    cards.forEach(card => {
      const randomDirection = slideDirections[Math.floor(Math.random() * slideDirections.length)];
      card.classList.add('slide-card', randomDirection);
    });

    // Create observer for slide-in cards
    const slideObserver = new IntersectionObserver((entries) => {
      entries.forEach(entry => {
        if (entry.isIntersecting) {
          entry.target.classList.add('visible');
        } else {
          entry.target.classList.remove('visible');
        }
      });
    }, {
      threshold: 0.1,
      rootMargin: '0px 0px -50px 0px'
    });

    // Observe each card
    cards.forEach(card => slideObserver.observe(card));
  }

  // 3D Flip Animation for Timeline cards
  const timelineSection = document.getElementById('timeline');
  if (timelineSection) {
    // Add perspective container class to section
    timelineSection.classList.add('timeline-flip-container');

    // Find all timeline entry blocks (the glass cards)
    const timelineCards = timelineSection.querySelectorAll('.career-path-content .glass');

    timelineCards.forEach((card, index) => {
      // Add base flip class
      card.classList.add('timeline-flip-card');

      // Alternate flip direction based on position (left/right of timeline)
      // Check if card is in the left column (odd entries) or right column (even entries)
      const parent = card.closest('.relative.flex');
      if (parent) {
        const isLeftSide = parent.querySelector('.md\\:text-right');
        if (isLeftSide && isLeftSide.contains(card)) {
          card.classList.add('flip-left');
        } else {
          card.classList.add('flip-right');
        }
      }
    });

    // Create observer for timeline flip cards
    const flipObserver = new IntersectionObserver((entries) => {
      entries.forEach(entry => {
        if (entry.isIntersecting) {
          entry.target.classList.add('visible');
        } else {
          entry.target.classList.remove('visible');
        }
      });
    }, {
      threshold: 0.2,
      rootMargin: '0px 0px -50px 0px'
    });

    // Observe each timeline card
    timelineCards.forEach(card => flipObserver.observe(card));
  }

  // Stat Counter Animation
  const statCounters = document.querySelectorAll('.stat-counter');
  let countersAnimated = new Set();

  const animateCounter = (element) => {
    const target = element.dataset.target;
    const suffix = element.dataset.suffix || '';

    if (target === 'infinity') {
      // Special infinity animation: count 1-8, then rotate to ∞ with wings
      let count = 0;
      const countInterval = setInterval(() => {
        count++;
        element.textContent = count;

        if (count >= 8) {
          clearInterval(countInterval);
          // Add rotation and transform to infinity
          element.style.transition = 'transform 0.6s ease-out';
          element.style.display = 'inline-block';
          element.style.transform = 'rotate(90deg)';

          setTimeout(() => {
            element.textContent = '∞';
            element.style.transform = 'rotate(0deg)';
          }, 300);
        }
      }, 150);
    } else {
      // Normal counter animation
      const targetNum = parseInt(target);
      const duration = 2000;
      const steps = 60;
      const increment = targetNum / steps;
      let current = 0;

      const counterInterval = setInterval(() => {
        current += increment;
        if (current >= targetNum) {
          current = targetNum;
          clearInterval(counterInterval);
        }
        element.textContent = Math.floor(current) + suffix;
      }, duration / steps);
    }
  };

  // Create observer for stat counters
  const counterObserver = new IntersectionObserver((entries) => {
    entries.forEach(entry => {
      if (entry.isIntersecting && !countersAnimated.has(entry.target)) {
        countersAnimated.add(entry.target);
        animateCounter(entry.target);
      }
    });
  }, {
    threshold: 0.5
  });

  statCounters.forEach(counter => counterObserver.observe(counter));

  // Neural Network Animation
  class NeuralNetworkAnimation {
    constructor(container) {
      this.container = container;
      this.canvas = document.createElement('canvas');
      this.ctx = this.canvas.getContext('2d');
      this.particles = [];
      this.particleCount = 100;
      this.connectionDistance = 150;
      this.mouseAttractionDistance = 500;
      this.mouseAttractionStrength = 0.02;
      this.animationId = null;
      this.mouse = { x: null, y: null };

      this.canvas.style.cssText = 'position: absolute; top: 0; left: 0; width: 100%; height: 100%; pointer-events: none; z-index: 1;';
      this.container.style.position = 'relative';
      this.container.style.overflow = 'hidden';
      this.container.insertBefore(this.canvas, this.container.firstChild);

      // Delay initialization to ensure section is fully rendered
      setTimeout(() => {
        this.resize();
        this.init();
        this.animate();
      }, 100);

      window.addEventListener('resize', () => {
        this.resize();
        this.init();
      });

      // Track mouse position relative to container
      this.container.addEventListener('mousemove', (e) => {
        const rect = this.container.getBoundingClientRect();
        this.mouse.x = e.clientX - rect.left;
        this.mouse.y = e.clientY - rect.top;
      });

      this.container.addEventListener('mouseleave', () => {
        this.mouse.x = null;
        this.mouse.y = null;
      });
    }

    resize() {
      const rect = this.container.getBoundingClientRect();
      const height = Math.max(rect.height, this.container.scrollHeight, this.container.offsetHeight);
      const width = rect.width;
      const dpr = window.devicePixelRatio || 1;

      this.canvas.width = width * dpr;
      this.canvas.height = height * dpr;
      this.canvas.style.width = width + 'px';
      this.canvas.style.height = height + 'px';
      this.ctx.setTransform(1, 0, 0, 1, 0, 0);
      this.ctx.scale(dpr, dpr);
      this.displayWidth = width;
      this.displayHeight = height;
    }

    init() {
      this.particles = [];
      const width = this.displayWidth || this.canvas.width;
      const height = this.displayHeight || this.canvas.height;
      for (let i = 0; i < this.particleCount; i++) {
        this.particles.push({
          x: Math.random() * width,
          y: Math.random() * height,
          vx: (Math.random() - 0.5) * 0.5,
          vy: (Math.random() - 0.5) * 0.5,
          radius: Math.random() * 3 + 1,
          color: Math.random() > 0.5 ? 'rgba(102, 252, 241, 0.6)' : 'rgba(168, 85, 247, 0.6)'
        });
      }
    }

    animate() {
      this.ctx.clearRect(0, 0, this.canvas.width, this.canvas.height);

      // Update and draw particles
      this.particles.forEach(p => {
        // Gravitational attraction to mouse
        if (this.mouse.x !== null && this.mouse.y !== null) {
          const dx = this.mouse.x - p.x;
          const dy = this.mouse.y - p.y;
          const distance = Math.sqrt(dx * dx + dy * dy);

          if (distance < this.mouseAttractionDistance && distance > 0) {
            // Calculate attraction force (stronger when closer)
            const force = (this.mouseAttractionDistance - distance) / this.mouseAttractionDistance;
            const attractionForce = force * this.mouseAttractionStrength;

            // Apply attraction towards mouse
            p.vx += (dx / distance) * attractionForce;
            p.vy += (dy / distance) * attractionForce;

            // Limit velocity to prevent particles from going too fast
            const maxSpeed = 2;
            const speed = Math.sqrt(p.vx * p.vx + p.vy * p.vy);
            if (speed > maxSpeed) {
              p.vx = (p.vx / speed) * maxSpeed;
              p.vy = (p.vy / speed) * maxSpeed;
            }
          }
        }

        // Apply friction to slow down particles
        p.vx *= 0.99;
        p.vy *= 0.99;

        p.x += p.vx;
        p.y += p.vy;

        // Bounce off edges
        const width = this.displayWidth || this.canvas.width;
        const height = this.displayHeight || this.canvas.height;
        if (p.x < 0 || p.x > width) p.vx *= -1;
        if (p.y < 0 || p.y > height) p.vy *= -1;

        // Draw particle
        this.ctx.beginPath();
        this.ctx.arc(p.x, p.y, p.radius, 0, Math.PI * 2);
        this.ctx.fillStyle = p.color;
        this.ctx.fill();
      });

      // Draw connections
      for (let i = 0; i < this.particles.length; i++) {
        for (let j = i + 1; j < this.particles.length; j++) {
          const dx = this.particles[i].x - this.particles[j].x;
          const dy = this.particles[i].y - this.particles[j].y;
          const distance = Math.sqrt(dx * dx + dy * dy);

          if (distance < this.connectionDistance) {
            const opacity = (1 - distance / this.connectionDistance) * 0.3;
            this.ctx.beginPath();
            this.ctx.moveTo(this.particles[i].x, this.particles[i].y);
            this.ctx.lineTo(this.particles[j].x, this.particles[j].y);
            this.ctx.strokeStyle = `rgba(102, 252, 241, ${opacity})`;
            this.ctx.lineWidth = 0.5;
            this.ctx.stroke();
          }
        }
      }

      this.animationId = requestAnimationFrame(() => this.animate());
    }

    destroy() {
      if (this.animationId) {
        cancelAnimationFrame(this.animationId);
      }
      this.canvas.remove();
    }
  }

  // Initialize neural network animation on specific sections
  const sectionsWithAnimation = matchMedia('(min-width: 1100px) and (prefers-reduced-motion: no-preference)').matches && document.documentElement.dataset.theme === 'dark' ? ['skills'] : [];
  sectionsWithAnimation.forEach(sectionId => {
    const section = document.getElementById(sectionId);
    if (section) {
      new NeuralNetworkAnimation(section);
    }
  });

  // Initialize Owl Carousel for Publications
  if (typeof jQuery !== 'undefined' && jQuery.fn.owlCarousel) {
    jQuery('.publications-carousel').owlCarousel({
      items: 1,
      loop: true,
      margin: 20,
      nav: false,
      dots: true,
      autoplay: false,
      autoplayTimeout: 5000,
      autoplayHoverPause: true,
      smartSpeed: 600,
      animateOut: 'fadeOut',
      animateIn: 'fadeIn'
    });

    // Custom navigation buttons
    const pubPrev = document.getElementById('pub-prev');
    const pubNext = document.getElementById('pub-next');
    const carousel = jQuery('.publications-carousel');

    if (pubPrev) {
      pubPrev.addEventListener('click', () => carousel.trigger('prev.owl.carousel'));
    }
    if (pubNext) {
      pubNext.addEventListener('click', () => carousel.trigger('next.owl.carousel'));
    }
  }
});
