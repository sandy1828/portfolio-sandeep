/*===== MENU SHOW & REMOVE =====*/ 
const navToggle = document.getElementById('nav-toggle'),
      navMenu = document.getElementById('nav-menu');

// Toggle mobile menu
if(navToggle && navMenu){
    navToggle.addEventListener('click', () =>{
        navMenu.classList.toggle('show');
    });
}

// Remove menu when clicking on link
const navLinks = document.querySelectorAll('.nav__link');
navLinks.forEach(link => {
    link.addEventListener('click', () => {
        navMenu.classList.remove('show');
    });
});

/*===== SCROLL SECTIONS ACTIVE LINK =====*/
const sections = document.querySelectorAll('section[id]');

const scrollActive = () => {
    const scrollY = window.scrollY;

    sections.forEach(current => {
        const sectionHeight = current.offsetHeight,
              sectionTop = current.offsetTop - 58,
              sectionId = current.getAttribute('id'),
              navItem = document.querySelector('.nav__menu a[href*=' + sectionId + ']');

        if(scrollY > sectionTop && scrollY <= sectionTop + sectionHeight){
            navItem.classList.add('active-link');
        } else {
            navItem.classList.remove('active-link');
        }
    });
}
window.addEventListener('scroll', scrollActive);

/*===== SCROLL REVEAL ANIMATION =====*/
const sr = ScrollReveal({
    origin: 'top',
    distance: '60px',
    duration: 2000,
    delay: 200,
    // reset: true // Enable if you want animation on every scroll
});

// Home Section
sr.reveal('.home__data, .home__social-icon, .home__img', {interval: 200});

// About Section
sr.reveal('.about__subtitle, .about__text, .about__img', {interval: 200});

// Skills Section
sr.reveal('.skills__subtitle, .skills__text, .skills__data, .skills__img', {interval: 200});

// Work Section
sr.reveal('.work__img', {interval: 200});

// Contact Section
sr.reveal('.contact__input, .contact__button', {interval: 200});

// Certifications Section (HackerRank badges)
sr.reveal('.certifications__list li', {interval: 200});
