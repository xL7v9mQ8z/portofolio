// Scroll Animation Utilities

/**
 * Initialize scroll-triggered fade-in animations
 * Call this from useEffect in App.js or individual components
 */
export const initScrollAnimations = () => {
    const observerOptions = {
        threshold: 0.1,
        rootMargin: '0px 0px -50px 0px'
    };

    const observer = new IntersectionObserver((entries) => {
        entries.forEach(entry => {
            if (entry.isIntersecting) {
                entry.target.classList.add('visible');
            }
        });
    }, observerOptions);

    // Observe elements with fade-in-scroll and pop-up-scroll classes
    document.querySelectorAll('.fade-in-scroll, .pop-up-scroll').forEach(el => {
        observer.observe(el);
    });

    return () => {
        observer.disconnect();
    };
};

/**
 * Initialize animated skill bars
 * Triggers skill bar animations when they come into viewport
 */
export const initSkillBarAnimations = () => {
    const skillObserver = new IntersectionObserver((entries) => {
        entries.forEach(entry => {
            if (entry.isIntersecting) {
                const progressBars = entry.target.querySelectorAll('.skill-progress');
                progressBars.forEach(bar => {
                    const width = bar.style.width;
                    bar.style.width = '0';
                    setTimeout(() => {
                        bar.style.width = width;
                    }, 100);
                });
                skillObserver.unobserve(entry.target);
            }
        });
    }, {
        threshold: 0.1,
        rootMargin: '0px 0px -50px 0px'
    });

    document.querySelectorAll('.skill-category').forEach(category => {
        skillObserver.observe(category);
    });

    return () => {
        skillObserver.disconnect();
    };
};

/**
 * Smooth scroll to element
 * @param {string} targetId - ID of the target element (without #)
 */
export const smoothScrollTo = (targetId) => {
    const target = document.getElementById(targetId);
    if (target) {
        target.scrollIntoView({
            behavior: 'smooth',
            block: 'start'
        });
    }
};
