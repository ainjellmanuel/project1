const canvas = document.getElementById('pixel-canvas');
const colorPicker = document.getElementById('color-picker');
const colorPreview = document.getElementById('color-preview');
const eraseBtn = document.getElementById('erase-btn');
const clearBtn = document.getElementById('clear-btn');
const recentColorsContainer = document.getElementById('recent-colors');

let currentColor = '#000000';
let isErasing = false;
let isDrawing = false;
let recentColors = ['#8b6f47', '#d4a574', '#4a3728', '#2d2316', '#1a1410']; // Mona Lisa colors

// Create pixel grid (25 columns x 35 rows = 250px x 350px with 10px pixels)
function createCanvas() {
    for (let i = 0; i < 875; i++) { // 25 * 35 = 875 pixels
        const pixel = document.createElement('div');
        pixel.className = 'pixel';
        pixel.dataset.index = i;

        // Mouse events
        pixel.addEventListener('mousedown', () => {
            isDrawing = true;
            paintPixel(pixel);
        });

        pixel.addEventListener('mouseenter', () => {
            if (isDrawing) {
                paintPixel(pixel);
            }
        });

        pixel.addEventListener('mouseup', () => {
            isDrawing = false;
        });

        // Touch events for mobile
        pixel.addEventListener('touchstart', (e) => {
            e.preventDefault();
            isDrawing = true;
            paintPixel(pixel);
        });

        pixel.addEventListener('touchmove', (e) => {
            e.preventDefault();
            const touch = e.touches[0];
            const element = document.elementFromPoint(touch.clientX, touch.clientY);
            if (element && element.classList.contains('pixel')) {
                paintPixel(element);
            }
        });

        pixel.addEventListener('touchend', () => {
            isDrawing = false;
        });

        canvas.appendChild(pixel);
    }
}

// Paint or erase pixel
function paintPixel(pixel) {
    if (isErasing) {
        pixel.style.backgroundColor = 'white';
    } else {
        pixel.style.backgroundColor = currentColor;
    }
}

// Add color to recent colors
function addToRecentColors(color) {
    // Don't add if it's already the most recent color
    if (recentColors[0] === color) return;

    // Remove color if it exists elsewhere in the array
    const index = recentColors.indexOf(color);
    if (index > -1) {
        recentColors.splice(index, 1);
    }

    // Add to beginning
    recentColors.unshift(color);

    // Keep only last 8 colors
    if (recentColors.length > 8) {
        recentColors.pop();
    }

    displayRecentColors();
}

// Display recent colors
function displayRecentColors() {
    recentColorsContainer.innerHTML = '';
    recentColors.forEach(color => {
        const swatch = document.createElement('div');
        swatch.className = 'recent-color-swatch';
        swatch.style.backgroundColor = color;
        swatch.title = color;
        swatch.addEventListener('click', () => {
            currentColor = color;
            colorPicker.value = color;
            colorPreview.style.backgroundColor = color;
            if (isErasing) {
                isErasing = false;
                eraseBtn.classList.remove('active');
            }
        });
        recentColorsContainer.appendChild(swatch);
    });
}

// Color picker change
colorPicker.addEventListener('input', (e) => {
    currentColor = e.target.value;
    colorPreview.style.backgroundColor = currentColor;
    addToRecentColors(currentColor);
    if (isErasing) {
        isErasing = false;
        eraseBtn.classList.remove('active');
    }
});

// Eraser toggle
eraseBtn.addEventListener('click', () => {
    isErasing = !isErasing;
    eraseBtn.classList.toggle('active');
});

// Clear all pixels
clearBtn.addEventListener('click', () => {
    const pixels = document.querySelectorAll('.pixel');
    pixels.forEach(pixel => {
        pixel.style.backgroundColor = 'white';
    });
});

// Stop drawing when mouse leaves canvas
document.addEventListener('mouseup', () => {
    isDrawing = false;
});

// Create sample art (Mona Lisa)
function createSampleArt() {
    const pixels = document.querySelectorAll('.pixel');

    // Color palette
    const colors = {
        bg: '#8b9b7d',        // Greenish background
        darkBg: '#6b7a5d',    // Darker background
        hair: '#2d2316',      // Dark brown hair
        darkHair: '#1a1410',  // Very dark hair
        skin: '#d4a574',      // Skin tone
        darkSkin: '#b88f64',  // Shadow skin
        dress: '#4a3728',     // Dark dress
        darkDress: '#2d1f18', // Darker dress
        eye: '#1a1410',       // Eyes
        lip: '#a67c52'        // Lips
    };

    // Paint pixel helper
    const paint = (row, col, color) => {
        const index = row * 25 + col;
        if (pixels[index]) pixels[index].style.backgroundColor = color;
    };

    // Background
    for (let r = 0; r < 35; r++) {
        for (let c = 0; c < 25; c++) {
            paint(r, c, r < 20 ? colors.bg : colors.darkBg);
        }
    }

    // Hair outline and top
    for (let c = 7; c <= 17; c++) paint(4, c, colors.darkHair);
    for (let c = 6; c <= 18; c++) paint(5, c, colors.darkHair);
    for (let c = 5; c <= 19; c++) paint(6, c, colors.hair);

    // Hair sides
    for (let r = 7; r <= 14; r++) {
        paint(r, 5, colors.hair);
        paint(r, 6, colors.hair);
        paint(r, 18, colors.hair);
        paint(r, 19, colors.hair);
    }

    // Face shape
    for (let r = 7; r <= 16; r++) {
        for (let c = 7; c <= 17; c++) {
            if (r >= 7 && r <= 15) {
                paint(r, c, colors.skin);
            }
        }
    }

    // Facial shadows
    paint(8, 7, colors.darkSkin);
    paint(8, 17, colors.darkSkin);
    paint(14, 7, colors.darkSkin);
    paint(14, 17, colors.darkSkin);
    paint(15, 8, colors.darkSkin);
    paint(15, 16, colors.darkSkin);

    // Eyes
    paint(10, 9, colors.eye);
    paint(10, 10, colors.eye);
    paint(10, 14, colors.eye);
    paint(10, 15, colors.eye);

    // Nose
    paint(12, 11, colors.darkSkin);
    paint(12, 12, colors.darkSkin);
    paint(13, 12, colors.darkSkin);

    // Mouth/smile
    paint(14, 10, colors.lip);
    paint(14, 11, colors.lip);
    paint(14, 12, colors.lip);
    paint(14, 13, colors.lip);
    paint(14, 14, colors.lip);

    // Neck
    for (let r = 16; r <= 18; r++) {
        for (let c = 10; c <= 14; c++) {
            paint(r, c, colors.skin);
        }
    }

    // Dress/clothing
    for (let r = 19; r <= 34; r++) {
        for (let c = 6; c <= 18; c++) {
            if (r >= 19 && r <= 22) {
                paint(r, c, colors.dress);
            } else if (r > 22) {
                paint(r, c, colors.darkDress);
            }
        }
    }

    // Dress shoulders
    for (let r = 19; r <= 25; r++) {
        paint(r, 5, colors.darkDress);
        paint(r, 19, colors.darkDress);
        paint(r, 4, colors.darkDress);
        paint(r, 20, colors.darkDress);
    }

    // Hair over shoulders
    paint(15, 5, colors.hair);
    paint(15, 6, colors.hair);
    paint(15, 18, colors.hair);
    paint(15, 19, colors.hair);
    paint(16, 5, colors.darkHair);
    paint(16, 6, colors.darkHair);
    paint(16, 7, colors.darkHair);
    paint(16, 17, colors.darkHair);
    paint(16, 18, colors.darkHair);
    paint(16, 19, colors.darkHair);
}

// Initialize
createCanvas();
colorPreview.style.backgroundColor = currentColor;
createSampleArt();
displayRecentColors();