document.addEventListener('DOMContentLoaded', () => {
    // 1. Mobile Menu Toggle
    const navBar = document.getElementById('navbar');
    const menuToggle = document.getElementById('mobile-menu-toggle');

    menuToggle.addEventListener('click', () => {
        navBar.classList.toggle('nav-open');
    });

    // 2. High-Impact Interactive Hover (Holographic Glow)
    document.querySelectorAll('.interactive-hover').forEach(element => {
        element.addEventListener('mouseenter', () => {
            element.classList.add('active-glow');
        });
        element.addEventListener('mouseleave', () => {
            element.classList.remove('active-glow');
        });
    });

    // 3. CTA Pulse Effect on Submission
    const contactForm = document.getElementById('contact-form');
    if (contactForm) {
        const submitButton = contactForm.querySelector('.submit-pulse');
        
        contactForm.addEventListener('submit', (e) => {
            e.preventDefault();
            
            // Add pulse class for animation
            submitButton.classList.add('submit-animation');
            submitButton.disabled = true;
            
            // Generate a temporary status message
            const statusMessage = document.createElement('p');
            statusMessage.textContent = 'Connection Initialized... Data Transmitting.';
            statusMessage.style.color = 'var(--color-primary-accent)';
            statusMessage.style.marginTop = '20px';
            contactForm.appendChild(statusMessage);

            // Simulate Network delay
            setTimeout(() => {
                // Successful response
                alert("Secure Connection Established. Message Delivered. Waleed will return a transmission shortly.");
                submitButton.classList.remove('submit-animation');
                submitButton.disabled = false;
                statusMessage.textContent = 'Transmission Complete. Awaiting Reply.';
                contactForm.reset();
            }, 1500); 
        });
        
        // Add CSS for the pulse animation dynamically (if not in style.css)
        const pulseStyle = document.createElement('style');
        pulseStyle.innerHTML = `
            @keyframes cta-pulse {
                0% { box-shadow: 0 0 0 0 rgba(0, 255, 255, 0.7); }
                70% { box-shadow: 0 0 0 10px rgba(0, 255, 255, 0); }
                100% { box-shadow: 0 0 0 0 rgba(0, 255, 255, 0); }
            }
            .submit-animation {
                animation: cta-pulse 1.5s infinite;
            }
        `;
        document.head.appendChild(pulseStyle);
    }
    
    // 4. Code Rain Background (High-Performance UX Enhancement)
    
    const body = document.body;
    const NUM_DROPS = 50; 
    
    // Function to create a single drop
    const createCodeDrop = () => {
        const drop = document.createElement('span');
        drop.className = 'code-drop';
        
        // Random position across the screen width
        const x = Math.random() * window.innerWidth;
        drop.style.left = `${x}px`;
        
        // Randomized initial opacity and size
        drop.style.opacity = Math.random() * 0.5 + 0.3; // 0.3 to 0.8
        drop.style.fontSize = `${Math.random() * 10 + 10}px`; // 10px to 20px
        
        // Randomize character
        const chars = '01ABCDEFGHIJKLMNOPQRSTUVW';
        drop.textContent = chars[Math.floor(Math.random() * chars.length)];
        
        // Randomize speed/duration
        const duration = Math.random() * 10 + 5; // 5s to 15s
        drop.style.animationDuration = `${duration}s`;
        
        body.appendChild(drop);
        
        // Remove the drop after animation ends to prevent memory leak
        setTimeout(() => drop.remove(), duration * 1000); 
    };
    
    // Initialize the rain effect
    for (let i = 0; i < NUM_DROPS; i++) {
        setTimeout(createCodeDrop, Math.random() * 3000); // Stagger initial start
    }

    // Keep the rain going by creating new drops periodically
    setInterval(createCodeDrop, 500); 

    // Add CSS for the code rain effect
    const codeRainStyle = document.createElement('style');
    codeRainStyle.innerHTML = `
        .code-drop {
            position: fixed;
            top: -50px; /* Start off-screen */
            color: var(--color-primary-accent);
            text-shadow: 0 0 5px rgba(0, 255, 255, 0.5);
            font-family: 'Fira Code', monospace;
            pointer-events: none;
            user-select: none;
            z-index: 99; /* Below the navbar and data panels */
            
            /* High-performance animation: only translates Y */
            animation: code-fall linear infinite;
        }
        @keyframes code-fall {
            from { transform: translateY(0); }
            to { transform: translateY(100vh); }
        }
    `;
    document.head.appendChild(codeRainStyle);

});