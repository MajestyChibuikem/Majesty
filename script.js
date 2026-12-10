// Portfolio JavaScript - Minimal and Purposeful
// Following the principle of "sophisticated simplicity"

// Loading screen handler
window.addEventListener('load', function() {
    const loadingScreen = document.getElementById('loadingScreen');

    // Wait for the animation to complete (2s) plus a small buffer
    setTimeout(() => {
        loadingScreen.classList.add('fade-out');
        document.body.classList.remove('loading');

        // Remove from DOM after fade out completes
        setTimeout(() => {
            loadingScreen.style.display = 'none';
        }, 500);
    }, 2200); // 2s animation + 200ms buffer
});

document.addEventListener('DOMContentLoaded', function() {
    // Mobile menu functionality
    const mobileMenuToggle = document.querySelector('.mobile-menu-toggle');
    const navMenu = document.querySelector('.nav-menu');
    const navOverlay = document.querySelector('.nav-overlay');
    const navLinks = document.querySelectorAll('.nav-link[href^="#"]');

    function closeMobileMenu() {
        mobileMenuToggle.classList.remove('active');
        navMenu.classList.remove('active');
        navOverlay.classList.remove('active');
        mobileMenuToggle.setAttribute('aria-expanded', 'false');
        document.body.style.overflow = '';
    }

    function openMobileMenu() {
        mobileMenuToggle.classList.add('active');
        navMenu.classList.add('active');
        navOverlay.classList.add('active');
        mobileMenuToggle.setAttribute('aria-expanded', 'true');
        document.body.style.overflow = 'hidden';
    }

    if (mobileMenuToggle) {
        mobileMenuToggle.addEventListener('click', function() {
            const isActive = this.classList.contains('active');
            if (isActive) {
                closeMobileMenu();
            } else {
                openMobileMenu();
            }
        });
    }

    if (navOverlay) {
        navOverlay.addEventListener('click', closeMobileMenu);
    }

    // Smooth scrolling for navigation links
    
    navLinks.forEach(link => {
        link.addEventListener('click', function(e) {
            e.preventDefault();

            const targetId = this.getAttribute('href');
            const targetSection = document.querySelector(targetId);

            if (targetSection) {
                const headerHeight = document.querySelector('.header').offsetHeight;
                const targetPosition = targetSection.offsetTop - headerHeight - 20;

                window.scrollTo({
                    top: targetPosition,
                    behavior: 'smooth'
                });

                // Close mobile menu after clicking a link
                closeMobileMenu();
            }
        });
    });
    
    // Header scroll effect
    const header = document.querySelector('.header');

    function updateHeader() {
        const currentScrollY = window.scrollY;
        
        if (currentScrollY > 100) {
            header.style.backgroundColor = 'rgba(255, 255, 255, 0.98)';
            header.style.boxShadow = '0 1px 3px rgba(0, 0, 0, 0.1)';
        } else {
            header.style.backgroundColor = 'rgba(255, 255, 255, 0.95)';
            header.style.boxShadow = 'none';
        }
    }
    
    // Throttled scroll event
    let ticking = false;
    function requestTick() {
        if (!ticking) {
            requestAnimationFrame(updateHeader);
            ticking = true;
        }
    }
    
    function handleScroll() {
        requestTick();
        ticking = false;
    }
    
    window.addEventListener('scroll', handleScroll, { passive: true });
    
    // Intersection Observer for subtle animations
    const observerOptions = {
        threshold: 0.1,
        rootMargin: '0px 0px -50px 0px'
    };
    
    const observer = new IntersectionObserver(function(entries) {
        entries.forEach(entry => {
            if (entry.isIntersecting) {
                entry.target.style.opacity = '1';
                entry.target.style.transform = 'translateY(0)';
            }
        });
    }, observerOptions);
    
    // Observe sections for subtle entrance animations
    const sections = document.querySelectorAll('section');
    sections.forEach(section => {
        section.style.opacity = '0';
        section.style.transform = 'translateY(20px)';
        section.style.transition = 'opacity 0.6s ease-out, transform 0.6s ease-out';
        observer.observe(section);
    });
    
    // Set initial state for hero section
    const heroSection = document.querySelector('.hero');
    if (heroSection) {
        heroSection.style.opacity = '1';
        heroSection.style.transform = 'translateY(0)';
    }
    
    // Keyboard navigation enhancement
    document.addEventListener('keydown', function(e) {
        // Skip to main content with Tab key
        if (e.key === 'Tab' && e.target === document.body) {
            const main = document.querySelector('main');
            if (main) {
                main.focus();
                main.scrollIntoView({ behavior: 'smooth' });
            }
        }
    });
    
    // Add focus management for better accessibility
    const focusableElements = document.querySelectorAll(
        'a[href], button, input, textarea, select, [tabindex]:not([tabindex="-1"])'
    );
    
    focusableElements.forEach(element => {
        element.addEventListener('focus', function() {
            this.style.outline = '2px solid var(--color-primary)';
            this.style.outlineOffset = '2px';
        });
        
        element.addEventListener('blur', function() {
            this.style.outline = 'none';
        });
    });
    
    // Performance optimization: Lazy load images
    const images = document.querySelectorAll('img[loading="lazy"]');
    
    if ('IntersectionObserver' in window) {
        const imageObserver = new IntersectionObserver(function(entries) {
            entries.forEach(entry => {
                if (entry.isIntersecting) {
                    const img = entry.target;
                    img.style.opacity = '0';
                    img.style.transition = 'opacity 0.3s ease-in-out';
                    
                    img.onload = function() {
                        img.style.opacity = '1';
                    };
                    
                    imageObserver.unobserve(img);
                }
            });
        });
        
        images.forEach(img => imageObserver.observe(img));
    }
    
    // Add subtle hover effects for interactive elements
    const interactiveElements = document.querySelectorAll('.project-card, .timeline-content, .expertise-category');
    
    interactiveElements.forEach(element => {
        element.addEventListener('mouseenter', function() {
            this.style.transform = 'translateY(-2px)';
        });
        
        element.addEventListener('mouseleave', function() {
            this.style.transform = 'translateY(0)';
        });
    });
    
    // Project Modal Functionality
    const modal = document.getElementById('projectModal');
    const modalTitle = document.getElementById('modalTitle');
    const modalImage = document.getElementById('modalImage');
    const modalDescription = document.getElementById('modalDescription');
    const modalTech = document.getElementById('modalTech');
    const modalGitHubLink = document.getElementById('modalGitHubLink');
    const modalClose = document.querySelector('.modal-close');
    const modalOverlay = document.querySelector('.modal-overlay');
    const projectSlider = document.getElementById('projectSlider');
    const sliderTrack = document.getElementById('sliderTrack');
    const sliderIndicators = document.getElementById('sliderIndicators');
    const prevBtn = document.getElementById('prevBtn');
    const nextBtn = document.getElementById('nextBtn');
    const currentSlideSpan = document.getElementById('currentSlide');
    const totalSlidesSpan = document.getElementById('totalSlides');
    
    // Check if modal elements exist
    if (!modal || !modalClose || !modalOverlay) {
        console.error('Modal elements not found');
    }

    // Check if slider elements exist
    if (!projectSlider || !sliderTrack || !sliderIndicators || !prevBtn || !nextBtn) {
        console.error('Slider elements not found');
        console.log('projectSlider:', projectSlider);
        console.log('sliderTrack:', sliderTrack);
        console.log('sliderIndicators:', sliderIndicators);
        console.log('prevBtn:', prevBtn);
        console.log('nextBtn:', nextBtn);
    }
    
    // Project data
    const projectData = {
        'token-launchpad': {
            title: 'Token Launch Pad',
            image: 'img/web3/TokenlaunchPad/Screenshot 2025-09-07 at 12.44.01.png',
            images: [
                { src: 'img/web3/TokenlaunchPad/Screenshot 2025-09-07 at 12.44.01.png', alt: 'Token Launchpad Main', title: 'Main' },
                { src: 'img/web3/TokenlaunchPad/Screenshot 2025-09-07 at 12.45.50.png', alt: '', title: '' },
                { src: 'img/web3/TokenlaunchPad/Screenshot 2025-09-07 at 12.46.02.png', alt: '', title: '' },
                { src: 'img/web3/TokenlaunchPad/Screenshot 2025-09-07 at 12.46.10.png', alt: '', title: '' },
                { src: 'img/web3/TokenlaunchPad/Screenshot 2025-09-07 at 12.46.19.png', alt: '', title: '' }
            ],
            description: 'Comprehensive Web3 platform for token launches with integrated DeFi features. Built with React, Solidity, and advanced smart contract architecture. Features include no-code token creation, tokenomics calculator, vesting schedules, and multi-chain deployment support.',
            tech: ['React', 'Solidity', 'Web3', 'Ethers.js', 'Next.js', 'TypeScript', 'Tailwind CSS', 'Hardhat'],
            github: 'https://github.com/MajestyChibuikem/TokenLaunchpad'
        },
        'buytree': {
            title: 'BuyTree - AI-Powered Campus Marketplace',
            image: 'img/buytree/HomePage.png',
            images: [
                { src: 'img/buytree/HomePage.png', alt: 'BuyTree - Home Page', title: 'BuyTree - AI-Powered Campus Marketplace' },
                { src: 'img/buytree/page1.png', alt: '', title: 'BuyTree - AI-Powered Campus Marketplace' },
                { src: 'img/buytree/page2.png', alt: '', title: 'BuyTree - AI-Powered Campus Marketplace' },
                { src: 'img/buytree/page3.png', alt: '', title: 'BuyTree - AI-Powered Campus Marketplace' }
            ],
            description: 'A full-stack campus marketplace connecting student sellers with buyers at Nigerian universities, with six Claude AI integrations layered on top. Buyers get an order-aware support chatbot (Claude Haiku) that pulls their last five orders as context. Sellers get AI-written product descriptions and real-time auto-categorisation. Admins get background review-authenticity checks, automated dispute triage where Claude Sonnet reads the full order and returns a summary, likely fault, suggested resolution and confidence score, and a cron job that runs every six hours to flag likely off-platform transactions and email alerts.',
            tech: ['React', 'Express', 'Node.js', 'PostgreSQL', 'Anthropic Claude API', 'Claude Haiku', 'Claude Sonnet', 'REST API'],
            github: 'https://github.com/MajestyChibuikem/buyTree'
        },
        'nft-marketplace': {
            title: 'NFT Marketplace',
            image: 'img/web3/nftAfia/Screenshot 2025-09-07 at 12.42.09.png',
            images: [
                { src: 'img/web3/nftAfia/Screenshot 2025-09-07 at 12.42.09.png', alt: 'NFT Marketplace', title: 'NFT Marketplace' }
            ],
            description: 'Full-featured NFT marketplace with minting, trading, and auction capabilities. Built with modern Web3 stack and optimized for gas efficiency. Includes IPFS integration for decentralized storage and RainbowKit for seamless wallet connections.',
            tech: ['React', 'RainbowKit', 'IPFS', 'Hardhat', 'Solidity', 'Web3', 'TypeScript'],
            github: 'https://github.com/MajestyChibuikem/nft-marketplace'
        },
        'gohub': {
            title: 'GOHUB Mobile App',
            image: 'img/gohub/Screenshot_1755545838.png',
            images: [
                { src: 'img/gohub/Screenshot_1755545838.png', alt: 'GoHub Light Mode - Home Screen', title: 'GOHUB Mobile App' },
                { src: 'img/gohub/Screenshot_1756793501.png', alt: 'GoHub Dark Mode - Home Screen', title: 'GOHUB Mobile App' },
                { src: 'img/gohub/IMG_6659.png', alt: 'GoHub App Screenshot', title: 'GOHUB Mobile App' },
                { src: 'img/gohub/IMG_6660.png', alt: 'GoHub App Screenshot', title: 'GOHUB Mobile App' },
                { src: 'img/gohub/IMG_6661.png', alt: 'GoHub App Screenshot', title: 'GOHUB Mobile App' },
                { src: 'img/gohub/IMG_6662.png', alt: 'GoHub App Screenshot', title: 'GOHUB Mobile App' }
            ],
            description: 'The campus mobile app Godfrey Okoye University uses for prayers, hymns and university resources, live in production. Built with React Native for iOS and Android, with offline support so content works without a connection, and light and dark themes.',
            tech: ['React Native', 'Expo', 'TypeScript', 'AsyncStorage', 'Cross-platform'],
            github: 'https://github.com/MajestyChibuikem/Gohub'
        },
        'normal-human': {
            title: 'Normal Human - AI Email Client',
            image: 'img/normal-human/landing.png',
            images: [
                { src: 'img/normal-human/landing.png', alt: 'Landing', title: 'Normal Human - AI Email Client' },
                { src: 'img/normal-human/landing2.png', alt: 'Landing 2', title: 'Normal Human - AI Email Client' },
                { src: 'img/normal-human/askAI.png', alt: 'Ask AI', title: 'Normal Human - AI Email Client' },
                { src: 'img/normal-human/compose.png', alt: 'Compose', title: 'Normal Human - AI Email Client' },
                { src: 'img/normal-human/inbox.png', alt: 'Inbox', title: 'Normal Human - AI Email Client' }
            ],
            description: 'A production-ready SaaS email client that connects to Gmail through the Nylas API with a full OAuth flow and incremental delta-sync for large mailboxes. Every email is embedded at sync time into an Orama index, so users can ask GPT-4 questions about their whole inbox history with no cold start. An inline compose copilot streams ghost-text suggestions you accept with Tab, and hybrid search combines BM25 full-text with OpenAI embedding similarity. Stripe subscriptions power a free tier (50 AI interactions a day) and an unlimited premium tier, across 15+ tRPC endpoints and a resizable three-panel UI.',
            tech: ['Next.js 14', 'TypeScript', 'OpenAI GPT-4', 'Nylas', 'Orama', 'tRPC', 'Stripe', 'Clerk', 'RAG'],
            github: 'https://github.com/MajestyChibuikem/normal-human'
        },
        'ats': {
            title: 'AI Student Analytics Platform (SSAS)',
            image: 'img/ats/Dashboard.png',
            images: [
                { src: 'img/ats/Dashboard.png', alt: 'Dashboard Overview - Real-time Analytics', title: 'AI Student Analytics Platform (SSAS)' },
                { src: 'img/ats/Students.png', alt: 'Students Management Interface', title: 'AI Student Analytics Platform (SSAS)' },
                { src: 'img/ats/Teachers.png', alt: 'Teachers Dashboard', title: 'AI Student Analytics Platform (SSAS)' }
            ],
            description: 'A machine-learning platform that predicts which students are at risk of falling behind with 87% accuracy, processing over 10,000 data points a day. Automated alerts notify educators when a student\'s metrics cross warning thresholds, flagging at-risk students about three weeks earlier than traditional methods. Role-based dashboards give teachers and students real-time charts, personalised recommendations and exportable reports, and the school saw a 23% improvement in student retention in the first semester.',
            tech: ['Node.js', 'Express', 'Chart.js', 'scikit-learn', 'Machine Learning', 'Role-based Dashboards'],
            github: 'https://github.com/MajestyChibuikem/ATS'
        },
        'dio': {
            title: 'Dio - AI Developer Workspace',
            image: 'img/dio/dashboard.png',
            images: [
                { src: 'img/dio/dashboard.png', alt: 'Dashboard', title: 'Dio - AI Developer Workspace' },
                { src: 'img/dio/documentation.png', alt: 'Documentation', title: 'Dio - AI Developer Workspace' },
                { src: 'img/dio/meetingDetail.png', alt: 'Meeting Detail', title: 'Dio - AI Developer Workspace' },
                { src: 'img/dio/meetings.png', alt: 'Meetings', title: 'Dio - AI Developer Workspace' },
                { src: 'img/dio/visualize.png', alt: 'Visualize', title: 'Dio - AI Developer Workspace' },
                { src: 'img/dio/QandA.png', alt: 'Q and A', title: 'Dio - AI Developer Workspace' }
            ],
            description: 'A developer collaboration platform that clones a GitHub repository, embeds every file with OpenAI embeddings and auto-generates structured documentation. Developers ask plain-English questions about the codebase and get answers from vector search in under two seconds. Meeting recordings are transcribed with AssemblyAI, with chapters, timestamps and natural-language Q&A over what was discussed, and Mermaid diagrams map the repository\'s module structure. New engineers reported understanding codebases about three times faster than with a README alone.',
            tech: ['Next.js', 'TypeScript', 'FastAPI', 'Python', 'OpenAI', 'Weaviate', 'AssemblyAI', 'Docker'],
            github: 'https://github.com/MajestyChibuikem/dio'
        },
        'GoBoard-Technical-Showcase': {
            title: 'GoBoard - Student Project Showcase',
            image: 'img/goboard/discover.png',
            images: [
                { src: 'img/goboard/discover.png', alt: 'Discover Projects', title: 'GoBoard - Student Project Showcase' }
            ],
            description: 'GoBoard is the project showcase, open-source collaboration network and gamified builder curriculum for the Faculty of Computing & IT at Godfrey Okoye University. Every project links to a verified public GitHub repository, students can open projects to pull requests from peers, and XP, streaks and ranks reward consistent building through automated GitHub-graded quests. Campus design campaigns, student ID verification badges and prize payouts recognise standout work, and Gemini AI analyses submitted projects. Built with React 19, TypeScript, Tailwind CSS v4 and Vite on Firebase (Firestore and Auth), with Firestore security rules and tests.',
            tech: ['React', 'TypeScript', 'Tailwind CSS', 'Vite', 'Firebase', 'Firestore', 'Google Gemini', 'Vitest'],
            github: 'https://github.com/MajestyChibuikem/goboard'
        }
    };
    
    // Slider functionality
    let currentSlideIndex = 0;
    let totalSlides = 0;
    
    function createSlider(images) {
        // Clear existing content
        sliderTrack.innerHTML = '';
        sliderIndicators.innerHTML = '';

        totalSlides = images.length;
        currentSlideIndex = 0;

        console.log('Creating slider with images:', images.map(img => img.src));

        // Create slides immediately without waiting for preload
        // This allows images to load progressively
        images.forEach((imageData, index) => {
            const slide = document.createElement('div');
            slide.className = 'slider-slide';

            const img = document.createElement('img');
            img.src = imageData.src;
            img.alt = imageData.alt;
            img.loading = 'eager';

            // Add loading indicator
            img.style.backgroundColor = '#f0f0f0';
            img.style.minHeight = '300px';

            // Log when images load or fail
            img.onload = () => {
                console.log(`Image ${index + 1} loaded:`, imageData.src);
            };
            img.onerror = () => {
                console.error(`Image ${index + 1} failed to load:`, imageData.src);
                img.alt = `Failed to load: ${imageData.title}`;
            };

            slide.appendChild(img);
            sliderTrack.appendChild(slide);

            // Create indicator
            const indicator = document.createElement('div');
            indicator.className = 'slider-indicator';
            if (index === 0) indicator.classList.add('active');
            indicator.addEventListener('click', () => goToSlide(index));
            sliderIndicators.appendChild(indicator);
        });

        // Update counter
        totalSlidesSpan.textContent = totalSlides;
        updateSlider();
        console.log('Slider created successfully');
    }
    
    function updateSlider() {
        const translateX = -currentSlideIndex * 100;
        sliderTrack.style.transform = `translateX(${translateX}%)`;
        
        // Update indicators
        const indicators = sliderIndicators.querySelectorAll('.slider-indicator');
        indicators.forEach((indicator, index) => {
            indicator.classList.toggle('active', index === currentSlideIndex);
        });
        
        // Update counter
        currentSlideSpan.textContent = currentSlideIndex + 1;
        
        // Update button states
        prevBtn.disabled = currentSlideIndex === 0;
        nextBtn.disabled = currentSlideIndex === totalSlides - 1;
    }
    
    function goToSlide(index) {
        if (index >= 0 && index < totalSlides) {
            currentSlideIndex = index;
            updateSlider();
        }
    }
    
    function nextSlide() {
        if (currentSlideIndex < totalSlides - 1) {
            currentSlideIndex++;
            updateSlider();
        }
    }
    
    function prevSlide() {
        if (currentSlideIndex > 0) {
            currentSlideIndex--;
            updateSlider();
        }
    }
    
    // Open modal function
    function openModal(projectId) {
        console.log('Opening modal for project:', projectId);
        const project = projectData[projectId];
        if (!project) {
            console.error('Project not found:', projectId);
            return;
        }

        console.log('Project data:', project);
        console.log('Has images array:', !!project.images);
        console.log('Images array length:', project.images ? project.images.length : 0);

        modalTitle.textContent = project.title;
        modalDescription.textContent = project.description;
        modalGitHubLink.href = project.github;

        // Check if project has multiple images
        if (project.images && project.images.length > 1) {
            console.log('Showing slider with', project.images.length, 'images');
            // Show slider for projects with multiple images
            modalImage.style.display = 'none';
            projectSlider.style.display = 'block';
            
            // Show loading state
            sliderTrack.innerHTML = '<div class="slider-loading">Loading images...</div>';
            sliderIndicators.innerHTML = '';
            totalSlidesSpan.textContent = '0';
            currentSlideSpan.textContent = '0';
            
            createSlider(project.images);
        } else {
            // Show single image for projects with one image
            modalImage.style.display = 'block';
            projectSlider.style.display = 'none';
            
            // Show loading state for single image
            modalImage.src = '';
            modalImage.alt = 'Loading...';
            modalImage.style.opacity = '0.5';
            
            // Preload the single image to prevent loading issues
            const img = new Image();
            img.onload = function() {
                modalImage.src = project.image;
                modalImage.alt = project.title;
                modalImage.style.opacity = '1';
            };
            img.onerror = function() {
                console.error('Failed to load project image:', project.image);
                modalImage.src = project.image; // Still try to set it
                modalImage.alt = project.title;
                modalImage.style.opacity = '1';
            };
            img.src = project.image;
        }
        
        // Clear and populate tech badges
        modalTech.innerHTML = '';
        project.tech.forEach(tech => {
            const badge = document.createElement('span');
            badge.className = 'tech-badge';
            badge.textContent = tech;
            modalTech.appendChild(badge);
        });
        
        // Show modal with animation
        modal.classList.add('active');
        document.body.style.overflow = 'hidden'; // Prevent background scrolling
        
        // Focus management for accessibility
        modalClose.focus();
        console.log('Modal opened successfully');
    }
    
    // Close modal function
    function closeModal() {
        console.log('Closing modal');
        modal.classList.remove('active');
        document.body.style.overflow = ''; // Restore scrolling
        
        // Reset modal display states
        modalImage.style.display = 'block';
        projectSlider.style.display = 'none';
        
        // Return focus to the button that opened the modal
        const activeButton = document.querySelector('.view-project-btn:focus');
        if (activeButton) {
            activeButton.focus();
        }
        console.log('Modal closed successfully');
    }
    
    // Event listeners for modal
    document.addEventListener('click', function(e) {
        // Open modal when clicking "View Project" buttons
        if (e.target.classList.contains('view-project-btn')) {
            e.preventDefault();
            const projectId = e.target.getAttribute('data-project');
            openModal(projectId);
        }
        
        // Close modal when clicking close button or overlay
        if (e.target === modalClose || e.target === modalOverlay) {
            closeModal();
        }
        
        // Slider navigation - check if click is on or within the buttons
        // Check if the clicked element or any parent is the next/prev button
        const nextButton = e.target.closest('.next-btn');
        const prevButton = e.target.closest('.prev-btn');

        if (nextButton) {
            e.preventDefault();
            e.stopPropagation();
            console.log('Next button clicked');
            nextSlide();
            return;
        }

        if (prevButton) {
            e.preventDefault();
            e.stopPropagation();
            console.log('Previous button clicked');
            prevSlide();
            return;
        }
    });
    
    // Direct event listener for close button
    modalClose.addEventListener('click', function(e) {
        e.preventDefault();
        closeModal();
    });
    
    // Direct event listener for overlay
    modalOverlay.addEventListener('click', function(e) {
        e.preventDefault();
        closeModal();
    });

    // Direct event listeners for slider buttons
    if (prevBtn) {
        prevBtn.addEventListener('click', function(e) {
            e.preventDefault();
            e.stopPropagation();
            console.log('Prev button clicked directly');
            prevSlide();
        });
    }

    if (nextBtn) {
        nextBtn.addEventListener('click', function(e) {
            e.preventDefault();
            e.stopPropagation();
            console.log('Next button clicked directly');
            nextSlide();
        });
    }
    
    // Close modal with Escape key and keyboard navigation
    document.addEventListener('keydown', function(e) {
        if (e.key === 'Escape' && modal.classList.contains('active')) {
            closeModal();
        }
        
        // Slider keyboard navigation
        if (modal.classList.contains('active') && projectSlider.style.display !== 'none') {
            if (e.key === 'ArrowLeft') {
                e.preventDefault();
                prevSlide();
            } else if (e.key === 'ArrowRight') {
                e.preventDefault();
                nextSlide();
            }
        }
    });
    
    // Prevent modal from closing when clicking inside modal content
    const modalContent = document.querySelector('.modal-content');
    if (modalContent) {
        modalContent.addEventListener('click', function(e) {
            e.stopPropagation();
        });
    }
    
    // Console message for developers
    console.log('%c👋 Hello Developer!', 'color: #2563eb; font-size: 16px; font-weight: bold;');
    console.log('%cThis portfolio was built with attention to detail and performance in mind.', 'color: #6c757d; font-size: 12px;');
    console.log('%cFeel free to explore the code and reach out if you have any questions!', 'color: #6c757d; font-size: 12px;');
    
    // Initialize random flash animation for tech logos
    initializeRandomFlash();
    
    // Initialize counter animation for stats
    initializeCounterAnimation();

    // Contact form handler
    const contactForm = document.getElementById('contactForm');
    if (contactForm) {
        contactForm.addEventListener('submit', function(e) {
            e.preventDefault();

            const submitButton = contactForm.querySelector('.form-submit');
            const originalButtonText = submitButton.innerHTML;

            // Get form data
            const formData = {
                name: document.getElementById('name').value,
                email: document.getElementById('email').value,
                subject: document.getElementById('subject').value,
                message: document.getElementById('message').value
            };

            // Show loading state
            submitButton.disabled = true;
            submitButton.innerHTML = '<span>Sending...</span>';

            // Create mailto link with form data
            const mailtoLink = `mailto:majestychibuikem@gmail.com?subject=${encodeURIComponent(formData.subject)}&body=${encodeURIComponent(
                `Name: ${formData.name}\nEmail: ${formData.email}\n\nMessage:\n${formData.message}`
            )}`;

            // Open mailto link
            window.location.href = mailtoLink;

            // Reset form after a short delay
            setTimeout(() => {
                contactForm.reset();
                submitButton.disabled = false;
                submitButton.innerHTML = originalButtonText;

                // Show success message
                alert('Email client opened! If it didn\'t open automatically, please email me directly at majestychibuikem@gmail.com Thanks!');
            }, 1000);
        });
    }
});

// Utility function for smooth scrolling (used by navigation)
function scrollToSection(sectionId) {
    const section = document.querySelector(sectionId);
    if (section) {
        const headerHeight = document.querySelector('.header').offsetHeight;
        const targetPosition = section.offsetTop - headerHeight - 20;
        
        window.scrollTo({
            top: targetPosition,
            behavior: 'smooth'
        });
    }
}

// Random flash animation for tech logos
function initializeRandomFlash() {
    const techTags = document.querySelectorAll('.tech-tag');
    
    techTags.forEach((tag, index) => {
        const logoOverlay = tag.querySelector('.tech-logo-overlay');
        
        if (logoOverlay) {
            // Random delay between 0.5-3 seconds for each logo
            const randomDelay = Math.random() * 2500 + 500;
            
            // Start the random flash cycle
            setTimeout(() => {
                startRandomFlash(logoOverlay);
            }, randomDelay + (index * 200)); // Stagger initial start times
        }
    });
}

function startRandomFlash(logoOverlay) {
    // Add flash class to trigger animation
    logoOverlay.classList.add('flash');
    
    // Remove flash class after animation completes
    setTimeout(() => {
        logoOverlay.classList.remove('flash');
    }, 1500);
    
    // Schedule next flash with random interval (3-8 seconds)
    const nextFlashDelay = Math.random() * 5000 + 3000;
    setTimeout(() => {
        startRandomFlash(logoOverlay);
    }, nextFlashDelay);
}

// Counter animation for stats
function initializeCounterAnimation() {
    const statNumbers = document.querySelectorAll('.stat-number[data-target]');
    let hasAnimated = false;
    
    function animateCounters() {
        if (hasAnimated) return;
        
        const aboutSection = document.querySelector('#about');
        if (!aboutSection) return;
        
        const rect = aboutSection.getBoundingClientRect();
        const isVisible = rect.top < window.innerHeight && rect.bottom > 0;
        
        if (isVisible) {
            hasAnimated = true;
            
            statNumbers.forEach((statNumber, index) => {
                const target = parseInt(statNumber.getAttribute('data-target'));
                const suffix = statNumber.getAttribute('data-suffix') || '';
                const duration = 2000; // 2 seconds
                const increment = target / (duration / 16); // 60fps
                let current = 0;
                
                // Stagger the start of each counter
                setTimeout(() => {
                    const timer = setInterval(() => {
                        current += increment;
                        if (current >= target) {
                            current = target;
                            clearInterval(timer);
                        }
                        statNumber.textContent = Math.floor(current) + suffix;
                    }, 16);
                }, index * 200); // 200ms delay between each counter
            });
        }
    }
    
    // Check on scroll
    window.addEventListener('scroll', animateCounters);
    
    // Check on page load in case section is already visible
    animateCounters();
}

// Export for potential module usage
if (typeof module !== 'undefined' && module.exports) {
    module.exports = { scrollToSection };
}
