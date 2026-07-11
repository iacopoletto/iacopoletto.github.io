const fs = require('fs');

let content = fs.readFileSync('src/components/ThesisChapters.tsx', 'utf8');

content = content.replace(
  'className="text-[#86868b] leading-relaxed font-medium transition-all duration-300 ease-[cubic-bezier(0.2,1,0.3,1)]"',
  'className="text-[#86868b] leading-relaxed font-medium transition-all duration-300 ease-[cubic-bezier(0.2,1,0.3,1)] whitespace-pre-line"'
);

fs.writeFileSync('src/components/ThesisChapters.tsx', content);

