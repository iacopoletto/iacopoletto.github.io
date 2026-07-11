const fs = require('fs');

let content = fs.readFileSync('src/components/SectionSummaryModal.tsx', 'utf8');
content = content.replace(/active:scale-\[0.98\](.*?)active:scale-\[0.98\]/g, 'active:scale-[0.98]$1');
fs.writeFileSync('src/components/SectionSummaryModal.tsx', content);

