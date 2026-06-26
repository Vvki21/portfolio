document.addEventListener("DOMContentLoaded", () => {
    if (window.location.hash === '#projects') {
        const projectsSection = document.getElementById('projects');
        window.scrollTo(0, projectsSection.offsetTop);
        projectsSection.classList.add('visible');
    }

    const heroContent = document.querySelector('.hero-content');
    const projectsSection = document.getElementById('projects');

    window.addEventListener('scroll', () => {
        const scrollPosition = window.scrollY;
        const windowHeight = window.innerHeight;
        let opacityValue = 1 - (scrollPosition / (windowHeight * 0.4));

        if (heroContent) {
            if (opacityValue >= 0) {
                heroContent.style.opacity = opacityValue;
                heroContent.style.transform = `translateY(${scrollPosition * 0.15}px)`;
                heroContent.style.pointerEvents = opacityValue > 0.1 ? 'auto' : 'none';
            } else {
                heroContent.style.opacity = 0;
                heroContent.style.pointerEvents = 'none';
            }
        }

        const aboutSection = document.querySelector('.about-section');
        const html = document.documentElement;
        if (aboutSection) {
            const rect = aboutSection.getBoundingClientRect();
            if (rect.top < window.innerHeight - 200) {
                html.style.scrollSnapType = 'none';
            } else {
                html.style.scrollSnapType = 'y proximity';
            }
        }
    }, { passive: true });

    const observer = new IntersectionObserver((entries) => {
        entries.forEach(entry => {
            if (entry.isIntersecting) {
                entry.target.classList.add('visible');
            }
        });
    }, { threshold: 0.1 });

    document.querySelectorAll('.reveal').forEach(el => observer.observe(el));
    if (projectsSection) observer.observe(projectsSection);

    const navLinks = document.querySelectorAll('.nav-links a.nav-link[href^="#"]');
    const workNav = document.querySelector('.nav-item--work');
    const sections = document.querySelectorAll('section[id]');

    if (workNav) {
        const workLink = workNav.querySelector('.nav-link');
        workLink?.addEventListener('click', (e) => {
            if (window.innerWidth <= 900) {
                e.preventDefault();
                workNav.classList.toggle('is-open');
            }
        });

        workNav.querySelectorAll('.category-item').forEach(item => {
            item.addEventListener('click', (e) => {
                if (window.innerWidth <= 900 && !e.target.closest('.project-titles li')) {
                    item.classList.toggle('is-expanded');
                }
            });
        });

        document.addEventListener('click', (e) => {
            if (!workNav.contains(e.target)) {
                workNav.classList.remove('is-open');
            }
        });
    }

    window.addEventListener('scroll', () => {
        let current = '';
        sections.forEach(section => {
            const top = section.offsetTop - 120;
            if (window.scrollY >= top) current = section.getAttribute('id');
        });
        navLinks.forEach(link => {
            link.classList.toggle('active', link.getAttribute('href') === `#${current}`);
        });
    }, { passive: true });
});
