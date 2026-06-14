document.addEventListener('DOMContentLoaded', () => {
    // 1. Initialize Lucide Icons
    if (typeof lucide !== 'undefined') {
        lucide.createIcons();
    }

    // 2. Typing Animation Logic
    const words = ["AI & ML Student", "Python Developer", "Data Science Analyst"];
    const typingTextElement = document.getElementById('typing-text');
    let wordIndex = 0;
    let charIndex = 0;
    let isDeleting = false;
    let typingSpeed = 100;

    function typeEffect() {
        const currentWord = words[wordIndex];
        
        if (isDeleting) {
            // Delete characters
            typingTextElement.textContent = currentWord.substring(0, charIndex - 1);
            charIndex--;
            typingSpeed = 50; // Faster delete speed
        } else {
            // Write characters
            typingTextElement.textContent = currentWord.substring(0, charIndex + 1);
            charIndex++;
            typingSpeed = 150; // Standard typing speed
        }

        // Handle transitions between words
        if (!isDeleting && charIndex === currentWord.length) {
            // Word fully typed, pause before deleting
            typingSpeed = 2000;
            isDeleting = true;
        } else if (isDeleting && charIndex === 0) {
            // Word fully deleted, move to the next
            isDeleting = false;
            wordIndex = (wordIndex + 1) % words.length;
            typingSpeed = 500; // Pause before starting new word
        }

        setTimeout(typeEffect, typingSpeed);
    }

    // Start typing loop
    if (typingTextElement) {
        setTimeout(typeEffect, 1000);
    }

    // 3. Theme Toggle (Dark / Light Mode)
    const themeToggleBtn = document.getElementById('theme-toggle-btn');
    const htmlElement = document.documentElement;

    // Load saved theme or fall back to dark (since dark is preferred for this look)
    const savedTheme = localStorage.getItem('portfolio-theme') || 'dark';
    htmlElement.setAttribute('data-theme', savedTheme);

    if (themeToggleBtn) {
        themeToggleBtn.addEventListener('click', () => {
            const currentTheme = htmlElement.getAttribute('data-theme');
            const newTheme = currentTheme === 'dark' ? 'light' : 'dark';
            
            htmlElement.setAttribute('data-theme', newTheme);
            localStorage.setItem('portfolio-theme', newTheme);
        });
    }

    // 4. Mobile Navigation Menu Toggle
    const mobileMenuToggle = document.getElementById('mobile-menu-toggle');
    const navMenu = document.getElementById('nav-menu');
    const navLinks = document.querySelectorAll('.nav-link');

    if (mobileMenuToggle && navMenu) {
        mobileMenuToggle.addEventListener('click', () => {
            navMenu.classList.toggle('open');
            
            // Toggle icons in mobile button
            const isMenuOpen = navMenu.classList.contains('open');
            const menuIcon = mobileMenuToggle.querySelector('.menu-icon');
            const closeIcon = mobileMenuToggle.querySelector('.close-icon');
            
            if (isMenuOpen) {
                menuIcon.style.display = 'none';
                closeIcon.style.display = 'block';
            } else {
                menuIcon.style.display = 'block';
                closeIcon.style.display = 'none';
            }
        });

        // Close menu when a link is clicked
        navLinks.forEach(link => {
            link.addEventListener('click', () => {
                navMenu.classList.remove('open');
                const menuIcon = mobileMenuToggle.querySelector('.menu-icon');
                const closeIcon = mobileMenuToggle.querySelector('.close-icon');
                if (menuIcon && closeIcon) {
                    menuIcon.style.display = 'block';
                    closeIcon.style.display = 'none';
                }
            });
        });
    }

    // 5. Scroll Active Links Highlighter (Scrollspy)
    const sections = document.querySelectorAll('section');

    function highlightNavigation() {
        let scrollPosition = window.scrollY + 120; // Offset for header height

        sections.forEach(section => {
            const sectionTop = section.offsetTop;
            const sectionHeight = section.offsetHeight;
            const sectionId = section.getAttribute('id');

            if (scrollPosition >= sectionTop && scrollPosition < sectionTop + sectionHeight) {
                navLinks.forEach(link => {
                    link.classList.remove('active');
                    if (link.getAttribute('href') === `#${sectionId}`) {
                        link.classList.add('active');
                    }
                });
            }
        });

        // Special case for top of the page
        if (window.scrollY < 100) {
            navLinks.forEach(link => link.classList.remove('active'));
        }
    }

    window.addEventListener('scroll', highlightNavigation);

    // 6. Copy Email to Clipboard Action
    const copyEmailBtn = document.getElementById('copy-email-btn');
    const emailText = document.getElementById('email-text');
    const copyText = document.getElementById('copy-text');

    if (copyEmailBtn && emailText && copyText) {
        copyEmailBtn.addEventListener('click', () => {
            const emailAddress = emailText.textContent.trim();
            
            navigator.clipboard.writeText(emailAddress).then(() => {
                // Visual feedback
                copyText.textContent = "Copied!";
                const copyBtnIcon = copyEmailBtn.querySelector('i');
                
                // Swap icon temporary to checkmark
                if (copyBtnIcon) {
                    copyBtnIcon.setAttribute('data-lucide', 'check');
                    if (typeof lucide !== 'undefined') {
                        lucide.createIcons();
                    }
                }
                
                // Reset after 2 seconds
                setTimeout(() => {
                    copyText.textContent = "Copy Email";
                    if (copyBtnIcon) {
                        copyBtnIcon.setAttribute('data-lucide', 'copy');
                        if (typeof lucide !== 'undefined') {
                            lucide.createIcons();
                        }
                    }
                }, 2000);
            }).catch(err => {
                console.error('Failed to copy text: ', err);
            });
        });
    }
});
