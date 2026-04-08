// CONFIGURATION
const CORRECT_PASSWORD = "tulluu"; // Change this to your secret word
const BIRTHDAY_DATE = new Date("April 9, 2026 00:00:00").getTime();

// State
let memoriesRevealed = false;

// DOM ELEMENTS
const cursor = document.getElementById('custom-cursor');
const bgHeartsContainer = document.getElementById('bg-hearts');
const passwordInput = document.getElementById('password-input');
const passwordSection = document.getElementById('password-section');
const loveSection = document.getElementById('love-section');
const noBtn = document.getElementById('no-btn');
const page1 = document.getElementById('page1');
const page2 = document.getElementById('page2');
const galleryGrid = document.getElementById('gallery-grid');
const audio = document.getElementById('bg-music');
const playPauseBtn = document.getElementById('play-pause');

// 1. CUSTOM CURSOR
document.addEventListener('mousemove', (e) => {
    cursor.style.left = e.clientX + 'px';
    cursor.style.top = e.clientY + 'px';
});

// 2. HEART BLAST ON CLICK
document.addEventListener('mousedown', (e) => {
    createHeartBlast(e.clientX, e.clientY);
});

function createHeartBlast(x, y) {
    for (let i = 0; i < 12; i++) {
        const heart = document.createElement('div');
        heart.className = 'heart-particle';
        heart.innerHTML = '💖';
        heart.style.left = x + 'px';
        heart.style.top = y + 'px';
        
        // Random trajectory
        const tx = (Math.random() - 0.5) * 400 + 'px';
        const ty = (Math.random() - 0.5) * 400 + 'px';
        const rot = Math.random() * 360 + 'deg';
        
        heart.style.setProperty('--tx', tx);
        heart.style.setProperty('--ty', ty);
        heart.style.setProperty('--rot', rot);
        
        document.body.appendChild(heart);
        
        setTimeout(() => heart.remove(), 1000);
    }
}

// 3. BACKGROUND FLOATING HEARTS
function createFloatingHeart() {
    const heart = document.createElement('div');
    heart.className = 'floating-heart';
    
    const size = Math.random() * 30 + 10 + 'px';
    heart.style.width = size;
    heart.style.height = size;
    
    heart.style.left = Math.random() * 100 + 'vw';
    heart.style.animationDuration = Math.random() * 10 + 10 + 's';
    heart.style.opacity = Math.random() * 0.5 + 0.3;
    
    bgHeartsContainer.appendChild(heart);
    
    setTimeout(() => heart.remove(), 20000);
}

setInterval(createFloatingHeart, 500);

// 4. PASSWORD LOGIC
function checkPassword() {
    if (passwordInput.value.toLowerCase() === CORRECT_PASSWORD) {
        passwordSection.style.display = 'none';
        loveSection.style.display = 'flex';
        createHeartBlast(window.innerWidth/2, window.innerHeight/2);
    } else {
        const error = document.getElementById('password-error');
        error.style.display = 'block';
        passwordInput.value = '';
        // Shake animation
        passwordSection.style.animation = 'none';
        void passwordSection.offsetWidth;
        passwordSection.style.animation = 'shake 0.5s ease-in-out';
    }
}

// Runaway Button Logic
function moveNoButton() {
    const x = Math.random() * (window.innerWidth - noBtn.offsetWidth - 40) + 20;
    const y = Math.random() * (window.innerHeight - noBtn.offsetHeight - 40) + 20;
    
    noBtn.style.position = 'fixed';
    noBtn.style.left = x + 'px';
    noBtn.style.top = y + 'px';
}

noBtn.addEventListener('mouseover', moveNoButton);
noBtn.addEventListener('touchstart', (e) => {
    e.preventDefault();
    moveNoButton();
});

// 5. CELEBRATE (Transition to Page 2)
function celebrate() {
    createHeartBlast(window.innerWidth/2, window.innerHeight/2);
    setTimeout(() => {
        page1.classList.remove('active');
        page2.classList.add('active');
        window.scrollTo(0, 0);
        
        // Auto-play music if possible (some browsers block this)
        audio.play().catch(() => {
            console.log("Autoplay blocked, waiting for user interaction");
        });
    }, 500);
}

// 6. COUNTDOWN TIMER
function updateCountdown() {
    const now = new Date().getTime();
    const distance = BIRTHDAY_DATE - now;

    if (distance < 0) {
        // Birthday is here!
        document.getElementById('days').innerText = "00";
        document.getElementById('hours').innerText = "00";
        document.getElementById('minutes').innerText = "00";
        document.getElementById('seconds').innerText = "00";
        return;
    }

    const d = Math.floor(distance / (1000 * 60 * 60 * 24));
    const h = Math.floor((distance % (1000 * 60 * 60 * 24)) / (1000 * 60 * 60));
    const m = Math.floor((distance % (1000 * 60 * 60)) / (1000 * 60));
    const s = Math.floor((distance % (1000 * 60)) / 1000);

    document.getElementById('days').innerText = d.toString().padStart(2, '0');
    document.getElementById('hours').innerText = h.toString().padStart(2, '0');
    document.getElementById('minutes').innerText = m.toString().padStart(2, '0');
    document.getElementById('seconds').innerText = s.toString().padStart(2, '0');
}

setInterval(updateCountdown, 1000);

// 7. MEMORY GALLERY
function revealMemories() {
    if (memoriesRevealed) return;
    memoriesRevealed = true;
    
    document.getElementById('reveal-btn').style.display = 'none';

    // List of actual images from your assets folder
    const photos = [
        'photo1.jpeg', 'photo2.jpeg', 'photo3.jpeg', 'photo4.jpeg', 'photo5.jpeg',
        'photo6.jpeg', 'photo7.jpeg', 'photo8.jpeg', 'photo9.jpeg', 'photo10.jpeg',
        'photo13.jpeg', 'photo14.jpeg', 'photo15.jpeg', 'photo16.jpeg', 'photo17.jpeg',
        'photo18.jpeg', 'photo19.jpeg', 'photo20.jpeg', 'photo21.jpeg', 'photo22.jpeg',
        'photo23.jpeg', 'photo24.jpeg', 'photo25.jpeg', 'photo26.jpeg', 'photo27.jpeg',
        'photo28.jpeg'
    ];

    photos.forEach((photoName, index) => {
        const item = document.createElement('div');
        item.className = 'gallery-item';
        
        const img = document.createElement('img');
        img.src = `assets/${photoName}`;
        img.alt = `Memory ${index + 1}`;
        img.loading = 'lazy';
        
        item.appendChild(img);
        galleryGrid.appendChild(item);
        
        // Staggered reveal
        setTimeout(() => {
            item.classList.add('show');
            // Vary the entrance animation slightly via random rotation
            item.style.transform = `rotate(${(Math.random() - 0.5) * 10}deg)`;
        }, index * 150);
    });
}

// 8. MUSIC PLAYER
playPauseBtn.addEventListener('click', () => {
    if (audio.paused) {
        audio.play();
        playPauseBtn.innerText = "⏸️ Pause Magic";
    } else {
        audio.pause();
        playPauseBtn.innerText = "🎵 Play Magic";
    }
});

// Handle password input "Enter" key
passwordInput.addEventListener('keypress', (e) => {
    if (e.key === 'Enter') checkPassword();
});
