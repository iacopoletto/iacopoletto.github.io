const fs = require('fs');
let pContent = fs.readFileSync('src/components/ProgettiTesi.tsx', 'utf8');
pContent = pContent.replace(
  /    <\/section>\n  \);\n\}/,
  '    </section>\n  );\n});'
);
fs.writeFileSync('src/components/ProgettiTesi.tsx', pContent);
