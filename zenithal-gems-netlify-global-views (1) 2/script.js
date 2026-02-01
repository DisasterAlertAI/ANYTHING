// Splash Screen
const splashScreen = document.getElementById('splashScreen');
const backgroundMusic = document.getElementById('backgroundMusic');
const musicToggle = document.getElementById('musicToggle');

let musicPlaying = false;

// Click to enter
splashScreen.addEventListener('click', () => {
    splashScreen.classList.add('fade-out');
    
    // Try to play music
    backgroundMusic.play().then(() => {
        musicPlaying = true;
        musicToggle.classList.add('playing');
    }).catch(err => {
        console.log('Autoplay blocked:', err);
    });
    
    setTimeout(() => {
        splashScreen.style.display = 'none';
    }, 800);
});

// Music toggle
musicToggle.addEventListener('click', () => {
    if (musicPlaying) {
        backgroundMusic.pause();
        musicToggle.classList.remove('playing');
        musicPlaying = false;
    } else {
        backgroundMusic.play().then(() => {
            musicToggle.classList.add('playing');
            musicPlaying = true;
        }).catch(err => {
            console.log('Play error:', err);
        });
    }
});

// Particle animation
const canvas = document.getElementById('particles');
const ctx = canvas.getContext('2d');

canvas.width = window.innerWidth;
canvas.height = window.innerHeight;

window.addEventListener('resize', () => {
    canvas.width = window.innerWidth;
    canvas.height = window.innerHeight;
});

class Particle {
    constructor() {
        this.x = Math.random() * canvas.width;
        this.y = Math.random() * canvas.height;
        this.size = Math.random() * 2 + 1;
        this.speedX = Math.random() * 0.5 - 0.25;
        this.speedY = Math.random() * 0.5 - 0.25;
        this.opacity = Math.random() * 0.5 + 0.2;
    }

    update() {
        this.x += this.speedX;
        this.y += this.speedY;

        if (this.x > canvas.width) this.x = 0;
        if (this.x < 0) this.x = canvas.width;
        if (this.y > canvas.height) this.y = 0;
        if (this.y < 0) this.y = canvas.height;
    }

    draw() {
        ctx.fillStyle = `rgba(183, 148, 246, ${this.opacity})`;
        ctx.beginPath();
        ctx.arc(this.x, this.y, this.size, 0, Math.PI * 2);
        ctx.fill();
    }
}

const particles = [];
for (let i = 0; i < 100; i++) {
    particles.push(new Particle());
}

function animateParticles() {
    ctx.clearRect(0, 0, canvas.width, canvas.height);
    
    particles.forEach(particle => {
        particle.update();
        particle.draw();
    });

    // Draw connections
    particles.forEach((p1, i) => {
        particles.slice(i + 1).forEach(p2 => {
            const dx = p1.x - p2.x;
            const dy = p1.y - p2.y;
            const distance = Math.sqrt(dx * dx + dy * dy);

            if (distance < 100) {
                ctx.strokeStyle = `rgba(183, 148, 246, ${0.2 * (1 - distance / 100)})`;
                ctx.lineWidth = 0.5;
                ctx.beginPath();
                ctx.moveTo(p1.x, p1.y);
                ctx.lineTo(p2.x, p2.y);
                ctx.stroke();
            }
        });
    });

    requestAnimationFrame(animateParticles);
}

animateParticles();

// Copy to clipboard function
function copyText(text, label) {
    navigator.clipboard.writeText(text).then(() => {
        showNotification(`${label} copied!`);
    }).catch(err => {
        console.error('Copy failed:', err);
    });
}

function showNotification(message) {
    const notification = document.createElement('div');
    notification.className = 'copy-notification';
    notification.textContent = message;
    document.body.appendChild(notification);
    
    setTimeout(() => {
        notification.remove();
    }, 2000);
}

// Make copy function global
window.copyText = copyText;

// 3D Diagonal Tilt Effect with SMOOTH interpolation
const profileCard = document.querySelector('.profile-card');
let mouseX = window.innerWidth / 2;
let mouseY = window.innerHeight / 2;
let currentTiltX = 0;
let currentTiltY = 0;

document.addEventListener('mousemove', (e) => {
    mouseX = e.clientX;
    mouseY = e.clientY;
});

function animate3DTilt() {
    if (!profileCard) return;
    
    // Get card position
    const rect = profileCard.getBoundingClientRect();
    const cardCenterX = rect.left + rect.width / 2;
    const cardCenterY = rect.top + rect.height / 2;
    
    // Calculate mouse position relative to card center
    const deltaX = (mouseX - cardCenterX) / (rect.width / 2);
    const deltaY = (mouseY - cardCenterY) / (rect.height / 2);
    
    // Calculate target tilt angles (reduced to 10 degrees for subtlety)
    const targetTiltX = deltaY * -10; // Inverted for natural feel
    const targetTiltY = deltaX * 10;
    
    // SMOOTH INTERPOLATION - gradually move towards target
    // Lower value = smoother/slower, higher = more responsive
    const smoothing = 0.05; // Reduced from 0.1 for slower, smoother motion
    currentTiltX += (targetTiltX - currentTiltX) * smoothing;
    currentTiltY += (targetTiltY - currentTiltY) * smoothing;
    
    // Apply 3D transform with smooth values
    profileCard.style.transform = `
        perspective(1000px)
        rotateX(${currentTiltX}deg)
        rotateY(${currentTiltY}deg)
        scale3d(1, 1, 1)
    `;
    
    requestAnimationFrame(animate3DTilt);
}

// Start 3D tilt animation
animate3DTilt();

// Looping Typing Animation
const typingText = document.getElementById('typing-text');
const text = "Freedom is the right of all sentient beings | Elly <3";
let charIndex = 0;
let isDeleting = false;

function typeLoop() {
    if (!isDeleting && charIndex < text.length) {
        // Typing forward
        typingText.textContent = text.substring(0, charIndex + 1);
        charIndex++;
        setTimeout(typeLoop, 80); // 80ms per character
    } else if (!isDeleting && charIndex === text.length) {
        // Pause at end before deleting
        setTimeout(() => {
            isDeleting = true;
            typeLoop();
        }, 2000); // Wait 2 seconds
    } else if (isDeleting && charIndex > 0) {
        // Deleting backward
        charIndex--;
        typingText.textContent = text.substring(0, charIndex);
        setTimeout(typeLoop, 50); // 50ms per character (faster deletion)
    } else if (isDeleting && charIndex === 0) {
        // Pause before typing again
        isDeleting = false;
        setTimeout(typeLoop, 500); // Wait 0.5 seconds
    }
}

// Start typing after splash screen
setTimeout(() => {
    typeLoop();
}, 1000);

// Global Live View Counter (Netlify Functions + Netlify Blobs)
// - Increments once on page load via /.netlify/functions/view
// - Polls every 3s for live updates via /.netlify/functions/count
async function updateViewCounter() {
    const viewEl = document.getElementById('view-count');

    // Increment once per page load
    try {
        const hitRes = await fetch('/.netlify/functions/view', { cache: 'no-store' });
        if (hitRes.ok) {
            const hitData = await hitRes.json();
            animateCounter(Number(hitData.total) || 0);
        } else {
            viewEl.textContent = '—';
        }
    } catch (e) {
        viewEl.textContent = '—';
    }

    // Live updates (optional)
    setInterval(async () => {
        try {
            const res = await fetch('/.netlify/functions/count', { cache: 'no-store' });
            if (!res.ok) return;
            const data = await res.json();
            const total = Number(data.total);
            if (Number.isFinite(total)) {
                viewEl.textContent = total.toLocaleString();
            }
        } catch (e) {
            // ignore
        }
    }, 3000);
}

// Update view counter on page load
updateViewCounter();

// Purple Shooting Stars Generator (optimized for no lag)
let lastStarTime = 0;
const minStarInterval = 800; // Minimum 800ms between stars

function createShootingStar() {
    const now = Date.now();
    if (now - lastStarTime < minStarInterval) return;
    lastStarTime = now;
    
    const star = document.createElement('div');
    star.className = 'shooting-star';
    
    // Random starting position (top right area)
    star.style.top = Math.random() * 30 + '%';
    star.style.left = Math.random() * 30 + 50 + '%';
    
    // Random rotation for diagonal effect
    star.style.transform = `rotate(${Math.random() * 20 - 45}deg)`;
    
    document.body.appendChild(star);
    
    // Remove star after animation (2 seconds)
    setTimeout(() => {
        star.remove();
    }, 2000);
}

// Generate shooting stars periodically (reduced frequency for performance)
setInterval(createShootingStar, 1500); // One star every 1.5 seconds
