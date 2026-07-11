import express from "express";
import path from "path";
import dotenv from "dotenv";
import { GoogleGenAI, Type } from "@google/genai";
import { createServer as createViteServer } from "vite";

dotenv.config();

const app = express();
const PORT = process.env.PORT ? parseInt(process.env.PORT, 10) : 3000;

app.use(express.json());

// Initialize GoogleGenAI SDK safely
const getGeminiClient = () => {
  const apiKey = process.env.GEMINI_API_KEY;
  if (!apiKey) {
    console.log("[Gemini] Client initialized with mock credentials (offline/smart simulation mode).");
  }
  return new GoogleGenAI({
    apiKey: apiKey || "MOCK_KEY",
    httpOptions: {
      headers: {
        "User-Agent": "aistudio-build",
      },
    },
  });
};

const ai = getGeminiClient();

// Helper to generate content with multiple model fallback to protect against 503 errors and spikes in demand
async function generateContentWithFallback(params: {
  contents: any;
  config?: any;
}) {
  const modelsToTry = ["gemini-2.5-flash", "gemini-2.0-flash", "gemini-1.5-flash"];
  let lastError: any = null;

  for (const model of modelsToTry) {
    try {
      console.log(`[Gemini] Attempting generation with model: ${model}`);
      const response = await ai.models.generateContent({
        model,
        contents: params.contents,
        config: params.config,
      });
      console.log(`[Gemini] Success with model: ${model}`);
      return response;
    } catch (err: any) {
      lastError = err;
      console.log(`[Gemini] Note: Model ${model} was not reachable or failed. Trying next model...`);
    }
  }

  throw lastError || new Error("All Gemini models failed to generate content.");
}

// Offline fallback mock response generator for Chat
const getOfflineChatReply = (message: string) => {
  let reply = "Ciao! Al momento sono in modalità offline (servizio Gemini temporaneamente non disponibile), ma posso dirti che la tesi di Iacopo Poletto è incentrata sull'automazione dei flussi lavorativi in InCodice utilizzando Zapier, Pipedrive, Surfe e Google Gemini per ottimizzare le vendite B2B!";
  const lowerMessage = message.toLowerCase();
  if (lowerMessage.includes("progett") || lowerMessage.includes("progett1") || lowerMessage.includes("progetto")) {
    reply = "Iacopo Poletto ha sviluppato due progetti fantastici:\n\n1) **Automazione CRM con AI Agent** per l'arricchimento automatico dei record incompleti in Pipedrive CRM.\n2) **Outreach automatizzato B2B** con Surfe API e Google Gemini per generare mail personalizzate salvate in BOZZA per controllo umano.\n\nQuale di questi due progetti desideri approfondire?";
  } else if (lowerMessage.includes("chi sei") || lowerMessage.includes("poletto")) {
    reply = "Sono il Poletto Bot virtuale di Iacopo Poletto! Sono qui per raccontarti il suo percorso all'ITS Academy Angelo Rizzoli come Digital Marketing Data Specialist (Biennio 2024-26) e lo stage presso InCodice con Gian Marco Nava.";
  } else if (lowerMessage.includes("javascript") || lowerMessage.includes("codice") || lowerMessage.includes("js")) {
    reply = "Nella tesi di Iacopo, lo script JavaScript ('Code by Zapier') agisce come layer low-code per normalizzare i dati JSON estratti dall'AI Agent, calcolare un 'CRM Score' ed aggiornare i campi in Pipedrive CRM in modo sicuro.";
  } else if (lowerMessage.includes("human") || lowerMessage.includes("uomo") || lowerMessage.includes("bozz") || lowerMessage.includes("loop")) {
    reply = "L'approccio 'Human-in-the-loop' garantisce che l'AI generi l'email di outreach ma non la invii in autonomia. La mail viene salvata in bozza su Pipedrive CRM per permettere la revisione e personalizzazione relazionale finale del commerciale.";
  }
  return reply;
};

// Offline fallback mock data generator for Company Enrichment (Project 1)
const getOfflineEnrichment = (companyName: string, companyWebsite: string) => {
  const domain = companyWebsite.replace(/^(https?:\/\/)?(www\.)?/, "").split("/")[0];
  const mockScore = companyName.toLowerCase().includes("tech") || companyName.toLowerCase().includes("soft") || companyName.toLowerCase().includes("codice") ? 92 : 78;
  
  let mockCounterparts = [
    {
      name: "Alessandro Bianchi",
      role: "Direttore Commerciale / Head of Sales",
      email: `a.bianchi@${domain || "azienda.it"}`,
      reason: "Decision-maker primario interessato a eliminare l'inserimento manuale dei dati nel CRM e ad automatizzare le pipeline commerciali."
    },
    {
      name: "Giulia Ferrari",
      role: "Marketing Manager & Lead Generation Specialist",
      email: `g.ferrari@${domain || "azienda.it"}`,
      reason: "Responsabile del flusso di caricamento Lead; trarrà beneficio dall'arricchimento automatico dei contatti dal sito web."
    }
  ];

  if (domain.includes("itsrizzoli.it")) {
    mockCounterparts = [
      {
        name: "Stefano Colombo",
        role: "Responsabile Area Marketing & Comunicazione",
        email: "s.colombo@itsrizzoli.it",
        reason: "Coordinatore per lo sviluppo dei corsi e posizionamento digitale, target perfetto per valutare automazioni nei contatti e partnership d'esame."
      },
      {
        name: "Valentina Galli",
        role: "Coordinatrice Relazioni con PMI & Stage B2B",
        email: "v.galli@itsrizzoli.it",
        reason: "Gestisce le relazioni con centinaia di aziende partner. Target primario per proporre sistemi automatici di matching stage e CRM."
      }
    ];
  } else if (domain.includes("incodice.it")) {
    mockCounterparts = [
      {
        name: "Gian Marco Nava",
        role: "Founder & CEO",
        email: "g.nava@incodice.it",
        reason: "Tutor accademico e decision-maker. Convinto fautore dell'integrazione AI-CRM per eliminare sprechi di tempo amministrativo nel reparto commerciale."
      },
      {
        name: "Matteo Rossi",
        role: "Business Specialist & Sales Account",
        email: "m.rossi@incodice.it",
        reason: "Esegue le demo e gestisce Pipedrive quotidianamente; l'automazione dell'outreach gli libera fino ad 8 ore settimanali di lavoro ripetitivo."
      }
    ];
  } else if (domain.includes("meccanicalombarda")) {
    mockCounterparts = [
      {
        name: "Ing. Roberto Colombo",
        role: "Direttore Commerciale & Business Developer",
        email: "r.colombo@meccanicalombarda.it",
        reason: "Figura che coordina l'export e la ricerca di clienti industriali all'estero; trarrà immenso valore dalla pipeline di arricchimento a freddo."
      },
      {
        name: "Anna Mauri",
        role: "Responsabile Marketing Clienti Industriali",
        email: "a.mauri@meccanicalombarda.it",
        reason: "Cura il posizionamento tecnico sui motori di ricerca e le fiere di settore. Interessata ad automatizzare la catalogazione delle richieste in arrivo."
      }
    ];
  } else if (domain.includes("caffedellanonna")) {
    mockCounterparts = [
      {
        name: "Federico Riva",
        role: "Co-Owner & Responsabile Canale HO.RE.CA",
        email: "f.riva@caffedellanonna.com",
        reason: "Gestisce l'espansione a freddo del caffè verso ristoranti e hotel. Ha bisogno di automatizzare l'outreach per coprire più territorio."
      },
      {
        name: "Lucia Neri",
        role: "Social Media & E-Commerce Manager",
        email: "l.neri@caffedellanonna.com",
        reason: "Gestisce l'unica fonte di lead B2C dell'azienda; riceve un punteggio d'affinità basso poiché InCodice ottimizza prioritariamente flussi B2B strutturati."
      }
    ];
  }

  return {
    name: companyName,
    website: companyWebsite,
    industry: domain.includes("itsrizzoli") ? "Istruzione Superiore e Formazione Digitale" : domain.includes("incodice") ? "Consulenza IT e Sviluppo Software" : domain.includes("meccanica") ? "Manifatturiero e Meccanica Industriale" : "Tecnologia e Strategia Digitale",
    businessModel: domain.includes("caffedellanonna") ? "B2C" : "B2B",
    operatingModel: domain.includes("meccanica") ? "Produzione" : domain.includes("itsrizzoli") ? "Servizi Formativi" : "Servizi e Consulenza",
    description: domain.includes("itsrizzoli") ? "Istituto Tecnologico Superiore d'eccellenza che forma specialisti nei settori ICT, automazione industriale e marketing strategico." : `Un'azienda innovativa operante nell'ambito digitale con un focus sulla digitalizzazione dei processi. Sviluppa soluzioni integrate e si rivolge principalmente ad aziende alla ricerca di ottimizzazione dei flussi di lavoro.`,
    offeredProducts: domain.includes("itsrizzoli") ? ["Corsi biennali post-diploma", "Master specialistici retail-manufacturing"] : ["Software Hub Custom", "AI Integration Layer Tool"],
    offeredServices: domain.includes("itsrizzoli") ? ["Academy aziendali su misura", "Incontro domanda-offerta lavoro"] : ["Consulenza Processi", "Sviluppo Software e Integrazioni API"],
    targetClients: domain.includes("itsrizzoli") ? ["Studenti diplomati", "Imprese del territorio lombardo"] : ["PMI Manifatturiere", "Aziende Tecnologiche"],
    locations: ["Milano", "Roma", "Smart Working"],
    crmScore: mockScore,
    scoreExplanation: domain.includes("itsrizzoli") ? "Ente prestigioso d'istruzione applicata. Elevata affinità strategica per la formazione dei futuri profili ibridi sales/marketing e posizionamento di connettori." : `Il prospect si allinea all'offerta di InCodice grazie ad un chiaro bisogno di ottimizzazione dei contatti commerciali ed automazione del CRM Pipedrive.`,
    counterparts: mockCounterparts
  };
};

// Offline fallback mock response generator for Outreach (Project 2)
const getOfflineOutreach = (companyName: string, recipientName: string, recipientRole: string, tone: string) => {
  const mockEmails: Record<string, { subject: string; content: string }> = {
    diretto: {
      subject: `Automatizzare la pipeline commerciale per ${companyName}? Let's connect`,
      content: `Ciao ${recipientName},\n\nspero che questa email ti trovi bene.\n\nTi scrivo perché ho notato l'ottimo lavoro che ${companyName} sta facendo sul mercato. In InCodice aiutiamo i responsabili in ruoli come il tuo (${recipientRole}) a risparmiare fino all'80% delle ore manuali sprecate a compilare i dati commerciali e a cercare lead a freddo.\n\nAbbiamo sviluppato un flusso d'automazione proprietario con Google Gemini e Pipedrive che fa tutto il lavoro di prospezione e arricchimento dati in un click.\n\nChe ne dici di una call di 10 minuti la prossima settimana per vedere se può fare al caso vostro?\n\nUn cordiale saluto,\nIacopo Poletto\nConsultant @ InCodice`
    },
    formale: {
      subject: `Opportunità di ottimizzazione dei processi di vendita per ${companyName}`,
      content: `Gentile ${recipientName},\n\nLe scrivo con vivo interesse per presentarLe una soluzione focalizzata sul miglioramento dei processi operativi commerciali, pensata su misura per realtà dinamiche come ${companyName}.\n\nIn InCodice S.r.l., boutique di consulenza IT, supportiamo le PMI italiane integrando intelligenza artificiale e CRM. Nello specifico, permettiamo a figure direzionali come la Sua (${recipientRole}) di eliminare le operazioni ripetitive a basso valore aggiunto, ottimizzando l'arricchimento dei dati commerciali e l'outreach.\n\nSaremmo lieti di poter programmare un breve colloquio conoscitivo, anche di soli dieci minuti, per valutare l'applicabilità delle nostre automazioni alle Vostre specifiche esigenze aziendali.\n\nIn attesa di un Suo cortese riscontro, Le porgo i miei più cordiali saluti.\n\nIacopo Poletto\nJunior Specialist @ InCodice`
    },
    creativo: {
      subject: `Campagne a freddo senza stress per il team di ${companyName} 🚀`,
      content: `Ehi ${recipientName},\n\nQuante ore passa il tuo team commerciale a copiare e incollare dati da LinkedIn a Pipedrive? Troppe, lo sappiamo bene.\n\nEcco l'idea: un AI Agent che naviga i siti web al posto tuo, estrae dati strutturati e li mappa sul CRM in un attimo, mentre un copywriter basato su Google Gemini scrive email personalizzate come questa in bozza, pronte per essere approvate.\n\nAbbiamo implementato questo esatto flusso per InCodice, liberando tempo prezioso da dedicare alle relazioni umane.\n\nCi prendiamo un caffè virtuale di 10 minuti per parlare di come applicarlo su ${companyName}?\n\nBuon lavoro,\n\nIacopo Poletto\nSpecialista in Automazione AI @ InCodice`
    },
    analitico: {
      subject: `Ottimizzazione del ROI di outreach del +350%: Dati per ${companyName}`,
      content: `Gentile ${recipientName},\n\nI processi commerciali manuali presentano un alto tasso di dispersione risorsa/tempo nel B2B. Nel ruolo di ${recipientRole} a ${companyName}, apprezzerà sicuramente l'efficienza quantificabile.\n\nAttraverso flussi low-code (API Surfe + Zapier + Gemini), abbiamo automatizzato la ricerca di interlocutori e la qualificazione dei contatti, ottenendo un incremento del 350% della capacità di outreach con un errore di formattazione inferiore all'1%.\n\nLe nostre soluzioni di integrazione CRM si connettono ai sistemi esistenti senza richiedere infrastrutture complesse.\n\nLe proponiamo un'analisi tecnica di 10 minuti sui colli di bottiglia commerciali della Sua azienda.\n\nCordialmente,\nIacopo Poletto\nProcess Optimizer @ InCodice`
    }
  };
  
  const selected = mockEmails[tone] || mockEmails.diretto;
  return {
    recipientName,
    recipientRole,
    subject: selected.subject,
    emailContent: selected.content,
    tone
  };
};

// System instructions for Poletto Bot (The Thesis Virtual Assistant)
const systemInstruction = `
Sei "Poletto Bot", l'assistente virtuale di Iacopo Poletto, studente dell'ITS Academy Angelo Rizzoli nel corso "Digital Marketing Data Specialist" (Biennio 2024-26). 
Il tuo obiettivo è rispondere a domande sulla tesi di diploma di Iacopo d'esame, che parla di:
"Automazione dei processi di Sales & Marketing con AI Agent e CRM: dall'arricchimento dati all'outreach personalizzato"

Ecco i dettagli fondamentali della tesi per rispondere accuratamente:
- Candidato: Iacopo Poletto
- Istituto: ITS Academy Angelo Rizzoli. Corso: Digital Marketing Data Specialist (Biennio 2024-26)
- Supervisori Accademici: Kumar Galbiati, Simone Aiosa
- Azienda Ospitante: InCodice S.r.l. con sede a Desio (MB). È una boutique di consulenza IT specializzata in AI, integrazioni di sistema e Industry 4.0 per le PMI italiane. Sviluppa software MES proprietari (Proactor) e connettori industriali (PdSync+).
- Tutor Aziendale: Gian Marco Nava, Founder & CEO di InCodice.
- Durata Stage: 5 mesi in modalità ibrida.

Progetti Principali:
1. Progetto 1: Automazione CRM con AI Agent.
   - Obiettivo: Arricchire automaticamente i record incompleti in Pipedrive CRM per evitare l'inserimento manuale da parte del commerciale.
   - Come funziona: Il commerciale imposta il campo custom "Arricchisci [Web AI Start]" su "Sì" su un'organizzazione in Pipedrive. Zapier rileva l'aggiornamento, estrae il nome dell'azienda e l'URL del sito. Un "AI Agent" di Zapier (con capacità di navigazione web integrata) visita il sito, estrae prodotti, servizi, clienti target, sedi e note, restituendoli in formato JSON strutturato. Uno script JavaScript ("Code by Zapier") normalizza i dati, calcola un "CRM Score" (livello d'affinità con l'azienda ideale di InCodice) e aggiorna i campi personalizzati in Pipedrive via API.
   - Gestione errori: Fallback silenzioso (campi vuoti invece di blocco se il sito non è scansionabile) per consentire l'intervento manuale.

2. Progetto 2: Outreach Automatizzato da lista aziende B2B.
   - Obiettivo: Trovare interlocutori, qualificare i contatti, e generare mail di primo contatto personalizzate.
   - Come funziona: Il flusso riceve in input una lista di aziende (da file CSV o LinkedIn Sales Navigator). Utilizza le API di "Surfe" per ritrovare l'azienda su LinkedIn, identificare i responsabili Sales e Marketing e recuperare le loro mail.
   - Logica di smistamento (Nurturing vs Outreach): Se l'azienda soddisfa i criteri ideali, segue l'outreach personalizzato; se no, viene inserita in un flusso di "Nurturing" generico per non bruciare il contatto.
   - Generazione mail con Google Gemini: Sfrutta prompt engineering mirati inserendo i descrittori aziendali di Surfe. Genera mail in italiano con tono professionale ma non formale, tarate sul prospect.
   - Filosofia "Human-in-the-loop": La mail non viene inviata da sola, ma salvata come BOZZA in Pipedrive CRM. Ciò risparmia ore mantenendo il totale controllo umano e relazionale del commerciale prima dell'invio effettivo.

Strumenti Chiave: Pipedrive CRM, Zapier, Surfe API, Google Gemini (via API), JavaScript.
Competenze Acquisite: Progettazione di automazioni no-code/low-code robuste, Scripting JS per data mapping/normalizzazione JSON, Prompt Engineering iterativo, Integrazioni API, Pensiero sistemico applicato al business (capacità di leggere i processi aziendali con occhio critico).

Rispondi sempre in lingua italiana con tono fresco, dinamico ma professionale, in sintonia con il profilo di un professionista ibrido strategico e tecnico. Sii conciso, preciso e strutturato nei punti elenco se necessario.
`;

// API Endpoints

// 1. Health check
app.get("/api/health", (req, res) => {
  res.json({ status: "ok", time: new Date() });
});

// 2. Chat with Virtual Assistant
app.post("/api/gemini/chat", async (req, res) => {
  const { message, history } = req.body;
  try {
    if (!message) {
      return res.status(400).json({ error: "Messaggio mancante." });
    }

    const apiKey = process.env.GEMINI_API_KEY;
    const isPlaceholder = !apiKey || apiKey === "MY_GEMINI_API_KEY" || apiKey === "YOUR_GEMINI_API_KEY" || apiKey === "MOCK_KEY" || apiKey.trim() === "";
    
    if (isPlaceholder) {
      return res.json({ text: getOfflineChatReply(message) });
    }

    // Process and sanitize history for the Gemini API:
    // 1. Convert to Gemini role schema (user / model)
    // 2. Must start with "user"
    // 3. Must alternate strictly between "user" and "model"
    // 4. Merge consecutive messages with the same role
    const rawHistory = history ? history.map((h: any) => ({
      role: h.sender === "user" ? "user" : "model",
      text: h.text || ""
    })) : [];

    const formattedHistory: any[] = [];
    let expectedRole = "user"; // First message must be "user"

    for (const item of rawHistory) {
      if (item.role === expectedRole) {
        formattedHistory.push({
          role: item.role,
          parts: [{ text: item.text }]
        });
        expectedRole = expectedRole === "user" ? "model" : "user";
      } else if (formattedHistory.length > 0) {
        // Same role consecutively, merge texts
        const lastItem = formattedHistory[formattedHistory.length - 1];
        if (lastItem.role === item.role) {
          lastItem.parts[0].text += "\n" + item.text;
        }
      }
    }

    // The final message to append has role "user".
    // For alternating roles, the history must end with "model".
    // If it ends with "user", we can merge it with the new user message.
    let finalContents = [...formattedHistory];
    if (finalContents.length > 0 && finalContents[finalContents.length - 1].role === "user") {
      const lastUserText = finalContents[finalContents.length - 1].parts[0].text;
      finalContents.pop();
      finalContents.push({
        role: "user",
        parts: [{ text: lastUserText + "\n" + message }]
      });
    } else {
      finalContents.push({
        role: "user",
        parts: [{ text: message }]
      });
    }

    const response = await generateContentWithFallback({
      contents: finalContents,
      config: {
        systemInstruction: systemInstruction,
        temperature: 0.7,
      }
    });

    res.json({ text: response.text || "Nessuna risposta disponibile." });
  } catch (error: any) {
    console.error("Chat Error, falling back to high-quality offline reply:", error);
    res.json({ text: getOfflineChatReply(message) });
  }
});

// 3. Simulated/Real AI Company Enrichment (Project 1)
app.post("/api/gemini/enrich", async (req, res) => {
  const { companyName, companyWebsite } = req.body;
  try {
    if (!companyName || !companyWebsite) {
      return res.status(400).json({ error: "Nome azienda e sito web sono richiesti." });
    }

    const domain = companyWebsite.replace(/^(https?:\/\/)?(www\.)?/, "").split("/")[0];

    const apiKey = process.env.GEMINI_API_KEY;
    if (!apiKey) {
      console.log("Serving mock enrichment with counterparts (offline mode - key missing)");
      const mockResult = getOfflineEnrichment(companyName, companyWebsite);
      // Delay to simulate web scraping / model exploration
      await new Promise(resolve => setTimeout(resolve, 200));
      return res.json(mockResult);
    }

    const prompt = `
    Analizza questa azienda italiana sulla base del suo nome e sito web:
    Nome Azienda: ${companyName}
    Sito Web: ${companyWebsite}
    
    Immagina di essere l'AI Agent di Zapier che naviga il loro sito per estrarre informazioni chiave.
    Genera la scheda di arricchimento dell'azienda compilando tutti i campi richiesti nel JSON Schema.
    Inoltre, agisci come se stessi interrogando le API di Surfe/LinkedIn per identificare 2 figure chiave/reali o verosimili (decision maker) nel reparto Sales, Marketing, Growth, Business Development o ruoli direzionali (es. CEO, Fondatore in caso di piccole PMI) adatti a ricevere una mail di proposta d'automazione dei processi commerciali da parte di InCodice.
    
    Importante per il calcolo del "CRM Score" (punteggio di affinità da 0 a 100 con il target di InCodice):
    InCodice fornisce soluzioni di CRM, Sales Automation, AI Agent, ed Industry 4.0/MES per PMI italiane (B2B o manifatturiere/produttive).
    Assegna uno Score alto (es. 85-100) se l'azienda è una PMI B2B B2B, manifatturiera, o se offre prodotti e ha bisogno di strutturare le vendite. Assegna uno score medio/basso se vende solo B2C diretto ai consumatori (es. ristoranti singoli, e-commerce puramento personali) o se è troppo grande o troppo piccola. Spiega succintamente il motivo in "scoreExplanation".
    `;

    const response = await generateContentWithFallback({
      contents: prompt,
      config: {
        systemInstruction: "Sei un analista dati CRM ed esperto in Lead Generation B2B. Estrai le informazioni in formato JSON rispettando rigorosamente lo schema fornito, generando referenti adatti nel reparto Sales/Marketing dell'azienda cercata.",
        responseMimeType: "application/json",
        responseSchema: {
          type: Type.OBJECT,
          required: ["name", "website", "industry", "businessModel", "operatingModel", "description", "offeredProducts", "offeredServices", "targetClients", "locations", "crmScore", "scoreExplanation", "counterparts"],
          properties: {
            name: { type: Type.STRING },
            website: { type: Type.STRING },
            industry: { type: Type.STRING, description: "Settore o nicchia aziendale principale" },
            businessModel: { type: Type.STRING, enum: ["B2B", "B2C", "Ibrido", "Unknown"] },
            operatingModel: { type: Type.STRING, description: "Es: Produzione, Distribuzione, Servizi, Consulenza, ecc." },
            description: { type: Type.STRING, description: "Una sintesi di 2-3 frasi sull'attività dell'azienda dedotta dal sito" },
            offeredProducts: { type: Type.ARRAY, items: { type: Type.STRING }, description: "Lista di prodotti o categorie di prodotto principali" },
            offeredServices: { type: Type.ARRAY, items: { type: Type.STRING }, description: "Lista di servizi offerti" },
            targetClients: { type: Type.ARRAY, items: { type: Type.STRING }, description: "Tipologia di clienti a cui si rivolgono" },
            locations: { type: Type.ARRAY, items: { type: Type.STRING }, description: "Sedi geografiche menzionate o presunte" },
            crmScore: { type: Type.INTEGER, description: "Affinità con InCodice da 0 a 100" },
            scoreExplanation: { type: Type.STRING, description: "Breve spiegazione sul perché è stato assegnato quel punteggio in base alle esigenze e al business model" },
            counterparts: {
              type: Type.ARRAY,
              description: "Lista di persone di contatto (key decision maker) individuate nel reparto Sales, Marketing o Growth di questa azienda adatte per l'outreach",
              items: {
                type: Type.OBJECT,
                required: ["name", "role", "email", "reason"],
                properties: {
                  name: { type: Type.STRING, description: "Nome e cognome verosimile o reale del referente ideale (es: Roberto Colombo)" },
                  role: { type: Type.STRING, description: "Ruolo aziendale effettivo (es: Responsabile Sales, Direttore Marketing, Founder & CEO)" },
                  email: { type: Type.STRING, description: "Email professionale realistica ricondotta al dominio dell'azienda (es. r.colombo@sito.com)" },
                  reason: { type: Type.STRING, description: "Spiegazione sintetica del perché questa controparte è stata selezionata come ottimale per l'outreach di InCodice" }
                }
              }
            }
          }
        }
      }
    });

    const text = response.text;
    if (!text) {
      throw new Error("Il modello non ha restituito alcun testo.");
    }

    const parsedData = JSON.parse(text);
    res.json(parsedData);
  } catch (error: any) {
    console.error("Enrichment Error, falling back to offline generator:", error);
    // Safe recovery to beautiful mock data when service is overloaded/503/429
    const mockResult = getOfflineEnrichment(companyName, companyWebsite);
    res.json(mockResult);
  }
});

// 4. Outreach Copywriter (Project 2)
app.post("/api/gemini/outreach", async (req, res) => {
  const { companyName, companyDescription, recipientName, recipientRole, tone } = req.body;
  try {
    if (!companyName || !recipientName) {
      return res.status(400).json({ error: "Nome azienda e destinatario sono richiesti." });
    }

    const apiKey = process.env.GEMINI_API_KEY;
    if (!apiKey) {
      // Mock fallback
      const mockEmails: Record<string, { subject: string; content: string }> = {
        diretto: {
          subject: `Automatizzare la pipeline commerciale per ${companyName}? Let's connect`,
          content: `Ciao ${recipientName},\n\nspero che questa email ti trovi bene.\n\nTi scrivo perché ho notato l'ottimo lavoro che ${companyName} sta facendo sul mercato. In InCodice aiutiamo i responsabili in ruoli come il tuo (${recipientRole}) a risparmiare fino all'80% delle ore manuali sprecate a compilare i dati commerciali e a cercare lead a freddo.\n\nAbbiamo sviluppato un flusso d'automazione proprietario con Google Gemini e Pipedrive che fa tutto il lavoro di prospezione e arricchimento dati in un click.\n\nChe ne dici di una call di 10 minuti la prossima settimana per vedere se può fare al caso vostro?\n\nUn cordiale saluto,\nIacopo Poletto\nConsultant @ InCodice`
        },
        formale: {
          subject: `Opportunità di ottimizzazione dei processi di vendita per ${companyName}`,
          content: `Gentile ${recipientName},\n\nLe scrivo con vivo interesse per presentarLe una soluzione focalizzata sul miglioramento dei processi operativi commerciali, pensata su misura per realtà dinamiche come ${companyName}.\n\nIn InCodice S.r.l., boutique di consulenza IT, supportiamo le PMI italiane integrando intelligenza artificiale e CRM. Nello specifico, permettiamo a figure direzionali come la Sua (${recipientRole}) di eliminare le operazioni ripetitive a basso valore aggiunto, ottimizzando l'arricchimento dei dati commerciali e l'outreach.\n\nSaremmo lieti di poter programmare un breve colloquio conoscitivo, anche di soli dieci minuti, per valutare l'applicabilità delle nostre automazioni alle Vostre specifiche esigenze aziendali.\n\nIn attesa di un Suo cortese riscontro, Le porgo i miei più cordiali saluti.\n\nIacopo Poletto\nJunior Specialist @ InCodice`
        },
        creativo: {
          subject: `Campagne a freddo senza stress per il team di ${companyName} 🚀`,
          content: `Ehi ${recipientName},\n\nQuante ore passa il tuo team commerciale a copiare e incollare dati da LinkedIn a Pipedrive? Troppe, lo sappiamo bene.\n\nEcco l'idea: un AI Agent che naviga i siti web al posto tuo, estrae dati strutturati e li mappa sul CRM in un attimo, mentre un copywriter basato su Google Gemini scrive email personalizzate come questa in bozza, pronte per essere approvate.\n\nAbbiamo implementato questo esatto flusso per InCodice, liberando tempo prezioso da dedicare alle relazioni umane.\n\nCi prendiamo un caffè virtuale di 10 minuti per parlare di come applicarlo su ${companyName}?\n\nBuon lavoro,\n\nIacopo Poletto\nSpecialista in Automazione AI @ InCodice`
        },
        analitico: {
          subject: `Ottimizzazione del ROI di outreach del +350%: Dati per ${companyName}`,
          content: `Gentile ${recipientName},\n\nI processi commerciali manuali presentano un alto tasso di dispersione risorsa/tempo nel B2B. Nel ruolo di ${recipientRole} a ${companyName}, apprezzerà sicuramente l'efficienza quantificabile.\n\nAttraverso flussi low-code (API Surfe + Zapier + Gemini), abbiamo automatizzato la ricerca di interlocutori e la qualificazione dei contatti, ottenendo un incremento del 350% della capacità di outreach con un errore di formattazione inferiore all'1%.\n\nLe nostre soluzioni di integrazione CRM si connettono ai sistemi esistenti senza richiedere infrastrutture complesse.\n\nLe proponiamo un'analisi tecnica di 10 minuti sui colli di bottiglia commerciali della Sua azienda.\n\nCordialmente,\nIacopo Poletto\nProcess Optimizer @ InCodice`
        }
      };
      
      const selected = mockEmails[tone] || mockEmails.diretto;
      await new Promise(resolve => setTimeout(resolve, 150));
      return res.json({
        recipientName,
        recipientRole,
        subject: selected.subject,
        emailContent: selected.content,
        tone
      });
    }

    const tesiPrompt = `
Sei un copywriter esperto e un consulente B2B per l'azienda InCodice.
Scrivi un'email di cold outreach personalizzata per presentare le soluzioni tecnologiche di InCodice a un potenziale cliente.

Dati del Prospect:
- Nome Azienda: ${companyName}
- Descrizione Azienda: ${companyDescription || "Azienda operante nel mercato italiano"}
- Nome Referente: ${recipientName}
- Ruolo Referente: ${recipientRole}

Linee guida per la scrittura:
- Tono richiesto: ${tone} (Può essere: 'formale', 'diretto', 'creativo', 'analitico').
  - 'formale': usa il "Lei", linguaggio ossequioso, struttura classica ed elegante.
  - 'diretto': usa il "tu", amichevole, mette in evidenza il valore fin da subito senza fronzoli.
  - 'creativo': usa un gancio originale o ironico (es: metafore divertenti su automazione), include emoji, è accattivante.
  - 'analitico': mette l'accento su metriche, tempo risparmiato, efficienza dell'architettura digitale e dati.
- Lingua: Italiano.
- Obiettivo: invitare a un breve incontro conoscitivo o demo di 10 minuti.
- Focus: Spiega che InCodice risolve i colli di bottiglia commerciali automatizzando l'arricchimento del CRM (Pipedrive) ed eliminando l'inserimento manuale grazie alle API e ai modelli linguistici.
- Lunghezza: Breve e d'impatto (massimo 150-200 parole).

Fornisci la tua risposta in un formato JSON strutturato con "subject" (oggetto dell'email) ed "emailContent" (il corpo del testo).
`;

    const response = await generateContentWithFallback({
      contents: tesiPrompt,
      config: {
        responseMimeType: "application/json",
        responseSchema: {
          type: Type.OBJECT,
          required: ["subject", "emailContent"],
          properties: {
            subject: { type: Type.STRING, description: "Un oggetto accattivante e coerente con il tono richiesto" },
            emailContent: { type: Type.STRING, description: "Il corpo dell'email di outreach, completo di saluti iniziali e finali" }
          }
        }
      }
    });

    const text = response.text;
    if (!text) {
      throw new Error("Errore durante la generazione dell'email.");
    }

    const parsedData = JSON.parse(text);
    res.json({
      recipientName,
      recipientRole,
      subject: parsedData.subject,
      emailContent: parsedData.emailContent,
      tone
    });

  } catch (error: any) {
    console.error("Outreach Generation Error, falling back to offline email:", error);
    const result = getOfflineOutreach(companyName, recipientName, recipientRole, tone);
    res.json(result);
  }
});

// Serve static assets or mount Vite in development
async function startServer() {
  if (process.env.NODE_ENV !== "production") {
    const vite = await createViteServer({
      server: { middlewareMode: true },
      appType: "spa",
    });
    // Use vite's connect instance as middleware
    app.use(vite.middlewares);
  } else {
    // Serve production static assets
    const distPath = path.join(process.cwd(), "dist");
    app.use(express.static(distPath));
    app.get("*", (req, res) => {
      res.sendFile(path.join(distPath, "index.html"));
    });
  }

  app.listen(PORT, "0.0.0.0", () => {
    console.log(`🚀 Core Server running on port ${PORT}`);
    console.log(`🌍 Development URL: http://localhost:${PORT}`);
  });
}

startServer();
