const fs = require('fs');
const path = require('path');

const srcPath = 'C:\\Users\\manso\\AppData\\Local\\Temp\\claude\\19de2defe4276ef9\\9094f2ae-7b85-4639-bdff-43aeb242b999\\images\\14.png';
const iconsDir = path.join(__dirname, 'icons');

if (!fs.existsSync(iconsDir)) {
    fs.mkdirSync(iconsDir, { recursive: true });
}

if (fs.existsSync(srcPath)) {
    fs.copyFileSync(srcPath, path.join(iconsDir, 'icon-192x192.png'));
    fs.copyFileSync(srcPath, path.join(iconsDir, 'icon-512x512.png'));
    fs.copyFileSync(srcPath, path.join(__dirname, 'favicon.ico'));
    console.log('Icons copied successfully!');
} else {
    console.log('Source image not found at:', srcPath);
}
