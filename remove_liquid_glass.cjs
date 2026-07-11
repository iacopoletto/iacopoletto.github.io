const fs = require('fs');

function replaceInFile(filePath) {
  let content = fs.readFileSync(filePath, 'utf8');

  // Replace App.tsx global click handler strings
  content = content.replace(/, \.liquid-glass-button, \.liquid-glass-dock-item/g, '');
  content = content.replace(/, \.liquid-glass-dock, \[id\*='tab'\], \[class\*='tab'\], \.liquid-glass-dock-item/g, ", [id*='tab'], [class*='tab']");
  content = content.replace(/clickable\.classList\.contains\("liquid-glass-dock-item"\) \|\|/g, '');

  // AIPortfolioSimulator.tsx
  content = content.replace(/: "text-black liquid-glass-button"/g, ': "bg-black text-white hover:bg-black/90"');
  content = content.replace(/liquid-glass-button text-white/g, 'bg-[#0071e3] text-white hover:bg-[#0071e3]/90');

  // ChatGuide.tsx
  content = content.replace(/\? "text-black cursor-pointer liquid-glass-button"/g, '? "bg-black text-white cursor-pointer hover:bg-black/90"');

  // ThesisChapters.tsx
  content = content.replace(/: "liquid-glass-button text-white border-transparent shadow-3xs"/g, ': "bg-[#0071e3] text-white border-transparent shadow-sm hover:bg-[#0071e3]/90"');

  // HeaderSearch.tsx
  content = content.replace(/liquid-glass-card/g, 'bg-white/90 backdrop-blur-md border border-[#e5e5e7]');

  // SectionSummaryModal.tsx
  // Already caught by "liquid-glass-button text-white"

  // App.tsx specific cases
  content = content.replace(/text-black rounded-full text-xs font-normal tracking-tight transition-all liquid-glass-button/g, 'bg-black text-white hover:bg-black/80 rounded-full text-xs font-normal tracking-tight transition-all');
  content = content.replace(/bg-\[#0071e3\] text-white font-medium shadow-sm liquid-glass-button/g, 'bg-[#0071e3] text-white hover:bg-[#0071e3]/90 font-medium shadow-sm');
  
  // Clean up any stray classes
  content = content.replace(/liquid-glass-button/g, 'bg-black text-white hover:bg-black/90');
  content = content.replace(/liquid-glass-card/g, 'bg-white/90 backdrop-blur-md border border-[#e5e5e7]');
  content = content.replace(/liquid-glass-dock/g, 'bg-white/80 backdrop-blur-md border border-[#e5e5e7]');
  content = content.replace(/liquid-glass-dock-item/g, 'hover:bg-black/5');

  fs.writeFileSync(filePath, content);
}

['src/components/AIPortfolioSimulator.tsx', 'src/components/ChatGuide.tsx', 'src/components/ThesisChapters.tsx', 'src/components/HeaderSearch.tsx', 'src/components/SectionSummaryModal.tsx', 'src/App.tsx'].forEach(replaceInFile);

// Now for index.css
let css = fs.readFileSync('src/index.css', 'utf8');

// remove everything between /* Liquid Glass Styles */ and color-scheme: light;
css = css.replace(/\/\* Liquid Glass Styles \*\/(.|\n)*?color-scheme: light;/g, 'color-scheme: light;');

// remove everything between /* --- Apple "Liquid Glass" Premium CSS Engine --- */ and @media print
css = css.replace(/\/\* --- Apple "Liquid Glass" Premium CSS Engine --- \*\/(.|\n)*?@media print/g, '@media print');

// remove .liquid-glass-card from @media print
css = css.replace(/section, \.liquid-glass-card, \.bg-white, blockquote \{/g, 'section, .bg-white, blockquote {');
css = css.replace(/\.liquid-glass-card \{(.|\n)*?\}/g, '');

fs.writeFileSync('src/index.css', css);

