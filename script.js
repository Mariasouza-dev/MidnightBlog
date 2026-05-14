document.addEventListener('DOMContentLoaded', () => {
    // 1. Core Elements
    const splashScreen = document.getElementById('splashScreen');
    const authOverlay = document.getElementById('authOverlay');
    const interestsOverlay = document.getElementById('interestsOverlay');
    
    const loginForm = document.getElementById('loginForm');
    const registerForm = document.getElementById('registerForm');
    const loginBtn = document.getElementById('loginBtn');
    const registerBtn = document.getElementById('registerBtn');
    const toRegister = document.getElementById('toRegister');
    const toLogin = document.getElementById('toLogin');
    
    const finishInterestsBtn = document.getElementById('finishInterestsBtn');
    const interestsGrid = document.getElementById('interestsGrid');
    
    const tabs = document.querySelectorAll('.tab');
    const navItems = document.querySelectorAll('.nav-item');
    
    // 2. Theme Management
    const loadTheme = () => {
        const savedTheme = localStorage.getItem('theme');
        if (savedTheme === 'light') {
            document.body.classList.add('light-theme');
        }
    };
    loadTheme();

    // 3. Splash Flow (Manual Transition)
    const proceedBtn = document.getElementById('proceedBtn');
    
    if (splashLogo) {
        const isLightMode = document.body.classList.contains('light-theme');
        splashLogo.src = isLightMode ? 'logo-light.png' : 'logo.png';
    }

    if (proceedBtn && splashScreen) {
        proceedBtn.addEventListener('click', () => {
            splashScreen.style.opacity = '0';
            setTimeout(() => {
                splashScreen.classList.add('hidden');
                authOverlay.classList.remove('hidden');
            }, 600);
        });
    }

    if (toRegister) {
        toRegister.addEventListener('click', () => {
            loginForm.classList.add('hidden');
            registerForm.classList.remove('hidden');
        });
    }

    if (toLogin) {
        toLogin.addEventListener('click', () => {
            registerForm.classList.add('hidden');
            loginForm.classList.remove('hidden');
        });
    }

    const showInterests = () => {
        authOverlay.classList.add('hidden');
        interestsOverlay.classList.remove('hidden');
    };

    const completeOnboarding = () => {
        interestsOverlay.classList.add('hidden');
    };

    if (loginBtn) loginBtn.addEventListener('click', showInterests);
    if (registerBtn) registerBtn.addEventListener('click', showInterests);
    if (finishInterestsBtn) finishInterestsBtn.addEventListener('click', completeOnboarding);

    // 4. Interests Selection
    const selectedInterests = new Set();
    if (interestsGrid) {
        const chips = interestsGrid.querySelectorAll('.interest-chip');
        chips.forEach(chip => {
            chip.addEventListener('click', () => {
                const interest = chip.getAttribute('data-interest');
                if (selectedInterests.has(interest)) {
                    selectedInterests.delete(interest);
                    chip.classList.remove('selected');
                } else {
                    selectedInterests.add(interest);
                    chip.classList.add('selected');
                }
            });
        });
    }

    // 5. Tab Navigation & Filtering
    tabs.forEach(tab => {
        tab.addEventListener('click', () => {
            const filter = tab.getAttribute('data-filter');
            
            // Update Active State
            tabs.forEach(t => t.classList.remove('active'));
            tab.classList.add('active');
            
            // Scroll tab into view
            tab.scrollIntoView({ behavior: 'smooth', inline: 'center', block: 'nearest' });
            
            // Filter Pins
            const pins = document.querySelectorAll('.pin, .diary-post, .music-pin');
            const feed = document.getElementById('mainFeed');
            
            if (feed) feed.style.opacity = '0.5';
            
            setTimeout(() => {
                pins.forEach(pin => {
                    const category = pin.getAttribute('data-category');
                    if (filter === 'all' || category === filter) {
                        pin.style.display = 'block';
                    } else {
                        pin.style.display = 'none';
                    }
                });
                if (feed) feed.style.opacity = '1';
            }, 300);
        });
    });

    // 6. Bottom Navigation
    navItems.forEach(item => {
        item.addEventListener('click', (e) => {
            if (item.classList.contains('plus-item')) return;
            e.preventDefault();
            navItems.forEach(n => n.classList.remove('active'));
            item.classList.add('active');
            item.style.transform = 'scale(0.9)';
            setTimeout(() => item.style.transform = 'scale(1)', 100);
        });
    });

    // 7. Clock Updates
    const updateClock = () => {
        const now = new Date();
        const hours = String(now.getHours()).padStart(2, '0');
        const minutes = String(now.getMinutes()).padStart(2, '0');
        const timeElement = document.querySelector('.time');
        if (timeElement) timeElement.textContent = `${hours}:${minutes}`;
    };
    setInterval(updateClock, 1000);
    updateClock();

    // 8. Social Interaction Simulations
    document.addEventListener('click', (e) => {
        const btn = e.target.closest('.pin-action, .stat, .action, .heart-icon');
        if (btn) {
            btn.classList.toggle('active');
            btn.style.transform = 'scale(1.2)';
            setTimeout(() => btn.style.transform = 'scale(1)', 150);
        }
    });

    // Initialize Icons
    if (window.lucide) {
        lucide.createIcons();
    }
});
