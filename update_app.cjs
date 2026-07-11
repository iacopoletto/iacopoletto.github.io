const fs = require('fs');

let content = fs.readFileSync('src/App.tsx', 'utf8');

const loaderCode = `const LoadingFallback = () => (
  <div className="h-[60vh] flex flex-col items-center justify-center gap-4 text-[#86868b] animate-pulse">
    <div className="w-8 h-8 rounded-full border-2 border-[#e5e5e7] border-t-[black] animate-spin" />
    <span className="text-xs tracking-wider uppercase">Caricamento risorsa...</span>
  </div>
);

`;

if (!content.includes('LoadingFallback')) {
  content = content.replace('export default function App() {', loaderCode + 'export default function App() {');
}

// Replace <HeaderHero />
content = content.replace(/<HeaderHero \/>/g, '<Suspense fallback={<LoadingFallback />}><HeaderHero /></Suspense>');
content = content.replace(/<AziendaInCodice \/>/g, '<Suspense fallback={<LoadingFallback />}><AziendaInCodice /></Suspense>');
content = content.replace(/<ProgettiTesi \/>/g, '<Suspense fallback={<LoadingFallback />}><ProgettiTesi /></Suspense>');
content = content.replace(/<AIPortfolioSimulator \/>/g, '<Suspense fallback={<LoadingFallback />}><AIPortfolioSimulator /></Suspense>');
content = content.replace(/<SkillsComp \/>/g, '<Suspense fallback={<LoadingFallback />}><SkillsComp /></Suspense>');
content = content.replace(/<ChatGuide \/>/g, '<Suspense fallback={<LoadingFallback />}><ChatGuide /></Suspense>');

fs.writeFileSync('src/App.tsx', content);
