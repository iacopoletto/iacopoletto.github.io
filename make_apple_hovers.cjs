const fs = require('fs');
const glob = require('fs').readdirSync;
const path = require('path');

function walkDir(dir, callback) {
  fs.readdirSync(dir).forEach(f => {
    let dirPath = path.join(dir, f);
    if (fs.statSync(dirPath).isDirectory()) {
      walkDir(dirPath, callback);
    } else if (f.endsWith('.tsx')) {
      callback(dirPath);
    }
  });
}

const easeClass = 'ease-[cubic-bezier(0.2,1,0.3,1)]';

walkDir('src', function(filePath) {
  let content = fs.readFileSync(filePath, 'utf8');
  let changed = false;

  // Enhance all cursor-pointer elements that have transition-all
  content = content.replace(/transition-all/g, (match, offset, str) => {
    // If it already has an ease class near it, skip
    let snippet = str.substring(offset, offset + 40);
    if (snippet.includes('ease-')) return match;
    changed = true;
    return `transition-all duration-300 ${easeClass}`;
  });
  
  // Specifically for hover:bg-black/5 or hover:bg-[#f5f5f7] add a slight scale if it's a button or clickable looking thing
  content = content.replace(/hover:bg-black\/5(?!.*hover:scale-)/g, 'hover:bg-black/5 hover:scale-[1.01] active:scale-[0.98]');
  content = content.replace(/hover:bg-\[#f5f5f7\](?!.*hover:scale-)/g, 'hover:bg-[#f5f5f7] hover:scale-[1.01] active:scale-[0.98]');
  content = content.replace(/hover:bg-\[#e8e8ed\](?!.*hover:scale-)/g, 'hover:bg-[#e8e8ed] hover:scale-[1.01] active:scale-[0.98]');

  // Primary buttons (blue or black) that don't have scale
  content = content.replace(/hover:bg-\[#0071e3\]\/90(?!.*hover:scale-)/g, 'hover:bg-[#0071e3]/90 hover:scale-[1.02] active:scale-[0.98]');
  content = content.replace(/hover:bg-black\/90(?!.*hover:scale-)/g, 'hover:bg-black/90 hover:scale-[1.02] active:scale-[0.98]');
  content = content.replace(/hover:bg-black\/80(?!.*hover:scale-)/g, 'hover:bg-black/80 hover:scale-[1.02] active:scale-[0.98]');
  
  // Some standard tailwind fixes to prevent double durations
  content = content.replace(/duration-300 duration-300/g, 'duration-300');
  content = content.replace(/duration-500 duration-300/g, 'duration-500');
  content = content.replace(/duration-[0-9]+ duration-300/g, 'duration-300'); // if there was another duration before transition-all

  if (changed) {
    fs.writeFileSync(filePath, content);
  }
});
