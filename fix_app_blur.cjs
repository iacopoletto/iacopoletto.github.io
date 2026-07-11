const fs = require('fs');
let content = fs.readFileSync('src/App.tsx', 'utf8');

content = content.replace(/[ \t]*filter: "blur\([0-9]*px\)",?\n/g, '');
content = content.replace(/, filter: "blur\([0-9]*px\)"/g, '');
content = content.replace(/filter: "blur\([0-9]*px\)"/g, '');

fs.writeFileSync('src/App.tsx', content);
