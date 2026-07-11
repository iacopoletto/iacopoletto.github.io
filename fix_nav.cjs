const fs = require('fs');
let content = fs.readFileSync('src/App.tsx', 'utf8');

// Replace the grid nav
content = content.replace(
  /<nav\n\s+className="hidden lg:grid items-center justify-items-center w-full max-w-\[1040px\] mx-4 text-\[11px\] xl:text-xs font-normal whitespace-nowrap"\n\s+style={{ gridTemplateColumns: "repeat\\(8, minmax\\(0, 1fr\\)\\)" }}\n\s+>/,
  `<nav
              className="hidden lg:flex items-center justify-center flex-1 mx-8 gap-4 xl:gap-8 text-[11px] xl:text-xs font-normal whitespace-nowrap"
            >`
);

fs.writeFileSync('src/App.tsx', content);

