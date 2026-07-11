const fs = require('fs');
const path = require('path');

function walkDir(dir, callback) {
  fs.readdirSync(dir).forEach(f => {
    let dirPath = path.join(dir, f);
    let isDirectory = fs.statSync(dirPath).isDirectory();
    isDirectory ? walkDir(dirPath, callback) : callback(path.join(dir, f));
  });
}

walkDir('./src', function(filePath) {
  if (filePath.endsWith('.tsx') || filePath.endsWith('.ts') || filePath.endsWith('.css')) {
    let content = fs.readFileSync(filePath, 'utf8');
    // Regex to match "dark:" followed by any characters that are valid in tailwind classes
    // e.g. dark:bg-zinc-800, dark:hover:text-[#fff], dark:bg-white/10
    // It should match until a space, quote, or backtick
    let newContent = content.replace(/dark:[^\s"'\`]+/g, '');
    
    // Also remove `html.dark ...` from css
    if (filePath.endsWith('.css')) {
       // Just let it be for now, or we can clean up index.css later
    }
    
    if (content !== newContent) {
      fs.writeFileSync(filePath, newContent, 'utf8');
      console.log('Updated', filePath);
    }
  }
});
