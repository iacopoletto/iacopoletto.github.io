const fs = require('fs');

let content = fs.readFileSync('src/App.tsx', 'utf8');

if (!content.includes('import Footer')) {
  content = content.replace(
    'import HeaderSearch from "./components/HeaderSearch";',
    'import HeaderSearch from "./components/HeaderSearch";\nimport Footer from "./components/Footer";'
  );
}

if (!content.includes('<Footer />')) {
  // Find the end of main and insert Footer
  content = content.replace(
    '</main>\n        <QuickNavigator activeSection={activeSection} />\n      </div>\n    </div>\n  );\n}',
    '</main>\n        <Footer />\n        <QuickNavigator activeSection={activeSection} />\n      </div>\n    </div>\n  );\n}'
  );
  fs.writeFileSync('src/App.tsx', content);
  console.log("Added Footer to App.tsx");
}
