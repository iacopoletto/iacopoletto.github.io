const fs = require('fs');

let content = fs.readFileSync('src/components/ThesisChapters.tsx', 'utf8');

// remove import KnowledgeCheck from "./KnowledgeCheck";
content = content.replace('import KnowledgeCheck from "./KnowledgeCheck";', '');
// remove <KnowledgeCheck chapterId={chapter.id} />
content = content.replace(/<KnowledgeCheck chapterId=\{chapter.id\} \/>/g, '');

fs.writeFileSync('src/components/ThesisChapters.tsx', content);

