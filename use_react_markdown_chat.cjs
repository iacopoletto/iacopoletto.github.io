const fs = require('fs');

let content = fs.readFileSync('src/components/ChatGuide.tsx', 'utf8');

if (!content.includes('import Markdown')) {
  content = content.replace(
    'import React, { useState, useRef, useEffect } from "react";',
    'import React, { useState, useRef, useEffect } from "react";\nimport Markdown from "react-markdown";'
  );
}

const target = `{m.text}`;
const replacement = `<div className="markdown-body chat-markdown"><Markdown>{m.text}</Markdown></div>`;

if (content.includes(target)) {
  content = content.replace(target, replacement);
  fs.writeFileSync('src/components/ChatGuide.tsx', content);
  console.log("Replaced text with Markdown in ChatGuide.tsx");
}

