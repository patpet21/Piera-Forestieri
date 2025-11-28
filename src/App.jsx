
import React, { useState } from "react";
import QuizSection from "./components/QuizSection";
import BookSection from "./components/BookSection";
import ActivityIdeas from "./components/ActivityIdeas";
import BooksShowcase from "./components/BooksShowcase";
import BilingualGame from "./components/BilingualGame/BilingualGame";

function App() {
  const [activeSection, setActiveSection] = useState("home");

  // CSS Animations and Global Styles injected via style tag
  const globalStyles = `
    /* ANIMAZIONI ESISTENTI */
    @keyframes shake {
      10%, 90% { transform: translate3d(-1px, 0, 0); }
      20%, 80% { transform: translate3d(2px, 0, 0); }
      30%, 50%, 70% { transform: translate3d(-4px, 0, 0); }
      40%, 60% { transform: translate3d(4px, 0, 0); }
    }
    
    @keyframes pulse {
      0% { transform: scale(1); box-shadow: 0 0 0 0 rgba(74, 222, 128, 0.7); }
      50% { transform: scale(1.02); box-shadow: 0 0 0 10px rgba(74, 222, 128, 0); }
      100% { transform: scale(1); box-shadow: 0 0 0 0 rgba(74, 222, 128, 0); }
    }

    @keyframes fadeIn {
      from { opacity: 0; transform: translateY(10px); }
      to { opacity: 1; transform: translateY(0); }
    }

    /* INTERAZIONI MOUSE */
    .quiz-option-hoverable:hover {
      transform: translateY(-2px);
      box-shadow: 0 4px 12px rgba(0,0,0,0.1);
      border-color: #f0932b !important;
    }
    .difficulty-btn:hover {
      transform: scale(1.03);
      filter: brightness(1.05);
    }
    .book-input:focus, .book-select:focus, textarea:focus {
      border-color: #3b82f6 !important;
      box-shadow: 0 0 0 3px rgba(59, 130, 246, 0.1);
      transform: translateY(-1px);
    }
    
    /* === RESPONSIVE LAYOUT CLASSES === */
    
    /* Default (Mobile) styles are defined inline in components or below */
    .responsive-card {
      width: 100%;
      max-width: 480px;
      margin: 0 auto;
      transition: max-width 0.3s ease;
    }
    
    .home-grid {
      display: flex;
      flex-direction: column;
      gap: 16px;
    }

    .books-grid {
      display: flex;
      flex-direction: column;
      gap: 16px;
    }
    
    .quiz-layout {
      display: flex;
      flex-direction: column;
    }

    .content-limiter {
      width: 100%;
    }

    .header-wrapper {
      text-align: center;
    }

    /* DESKTOP MEDIA QUERY (min-width: 768px) */
    @media (min-width: 768px) {
      .responsive-card {
        max-width: 1024px !important; /* Molto più largo su desktop */
        height: auto;
        min-height: 600px;
      }

      .home-grid {
        display: grid;
        grid-template-columns: 1fr 1fr; /* 2 colonne */
        grid-template-rows: 1fr 1fr;
        gap: 24px;
        align-items: stretch;
      }
      
      .home-grid > button {
        height: 100%; /* Altezza uniforme */
        min-height: 180px;
        display: flex;
        flex-direction: column;
        justify-content: center;
      }

      .books-grid {
        display: grid;
        grid-template-columns: repeat(3, 1fr); /* 3 colonne per i libri */
        gap: 24px;
      }
      
      .quiz-layout {
        display: grid;
        grid-template-columns: 1fr 1fr; /* Split: Immagine SX, Domande DX */
        gap: 40px;
        align-items: start;
      }
      
      .quiz-left-pane {
        display: flex;
        flex-direction: column;
        align-items: center;
        justify-content: center;
        height: 100%;
      }

      .header-wrapper {
        display: flex;
        align-items: center;
        justify-content: center;
        gap: 24px;
        text-align: left !important;
        padding-bottom: 24px;
      }
      
      .header-icon {
        font-size: 64px !important;
        margin-bottom: 0 !important;
      }
      
      .header-texts {
        display: flex;
        flex-direction: column;
      }

      /* Centra il contenuto dei form su desktop */
      .content-limiter {
        max-width: 600px;
        margin: 0 auto;
      }
    }
  `;

  const containerStyle = {
    minHeight: "100vh",
    display: "flex",
    alignItems: "center", // Center vertically on desktop
    justifyContent: "center",
    padding: "20px",
    background: "#fdfbf7",
    fontFamily: "'Segoe UI', Roboto, Helvetica, Arial, sans-serif",
  };

  const cardStyle = {
    background: "#ffffff",
    borderRadius: "24px",
    boxShadow: "0 12px 30px rgba(15, 23, 42, 0.10)",
    border: "1px solid #e2e8f0",
    maxHeight: "95vh",
    minHeight: "600px",
    display: "flex",
    flexDirection: "column",
    overflowY: "auto",
    position: "relative",
    // Width handled by CSS class .responsive-card
  };

  const headerStyle = {
    padding: "24px 24px 16px",
    background: "linear-gradient(to bottom, #f1f8e9, #ffffff)",
    flexShrink: 0,
  };

  const titleStyle = {
    fontSize: "24px",
    fontWeight: 800,
    color: "#6ab04c",
    lineHeight: 1.1,
  };

  const subtitleStyle = {
    marginTop: "8px",
    fontSize: "14px",
    color: "#64748b",
    fontWeight: 500,
  };

  const mainStyle = {
    flex: 1,
    padding: "32px", // Increased padding
    display: "flex",
    flexDirection: "column",
  };

  const homeWrapperStyle = {
    flex: 1,
    display: "flex",
    flexDirection: "column",
  };

  // Buttons base styles (grid layout handled by CSS class)
  const primaryButton = {
    position: "relative",
    width: "100%",
    padding: "24px",
    borderRadius: "20px",
    border: "none",
    textAlign: "left",
    cursor: "pointer",
    background: "#f0932b",
    color: "#ffffff",
    boxShadow: "0 8px 20px rgba(240,147,43,0.4)",
    transition: "transform 0.2s",
  };

  const secondaryButton = {
    ...primaryButton,
    background: "#4834d4",
    boxShadow: "0 8px 20px rgba(72,52,212,0.4)",
  };

  const tertiaryButton = {
    ...primaryButton,
    background: "#d946ef",
    boxShadow: "0 8px 20px rgba(217, 70, 239, 0.4)",
  };

  const quaternaryButton = {
    ...primaryButton,
    background: "#06b6d4", // Cyan/Teal
    boxShadow: "0 8px 20px rgba(6, 182, 212, 0.4)",
  };

  const buttonEmoji = {
    fontSize: "32px",
    marginBottom: "8px",
    display: "block",
  };

  const buttonTitle = {
    fontSize: "20px",
    fontWeight: 700,
    display: "block",
    marginBottom: "4px",
  };

  const buttonSubtitle = {
    fontSize: "13px",
    opacity: 0.95,
  };

  const footerStyle = {
    padding: "16px 0",
    textAlign: "center",
    fontSize: "12px",
    color: "#cbd5f5",
    flexShrink: 0,
    borderTop: "1px solid #f1f5f9"
  };

  return (
    <div style={containerStyle}>
      <style>{globalStyles}</style>
      <div style={cardStyle} className="responsive-card">
        {/* HEADER */}
        <header style={headerStyle}>
          <div className="header-wrapper">
            <div className="header-icon" style={{ fontSize: "40px", marginBottom: "8px" }}>🍎🥦</div>
            <div className="header-texts">
              <h1 style={titleStyle}>
                Alfabeto della
                <br />
                Frutta e della Verdura
              </h1>
              <p style={subtitleStyle}>Mini app educativa per bambini e genitori</p>
            </div>
          </div>
        </header>

        {/* MAIN CONTENT */}
        <main style={mainStyle}>
          {/* HOME */}
          {activeSection === "home" && (
            <div style={homeWrapperStyle}>
              
              {/* Grid Container */}
              <div className="home-grid">
                <button
                  style={primaryButton}
                  onClick={() => setActiveSection("gioca")}
                >
                  <span style={buttonEmoji}>🎮</span>
                  <span style={buttonTitle}>Gioca e scopri</span>
                  <span style={buttonSubtitle}>Impara divertendoti</span>
                </button>

                <button
                  style={secondaryButton}
                  onClick={() => setActiveSection("libro")}
                >
                  <span style={buttonEmoji}>📖</span>
                  <span style={buttonTitle}>Ho già il libro</span>
                  <span style={buttonSubtitle}>Accedi ai contenuti extra</span>
                </button>

                <button
                  style={tertiaryButton}
                  onClick={() => setActiveSection("attivita")}
                >
                  <span style={buttonEmoji}>🎨</span>
                  <span style={buttonTitle}>Idee attività</span>
                  <span style={buttonSubtitle}>Suggerimenti creativi</span>
                </button>

                <button
                  style={quaternaryButton}
                  onClick={() => setActiveSection("bilingue")}
                >
                  <span style={buttonEmoji}>🌍</span>
                  <span style={buttonTitle}>Genio Bilingue AI</span>
                  <span style={buttonSubtitle}>Scrivi, gioca e impara le lingue</span>
                </button>
              </div>

              {/* VETRINA LIBRI */}
              <BooksShowcase />
            </div>
          )}

          {/* SEZIONE GIOCHI */}
          {activeSection === "gioca" && (
            <QuizSection onBack={() => setActiveSection("home")} />
          )}

          {/* SEZIONE LIBRO */}
          {activeSection === "libro" && (
            <BookSection onBack={() => setActiveSection("home")} />
          )}

          {/* SEZIONE IDEE ATTIVITÀ */}
          {activeSection === "attivita" && (
            <section style={{ display: "flex", flexDirection: "column", flex: 1 }}>
              <ActivityIdeas />
              <button style={{
                marginTop: "24px",
                padding: "12px 24px",
                borderRadius: "14px",
                border: "none",
                cursor: "pointer",
                fontWeight: 700,
                fontSize: "14px",
                color: "#64748b",
                background: "#f1f5f9",
                alignSelf: "center",
                minWidth: "200px"
              }} onClick={() => setActiveSection("home")}>
                ← Torna alla Home
              </button>
            </section>
          )}

          {/* SEZIONE GENIO BILINGUE */}
          {activeSection === "bilingue" && (
            <BilingualGame onBack={() => setActiveSection("home")} />
          )}
        </main>

        {/* FOOTER */}
        <footer style={footerStyle}>
          Mindful Nutrition PF © {new Date().getFullYear()}
        </footer>
      </div>
    </div>
  );
}

export default App;
