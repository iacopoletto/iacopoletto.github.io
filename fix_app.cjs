const fs = require('fs');
let content = fs.readFileSync('src/App.tsx', 'utf8');

// 1. Import CommissionQuiz
if (!content.includes('CommissionQuiz')) {
  content = content.replace('import ChatGuide from "./components/ChatGuide";', 'import ChatGuide from "./components/ChatGuide";\nimport CommissionQuiz from "./components/CommissionQuiz";');
}

// 2. Add 'quiz' to PAGES_ORDER
if (!content.includes('"quiz"')) {
  content = content.replace(
    '    "simulatore",',
    '    "simulatore",\n    "quiz",'
  );
}

// 3. Add to the allowed list for routing
if (!content.includes('"quiz",')) {
  content = content.replace(
    '"simulatore",\n          "competenze",',
    '"simulatore",\n          "quiz",\n          "competenze",'
  );
}

// 4. Add the quiz navigation icon
const navHtml = `              <Tooltip content="Test Commissione" position="bottom">
                <button
                  onClick={() => {
                    setCurrentPage("quiz");
                    window.scrollTo({ top: 0, behavior: "smooth" });
                  }}
                  className={\`transition-all duration-300 ease-[cubic-bezier(0.2,1,0.3,1)] duration-300 flex items-center gap-1.5 py-1 whitespace-nowrap cursor-pointer \${
                    currentPage === "quiz"
                      ? "text-black font-medium scale-105"
                      : "text-[#86868b] hover:text-[#1d1d1f] hover:scale-[1.02] active:scale-[0.98]"
                  }\`}
                >
                  <span className="w-1.5 h-1.5 rounded-full bg-black/10 shrink-0" />
                  <span className="whitespace-nowrap">Quiz</span>
                </button>
              </Tooltip>`;
const targetNavHtml = `<Tooltip content="Skillset di Iacopo"`;
content = content.replace(targetNavHtml, navHtml + '\n              ' + targetNavHtml);

// 5. Render the page
const renderHtml = `              {currentPage === "quiz" && (
                <motion.div
                  key="quiz"
                  initial={{ opacity: 0, x: slideDirection * 20 }}
                  animate={{ opacity: 1, x: 0 }}
                  exit={{ opacity: 0, x: -slideDirection * 20 }}
                  transition={{ duration: 0.5, ease: [0.16, 1, 0.3, 1] }}
                >
                  <CommissionQuiz />
                </motion.div>
              )}`;
const targetRenderHtml = `{currentPage === "competenze" && (`;
content = content.replace(targetRenderHtml, renderHtml + '\n              ' + targetRenderHtml);

// 6. Hamburger menu
const hamburgerHtml = `                    <button
                      whileHover={{ scale: 1.01, x: 2 }}
                      whileTap={{ scale: 0.98 }}
                      onClick={() => {
                        setCurrentPage("quiz");
                        setIsHamburgerOpen(false);
                        window.scrollTo({ top: 0, behavior: "smooth" });
                        playHapticClick("navigation");
                      }}
                      className={\`w-full text-left py-2 px-3 rounded-lg text-sm transition-colors cursor-pointer \${
                        currentPage === "quiz"
                          ? "bg-black/5 text-black font-medium"
                          : "text-[#86868b] hover:text-[#1d1d1f] hover:bg-black/5"
                      }\`}
                    >
                      Quiz Commissione
                    </button>`;
const targetHamburgerHtml = `<button
                      whileHover={{ scale: 1.01, x: 2 }}
                      whileTap={{ scale: 0.98 }}
                      onClick={() => {
                        setCurrentPage("competenze");`;

// it's motion.button not button!
content = content.replace(targetHamburgerHtml, hamburgerHtml.replace(/<button/g, '<motion.button').replace(/<\/button>/g, '</motion.button>') + '\n                    ' + targetHamburgerHtml);

fs.writeFileSync('src/App.tsx', content);

