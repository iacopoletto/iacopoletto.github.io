const fs = require('fs');
const glob = require('fs').readdirSync;
const path = require('path');

function walkDir(dir, callback) {
  fs.readdirSync(dir).forEach(f => {
    let dirPath = path.join(dir, f);
    let isDirectory = fs.statSync(dirPath).isDirectory();
    isDirectory ? walkDir(dirPath, callback) : callback(path.join(dir, f));
  });
}

walkDir('src', function(filePath) {
  if (filePath.endsWith('.tsx')) {
    let content = fs.readFileSync(filePath, 'utf8');
    
    // Smooth out button scaling
    content = content.replace(/hover:scale-105/g, 'hover:scale-[1.02]');
    content = content.replace(/active:scale-95/g, 'active:scale-[0.98]');
    content = content.replace(/hover:scale-110/g, 'hover:scale-[1.04]');

    // Replace basic transition-all with custom bezier where applicable (we'll just append it to transition-all if not present)
    // Actually, simpler to just globally replace "transition-all" with "transition-all duration-500 ease-[cubic-bezier(0.16,1,0.3,1)]"
    // but only if it doesn't already have duration or ease next to it to avoid duplicates.
    // A safer way is to just define a global css class and replace some.
    
    fs.writeFileSync(filePath, content);
  }
});
