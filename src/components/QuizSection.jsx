
import React, { useState, useEffect } from "react";

const QUIZ_ITEMS = [
  { 
    id: 1,
    type: "verdura",
    name: "Carota",
    englishName: "carrot",
    emoji: "🥕",
    options: ["Carota", "Zucchina", "Melanzana"],
    correct: "Carota",
    description: "La carota è arancione e croccante."
  },
  { 
    id: 2,
    type: "frutta",
    name: "Fragola",
    englishName: "strawberry",
    emoji: "🍓",
    options: ["Fragola", "Mela", "Pera"],
    correct: "Fragola",
    description: "La fragola è rossa, dolce e profumata."
  },
  { 
    id: 3,
    type: "verdura",
    name: "Broccolo",
    englishName: "broccoli",
    emoji: "🥦",
    options: ["Broccolo", "Cavolo", "Lattuga"],
    correct: "Broccolo",
    description: "Il broccolo assomiglia a un piccolo albero verde."
  }
];

// Extra words for Hard mode
const HARD_DISTRACTORS = ["Ravanello", "Carciofo", "Asparago", "Spinaci", "Cetriolo", "Mirtillo"];

function QuizSection({ onBack }) {
  const [difficulty, setDifficulty] = useState(null);
  const [currentIndex, setCurrentIndex] = useState(0);
  const [currentOptions, setCurrentOptions] = useState([]);
  const [selectedAnswer, setSelectedAnswer] = useState(null);
  const [feedback, setFeedback] = useState("");
  const [isFinished, setIsFinished] = useState(false);
  const [isCorrect, setIsCorrect] = useState(null);
  
  // Score State
  const [currentScore, setCurrentScore] = useState(0);
  const [hasAttemptedCurrent, setHasAttemptedCurrent] = useState(false); // Track if user missed current q
  const [highScores, setHighScores] = useState({ facile: 0, medio: 0, difficile: 0 });
  const [isNewRecord, setIsNewRecord] = useState(false);

  // New state for image generation
  const [generatedImage, setGeneratedImage] = useState(null);
  const [isGenerating, setIsGenerating] = useState(false);

  // Load High Scores on mount
  useEffect(() => {
    const loadedScores = {
      facile: parseInt(localStorage.getItem("quiz_highscore_facile") || "0"),
      medio: parseInt(localStorage.getItem("quiz_highscore_medio") || "0"),
      difficile: parseInt(localStorage.getItem("quiz_highscore_difficile") || "0"),
    };
    setHighScores(loadedScores);
  }, []);

  // Styles specific to QuizSection
  const sectionGamesBox = {
    flex: 1,
    borderRadius: "24px",
    borderWidth: "2px",
    borderStyle: "solid",
    padding: "32px",
    display: "flex",
    flexDirection: "column",
    // alignItems: "center", // Removed to allow grid layout to manage alignment
    background: "#fff7ed",
    borderColor: "#fed7aa",
    width: "100%",
  };

  const sectionTitleGames = {
    fontSize: "24px",
    fontWeight: 700,
    color: "#f97316",
    marginBottom: "16px",
    textAlign: "center",
  };

  const sectionText = {
    fontSize: "16px",
    color: "#475569",
    lineHeight: 1.6,
    textAlign: "center",
  };

  const quizEmojiStyle = {
    fontSize: "100px",
    marginBottom: "16px",
    display: "block",
    lineHeight: 1,
    textAlign: "center",
  };

  const progressTextStyle = {
    fontSize: "13px",
    color: "#94a3b8",
    fontWeight: 700,
    letterSpacing: "1px",
    marginBottom: "16px",
    textTransform: "uppercase",
    textAlign: "center",
  };

  const quizQuestionText = {
    fontSize: "20px",
    color: "#475569",
    marginBottom: "16px",
    fontWeight: "600",
    textAlign: "center",
    marginTop: "8px"
  };

  const quizOptionButton = {
    width: "100%",
    padding: "16px 20px",
    marginBottom: "12px",
    borderRadius: "16px",
    border: "2px solid #e2e8f0",
    background: "#ffffff",
    fontSize: "18px",
    fontWeight: "600",
    color: "#334155",
    cursor: "pointer",
    transition: "all 0.2s cubic-bezier(0.25, 0.8, 0.25, 1)", 
    boxShadow: "0 2px 4px rgba(0,0,0,0.05)",
    position: "relative",
  };

  const feedbackBoxStyle = {
    width: "100%",
    padding: "20px",
    borderRadius: "16px",
    marginTop: "16px",
    marginBottom: "16px",
    fontWeight: "600",
    fontSize: "16px",
    lineHeight: 1.5,
    textAlign: "center",
  };

  const nextButtonStyle = {
    width: "100%",
    padding: "18px",
    borderRadius: "18px",
    border: "none",
    background: "#6ab04c",
    color: "#ffffff",
    fontSize: "18px",
    fontWeight: "700",
    cursor: "pointer",
    boxShadow: "0 4px 12px rgba(106, 176, 76, 0.3)",
    marginTop: "16px",
  };

  const difficultyButtonStyle = {
    width: "100%",
    maxWidth: "500px", // Limit width on desktop
    margin: "0 auto 16px auto", // Center on desktop
    padding: "20px",
    borderRadius: "20px",
    border: "none",
    color: "#fff",
    fontSize: "18px",
    fontWeight: "700",
    cursor: "pointer",
    boxShadow: "0 4px 10px rgba(0,0,0,0.1)",
    transition: "transform 0.1s",
    display: "flex",
    alignItems: "center",
    justifyContent: "space-between"
  };

  const generateImgButtonStyle = {
    padding: "10px 20px",
    borderRadius: "24px",
    border: "none",
    background: "#8b5cf6",
    color: "#ffffff",
    fontSize: "14px",
    fontWeight: "600",
    cursor: "pointer",
    boxShadow: "0 2px 8px rgba(139, 92, 246, 0.3)",
    marginBottom: "20px",
    display: "inline-flex",
    alignItems: "center",
    gap: "8px",
    transition: "all 0.2s ease",
    alignSelf: "center"
  };

  const generatedImageBoxStyle = {
    width: "240px",
    height: "240px",
    borderRadius: "20px",
    overflow: "hidden",
    marginBottom: "20px",
    border: "4px solid #ddd6fe",
    boxShadow: "0 8px 20px rgba(0,0,0,0.1)",
    position: "relative",
    background: "#f3f4f6",
    display: "flex",
    alignItems: "center",
    justifyContent: "center",
    alignSelf: "center"
  };

  const backButton = {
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
  };

  const scoreBadgeStyle = {
    background: "rgba(255,255,255,0.3)",
    padding: "4px 12px",
    borderRadius: "12px",
    fontSize: "14px",
    fontWeight: "600"
  };

  // Logic to generate options based on difficulty
  const generateOptions = (itemIndex, level) => {
    const item = QUIZ_ITEMS[itemIndex];
    let opts = [...item.options]; // Default (Medium): 3 options

    if (level === "facile") {
      // Easy: Keep correct answer + 1 random distractor (2 buttons)
      const correct = item.correct;
      const distractors = opts.filter(o => o !== correct);
      const randomDistractor = distractors[Math.floor(Math.random() * distractors.length)];
      opts = [correct, randomDistractor];
    } 
    else if (level === "difficile") {
      // Hard: Add a 4th random option from global list
      const randomExtra = HARD_DISTRACTORS[Math.floor(Math.random() * HARD_DISTRACTORS.length)];
      // Avoid duplicates if by chance it's already there
      if (!opts.includes(randomExtra)) {
        opts.push(randomExtra);
      }
    }

    // Shuffle options (simple sort shuffle)
    return opts.sort(() => Math.random() - 0.5);
  };

  const handleStartQuiz = (level) => {
    setDifficulty(level);
    setCurrentIndex(0);
    setCurrentOptions(generateOptions(0, level)); // Generate for first question
    setSelectedAnswer(null);
    setFeedback("");
    setIsCorrect(null);
    setIsFinished(false);
    setGeneratedImage(null);
    
    // Reset Score
    setCurrentScore(0);
    setHasAttemptedCurrent(false);
    setIsNewRecord(false);
  };

  const handleOptionClick = (option) => {
    if (isCorrect === true) return;

    setSelectedAnswer(option);
    const currentItem = QUIZ_ITEMS[currentIndex];

    if (option === currentItem.correct) {
      setIsCorrect(true);
      setFeedback(`Bravo! È la ${currentItem.name.toUpperCase()}. ${currentItem.description}`);
      
      // Score Logic: Only increment if correct on first try
      if (!hasAttemptedCurrent) {
        setCurrentScore(prev => prev + 1);
      }

    } else {
      setIsCorrect(false);
      setFeedback("Non è corretto, ritenta!");
      setHasAttemptedCurrent(true); // User missed this one
    }
  };

  const handleNextQuestion = () => {
    if (currentIndex + 1 < QUIZ_ITEMS.length) {
      const nextIndex = currentIndex + 1;
      setCurrentIndex(nextIndex);
      // Generate options for the new question
      setCurrentOptions(generateOptions(nextIndex, difficulty));
      setSelectedAnswer(null);
      setFeedback("");
      setIsCorrect(null);
      setGeneratedImage(null); // Reset image
      setHasAttemptedCurrent(false); // Reset attempt flag for new question
    } else {
      finishQuiz();
    }
  };

  const finishQuiz = () => {
    setIsFinished(true);
    
    // Check and Save High Score
    const previousHigh = highScores[difficulty] || 0;
    if (currentScore > previousHigh) {
      localStorage.setItem(`quiz_highscore_${difficulty}`, currentScore);
      setHighScores(prev => ({...prev, [difficulty]: currentScore}));
      setIsNewRecord(true);
    }
  };

  const handleRestartQuiz = () => {
    // Reset back to difficulty selection
    setDifficulty(null);
    setCurrentIndex(0);
    setSelectedAnswer(null);
    setFeedback("");
    setIsCorrect(null);
    setIsFinished(false);
    setGeneratedImage(null);
    setIsNewRecord(false);
  };

  const handleGenerateImage = () => {
    setIsGenerating(true);
    setGeneratedImage(null); // Clear previous if any

    const item = QUIZ_ITEMS[currentIndex];
    // Create a dynamic URL. using pollinations.ai to generate an image on the fly via URL
    // Random seed ensures a new image each time
    const seed = Math.floor(Math.random() * 1000);
    const prompt = `cute illustration of ${item.englishName}, colorful, vector art style, white background`;
    const imageUrl = `https://image.pollinations.ai/prompt/${encodeURIComponent(prompt)}?width=400&height=400&nologo=true&seed=${seed}`;

    // Add a slight artificial delay for effect (and to ensure loading state is visible)
    setTimeout(() => {
      setGeneratedImage(imageUrl);
      setIsGenerating(false);
    }, 1500);
  };

  return (
    <section style={{ display: "flex", flexDirection: "column", flex: 1 }}>
      <div style={sectionGamesBox}>
        
        {!difficulty ? (
          // SELEZIONE DIFFICOLTA (Contenuto centrato)
          <div className="content-limiter" style={{margin: "0 auto", textAlign: "center"}}>
            <h2 style={{...sectionTitleGames, fontSize: "28px"}}>Scegli la difficoltà</h2>
            <p style={{...sectionText, marginBottom: "32px"}}>Come vuoi giocare oggi?</p>
            
            <button 
              className="difficulty-btn" 
              style={{...difficultyButtonStyle, background: "#86efac", color: "#14532d"}}
              onClick={() => handleStartQuiz("facile")}
            >
              <span>⭐ Facile</span>
              <span style={scoreBadgeStyle}>Record: {highScores.facile}/{QUIZ_ITEMS.length}</span>
            </button>

            <button 
              className="difficulty-btn" 
              style={{...difficultyButtonStyle, background: "#fdba74", color: "#7c2d12"}}
              onClick={() => handleStartQuiz("medio")}
            >
              <span>⭐⭐ Medio</span>
              <span style={scoreBadgeStyle}>Record: {highScores.medio}/{QUIZ_ITEMS.length}</span>
            </button>

            <button 
              className="difficulty-btn" 
              style={{...difficultyButtonStyle, background: "#fca5a5", color: "#7f1d1d"}}
              onClick={() => handleStartQuiz("difficile")}
            >
              <span>⭐⭐⭐ Difficile</span>
              <span style={scoreBadgeStyle}>Record: {highScores.difficile}/{QUIZ_ITEMS.length}</span>
            </button>
          </div>
        ) : !isFinished ? (
          // QUIZ IN CORSO
          // Using class 'quiz-layout' defined in App.jsx for Desktop Split View
          <div className="quiz-layout">
            
            {/* LEFT PANE: Info, Emoji */}
            <div className="quiz-left-pane">
              <h2 style={sectionTitleGames}>Indovina!</h2>
              
              <p style={progressTextStyle}>
                Livello {difficulty} • Domanda {currentIndex + 1} di {QUIZ_ITEMS.length}
              </p>

              <span style={quizEmojiStyle}>
                {QUIZ_ITEMS[currentIndex].emoji}
              </span>
            </div>
            
            {/* RIGHT PANE: Question, Generated Image, Options, Feedback */}
            <div className="quiz-right-pane" style={{display: "flex", flexDirection: "column", justifyContent: "center"}}>
              <p style={quizQuestionText}>Che cos’è?</p>

              {/* GENERATED IMAGE AREA - Moved here */}
              {generatedImage && (
                 <div style={generatedImageBoxStyle}>
                   <img 
                      src={generatedImage} 
                      alt="Generata dall'AI" 
                      style={{width: "100%", height: "100%", objectFit: "cover"}}
                      onLoad={() => setIsGenerating(false)}
                   />
                 </div>
              )}
              
              {isGenerating && !generatedImage && (
                 <div style={generatedImageBoxStyle}>
                    <span style={{fontSize: "14px", color: "#7c3aed", fontWeight: "600"}}>
                      🎨 Sto disegnando...
                    </span>
                 </div>
              )}

              {!isGenerating && !generatedImage && (
                <button style={generateImgButtonStyle} onClick={handleGenerateImage}>
                  ✨ Genera Immagine
                </button>
              )}

              <div style={{ width: "100%", display: "flex", flexDirection: "column" }}>
                {currentOptions.map((option, idx) => {
                  const isSelected = selectedAnswer === option;
                  const isAnswerCorrect = option === QUIZ_ITEMS[currentIndex].correct;
                  const isQuizActive = selectedAnswer === null;
                  
                  // Dynamic Styles for Animation
                  let buttonDynamicStyle = { ...quizOptionButton };

                  if (isQuizActive) {
                    buttonDynamicStyle.cursor = "pointer";
                  } else {
                      buttonDynamicStyle.cursor = "default";
                      if (!isSelected) {
                        buttonDynamicStyle.opacity = 0.5;
                      }
                  }

                  if (isSelected) {
                    if (isAnswerCorrect) {
                      // SUCCESS
                      buttonDynamicStyle.backgroundColor = "#dcfce7";
                      buttonDynamicStyle.borderColor = "#22c55e";
                      buttonDynamicStyle.color = "#15803d";
                      buttonDynamicStyle.animation = "pulse 0.6s cubic-bezier(0.25, 0.8, 0.25, 1)";
                    } else {
                      // FAILURE
                      buttonDynamicStyle.backgroundColor = "#fee2e2";
                      buttonDynamicStyle.borderColor = "#ef4444";
                      buttonDynamicStyle.color = "#b91c1c";
                      buttonDynamicStyle.animation = "shake 0.5s cubic-bezier(0.36, 0.07, 0.19, 0.97) both";
                    }
                  }

                  return (
                    <button
                      key={idx}
                      className={isQuizActive ? "quiz-option-hoverable" : ""}
                      style={buttonDynamicStyle}
                      onClick={() => handleOptionClick(option)}
                      disabled={!isQuizActive && isCorrect === true}
                    >
                      {option}
                    </button>
                  );
                })}
              </div>

              {feedback && (
                <div
                  style={{
                    ...feedbackBoxStyle,
                    background: isCorrect ? "#dcfce7" : "#fee2e2",
                    color: isCorrect ? "#166534" : "#991b1b",
                  }}
                >
                  {feedback}
                </div>
              )}

              {isCorrect === true && (
                <button style={nextButtonStyle} onClick={handleNextQuestion}>
                  Prossima domanda →
                </button>
              )}
            </div>

          </div>
        ) : (
          // QUIZ FINITO
          <div className="content-limiter" style={{margin: "0 auto", textAlign: "center"}}>
            <h2 style={sectionTitleGames}>Complimenti!</h2>
            <span style={quizEmojiStyle}>🎉</span>
            <p style={{...sectionText, fontSize: "20px", marginBottom: "8px"}}>
              Hai completato il quiz a livello {difficulty}!
            </p>
            
            <p style={{fontSize: "24px", fontWeight: "800", color: "#6ab04c", marginBottom: "8px"}}>
              Punteggio: {currentScore} / {QUIZ_ITEMS.length}
            </p>

            {isNewRecord && (
              <div style={{
                background: "#fef9c3", 
                color: "#854d0e", 
                padding: "8px 16px", 
                borderRadius: "12px", 
                display: "inline-block", 
                fontWeight: "bold",
                marginBottom: "24px",
                animation: "pulse 2s infinite"
              }}>
                🏆 Nuovo Record Personale!
              </div>
            )}
            
            <div style={{marginTop: "24px"}}>
              <button style={{...nextButtonStyle, maxWidth: "400px"}} onClick={handleRestartQuiz}>
                ↺ Gioca ancora
              </button>
            </div>
          </div>
        )}

      </div>
      <button style={backButton} onClick={onBack}>
        ← Torna alla Home
      </button>
    </section>
  );
}

export default QuizSection;
