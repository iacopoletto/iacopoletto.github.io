const fs = require('fs');
let content = fs.readFileSync('src/components/Tooltip.tsx', 'utf8');
content = content.replace('className="relative inline-block"', 'className="relative inline-flex items-center justify-center"');
fs.writeFileSync('src/components/Tooltip.tsx', content);
