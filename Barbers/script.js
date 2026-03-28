// Data for the website with reliable placeholder images
const servicesData = [
    {
        id: 1,
        category: "hair",
        title: "Men's Haircut",
        description: "Professional men's haircut tailored to your style. From classic fades to contemporary cuts, our expert barbers deliver precision cutting with expert styling and finishing touches.",
        price: "£25",
        time: "45 min",
        image: "img/hair1.png"
    },
    {
        id: 2,
        category: "hair",
        title: "Skin Fades",
        description: "Sharp, clean skin fades with precise line work and detailing. Perfect for those seeking a modern, well-groomed appearance with smooth transitions and crisp edges.",
        price: "£30",
        time: "50 min",
        image: "img/hair2.png"
    },
    {
        id: 3,
        category: "hair",
        title: "Hair Washing & Styling",
        description: "Luxurious hair washing with premium shampoos and conditioners, followed by professional styling. Leaves your hair refreshed, clean, and perfectly styled.",
        price: "£15",
        time: "30 min",
        image: "img/hair3.png"
    },
    {
        id: 4,
        category: "beard",
        title: "Beard Trim & Shape",
        description: "Expert beard grooming with precision trimming and shaping. Includes hot towel treatment, premium beard oils, and finishing balm for a perfectly groomed beard.",
        price: "£18",
        time: "30 min",
        image: "img/hair4.png"
    },
    {
        id: 5,
        category: "premium",
        title: "Hot Towel Shave",
        description: "Traditional straight razor shave experience with hot towel preparation, luxurious lather, and premium aftershave. The ultimate relaxation and grooming service.",
        price: "£38",
        time: "40 min",
        image: "img/hair5.png"
    },
    {
        id: 6,
        category: "premium",
        title: "Facial/Beverage Extras",
        description: "Premium facial treatment to rejuvenate and refresh your skin. Includes choice of refreshing beverages - the perfect complement to complete your grooming experience.",
        price: "£20",
        time: "20 min",
        image: "img/hair6.png"
    }
];

const galleryData = [
    {
        id: 1,
        image: "img/barber1.png",
        caption: "Elite Barbers - Modern Interior Design"
    },
    {
        id: 2,
        image: "img/barber2.png",
        caption: "Classic Haircut with Fade"
    },
    {
        id: 3,
        image: "img/barber3.png",
        caption: "Professional Beard Trimming Service"
    },
    {
        id: 4,
        image: "img/barber4.png",
        caption: "The Elite Experience - Premium Service"
    },
    {
        id: 5,
        image: "img/barber5.png",
        caption: "Traditional Hot Towel Shave"
    },
    {
        id: 6,
        image: "img/barber6.png",
        caption: "Precision Skin Fade & Design"
    }
];

const reviewsData = [
    {
        id: 1,
        name: "Doruk Demirsoy",
        date: "a month ago",
        rating: 5,
        text: "I originally came from Turkey and the haircut I received here was even better than back home. Mustafa was very friendly and professional. He cut my hair exactly the way I wanted while also suggesting some improvements. I am very glad I came here. The pricing was also very affordable. I definitely recommend this place.",
        avatar: "img/doruk.png"
    },
    {
        id: 2,
        name: "Martín Bourquin",
        date: "4 months ago",
        rating: 5,
        text: "Greatest barbers in London without a doubt, have been a customer for 3 years now and have never gotten anything but the best haircuts. Every friend I've recommended it to can't stop talking about Elite Barbers even after moving away. Truly a find",
        avatar: "img/martin.png"
    },
    {
        id: 3,
        name: "Oktay Vatan Yener",
        date: "a month ago",
        rating: 5,
        text: "I have been coming here for over three years and the experience has been consistently excellent. Every barber is genuinely great at what they do and the quality is far above your regular barber shop. The treatments in particular really stand out, always relaxing and always top tier. I can only recommend.",
        avatar: "img/oktay.png"
    },
    {
        id: 4,
        name: "Razim Miah",
        date: "3 months ago",
        rating: 5,
        text: "Jan (Can) is an amazing barber! He did a great job with my haircut and was really friendly the whole time. We had a good chat, he’s funny too, which made the experience even better. Definitely recommend if you want a quality cut and a great vibe.",
         avatar: "img/razim.png"
    }
];

// Initialize GSAP
gsap.registerPlugin(ScrollTrigger);

// DOM Elements
const loadingScreen = document.getElementById('loadingScreen');
const header = document.getElementById('header');
const mobileMenuBtn = document.getElementById('mobileMenuBtn');
const mobileCloseBtn = document.getElementById('mobileCloseBtn');
const mobileMenu = document.getElementById('mobileMenu');
const bookBtn = document.getElementById('bookBtn');
const bookBtnMobile = document.getElementById('bookBtnMobile');
const heroBookBtn = document.getElementById('heroBookBtn');
const bookingModal = document.getElementById('bookingModal');
const modalClose = document.getElementById('modalClose');
const bookingForm = document.getElementById('bookingForm');
const formSuccess = document.getElementById('formSuccess');
const closeSuccessBtn = document.getElementById('closeSuccessBtn');
const servicesToggle = document.querySelectorAll('.toggle-btn');
const servicesGrid = document.querySelector('.services-grid');
const serviceSwiperWrapper = document.querySelector('.serviceSwiper .swiper-wrapper');
const galleryGrid = document.querySelector('.gallery-grid');
const reviewsSwiperWrapper = document.querySelector('.reviewsSwiper .swiper-wrapper');
const galleryViewer = document.getElementById('galleryViewer');
const viewerClose = document.getElementById('viewerClose');
const viewerImage = document.getElementById('viewerImage');
const viewerCaption = document.getElementById('viewerCaption');
const statNumbers = document.querySelectorAll('.stat-number');
const quickBookingForm = document.getElementById('quickBookingForm');
const modalSuccess = document.getElementById('modalSuccess');
const closeModalBtn = document.getElementById('closeModalBtn');

// Global variables
let serviceSwiper = null;
let reviewsSwiper = null;
let isMobileMenuOpen = false;

// Initialize page
document.addEventListener('DOMContentLoaded', () => {
    // Hide loading screen after 1.5 seconds
    setTimeout(() => {
        loadingScreen.style.opacity = '0';
        loadingScreen.style.visibility = 'hidden';
        
        // Initialize animations after loading
        setTimeout(initAnimations, 300);
    }, 1500);
    
    // Populate services
    populateServices();
    
    // Populate gallery
    populateGallery();
    
    // Populate reviews
    populateReviews();
    
    // Initialize Swiper sliders
    initSwipers();
    
    // Initialize counters
    initCounters();
    
    // Event listeners
    initEventListeners();
    
    // Preload images for better UX
    preloadImages();
});

// Preload images
function preloadImages() {
    const images = [];
    
    // Add all image URLs to preload
    servicesData.forEach(service => images.push(service.image));
    barbersData.forEach(barber => images.push(barber.image));
    galleryData.forEach(item => images.push(item.image));
    reviewsData.forEach(review => images.push(review.avatar));
    
    // Preload each image
    images.forEach(src => {
        const img = new Image();
        img.src = src;
    });
}

// Initialize GSAP Animations
function initAnimations() {
    // Header animation on scroll
    gsap.to(header, {
        backgroundColor: 'rgba(26, 26, 26, 0.95)',
        padding: '10px 0',
        boxShadow: '0 4px 12px rgba(0, 0, 0, 0.15)',
        scrollTrigger: {
            trigger: 'body',
            start: '50px top',
            end: 'bottom top',
            scrub: true
        }
    });
    
    // Hero section animations
    const heroTimeline = gsap.timeline();
    heroTimeline
        .from('.hero-badge', {
            y: 30,
            opacity: 0,
            duration: 0.8,
            ease: 'power2.out'
        })
        .from('.hero-title', {
            y: 40,
            opacity: 0,
            duration: 0.8,
            ease: 'power2.out'
        }, '-=0.4')
        .from('.hero-subtitle', {
            y: 30,
            opacity: 0,
            duration: 0.8,
            ease: 'power2.out'
        }, '-=0.3')
        .from('.hero-cta', {
            y: 30,
            opacity: 0,
            duration: 0.8,
            ease: 'power2.out'
        }, '-=0.3')
        .from('.hero-stats', {
            y: 30,
            opacity: 0,
            duration: 0.8,
            ease: 'power2.out'
        }, '-=0.3');
    
    // Service cards animation
    ScrollTrigger.batch('.service-card', {
        start: 'top 80%',
        onEnter: batch => {
            gsap.to(batch, {
                opacity: 1,
                y: 0,
                stagger: 0.1,
                duration: 0.8,
                ease: 'power2.out',
                onComplete: () => {
                    batch.forEach(card => card.classList.add('visible'));
                }
            });
        }
    });
    
    // Barber cards animation
    ScrollTrigger.batch('.barber-card', {
        start: 'top 80%',
        onEnter: batch => {
            gsap.to(batch, {
                opacity: 1,
                y: 0,
                stagger: 0.2,
                duration: 0.8,
                ease: 'power2.out',
                onComplete: () => {
                    batch.forEach(card => card.classList.add('visible'));
                }
            });
        }
    });
    
    // Gallery items animation
    ScrollTrigger.batch('.gallery-item', {
        start: 'top 80%',
        onEnter: batch => {
            gsap.to(batch, {
                opacity: 1,
                y: 0,
                stagger: 0.1,
                duration: 0.6,
                ease: 'power2.out',
                onComplete: () => {
                    batch.forEach(item => item.classList.add('visible'));
                }
            });
        }
    });
    
    // Review slides animation
    gsap.from('.review-slide', {
        scrollTrigger: {
            trigger: '.reviews',
            start: 'top 80%',
            end: 'bottom 20%',
            toggleActions: 'play none none reverse'
        },
        y: 50,
        opacity: 0,
        duration: 0.8,
        ease: 'power2.out'
    });
    
    // Contact form animation
    gsap.from('.booking-form', {
        scrollTrigger: {
            trigger: '.contact',
            start: 'top 80%',
            end: 'bottom 20%',
            toggleActions: 'play none none reverse'
        },
        y: 50,
        opacity: 0,
        duration: 0.8,
        ease: 'power2.out'
    });
}

// Populate services
function populateServices() {
    // Grid view (Desktop)
    servicesData.forEach(service => {
        const serviceCard = document.createElement('div');
        serviceCard.className = `service-card ${service.category}`;
        serviceCard.style.cursor = 'pointer';
        serviceCard.innerHTML = `
            <div class="service-image">
                <img src="${service.image}" alt="${service.title}" loading="lazy">
            </div>
            <div class="service-content">
                <span class="service-category">${service.category.charAt(0).toUpperCase() + service.category.slice(1)}</span>
                <h3>${service.title}</h3>
                <p class="service-description">${service.description}</p>
                <div class="service-footer">
                    <div class="service-price">${service.price}</div>
                    <div class="service-time">
                        <i class="far fa-clock"></i> ${service.time}
                    </div>
                </div>
            </div>
        `;
        
        // Make service card clickable
        serviceCard.addEventListener('click', () => {
            openGalleryViewer(service.image, service.title);
        });
        
        servicesGrid.appendChild(serviceCard);
    });
    
    // Slider view (Mobile)
    servicesData.forEach(service => {
        const slide = document.createElement('div');
        slide.className = 'swiper-slide';
        slide.style.cursor = 'pointer';
        slide.innerHTML = `
            <img src="${service.image}" alt="${service.title}" loading="lazy">
            <div class="slide-content">
                <h3>${service.title}</h3>
                <p>${service.description}</p>
                <div class="slide-price">${service.price} • ${service.time}</div>
            </div>
        `;
        
        // Make slider slide clickable
        slide.addEventListener('click', () => {
            openGalleryViewer(service.image, service.title);
        });
        
        serviceSwiperWrapper.appendChild(slide);
    });
}

// Populate barbers
// Populate gallery
function populateGallery() {
    const gallerySwiperWrapper = document.querySelector('.gallery-slider .swiper-wrapper');
    
    galleryData.forEach(item => {
        // Populate grid
        const galleryItem = document.createElement('div');
        galleryItem.className = 'gallery-item';
        galleryItem.innerHTML = `
            <img src="${item.image}" alt="${item.caption}" loading="lazy">
            <div class="gallery-overlay">
                <div class="gallery-caption">${item.caption}</div>
            </div>
        `;
        
        galleryItem.addEventListener('click', () => {
            openGalleryViewer(item.image, item.caption);
        });
        
        galleryGrid.appendChild(galleryItem);
        
        // Populate slider
        const sliderSlide = document.createElement('div');
        sliderSlide.className = 'swiper-slide';
        sliderSlide.innerHTML = `
            <img src="${item.image}" alt="${item.caption}" loading="lazy">
            <div class="gallery-overlay">
                <div class="gallery-caption">${item.caption}</div>
            </div>
        `;
        
        sliderSlide.addEventListener('click', () => {
            openGalleryViewer(item.image, item.caption);
        });
        
        gallerySwiperWrapper.appendChild(sliderSlide);
    });
}

// Populate reviews
function populateReviews() {
    reviewsData.forEach(review => {
        const slide = document.createElement('div');
        slide.className = 'swiper-slide review-slide';
        
        // Create star rating
        let stars = '';
        for (let i = 0; i < 5; i++) {
            stars += i < review.rating ? '<i class="fas fa-star"></i>' : '<i class="far fa-star"></i>';
        }
        
        slide.innerHTML = `
            <div class="review-header">
                <div class="review-avatar">
                    <img src="${review.avatar}" alt="${review.name}" loading="lazy">
                </div>
                <div class="review-info">
                    <h4>${review.name}</h4>
                    <div class="review-date">${review.date}</div>
                </div>
            </div>
            <div class="review-stars">
                ${stars}
            </div>
            <div class="review-text">
                "${review.text}"
            </div>
        `;
        reviewsSwiperWrapper.appendChild(slide);
    });
}

// Initialize Swiper sliders
function initSwipers() {
    // Services slider (for mobile)
    serviceSwiper = new Swiper('.serviceSwiper', {
        slidesPerView: 1,
        spaceBetween: 20,
        pagination: {
            el: '.swiper-pagination',
            clickable: true,
        },
        navigation: {
            nextEl: '.swiper-button-next',
            prevEl: '.swiper-button-prev',
        },
        breakpoints: {
            576: {
                slidesPerView: 2,
            }
        }
    });
    
    // Gallery slider (for mobile/tablet)
    const gallerySwiperElement = document.getElementById('gallerySwiper');
    if (gallerySwiperElement) {
        new Swiper('#gallerySwiper', {
            slidesPerView: 1,
            spaceBetween: 20,
            pagination: {
                el: '.gallery-slider .swiper-pagination',
                clickable: true,
            },
            navigation: {
                nextEl: '.gallery-slider .swiper-button-next',
                prevEl: '.gallery-slider .swiper-button-prev',
            },
            breakpoints: {
                576: {
                    slidesPerView: 1.5,
                }
            }
        });
    }
    
    // Reviews slider
    reviewsSwiper = new Swiper('.reviewsSwiper', {
        slidesPerView: 1,
        spaceBetween: 30,
        navigation: {
            nextEl: '.swiper-button-next',
            prevEl: '.swiper-button-prev',
        },
        breakpoints: {
            768: {
                slidesPerView: 2,
            },
            992: {
                slidesPerView: 3,
            }
        }
    });
}

// Initialize counter animations
function initCounters() {
    statNumbers.forEach(stat => {
        const target = parseInt(stat.getAttribute('data-count'));
        const increment = target / 100;
        let current = 0;
        
        const updateCounter = () => {
            if (current < target) {
                current += increment;
                stat.textContent = Math.floor(current);
                setTimeout(updateCounter, 20);
            } else {
                stat.textContent = target;
            }
        };
        
        // Start counter when in view
        ScrollTrigger.create({
            trigger: '.hero-stats',
            start: 'top 80%',
            onEnter: updateCounter,
            once: true
        });
    });
}

// Initialize event listeners
function initEventListeners() {
    // Mobile menu toggle with animation
    mobileMenuBtn.addEventListener('click', toggleMobileMenu);
    
    mobileCloseBtn.addEventListener('click', toggleMobileMenu);
    
    // Close mobile menu when clicking a link
    document.querySelectorAll('.mobile-nav-link').forEach(link => {
        link.addEventListener('click', toggleMobileMenu);
    });
    
    // Booking modal
    [bookBtn, bookBtnMobile, heroBookBtn].forEach(btn => {
        btn.addEventListener('click', openBookingModal);
    });
    
    modalClose.addEventListener('click', closeBookingModal);
    
    // Close modal when clicking outside
    bookingModal.addEventListener('click', (e) => {
        if (e.target === bookingModal) {
            closeBookingModal();
        }
    });
    
    // Main booking form submission
    bookingForm.addEventListener('submit', (e) => {
        e.preventDefault();
        showFormSuccess(bookingForm, formSuccess);
    });
    
    // Quick booking form submission
    quickBookingForm.addEventListener('submit', (e) => {
        e.preventDefault();
        showLoadingAnimation();
        setTimeout(() => {
            showFormSuccess(quickBookingForm, modalSuccess);
        }, 2000);
    });
    
    // Close success messages
    closeSuccessBtn.addEventListener('click', () => {
        closeFormSuccess(bookingForm, formSuccess);
    });
    
    closeModalBtn.addEventListener('click', () => {
        closeFormSuccess(quickBookingForm, modalSuccess);
        closeBookingModal();
    });
    
    // Service filter toggle
    servicesToggle.forEach(btn => {
        btn.addEventListener('click', () => {
            // Remove active class from all buttons
            servicesToggle.forEach(b => b.classList.remove('active'));
            // Add active class to clicked button
            btn.classList.add('active');
            
            const filter = btn.getAttribute('data-filter');
            filterServices(filter);
        });
    });
    
    // Gallery viewer
    viewerClose.addEventListener('click', closeGalleryViewer);
    
    // Close gallery viewer when clicking outside
    galleryViewer.addEventListener('click', (e) => {
        if (e.target === galleryViewer) {
            closeGalleryViewer();
        }
    });
    
    // Header scroll effect
    window.addEventListener('scroll', () => {
        if (window.scrollY > 50) {
            header.classList.add('scrolled');
        } else {
            header.classList.remove('scrolled');
        }
    });
    
    // Map placeholder click
    document.getElementById('mapPlaceholder').addEventListener('click', () => {
        window.open('https://www.google.com/maps/place/Elite+Barbers/@51.5253772,-0.1255401,17z', '_blank');
    });
    
    // Prevent form submission on Enter key
    document.addEventListener('keydown', (e) => {
        if (e.key === 'Enter' && e.target.tagName !== 'TEXTAREA' && e.target.tagName !== 'BUTTON') {
            e.preventDefault();
        }
    });
}

// Toggle mobile menu with animation
function toggleMobileMenu() {
    isMobileMenuOpen = !isMobileMenuOpen;
    
    if (isMobileMenuOpen) {
        mobileMenu.classList.add('active');
        mobileMenuBtn.classList.add('active');
        document.body.style.overflow = 'hidden';
        
        // Animate menu items
        gsap.fromTo('.mobile-nav-links li',
            { opacity: 0, x: 20 },
            { opacity: 1, x: 0, stagger: 0.1, duration: 0.3, ease: 'power2.out' }
        );
        
        gsap.fromTo('.mobile-contact-info',
            { opacity: 0, y: 20 },
            { opacity: 1, y: 0, duration: 0.4, ease: 'power2.out', delay: 0.3 }
        );
    } else {
        mobileMenu.classList.remove('active');
        mobileMenuBtn.classList.remove('active');
        document.body.style.overflow = 'auto';
    }
}

// Open booking modal with animation
function openBookingModal() {
    bookingModal.classList.add('active');
    document.body.style.overflow = 'hidden';
    
    // Reset modal form
    modalSuccess.classList.remove('active');
    quickBookingForm.style.display = 'block';
}

// Close booking modal
function closeBookingModal() {
    bookingModal.classList.remove('active');
    document.body.style.overflow = 'auto';
}

// Show loading animation
function showLoadingAnimation() {
    const modalLoading = document.getElementById('modalLoading');
    const submitBtn = quickBookingForm.querySelector('button[type="submit"]');
    const btnText = submitBtn.querySelector('.btn-text');
    
    // Disable button and show loading state
    submitBtn.disabled = true;
    
    // Hide form and show loading
    quickBookingForm.style.display = 'none';
    modalLoading.style.display = 'flex';
    
    // Trigger reflow for animation
    modalLoading.offsetHeight;
    
    modalLoading.classList.add('active');
}

// Hide loading animation
function hideLoadingAnimation() {
    const modalLoading = document.getElementById('modalLoading');
    const submitBtn = quickBookingForm.querySelector('button[type="submit"]');
    
    modalLoading.classList.remove('active');
    
    setTimeout(() => {
        modalLoading.style.display = 'none';
        submitBtn.disabled = false;
    }, 300);
}

// Show form success animation
function showFormSuccess(form, successElement) {
    // For modal, hide loading first then show success
    if (form === quickBookingForm) {
        const modalLoading = document.getElementById('modalLoading');
        modalLoading.classList.remove('active');
        
        setTimeout(() => {
            modalLoading.style.display = 'none';
            successElement.style.display = 'flex';
            
            // Trigger reflow for animation
            successElement.offsetHeight;
            
            successElement.classList.add('active');
            
            // Reset form
            form.reset();
        }, 300);
    } else {
        // Create ripple effect on button
        const submitBtn = form.querySelector('button[type="submit"]');
        createRippleEffect(submitBtn);
        
        // Hide form and show success message with animation
        setTimeout(() => {
            form.style.display = 'none';
            successElement.style.display = 'flex';
            
            // Trigger reflow for animation
            successElement.offsetHeight;
            
            successElement.classList.add('active');
            
            // Reset form
            form.reset();
        }, 300);
    }
}

// Close form success
function closeFormSuccess(form, successElement) {
    successElement.classList.remove('active');
    
    setTimeout(() => {
        successElement.style.display = 'none';
        form.style.display = 'block';
        
        // Reset loading state if it's the quick booking form
        if (form === quickBookingForm) {
            const modalLoading = document.getElementById('modalLoading');
            const submitBtn = form.querySelector('button[type="submit"]');
            modalLoading.classList.remove('active');
            modalLoading.style.display = 'none';
            submitBtn.disabled = false;
        }
    }, 300);
}

// Create ripple effect on button click
function createRippleEffect(button) {
    const ripple = document.createElement('span');
    const rect = button.getBoundingClientRect();
    const size = Math.max(rect.width, rect.height);
    const x = event.clientX - rect.left - size / 2;
    const y = event.clientY - rect.top - size / 2;
    
    ripple.style.width = ripple.style.height = size + 'px';
    ripple.style.left = x + 'px';
    ripple.style.top = y + 'px';
    ripple.classList.add('ripple');
    
    button.appendChild(ripple);
    
    setTimeout(() => {
        ripple.remove();
    }, 600);
}

// Filter services based on category
function filterServices(category) {
    const serviceCards = document.querySelectorAll('.service-card');
    
    serviceCards.forEach((card, index) => {
        if (category === 'all' || card.classList.contains(category)) {
            gsap.to(card, {
                opacity: 1,
                scale: 1,
                duration: 0.3,
                ease: 'power2.out',
                display: 'block',
                delay: index * 0.05
            });
        } else {
            gsap.to(card, {
                opacity: 0,
                scale: 0.8,
                duration: 0.3,
                ease: 'power2.out',
                display: 'none',
                delay: index * 0.05
            });
        }
    });
}

// Open gallery viewer with animation
function openGalleryViewer(imageSrc, caption) {
    viewerImage.classList.remove('loaded');
    viewerImage.src = imageSrc;
    viewerImage.alt = caption;
    viewerCaption.textContent = caption;
    
    // Load image before showing
    viewerImage.onload = () => {
        viewerImage.classList.add('loaded');
        galleryViewer.classList.add('active');
        document.body.style.overflow = 'hidden';
    };
}

// Close gallery viewer
function closeGalleryViewer() {
    galleryViewer.classList.remove('active');
    document.body.style.overflow = 'auto';
}

// Smooth scroll for anchor links
document.querySelectorAll('a[href^="#"]').forEach(anchor => {
    anchor.addEventListener('click', function(e) {
        e.preventDefault();
        
        const targetId = this.getAttribute('href');
        if (targetId === '#') return;
        
        const targetElement = document.querySelector(targetId);
        if (targetElement) {
            // Close mobile menu if open
            if (isMobileMenuOpen) {
                toggleMobileMenu();
            }
            
            window.scrollTo({
                top: targetElement.offsetTop - 80,
                behavior: 'smooth'
            });
        }
    });
});

// Add ripple effect to all buttons
document.querySelectorAll('.btn').forEach(button => {
    button.addEventListener('click', function(e) {
        createRippleEffect(this);
    });
});

// Add these variables at the top with other DOM elements
const themeToggleBtn = document.getElementById('themeToggleBtn');
const mobileThemeToggleBtn = document.getElementById('mobileThemeToggleBtn');
const body = document.body;

// Add these event listeners in initEventListeners() function
themeToggleBtn.addEventListener('click', toggleDarkMode);
mobileThemeToggleBtn.addEventListener('click', toggleDarkMode);

// Add this function for dark mode toggle
function toggleDarkMode() {
    const isDarkMode = body.classList.toggle('dark-mode');
    const icon = themeToggleBtn.querySelector('i');
    const mobileIcon = mobileThemeToggleBtn.querySelector('i');
    const themeText = themeToggleBtn.querySelector('.theme-text');
    const mobileThemeText = mobileThemeToggleBtn.querySelector('span:last-child');
    
    if (isDarkMode) {
        // Switch to dark mode
        icon.className = 'fas fa-sun';
        mobileIcon.className = 'fas fa-sun';
        themeText.textContent = 'Light Mode';
        mobileThemeText.textContent = 'Light Mode';
        localStorage.setItem('elite-barbers-dark-mode', 'true');
        themeToggleBtn.classList.add('active');
        mobileThemeToggleBtn.classList.add('active');
        
        // GSAP animation for icon
        gsap.to(icon, {
            rotation: 180,
            duration: 0.5,
            ease: 'back.out(1.7)'
        });
        gsap.to(mobileIcon, {
            rotation: 180,
            duration: 0.5,
            ease: 'back.out(1.7)'
        });
    } else {
        // Switch to light mode
        icon.className = 'fas fa-moon';
        mobileIcon.className = 'fas fa-moon';
        themeText.textContent = 'Dark Mode';
        mobileThemeText.textContent = 'Dark Mode';
        localStorage.setItem('elite-barbers-dark-mode', 'false');
        themeToggleBtn.classList.remove('active');
        mobileThemeToggleBtn.classList.remove('active');
        
        // GSAP animation for icon
        gsap.to(icon, {
            rotation: 0,
            duration: 0.5,
            ease: 'back.out(1.7)'
        });
        gsap.to(mobileIcon, {
            rotation: 0,
            duration: 0.5,
            ease: 'back.out(1.7)'
        });
    }
    
    // Button click animation
    gsap.to([themeToggleBtn, mobileThemeToggleBtn], {
        scale: 0.9,
        duration: 0.1,
        yoyo: true,
        repeat: 1
    });
}

// Add this to DOMContentLoaded to check saved preference
document.addEventListener('DOMContentLoaded', () => {
    // Check for saved dark mode preference
    const darkModeEnabled = localStorage.getItem('elite-barbers-dark-mode');
    if (darkModeEnabled === 'true') {
        body.classList.add('dark-mode');
        themeToggleBtn.querySelector('i').className = 'fas fa-sun';
        mobileThemeToggleBtn.querySelector('i').className = 'fas fa-sun';
        themeToggleBtn.querySelector('.theme-text').textContent = 'Light Mode';
        mobileThemeToggleBtn.querySelector('span:last-child').textContent = 'Light Mode';
        themeToggleBtn.classList.add('active');
        mobileThemeToggleBtn.classList.add('active');
    }
    
    // ... rest of your existing code ...
});