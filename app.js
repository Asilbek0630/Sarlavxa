document.addEventListener('DOMContentLoaded', function() {
            // DOM Elements
            const nextBtn = document.getElementById('next');
            const prevBtn = document.getElementById('prev');
            const carousel = document.querySelector('.carousel');
            const slides = document.querySelectorAll('.carousel .list .item');
            const thumbnails = document.querySelectorAll('.thumbnail .item');
            const indicators = document.querySelectorAll('.indicators .indicator');
            const progressBar = document.querySelector('.progress-bar');
            
            // Configuration
            const autoPlayDelay = 5000; // 5 seconds
            const transitionSpeed = 500; // milliseconds
            
            // Current slide index
            let currentSlide = 0;
            let autoPlayInterval;
            
            // Initialize carousel
            function initCarousel() {
                updateCarousel();
                startAutoPlay();
                
                // Add event listeners
                nextBtn.addEventListener('click', nextSlide);
                prevBtn.addEventListener('click', prevSlide);
                
                // Thumbnail click events
                thumbnails.forEach((thumb, index) => {
                    thumb.addEventListener('click', () => {
                        goToSlide(index);
                    });
                });
                
                // Indicator click events
                indicators.forEach((indicator, index) => {
                    indicator.addEventListener('click', () => {
                        goToSlide(index);
                    });
                });
                
                // Pause autoplay on hover
                carousel.addEventListener('mouseenter', pauseAutoPlay);
                carousel.addEventListener('mouseleave', startAutoPlay);
            }
            
            // Next slide function
            function nextSlide() {
                currentSlide = (currentSlide + 1) % slides.length;
                updateCarousel();
                resetAutoPlay();
            }
            
            // Previous slide function
            function prevSlide() {
                currentSlide = (currentSlide - 1 + slides.length) % slides.length;
                updateCarousel();
                resetAutoPlay();
            }
            
            // Go to specific slide
            function goToSlide(index) {
                currentSlide = index;
                updateCarousel();
                resetAutoPlay();
            }
            
            // Update carousel display
            function updateCarousel() {
                // Update slides
                slides.forEach((slide, index) => {
                    slide.classList.toggle('active', index === currentSlide);
                });
                
                // Update thumbnails
                thumbnails.forEach((thumb, index) => {
                    thumb.classList.toggle('active', index === currentSlide);
                });
                
                // Update indicators
                indicators.forEach((indicator, index) => {
                    indicator.classList.toggle('active', index === currentSlide);
                });
                
                // Reset progress bar
                progressBar.style.width = '0%';
                setTimeout(() => {
                    progressBar.style.width = '100%';
                }, 10);
            }
            
            // Auto-play functionality
            function startAutoPlay() {
                clearInterval(autoPlayInterval);
                autoPlayInterval = setInterval(nextSlide, autoPlayDelay);
            }
            
            function pauseAutoPlay() {
                clearInterval(autoPlayInterval);
            }
            
            function resetAutoPlay() {
                pauseAutoPlay();
                startAutoPlay();
            }
            
            // Keyboard navigation
            document.addEventListener('keydown', (e) => {
                if (e.key === 'ArrowRight') {
                    nextSlide();
                } else if (e.key === 'ArrowLeft') {
                    prevSlide();
                }
            });
            
            // Touch swipe support for mobile
            let touchStartX = 0;
            let touchEndX = 0;
            
            carousel.addEventListener('touchstart', (e) => {
                touchStartX = e.changedTouches[0].screenX;
            });
            
            carousel.addEventListener('touchend', (e) => {
                touchEndX = e.changedTouches[0].screenX;
                handleSwipe();
            });
            
            function handleSwipe() {
                const swipeThreshold = 50;
                
                if (touchEndX < touchStartX - swipeThreshold) {
                    nextSlide();
                } else if (touchEndX > touchStartX + swipeThreshold) {
                    prevSlide();
                }
            }
            
            // Initialize the carousel
            initCarousel();
        });