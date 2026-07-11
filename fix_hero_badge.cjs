const fs = require('fs');

let content = fs.readFileSync('src/components/HeaderHero.tsx', 'utf8');

const target = `<h3 className="text-lg md:text-xl font-bold text-[#1d1d1f] ">
          ITS Digital Marketing Data Specialist
        </h3>`;

const replacement = `<div className="inline-flex items-center justify-center px-4 py-1.5 mt-2 mb-2 bg-black/5 border border-black/10 rounded-full">
          <span className="text-sm md:text-base font-semibold text-[#1d1d1f]">ITS Digital Marketing Data Specialist</span>
        </div>`;

if (content.includes(target)) {
  content = content.replace(target, replacement);
  fs.writeFileSync('src/components/HeaderHero.tsx', content);
  console.log("Replaced hero badge");
} else {
    console.log("target not found");
}
