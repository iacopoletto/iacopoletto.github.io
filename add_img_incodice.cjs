const fs = require('fs');

let content = fs.readFileSync('src/components/AziendaInCodice.tsx', 'utf8');

if (!content.includes('LightboxImage')) {
  content = content.replace(/import \{ .* \} from "lucide-react";/, `$&
import LightboxImage from "./LightboxImage";`);
}

const targetDiv = `<div className="grid grid-cols-1 lg:grid-cols-3 gap-8">`;
const newSection = `
        <RevealSection className="mb-16">
          <div className="w-full h-auto rounded-3xl overflow-hidden border border-[#e5e5e7] shadow-sm">
            <LightboxImage 
              src="/src/assets/images/incodice_office_glass_1783413993408.jpg"
              alt="InCodice Office Environment"
              className="w-full h-[300px] md:h-[400px] object-cover"
            />
          </div>
        </RevealSection>
`;

if (!content.includes('incodice_office_glass_1783413993408.jpg')) {
  content = content.replace(targetDiv, newSection + '\n        ' + targetDiv);
  fs.writeFileSync('src/components/AziendaInCodice.tsx', content);
}
