(() => {
    'use strict';

    // CONFIGURAÇÃO CENTRAL: Substitua pelo WhatsApp oficial do Antonio (DDI + DDD + Número)
    const WHATSAPP_NUMBER = '553898013122';

    document.documentElement.classList.add('js-enabled');

    document.addEventListener('DOMContentLoaded', () => {
        const header = document.getElementById('site-header');
        const whatsappFloat = document.getElementById('whatsapp-float');
        const menuToggle = document.getElementById('menu-toggle');
        const mobileDrawer = document.getElementById('mobile-drawer');
        const navLinks = document.querySelectorAll('.nav-links a');
        const sections = document.querySelectorAll('main section[id]');
        const prefersReducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;

        // ------------------------------------------------------------------
        // 1. Header Scroll State & Botão Flutuante WhatsApp
        // ------------------------------------------------------------------
        const handleScroll = () => {
            const y = window.scrollY;
            if (header) {
                header.classList.toggle('scrolled', y > 24);
            }
            if (whatsappFloat) {
                whatsappFloat.classList.toggle('is-visible', y > 480);
            }
        };

        window.addEventListener('scroll', handleScroll, { passive: true });
        handleScroll();

        // ------------------------------------------------------------------
        // 1B. Hero Slider Institucional (3 Slides + Auto-play + Swipe)
        // ------------------------------------------------------------------
        const heroSlider = document.getElementById('hero');
        const heroSlides = document.querySelectorAll('.hero-slide');
        const heroTabs = document.querySelectorAll('.hero-tab');
        const heroPrev = document.getElementById('hero-prev');
        const heroNext = document.getElementById('hero-next');

        if (heroSlider && heroSlides.length > 1) {
            let heroIndex = 0;
            let heroTimer = null;
            const HERO_INTERVAL = 7000;

            const showHeroSlide = (index) => {
                heroIndex = (index + heroSlides.length) % heroSlides.length;

                heroSlides.forEach((slide, i) => {
                    const active = i === heroIndex;
                    slide.classList.toggle('is-active', active);
                    slide.setAttribute('aria-hidden', String(!active));
                });

                heroTabs.forEach((tab, i) => {
                    const active = i === heroIndex;
                    tab.classList.toggle('is-active', active);
                    tab.setAttribute('aria-selected', String(active));
                    // Reinicia animação da barra de progresso
                    if (active) {
                        const bar = tab.querySelector('.hero-tab-progress');
                        if (bar) {
                            bar.style.display = 'none';
                            void bar.offsetWidth;
                            bar.style.display = '';
                        }
                    }
                });
            };

            const startHeroAuto = () => {
                if (prefersReducedMotion) return;
                clearInterval(heroTimer);
                heroSlider.classList.remove('is-paused');
                heroTimer = setInterval(() => showHeroSlide(heroIndex + 1), HERO_INTERVAL);
            };

            const stopHeroAuto = () => {
                clearInterval(heroTimer);
                heroSlider.classList.add('is-paused');
            };

            if (heroPrev) {
                heroPrev.addEventListener('click', () => {
                    showHeroSlide(heroIndex - 1);
                    startHeroAuto();
                });
            }

            if (heroNext) {
                heroNext.addEventListener('click', () => {
                    showHeroSlide(heroIndex + 1);
                    startHeroAuto();
                });
            }

            heroTabs.forEach((tab) => {
                tab.addEventListener('click', () => {
                    const target = Number(tab.getAttribute('data-hero-tab') || 0);
                    showHeroSlide(target);
                    startHeroAuto();
                });
            });

            heroSlider.addEventListener('mouseenter', stopHeroAuto);
            heroSlider.addEventListener('mouseleave', startHeroAuto);
            heroSlider.addEventListener('focusin', stopHeroAuto);
            heroSlider.addEventListener('focusout', startHeroAuto);

            // Suporte a swipe no mobile
            let touchStartX = 0;
            heroSlider.addEventListener('touchstart', (e) => {
                touchStartX = e.changedTouches[0].screenX;
            }, { passive: true });

            heroSlider.addEventListener('touchend', (e) => {
                const delta = e.changedTouches[0].screenX - touchStartX;
                if (Math.abs(delta) > 50) {
                    showHeroSlide(delta < 0 ? heroIndex + 1 : heroIndex - 1);
                    startHeroAuto();
                }
            }, { passive: true });

            startHeroAuto();
        }

        // ------------------------------------------------------------------
        // 2. Menu Mobile Acessível
        // ------------------------------------------------------------------
        const setDrawerState = (open) => {
            if (!menuToggle || !mobileDrawer) return;
            menuToggle.setAttribute('aria-expanded', String(open));
            menuToggle.setAttribute('aria-label', open ? 'Fechar menu de navegação' : 'Abrir menu de navegação');
            mobileDrawer.classList.toggle('is-open', open);
            mobileDrawer.setAttribute('aria-hidden', String(!open));
        };

        if (menuToggle && mobileDrawer) {
            menuToggle.addEventListener('click', () => {
                const isOpen = menuToggle.getAttribute('aria-expanded') === 'true';
                setDrawerState(!isOpen);
            });

            mobileDrawer.querySelectorAll('a').forEach((link) => {
                link.addEventListener('click', () => setDrawerState(false));
            });

            document.addEventListener('keydown', (e) => {
                if (e.key === 'Escape' && menuToggle.getAttribute('aria-expanded') === 'true') {
                    setDrawerState(false);
                    menuToggle.focus();
                }
            });
        }

        // ------------------------------------------------------------------
        // 3. Scroll-Spy Correto com IntersectionObserver
        // ------------------------------------------------------------------
        if (sections.length && navLinks.length && 'IntersectionObserver' in window) {
            const spyObserver = new IntersectionObserver(
                (entries) => {
                    entries.forEach((entry) => {
                        if (!entry.isIntersecting) return;
                        const id = entry.target.getAttribute('id');
                        navLinks.forEach((link) => {
                            const href = link.getAttribute('href');
                            link.classList.toggle('active', href === `#${id}`);
                        });
                    });
                },
                { rootMargin: '-30% 0px -58% 0px', threshold: 0 }
            );

            sections.forEach((section) => spyObserver.observe(section));
        }

        // ------------------------------------------------------------------
        // 4. Animação de Revelação Suave (Respeita prefers-reduced-motion)
        // ------------------------------------------------------------------
        const revealItems = document.querySelectorAll('.reveal');

        if (prefersReducedMotion || !('IntersectionObserver' in window)) {
            revealItems.forEach((el) => el.classList.add('is-visible'));
        } else {
            const revealObserver = new IntersectionObserver(
                (entries, obs) => {
                    entries.forEach((entry) => {
                        if (!entry.isIntersecting) return;
                        entry.target.classList.add('is-visible');
                        obs.unobserve(entry.target);
                    });
                },
                { threshold: 0.12, rootMargin: '0px 0px -40px 0px' }
            );

            revealItems.forEach((el) => revealObserver.observe(el));
        }

        // ------------------------------------------------------------------
        // 5. FAQ Accordion Acessível
        // ------------------------------------------------------------------
        const faqItems = document.querySelectorAll('.faq-item');

        faqItems.forEach((item) => {
            const btn = item.querySelector('.faq-question');
            const panel = item.querySelector('.faq-answer');
            if (!btn || !panel) return;

            btn.addEventListener('click', () => {
                const willOpen = btn.getAttribute('aria-expanded') !== 'true';

                // Fecha os demais para manter a leitura limpa
                faqItems.forEach((other) => {
                    if (other === item) return;
                    const otherBtn = other.querySelector('.faq-question');
                    const otherPanel = other.querySelector('.faq-answer');
                    if (otherBtn && otherPanel) {
                        otherBtn.setAttribute('aria-expanded', 'false');
                        otherPanel.hidden = true;
                        other.classList.remove('is-open');
                    }
                });

                btn.setAttribute('aria-expanded', String(willOpen));
                panel.hidden = !willOpen;
                item.classList.toggle('is-open', willOpen);
            });
        });

        // ------------------------------------------------------------------
        // 5B. Comparativo Interativo (Linha Arrastável Antes x Depois)
        // ------------------------------------------------------------------
        const compareBoard = document.getElementById('compare-board');
        const compareRange = document.getElementById('compare-range');

        if (compareBoard && compareRange) {
            const setSplit = (value) => {
                const clamped = Math.max(0, Math.min(100, Number(value)));
                compareBoard.style.setProperty('--split', `${clamped}%`);
                compareRange.value = String(clamped);
            };

            compareRange.addEventListener('input', (e) => {
                setSplit(e.target.value);
            });

            setSplit(50);
        }

        // ------------------------------------------------------------------
        // 6. Rastreamento de clique no crédito OrionX (GA4 / Clarity)
        // ------------------------------------------------------------------
        const orionxLink = document.getElementById('link-orionx');
        if (orionxLink) {
            orionxLink.addEventListener('click', () => {
                if (typeof window.gtag === 'function') {
                    window.gtag('event', 'click_orionx', {
                        event_category: 'outbound',
                        event_label: 'footer_orionx',
                        link_url: orionxLink.href
                    });
                }
                if (typeof window.clarity === 'function') {
                    window.clarity('event', 'click_orionx');
                }
            });
        }
    });
})();
