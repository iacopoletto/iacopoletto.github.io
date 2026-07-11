const fs = require('fs');

let content = fs.readFileSync('src/components/ThesisChapters.tsx', 'utf8');

const target = `<li key={dIdx}>{detail}</li>`;
const replacement = `<li key={dIdx} className="markdown-body inline-block"><Markdown>{detail}</Markdown></li>`;

if (content.includes(target)) {
  content = content.replace(target, replacement);
  fs.writeFileSync('src/components/ThesisChapters.tsx', content);
  console.log("Replaced tech details");
} else {
    console.log("target not found");
}

