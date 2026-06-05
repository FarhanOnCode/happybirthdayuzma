// Global variables
let audioContext;
let isMusicPlaying = false;

document.addEventListener('DOMContentLoaded', () => {
    if (window.globalInitialized) return;
    window.globalInitialized = true;

    initCursor();
    initMidnightCheck();
    initRouter();
    
    // Initialize AOS
    if (typeof AOS !== 'undefined') {
        AOS.init({ duration: 1000, once: true });
    }
});

// Magic Cursor & Mouse Trail
function initCursor() {
    const cursor = document.getElementById('magic-cursor');
    const follower = document.getElementById('magic-cursor-follower');
    
    if (!cursor || !follower) return;

    let posX = 0, posY = 0;
    let mouseX = 0, mouseY = 0;

    gsap.to({}, 0.016, {
        repeat: -1,
        onRepeat: function() {
            posX += (mouseX - posX) / 9;
            posY += (mouseY - posY) / 9;
            gsap.set(follower, {
                css: { left: mouseX, top: mouseY }
            });
            gsap.set(cursor, {
                css: { left: posX, top: posY }
            });
        }
    });

    document.addEventListener('mousemove', (e) => {
        mouseX = e.clientX;
        mouseY = e.clientY;
        createTrailParticle(e.clientX, e.clientY);
    });

    document.addEventListener('mousedown', () => cursor.classList.add('active'));
    document.addEventListener('mouseup', () => cursor.classList.remove('active'));

    // Hover effect for links
    document.addEventListener('mouseover', (e) => {
        if (e.target.closest('a') || e.target.closest('button') || e.target.closest('.pointer-cursor')) {
            cursor.classList.add('active');
        }
    });
    document.addEventListener('mouseout', (e) => {
        if (e.target.closest('a') || e.target.closest('button') || e.target.closest('.pointer-cursor')) {
            cursor.classList.remove('active');
        }
    });
}

function createTrailParticle(x, y) {
    if (Math.random() > 0.3) return; // Limit particle density
    
    const particle = document.createElement('div');
    particle.className = 'fixed pointer-events-none z-[9998]';
    particle.innerHTML = '<i class="fas fa-heart text-pink-400"></i>';
    particle.style.left = x + 'px';
    particle.style.top = y + 'px';
    particle.style.fontSize = (Math.random() * 10 + 5) + 'px';
    particle.style.filter = 'drop-shadow(0 0 5px rgba(255,107,158,0.8))';
    
    document.body.appendChild(particle);

    gsap.to(particle, {
        y: y + (Math.random() * 100 - 50),
        x: x + (Math.random() * 100 - 50),
        opacity: 0,
        rotation: Math.random() * 360,
        duration: 1 + Math.random(),
        ease: "power1.out",
        onComplete: () => {
            particle.remove();
        }
    });
}

// Midnight Surprise Logic
function initMidnightCheck() {
    const checkTime = () => {
        const now = new Date();
        // Check if it's June 6th, exactly between 00:00:00 and 00:00:10
        if (now.getMonth() === 5 && now.getDate() === 6 && now.getHours() === 0 && now.getMinutes() === 0 && now.getSeconds() < 10) {
            triggerMidnightSurprise();
        }
    };
    setInterval(checkTime, 1000);
}

function triggerMidnightSurprise() {
    if (document.getElementById('midnight-popup')) return; // Already shown

    const popup = document.createElement('div');
    popup.id = 'midnight-popup';
    popup.className = 'fixed inset-0 z-[100000] bg-[#fff5f7]/95 backdrop-blur-xl flex flex-col justify-center items-center text-center opacity-0';
    popup.innerHTML = `
        <div class="glass-pink p-12 rounded-3xl max-w-2xl transform scale-50 shadow-2xl border border-pink-300/30" id="midnight-content">
            <h1 class="text-5xl md:text-7xl cinzel text-pink-500 mb-6 glow-pink">Happy Birthday Uzma <i class="fas fa-birthday-cake text-pink-400"></i></h1>
            <p class="text-2xl md:text-3xl playfair text-[#4a1525]">The world got a little more beautiful the day you were born.</p>
            <button id="close-midnight" class="mt-10 px-8 py-3 bg-pink-500 hover:bg-pink-600 rounded-full text-white font-bold tracking-widest transition-all">Embrace The Magic</button>
        </div>
    `;
    document.body.appendChild(popup);

    gsap.to(popup, { opacity: 1, duration: 1 });
    gsap.to('#midnight-content', { scale: 1, duration: 1, ease: "back.out(1.5)", delay: 0.5 });

    // Launch Fireworks
    startFireworks();

    document.getElementById('close-midnight').addEventListener('click', () => {
        gsap.to(popup, { opacity: 0, duration: 1, onComplete: () => popup.remove() });
        stopFireworks();
    });
}

function startFireworks() {
    // Basic CSS fireworks or load a library dynamically
    // For simplicity, we create particles bursting
    window.fireworksInterval = setInterval(() => {
        const x = Math.random() * window.innerWidth;
        const y = Math.random() * (window.innerHeight / 2);
        createBurst(x, y);
    }, 500);
}

function createBurst(x, y) {
    const colors = ['#ff6b9e', '#ff8da1', '#ffffff', '#ffd700'];
    for(let i=0; i<30; i++) {
        const particle = document.createElement('div');
        particle.className = 'fixed pointer-events-none z-[99999] rounded-full';
        particle.style.width = '6px';
        particle.style.height = '6px';
        particle.style.backgroundColor = colors[Math.floor(Math.random() * colors.length)];
        particle.style.left = x + 'px';
        particle.style.top = y + 'px';
        document.body.appendChild(particle);

        const angle = Math.random() * Math.PI * 2;
        const velocity = 50 + Math.random() * 150;
        
        gsap.to(particle, {
            x: x + Math.cos(angle) * velocity,
            y: y + Math.sin(angle) * velocity + 50, // gravity
            opacity: 0,
            duration: 1 + Math.random(),
            ease: "power2.out",
            onComplete: () => particle.remove()
        });
    }
}

function stopFireworks() {
    clearInterval(window.fireworksInterval);
}

// Global Music Control
function playMusic() {
    const audio = document.getElementById('bg-music');
    if (audio && !isMusicPlaying) {
        audio.play().then(() => {
            isMusicPlaying = true;
        }).catch(e => console.log("Audio play failed:", e));
    }
}

// Simple SPA Router
function initRouter() {
    document.body.addEventListener('click', (e) => {
        const link = e.target.closest('a');
        if (!link) return;
        
        const href = link.getAttribute('href');
        if (href.startsWith('#') || href.startsWith('http') || link.target === '_blank') return;

        e.preventDefault();
        
        // Play click sound if any
        playMusic();

        // Animate Out
        const overlay = document.getElementById('transition-overlay');
        gsap.to(overlay, {
            opacity: 1,
            duration: 0.5,
            onComplete: () => {
                fetchPage(href);
            }
        });
    });
}

async function fetchPage(url) {
    try {
        const response = await fetch(url);
        const html = await response.text();
        
        const parser = new DOMParser();
        const doc = parser.parseFromString(html, 'text/html');
        
        // Update Title
        document.title = doc.title;
        
        // Update Content
        const newContent = doc.getElementById('content').innerHTML;
        document.getElementById('content').innerHTML = newContent;

        // Update Next Button and its wrapper
        const oldGlobalWrapper = document.querySelector('body > div.fixed.bottom-8.right-8.z-50');
        const newNextBtn = doc.getElementById('next-btn');
        
        if (newNextBtn) {
            const isNewInsideContent = doc.getElementById('content').contains(newNextBtn);
            if (isNewInsideContent) {
                if (oldGlobalWrapper) {
                    oldGlobalWrapper.remove();
                }
            } else {
                let globalWrapper = oldGlobalWrapper;
                if (!globalWrapper) {
                    globalWrapper = document.createElement('div');
                    globalWrapper.className = 'fixed bottom-8 right-8 z-50';
                    document.body.appendChild(globalWrapper);
                }
                globalWrapper.innerHTML = '';
                const clonedBtn = newNextBtn.cloneNode(true);
                globalWrapper.appendChild(clonedBtn);
            }
        } else {
            if (oldGlobalWrapper) {
                oldGlobalWrapper.remove();
            }
        }

        // Update Stylesheets & Inline Styles
        const oldPageStyles = document.querySelectorAll('head style[data-page-style], head link[data-page-link]');
        oldPageStyles.forEach(s => s.remove());

        const newStyles = doc.querySelectorAll('head style, body style');
        newStyles.forEach(style => {
            const newStyle = document.createElement('style');
            newStyle.setAttribute('data-page-style', 'true');
            newStyle.textContent = style.textContent;
            document.head.appendChild(newStyle);
        });

        const newLinks = doc.querySelectorAll('head link');
        newLinks.forEach(link => {
            if (link.href && (link.href.includes('global.css') || link.href.includes('font-awesome'))) return;
            if (link.href && document.querySelector(`head link[href="${link.href}"]`)) return;

            const newLink = document.createElement('link');
            newLink.setAttribute('data-page-link', 'true');
            newLink.rel = link.rel || 'stylesheet';
            newLink.href = link.href;
            document.head.appendChild(newLink);
        });

        // Execute new scripts
        const scripts = doc.querySelectorAll('script');
        scripts.forEach(oldScript => {
            if (oldScript.src && oldScript.src.includes('global.js')) return; // Skip global
            if (oldScript.src && document.querySelector(`script[src="${oldScript.src}"]`)) return; // Skip already loaded
            
            const newScript = document.createElement('script');
            if (oldScript.src) {
                newScript.src = oldScript.src;
                newScript.async = false;
            } else {
                newScript.textContent = oldScript.textContent;
            }
            document.body.appendChild(newScript);
        });

        // Dispatch events so page-specific setup scripts run
        document.dispatchEvent(new Event('DOMContentLoaded'));
        window.dispatchEvent(new Event('load'));

        // Update URL
        history.pushState({}, '', url);

        // Re-init AOS
        if (typeof AOS !== 'undefined') {
            AOS.refreshHard();
        }

        // Animate In
        window.scrollTo(0, 0);
        const overlay = document.getElementById('transition-overlay');
        gsap.to(overlay, {
            opacity: 0,
            duration: 0.8,
            delay: 0.2
        });

    } catch (error) {
        console.error("Failed to load page:", error);
        window.location.href = url; // Fallback
    }
}
