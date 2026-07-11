const fs = require('fs');

const files = [
  'src/components/HeaderHero.tsx',
  'src/components/AIPortfolioSimulator.tsx',
  'src/components/ChatGuide.tsx',
  'src/components/SkillsComp.tsx',
  'src/components/ThesisChapters.tsx',
  'src/components/AziendaInCodice.tsx',
  'src/components/ProgettiTesi.tsx',
  'src/components/CommissionQuiz.tsx',
  'src/components/QuickNavigator.tsx'
];

files.forEach(file => {
  if (fs.existsSync(file)) {
    let content = fs.readFileSync(file, 'utf8');
    
    // Replace section wrappers bg-white with bg-transparent
    content = content.replace(/className="py-24 px-6 md:px-8 bg-white/g, 'className="py-24 px-6 md:px-8 bg-transparent');
    content = content.replace(/className="py-24 px-6 md:px-8 bg-white min-h-screen/g, 'className="py-24 px-6 md:px-8 bg-transparent min-h-screen');
    content = content.replace(/className="relative min-h-\[90vh\] flex flex-col justify-between items-center text-center pt-8 pb-16 px-6 md:px-8 bg-white /g, 'className="relative min-h-[90vh] flex flex-col justify-between items-center text-center pt-8 pb-16 px-6 md:px-8 bg-transparent ');
    
    content = content.replace(/className={\`px-6 md:px-8 bg-white/g, 'className={`px-6 md:px-8 bg-transparent');

    fs.writeFileSync(file, content);
  }
});
console.log("Done");
