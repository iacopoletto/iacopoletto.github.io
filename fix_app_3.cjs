const fs = require('fs');
let content = fs.readFileSync('src/App.tsx', 'utf8');

if (!content.includes('CommissionQuiz = lazy')) {
  content = content.replace(
    'const ChatGuide = lazy(() => import("./components/ChatGuide"));',
    'const ChatGuide = lazy(() => import("./components/ChatGuide"));\nconst CommissionQuiz = lazy(() => import("./components/CommissionQuiz"));'
  );
}

fs.writeFileSync('src/App.tsx', content);

