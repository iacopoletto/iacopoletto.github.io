const fs = require('fs');

let content = fs.readFileSync('src/components/ThesisChapters.tsx', 'utf8');

// I will just use a regex/replacement to shorten everything if it's too long,
// or I can manually provide shortened versions.
// Since the array is large, maybe I can just replace the definition of `chaptersData` with a shorter version.
// Let's first extract `chaptersData` to a separate file, shorten it with a script or AI, and put it back.
