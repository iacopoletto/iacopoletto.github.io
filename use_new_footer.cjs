const fs = require('fs');

let content = fs.readFileSync('src/App.tsx', 'utf8');

if (!content.includes('import Footer')) {
  content = content.replace(
    'import HeaderSearch from "./components/HeaderSearch";',
    'import HeaderSearch from "./components/HeaderSearch";\nimport Footer from "./components/Footer";'
  );
}

const existingFooterStart = '{/* Elegant Apple-Style Light/Dark Footer */}';
const existingFooterEnd = '</footer>\n      )}';

const startIndex = content.indexOf(existingFooterStart);
const endIndex = content.indexOf('</footer>', startIndex) + '</footer>'.length;

if (startIndex !== -1 && endIndex !== -1) {
  // We need to also include the `\n      )}` after it
  const fullEndIndex = content.indexOf(')}', endIndex) + 2;
  
  content = content.slice(0, startIndex) + '{!isFocusMode && <Footer />}\n      ' + content.slice(fullEndIndex);
  fs.writeFileSync('src/App.tsx', content);
  console.log("Replaced footer");
} else {
    console.log("Footer not found");
}

