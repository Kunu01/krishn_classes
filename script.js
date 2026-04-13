/**
 * Krishn Classes - Core JavaScript Logic
 * Handles Mobile Navigation, Hero Carousel, and Form Submission
 */

document.addEventListener('DOMContentLoaded', () => {

    /* ----------------------------------------------------
       1. Mobile Hamburger Menu Toggle
    ---------------------------------------------------- */
    const hamburger = document.getElementById('hamburger');
    const navMenu = document.getElementById('nav-menu');
    const navLinks = document.querySelectorAll('.nav-link');

    hamburger.addEventListener('click', () => {
        hamburger.classList.toggle('active');
        navMenu.classList.toggle('active');
    });

    // Close mobile menu when a link is clicked
    navLinks.forEach(link => {
        link.addEventListener('click', () => {
            hamburger.classList.remove('active');
            navMenu.classList.remove('active');
        });
    });

    /* ----------------------------------------------------
       2. Sticky Header Effect
    ---------------------------------------------------- */
    const header = document.getElementById('header');
    
    window.addEventListener('scroll', () => {
        if (window.scrollY > 50) {
            header.style.boxShadow = '0 4px 6px -1px rgba(0,0,0,0.1)';
            header.style.height = '70px'; // Slightly shrink on scroll
        } else {
            header.style.boxShadow = '0 1px 3px rgba(0,0,0,0.1)';
            header.style.height = '80px';
        }
    });

    /* ----------------------------------------------------
       3. Hero Slider / Carousel Logic
    ---------------------------------------------------- */
    const slides = document.querySelectorAll('.slide');
    const prevBtn = document.getElementById('prev-btn');
    const nextBtn = document.getElementById('next-btn');
    const dotsContainer = document.getElementById('carousel-dots');
    
    let currentSlide = 0;
    const totalSlides = slides.length;
    let slideInterval;
    const intervalTime = 6000; // 6 seconds per slide

    // Create Navigation Dots dynamically
    slides.forEach((_, index) => {
        const dot = document.createElement('div');
        dot.classList.add('dot');
        if (index === 0) dot.classList.add('active');
        // Add click event for dot
        dot.addEventListener('click', () => {
            goToSlide(index);
            resetInterval();
        });
        dotsContainer.appendChild(dot);
    });

    const dots = document.querySelectorAll('.dot');

    function updateCarousel() {
        // Remove active class from all
        slides.forEach(slide => slide.classList.remove('active'));
        dots.forEach(dot => dot.classList.remove('active'));

        // Add active class to current
        slides[currentSlide].classList.add('active');
        dots[currentSlide].classList.add('active');
    }

    function nextSlide() {
        currentSlide = (currentSlide + 1) % totalSlides;
        updateCarousel();
    }

    function prevSlide() {
        currentSlide = (currentSlide - 1 + totalSlides) % totalSlides;
        updateCarousel();
    }

    function goToSlide(index) {
        currentSlide = index;
        updateCarousel();
    }

    // Auto Advance Slide
    function startInterval() {
        slideInterval = setInterval(nextSlide, intervalTime);
    }

    function resetInterval() {
        clearInterval(slideInterval);
        startInterval();
    }

    // Event Listeners for Controls
    nextBtn.addEventListener('click', () => {
        nextSlide();
        resetInterval();
    });

    prevBtn.addEventListener('click', () => {
        prevSlide();
        resetInterval();
    });

    // Start auto carousel
    startInterval();

    /* ----------------------------------------------------
       4. Admissions Form Submission Handler
    ---------------------------------------------------- */
    const enquiryForm = document.getElementById('enquiry-form');

    if (enquiryForm) {
        enquiryForm.addEventListener('submit', (e) => {
            e.preventDefault(); // Prevent actual form submission
            
            // Get form values
            const name = document.getElementById('fullName').value || 'Student';
            const email = document.getElementById('email').value || 'Not provided';
            const phone = document.getElementById('phone').value || 'Not provided';
            const courseObj = document.getElementById('course');
            const course = courseObj.options[courseObj.selectedIndex] ? courseObj.options[courseObj.selectedIndex].text : 'Not specified';
            const timeSlot = document.getElementById('timeSlot').value || 'Not specified';
            
            // Construct Email Components
            const subject = encodeURIComponent(`New Student Enquiry - ${name}`);
            const bodyText = `Hello Krishn Classes,\n\nI am interested in enrolling for a course. Please find my details below:\n\nName: ${name}\nPhone: ${phone}\nEmail: ${email}\nInterested Program: ${course}\nPreferred Time Slot: ${timeSlot}\n\nPlease reach out to me to schedule the introductory call.\n\nBest Regards,\n${name}`;
            const body = encodeURIComponent(bodyText);

            // Trigger mailto link
            window.location.href = `mailto:krishnclasses@gmail.com?subject=${subject}&body=${body}`;
            
            // Optional: reset the form after short delay
            setTimeout(() => {
                enquiryForm.reset();
            }, 1000);
        });
    }

    /* ----------------------------------------------------
       5. Update Footer Year Automatically
    ---------------------------------------------------- */
    const yearSpan = document.getElementById('current-year');
    if (yearSpan) {
        yearSpan.textContent = new Date().getFullYear();
    }

    /* ----------------------------------------------------
       6. Hardcore Security Measures
    ---------------------------------------------------- */
    // 6.1 Disable Right-Click
    document.addEventListener('contextmenu', event => {
        event.preventDefault();
    });

    // 6.2 Disable Developer Tools Shortcuts
    document.addEventListener('keydown', function(event) {
        if (
            event.keyCode === 123 || // F12
            (event.ctrlKey && event.shiftKey && (event.keyCode === 73 || event.keyCode === 67 || event.keyCode === 74)) || // Ctrl+Shift+I/C/J
            (event.ctrlKey && event.keyCode === 85) // Ctrl+U (View Source)
        ) {
            event.preventDefault();
            return false;
        }
    });

});
