// Ayesha Humaira - Cake Maker Portfolio Website
// Main JavaScript file with all interactivity

// Wait for DOM to be fully loaded
document.addEventListener('DOMContentLoaded', function() {
    // Initialize AOS (Animate On Scroll)
    if (typeof AOS !== 'undefined') {
        AOS.init({
            duration: 800,
            offset: 100,
            once: false,
            mirror: true
        });
    }
    
    // Set current year in footer
    const currentYear = new Date().getFullYear();
    const yearElements = document.querySelectorAll('#currentYear');
    yearElements.forEach(el => {
        if (el) el.textContent = currentYear;
    });
    
    // ========== THEME TOGGLE (Dark/Light Mode) ==========
    const themeToggle = document.getElementById('themeToggle');
    const themeIconMoon = themeToggle?.querySelector('.fa-moon');
    const themeIconSun = themeToggle?.querySelector('.fa-sun');
    
    // Check for saved theme preference or respect OS preference
    const prefersDarkScheme = window.matchMedia('(prefers-color-scheme: dark)');
    const storedTheme = localStorage.getItem('theme');
    
    // Set initial theme
    if (storedTheme === 'dark' || (!storedTheme && prefersDarkScheme.matches)) {
        document.documentElement.classList.add('dark');
        if (themeIconMoon) themeIconMoon.classList.add('hidden');
        if (themeIconSun) themeIconSun.classList.remove('hidden');
    } else {
        document.documentElement.classList.remove('dark');
        if (themeIconMoon) themeIconMoon.classList.remove('hidden');
        if (themeIconSun) themeIconSun.classList.add('hidden');
    }
    
    // Toggle theme on button click
    if (themeToggle) {
        themeToggle.addEventListener('click', () => {
            // Toggle dark class on html element
            document.documentElement.classList.toggle('dark');
            
            // Toggle icon visibility
            if (themeIconMoon && themeIconSun) {
                themeIconMoon.classList.toggle('hidden');
                themeIconSun.classList.toggle('hidden');
            }
            
            // Save preference to localStorage
            const isDark = document.documentElement.classList.contains('dark');
            localStorage.setItem('theme', isDark ? 'dark' : 'light');
        });
    }
    
    // ========== MOBILE NAVIGATION ==========
    const mobileMenuButton = document.getElementById('mobileMenuButton');
    const mobileMenu = document.getElementById('mobileMenu');
    const mobileNavLinks = document.querySelectorAll('.mobile-nav-link');
    
    // Toggle mobile menu
    if (mobileMenuButton && mobileMenu) {
        mobileMenuButton.addEventListener('click', () => {
            mobileMenu.classList.toggle('hidden');
            
            // Change icon based on menu state
            const icon = mobileMenuButton.querySelector('i');
            if (icon) {
                if (mobileMenu.classList.contains('hidden')) {
                    icon.classList.remove('fa-times');
                    icon.classList.add('fa-bars');
                } else {
                    icon.classList.remove('fa-bars');
                    icon.classList.add('fa-times');
                }
            }
        });
    }
    
    // Close mobile menu when clicking a link
    mobileNavLinks.forEach(link => {
        link.addEventListener('click', () => {
            if (mobileMenu && !mobileMenu.classList.contains('hidden')) {
                mobileMenu.classList.add('hidden');
                // Reset icon
                const icon = mobileMenuButton?.querySelector('i');
                if (icon) {
                    icon.classList.remove('fa-times');
                    icon.classList.add('fa-bars');
                }
            }
        });
    });
    
    // ========== SMOOTH SCROLL FOR ANCHOR LINKS ==========
    document.querySelectorAll('a[href^="#"]').forEach(anchor => {
        anchor.addEventListener('click', function(e) {
            const href = this.getAttribute('href');
            
            // Only handle internal anchor links (not # alone)
            if (href === '#') return;
            
            e.preventDefault();
            const targetId = href.substring(1);
            const targetElement = document.getElementById(targetId);
            
            if (targetElement) {
                // Calculate header height for offset
                const headerHeight = document.querySelector('nav')?.offsetHeight || 80;
                const targetPosition = targetElement.offsetTop - headerHeight;
                
                window.scrollTo({
                    top: targetPosition,
                    behavior: 'smooth'
                });
                
                // Update URL without jumping
                history.pushState(null, null, href);
            }
        });
    });
    
    // ========== BACK TO TOP BUTTON ==========
    const backToTopButton = document.getElementById('backToTop');
    
    // Show/hide button based on scroll position
    window.addEventListener('scroll', () => {
        if (backToTopButton) {
            if (window.scrollY > 500) {
                backToTopButton.classList.remove('hidden');
            } else {
                backToTopButton.classList.add('hidden');
            }
        }
    });
    
    // Scroll to top when clicked
    if (backToTopButton) {
        backToTopButton.addEventListener('click', () => {
            window.scrollTo({
                top: 0,
                behavior: 'smooth'
            });
        });
    }
    
    // ========== PORTFOLIO FILTERING ==========
    const portfolioFilters = document.querySelectorAll('.portfolio-filter');
    const portfolioItems = document.querySelectorAll('.portfolio-item');
    
    portfolioFilters.forEach(filter => {
        filter.addEventListener('click', function() {
            // Remove active class from all filters
            portfolioFilters.forEach(f => {
                f.classList.remove('bg-pink-600', 'text-white');
                f.classList.add('bg-gray-200', 'dark:bg-gray-700', 'hover:bg-pink-100', 'dark:hover:bg-pink-900');
            });
            
            // Add active class to clicked filter
            this.classList.remove('bg-gray-200', 'dark:bg-gray-700', 'hover:bg-pink-100', 'dark:hover:bg-pink-900');
            this.classList.add('bg-pink-600', 'text-white');
            
            // Get filter value
            const filterValue = this.getAttribute('data-filter');
            
            // Show/hide portfolio items
            portfolioItems.forEach(item => {
                if (filterValue === 'all' || item.classList.contains(filterValue)) {
                    item.style.display = 'block';
                    // Trigger animation
                    item.style.animation = 'none';
                    setTimeout(() => {
                        item.style.animation = '';
                    }, 10);
                } else {
                    item.style.display = 'none';
                }
            });
        });
    });
    
    // ========== TESTIMONIAL SLIDER ==========
    const prevTestimonialBtn = document.getElementById('prevTestimonial');
    const nextTestimonialBtn = document.getElementById('nextTestimonial');
    const testimonialSlider = document.getElementById('testimonialSlider');
    const testimonialSlides = document.querySelectorAll('.testimonial-slide');
    
    let currentSlide = 0;
    const totalSlides = testimonialSlides.length;
    
    // Function to update slider position
    function updateTestimonialSlider() {
        if (testimonialSlider) {
            testimonialSlider.style.transform = `translateX(-${currentSlide * 100}%)`;
        }
    }
    
    // Next testimonial
    if (nextTestimonialBtn) {
        nextTestimonialBtn.addEventListener('click', () => {
            currentSlide = (currentSlide + 1) % totalSlides;
            updateTestimonialSlider();
        });
    }
    
    // Previous testimonial
    if (prevTestimonialBtn) {
        prevTestimonialBtn.addEventListener('click', () => {
            currentSlide = (currentSlide - 1 + totalSlides) % totalSlides;
            updateTestimonialSlider();
        });
    }
    
    // Auto-advance testimonials every 8 seconds
    setInterval(() => {
        if (document.visibilityState === 'visible') {
            currentSlide = (currentSlide + 1) % totalSlides;
            updateTestimonialSlider();
        }
    }, 8000);
    
    // ========== CONTACT FORM HANDLING ==========
    const contactForm = document.getElementById('contactForm');
    const formMessage = document.getElementById('formMessage');
    
    if (contactForm) {
        contactForm.addEventListener('submit', function(e) {
            e.preventDefault();
            
            // Show loading state
            const submitBtn = contactForm.querySelector('button[type="submit"]');
            const originalBtnText = submitBtn.innerHTML;
            submitBtn.innerHTML = '<div class="loader"></div>';
            submitBtn.disabled = true;
            
            // Simulate form submission (in a real scenario, this would be an AJAX call)
            setTimeout(() => {
                // Reset button
                submitBtn.innerHTML = originalBtnText;
                submitBtn.disabled = false;
                
                // Show success message
                if (formMessage) {
                    formMessage.textContent = 'Thank you for your inquiry! I will get back to you within 24 hours.';
                    formMessage.className = 'mt-4 text-center text-green-600 dark:text-green-400 font-medium';
                    formMessage.classList.remove('hidden');
                    
                    // Clear form
                    contactForm.reset();
                    
                    // Hide message after 5 seconds
                    setTimeout(() => {
                        formMessage.classList.add('hidden');
                    }, 5000);
                }
            }, 1500);
        });
    }
    
    // ========== VIEW MORE PORTFOLIO BUTTON ==========
    const viewMoreBtn = document.getElementById('viewMorePortfolio');
    let portfolioExpanded = false;
    
    if (viewMoreBtn) {
        viewMoreBtn.addEventListener('click', () => {
            // This would typically load more portfolio items via AJAX
            // For demo purposes, we'll just show a message
            if (!portfolioExpanded) {
                alert("In a real implementation, this would load more portfolio items. For now, please check back later for more of Ayesha's delicious creations!");
                viewMoreBtn.innerHTML = 'No More Items <i class="fas fa-check ml-2"></i>';
                viewMoreBtn.disabled = true;
                portfolioExpanded = true;
            }
        });
    }
    
    // ========== ADD RIPPLE EFFECT TO ALL BUTTONS ==========
    document.querySelectorAll('.ripple').forEach(button => {
        button.addEventListener('click', function(e) {
            // Create ripple element
            const ripple = document.createElement('span');
            const rect = this.getBoundingClientRect();
            const size = Math.max(rect.width, rect.height);
            const x = e.clientX - rect.left - size / 2;
            const y = e.clientY - rect.top - size / 2;
            
            ripple.style.cssText = `
                position: absolute;
                border-radius: 50%;
                background: rgba(255, 255, 255, 0.7);
                transform: scale(0);
                animation: ripple-animation 0.6s linear;
                width: ${size}px;
                height: ${size}px;
                top: ${y}px;
                left: ${x}px;
                pointer-events: none;
            `;
            
            this.appendChild(ripple);
            
            // Remove ripple element after animation
            setTimeout(() => {
                ripple.remove();
            }, 600);
        });
    });
    
    // Add CSS for ripple animation
    const style = document.createElement('style');
    style.textContent = `
        @keyframes ripple-animation {
            to {
                transform: scale(4);
                opacity: 0;
            }
        }
        
        .ripple {
            position: relative;
            overflow: hidden;
        }
    `;
    document.head.appendChild(style);
    
    // ========== SCROLL SPY FOR NAVIGATION ==========
    const sections = document.querySelectorAll('section[id]');
    const navLinks = document.querySelectorAll('.nav-link');
    
    function highlightNavLink() {
        let scrollY = window.pageYOffset;
        
        sections.forEach(section => {
            const sectionHeight = section.offsetHeight;
            const sectionTop = section.offsetTop - 100;
            const sectionId = section.getAttribute('id');
            
            if (scrollY > sectionTop && scrollY <= sectionTop + sectionHeight) {
                navLinks.forEach(link => {
                    link.classList.remove('text-pink-600', 'dark:text-pink-400');
                    if (link.getAttribute('href') === `#${sectionId}`) {
                        link.classList.add('text-pink-600', 'dark:text-pink-400');
                    }
                });
            }
        });
    }
    
    window.addEventListener('scroll', highlightNavLink);
    
    // ========== LAZY LOADING FOR IMAGES (Placeholder) ==========
    // In a real implementation, you would add lazy loading for images
    // This is a placeholder for that functionality
    
    // ========== ADD TOUCH SUPPORT FOR MOBILE ==========
    // Prevent zoom on double tap for mobile
    let lastTouchEnd = 0;
    document.addEventListener('touchend', function(e) {
        const now = Date.now();
        if (now - lastTouchEnd <= 300) {
            e.preventDefault();
        }
        lastTouchEnd = now;
    }, false);
    
    // ========== INITIALIZE TOOLTIPS ==========
    // Tooltips are handled via CSS, but we can add additional functionality here if needed
    
    // ========== FORM INPUT ENHANCEMENTS ==========
    const formInputs = document.querySelectorAll('input, textarea, select');
    formInputs.forEach(input => {
        // Add focus styles
        input.addEventListener('focus', function() {
            this.parentElement.classList.add('ring-2', 'ring-pink-300', 'dark:ring-pink-700');
        });
        
        input.addEventListener('blur', function() {
            this.parentElement.classList.remove('ring-2', 'ring-pink-300', 'dark:ring-pink-700');
        });
    });
    
    // ========== LOADING ANIMATION ON PAGE LOAD ==========
    // Add a slight delay for any initial animations
    setTimeout(() => {
        document.body.classList.add('loaded');
    }, 300);
});

// ========== ADDITIONAL FUNCTIONS ==========

// Function to validate email
function validateEmail(email) {
    const re = /^(([^<>()\[\]\\.,;:\s@"]+(\.[^<>()\[\]\\.,;:\s@"]+)*)|(".+"))@((\[[0-9]{1,3}\.[0-9]{1,3}\.[0-9]{1,3}\.[0-9]{1,3}])|(([a-zA-Z\-0-9]+\.)+[a-zA-Z]{2,}))$/;
    return re.test(String(email).toLowerCase());
}

// Function to format phone number
function formatPhoneNumber(phone) {
    // Simple formatting for US numbers
    const cleaned = ('' + phone).replace(/\D/g, '');
    const match = cleaned.match(/^(\d{3})(\d{3})(\d{4})$/);
    if (match) {
        return '(' + match[1] + ') ' + match[2] + '-' + match[3];
    }
    return phone;
}

// Function to handle window resize
let resizeTimer;
window.addEventListener('resize', () => {
    clearTimeout(resizeTimer);
    resizeTimer = setTimeout(() => {
        // Re-initialize any components that need it on resize
        if (typeof AOS !== 'undefined') {
            AOS.refresh();
        }
    }, 250);
});

// Console greeting (for fun)
console.log("%c🎂 Sweet! You found the console! 🎂", "color: #f472b6; font-size: 18px; font-weight: bold;");
console.log("%cThanks for visiting Ayesha Humaira's Cake Portfolio!", "color: #4b5563; font-size: 14px;");
console.log("%cHave a sweet day! 🍰", "color: #fbbf24; font-size: 16px;");