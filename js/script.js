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
});
