/* ===========================
   LANGUAGE SWITCHING SYSTEM
   =========================== */

// Get all language buttons
const langButtons = document.querySelectorAll('.lang-btn');

// Get all elements that have translations (data-en and data-es attributes)
const translatedElements = document.querySelectorAll('[data-en]');

// Store current language (default is English)
let currentLang = 'en';

// Detect browser language on first visit
function detectBrowserLanguage() {
    const browserLang = navigator.language || navigator.userLanguage; // Gets browser language
    
    // If browser is set to Spanish, switch to Spanish
    if (browserLang.startsWith('es')) {
        currentLang = 'es';
        switchLanguage('es');
    }
}

// Function to switch language
function switchLanguage(lang) {
    currentLang = lang;
    
    // Loop through all translated elements
    translatedElements.forEach(element => {
        // Get the translation from the data attribute
        const translation = element.getAttribute(`data-${lang}`);
        
        // If translation exists, update the text
        if (translation) {
            element.textContent = translation;
        }
    });
    
    // Update active button styling
    langButtons.forEach(btn => {
        if (btn.getAttribute('data-lang') === lang) {
            btn.classList.add('active'); // Add active class
        } else {
            btn.classList.remove('active'); // Remove active class
        }
    });
    
    // Save preference to browser storage
    localStorage.setItem('preferredLang', lang);
}

// Add click event to each language button
langButtons.forEach(button => {
    button.addEventListener('click', () => {
        const lang = button.getAttribute('data-lang'); // Get language code from button
        switchLanguage(lang);
    });
});

// Check if user has a saved language preference
function loadSavedLanguage() {
    const savedLang = localStorage.getItem('preferredLang');
    
    if (savedLang) {
        switchLanguage(savedLang); // Use saved preference
    } else {
        detectBrowserLanguage(); // Otherwise detect browser language
    }
}

// Run when page loads
loadSavedLanguage();


/* ===========================
   DOWNLOAD BUTTON FUNCTIONALITY
   =========================== */

// Get all download buttons
const downloadButtons = document.querySelectorAll('.download-btn');

downloadButtons.forEach(button => {
    button.addEventListener('click', (e) => {
        // Find the parent bot card
        const botCard = e.target.closest('.bot-card');
        
        // Get the bot name from the h3 title
        const botName = botCard.querySelector('h3').textContent;
        
        // Get the image element
        const botImage = botCard.querySelector('.bot-image img');
        const imageSrc = botImage.getAttribute('src');
        
        // Create a temporary link to download the image
        const link = document.createElement('a');
        link.href = imageSrc;
        link.download = `${botName}.png`; // Sets download filename
        document.body.appendChild(link);
        link.click(); // Triggers download
        document.body.removeChild(link); // Clean up
        
        // Optional: Show feedback message
        showDownloadMessage(botName);
    });
});

// Function to show download confirmation
function showDownloadMessage(botName) {
    // Create message element
    const message = document.createElement('div');
    message.className = 'download-message';
    message.textContent = currentLang === 'en' 
        ? `Downloading ${botName}...` 
        : `Descargando ${botName}...`;
    
    // Add to page
    document.body.appendChild(message);
    
    // Remove after 3 seconds
    setTimeout(() => {
        message.classList.add('fade-out');
        setTimeout(() => {
            document.body.removeChild(message);
        }, 300);
    }, 3000);
}


/* ===========================
   SMOOTH SCROLL ANIMATIONS
   =========================== */

// Observe elements and add animation when they appear
const observerOptions = {
    threshold: 0.1, // Trigger when 10% of element is visible
    rootMargin: '0px 0px -50px 0px' // Trigger slightly before element enters view
};

const observer = new IntersectionObserver((entries) => {
    entries.forEach(entry => {
        if (entry.isIntersecting) {
            entry.target.classList.add('fade-in-up'); // Add animation class
            observer.unobserve(entry.target); // Stop observing once animated
        }
    });
}, observerOptions);

// Observe all bot cards and universe cards
const animatedElements = document.querySelectorAll('.bot-card, .universe-card');
animatedElements.forEach(element => {
    observer.observe(element);
});


/* ===========================
   HELPER FUNCTIONS
   =========================== */

// Add smooth scrolling to anchor links (if you add navigation later)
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
