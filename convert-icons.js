const sharp = require('sharp');
const fs = require('fs');
const path = require('path');

const iconDir = path.join(__dirname, 'miniprogram', 'images', 'icons');
const size = 81; // tabBar 推荐图标大小

const icons = [
  'tab-home', 'tab-home-active',
  'tab-plaza', 'tab-plaza-active', 
  'tab-message', 'tab-message-active',
  'tab-mine', 'tab-mine-active',
  'tab-publish',
];

async function convertAll() {
  for (const name of icons) {
    const svgPath = path.join(iconDir, `${name}.svg`);
    const pngPath = path.join(iconDir, `${name}.png`);
    
    if (!fs.existsSync(svgPath)) {
      console.log(`Skip: ${name}.svg not found`);
      continue;
    }
    
    const svgBuffer = fs.readFileSync(svgPath);
    await sharp(svgBuffer)
      .resize(size, size)
      .png()
      .toFile(pngPath);
    
    console.log(`Converted: ${name}.svg -> ${name}.png`);
  }
  
  console.log('All done!');
}

convertAll().catch(console.error);
