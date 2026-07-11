const fs = require('fs');

let content = fs.readFileSync('src/components/ThesisChapters.tsx', 'utf8');

// The best way is to use regex to replace \n with \n\n inside string literals.
// But we only want to do it for the data fields like content: "..."
// We can just install remark-breaks and add it to react-markdown! That's much safer!
