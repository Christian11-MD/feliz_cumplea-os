/* ══════════════════════════════════
   ESTRELLAS
══════════════════════════════════ */
const starsContainer = document.getElementById('stars');
for (let i = 0; i < 150; i++) {
    const s = document.createElement('div');
    s.classList.add('star');
    const size = Math.random() * 3 + 1;
    s.style.cssText = `
        width:${size}px;
        height:${size}px;
        top:${Math.random() * 100}%;
        left:${Math.random() * 100}%;
        --dur:${Math.random() * 3 + 2}s;
        --op:${Math.random() * 0.7 + 0.3};
        animation-delay:${Math.random() * 4}s;
    `;
    starsContainer.appendChild(s);
}

const music = document.getElementById("bgMusic");
const musicBtn = document.getElementById("musicBtn");

let playing = false;

// Iniciar música al primer clic
document.addEventListener('click', function startMusic() {

    if (!playing) {
        music.play();
        playing = true;
    }

}, { once: true });

// Botón de música
musicBtn.addEventListener('click', (e) => {

    e.stopPropagation();

    if (playing) {
        music.pause();
        musicBtn.textContent = '🔇';
    } else {
        music.play();
        musicBtn.textContent = '🔊';
    }

    playing = !playing;
});

/* ══════════════════════════════════
   CONFETI
══════════════════════════════════ */
const canvas = document.getElementById('confetti');
const ctx2 = canvas.getContext('2d');
canvas.width = window.innerWidth;
canvas.height = window.innerHeight;
window.addEventListener('resize', () => {
    canvas.width = window.innerWidth;
    canvas.height = window.innerHeight;
});

const colors = ['#ff6b8a', '#ffab00', '#a8d8f0', '#ff8fa3', '#fff176', '#c0183e', '#2e3fa8', '#f0a820'];
let pieces = [], animating = false;

function launchConfetti() {
    pieces = [];
    for (let i = 0; i < 160; i++) {
        pieces.push({
            x: Math.random() * canvas.width,
            y: -10 - Math.random() * 200,
            w: Math.random() * 10 + 5,
            h: Math.random() * 6 + 3,
            color: colors[Math.floor(Math.random() * colors.length)],
            rot: Math.random() * Math.PI * 2,
            vx: (Math.random() - 0.5) * 3,
            vy: Math.random() * 3 + 2,
            vr: (Math.random() - 0.5) * 0.15,
            opacity: 1
        });
    }
    if (!animating) animateConfetti();
}

function animateConfetti() {
    animating = true;
    ctx2.clearRect(0, 0, canvas.width, canvas.height);
    pieces.forEach(p => {
        p.x += p.vx;
        p.y += p.vy;
        p.rot += p.vr;
        if (p.y > canvas.height * 0.7) p.opacity -= 0.02;
        ctx2.save();
        ctx2.globalAlpha = Math.max(0, p.opacity);
        ctx2.translate(p.x, p.y);
        ctx2.rotate(p.rot);
        ctx2.fillStyle = p.color;
        ctx2.fillRect(-p.w / 2, -p.h / 2, p.w, p.h);
        ctx2.restore();
    });
    pieces = pieces.filter(p => p.opacity > 0);
    if (pieces.length > 0) requestAnimationFrame(animateConfetti);
    else { animating = false; ctx2.clearRect(0, 0, canvas.width, canvas.height); }
}

/* ══════════════════════════════════
   MENSAJE SECRETO
   ✏️ Cambia el texto aquí abajo
══════════════════════════════════ */
const secretMessage = `Feliz cumpleaños hermosa, espero que en este día tan especial para ti la pases muy bien.
Se que estarás con tus compañeras o con tu amiga, así que espero que no estés sola en este día tan maravilloso.
Tal vez ahora no esté a tu lado para poder festejar contigo, y te extraño mucho...
Me encantaría poder estar contigo pero estás lejos y me siento mal por eso.
Espero que algún día podamos estar juntos y hacer de todo ese día, eso espero.
Se que a veces yo soy un poco distante contigo... pero eso no quiere decir que no te ame.
Sabes que sí te amo y que eres lo mejor que me ha pasado en la vida.
Se que no es un buen regalo, como rosas o algún tipo de objeto que te pueda dar, pero es lo mejor que puedo hacer para ti.
Te amo mucho y lo sabes... solo espero que la pases bien y no te rindas, sigue estudiando, serás una buena profesora y una buena madre.
Te amo mucho 💌❤️😘`;

/* ══════════════════════════════════
   SOPLAR VELA
══════════════════════════════════ */
let blown = false;

document.getElementById('cakeWrap').addEventListener('click', () => {
    if (blown) return;
    blown = true;
    document.getElementById('flame').style.display = 'none';
    document.getElementById('smoke').style.opacity = '1';
    document.getElementById('hint').style.display = 'none';
    launchConfetti();
    setTimeout(() => {
        const overlay = document.getElementById('secretOverlay');
        const textEl = document.getElementById('secretText');
        overlay.classList.add('show');
        typeWriter(secretMessage, textEl);
    }, 1800);
});

function typeWriter(text, el, i = 0) {
    if (i < text.length) {
        el.textContent += text[i];
        el.scrollTop = el.scrollHeight;
        setTimeout(() => typeWriter(text, el, i + 1), 40);
    }
}

document.getElementById('secretClose').addEventListener('click', () => {
    document.getElementById('secretOverlay').classList.remove('show');
});