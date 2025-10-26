document.addEventListener('DOMContentLoaded', () => {
    const darkModeToggle = document.getElementById('darkModeToggle');
    const body = document.body;
    const currentYear = document.getElementById('currentYear');
    const icon = darkModeToggle.querySelector('i');

    const THEME_KEY = 'amalia_dark_mode';

    function enableDarkMode() {
        body.classList.add('dark-mode');
        icon.classList.replace('fa-moon', 'fa-sun');
        localStorage.setItem(THEME_KEY, 'enabled');
    }

    function disableDarkMode() {
        body.classList.remove('dark-mode');
        icon.classList.replace('fa-sun', 'fa-moon');
        localStorage.setItem(THEME_KEY, 'disabled');
    }

    currentYear.textContent = new Date().getFullYear();

    if (localStorage.getItem(THEME_KEY) === 'enabled') {
        enableDarkMode();
    } 

    darkModeToggle.addEventListener('click', () => {
        if (body.classList.contains('dark-mode')) {
            disableDarkMode();
        } else {
            enableDarkMode();
        }
    });

    const contactForm = document.getElementById('contactForm');
    if (contactForm) {
        contactForm.addEventListener('submit', function(e) {
            e.preventDefault();
            
            const message = document.getElementById('message').value;
            if (message.length < 10) {
                alert('Mesej anda mesti mengandungi sekurang-kurangnya 10 aksara.');
                return;
            }

            alert('Mesej anda telah dihantar! (Fungsi sebenar memerlukan backend)');
            
            contactForm.reset();
        });
    }
});
