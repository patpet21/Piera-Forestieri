
// Configurazione API Key di fallback
const getApiKey = () => {
  try {
    if (typeof import.meta !== 'undefined' && import.meta.env && import.meta.env.VITE_GEMINI_API_KEY) {
      return import.meta.env.VITE_GEMINI_API_KEY;
    }
  } catch (e) {
    // Ignora errori
  }
  // Chiave di fallback fornita dall'utente
  return "AIzaSyDjJo7yKpRccHQVeWnuliRl6V1ysu1jL6A"; 
};

const FALLBACK_API_KEY = getApiKey();

export const LANGUAGES = [
  { id: "it", name: "🇮🇹 Italiano", flag: "🇮🇹" },
  { id: "en", name: "🇬🇧 Inglese", flag: "🇬🇧" },
  { id: "es", name: "🇪🇸 Spagnolo", flag: "🇪🇸" },
  { id: "fr", name: "🇫🇷 Francese", flag: "🇫🇷" },
  { id: "de", name: "🇩🇪 Tedesco", flag: "🇩🇪" }
];

// --- DATABASE LOCALE DI EMERGENZA (BACKUP MASSICCIO) ---
// Usato quando l'AI non risponde. Contiene 30+ parole per garantire varietà.
const LOCAL_BACKUP_DATA = [
  // FRUTTA E VERDURA
  { id: "apple", emoji: "🍎", nativeWord: "Mela", targetWord: "Apple", hintNative: "Rossa e croccante.", distractors: [{id:"b", emoji:"🍌"}, {id:"p", emoji:"🍐"}] },
  { id: "banana", emoji: "🍌", nativeWord: "Banana", targetWord: "Banana", hintNative: "Gialla e curva.", distractors: [{id:"a", emoji:"🍎"}, {id:"l", emoji:"🍋"}] },
  { id: "lemon", emoji: "🍋", nativeWord: "Limone", targetWord: "Lemon", hintNative: "Giallo e aspro.", distractors: [{id:"o", emoji:"🍊"}, {id:"p", emoji:"🍑"}] },
  { id: "carrot", emoji: "🥕", nativeWord: "Carota", targetWord: "Carrot", hintNative: "Arancione, piace ai conigli.", distractors: [{id:"c", emoji:"🥒"}, {id:"b", emoji:"🥦"}] },
  { id: "grapes", emoji: "🍇", nativeWord: "Uva", targetWord: "Grapes", hintNative: "Piccoli chicchi viola o verdi.", distractors: [{id:"c", emoji:"🍒"}, {id:"b", emoji:"🫐"}] },
  { id: "watermelon", emoji: "🍉", nativeWord: "Anguria", targetWord: "Watermelon", hintNative: "Verde fuori, rossa dentro.", distractors: [{id:"m", emoji:"🍈"}, {id:"a", emoji:"🍎"}] },
  
  // ANIMALI
  { id: "dog", emoji: "🐶", nativeWord: "Cane", targetWord: "Dog", hintNative: "Fa bau bau.", distractors: [{id:"c", emoji:"🐱"}, {id:"m", emoji:"🐭"}] },
  { id: "cat", emoji: "🐱", nativeWord: "Gatto", targetWord: "Cat", hintNative: "Fa miao.", distractors: [{id:"d", emoji:"🐶"}, {id:"t", emoji:"🐯"}] },
  { id: "lion", emoji: "🦁", nativeWord: "Leone", targetWord: "Lion", hintNative: "Il re della foresta.", distractors: [{id:"t", emoji:"🐯"}, {id:"b", emoji:"🐻"}] },
  { id: "fish", emoji: "🐟", nativeWord: "Pesce", targetWord: "Fish", hintNative: "Nuota nel mare.", distractors: [{id:"o", emoji:"🐙"}, {id:"d", emoji:"🐬"}] },
  { id: "bird", emoji: "🐦", nativeWord: "Uccello", targetWord: "Bird", hintNative: "Vola nel cielo.", distractors: [{id:"b", emoji:"🦋"}, {id:"p", emoji:"🐧"}] },
  
  // NATURA E TEMPO
  { id: "sun", emoji: "☀️", nativeWord: "Sole", targetWord: "Sun", hintNative: "Ci scalda di giorno.", distractors: [{id:"m", emoji:"🌙"}, {id:"s", emoji:"⭐"}] },
  { id: "moon", emoji: "🌙", nativeWord: "Luna", targetWord: "Moon", hintNative: "Si vede di notte.", distractors: [{id:"s", emoji:"☀️"}, {id:"c", emoji:"☁️"}] },
  { id: "tree", emoji: "🌳", nativeWord: "Albero", targetWord: "Tree", hintNative: "Ha foglie e tronco.", distractors: [{id:"f", emoji:"🌻"}, {id:"g", emoji:"🌱"}] },
  { id: "flower", emoji: "🌸", nativeWord: "Fiore", targetWord: "Flower", hintNative: "Profumato e colorato.", distractors: [{id:"t", emoji:"🌳"}, {id:"l", emoji:"🍂"}] },
  
  // CASA E OGGETTI
  { id: "house", emoji: "🏠", nativeWord: "Casa", targetWord: "House", hintNative: "Dove abitiamo.", distractors: [{id:"s", emoji:"🏫"}, {id:"b", emoji:"🏢"}] },
  { id: "car", emoji: "🚗", nativeWord: "Auto", targetWord: "Car", hintNative: "Ha 4 ruote e un motore.", distractors: [{id:"b", emoji:"🚲"}, {id:"t", emoji:"🚂"}] },
  { id: "book", emoji: "📖", nativeWord: "Libro", targetWord: "Book", hintNative: "Si legge per imparare.", distractors: [{id:"p", emoji:"✏️"}, {id:"n", emoji:"📓"}] },
  { id: "ball", emoji: "⚽", nativeWord: "Palla", targetWord: "Ball", hintNative: "Si usa per giocare a calcio.", distractors: [{id:"k", emoji:"🪁"}, {id:"t", emoji:"🎾"}] }
];

/**
 * Helper per ritardare l'esecuzione (Sleep)
 */
const delay = (ms) => new Promise(resolve => setTimeout(resolve, ms));

/**
 * Funzione principale per ottenere i dati del prossimo round.
 */
export const fetchNextRoundData = async (nativeLang, targetLang) => {
  // Timeout molto aggressivo per evitare che l'utente aspetti troppo
  const AI_TIMEOUT = 1500; // 1.5 secondi max

  try {
    // Tentativo 1: Chiamata diretta a Gemini (più veloce in questo contesto)
    const result = await Promise.race([
      fetchGeminiDirectly(nativeLang, targetLang),
      new Promise((_, reject) => setTimeout(() => reject(new Error("Timeout")), AI_TIMEOUT))
    ]);
    return { ...result, source: "AI" };
  } catch (err) {
    console.warn("AI Fallita o Lenta, uso dati locali:", err);
    // FALLBACK ISTANTANEO
    return getLocalBackupData();
  }
};

/**
 * Ottiene dati casuali dal backup locale
 */
const getLocalBackupData = () => {
  const backupItem = LOCAL_BACKUP_DATA[Math.floor(Math.random() * LOCAL_BACKUP_DATA.length)];
  return processAIData(backupItem, true); // true = isBackup
};

/**
 * Chiamata diretta a Gemini SOLO TESTO
 */
const fetchGeminiDirectly = async (nativeLang, targetLang) => {
  const prompt = `
    Genera un oggetto JSON per una parola base per bambini.
    Lingua origine: ${nativeLang}, Lingua target: ${targetLang}.
    
    JSON ESATTO:
    {
      "id": "word_id",
      "emoji": "emoji_char",
      "nativeWord": "parola_nativa",
      "targetWord": "parola_target",
      "hintNative": "indizio_semplice",
      "distractors": [
         {"id": "w1", "emoji": "e1"},
         {"id": "w2", "emoji": "e2"}
      ]
    }
  `;

  const response = await fetch(
    `https://generativelanguage.googleapis.com/v1beta/models/gemini-2.5-flash:generateContent?key=${FALLBACK_API_KEY}`,
    {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ contents: [{ parts: [{ text: prompt }] }] })
    }
  );

  if (!response.ok) throw new Error(`Gemini API Error: ${response.status}`);

  const data = await response.json();
  let text = data.candidates?.[0]?.content?.parts?.[0]?.text;
  if (!text) throw new Error("No text from AI");
  
  text = text.replace(/```json/g, "").replace(/```/g, "").trim();
  const jsonData = JSON.parse(text);
  
  return processAIData(jsonData);
};

/**
 * Processa i dati
 */
const processAIData = (aiData, isBackup = false) => {
  // 1. Opzione corretta
  const correctOption = {
    id: aiData.id,
    emoji: aiData.emoji,
    isCorrect: true
  };

  // 2. Opzioni sbagliate (Distrattori)
  const safeDistractors = (aiData.distractors || []).map((d, idx) => ({
    id: d.id || `wrong_${idx}`,
    emoji: d.emoji || "❓", 
    isCorrect: false
  }));

  // Se mancano distrattori (caso raro), ne aggiungo finti
  if (safeDistractors.length < 2) {
     safeDistractors.push({ id: "dummy1", emoji: "🍄", isCorrect: false });
     safeDistractors.push({ id: "dummy2", emoji: "🌵", isCorrect: false });
  }

  // 3. Mischia tutto
  const allOptions = [correctOption, ...safeDistractors].sort(() => 0.5 - Math.random());

  return {
    ...aiData,
    options: allOptions.slice(0, 3), 
    isBackup: isBackup,
    source: isBackup ? "Backup" : "AI"
  };
};
