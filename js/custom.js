/* =========================================
 * CUSTOM JS
 * ========================================= */

console.log("Custom JS loaded.");

// 1. ACHIEVEMENTS TABS (Vanilla JS - No jQuery dependency for this part)
document.addEventListener('DOMContentLoaded', function () {
    console.log("DOM Content Loaded - Initializing Tabs");

    const activeTabBtn = document.getElementById('tab-achievements');
    const certTabBtn = document.getElementById('tab-certifications');
    const activePanel = document.getElementById('achievements-list-tab');
    const certPanel = document.getElementById('certifications-list-tab');

    function handleTabSwitch(clickedBtn, targetPanel, otherBtn, otherPanel) {
        console.log("Tab clicked:", clickedBtn.id);
        // Buttons
        clickedBtn.classList.add('active');
        otherBtn.classList.remove('active');

        // Panels
        targetPanel.classList.add('active');
        otherPanel.classList.remove('active');
    }

    if (activeTabBtn && certTabBtn && activePanel && certPanel) {
        activeTabBtn.addEventListener('click', function (e) {
            e.preventDefault(); // Stop anchor jump if any
            handleTabSwitch(activeTabBtn, activePanel, certTabBtn, certPanel);
        });

        certTabBtn.addEventListener('click', function (e) {
            e.preventDefault();
            handleTabSwitch(certTabBtn, certPanel, activeTabBtn, activePanel);
        });
        console.log("Tab event listeners attached.");
    } else {
        console.error("Tab elements not found:", { activeTabBtn, certTabBtn, activePanel, certPanel });
    }
});


// 2. PROJECT MODAL & CAROUSEL (Vanilla JS)
const projectData = {
    'fraud': [
        'images/projects/fraud55.png',
        'images/projects/fraud44.png',
        'images/projects/fraud33.png',
        'images/projects/fraud11.png',
        'images/projects/fraud22.png'
    ],
    'default': [
        'images/img-1.jpg',
        'images/img-2.jpg',
        'images/img-3.jpg'
    ]
};

let currentSlideIndex = 0;
let currentProjectImages = [];
const projectModal = document.getElementById('projectModal');
const projectSlidesContainer = document.getElementById('projectSlides');
const sliderDotsContainer = document.getElementById('sliderDots');

window.openProjectModal = function (element) {
    if (!projectModal) return;

    const galleryId = element.getAttribute('data-gallery') || 'default';
    currentProjectImages = projectData[galleryId] || projectData['default'];
    currentSlideIndex = 0;
    let slidesHtml = '';
    let dotsHtml = '';

    currentProjectImages.forEach((imgSrc, index) => {
        slidesHtml += `<img src="${imgSrc}" class="project-slide" alt="Project Image ${index + 1}">`;
        dotsHtml += `<span class="slider-dot" onclick="currentSlide(${index})"></span>`;
    });

    projectSlidesContainer.innerHTML = slidesHtml;
    sliderDotsContainer.innerHTML = dotsHtml;
    projectModal.style.display = 'flex';
    showSlide(currentSlideIndex);
};

window.closeProjectModal = function () {
    if (projectModal) projectModal.style.display = 'none';
};

window.moveSlide = function (n) {
    showSlide(currentSlideIndex += n);
};

window.currentSlide = function (n) {
    showSlide(currentSlideIndex = n);
};

function showSlide(n) {
    const slides = document.getElementsByClassName('project-slide');
    const dots = document.getElementsByClassName('slider-dot');

    if (!slides.length) return;

    if (n >= slides.length) { currentSlideIndex = 0 }
    if (n < 0) { currentSlideIndex = slides.length - 1 }

    for (let i = 0; i < slides.length; i++) {
        slides[i].style.display = 'none';
        slides[i].classList.remove('active');
    }
    for (let i = 0; i < dots.length; i++) {
        dots[i].classList.remove('active');
    }

    slides[currentSlideIndex].style.display = 'block';
    setTimeout(() => slides[currentSlideIndex].classList.add('active'), 10);
    dots[currentSlideIndex].classList.add('active');
}

if (projectModal) {
    window.addEventListener('click', function (event) {
        if (event.target == projectModal) {
            closeProjectModal();
        }
    });

    document.addEventListener('keydown', function (event) {
        if (projectModal.style.display === 'flex') {
            if (event.key === 'Escape') closeProjectModal();
            else if (event.key === 'ArrowLeft') moveSlide(-1);
            else if (event.key === 'ArrowRight') moveSlide(1);
        }
    });

    // Touch Swipe
    let touchStartX = 0;
    let touchEndX = 0;
    if (projectSlidesContainer) {
        projectSlidesContainer.addEventListener('touchstart', function (e) {
            touchStartX = e.changedTouches[0].screenX;
        }, { passive: true });

        projectSlidesContainer.addEventListener('touchend', function (e) {
            touchEndX = e.changedTouches[0].screenX;
            handleSwipe();
        }, { passive: true });
    }

    function handleSwipe() {
        if (touchEndX < touchStartX - 50) moveSlide(1);
        if (touchEndX > touchStartX + 50) moveSlide(-1);
    }
}


// 3. JQUERY DEPENDENT CODE (Wrapped in ready)
$(document).ready(function () {

    // Sidebar Navigation Handler
    const navLinks = document.querySelectorAll('#colorlib-main-menu a');
    navLinks.forEach(link => {
        link.addEventListener('click', function () {
            const section = this.getAttribute('data-nav-section');
            if (section === 'certifications') {
                // Manually click the certifications tab
                const certBtn = document.getElementById('tab-certifications');
                if (certBtn) certBtn.click();

                // Scroll
                const target = document.querySelector('[data-section="achievements"]');
                if (target) {
                    $('html, body').animate({ scrollTop: $(target).offset().top }, 500);
                }
            }
        });
    });

    // Magnific Popup Init
    if ($('.project-gallery').length) {
        $('.project-gallery').each(function () {
            $(this).magnificPopup({
                delegate: 'a',
                type: 'image',
                tLoading: 'Loading image #%curr%...',
                mainClass: 'mfp-img-mobile',
                gallery: {
                    enabled: true,
                    navigateByImgClick: true,
                    preload: [0, 1]
                },
                image: {
                    tError: '<a href="%url%">The image #%curr%</a> could not be loaded.',
                    titleSrc: function (item) {
                        return item.el.attr('title');
                    }
                }
            });
        });
    }

    // Generic Popup for Profile Image
    $('.image-popup-link').magnificPopup({
        type: 'image',
        closeOnContentClick: true,
        mainClass: 'mfp-img-mobile',
        image: {
            verticalFit: true
        }
    });

    // Theme Toggle Logic
    const themeToggleBtn = document.getElementById('themeToggle');
    const body = document.body;

    // Check localStorage
    if (localStorage.getItem('theme') === 'dark') {
        body.classList.add('dark-mode');
    }

    if (themeToggleBtn) {
        themeToggleBtn.addEventListener('click', function () {
            body.classList.toggle('dark-mode');

            if (body.classList.contains('dark-mode')) {
                localStorage.setItem('theme', 'dark');
            } else {
                localStorage.setItem('theme', 'light');
            }
        });
    }
});

// 5. PREMIUM PRELOADER LOGIC
// 5. PREMIUM PRELOADER LOGIC
(function () {
    // Disable scroll immediately
    document.body.style.overflow = 'hidden';

    // Elements
    const circle = document.querySelector('.progress-ring__circle');
    const counter = document.querySelector('.percentage-counter');
    const preloader = document.getElementById('premium-preloader');

    if (circle && counter && preloader) {
        // 1. Start Ring Animation (after small delay for entrance)
        // Ensure initial state
        const radius = circle.r.baseVal.value;
        const circumference = radius * 2 * Math.PI;
        circle.style.strokeDasharray = `${circumference} ${circumference}`;
        circle.style.strokeDashoffset = circumference;

        setTimeout(() => {
            // Animate to 0
            circle.style.strokeDashoffset = 0;
        }, 300);

        // 2. Animate Counter 0 -> 100
        let startTimestamp = null;
        const duration = 1300; // 1.3s synced with ring

        const step = (timestamp) => {
            if (!startTimestamp) startTimestamp = timestamp;
            const progress = Math.min((timestamp - startTimestamp) / duration, 1);

            // Cubic-bezier(0.4, 0, 0.2, 1) approximation
            // Using easeOutCubic for simplicity: 1 - pow(1 - x, 3)
            const ease = 1 - Math.pow(1 - progress, 3);

            counter.textContent = Math.floor(ease * 100);

            if (progress < 1) {
                window.requestAnimationFrame(step);
            } else {
                counter.textContent = 100;
            }
        };

        setTimeout(() => {
            window.requestAnimationFrame(step);
        }, 300);

        // 3. Exit Sequence at 2.0s
        setTimeout(() => {
            document.body.classList.add('loaded');
            document.body.style.overflow = '';

            // Remove from DOM after transition (0.4s)
            setTimeout(() => {
                preloader.style.display = 'none';
            }, 400);
        }, 2000);
    }
})();



/* =========================================
 * SKILLS ACCORDION LOGIC
 * ========================================= */
window.toggleSkill = function (element) {
    // 1. Close all other active skills
    const allSkills = document.querySelectorAll('.services.active');
    allSkills.forEach(skill => {
        if (skill !== element) {
            skill.classList.remove('active');
        }
    });

    // 2. Toggle clicked skill
    element.classList.toggle('active');
};
