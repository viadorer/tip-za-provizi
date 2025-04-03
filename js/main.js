// TipZaOdměnu.cz - Main JavaScript

document.addEventListener('DOMContentLoaded', function() {
    // Nastavení a inicializace globálních proměnných
    let lastScrollTop = 0;
    const scrollThreshold = 300; // px
    // Mobile navigation toggle
    const burger = document.querySelector('.burger');
    const nav = document.querySelector('.nav-links');
    
    if (burger) {
        burger.addEventListener('click', function() {
            nav.classList.toggle('active');
            // Burger animation
            burger.classList.toggle('toggle');
        });
    }
    
    // Property value calculator
    const propertySlider = document.getElementById('property-value');
    const valueDisplay = document.getElementById('value-display');
    const rewardAmount = document.getElementById('reward-amount');
    
    if (propertySlider) {
        // Initialize with default value
        updateCalculator(propertySlider.value);
        
        // Update on slider change
        propertySlider.addEventListener('input', function() {
            updateCalculator(this.value);
        });
    }
    
    // Function to update calculator values
    function updateCalculator(value) {
        // Format the property value with thousands separator
        valueDisplay.textContent = formatNumber(value) + ' Kč';
        
        // Calculate reward (1% of property value)
        const reward = value * 0.01;
        rewardAmount.textContent = formatNumber(reward) + ' Kč';
    }
    
    // Format number with thousands separator
    function formatNumber(num) {
        return new Intl.NumberFormat('cs-CZ').format(num);
    }
    
    // Smooth scrolling for internal links
    document.querySelectorAll('a[href^="#"]').forEach(anchor => {
        anchor.addEventListener('click', function(e) {
            e.preventDefault();
            
            const targetId = this.getAttribute('href');
            
            if (targetId === '#') return;
            
            const targetElement = document.querySelector(targetId);
            
            if (targetElement) {
                // Close mobile menu if open
                if (nav.classList.contains('active')) {
                    nav.classList.remove('active');
                    burger.classList.remove('toggle');
                }
                
                // Scroll to element
                window.scrollTo({
                    top: targetElement.offsetTop - 80, // Adjust for fixed header
                    behavior: 'smooth'
                });
            }
        });
    });
    
    // Welcome popup (po 3 sekundách pro lepší UX)
    setTimeout(function() {
        const welcomePopup = document.getElementById('welcome-popup');
        if (welcomePopup && !sessionStorage.getItem('welcomePopupShown')) {
            welcomePopup.style.display = 'flex';
            // Nastavit flag v sessionStorage (zmizí po zavření prohlížeče)
            sessionStorage.setItem('welcomePopupShown', 'true');
            
            // Animace pro plynulé zobrazení
            setTimeout(() => {
                welcomePopup.classList.add('active');
            }, 10);
        }
    }, 3000);
    
    // Exit intent popup s vylepšenou logikou
    let exitIntentShown = false;
    
    document.addEventListener('mouseleave', function(e) {
        const now = new Date().getTime();
        const lastShown = parseInt(localStorage.getItem('exitPopupLastShown') || 0);
        const showAgainThreshold = 24 * 60 * 60 * 1000; // 24 hodin
        
        // Zobrazit pouze pokud uživatel byl na stránce alespoň 10 sekund
        const timeOnSite = now - performance.timing.navigationStart;
        
        if (e.clientY < 0 && !exitIntentShown && 
            (now - lastShown > showAgainThreshold) && 
            timeOnSite > 10000) {
            
            const exitPopup = document.getElementById('exit-popup');
            if (exitPopup) {
                exitPopup.style.display = 'flex';
                exitIntentShown = true;
                localStorage.setItem('exitPopupLastShown', now.toString());
                
                // Animace pro plynulé zobrazení
                setTimeout(() => {
                    exitPopup.classList.add('active');
                }, 10);
            }
        }
    });
    
    // Vylepšené zavírání popupů s animací
    document.querySelectorAll('.close-popup, #close-welcome, .popup').forEach(item => {
        item.addEventListener('click', function(e) {
            // Zavřít pouze při kliknutí na popup pozadí nebo zavírací tlačítko
            if (e.target === this || this.classList.contains('close-popup') || this.id === 'close-welcome') {
                const popup = this.closest('.popup');
                // Nejprve animace odchodu
                popup.classList.remove('active');
                popup.classList.add('hiding');
                
                // Poté skrytí
                setTimeout(() => {
                    popup.style.display = 'none';
                    popup.classList.remove('hiding');
                }, 300);
            }
        });
    });
    
    // Zastavení propagace kliknutí pro obsah popupu
    document.querySelectorAll('.popup-content').forEach(content => {
        content.addEventListener('click', function(e) {
            e.stopPropagation();
        });
    });
    
    // Form validation
    const tipForm = document.getElementById('tip-form');
    if (tipForm) {
        tipForm.addEventListener('submit', function(e) {
            e.preventDefault();
            
            // Basic validation
            let isValid = true;
            const requiredFields = tipForm.querySelectorAll('[required]');
            
            requiredFields.forEach(field => {
                if (!field.value.trim()) {
                    isValid = false;
                    field.classList.add('error');
                } else {
                    field.classList.remove('error');
                }
            });
            
            // Email validation
            const emailField = tipForm.querySelector('input[type="email"]');
            if (emailField && emailField.value.trim()) {
                const emailPattern = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
                if (!emailPattern.test(emailField.value.trim())) {
                    isValid = false;
                    emailField.classList.add('error');
                }
            }
            
            // Phone validation
            const phoneFields = tipForm.querySelectorAll('input[type="tel"]');
            phoneFields.forEach(field => {
                if (field.value.trim()) {
                    const phonePattern = /^[+]?[(]?[0-9]{3}[)]?[-\s.]?[0-9]{3}[-\s.]?[0-9]{4,6}$/;
                    if (!phonePattern.test(field.value.trim())) {
                        isValid = false;
                        field.classList.add('error');
                    }
                }
            });
            
            if (isValid) {
                // Show success message or redirect
                alert('Děkujeme za tip! Budeme tě kontaktovat ohledně odměny.');
                tipForm.reset();
                
                // In a real application, you would submit the form via AJAX here
                // and handle the response appropriately
            } else {
                // Show error message
                alert('Prosím vyplň všechna povinná pole správně.');
            }
        });
    }
    
    // Vylepšená animace počítadel statistik
    const stats = document.querySelectorAll('.stat-number');
    const statsSection = document.querySelector('.stats-section');
    
    if (stats.length && statsSection) {
        let animated = false;
        
        // Přidat data-target atributy, pokud nejsou nastaveny
        stats.forEach(stat => {
            if (!stat.getAttribute('data-target')) {
                const rawText = stat.textContent.replace(/[^0-9,.]/g, '');
                const target = parseFloat(rawText.replace(/,/g, ''));
                stat.setAttribute('data-target', target);
                stat.setAttribute('data-unit', stat.textContent.replace(rawText, '').trim());
                stat.textContent = '0' + (stat.getAttribute('data-unit') || '');
            }
        });
        
        // Inicializace IntersectionObserver pro lepší výkon
        const observer = new IntersectionObserver((entries) => {
            entries.forEach(entry => {
                if (entry.isIntersecting && !animated) {
                    animateStats();
                    animated = true;
                    observer.disconnect(); // Přestat sledovat po animaci
                }
            });
        }, {
            threshold: 0.2 // Spustit, když je vidět 20% prvku
        });
        
        observer.observe(statsSection);
        
        function animateStats() {
            stats.forEach(stat => {
                const target = parseFloat(stat.getAttribute('data-target'));
                const unit = stat.getAttribute('data-unit') || '';
                const duration = 2000; // 2 sekundy
                const frameDuration = 1000/60; // 60fps
                const totalFrames = Math.ceil(duration / frameDuration);
                
                // Použití easing funkce pro přirozenější pohyb
                const easeOutQuad = t => t * (2 - t);
                
                let frame = 0;
                const counter = setInterval(() => {
                    frame++;
                    const progress = easeOutQuad(frame / totalFrames);
                    const currentValue = Math.round(target * progress);
                    
                    stat.textContent = formatNumber(currentValue) + unit;
                    
                    if (frame === totalFrames) {
                        clearInterval(counter);
                    }
                }, frameDuration);
            });
        }
    }
    
    // Check if element is in viewport
    function isInViewport(element) {
        const rect = element.getBoundingClientRect();
        return (
            rect.top <= (window.innerHeight || document.documentElement.clientHeight) &&
            rect.bottom >= 0
        );
    }
    
    // Quick tip widget
    const quickTipButton = document.getElementById('quick-tip-button');
    if (quickTipButton) {
        quickTipButton.addEventListener('click', function() {
            const formSection = document.getElementById('formular');
            if (formSection) {
                window.scrollTo({
                    top: formSection.offsetTop - 80,
                    behavior: 'smooth'
                });
                // Focus on first form field after scroll
                setTimeout(() => {
                    const firstInput = document.querySelector('#tip-form input');
                    if (firstInput) firstInput.focus();
                }, 1000);
            }
        });
    }
    
    // Recent rewards widget animation - vylepšení s plynulým přechodem
    const recentRewards = document.querySelectorAll('.recent-reward');
    if (recentRewards.length) {
        let currentReward = 0;
        
        // Show first reward
        if (recentRewards[0]) {
            recentRewards[0].classList.add('active');
        }
        
        // Rotate through rewards every 5 seconds s plynulým přechodem
        setInterval(() => {
            recentRewards[currentReward].classList.add('fade-out');
            
            setTimeout(() => {
                recentRewards[currentReward].classList.remove('active');
                recentRewards[currentReward].classList.remove('fade-out');
                currentReward = (currentReward + 1) % recentRewards.length;
                recentRewards[currentReward].classList.add('active');
                recentRewards[currentReward].classList.add('fade-in');
                
                setTimeout(() => {
                    recentRewards[currentReward].classList.remove('fade-in');
                }, 500);
            }, 500);
        }, 5000);
    }
    
    // Přidání vizuálních vylepšení při scrollování
    window.addEventListener('scroll', function() {
        const currentScrollTop = window.pageYOffset || document.documentElement.scrollTop;
        
        // Sticky navigace s animací
        const nav = document.querySelector('.main-nav');
        if (nav) {
            if (currentScrollTop > 100) {
                nav.classList.add('scrolled');
            } else {
                nav.classList.remove('scrolled');
            }
        }
        
        // Zobrazení/skrytí tlačítka "scroll to top"
        const scrollTopButton = document.getElementById('scroll-top-button');
        if (scrollTopButton) {
            if (currentScrollTop > 300) {
                scrollTopButton.classList.add('visible');
            } else {
                scrollTopButton.classList.remove('visible');
            }
        }
        
        // Animace při scrollování - postupné zobrazování sekcí
        document.querySelectorAll('.animate-on-scroll').forEach(element => {
            if (isInViewport(element)) {
                element.classList.add('animated');
            }
        });
        
        // Paralaxový efekt pro některé prvky
        document.querySelectorAll('.parallax').forEach(element => {
            const speed = element.getAttribute('data-speed') || 0.5;
            const yPos = -(currentScrollTop * speed);
            element.style.transform = `translateY(${yPos}px)`;
        });
        
        lastScrollTop = currentScrollTop;
    });
    
    // Vytvoření tlačítka "scroll to top" pokud neexistuje
    if (!document.getElementById('scroll-top-button')) {
        const scrollButton = document.createElement('button');
        scrollButton.id = 'scroll-top-button';
        scrollButton.innerHTML = '<i class="fas fa-arrow-up"></i>';
        scrollButton.addEventListener('click', () => {
            window.scrollTo({ top: 0, behavior: 'smooth' });
        });
        document.body.appendChild(scrollButton);
    }
    
    // Inicializace tříd pro animace při scrollování
    document.querySelectorAll('.step, .story-card, .stat, .contact-method').forEach(element => {
        element.classList.add('animate-on-scroll');
    });
});

// Inicializace při načtení stránky
window.addEventListener('load', function() {
    // Přidání třídy indikující dokončené načtení
    document.body.classList.add('loaded');
    
    // Postupné zobrazení prvků na obrazovce
    const elements = document.querySelectorAll('.hero-content > *, .hero-image');
    elements.forEach((element, index) => {
        setTimeout(() => {
            element.classList.add('visible');
        }, 100 * (index + 1));
    });
});
