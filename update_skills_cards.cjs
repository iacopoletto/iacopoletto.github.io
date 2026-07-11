const fs = require('fs');

let content = fs.readFileSync('src/components/SkillsComp.tsx', 'utf8');
content = content.replace(/hover:shadow-\[0_12px_35px_rgba\(0,0,0,0\.05\)\]/g, 'hover:shadow-[0_20px_40px_-10px_rgba(0,0,0,0.08)] hover:-translate-y-1 hover:scale-[1.005]');
fs.writeFileSync('src/components/SkillsComp.tsx', content);

