// DOM Content Loaded
document.addEventListener('DOMContentLoaded', function() {
    // Mobile Menu Toggle
    const mobileMenuToggle = document.querySelector('.mobile-menu-toggle');
    const mainNav = document.querySelector('.main-nav');
    
    mobileMenuToggle.addEventListener('click', function() {
        this.classList.toggle('active');
        mainNav.classList.toggle('active');
        document.body.classList.toggle('no-scroll');
    });
    
    // Close mobile menu when clicking on a link
    const navLinks = document.querySelectorAll('.main-nav a');
    navLinks.forEach(link => {
        link.addEventListener('click', function() {
            if (mainNav.classList.contains('active')) {
                mobileMenuToggle.classList.remove('active');
                mainNav.classList.remove('active');
                document.body.classList.remove('no-scroll');
            }
        });
    });
    
    // Back to Top Buttonc
    const backToTop = document.getElementById('backToTop');
    
    window.addEventListener('scroll', function() {
        if (window.pageYOffset > 300) {
            backToTop.classList.add('active');
        } else {
            backToTop.classList.remove('active');
        }
    });
    
    backToTop.addEventListener('click', function(e) {
        e.preventDefault();
        window.scrollTo({
            top: 0,
            behavior: 'smooth'
        });
    });
    
    // Preloader
    const preloader = document.querySelector('.preloader');
    
    window.addEventListener('load', function() {
        setTimeout(() => {
            preloader.classList.add('fade-out');
            setTimeout(() => {
                preloader.style.display = 'none';
            }, 500);
        }, 1000);
    });
    
    // Initialize Swiper sliders
    if (document.querySelector('.swiper-container')) {
        const swiper = new Swiper('.swiper-container', {
            loop: true,
            autoplay: {
                delay: 3000,
                disableOnInteraction: false
            },
            pagination: {
                el: '.swiper-pagination',
                clickable: true
            },
            breakpoints: {
                640: {
                    slidesPerView: 2,
                    spaceBetween: 20
                },
                1024: {
                    slidesPerView: 4,
                    spaceBetween: 30
                }
            }
        });
    }
    
    // Testimonials slider
    if (document.querySelector('.testimonials-slider .swiper-container')) {
        const testimonialSwiper = new Swiper('.testimonials-slider .swiper-container', {
            loop: true,
            autoplay: {
                delay: 5000,
                disableOnInteraction: false
            },
            pagination: {
                el: '.swiper-pagination',
                clickable: true
            }
        });
    }
    
    // Counter animation
    const counters = document.querySelectorAll('.counter');
    const speed = 200;
    
    function animateCounter(el, target) {
        const count = +el.innerText;
        const increment = target / speed;
        
        if (count < target) {
            el.innerText = Math.ceil(count + increment);
            setTimeout(() => animateCounter(el, target), 1);
        } else {
            el.innerText = target;
        }
    }
    
    function startCounters() {
        counters.forEach(counter => {
            const target = +counter.getAttribute('data-count');
            animateCounter(counter, target);
        });
    }
    
    // Initialize counters when they come into view
    const observer = new IntersectionObserver((entries) => {
        entries.forEach(entry => {
            if (entry.isIntersecting) {
                startCounters();
                observer.unobserve(entry.target);
            }
        });
    }, { threshold: 0.5 });
    
    if (counters.length > 0) {
        observer.observe(document.querySelector('.stats-section'));
    }
    
    // Tab functionality
    const tabBtns = document.querySelectorAll('.tab-btn');
    const tabContents = document.querySelectorAll('.tab-content');
    
    if (tabBtns.length > 0) {
        tabBtns.forEach(btn => {
            btn.addEventListener('click', function() {
                const tabId = this.getAttribute('data-tab');
                
                // Update active tab button
                tabBtns.forEach(btn => btn.classList.remove('active'));
                this.classList.add('active');
                
                // Show corresponding tab content
                tabContents.forEach(content => {
                    content.classList.remove('active');
                    if (content.getAttribute('data-tab') === tabId) {
                        content.classList.add('active');
                    }
                });
            });
        });
    }
    
    // Parallax effect
    const parallaxElements = document.querySelectorAll('.parallax-img');
    
    if (parallaxElements.length > 0) {
        window.addEventListener('scroll', function() {
            const scrollPosition = window.pageYOffset;
            
            parallaxElements.forEach(element => {
                element.style.transform = `translateY(${scrollPosition * 0.3}px)`;
            });
        });
    }
    
    // Form validation for contact page
    if (document.getElementById('contactForm')) {
        const contactForm = document.getElementById('contactForm');
        
        contactForm.addEventListener('submit', function(e) {
            e.preventDefault();
            
            const name = document.getElementById('name');
            const email = document.getElementById('email');
            const message = document.getElementById('message');
            const submitBtn = document.querySelector('#contactForm button[type="submit"]');
            let isValid = true;
            
            // Reset error states
            document.querySelectorAll('.form-group').forEach(group => {
                group.classList.remove('error');
            });
            
            // Validate name
            if (name.value.trim() === '') {
                name.closest('.form-group').classList.add('error');
                isValid = false;
            }
            
            // Validate email
            if (email.value.trim() === '' || !isValidEmail(email.value)) {
                email.closest('.form-group').classList.add('error');
                isValid = false;
            }
            
            // Validate message
            if (message.value.trim() === '') {
                message.closest('.form-group').classList.add('error');
                isValid = false;
            }
            
            if (isValid) {
                submitBtn.disabled = true;
                submitBtn.innerHTML = '<i class="fas fa-spinner fa-spin"></i> Sending...';
                
                // Simulate form submission (in a real implementation, this would be AJAX)
                setTimeout(() => {
                    submitBtn.innerHTML = '<i class="fas fa-check"></i> Sent!';
                    
                    // Show success message
                    const successMsg = document.createElement('div');
                    successMsg.className = 'form-success';
                    successMsg.innerHTML = `
                        <i class="fas fa-check-circle"></i>
                        <p>Thank you for your message! We will contact you soon.</p>
                    `;
                    contactForm.parentNode.insertBefore(successMsg, contactForm.nextSibling);
                    
                    // Reset form
                    setTimeout(() => {
                        contactForm.reset();
                        submitBtn.disabled = false;
                        submitBtn.innerHTML = 'Send Message';
                    }, 2000);
                }, 1500);
            }
        });
        
        function isValidEmail(email) {
            const re = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
            return re.test(email);
        }
    }
});
// Blog page specific functionality
document.addEventListener('DOMContentLoaded', function() {
    // Category filter
    const categoryLinks = document.querySelectorAll('.category-list a');
    
    categoryLinks.forEach(link => {
        link.addEventListener('click', function(e) {
            e.preventDefault();
            
            // Update active state
            categoryLinks.forEach(l => l.classList.remove('active'));
            this.classList.add('active');
            
            // In a real implementation, this would filter blog posts via AJAX
            // For this demo, we'll just simulate loading
            const blogPosts = document.querySelector('.blog-posts');
            blogPosts.style.opacity = '0.5';
            
            setTimeout(() => {
                blogPosts.style.opacity = '1';
            }, 500);
        });
    });
    
    // Tag cloud interaction
    const tagLinks = document.querySelectorAll('.tag-cloud a');
    
    tagLinks.forEach(link => {
        link.addEventListener('click', function(e) {
            e.preventDefault();
            
            // In a real implementation, this would filter by tag
            tagLinks.forEach(l => l.classList.remove('active'));
            this.classList.add('active');
            
            const blogPosts = document.querySelector('.blog-posts');
            blogPosts.style.opacity = '0.5';
            
            setTimeout(() => {
                blogPosts.style.opacity = '1';
            }, 500);
        });
    });
    
    // Newsletter form
    const newsletterForm = document.querySelector('.newsletter-form');
    
    if (newsletterForm) {
        newsletterForm.addEventListener('submit', function(e) {
            e.preventDefault();
            const email = this.querySelector('input[type="email"]');
            
            if (email.value.trim() === '' || !email.validity.valid) {
                email.style.borderColor = '#dc3545';
                return;
            }
            
            const submitBtn = this.querySelector('button');
            submitBtn.disabled = true;
            submitBtn.innerHTML = '<i class="fas fa-spinner fa-spin"></i> Subscribing...';
            
            // Simulate subscription
            setTimeout(() => {
                submitBtn.innerHTML = '<i class="fas fa-check"></i> Subscribed!';
                email.value = '';
                
                // Show success message
                const successMsg = document.createElement('div');
                successMsg.className = 'newsletter-success';
                successMsg.innerHTML = '<p>Thank you for subscribing to our newsletter!</p>';
                this.parentNode.appendChild(successMsg);
                
                setTimeout(() => {
                    submitBtn.disabled = false;
                    submitBtn.innerHTML = 'Subscribe';
                    successMsg.remove();
                }, 3000);
            }, 1500);
        });
    }
});
// Contact page specific functionality
document.addEventListener('DOMContentLoaded', function() {
    // Form validation
    const contactForm = document.getElementById('contactForm');
    
    if (contactForm) {
        contactForm.addEventListener('submit', function(e) {
            e.preventDefault();
            
            let isValid = true;
            
            // Validate name
            const name = this.querySelector('#name');
            if (name.value.trim() === '') {
                name.closest('.form-group').classList.add('error');
                isValid = false;
            } else {
                name.closest('.form-group').classList.remove('error');
            }
            
            // Validate email
            const email = this.querySelector('#email');
            const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
            if (email.value.trim() === '' || !emailRegex.test(email.value)) {
                email.closest('.form-group').classList.add('error');
                isValid = false;
            } else {
                email.closest('.form-group').classList.remove('error');
            }
            
            // Validate subject
            const subject = this.querySelector('#subject');
            if (subject.value === null || subject.value === '') {
                subject.closest('.form-group').classList.add('error');
                isValid = false;
            } else {
                subject.closest('.form-group').classList.remove('error');
            }
            
            // Validate message
            const message = this.querySelector('#message');
            if (message.value.trim() === '') {
                message.closest('.form-group').classList.add('error');
                isValid = false;
            } else {
                message.closest('.form-group').classList.remove('error');
            }
            
            if (isValid) {
                const submitBtn = this.querySelector('button[type="submit"]');
                submitBtn.disabled = true;
                submitBtn.innerHTML = '<i class="fas fa-spinner fa-spin"></i> Sending...';
                
                // Simulate form submission (in a real implementation, this would be AJAX)
                setTimeout(() => {
                    submitBtn.innerHTML = '<i class="fas fa-check"></i> Sent!';
                    
                    // Show success message
                    const successMsg = document.createElement('div');
                    successMsg.className = 'form-success';
                    successMsg.innerHTML = `
                        <i class="fas fa-check-circle"></i>
                        <p>Thank you for your message! We will contact you soon.</p>
                    `;
                    contactForm.parentNode.insertBefore(successMsg, contactForm.nextSibling);
                    
                    // Reset form
                    setTimeout(() => {
                        contactForm.reset();
                        submitBtn.disabled = false;
                        submitBtn.innerHTML = 'Send Message';
                        successMsg.remove();
                    }, 3000);
                }, 1500);
            }
        });
    }
    
    // Google Map interaction
    const mapIframe = document.querySelector('.contact-map iframe');
    if (mapIframe) {
        mapIframe.addEventListener('load', function() {
            // Map loaded
            console.log('Map loaded successfully');
        });
    }
});
// Products page specific functionality
document.addEventListener('DOMContentLoaded', function() {
    // Product filtering
    const categoryFilter = document.getElementById('category-filter');
    const industryFilter = document.getElementById('industry-filter');
    const searchInput = document.getElementById('product-search');
    const productCards = document.querySelectorAll('.product-card');
    
    function filterProducts() {
        const categoryValue = categoryFilter.value;
        const industryValue = industryFilter.value;
        const searchValue = searchInput.value.toLowerCase();
        
        productCards.forEach(card => {
            const cardCategory = card.getAttribute('data-category');
            const cardIndustry = card.getAttribute('data-industry');
            const cardTitle = card.querySelector('h3 a').textContent.toLowerCase();
            const cardDesc = card.querySelector('.product-category').textContent.toLowerCase();
            
            const categoryMatch = categoryValue === 'all' || cardCategory === categoryValue;
            const industryMatch = industryValue === 'all' || cardIndustry === industryValue;
            const searchMatch = searchValue === '' || 
                cardTitle.includes(searchValue) || 
                cardDesc.includes(searchValue);
            
            if (categoryMatch && industryMatch && searchMatch) {
                card.style.display = 'block';
                setTimeout(() => {
                    card.style.opacity = '1';
                    card.style.transform = 'translateY(0)';
                }, 50);
            } else {
                card.style.opacity = '0';
                card.style.transform = 'translateY(20px)';
                setTimeout(() => {
                    card.style.display = 'none';
                }, 300);
            }
        });
    }
    
    categoryFilter.addEventListener('change', filterProducts);
    industryFilter.addEventListener('change', filterProducts);
    searchInput.addEventListener('input', filterProducts);
    
    // Load more products
    const loadMoreBtn = document.getElementById('load-more');
    if (loadMoreBtn) {
        loadMoreBtn.addEventListener('click', function() {
            this.disabled = true;
            this.innerHTML = '<i class="fas fa-spinner fa-spin"></i> Loading...';
            
            // Simulate loading more products
            setTimeout(() => {
                // In a real implementation, this would fetch more products via AJAX
                // For this demo, we'll just clone some existing products
                const productsGrid = document.querySelector('.products-grid');
                const existingProducts = document.querySelectorAll('.product-card');
                
                existingProducts.forEach(product => {
                    if (productsGrid.children.length < 12) { // Limit to 12 products for demo
                        const clone = product.cloneNode(true);
                        productsGrid.appendChild(clone);
                    }
                });
                
                this.disabled = false;
                this.innerHTML = 'Load More Products';
                
                // Hide button if we've reached the max
                if (productsGrid.children.length >= 12) {
                    this.style.display = 'none';
                }
            }, 1000);
        });
    }
    
    // Product card hover effect
    productCards.forEach(card => {
        card.style.opacity = '0';
        card.style.transform = 'translateY(20px)';
        card.style.transition = 'opacity 0.5s ease, transform 0.5s ease';
        
        // Animate in when they come into view
        const observer = new IntersectionObserver((entries) => {
            entries.forEach(entry => {
                if (entry.isIntersecting) {
                    entry.target.style.opacity = '1';
                    entry.target.style.transform = 'translateY(0)';
                    observer.unobserve(entry.target);
                }
            });
        }, { threshold: 0.1 });
        
        observer.observe(card);
    });
});
// Add hover effects to product items
document.querySelectorAll('.product-item').forEach(item => {
    item.addEventListener('mouseenter', function() {
        this.querySelector('.product-link i:last-child').style.transform = 'translateX(3px)';
        this.querySelector('.product-link i:last-child').style.opacity = '1';
    });
    
    item.addEventListener('mouseleave', function() {
        this.querySelector('.product-link i:last-child').style.transform = 'translateX(0)';
        this.querySelector('.product-link i:last-child').style.opacity = '0.7';
    });
});

// Mobile accordion functionality for product list
if (window.innerWidth < 992) {
    const sidebarTitle = document.querySelector('.sidebar-title');
    const productList = document.querySelector('.product-list');
    const viewAllBtn = document.querySelector('.btn-view-all');
    
    let isExpanded = false;
    
    sidebarTitle.addEventListener('click', function() {
        if (isExpanded) {
            productList.style.maxHeight = '0';
            viewAllBtn.style.opacity = '0';
            viewAllBtn.style.visibility = 'hidden';
            this.querySelector('i').style.transform = 'rotate(0deg)';
        } else {
            productList.style.maxHeight = productList.scrollHeight + 'px';
            viewAllBtn.style.opacity = '1';
            viewAllBtn.style.visibility = 'visible';
            this.querySelector('i').style.transform = 'rotate(180deg)';
        }
        isExpanded = !isExpanded;
    });
    
    // Add chevron icon to title for mobile
    const chevron = document.createElement('i');
    chevron.className = 'fas fa-chevron-down';
    chevron.style.transition = 'transform 0.3s ease';
    chevron.style.marginLeft = '10px';
    sidebarTitle.appendChild(chevron);
    
    // Initial state
    productList.style.maxHeight = '0';
    productList.style.overflow = 'hidden';
    productList.style.transition = 'max-height 0.3s ease';
    viewAllBtn.style.opacity = '0';
    viewAllBtn.style.visibility = 'hidden';
    viewAllBtn.style.transition = 'opacity 0.3s ease, visibility 0.3s ease';
}
// Hero Slider Functionality
let currentSlide = 0;
const slides = document.querySelectorAll('.hero-slide');
const dots = document.querySelectorAll('.dot');

function showSlide(n) {
    slides.forEach(slide => slide.classList.remove('active'));
    dots.forEach(dot => dot.classList.remove('active'));
    
    currentSlide = (n + slides.length) % slides.length;
    slides[currentSlide].classList.add('active');
    dots[currentSlide].classList.add('active');
}

function nextSlide() {
    showSlide(currentSlide + 1);
}

// Auto-rotate slides every 5 seconds
let slideInterval = setInterval(nextSlide, 5000);

// Initialize first slide
showSlide(0);

// Add click event for dots
dots.forEach(dot => {
    dot.addEventListener('click', function() {
        clearInterval(slideInterval);
        showSlide(parseInt(this.dataset.slide));
        slideInterval = setInterval(nextSlide, 5000);
    });
});
// Highlight current section in sidebar
document.addEventListener('DOMContentLoaded', function() {
    const sidebarLinks = document.querySelectorAll('.product-list a');
    const sections = document.querySelectorAll('.category-section');
    
    function highlightSidebarLink() {
        let fromTop = window.scrollY + 150;
        
        sections.forEach(section => {
            if (section.offsetTop <= fromTop && 
                section.offsetTop + section.offsetHeight > fromTop) {
                const id = section.getAttribute('id');
                
                sidebarLinks.forEach(link => {
                    link.classList.remove('active');
                    const href = link.getAttribute('href').split('#')[1];
                    if (href === id) {
                        link.classList.add('active');
                    }
                });
            }
        });
    }
    
    window.addEventListener('scroll', highlightSidebarLink);
    highlightSidebarLink(); // Run once on page load
});