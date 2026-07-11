const fs = require('fs');

let content = fs.readFileSync('src/components/ThesisChapters.tsx', 'utf8');

const replacements = [
  {
    old: `"InCodice cura l'evoluzione digitale delle PMI, costruendo ponti tra sistemi IoT di fabbrica ed ERP gestionali. Guidata dal CEO Gian Marco Nava, risiede nel cuore produttivo della Brianza (Desio, MB)."`,
    new: `"\u2022 **InCodice**: Boutique IT per l'evoluzione digitale delle PMI.\\n\u2022 **Sede**: Desio (MB), cuore della Brianza produttiva.\\n\u2022 **Focus**: Integrazioni IoT ed ERP gestionali."`
  },
  {
    old: `"Utilizzare le best practices dello sviluppo software (versione dei flussi, fallback silenti, gestione API granulare) da applicare anche al Marketing & Outreach aziendale."`,
    new: `"\u2022 Applicare logiche IT (versioning, gestione errori API) al Marketing.\\n\u2022 Allineare efficienza tecnica e flussi commerciali."`
  },
  {
    old: `"Definizione delle metriche chiave di performance (KPI), mappatura del percorso d'acquisto dei clienti business e creazione di pipeline dinamiche di monitoraggio."`,
    new: `"\u2022 Definizione KPI e Customer Journey.\\n\u2022 Creazione pipeline Pipedrive per il monitoraggio."`
  },
  {
    old: `"Riduzione dei tempi di inserimento e qualifica anagrafiche dei lead del 75%. Incremento della personalizzazione degli angoli d'attacco mail outbound senza aumentare il carico orario lavorativo."`,
    new: `"\u2022 **-75%** tempo per inserimento e qualifica lead.\\n\u2022 Iper-personalizzazione outbound a costo temporale zero."`
  },
  {
    old: `"I commerciali di InCodice perdevano ore intere visitando i siti di potenziali clienti per annotare business model, prodotti principali, numero di sedi e focus tecnologico, generando dati disomogenei ed errori formali."`,
    new: `"\u2022 **Problema**: Ricerca web manuale, lenta e soggetta a errori.\\n\u2022 Dato sul CRM frammentato o inesistente."`
  },
  {
    old: `"Un campo booleano 'Arricchisci [Web AI Start]' = 'Sì' funge da 'Human-in-the-Loop' trigger. Un AI Agent autonomo di Zapier naviga tra le sezioni salienti, le mappa e invia i dati a un nodo JavaScript."`,
    new: `"\u2022 Trigger manuale su CRM avvia il flusso.\\n\u2022 L'**AI Agent (Zapier)** naviga il sito ed estrae le informazioni."`
  },
  {
    old: `"Un nodo protetto 'Code by Zapier' (JavaScript) convalida il JSON restituito dall'AI Agent, esegue pulizia stringhe e calcola l'affinità (CRM Score). Segue l'aggiornamento automatico asincrono di Pipedrive."`,
    new: `"\u2022 Nodo **JavaScript** convalida e pulisce il JSON restituito.\\n\u2022 Calcolo affinità automatica e aggiornamento CRM."`
  },
  {
    old: `"Identificare il contatto esatto a cui proporre soluzioni industriali InCodice (es. Direttori Operations, responsabili IT o Sales) richiedeva lunghe sessioni di prospezione incrociata LinkedIn-Scrapers."`,
    new: `"\u2022 Lunga ricerca manuale su LinkedIn dei Decision Makers (Direttori IT/Operations)."`
  },
  {
    old: `"Integrazione delle API di Surfe per mappare istantaneamente il dominio dell'azienda e dedurre i contatti LinkedIn validati dei decisori aziendali, caricandoli su Pipedrive."`,
    new: `"\u2022 Le **API di Surfe** dal dominio web ricavano i contatti validati e li passano al CRM."`
  },
  {
    old: `"I dati fluiscono a un prompt strutturato su Google Gemini che genera copy ad alta conversione basandosi sulle note arricchite precedentemente dal Progetto 1."`,
    new: `"\u2022 **Google Gemini** legge i dati e il ruolo estratti.\\n\u2022 Generazione di draft email ultra-personalizzate."`
  },
  {
    old: `"Un filtro di gating calcola il CRM Score: le aziende ad altissima affinità ricevono la mail personalizzata istantanea salvata in bozza (Draft mail su Pipedrive/Gmail), i lead meno caldi vengono integrati in un workflow asincrono di nurturing informativo."`,
    new: `"\u2022 Se il Lead è in target, l'AI salva la bozza pronta all'invio.\\n\u2022 Se freddo, va in flussi di nurturing generici."`
  },
  {
    old: `"Offre un'interfaccia a pipeline eccellente, webhook stabili integrabili, campi personalizzati e API aperta e strutturata, ideale per progetti di integrazione custom."`,
    new: `"\u2022 **Pipedrive**: Ottima UX, Webhook nativi, e API aperte per automazioni custom."`
  },
  {
    old: `"Ideale per connettere sistemi diversi rapidamente. I nuovi moduli AI Agent consentono l'interazione in linguaggio naturale per gestire compiti di navigazione web asincroni molto complessi."`,
    new: `"\u2022 **Zapier**: Connettore universale.\\n\u2022 I moduli AI Agent permettono web-scraping intelligente."`
  },
  {
    old: `"Surfe connette il patrimonio di informazioni business di LinkedIn con il CRM. Google Gemini agisce come copywriter in tempo reale, traducendo i raw data commerciali in comunicazioni umane empatiche e professionali."`,
    new: `"\u2022 **Surfe**: Trova e verifica i contatti LinkedIn.\\n\u2022 **Gemini**: Copywriter AI scalabile e contestuale."`
  },
  {
    old: `"Utilizzato come collante strategico all'interno dei nodi di codice Zapier per manipolare le risposte API, convalidare i JSON, prevenire bug correlati a campi vuoti e garantire standardizzazione ad alto controllo."`,
    new: `"\u2022 **JavaScript**: Nodi serverless per filtrare risposte API, convalidare JSON e gestire eccezioni."`
  },
  {
    old: `"Configurazione CRM avanzata, sviluppo di stringhe JavaScript in contesti serverless, stesura di prompt complessi e flussi logici (condizionali, cicli, fallbacks API)."`,
    new: `"\u2022 Architetture Low-Code / No-Code.\\n\u2022 Sviluppo JS serverless, Prompt Engineering e Gestione API."`
  },
  {
    old: `"Comprensione delle esigenze delle PMI, autonomia operativa in team, problem-solving sistemico e capacità di documentazione tecnica chiara per gli stakeholder d'esame."`,
    new: `"\u2022 Problem-solving sistemico.\\n\u2022 Autonomia, comprensione vincoli PMI e documentazione."`
  },
  {
    old: `"Integrare l'apprendimento continuo (Reinforcement Learning) per ottimizzare autonomamente i prompt di Gemini analizzando i tassi di apertura delle mail."`,
    new: `"\u2022 **Reinforcement Learning**: Modificare i prompt in base agli Analytics delle mail (Open Rate)."`
  },
  {
    old: `"Estendere il modello di arricchimento ad altri reparti, ad esempio per automatizzare l'onboarding di nuovi dipendenti e partner commerciali."`,
    new: `"\u2022 Espandere le pipeline ad altri reparti (es. automazione Onboarding HR)."`
  },
  {
    old: `"Manuali tecnici Pipedrive API Developer, Documentazione ufficiale Zapier AI Actions, Guide di Integrazione Gemini API (Google Cloud), Best Practices di Low-Code Automation."`,
    new: `"\u2022 Developer Portals (Pipedrive, Surfe, Google Cloud).\\n\u2022 Documentazione ufficiale e best-practice Low-Code."`
  }
];

let i = 0;
for (const rep of replacements) {
  if (content.includes(rep.old)) {
    content = content.replace(rep.old, rep.new);
    i++;
  }
}
console.log(`Replaced ${i} occurrences.`);

fs.writeFileSync('src/components/ThesisChapters.tsx', content);

