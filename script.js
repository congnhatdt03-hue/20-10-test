//script.js

const CORRECT_PASSWORD = "1234";
let noClickCount = 0;
let typingIndex = 0;
let currentPage = 1;

const messages = [
    "💖 Chúc bạn luôn xinh đẹp, mạnh mẽ và hạnh phúc mỗi ngày.",
    "Cảm ơn vì đã luôn là một phần quan trọng trong cuộc sống này.",
    "Mong rằng hôm nay và mãi về sau, bạn luôn nở nụ cười thật tươi 🌷"
].join('\n\n');

const pages = document.querySelectorAll('.page');
const passwordInput = document.getElementById('password');
const errorMsg = document.getElementById('error');
const typingText = document.getElementById('typingText');
const bgMusic = document.getElementById('bgMusic');
const btnNo = document.querySelector('.btn-no');
const btnYes = document.querySelector('.btn-yes');

// ✅ FIX #3: UX tốt hơn - Không reload
function showPage(pageId) {
    pages.forEach(page => page.classList.remove('active'));
    document.getElementById(pageId).classList.add('active');
    currentPage = parseInt(pageId.replace('page', ''));
}

// ✅ DOMContentLoaded
document.addEventListener('DOMContentLoaded', () => {
    playMusic();
    createFloatingHearts();
    addCloseButtons(); // ✅ PRO: Nút X
    passwordInput.focus();
});

// ✅ FIX #1: Check browser environment
function checkPassword() {
    if (!passwordInput) return; // Node.js safe
    const input = passwordInput.value;
    if (input === CORRECT_PASSWORD) {
        showPage('page2');
    } else {
        errorMsg.classList.remove('hidden');
        passwordInput.value = '';
        passwordInput.focus();
        setTimeout(() => errorMsg.classList.add('hidden'), 3000);
    }
}

function openGift() {
    document.querySelector('.box').style.animation = 'none';
    showPage('page3');
}

// ✅ FIX #2: Smooth transition cho nút Không
function refuseLetter() {
    noClickCount++;
    const scale = Math.max(0.3, 1 - noClickCount * 0.1);
    btnNo.style.transform = `scale(${scale})`;
    btnYes.style.transform = `scale(${1.1 + noClickCount * 0.05})`;
    
    if (noClickCount >= 8) {
        alert('Thôi được rồi, em mở thư đi mà 😘💕');
        openLetter();
    }
}

function openLetter() {
    showPage('page4');
    startTyping();
}

// ✅ FIX #3: Restart KHÔNG reload - Giữ nhạc & tim
function restart() {
    noClickCount = 0;
    btnNo.style.transform = 'scale(1)';
    btnYes.style.transform = 'scale(1)';
    passwordInput.value = '';
    typingText.innerHTML = '';
    showPage('page1');
    passwordInput.focus();
}

// Typing effect
function startTyping() {
    typingIndex = 0;
    typeWriter(messages, 0);
}

function typeWriter(text, i) {
    if (i < text.length) {
        typingText.innerHTML = text.substring(0, i + 1) + '<span class="cursor">|</span>';
        setTimeout(() => typeWriter(text, i + 1), 80);
    } else {
        typingText.innerHTML = text.replace(/\n\n/g, '<br><br>');
        createFlowerParticles(); // ✅ PRO: Hoa rơi
    }
}

// ✅ PRO #1: Nút X đóng từng trang
function addCloseButtons() {
    const closeHTML = '<button class="close-btn" onclick="goBack()">✕</button>';
    document.querySelectorAll('.page').forEach((page, index) => {
        if (index > 0) { // Không thêm cho page1
            page.insertAdjacentHTML('afterbegin', closeHTML);
        }
    });
}

function goBack() {
    if (currentPage > 1) {
        showPage(`page${currentPage - 1}`);
    }
}

// ✅ PRO #2: Hoa rơi particles (Page 4)
function createFlowerParticles() {
    const container = document.createElement('div');
    container.className = 'particles';
    document.getElementById('page4').appendChild(container);
    
    for (let i = 0; i < 20; i++) {
        setTimeout(() => {
            const particle = document.createElement('div');
            particle.className = 'particle';
            particle.innerHTML = ['🌸','🌺','💕','🌷'][Math.floor(Math.random()*4)];
            particle.style.left = Math.random() * 100 + '%';
            particle.style.animationDuration = (5 + Math.random() * 10) + 's';
            container.appendChild(particle);
            
            setTimeout(() => particle.remove(), 15000);
        }, i * 200);
    }
}

// Tim bay (giữ nguyên)
function createFloatingHearts() {
    for (let i = 0; i < 5; i++) {
        setTimeout(() => {
            const heart = document.createElement('div');
            heart.className = 'heart';
            heart.innerHTML = '💕';
            heart.style.left = Math.random() * 100 + '%';
            heart.style.animationDuration = (15 + Math.random() * 10) + 's';
            document.body.appendChild(heart);
            setTimeout(() => heart.remove(), 25000);
        }, i * 3000);
    }
}

function playMusic() {
    bgMusic.volume = 0.3;
    bgMusic.play().catch(() => {});
}

// Enter key
if (passwordInput) {
    passwordInput.addEventListener('keypress', (e) => {
        if (e.key === 'Enter') checkPassword();
    });
}