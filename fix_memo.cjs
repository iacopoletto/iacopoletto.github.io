const fs = require('fs');

const filesToMemoize = [
  'src/components/ThesisBreadcrumbs.tsx',
  'src/components/QuickNavigator.tsx',
  'src/components/MouseTrail.tsx',
  'src/components/SectionSummaryModal.tsx',
  'src/components/HeaderSearch.tsx'
];

for (const file of filesToMemoize) {
  let content = fs.readFileSync(file, 'utf8');
  if (content.includes('export default function') && !content.includes('React.memo(function')) {
    if (!content.includes('import React')) {
      content = 'import React from "react";\n' + content;
    }
    content = content.replace(/export default function ([A-Za-z0-9_]+)/g, 'export default React.memo(function $1');
    content = content.replace(/export default React\.memo\(function ([A-Za-z0-9_]+)\((.*)\) \{/g, 'export default React.memo(function $1($2) {');
    // We need to add `)` at the end of the file.
    content = content + '\n);\n';
    fs.writeFileSync(file, content);
  }
}
