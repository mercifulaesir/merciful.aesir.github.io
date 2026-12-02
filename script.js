/* ===========================
   SIDEBAR MENU
   =========================== */

const menuToggle = document.querySelector('.menu-toggle');
const sidebar = document.querySelector('.sidebar');
const sidebarOverlay = document.querySelector('.sidebar-overlay');
const closeMenu = document.querySelector('.close-menu');
const menuLinks = document.querySelectorAll('.menu-links a');

// Open menu
menuToggle.addEventListener('click', () => {
    sidebar.classList.add('active');
    sidebarOverlay.classList.add('active');
    menuToggle.classList.add('active');
    document.body.style.overflow = 'hidden'; // Prevent scrolling when menu open
});

// Close menu function
function closeSidebar() {
    sidebar.classList.remove('active');
    sidebarOverlay.classList.remove('active');
    menuToggle.classList.remove('active');
    document.body.style.overflow = ''; // Re-enable scrolling
}

// Close menu when clicking X button
closeMenu.addEventListener('click', closeSidebar);

// Close menu when clicking overlay
sidebarOverlay.addEventListener('click', closeSidebar);

// Close menu when clicking a link
menuLinks.forEach(link => {
    link.addEventListener('click', closeSidebar);
});

// Close menu with Escape key
document.addEventListener('keydown', (e) => {
    if (e.key === 'Escape' && sidebar.classList.contains('active')) {
        closeSidebar();
    }
});


/* ===========================
   LANGUAGE SWITCHING
   =========================== */

const langSelect = document.querySelector('.lang-select');
const translatedElements = document.querySelectorAll('[data-en]');
let currentLang = 'en';

// Detect browser language on first visit
function detectBrowserLanguage() {
    const browserLang = navigator.language || navigator.userLanguage;
    
    if (browserLang.startsWith('es')) {
        currentLang = 'es';
        switchLanguage('es');
    }
}

// Function to switch language
function switchLanguage(lang) {
    currentLang = lang;
    
    // Update all translated elements
    translatedElements.forEach(element => {
        const translation = element.getAttribute(`data-${lang}`);
        if (translation) {
            element.textContent = translation;
        }
    });
    
    // Update dropdown selection
    langSelect.value = lang;
    
    // Save preference
    localStorage.setItem('preferredLang', lang);
}

// Language selector change event
langSelect.addEventListener('change', (e) => {
    switchLanguage(e.target.value);
});

// Load saved language or auto-detect
function loadSavedLanguage() {
    const savedLang = localStorage.getItem('preferredLang');
    
    if (savedLang) {
        switchLanguage(savedLang);
    } else {
        detectBrowserLanguage();
    }
}

loadSavedLanguage();


/* ===========================
   DOWNLOAD BUTTON FUNCTIONALITY
   =========================== */

const downloadButtons = document.querySelectorAll('.download-btn');

downloadButtons.forEach(button => {
    button.addEventListener('click', (e) => {
        const botCard = e.target.closest('.bot-card');
        const botName = botCard.querySelector('h3').textContent;
        const botImage = botCard.querySelector('.bot-image img');
        const imageSrc = botImage.getAttribute('src');
        
        const link = document.createElement('a');
        link.href = imageSrc;
        link.download = `${botName}.png`;
        document.body.appendChild(link);
        link.click();
        document.body.removeChild(link);
        
        showDownloadMessage(botName);
    });
});

function showDownloadMessage(botName) {
    const message = document.createElement('div');
    message.className = 'download-message';
    message.textContent = currentLang === 'en' 
        ? `Downloading ${botName}...` 
        : `Descargando ${botName}...`;
    
    document.body.appendChild(message);
    
    setTimeout(() => {
        message.classList.add('fade-out');
        setTimeout(() => {
            document.body.removeChild(message);
        }, 300);
    }, 3000);
}


/* ===========================
   SCROLL ANIMATIONS
   =========================== */

const observerOptions = {
    threshold: 0.1,
    rootMargin: '0px 0px -50px 0px'
};

const observer = new IntersectionObserver((entries) => {
    entries.forEach(entry => {
        if (entry.isIntersecting) {
            entry.target.classList.add('fade-in-up');
            observer.unobserve(entry.target);
        }
    });
}, observerOptions);

const animatedElements = document.querySelectorAll('.bot-card, .universe-card');
animatedElements.forEach(element => {
    observer.observe(element);
});


/* ===========================
   SMOOTH SCROLLING
   =========================== */

document.querySelectorAll('a[href^="#"]').forEach(anchor => {
    anchor.addEventListener('click', function(e) {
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
