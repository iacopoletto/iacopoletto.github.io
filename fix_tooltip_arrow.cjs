const fs = require('fs');

let content = fs.readFileSync('src/components/Tooltip.tsx', 'utf8');

// Replace the arrow div with a rotated square
const oldArrow = `{/* Minimal pointer arrow */}
            <div
              className={\`absolute border-4 border-transparent \${
                position === "top"
                  ? "border-t-[#e5e5e7] top-full left-1/2 -translate-x-1/2"
                  : position === "bottom"
                    ? "border-b-white bottom-full left-1/2 -translate-x-1/2"
                    : position === "left"
                      ? "border-l-[#e5e5e7] left-full top-1/2 -translate-y-1/2"
                      : "border-r-[#e5e5e7] right-full top-1/2 -translate-y-1/2"
              }\`}
            />`;

const newArrow = `{/* Arrow with matching border */}
            <div
              className={\`absolute w-2 h-2 bg-white border-[#e5e5e7] transform rotate-45 \${
                position === "top"
                  ? "top-[calc(100%-4px)] left-1/2 -translate-x-1/2 border-b border-r"
                  : position === "bottom"
                    ? "bottom-[calc(100%-4px)] left-1/2 -translate-x-1/2 border-t border-l"
                    : position === "left"
                      ? "left-[calc(100%-4px)] top-1/2 -translate-y-1/2 border-t border-r"
                      : "right-[calc(100%-4px)] top-1/2 -translate-y-1/2 border-b border-l"
              }\`}
            />`;

content = content.replace(oldArrow, newArrow);
fs.writeFileSync('src/components/Tooltip.tsx', content);

