/**
 * ============================================
 * 🏛️ موقع المستشار القانوني [اللقب واسم المحامي]
 * Main JavaScript File
 * ============================================
 */

(function () {
    'use strict';

    // ========================================
    // ⚙️ Configuration
    // ========================================
    const CONFIG = {
        whatsappNumber: '201007929693',
        preloaderDelay: 800,
        scrollThreshold: 50,
        scrollTopThreshold: 400,
        particleCountDesktop: 30,
        particleCountMobile: 15,
        typingTexts: [
            'مستشار قانوني ومحامي بالنقض',
            'خبرة قانونية استثنائية',
            'دقة في صياغة العقود وتأسيس الشركات',
            'حماية حقوقك هي غايتنا الأولى'
        ],
        typingSpeed: 80,
        deletingSpeed: 30,
        typingPauseDelay: 2000,
        typingNextDelay: 300
    };

    // ========================================
    // 🛠️ Utility Functions
    // ========================================

    /** Throttle function to limit execution rate */
    function throttle(func, limit) {
        let inThrottle;
        return function (...args) {
            if (!inThrottle) {
                func.apply(this, args);
                inThrottle = true;
                setTimeout(() => (inThrottle = false), limit);
            }
        };
    }

    /** Safely query a DOM element */
    function $(selector) {
        return document.querySelector(selector);
    }

    /** Safely query all DOM elements */
    function $$(selector) {
        return document.querySelectorAll(selector);
    }

    /** Check if device supports hover (not touch-only) */
    function isHoverDevice() {
        return window.matchMedia('(hover: hover) and (pointer: fine)').matches;
    }

    /** Check if user prefers reduced motion */
    function prefersReducedMotion() {
        return window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    }

    // ========================================
    // 🖱️ Custom Cursor (Desktop Only)
    // ========================================
    function initCustomCursor() {
        if (!isHoverDevice()) return;

        const dot = $('.cursor-dot');
        const outline = $('.cursor-outline');
        if (!dot || !outline) return;

        window.addEventListener('mousemove', function (e) {
            try {
                const posX = e.clientX;
                const posY = e.clientY;

                dot.style.left = posX + 'px';
                dot.style.top = posY + 'px';

                outline.animate(
                    { left: posX + 'px', top: posY + 'px' },
                    { duration: 150, fill: 'forwards' }
                );
            } catch (err) {
                // Silently fail if animation not supported
            }
        });

        // Hover effect on interactive elements
        const clickables = $$('a, button, input, textarea, select, .service-card, .news-card, .feature-box, .testimonial-card, .contact-info-card, .faq-accordion .accordion-button');
        clickables.forEach(function (el) {
            el.addEventListener('mouseenter', function () {
                document.body.classList.add('cursor-hover');
            });
            el.addEventListener('mouseleave', function () {
                document.body.classList.remove('cursor-hover');
            });
        });
    }

    // ========================================
    // 📊 Scroll Progress Bar
    // ========================================
    function initScrollProgress() {
        const progressBar = $('#scrollProgress');
        if (!progressBar) return;

        var updateProgress = throttle(function () {
            var winScroll = document.documentElement.scrollTop || document.body.scrollTop;
            var height = document.documentElement.scrollHeight - document.documentElement.clientHeight;
            if (height > 0) {
                progressBar.style.width = ((winScroll / height) * 100) + '%';
            }
        }, 16);

        window.addEventListener('scroll', updateProgress, { passive: true });
    }

    // ========================================
    // ⏳ Preloader
    // ========================================
    function initPreloader() {
        var preloader = $('#preloader');
        if (!preloader) return;

        window.addEventListener('load', function () {
            setTimeout(function () {
                preloader.classList.add('hidden');
                setTimeout(function () {
                    preloader.remove();
                }, 600);
            }, CONFIG.preloaderDelay);
        });
    }

    // ========================================
    // 🎬 AOS (Animate on Scroll)
    // ========================================
    function initAOS() {
        window.addEventListener('load', function () {
            if (typeof AOS !== 'undefined') {
                AOS.init({
                    duration: prefersReducedMotion() ? 0 : 900,
                    once: true,
                    easing: 'ease-out-cubic',
                    offset: 50,
                    disable: prefersReducedMotion()
                });
            }
        });
    }

    // ========================================
    // ✨ Particles
    // ========================================
    function initParticles() {
        if (prefersReducedMotion()) return;

        var container = $('#particles');
        if (!container) return;

        var count = window.innerWidth < 768 ? CONFIG.particleCountMobile : CONFIG.particleCountDesktop;
        var fragment = document.createDocumentFragment();

        for (var i = 0; i < count; i++) {
            var p = document.createElement('div');
            p.className = 'particle';
            p.setAttribute('aria-hidden', 'true');
            p.style.left = (Math.random() * 100) + '%';
            p.style.animationDelay = (Math.random() * 8) + 's';
            p.style.animationDuration = (6 + Math.random() * 6) + 's';
            var size = (2 + Math.random() * 3) + 'px';
            p.style.width = size;
            p.style.height = size;
            fragment.appendChild(p);
        }
        container.appendChild(fragment);
    }

    // ========================================
    // 📌 Navbar Scroll Effect
    // ========================================
    function initNavbar() {
        var navbar = $('#mainNavbar');
        var toggler = $('.navbar-toggler');
        var collapseMenu = $('#navbarNav');
        if (!navbar) return;

        // Scroll effect
        var handleScroll = throttle(function () {
            navbar.classList.toggle('scrolled', window.scrollY > CONFIG.scrollThreshold);
        }, 100);
        window.addEventListener('scroll', handleScroll, { passive: true });

        // Close menu on outside click
        document.addEventListener('click', function (event) {
            if (collapseMenu && toggler) {
                var isClickInside = navbar.contains(event.target);
                if (!isClickInside && collapseMenu.classList.contains('show')) {
                    toggler.click();
                }
            }
        });
    }

    // ========================================
    // 🔗 Smooth Scroll & Close Menu
    // ========================================
    function initSmoothScroll() {
        var toggler = $('.navbar-toggler');

        $$('a[href^="#"]').forEach(function (link) {
            link.addEventListener('click', function (e) {
                var targetId = this.getAttribute('href').substring(1);
                if (!targetId) return;

                // Skip for social links
                if (this.classList.contains('social-link')) return;

                e.preventDefault();
                var target = document.getElementById(targetId);
                if (!target) return;

                target.scrollIntoView({ behavior: 'smooth', block: 'start' });

                // Close mobile menu
                if (toggler && !toggler.classList.contains('collapsed')) {
                    toggler.click();
                }
            });
        });
    }

    // ========================================
    // 👁️ Scroll Spy
    // ========================================
    function initScrollSpy() {
        var navbarLinks = $$('.navbar .nav-link');
        var allSections = $$('header[id], section[id]');
        if (!navbarLinks.length) return;

        var navSectionIds = Array.from(navbarLinks).map(function (link) {
            return link.getAttribute('href').substring(1);
        });
        var navHeight = ($('#mainNavbar') || {}).offsetHeight || 76;

        function updateActiveLink() {
            var scrollPos = window.scrollY;
            var windowHeight = window.innerHeight;
            var documentHeight = document.documentElement.scrollHeight;

            // At bottom of page
            if (scrollPos + windowHeight >= documentHeight - 50) {
                navbarLinks.forEach(function (link) { link.classList.remove('active'); });
                if (navbarLinks.length > 0) {
                    navbarLinks[navbarLinks.length - 1].classList.add('active');
                }
                return;
            }

            var currentSection = '';
            for (var i = allSections.length - 1; i >= 0; i--) {
                var section = allSections[i];
                var sectionId = section.getAttribute('id');
                if (navSectionIds.indexOf(sectionId) === -1) continue;

                var rect = section.getBoundingClientRect();
                if (rect.top <= navHeight + 100) {
                    currentSection = sectionId;
                    break;
                }
            }

            if (!currentSection) currentSection = 'home';

            navbarLinks.forEach(function (link) {
                link.classList.remove('active');
                if (link.getAttribute('href') === '#' + currentSection) {
                    link.classList.add('active');
                }
            });
        }

        window.addEventListener('scroll', throttle(updateActiveLink, 100), { passive: true });
        updateActiveLink();
    }

    // ========================================
    // 🔢 Counter Animation
    // ========================================
    function initCounters() {
        var statsEl = $('#stats');
        if (!statsEl) return;

        function animateCounters() {
            $$('.stat-number').forEach(function (counter) {
                if (counter.dataset.animated) return;
                var target = parseInt(counter.dataset.target, 10);
                var duration = 2000;
                var step = target / (duration / 16);
                var current = 0;

                function update() {
                    current += step;
                    if (current < target) {
                        counter.textContent = Math.floor(current) + '+';
                        requestAnimationFrame(update);
                    } else {
                        counter.textContent = target === 100 ? target + '%' : '+' + target;
                        counter.dataset.animated = 'true';
                    }
                }
                requestAnimationFrame(update);
            });
        }

        new IntersectionObserver(function (entries, obs) {
            entries.forEach(function (entry) {
                if (entry.isIntersecting) {
                    animateCounters();
                    obs.unobserve(entry.target);
                }
            });
        }, { threshold: 0.3 }).observe(statsEl);
    }

    // ========================================
    // ⌨️ Typing Effect
    // ========================================
    function initTypingEffect() {
        if (prefersReducedMotion()) {
            var el = $('#typingText');
            if (el) el.textContent = CONFIG.typingTexts[0];
            return;
        }

        var el = $('#typingText');
        if (!el) return;

        var textIdx = 0, charIdx = 0, deleting = false;

        function type() {
            var txt = CONFIG.typingTexts[textIdx];
            if (deleting) {
                charIdx--;
            } else {
                charIdx++;
            }
            el.textContent = txt.substring(0, charIdx);

            var speed = deleting ? CONFIG.deletingSpeed : CONFIG.typingSpeed;

            if (!deleting && charIdx === txt.length) {
                speed = CONFIG.typingPauseDelay;
                deleting = true;
            } else if (deleting && charIdx === 0) {
                deleting = false;
                textIdx = (textIdx + 1) % CONFIG.typingTexts.length;
                speed = CONFIG.typingNextDelay;
            }
            setTimeout(type, speed);
        }
        setTimeout(type, 1500);
    }

    // ========================================
    // ⬆️ Scroll to Top
    // ========================================
    function initScrollTop() {
        var btn = $('#scrollTopBtn');
        if (!btn) return;

        var handleVisibility = throttle(function () {
            btn.classList.toggle('visible', window.scrollY > CONFIG.scrollTopThreshold);
        }, 100);

        window.addEventListener('scroll', handleVisibility, { passive: true });

        btn.addEventListener('click', function () {
            window.scrollTo({ top: 0, behavior: 'smooth' });
        });
    }

    // ========================================
    // 📝 Form Validation & WhatsApp
    // ========================================
    function initContactForm() {
        var form = $('#contactForm');
        if (!form) return;

        form.addEventListener('submit', function (e) {
            e.preventDefault();
            e.stopPropagation();

            // Validate
            if (!this.checkValidity()) {
                this.classList.add('was-validated');

                var inputs = this.querySelectorAll('input[required], textarea[required]');
                inputs.forEach(function (input) {
                    if (!input.checkValidity()) {
                        input.classList.add('is-invalid');
                    } else {
                        input.classList.remove('is-invalid');
                    }
                });

                // Remove invalid on input
                inputs.forEach(function (input) {
                    input.addEventListener('input', function () {
                        if (this.checkValidity()) {
                            this.classList.remove('is-invalid');
                        }
                    }, { once: false });
                });

                return;
            }

            // Build WhatsApp message
            var name = ($('#name') || {}).value || '';
            var phone = ($('#phone') || {}).value || '';
            var email = ($('#email') || {}).value || '';
            var message = ($('#message') || {}).value || '';

            var msg = 'مرحباً معالي المستشار [اللقب واسم المحامي] أنا ' + name + '\n' +
                'رقم الهاتف: ' + phone + '\n';
            if (email) {
                msg += 'البريد الإلكتروني: ' + email + '\n';
            }
            msg += '\nتفاصيل الاستشارة:\n' + message;

            // Open WhatsApp
            window.open(
                'https://wa.me/' + CONFIG.whatsappNumber + '?text=' + encodeURIComponent(msg),
                '_blank'
            );

            // Show success toast
            showSuccessToast();

            // Reset form
            this.reset();
            this.classList.remove('was-validated');
            this.querySelectorAll('.is-invalid').forEach(function (el) {
                el.classList.remove('is-invalid');
            });
        });

        // Validate on paste too
        $$('#contactForm input, #contactForm textarea').forEach(function (input) {
            input.addEventListener('paste', function () {
                var _this = this;
                setTimeout(function () {
                    if (_this.checkValidity()) {
                        _this.classList.remove('is-invalid');
                    }
                }, 100);
            });
        });
    }

    function showSuccessToast() {
        var toast = $('.form-success-toast');
        if (!toast) return;
        toast.classList.add('show');
        setTimeout(function () {
            toast.classList.remove('show');
        }, 3000);
    }

    // ========================================
    // 🚀 Initialize Everything
    // ========================================
    function init() {
        initPreloader();
        initAOS();
        initCustomCursor();
        initScrollProgress();
        initParticles();
        initNavbar();
        initSmoothScroll();
        initScrollSpy();
        initCounters();
        initTypingEffect();
        initScrollTop();
        initContactForm();
    }

    // Run when DOM is ready
    if (document.readyState === 'loading') {
        document.addEventListener('DOMContentLoaded', init);
    } else {
        init();
    }

})();
