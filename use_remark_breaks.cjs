const fs = require('fs');

const files = [
  'src/components/ThesisChapters.tsx',
  'src/components/AIPortfolioSimulator.tsx',
  'src/components/ChatGuide.tsx'
];

files.forEach(file => {
  if (fs.existsSync(file)) {
    let content = fs.readFileSync(file, 'utf8');
    
    if (content.includes('import Markdown from "react-markdown"')) {
      if (!content.includes('import remarkBreaks')) {
        content = content.replace(
          'import Markdown from "react-markdown";',
          'import Markdown from "react-markdown";\nimport remarkBreaks from "remark-breaks";'
        );
      }
      
      content = content.replace(/<Markdown>/g, '<Markdown remarkPlugins={[remarkBreaks]}>');
      
      fs.writeFileSync(file, content);
      console.log(`Updated ${file}`);
    }
  }
});

