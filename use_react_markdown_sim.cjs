const fs = require('fs');

let content = fs.readFileSync('src/components/AIPortfolioSimulator.tsx', 'utf8');

if (!content.includes('import Markdown')) {
  content = content.replace(
    'import React from "react";',
    'import React from "react";\nimport Markdown from "react-markdown";'
  );
}

const target = `{draft.emailContent}`;
const replacement = `<Markdown>{draft.emailContent}</Markdown>`;

if (content.includes(target)) {
  content = content.replace(target, replacement);
  // also add markdown-body to the wrapper
  content = content.replace(
    `className="p-8 md:p-10 bg-white leading-relaxed text-sm text-[#1d1d1f] whitespace-pre-wrap select-all font-medium border-b border-[#e5e5e7] "`,
    `className="p-8 md:p-10 bg-white leading-relaxed text-sm text-[#1d1d1f] whitespace-pre-wrap select-all font-medium border-b border-[#e5e5e7] markdown-body"`
  );
  fs.writeFileSync('src/components/AIPortfolioSimulator.tsx', content);
  console.log("Replaced emailContent with Markdown");
} else {
    console.log("target not found");
}

