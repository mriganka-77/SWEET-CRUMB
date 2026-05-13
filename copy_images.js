const fs = require('fs');
const path = require('path');

const srcDir = '/Users/mriganka/.gemini/antigravity/brain/5b2ac1b7-6b2c-44eb-9a17-860433cc4cbf';
const destDir = '/Users/mriganka/Downloads/project-ready-main/src/assets/cakes';

if (!fs.existsSync(destDir)) {
  fs.mkdirSync(destDir, { recursive: true });
}

const files = fs.readdirSync(srcDir);
const mappings = {
  'belgian_chocolate_truffle': 'belgian-truffle.png',
  'double_choco_fudge': 'double-fudge.png',
  'mixed_berry_bliss': 'mixed-berry.png',
  'tropical_fruit_garden': 'tropical-fruit.png',
  'strawberry_swirl_cupcake': 'strawberry-cupcake.png',
  'sprinkle_party_cupcakes': 'sprinkle-cupcakes.png',
  'rainbow_sprinkle_birthday': 'rainbow-birthday.png',
  'classic_vanilla_birthday': 'classic-birthday.png'
};

files.forEach(file => {
  if (file.endsWith('.png')) {
    for (const [key, newName] of Object.entries(mappings)) {
      if (file.startsWith(key)) {
        fs.copyFileSync(path.join(srcDir, file), path.join(destDir, newName));
      }
    }
  }
});
