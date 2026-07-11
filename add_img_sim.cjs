const fs = require('fs');

let content = fs.readFileSync('src/components/AIPortfolioSimulator.tsx', 'utf8');

if (!content.includes('LightboxImage')) {
  content = content.replace(/import \{ .* \} from "lucide-react";/, `$&
import LightboxImage from "./LightboxImage";`);
}

const targetDiv = `<div className="flex flex-col lg:flex-row gap-6 items-start">`;
const newSection = `
        <RevealSection className="mb-12">
          <div className="w-full h-auto rounded-3xl overflow-hidden border border-[#e5e5e7] shadow-sm">
            <LightboxImage 
              src="/src/assets/images/ai_simulator_interface_1783414008197.jpg"
              alt="AI Automation Dashboard Interface"
              className="w-full h-[300px] md:h-[400px] object-cover object-top"
            />
          </div>
        </RevealSection>
`;

if (!content.includes('ai_simulator_interface_1783414008197.jpg')) {
  content = content.replace(targetDiv, newSection + '\n        ' + targetDiv);
  fs.writeFileSync('src/components/AIPortfolioSimulator.tsx', content);
}
