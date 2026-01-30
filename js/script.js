document.addEventListener('DOMContentLoaded', () => {
    // --- State ---
    let currentLang = localStorage.getItem('lang') || 'zh';
    let currentTheme = localStorage.getItem('theme') || 'dark'; // Default Web3 style is dark

    // --- Elements ---
    const langBtn = document.getElementById('lang-btn');
    const themeBtn = document.getElementById('theme-btn');
    const html = document.documentElement;
    const mobileMenuBtn = document.getElementById('mobile-menu-btn');
    const navLinks = document.getElementById('nav-links');

    // --- Init ---
    applyTheme(currentTheme);
    applyLang(currentLang);

    // --- Functions ---
    function applyTheme(theme) {
        if (theme === 'dark') {
            html.classList.add('dark');
            html.classList.remove('light');
            themeBtn.innerText = '☀'; 
        } else {
            html.classList.add('light');
            html.classList.remove('dark');
            themeBtn.innerText = '🌙';
        }
        localStorage.setItem('theme', theme);
        currentTheme = theme;
    }

    function applyLang(lang) {
        if (!translations[lang]) return;
        
        const data = translations[lang];
        document.querySelectorAll('[data-i18n]').forEach(el => {
            const key = el.getAttribute('data-i18n');
            if (data[key]) {
                el.innerText = data[key];
            }
        });
        
        langBtn.innerText = lang === 'zh' ? 'EN' : '中';
        localStorage.setItem('lang', lang);
        currentLang = lang;
        
        html.setAttribute('lang', lang);
    }

    // --- Event Listeners ---
    if (themeBtn) {
        themeBtn.addEventListener('click', () => {
            const newTheme = currentTheme === 'dark' ? 'light' : 'dark';
            applyTheme(newTheme);
        });
    }

    if (langBtn) {
        langBtn.addEventListener('click', () => {
            const newLang = currentLang === 'zh' ? 'en' : 'zh';
            applyLang(newLang);
        });
    }

    if (mobileMenuBtn) {
        mobileMenuBtn.addEventListener('click', () => {
            navLinks.classList.toggle('active');
        });
    }

    // --- Scroll Spy & Active Link ---
    const sections = document.querySelectorAll('header[id], section[id]');
    const navItems = document.querySelectorAll('.nav-links a[href^="#"]');

    function highlightNavLink() {
        let current = '';
        const scrollY = window.scrollY;
        
        sections.forEach(section => {
            const sectionTop = section.offsetTop;
            const sectionHeight = section.clientHeight;
            // Offset for fixed header
            if (scrollY >= (sectionTop - 150)) {
                current = section.getAttribute('id');
            }
        });

        // If at the very top, set to first section (usually home)
        if (scrollY < 100) {
            if (navItems.length > 0) {
                 const firstHref = navItems[0].getAttribute('href').substring(1);
                 if (document.getElementById(firstHref)) {
                     current = firstHref;
                 }
            }
        }

        navItems.forEach(link => {
            link.classList.remove('active');
            if (current && link.getAttribute('href') === '#' + current) {
                link.classList.add('active');
            }
        });
    }

    window.addEventListener('scroll', highlightNavLink);
    // Call once to set initial state
    setTimeout(highlightNavLink, 100); 

    // --- Close Mobile Menu on Link Click ---
    navItems.forEach(link => {
        link.addEventListener('click', () => {
            if (navLinks.classList.contains('active')) {
                navLinks.classList.remove('active');
            }
        });
    });
});
