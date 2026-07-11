const fs = require('fs');

let content = fs.readFileSync('src/components/ThesisChapters.tsx', 'utf8');

// I will just parse the file to replace chaptersData entirely, or replace chapter 1 content strings.
const newChapter1Content1 = `• **Iacopo Poletto**, da Monza.\n• Diploma informatico e studi all'**ITS Angelo Rizzoli** (Digital Marketing Data Specialist).\n• Profilo ibrido: unisco la logica IT alle strategie di Business e Marketing.\n• Obiettivo: creare valore reale risolvendo colli di bottiglia aziendali tramite l'automazione.`;

const newChapter1Content2 = `• Stage in **InCodice** (Desio, MB) focalizzato sull'automazione Low-Code.\n• **Progetto 1**: AI Agent per l'arricchimento automatico dati CRM.\n• **Progetto 2**: Outreach B2B automatizzato (Surfe API + Google Gemini).\n• Obiettivo tesi: dimostrare come le PMI possono scalare e tagliare costi operativi grazie ad AI e flussi intelligenti.`;

const newChapter1Content3 = `• **Democratizzazione Automazione**: Tool come Zapier rendono accessibili flussi complessi (Low-Code/No-Code).\n• **Evoluzione CRM**: Da archivi passivi a sistemi dinamici e intelligenti (es. Pipedrive + AI).\n• **Sfida PMI**: Abbassare la barriera d'ingresso per integrare API e AI, migliorando la qualità del dato senza pesare sul personale.`;

content = content.replace(
  /"Mi chiamo Iacopo Poletto.* PMI italiana."/s,
  JSON.stringify(newChapter1Content1)
);

content = content.replace(
  /"La presente tesi documenta.* replicabile."/s,
  JSON.stringify(newChapter1Content2)
);

content = content.replace(
  /"Negli ultimi anni, l'intersezione.* questa tesi."/s,
  JSON.stringify(newChapter1Content3)
);

// Write changes
fs.writeFileSync('src/components/ThesisChapters.tsx', content);

