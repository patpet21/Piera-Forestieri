
import React, { useState } from "react";
import { LANGUAGES, fetchNextRoundData } from "./bilingualData";

function BilingualGame({ onBack }) {
  // Stati di Configurazione
  const [nativeLang, setNativeLang] = useState("it");
  const [targetLang, setTargetLang] = useState("en");
  const [gameMode, setGameMode] = useState(null); // 'write', 'image', 'mix'

  // Stati di Gioco
  const [phase, setPhase] = useState("setup"); // 'setup', 'loading', 'play', 'result'
  const [currentItem, setCurrentItem] = useState(null);
  const [userAnswer, setUserAnswer] = useState("");
  const [feedback, setFeedback] = useState("");
  const [isSuccess, setIsSuccess] = useState(false);
  
  // Mix mode step ('text' or 'image')
  const [mixStep, setMixStep] = useState("text"); 

  // Styles
  const containerStyle = {
    flex: 1,
    borderRadius: "24px",
    padding: "32px",
    display: "flex",
    flexDirection: "column",
    background: "#ecfeff", // Cyan/Teal leggero
    border: "2px solid #a5f3fc",
    width: "100%",
    position: "relative"
  };

  const titleStyle = {
    fontSize: "24px",
    fontWeight: 800,
    color: "#0891b2", // Cyan scuro
    marginBottom: "8px",
    textAlign: "center",
  };

  const subTitleStyle = {
    fontSize: "16px",
    color: "#475569",
    marginBottom: "24px",
    textAlign: "center",
  };

  const setupBoxStyle = {
    display: "flex",
    flexDirection: "column",
    gap: "16px",
    maxWidth: "400px",
    margin: "0 auto",
    width: "100%",
  };

  const selectStyle = {
    padding: "16px",
    borderRadius: "16px",
    border: "2px solid #cffafe",
    fontSize: "16px",
    background: "white",
    width: "100%",
    outline: "none",
  };

  const modeButtonStyle = {
    padding: "20px",
    borderRadius: "16px",
    border: "none",
    background: "white",
    boxShadow: "0 4px 6px rgba(6, 182, 212, 0.1)",
    fontSize: "16px",
    fontWeight: "700",
    color: "#0e7490",
    cursor: "pointer",
    transition: "transform 0.2s, box-shadow 0.2s",
    border: "2px solid transparent",
  };

  const mainButtonStyle = {
    padding: "18px",
    borderRadius: "16px",
    border: "none",
    background: "#06b6d4",
    color: "white",
    fontSize: "18px",
    fontWeight: "700",
    cursor: "pointer",
    marginTop: "16px",
    width: "100%",
    boxShadow: "0 4px 12px rgba(6, 182, 212, 0.3)",
  };

  const wordCardStyle = {
    background: "white",
    padding: "24px",
    borderRadius: "20px",
    boxShadow: "0 10px 25px rgba(6, 182, 212, 0.1)",
    textAlign: "center",
    marginBottom: "24px",
    alignSelf: "center",
    width: "100%",
    maxWidth: "500px",
  };

  const nativeWordStyle = {
    fontSize: "32px",
    fontWeight: "800",
    color: "#164e63",
    marginBottom: "8px",
  };

  const descriptionStyle = {
    fontSize: "16px",
    color: "#64748b",
    fontStyle: "italic",
  };

  const inputStyle = {
    width: "100%",
    padding: "16px",
    fontSize: "20px",
    textAlign: "center",
    borderRadius: "16px",
    border: "2px solid #cbd5e1",
    marginTop: "16px",
    outline: "none",
  };

  const emojiGridStyle = {
    display: "grid",
    gridTemplateColumns: "repeat(3, 1fr)",
    gap: "16px",
    marginTop: "24px",
  };

  const emojiOptionStyle = {
    width: "100%",
    aspectRatio: "1/1",
    borderRadius: "20px",
    cursor: "pointer",
    border: "2px solid #cffafe",
    transition: "transform 0.2s, background 0.2s",
    background: "#ffffff",
    display: "flex",
    alignItems: "center",
    justifyContent: "center",
    fontSize: "48px", // Emoji Giganti
    boxShadow: "0 4px 10px rgba(0,0,0,0.05)"
  };

  const loadingContainer = {
    display: "flex",
    flexDirection: "column",
    alignItems: "center",
    justifyContent: "center",
    minHeight: "300px",
  };

  const sourceBadgeStyle = {
    position: "absolute",
    bottom: "8px",
    right: "8px",
    fontSize: "10px",
    background: "rgba(255,255,255,0.5)",
    padding: "2px 6px",
    borderRadius: "8px",
    color: "#94a3b8"
  };

  // --- LOGICA ---

  const startGame = (mode) => {
    setGameMode(mode);
    generateNextRound(mode);
  };

  const generateNextRound = async (mode = gameMode) => {
    setPhase("loading");
    setFeedback("");
    setUserAnswer("");
    setIsSuccess(false);
    setMixStep("text");

    try {
      const data = await fetchNextRoundData(nativeLang, targetLang);
      setCurrentItem(data);
      setPhase("play");
    } catch (e) {
      console.error("Errore gioco:", e);
      setFeedback("Si è verificato un errore. Riprova.");
      setPhase("result");
    }
  };

  const handleVerify = (selectedOptionId = null) => {
    if (!currentItem) return;

    const correctTranslation = currentItem.targetWord.toLowerCase();

    // LOGICA MIX
    if (gameMode === "mix") {
      if (mixStep === "text") {
        if (userAnswer.trim().toLowerCase() === correctTranslation.toLowerCase()) {
          setFeedback("Ottimo! Ora tocca l'emoji giusta.");
          setMixStep("image");
          return; 
        } else {
          setIsSuccess(false);
          setFeedback(`❌ No! La parola era: ${currentItem.targetWord}`);
          setPhase("result");
          return;
        }
      } else {
        // Step Image (Emoji)
        const chosen = currentItem.options.find(o => o.id === selectedOptionId);
        if (chosen && chosen.isCorrect) {
          setIsSuccess(true);
          setFeedback("🎉 Bravissimo! Hai indovinato tutto!");
        } else {
          setIsSuccess(false);
          setFeedback(`❌ L'emoji era sbagliata.`);
        }
        setPhase("result");
        return;
      }
    }

    // LOGICA WRITE
    if (gameMode === "write") {
      if (userAnswer.trim().toLowerCase() === correctTranslation.toLowerCase()) {
        setIsSuccess(true);
        setFeedback("🎉 Corretto!");
      } else {
        setIsSuccess(false);
        setFeedback(`❌ La risposta era: ${currentItem.targetWord}`);
      }
      setPhase("result");
      return;
    }

    // LOGICA EMOJI SELECTION (Ex Image Selection)
    if (gameMode === "image_selection") {
      const chosen = currentItem.options.find(o => o.id === selectedOptionId);
      if (chosen && chosen.isCorrect) {
        setIsSuccess(true);
        setFeedback("🎉 Corretto!");
      } else {
        setIsSuccess(false);
        setFeedback("❌ Sbagliato.");
      }
      setPhase("result");
      return;
    }
  };

  const renderSetup = () => (
    <div style={setupBoxStyle}>
      <label style={{fontWeight: "bold", color: "#155e75"}}>Lingua Madre (Tua)</label>
      <select style={selectStyle} value={nativeLang} onChange={e => setNativeLang(e.target.value)}>
        {LANGUAGES.map(l => <option key={l.id} value={l.id}>{l.flag} {l.name}</option>)}
      </select>

      <label style={{fontWeight: "bold", color: "#155e75"}}>Lingua da Imparare</label>
      <select style={selectStyle} value={targetLang} onChange={e => setTargetLang(e.target.value)}>
        {LANGUAGES.map(l => <option key={l.id} value={l.id}>{l.flag} {l.name}</option>)}
      </select>

      <p style={{textAlign: "center", marginTop: "16px", fontWeight: "bold", color: "#0e7490"}}>Scegli modalità:</p>
      
      <button style={modeButtonStyle} onClick={() => startGame("write")}>
        ✍️ Scrivi la traduzione
      </button>
      <button style={modeButtonStyle} onClick={() => startGame("image_selection")}>
        🤔 Indovina l'Emoji
      </button>
      <button style={modeButtonStyle} onClick={() => startGame("mix")}>
        🎨 Mix: Scrivi + Indovina
      </button>
    </div>
  );

  const renderLoading = () => (
    <div style={loadingContainer}>
      <div style={{fontSize: "48px", animation: "pulse 1s infinite"}}>🔮</div>
      <p style={{marginTop: "16px", fontWeight: "bold", color: "#0891b2", textAlign: "center"}}>
        Generazione magica in corso...
      </p>
    </div>
  );

  const renderPlay = () => {
    if (!currentItem) return null;
    
    const showTextInput = gameMode === "write" || (gameMode === "mix" && mixStep === "text");
    const showEmojiGrid = gameMode === "image_selection" || (gameMode === "mix" && mixStep === "image");
    
    const mixEmojiMessage = (gameMode === "mix" && mixStep === "image") 
      ? `✅ Giusto! Ora tocca l'emoji corretta.` 
      : `Tocca l'emoji corretta`;

    return (
      <div style={{display: "flex", flexDirection: "column", alignItems: "center", width: "100%"}}>
        <div style={wordCardStyle}>
          <div style={{fontSize: "14px", textTransform: "uppercase", color: "#94a3b8", marginBottom: "4px"}}>
            Come si dice in {LANGUAGES.find(l => l.id === targetLang)?.name}?
          </div>
          <h2 style={nativeWordStyle}>{currentItem.nativeWord}</h2>
          {/* Mostra emoji domanda solo se non è un quiz visivo, altrimenti svelerebbe risposta */}
          {!showEmojiGrid && <div style={{fontSize: "40px", marginBottom: "8px"}}>{currentItem.emoji}</div>}
          <p style={descriptionStyle}>{currentItem.hintNative}</p>
        </div>

        {gameMode === "mix" && mixStep === "image" && (
           <div style={{marginBottom: "16px", color: "#16a34a", fontWeight: "bold", padding: "8px 16px", background: "#dcfce7", borderRadius: "12px"}}>
             {mixEmojiMessage}
           </div>
        )}

        {showTextInput && (
          <div style={{width: "100%", maxWidth: "500px"}}>
             <input 
              style={inputStyle}
              placeholder={`Scrivi in ${LANGUAGES.find(l => l.id === targetLang)?.name}...`}
              value={userAnswer}
              onChange={(e) => setUserAnswer(e.target.value)}
              onKeyDown={(e) => e.key === 'Enter' && handleVerify()}
              autoFocus
            />
            <button style={mainButtonStyle} onClick={() => handleVerify()}>
               {gameMode === "mix" ? "Avanti →" : "Controlla"}
            </button>
          </div>
        )}

        {showEmojiGrid && (
          <div style={{width: "100%", maxWidth: "500px"}}>
            <p style={{textAlign: "center", color: "#0e7490", fontWeight: "600"}}>
               Scegli l'emoji giusta!
            </p>
            <div style={emojiGridStyle}>
              {currentItem.options.map((opt, idx) => (
                <div 
                  key={idx} 
                  style={emojiOptionStyle} 
                  onClick={() => handleVerify(opt.id)}
                  className="quiz-option-hoverable"
                >
                  {opt.emoji}
                </div>
              ))}
            </div>
          </div>
        )}
      </div>
    );
  };

  const renderResult = () => (
    <div style={{textAlign: "center", padding: "24px"}}>
      <div style={{fontSize: "64px", marginBottom: "16px"}}>
        {isSuccess ? "🎉" : "🙃"}
      </div>
      <h3 style={{fontSize: "24px", color: isSuccess ? "#16a34a" : "#dc2626", marginBottom: "16px"}}>
        {feedback}
      </h3>
      
      {!isSuccess && currentItem && (
        <p style={{fontSize: "18px", color: "#475569", marginBottom: "24px"}}>
          {currentItem.nativeWord} = <strong>{currentItem.targetWord}</strong> {currentItem.emoji}
        </p>
      )}

      <button style={mainButtonStyle} onClick={() => generateNextRound(gameMode)}>
        Prossima Parola (AI) →
      </button>
      <button 
        style={{...mainButtonStyle, background: "#f1f5f9", color: "#64748b", marginTop: "12px"}} 
        onClick={() => setPhase("setup")}
      >
        Cambia Modalità
      </button>
    </div>
  );

  return (
    <div style={{ display: "flex", flexDirection: "column", flex: 1 }}>
      <div style={containerStyle}>
        <div className="content-limiter">
          <h2 style={titleStyle}>Genio Bilingue AI 🌍</h2>
          <p style={subTitleStyle}>Modalità Testo & Emoji</p>

          {phase === "setup" && renderSetup()}
          {phase === "loading" && renderLoading()}
          {phase === "play" && renderPlay()}
          {phase === "result" && renderResult()}
        </div>
        
        {/* Debug Badge */}
        {currentItem && (
          <div style={sourceBadgeStyle}>
            {currentItem.isBackup ? "📂 Offline Mode" : "⚡ AI Online"}
          </div>
        )}
      </div>
      <button style={{
        marginTop: "24px",
        padding: "12px 24px",
        borderRadius: "14px",
        border: "none",
        cursor: "pointer",
        fontWeight: 700,
        fontSize: "14px",
        color: "#64748b",
        background: "#f8fafc",
        alignSelf: "center",
        minWidth: "200px"
      }} onClick={onBack}>
        ← Torna alla Home
      </button>
    </div>
  );
}

export default BilingualGame;
