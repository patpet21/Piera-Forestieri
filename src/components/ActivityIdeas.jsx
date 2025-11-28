import React, { useState } from "react";

function ActivityIdeas() {
  const [userInput, setUserInput] = useState("");
  const [generatedIdea, setGeneratedIdea] = useState("");
  const [isLoading, setIsLoading] = useState(false);

  // Styles specific to ActivityIdeas
  const sectionActivityBox = {
    flex: 1,
    borderRadius: "24px",
    borderWidth: "2px",
    borderStyle: "solid",
    padding: "32px",
    display: "flex",
    flexDirection: "column",
    alignItems: "center",
    textAlign: "center",
    background: "#f3e8ff", // Light purple/lavender
    borderColor: "#d8b4fe", // Purple border
  };

  const sectionTitle = {
    fontSize: "24px",
    fontWeight: 700,
    color: "#7e22ce", // Dark purple
    marginBottom: "16px",
    textAlign: "center",
  };

  const sectionText = {
    fontSize: "16px",
    color: "#475569",
    lineHeight: 1.6,
    textAlign: "center",
    marginBottom: "24px",
  };

  const textAreaStyle = {
    width: "100%",
    padding: "16px",
    borderRadius: "16px",
    border: "2px solid #dbeafe",
    background: "#ffffff",
    fontSize: "16px",
    outline: "none",
    color: "#334155",
    minHeight: "120px",
    resize: "none",
    marginBottom: "20px",
    fontFamily: "inherit",
    transition: "all 0.3s ease",
  };

  const generateButtonStyle = {
    width: "100%",
    padding: "18px",
    borderRadius: "16px",
    border: "none",
    fontSize: "18px",
    fontWeight: "700",
    cursor: isLoading || !userInput.trim() ? "not-allowed" : "pointer",
    background: isLoading || !userInput.trim() ? "#a5b4fc" : "#8b5cf6", // Violet
    color: "#ffffff",
    boxShadow: isLoading || !userInput.trim() ? "none" : "0 4px 12px rgba(139, 92, 246, 0.3)",
    marginTop: "8px",
    transition: "all 0.3s ease",
    display: "flex",
    alignItems: "center",
    justifyContent: "center",
    gap: "10px"
  };

  const resultBoxStyle = {
    width: "100%",
    padding: "24px",
    borderRadius: "16px",
    marginTop: "32px",
    background: "#dcfce7", // Light green background for success/result
    color: "#166534", // Dark green text
    fontWeight: "600",
    fontSize: "16px",
    lineHeight: 1.6,
    textAlign: "left",
    boxShadow: "0 4px 6px -1px rgba(0, 0, 0, 0.05)",
    border: "1px solid #86efac",
    animation: "fadeIn 0.5s ease-out forwards",
  };

  const handleGenerate = () => {
    if (!userInput.trim()) return;

    setIsLoading(true);
    setGeneratedIdea("");

    // Simulate API call
    setTimeout(() => {
      setIsLoading(false);
      setGeneratedIdea(
        "Ecco un’idea: disegnate una mela e coloratela insieme. Poi inventate una storia con una mela magica che porta in un mondo di frutta gigante!"
      );
    }, 800);
  };

  return (
    <div style={sectionActivityBox}>
      <div className="content-limiter">
        <h2 style={sectionTitle}>Idee Attività 🎨</h2>
        <p style={sectionText}>
          Scrivi un ingrediente o un tema e ti suggerirò un'attività creativa da fare.
        </p>

        <textarea
          style={textAreaStyle}
          placeholder="Es. Attività con la mela per un bimbo di 5 anni..."
          value={userInput}
          onChange={(e) => setUserInput(e.target.value)}
        />

        <button 
          style={generateButtonStyle} 
          onClick={handleGenerate}
          disabled={isLoading || !userInput.trim()}
        >
          {isLoading ? (
            "Generando..."
          ) : (
            <>
              <span>✨</span> Genera idea (simulata)
            </>
          )}
        </button>

        {generatedIdea && (
          <div style={resultBoxStyle}>
            {generatedIdea}
          </div>
        )}
      </div>
    </div>
  );
}

export default ActivityIdeas;