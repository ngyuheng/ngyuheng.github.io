function scrollToHero() {
    // if on the index page, scroll to the hero section
    const currentPath = window.location.pathname;
    if (currentPath === '/' || currentPath === '/index.html') {
        const heroSection = document.querySelector('.hero');
        heroSection.scrollIntoView({ behavior: 'smooth' });
    } else {
        // if not on the index page, redirect to the index page and scroll to the hero section
        window.location.href = '/';
    }
}

function scrollToNavigation() {
    const navigationSection = document.querySelector('.navigation');
    navigationSection.scrollIntoView({ behavior: 'smooth' });
}

function setupMobileNavbar() {
    const header = document.querySelector('header');
    const navContent = header?.querySelector('.nav-content');
    const nav = navContent?.closest('nav');

    if (!header || !navContent || !nav || nav.querySelector('.mobile-menu-toggle')) return;

    const menuButton = document.createElement('button');
    menuButton.type = 'button';
    menuButton.className = 'mobile-menu-toggle';
    menuButton.setAttribute('aria-label', 'Open navigation menu');
    menuButton.setAttribute('aria-controls', navContent.id);
    menuButton.setAttribute('aria-expanded', 'false');
    menuButton.innerHTML = '<span></span><span></span><span></span>';
    nav.insertBefore(menuButton, nav.firstChild);

    const setMenuOpen = (isOpen) => {
        navContent.classList.toggle('is-open', isOpen);
        menuButton.setAttribute('aria-expanded', String(isOpen));
        menuButton.setAttribute('aria-label', isOpen ? 'Close navigation menu' : 'Open navigation menu');
    };

    menuButton.addEventListener('click', () => {
        setMenuOpen(menuButton.getAttribute('aria-expanded') !== 'true');
    });

    navContent.addEventListener('click', (event) => {
        if (event.target.closest('.nav-button')) setMenuOpen(false);
    });

    document.addEventListener('click', (event) => {
        if (!header.contains(event.target)) setMenuOpen(false);
    });

    document.addEventListener('keydown', (event) => {
        if (event.key === 'Escape') setMenuOpen(false);
    });

    window.addEventListener('resize', () => {
        if (window.innerWidth > 767) setMenuOpen(false);
    });
}

if (document.readyState === 'loading') {
    document.addEventListener('DOMContentLoaded', setupMobileNavbar, { once: true });
} else {
    setupMobileNavbar();
}
