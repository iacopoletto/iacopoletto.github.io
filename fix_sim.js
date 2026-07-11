const fs = require('fs');
let content = fs.readFileSync('src/components/AIPortfolioSimulator.tsx', 'utf8');

// The main function ends at:
//     </section>
//   );
// }
// Then MockEmailEditor starts.

content = content.replace(/\n\);\n$/, '\n'); // remove the wrong closing parenthesis at the end of file

content = content.replace(
  /    <\/section>\n  \);\n\}/,
  '    </section>\n  );\n});'
);

fs.writeFileSync('src/components/AIPortfolioSimulator.tsx', content);
