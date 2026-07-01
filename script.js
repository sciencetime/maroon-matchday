/**
 * MAROON MATCHDAY - HEARTS FC FAN APP
 * JavaScript Functionality
 */

// ==========================================
// TAB NAVIGATION
// ==========================================

document.addEventListener('DOMContentLoaded', function() {
    initializeTabNavigation();
    initializeDownloadButtons();
});

function initializeTabNavigation() {
    const tabBtns = document.querySelectorAll('.tab-btn');
    const tabPanes = document.querySelectorAll('.tab-pane');

    tabBtns.forEach(btn => {
        btn.addEventListener('click', function() {
            const tabName = this.getAttribute('data-tab');
            
            // Remove active class from all buttons and panes
            tabBtns.forEach(b => b.classList.remove('active'));
            tabPanes.forEach(pane => pane.classList.remove('active'));
            
            // Add active class to clicked button and corresponding pane
            this.classList.add('active');
            document.getElementById(tabName).classList.add('active');
            
            // Scroll to top of new tab
            document.querySelector('.tab-content').scrollTop = 0;
            
            // Track tab view (console logging for demo)
            console.log(`Switched to ${tabName} tab`);
        });
    });
}

// ==========================================
// DOWNLOAD FUNCTIONALITY
// ==========================================

function initializeDownloadButtons() {
    const downloadBtns = document.querySelectorAll('.download-btn');
    
    downloadBtns.forEach(btn => {
        btn.addEventListener('click', function(e) {
            e.preventDefault();
            const wallpaperName = this.getAttribute('onclick')
                .match(/'([^']+)'/)[1];
            downloadWallpaper(wallpaperName);
        });
    });
}

function downloadWallpaper(wallpaperName) {
    // Create canvas with wallpaper design (1080 x 2340px)
    const canvas = createWallpaperCanvas(wallpaperName);
    
    // Download the canvas as image
    const link = document.createElement('a');
    link.href = canvas.toDataURL('image/png');
    link.download = wallpaperName;
    document.body.appendChild(link);
    link.click();
    document.body.removeChild(link);
    
    // Show feedback
    showDownloadFeedback(wallpaperName);
}

function createWallpaperCanvas(wallpaperName) {
    const canvas = document.createElement('canvas');
    const ctx = canvas.getContext('2d');
    
    // Mobile wallpaper dimensions
    canvas.width = 1080;
    canvas.height = 2340;
    
    // Color palette
    const colors = {
        maroon: '#800020',
        maroonDark: '#5c0015',
        maroonLight: '#9d3d4d',
        white: '#f5f5f5',
        gold: '#d4af37',
        goldDark: '#a88e2f'
    };
    
    // Draw wallpaper based on type
    switch(wallpaperName) {
        case 'wallpaper-1.png':
            drawGeometricMaroon(ctx, canvas, colors);
            break;
        case 'wallpaper-2.png':
            drawGoldStripes(ctx, canvas, colors);
            break;
        case 'wallpaper-3.png':
            drawAbstractWaves(ctx, canvas, colors);
            break;
        case 'wallpaper-4.png':
            drawMarbleTexture(ctx, canvas, colors);
            break;
        case 'wallpaper-5.png':
            drawGradientFade(ctx, canvas, colors);
            break;
        case 'wallpaper-6.png':
            drawHexagonGrid(ctx, canvas, colors);
            break;
    }
    
    return canvas;
}

function drawGeometricMaroon(ctx, canvas, colors) {
    // Background gradient
    const gradient = ctx.createLinearGradient(0, 0, canvas.width, canvas.height);
    gradient.addColorStop(0, colors.maroon);
    gradient.addColorStop(0.5, colors.maroonDark);
    gradient.addColorStop(1, colors.gold);
    ctx.fillStyle = gradient;
    ctx.fillRect(0, 0, canvas.width, canvas.height);
    
    // Geometric shapes
    ctx.fillStyle = 'rgba(212, 175, 55, 0.15)';
    ctx.beginPath();
    ctx.moveTo(canvas.width, 0);
    ctx.lineTo(canvas.width * 0.85, canvas.height);
    ctx.lineTo(canvas.width, canvas.height * 0.85);
    ctx.fill();
    
    // Additional shapes
    drawCircle(ctx, canvas.width * 0.2, canvas.height * 0.3, 200, 'rgba(255, 255, 255, 0.05)');
}

function drawGoldStripes(ctx, canvas, colors) {
    const stripeWidth = canvas.width / 3;
    
    // Stripe 1 - Gold
    ctx.fillStyle = colors.gold;
    ctx.fillRect(0, 0, stripeWidth, canvas.height);
    
    // Stripe 2 - Maroon
    ctx.fillStyle = colors.maroon;
    ctx.fillRect(stripeWidth, 0, stripeWidth, canvas.height);
    
    // Stripe 3 - White
    ctx.fillStyle = colors.white;
    ctx.fillRect(stripeWidth * 2, 0, stripeWidth, canvas.height);
    
    // Add subtle pattern overlay
    ctx.fillStyle = 'rgba(0, 0, 0, 0.05)';
    for (let i = 0; i < 10; i++) {
        ctx.fillRect(0, i * 234, canvas.width, 50);
    }
}

function drawAbstractWaves(ctx, canvas, colors) {
    // Background gradient
    const gradient = ctx.createLinearGradient(0, 0, canvas.width, canvas.height);
    gradient.addColorStop(0, colors.maroon);
    gradient.addColorStop(0.25, colors.maroonDark);
    gradient.addColorStop(0.5, colors.maroonLight);
    gradient.addColorStop(0.75, colors.gold);
    gradient.addColorStop(1, colors.maroon);
    ctx.fillStyle = gradient;
    ctx.fillRect(0, 0, canvas.width, canvas.height);
    
    // Draw wave patterns
    ctx.fillStyle = 'rgba(255, 255, 255, 0.08)';
    for (let i = 0; i < 5; i++) {
        drawWave(ctx, canvas, i * 300);
    }
}

function drawWave(ctx, canvas, yOffset) {
    const amplitude = 100;
    const wavelength = 400;
    
    ctx.beginPath();
    ctx.moveTo(0, yOffset);
    
    for (let x = 0; x < canvas.width; x += 20) {
        const y = yOffset + Math.sin((x / wavelength) * Math.PI * 2) * amplitude;
        ctx.lineTo(x, y);
    }
    
    ctx.lineTo(canvas.width, canvas.height);
    ctx.lineTo(0, canvas.height);
    ctx.closePath();
    ctx.fill();
}

function drawMarbleTexture(ctx, canvas, colors) {
    // Base gradient
    const gradient = ctx.createLinearGradient(0, 0, canvas.width, canvas.height);
    gradient.addColorStop(0, colors.maroon);
    gradient.addColorStop(0.5, colors.maroonLight);
    gradient.addColorStop(1, colors.gold);
    ctx.fillStyle = gradient;
    ctx.fillRect(0, 0, canvas.width, canvas.height);
    
    // Add marble-like texture with circles
    ctx.fillStyle = 'rgba(255, 255, 255, 0.1)';
    for (let i = 0; i < 20; i++) {
        const x = Math.random() * canvas.width;
        const y = Math.random() * canvas.height;
        const radius = Math.random() * 150 + 50;
        drawCircle(ctx, x, y, radius, `rgba(255, 255, 255, ${Math.random() * 0.1})`);
    }
}

function drawGradientFade(ctx, canvas, colors) {
    // Vertical gradient
    const gradient = ctx.createLinearGradient(0, 0, 0, canvas.height);
    gradient.addColorStop(0, colors.maroon);
    gradient.addColorStop(0.3, colors.maroonDark);
    gradient.addColorStop(0.6, colors.maroonLight);
    gradient.addColorStop(0.85, colors.gold);
    gradient.addColorStop(1, colors.maroonDark);
    ctx.fillStyle = gradient;
    ctx.fillRect(0, 0, canvas.width, canvas.height);
}

function drawHexagonGrid(ctx, canvas, colors) {
    // Base gradient
    const gradient = ctx.createLinearGradient(0, 0, canvas.width, canvas.height);
    gradient.addColorStop(0, colors.maroon);
    gradient.addColorStop(0.5, colors.maroonLight);
    gradient.addColorStop(1, colors.gold);
    ctx.fillStyle = gradient;
    ctx.fillRect(0, 0, canvas.width, canvas.height);
    
    // Draw hexagon grid
    const hexWidth = 60;
    ctx.strokeStyle = 'rgba(255, 255, 255, 0.1)';
    ctx.lineWidth = 1;
    
    for (let y = 0; y < canvas.height; y += hexWidth * 1.5) {
        for (let x = 0; x < canvas.width; x += hexWidth * 2) {
            const offsetX = (y / (hexWidth * 1.5)) % 2 === 1 ? hexWidth : 0;
            drawHexagon(ctx, x + offsetX, y, hexWidth / 2);
        }
    }
}

function drawHexagon(ctx, x, y, size) {
    ctx.beginPath();
    for (let i = 0; i < 6; i++) {
        const angle = (i * Math.PI) / 3;
        const hx = x + size * Math.cos(angle);
        const hy = y + size * Math.sin(angle);
        if (i === 0) ctx.moveTo(hx, hy);
        else ctx.lineTo(hx, hy);
    }
    ctx.closePath();
    ctx.stroke();
}

function drawCircle(ctx, x, y, radius, fillStyle) {
    ctx.fillStyle = fillStyle;
    ctx.beginPath();
    ctx.arc(x, y, radius, 0, Math.PI * 2);
    ctx.fill();
}

// ==========================================
// DOWNLOAD FEEDBACK
// ==========================================

function showDownloadFeedback(wallpaperName) {
    // Create feedback element
    const feedback = document.createElement('div');
    feedback.className = 'download-feedback';
    feedback.textContent = `✓ ${wallpaperName} downloaded!`;
    feedback.style.cssText = `
        position: fixed;
        bottom: 20px;
        left: 50%;
        transform: translateX(-50%);
        background: linear-gradient(135deg, #800020, #5c0015);
        color: white;
        padding: 12px 20px;
        border-radius: 8px;
        font-size: 14px;
        font-weight: 600;
        box-shadow: 0 4px 12px rgba(128, 0, 32, 0.3);
        z-index: 1000;
        animation: slideUp 0.3s ease;
    `;
    
    document.body.appendChild(feedback);
    
    // Remove feedback after 2 seconds
    setTimeout(() => {
        feedback.style.animation = 'slideDown 0.3s ease';
        setTimeout(() => document.body.removeChild(feedback), 300);
    }, 2000);
}

// ==========================================
// UTILITY: ADD CSS ANIMATIONS TO DOCUMENT
// ==========================================

const style = document.createElement('style');
style.textContent = `
    @keyframes slideUp {
        from {
            opacity: 0;
            transform: translateX(-50%) translateY(20px);
        }
        to {
            opacity: 1;
            transform: translateX(-50%) translateY(0);
        }
    }
    
    @keyframes slideDown {
        from {
            opacity: 1;
            transform: translateX(-50%) translateY(0);
        }
        to {
            opacity: 0;
            transform: translateX(-50%) translateY(20px);
        }
    }
`;
document.head.appendChild(style);

// ==========================================
// ADDITIONAL FEATURES - FUTURE INTEGRATION
// ==========================================

// Store user preferences (localStorage example)
function saveUserPreferences(preferences) {
    localStorage.setItem('maroonMatchdayPrefs', JSON.stringify(preferences));
}

function getUserPreferences() {
    const prefs = localStorage.getItem('maroonMatchdayPrefs');
    return prefs ? JSON.parse(prefs) : {};
}

// Log app version
console.log('🔴 Maroon Matchday v1.0 - Hearts FC Fan App Loaded');
