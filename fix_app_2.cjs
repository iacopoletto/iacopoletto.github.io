const fs = require('fs');
let content = fs.readFileSync('src/App.tsx', 'utf8');

// Add BrainCircuit to lucide imports
if (!content.includes('BrainCircuit,')) {
  content = content.replace('  Activity,', '  Activity,\n  BrainCircuit,');
}

// Add the Quiz to the menu array
if (!content.includes('id: "quiz"')) {
  content = content.replace(
    '{ id: "competenze", label: "Competenze & Tech", icon: Award },',
    '{ id: "quiz", label: "Quiz Commissione", icon: BrainCircuit },\n                  { id: "competenze", label: "Competenze & Tech", icon: Award },'
  );
}

// Clean up my broken `<button onClick={() => setCurrentPage("quiz")..` if it's there
// Since `grep -B 2 -A 5 "Quiz Commissione"` failed, it means my previous replacement failed entirely, which is good.

fs.writeFileSync('src/App.tsx', content);

