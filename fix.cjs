const fs = require('fs');
let content = fs.readFileSync('src/components/Tooltip.tsx', 'utf8');

const positionClasses = `  // Position class mappings and spring animation direction offsets
  const positionClasses = {
    top: "bottom-full left-1/2 -translate-x-1/2 mb-2 origin-bottom",
    bottom: "top-full left-1/2 -translate-x-1/2 mt-2 origin-top",
    left: "right-full top-1/2 -translate-y-1/2 mr-2 origin-right",
    right: "left-full top-1/2 -translate-y-1/2 ml-2 origin-left",
  };`;

const newPositionClasses = `  // Position class mappings and spring animation direction offsets
  const positionClasses = {
    top: "bottom-full left-1/2 mb-2 origin-bottom",
    bottom: "top-full left-1/2 mt-2 origin-top",
    left: "right-full top-1/2 mr-2 origin-right",
    right: "left-full top-1/2 ml-2 origin-left",
  };`;

content = content.replace(positionClasses, newPositionClasses);
content = content.replace('className="relative inline-flex items-center justify-center"', 'className="relative w-fit h-fit inline-flex items-center justify-center"');

fs.writeFileSync('src/components/Tooltip.tsx', content);
