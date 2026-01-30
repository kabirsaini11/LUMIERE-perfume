// Register GSAP plugins
gsap.registerPlugin(ScrollTrigger);

// Wait for DOM to be fully loaded
document.addEventListener('DOMContentLoaded', function() {
    
    // ============================================
    // Cache DOM elements
    // ============================================
    const bottle = document.querySelector('.bottle-image');
    const mainHeading = document.querySelector('.main-heading');
    const footerText = document.querySelector('.footer-text');
    const ctaButton = document.querySelector('.cta-button');
    const menuIcon = document.querySelector('.menu-icon');
    
    // ============================================
    // Bottle Animation - From Footer Bottom to Default Position
    // ============================================
    
    if (bottle) {
        // Set initial state: hidden and positioned at footer bottom
        gsap.set(bottle, {
            opacity: 0,
            top: 'auto',
            bottom: '10%',
            left: '60%',
            transform: 'translate(-50%, 0) rotate(15deg)',
            force3D: true // Enable hardware acceleration
        });
        
        // Create master timeline for coordinated animations
        const masterTimeline = gsap.timeline({
            defaults: { force3D: true } // Enable hardware acceleration for all animations
        });
        
        // Bottle animation
        masterTimeline.to(bottle, {
            opacity: 1,
            bottom: 'auto',
            top: '35%',
            transform: 'translate(-50%, -50%) rotate(15deg)',
            duration: 5,
            ease: 'elastic.out(1, 0.3)',
            delay: 1.5
        });
        
        // Start text animations just after bottle animation starts
        // Bottle starts at 1.5s, so text starts at 1.5s + 0.3s = 1.8s
        // Bottle finishes at 1.5s + 5s = 6.5s, text finishes well before that
        const textAnimationStart = 1.5 + 0.3; // Just a little delay after bottle starts
        
        // Animate heading, footer text, and CTA button
        if (mainHeading) {
            gsap.set(mainHeading, {
                opacity: 0,
                y: 100,
                force3D: true
            });
            
            masterTimeline.to(mainHeading, {
                opacity: 1,
                y: 0,
                duration: 1,
                ease: 'power3.out'
            }, textAnimationStart);
        }
        
        if (footerText) {
            gsap.set(footerText, {
                opacity: 0,
                y: 50,
                force3D: true
            });
            
            masterTimeline.to(footerText, {
                opacity: 1,
                y: 0,
                duration: 1,
                ease: 'power3.out'
            }, textAnimationStart + 0.1);
        }
        
        if (ctaButton) {
            gsap.set(ctaButton, {
                opacity: 0,
                y: 50,
                force3D: true
            });
            
            masterTimeline.to(ctaButton, {
                opacity: 1,
                y: 0,
                duration: 1.3, // Longer duration so it finishes after footer text
                ease: 'power3.out'
            }, textAnimationStart + 0.1); // Same start time as footer text
        }
    }
    
    // ============================================
    // Interactive Animations (Optimized)
    // ============================================
    
    // Menu icon hover animation
    if (menuIcon) {
        const menuHover = gsap.to(menuIcon, {
            scale: 1.1,
            rotation: 5,
            duration: 0.3,
            ease: 'power2.out',
            paused: true,
            force3D: true
        });
        
        const menuReset = gsap.to(menuIcon, {
            scale: 1,
            rotation: 0,
            duration: 0.3,
            ease: 'power2.out',
            paused: true,
            force3D: true
        });
        
        menuIcon.addEventListener('mouseenter', () => menuHover.play());
        menuIcon.addEventListener('mouseleave', () => menuReset.play());
    }
    
    // CTA button hover animation
    if (ctaButton) {
        const ctaHover = gsap.to(ctaButton, {
            scale: 1.05,
            y: -5,
            duration: 0.3,
            ease: 'power2.out',
            paused: true,
            force3D: true
        });
        
        const ctaReset = gsap.to(ctaButton, {
            scale: 1,
            y: 0,
            duration: 0.3,
            ease: 'power2.out',
            paused: true,
            force3D: true
        });
        
        ctaButton.addEventListener('mouseenter', () => ctaHover.play());
        ctaButton.addEventListener('mouseleave', () => ctaReset.play());
    }
    
    console.log('GSAP animations initialized!');
});
