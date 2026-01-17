// Loading screen
window.addEventListener('load', () => {
    const loader = document.getElementById('loader');
    setTimeout(() => {
        loader.style.opacity = '0';
        setTimeout(() => {
            loader.style.display = 'none';
        }, 500);
    }, 1500); // 1.5s fake loading for anticipation
});

// Scroll Animations (Intersection Observer)
const observerOptions = {
    threshold: 0.2,
    rootMargin: "0px"
};

const observer = new IntersectionObserver((entries) => {
    entries.forEach(entry => {
        if (entry.isIntersecting) {
            entry.target.classList.add('visible');
            // Optional: unobserve if you want it to only animate once
            // observer.unobserve(entry.target);
        }
    });
}, observerOptions);

document.querySelectorAll('[data-scroll]').forEach(el => {
    observer.observe(el);
});

// Sticky Navigation Background
window.addEventListener('scroll', () => {
    const navbar = document.querySelector('.navbar');
    if (window.scrollY > 50) {
        navbar.style.background = 'rgba(253, 251, 247, 0.98)';
        navbar.style.boxShadow = '0 5px 20px rgba(0,0,0,0.05)';
    } else {
        navbar.style.background = 'rgba(253, 251, 247, 0.95)';
        navbar.style.boxShadow = 'none';
    }
});

// Lightbox Functionality
const lightbox = document.getElementById('lightbox');
const lightboxImg = document.getElementById('lightbox-img');
const closeBtn = document.querySelector('.close-lightbox');
const galleryItems = document.querySelectorAll('.gallery-item img');

galleryItems.forEach(img => {
    img.addEventListener('click', () => {
        lightbox.style.display = 'flex';
        // Small delay to allow display flex to apply before opacity transition
        setTimeout(() => {
            lightbox.classList.add('active');
        }, 10);
        lightboxImg.src = img.src;
    });
});

closeBtn.addEventListener('click', closeLightbox);
lightbox.addEventListener('click', (e) => {
    if (e.target === lightbox) closeLightbox();
});

function closeLightbox() {
    lightbox.classList.remove('active');
    setTimeout(() => {
        lightbox.style.display = 'none';
    }, 300);
}

// Background Music Control
const musicBtn = document.getElementById('music-btn');
const bgMusic = document.getElementById('bg-music');
let isPlaying = false;

musicBtn.addEventListener('click', () => {
    if (isPlaying) {
        bgMusic.pause();
        musicBtn.innerHTML = '<i data-lucide="music"></i>';
        musicBtn.style.animation = 'none';
    } else {
        bgMusic.play().catch(e => console.log("Audio play failed usually due to browser policy without interaction first", e));
        musicBtn.innerHTML = '<i data-lucide="pause"></i>';
        musicBtn.style.animation = 'pulse 2s infinite';
    }
    isPlaying = !isPlaying;
    lucide.createIcons(); // Re-render icons
});

// Floating Hearts Effect on Click
document.addEventListener('click', (e) => {
    // Don't spawn hearts if clicking interactive elements (buttons, links, gallery)
    if (e.target.closest('button') || e.target.closest('a') || e.target.closest('.gallery-item')) return;

    createHeart(e.clientX, e.clientY);
});

function createHeart(x, y) {
    const heart = document.createElement('div');
    heart.innerHTML = '❤️';
    heart.className = 'floating-heart';
    heart.style.left = x + 'px';
    heart.style.top = y + 'px';
    
    // Randomize movement
    const randomX = (Math.random() - 0.5) * 100;
    heart.style.setProperty('--tx', `${randomX}px`);
    
    document.body.appendChild(heart);
    
    // Cleanup
    setTimeout(() => {
        heart.remove();
    }, 1000);
}

// Add style for floating heart dynamically
const style = document.createElement('style');
style.innerHTML = `
    .floating-heart {
        position: fixed;
        pointer-events: none;
        font-size: 1.5rem;
        animation: floatUp 1s ease-out forwards;
        z-index: 9999;
    }
    
    @keyframes floatUp {
        0% {
            opacity: 1;
            transform: translate(0, 0) scale(1);
        }
        100% {
            opacity: 0;
            transform: translate(var(--tx), -100px) scale(0.5);
        }
    }
`;
document.head.appendChild(style);
