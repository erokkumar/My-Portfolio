// Shared mobile menu toggle used by Header and HeaderPage.
let scrollHandler = null;

export const toggleMenu = () => {
    const navbar = document.querySelector('.navbar');
    const header = document.querySelector('.site-header');
    if (!navbar || !header) return;

    navbar.classList.toggle('activar');

    // Replace the previous scroll handler instead of stacking new ones.
    if (scrollHandler) window.removeEventListener('scroll', scrollHandler);
    scrollHandler = () => {
        header.classList.toggle('activar', window.scrollY > 0);
        navbar.classList.remove('activar');
    };
    window.addEventListener('scroll', scrollHandler);
};
