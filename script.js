document.addEventListener('DOMContentLoaded', () => {
    const nav = document.querySelector('nav');
    const sections = document.querySelectorAll('section');
    const navLinks = document.querySelectorAll('.nav-links a');

    // Sticky Nav & Scroll Highlight
    window.addEventListener('scroll', () => {
        // Change nav style on scroll
        if (window.scrollY > 50) {
            nav.classList.add('scrolled');
        } else {
            nav.classList.remove('scrolled');
        }

        // Active link highlight
        let current = '';
        sections.forEach(section => {
            const sectionTop = section.offsetTop;
            const sectionHeight = section.clientHeight;
            if (pageYOffset >= sectionTop - 150) {
                current = section.getAttribute('id');
            }
        });

        navLinks.forEach(link => {
            link.classList.remove('active');
            if (link.getAttribute('href').includes(current)) {
                link.classList.add('active');
                link.style.color = '#1A237E'; // Navy
            } else {
                link.style.color = '#5E544C'; // Text muted/Graphite
            }
        });
    });

    // Simple reveal animation on scroll
    const observerOptions = {
        threshold: 0.1
    };

    const observer = new IntersectionObserver((entries) => {
        entries.forEach(entry => {
            if (entry.isIntersecting) {
                entry.target.style.opacity = '1';
                entry.target.style.transform = 'translateY(0)';
            }
        });
    }, observerOptions);

    const revealElements = document.querySelectorAll('.highlight-card, .blog-card, .section-header, .profile-image-container, .profile-text');
    revealElements.forEach(el => {
        el.style.opacity = '0';
        el.style.transform = 'translateY(30px)';
        el.style.transition = 'all 0.8s ease-out';
        observer.observe(el);
    });

    // Form Handling
    const form = document.querySelector('.newsletter-form');
    if (form) {
        form.addEventListener('submit', (e) => {
            e.preventDefault();
            const btn = form.querySelector('button');
            const input = form.querySelector('input');

            btn.innerHTML = '<i class="fas fa-check"></i> Inscrito!';
            btn.style.background = '#4CAF50';
            btn.style.color = '#fff';
            input.value = '';

            setTimeout(() => {
                btn.innerHTML = 'Inscrever-se';
                btn.style.background = '#1A237E'; // Return to Navy
                btn.style.color = '#FFFFFF';
            }, 3000);
        });
    }
});
