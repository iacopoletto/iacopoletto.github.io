const fs = require('fs');

let content = fs.readFileSync('src/components/Tooltip.tsx', 'utf8');

const newArrow2 = `{/* Arrow with matching border */}
            <div
              className={\`absolute w-2 h-2 bg-white border-[#e5e5e7] \${
                position === "top"
                  ? "top-full left-1/2 -translate-x-1/2 -translate-y-1/2 border-b border-r rotate-45"
                  : position === "bottom"
                    ? "bottom-full left-1/2 -translate-x-1/2 translate-y-1/2 border-t border-l rotate-45"
                    : position === "left"
                      ? "left-full top-1/2 -translate-x-1/2 -translate-y-1/2 border-t border-r rotate-45"
                      : "right-full top-1/2 translate-x-1/2 -translate-y-1/2 border-b border-l rotate-45"
              }\`}
            />`;

content = content.replace(/\{\/\* Arrow with matching border \*\/\}[\s\S]*?\/>/, newArrow2);
fs.writeFileSync('src/components/Tooltip.tsx', content);

