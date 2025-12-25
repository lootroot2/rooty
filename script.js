// 1. MATRIX RAIN CONFIGURATION
const canvas = document.getElementById('matrix-canvas');
const ctx = canvas.getContext('2d');

let width, height, columns;
const fontSize = 16;
let rainDrops = [];

// Character set (Katakana + Latin + Numbers)
const characters = "ｱｲｳｴｵｶｷｸｹｺｻｼｽｾｿﾀﾁﾂﾃﾄﾅﾆﾇﾈﾉﾊﾋﾌﾍﾎﾏﾐﾑﾒﾓﾔﾕﾖﾗﾘﾙﾚﾛﾜﾝABCDEFGHIJKLMNOPQRSTUVWXYZ0123456789";

function initMatrix() {
    width = window.innerWidth;
    height = window.innerHeight;
    canvas.width = width;
    canvas.height = height;

    columns = Math.floor(width / fontSize);
    rainDrops = Array(columns).fill(1);
}

function drawMatrix() {
    // Semi-transparent black creates the "fade" trail
    ctx.fillStyle = "rgba(0, 0, 0, 0.05)";
    ctx.fillRect(0, 0, width, height);

    ctx.fillStyle = "#0F0"; // Matrix Green
    ctx.font = fontSize + "px monospace";

    for (let i = 0; i < rainDrops.length; i++) {
        const text = characters.charAt(Math.floor(Math.random() * characters.length));
        
        // Randomly make some characters brighter for a "glow" effect
        if(Math.random() > 0.9) {
            ctx.fillStyle = "#fff"; // Flash white
        } else {
            ctx.fillStyle = "#0F0";
        }

        ctx.fillText(text, i * fontSize, rainDrops[i] * fontSize);

        // Reset to top once it hits the bottom with a random delay
        if (rainDrops[i] * fontSize > height && Math.random() > 0.975) {
            rainDrops[i] = 0;
        }
        rainDrops[i]++;
    }
}

// 2. TYPEWRITER EFFECT
function typeWriter(elementId, text, speed = 50) {
    let i = 0;
    const element = document.getElementById(elementId);
    element.innerHTML = ""; // Clear existing text
    
    function type() {
        if (i < text.length) {
            element.innerHTML += text.charAt(i);
            i++;
            setTimeout(type, speed);
        }
    }
    type();
}

// 3. INITIALIZATION & LISTENERS
window.addEventListener('resize', initMatrix);

// Start everything
initMatrix();
setInterval(drawMatrix, 35);

// Run typewriter on load (assuming you have a tag with id="boot-text")
window.onload = () => {
    typeWriter("boot-text", "> INITIALIZING EXPLOIT FRAMEWORK... SUCCESS. SELECT TARGET TUTORIAL:");
};