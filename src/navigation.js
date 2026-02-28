export function initNavigation(onSectionChange) {
    const navItems = document.querySelectorAll('.nav-item');
    const sections = document.querySelectorAll('.section');

    function switchSection(sectionId) {
        // Update nav
        navItems.forEach(item => item.classList.remove('active'));
        const activeNav = document.querySelector(`.nav-item[data-section="${sectionId}"]`);
        if (activeNav) activeNav.classList.add('active');

        // Update sections
        sections.forEach(s => s.classList.remove('active'));
        const activeSection = document.getElementById(sectionId);
        if (activeSection) {
            activeSection.classList.add('active');
            // Reset animation
            activeSection.style.animation = 'none';
            activeSection.offsetHeight; // trigger reflow
            activeSection.style.animation = null;
        }

        // Scroll to top
        const main = document.getElementById('mainContent');
        if (main) main.scrollTop = 0;

        if (onSectionChange) onSectionChange(sectionId);
    }

    // Click handlers
    navItems.forEach(item => {
        item.addEventListener('click', (e) => {
            e.preventDefault();
            switchSection(item.dataset.section);
        });
    });

    // Also handle dashboard phase clicks
    document.addEventListener('click', (e) => {
        const phaseEl = e.target.closest('[data-nav]');
        if (phaseEl) {
            switchSection(phaseEl.dataset.nav);
        }
    });

    return { switchSection };
}
