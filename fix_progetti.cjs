const fs = require('fs');

let content = fs.readFileSync('src/components/ProgettiTesi.tsx', 'utf8');

// Ensure LightboxImage is imported
if (!content.includes('LightboxImage')) {
  content = content.replace(/import \{ .* \} from "lucide-react";/, `$&
import LightboxImage from "./LightboxImage";`);
}

content = content.replace(/<img\s+src="([^"]+)"\s+alt="([^"]+)"\s+className="([^"]+)"\s+referrerPolicy="no-referrer"\s+\/>/g, 
  `<LightboxImage src="$1" alt="$2" className="$3" />`);

fs.writeFileSync('src/components/ProgettiTesi.tsx', content);
