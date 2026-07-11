const fs = require('fs');

let content = fs.readFileSync('src/components/ThesisChapters.tsx', 'utf8');

const target = `<p
                        className="text-[#86868b] leading-relaxed font-medium transition-all duration-300 ease-[cubic-bezier(0.2,1,0.3,1)] whitespace-pre-line"
                        style={{ fontSize: \`\${0.875 * textSizeMultiplier}rem\` }}
                      >
                        {chapter.summary}
                      </p>`;

const replacement = `<div
                        className="text-[#86868b] leading-relaxed font-medium transition-all duration-300 ease-[cubic-bezier(0.2,1,0.3,1)] markdown-body"
                        style={{ fontSize: \`\${0.875 * textSizeMultiplier}rem\` }}
                      >
                        <Markdown>{chapter.summary}</Markdown>
                      </div>`;

if (content.includes(target)) {
  content = content.replace(target, replacement);
  fs.writeFileSync('src/components/ThesisChapters.tsx', content);
  console.log("Replaced chapter.summary");
} else {
    console.log("target not found");
}

