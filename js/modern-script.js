// Modern JavaScript pro TipZaOdmenu.cz

document.addEventListener('DOMContentLoaded', function() {
    // Mobilní navigace
    const mobileMenuBtn = document.querySelector('.mobile-menu-btn');
    const mobileMenu = document.querySelector('.mobile-menu');
    
    if (mobileMenuBtn && mobileMenu) {
        mobileMenuBtn.addEventListener('click', function() {
            mobileMenu.classList.toggle('active');
            document.body.classList.toggle('menu-open');
            this.classList.toggle('active');
        });
    }
    
    // Plynulé scrollování na odkazy
    document.querySelectorAll('a[href^="#"]').forEach(anchor => {
        anchor.addEventListener('click', function (e) {
            e.preventDefault();
            
            const targetId = this.getAttribute('href');
            if (targetId === "#") return;
            
            const targetElement = document.querySelector(targetId);
            if (targetElement) {
                // Zavřít mobilní menu pokud je otevřené
                if (mobileMenu && mobileMenu.classList.contains('active')) {
                    mobileMenu.classList.remove('active');
                    document.body.classList.remove('menu-open');
                    if (mobileMenuBtn) mobileMenuBtn.classList.remove('active');
                }
                
                window.scrollTo({
                    top: targetElement.offsetTop - 80,
                    behavior: 'smooth'
                });
            }
        });
    });
    
    // FAQ funkce otevírání/zavírání
    const faqItems = document.querySelectorAll('.faq-item');
    
    faqItems.forEach(item => {
        const question = item.querySelector('.faq-question');
        if (question) {
            question.addEventListener('click', () => {
                // Zavřít ostatní otevřené FAQ položky
                faqItems.forEach(otherItem => {
                    if (otherItem !== item && otherItem.classList.contains('active')) {
                        otherItem.classList.remove('active');
                    }
                });
                
                // Otevřít/zavřít kliknutou položku
                item.classList.toggle('active');
            });
        }
    });
    
    // Animované počítadlo v sekci úspěchů
    function animateCounter(element, target, duration) {
        const start = 0;
        const increment = Math.ceil(target / (duration / 16)); // 16ms is roughly 60fps
        let current = start;
        
        const timer = setInterval(() => {
            current += increment;
            if (current >= target) {
                clearInterval(timer);
                element.textContent = target.toLocaleString();
            } else {
                element.textContent = current.toLocaleString();
            }
        }, 16);
    }
    
    // Spuštění animace počítadla když je element v pohledu
    function isElementInViewport(el) {
        const rect = el.getBoundingClientRect();
        return (
            rect.top >= 0 &&
            rect.left >= 0 &&
            rect.bottom <= (window.innerHeight || document.documentElement.clientHeight) &&
            rect.right <= (window.innerWidth || document.documentElement.clientWidth)
        );
    }
    
    const statsSection = document.querySelector('.stats-section');
    if (statsSection) {
        const counters = statsSection.querySelectorAll('.stat-number');
        let animated = false;
        
        function checkIfInView() {
            if (!animated && isElementInViewport(statsSection)) {
                counters.forEach(counter => {
                    const target = parseInt(counter.getAttribute('data-count'), 10);
                    animateCounter(counter, target, 2000);
                });
                animated = true;
            }
        }
        
        // Zkontrolovat při načtení a scrollování
        window.addEventListener('load', checkIfInView);
        window.addEventListener('scroll', checkIfInView);
    }
    
    // Ovládání formuláře pro tip
    const tipFormBtn = document.getElementById('quick-tip-button');
    const tipFormSection = document.getElementById('form-section');
    
    if (tipFormBtn && tipFormSection) {
        tipFormBtn.addEventListener('click', function() {
            tipFormSection.scrollIntoView({ behavior: 'smooth' });
            
            // Zvýraznit formulář
            tipFormSection.classList.add('highlight');
            setTimeout(() => {
                tipFormSection.classList.remove('highlight');
            }, 1500);
        });
    }
    
    // Validace formuláře
    const tipForm = document.getElementById('tip-form');
    
    if (tipForm) {
        tipForm.addEventListener('submit', function(e) {
            e.preventDefault();
            
            let isValid = true;
            const requiredFields = tipForm.querySelectorAll('[required]');
            
            requiredFields.forEach(field => {
                if (!field.value.trim()) {
                    isValid = false;
                    field.classList.add('error');
                    
                    // Přidat chybovou zprávu
                    let errorMsg = field.parentNode.querySelector('.error-message');
                    if (!errorMsg) {
                        errorMsg = document.createElement('div');
                        errorMsg.className = 'error-message';
                        errorMsg.textContent = 'Toto pole je povinné';
                        field.parentNode.appendChild(errorMsg);
                    }
                } else {
                    field.classList.remove('error');
                    const errorMsg = field.parentNode.querySelector('.error-message');
                    if (errorMsg) {
                        errorMsg.remove();
                    }
                }
            });
            
            if (isValid) {
                // Zde by probíhalo odesílání formuláře na server
                const successMsg = document.createElement('div');
                successMsg.className = 'success-message';
                successMsg.textContent = 'Děkujeme za Váš tip! Budeme Vás kontaktovat.';
                
                tipForm.innerHTML = '';
                tipForm.appendChild(successMsg);
                
                // Resetovat formulář po 5 sekundách
                setTimeout(() => {
                    location.reload();
                }, 5000);
            }
        });
        
        // Odstranit chybovou třídu při zadávání do pole
        tipForm.querySelectorAll('input, textarea').forEach(field => {
            field.addEventListener('input', function() {
                if (this.value.trim()) {
                    this.classList.remove('error');
                    const errorMsg = this.parentNode.querySelector('.error-message');
                    if (errorMsg) {
                        errorMsg.remove();
                    }
                }
            });
        });
    }
    
    // Efekt parallax pro hero sekci
    const heroSection = document.querySelector('.hero-section');
    if (heroSection) {
        window.addEventListener('scroll', function() {
            const scrollPosition = window.scrollY;
            if (scrollPosition < window.innerHeight) {
                heroSection.style.backgroundPositionY = `${scrollPosition * 0.5}px`;
            }
        });
    }
});
