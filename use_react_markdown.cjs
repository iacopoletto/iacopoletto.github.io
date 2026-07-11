const fs = require('fs');

let content = fs.readFileSync('src/components/ThesisChapters.tsx', 'utf8');

if (!content.includes('import Markdown')) {
  content = content.replace(
    'import React from "react";',
    'import React from "react";\nimport Markdown from "react-markdown";'
  );
}

const pTarget = `<p
                                        className="text-[#86868b] leading-relaxed font-medium transition-all duration-300 ease-[cubic-bezier(0.2,1,0.3,1)]"
                                        style={{
                                          fontSize: \`\${0.75 * textSizeMultiplier}rem\`,
                                        }}
                                      >
                                        {subsec.content}
                                      </p>`;

const divTarget = `<div
                                        className="text-[#86868b] leading-relaxed font-medium transition-all duration-300 ease-[cubic-bezier(0.2,1,0.3,1)] markdown-body"
                                        style={{
                                          fontSize: \`\${0.75 * textSizeMultiplier}rem\`,
                                        }}
                                      >
                                        <Markdown>{subsec.content}</Markdown>
                                      </div>`;

if (content.includes(pTarget)) {
  content = content.replace(pTarget, divTarget);
  fs.writeFileSync('src/components/ThesisChapters.tsx', content);
  console.log("Replaced p with Markdown div in ThesisChapters.tsx");
} else {
  // Let's do a more robust replace
  const regex = /<p[^>]*>\s*\{subsec\.content\}\s*<\/p>/;
  if (regex.test(content)) {
    content = content.replace(regex, divTarget);
    fs.writeFileSync('src/components/ThesisChapters.tsx', content);
    console.log("Replaced using regex in ThesisChapters.tsx");
  } else {
    console.log("Could not find the target p element.");
  }
}

