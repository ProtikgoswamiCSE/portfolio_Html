/*===== MENU SHOW =====*/ 
const showMenu = (toggleId, navId) =>{
    const toggle = document.getElementById(toggleId),
    nav = document.getElementById(navId)

    if(toggle && nav){
        toggle.addEventListener('click', ()=>{
            nav.classList.toggle('show')
        })
    }
}
showMenu('nav-toggle','nav-menu')

/*==================== CLOSE MENU BUTTON ====================*/
const navClose = document.getElementById('nav-close')
const navMenu = document.getElementById('nav-menu')

if(navClose && navMenu){
    navClose.addEventListener('click', ()=>{
        navMenu.classList.remove('show')
    })
}

/*==================== REMOVE MENU MOBILE ====================*/
const navLink = document.querySelectorAll('.nav__link')

function linkAction(){
    const navMenu = document.getElementById('nav-menu')
    // When we click on each nav__link, we remove the show-menu class
    navMenu.classList.remove('show')
}
navLink.forEach(n => n.addEventListener('click', linkAction))

/*==================== SCROLL SECTIONS ACTIVE LINK ====================*/
const sections = document.querySelectorAll('section[id]')

const scrollActive = () =>{
    const scrollDown = window.scrollY

  sections.forEach(current =>{
        const sectionHeight = current.offsetHeight,
              sectionTop = current.offsetTop - 58,
              sectionId = current.getAttribute('id'),
              sectionsClass = document.querySelector('.nav__menu a[href*=' + sectionId + ']')

        // Guard: if a section id doesn't exist in nav, avoid runtime error
        if(!sectionsClass) return
        
        if(scrollDown > sectionTop && scrollDown <= sectionTop + sectionHeight){
            sectionsClass.classList.add('active-link')
        }else{
            sectionsClass.classList.remove('active-link')
        }                                                    
    })
}
window.addEventListener('scroll', scrollActive)

/*===== SCROLL REVEAL ANIMATION =====*/
if(typeof ScrollReveal !== 'undefined'){
    const sr = ScrollReveal({
        origin: 'top',
        distance: '60px',
        duration: 800,
        delay: 80,
    //     reset: true
    });

    sr.reveal('.home__data, .about__img, .skills__subtitle, .skills__text',{}); 
    sr.reveal('.home__img, .about__subtitle, .about__text, .skills__img',{delay: 120}); 
    sr.reveal('.home__social-icon',{ interval: 90}); 
    sr.reveal('.skills__data, .work__img, .contact__input',{interval: 90}); 
}

/*==================== CONTACT FORM MAILTO ====================*/
const contactForm = document.getElementById('contact-form')
if(contactForm){
    contactForm.addEventListener('submit', (e)=>{
        e.preventDefault()

        const nameInput = document.getElementById('contact-name')
        const emailInput = document.getElementById('contact-email')
        const messageInput = document.getElementById('contact-message')

        const toEmail = 'protikgoswami003@gmail.com'

        const name = (nameInput?.value || '').trim()
        const email = (emailInput?.value || '').trim()
        const message = (messageInput?.value || '').trim()

        // Build mail draft using mailto so it works without backend.
        const subject = `Portfolio Contact - ${name || 'New Message'}`
        const body = `Name: ${name}\nEmail: ${email}\n\nMessage:\n${message}`

        const mailtoUrl = `mailto:${encodeURIComponent(toEmail)}?subject=${encodeURIComponent(subject)}&body=${encodeURIComponent(body)}`
        window.location.href = mailtoUrl
    })
}

/*==================== DYNAMIC PROJECTS ====================*/
const projectItems = [
    {
        title: 'Full-stack-Dynamic-Portfolio',
        image: 'assets/img/image.png',
        description: 'This is my protfolio website with Laravel,Vue.js,MySQL,Bootstrap',

        github: 'https://github.com/ProtikgoswamiCSE/Full-stack-Dynamic-Portfolio',
        live: 'https://protikgoswami.info/'
    },
    {
        title: 'E-Dukan',
        image: 'assets/img/',
        description: '"A powerful and efficient web-based tool designed to merge multiple PDF documents into a single file with speed and precision.",Django,Python',
        github: 'https://github.com/ProtikgoswamiCSE/E-Dukan',
        live: '#'
    },
    {
        title: 'Pdf-file-marge',
        image: 'assets/img/Screenshot 2026-03-30 051141.png',
        description: 'A data-focused project for analysis, visualization, and practical insights.',
        github: 'https://github.com/ProtikgoswamiCSE/Pdf-file-marge',
        live: 'https://pdf-file-marge.onrender.com/'
    },
    {
        title: 'Background-Remover',
        image: 'assets/img/Screenshot 2026-03-29 003411.png',
        description: '"An intelligent image processing tool that instantly removes backgrounds with pixel-perfect accuracy using AI-driven edge detection.",Js,Html5,CSs',
        github: 'https://github.com/ProtikgoswamiCSE/Pdf-file-marge',
        live: 'https://comforting-haupia-8e442f.netlify.app/'
    }
]

const projectsGrid = document.getElementById('projects-grid')
if(projectsGrid){
    projectsGrid.innerHTML = projectItems.map((project) => `
        <article class="project__card">
            <img src="${project.image}" alt="${project.title}" class="project__image">
            <div class="project__content">
                <h3 class="project__title">${project.title}</h3>
                <p class="project__desc">${project.description}</p>
                <div class="project__actions">
                    <a href="${project.github}" target="_blank" rel="noopener noreferrer" class="project__btn project__btn--github">GitHub</a>
                    <a href="${project.live}" target="_blank" rel="noopener noreferrer" class="project__btn project__btn--live">Live Project</a>
                </div>
            </div>
        </article>
    `).join('')
}
