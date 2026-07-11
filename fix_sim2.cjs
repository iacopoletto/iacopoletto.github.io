const fs = require('fs');

let content = fs.readFileSync('src/components/AIPortfolioSimulator.tsx', 'utf8');
content = content.replace(/\n\);\n$/, '\n');
content = content.replace(
  /    <\/section>\n  \);\n\}/,
  '    </section>\n  );\n});'
);
fs.writeFileSync('src/components/AIPortfolioSimulator.tsx', content);

let pContent = fs.readFileSync('src/components/ProgettiTesi.tsx', 'utf8');
pContent = pContent.replace(/\n\);\n$/, '\n');
pContent = pContent.replace(
  /    <\/div>\n  \);\n\}/,
  '    </div>\n  );\n});'
);
fs.writeFileSync('src/components/ProgettiTesi.tsx', pContent);
