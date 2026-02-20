const canvas = document.getElementById('confetti-canvas');
const ctx = canvas.getContext('2d');

canvas.width = window.innerWidth;
canvas.height = window.innerHeight;

const pieces = [];
const numberOfPieces = 150;
const colors = ['#6366f1', '#a855f7', '#ec4899', '#10b981', '#f59e0b'];

class Piece {
    constructor() {
        this.x = Math.random() * canvas.width;
        this.y = Math.random() * canvas.height - canvas.height;
        this.rotation = Math.random() * 360;
        this.color = colors[Math.floor(Math.random() * colors.length)];
        this.diameter = Math.random() * 8 + 4;
        this.speedX = Math.random() * 3 - 1.5;
        this.speedY = Math.random() * 4 + 2;
        this.rotationSpeed = Math.random() * 10 - 5;
    }

    update() {
        this.y += this.speedY;
        this.x += this.speedX;
        this.rotation += this.rotationSpeed;
        if (this.y > canvas.height) {
            this.y = -20;
            this.x = Math.random() * canvas.width;
        }
    }

    draw() {
        ctx.save();
        ctx.fillStyle = this.color;
        ctx.translate(this.x + this.diameter / 2, this.y + this.diameter / 2);
        ctx.rotate(this.rotation * Math.PI / 180);
        ctx.fillRect(-this.diameter / 2, -this.diameter / 2, this.diameter, this.diameter);
        ctx.restore();
    }
}

function initConfetti() {
    for (let i = 0; i < numberOfPieces; i++) {
        pieces.push(new Piece());
    }
}

let animationId;
function startConfetti() {
    initConfetti();
    animate();
    // Stop after 5 seconds to save resources
    setTimeout(() => {
        cancelAnimationFrame(animationId);
        ctx.clearRect(0, 0, canvas.width, canvas.height);
    }, 5000);
}

function animate() {
    ctx.clearRect(0, 0, canvas.width, canvas.height);
    pieces.forEach(piece => {
        piece.update();
        piece.draw();
    });
    animationId = requestAnimationFrame(animate);
}

window.addEventListener('resize', () => {
    canvas.width = window.innerWidth;
    canvas.height = window.innerHeight;
});
