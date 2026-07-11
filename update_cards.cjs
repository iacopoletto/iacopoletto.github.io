const fs = require('fs');

let aContent = fs.readFileSync('src/components/AziendaInCodice.tsx', 'utf8');
aContent = aContent.replace(/hover:shadow-\[0_15px_42px_rgba\(0,0,0,0\.07\)\] flex flex-col justify-between transition-all duration-300 h-full/g, 'hover:shadow-[0_20px_40px_-10px_rgba(0,0,0,0.08)] hover:-translate-y-1 hover:scale-[1.005] flex flex-col justify-between transition-all duration-500 ease-[cubic-bezier(0.16,1,0.3,1)] h-full');
fs.writeFileSync('src/components/AziendaInCodice.tsx', aContent);

let pContent = fs.readFileSync('src/components/ProgettiTesi.tsx', 'utf8');
pContent = pContent.replace(/hover:shadow-\[0_10px_35px_rgba\(0,0,0,0\.04\)\]/g, 'hover:shadow-[0_20px_40px_-10px_rgba(0,0,0,0.08)] hover:-translate-y-1 hover:scale-[1.005] duration-500 ease-[cubic-bezier(0.16,1,0.3,1)]');
fs.writeFileSync('src/components/ProgettiTesi.tsx', pContent);

