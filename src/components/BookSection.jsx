import React, { useState } from "react";
import { BOOKS } from "../booksData";

function BookSection({ onBack }) {
  const [selectedBook, setSelectedBook] = useState("frutta");
  const [bookCode, setBookCode] = useState("");
  const [unlockMessage, setUnlockMessage] = useState("");
  const [unlockStatus, setUnlockStatus] = useState(null);

  // Styles specific to BookSection
  const sectionBookBox = {
    flex: 1,
    borderRadius: "24px",
    borderWidth: "2px",
    borderStyle: "solid",
    padding: "32px",
    display: "flex",
    flexDirection: "column",
    alignItems: "center", // Center content
    textAlign: "center",
    background: "#eff6ff",
    borderColor: "#bfdbfe",
  };

  const sectionTitleBook = {
    fontSize: "24px",
    fontWeight: 700,
    color: "#1d4ed8",
    marginBottom: "16px",
    textAlign: "center",
  };

  const sectionText = {
    fontSize: "16px",
    color: "#475569",
    lineHeight: 1.6,
    textAlign: "center",
  };

  const formLabelStyle = {
    display: "block",
    textAlign: "left",
    fontSize: "14px",
    fontWeight: "700",
    color: "#1e40af",
    marginBottom: "8px",
    marginLeft: "4px",
    marginTop: "20px",
  };

  const formInputStyle = {
    width: "100%",
    padding: "16px",
    borderRadius: "16px",
    border: "2px solid #dbeafe",
    background: "#ffffff",
    fontSize: "16px",
    outline: "none",
    color: "#334155",
    transition: "all 0.3s cubic-bezier(0.4, 0, 0.2, 1)",
  };

  const unlockButtonStyle = {
    width: "100%",
    padding: "18px",
    borderRadius: "16px",
    border: "none",
    fontSize: "18px",
    fontWeight: "700",
    cursor: "pointer",
    background: "#3b82f6",
    color: "#ffffff",
    boxShadow: "0 4px 12px rgba(59, 130, 246, 0.3)",
    marginTop: "32px",
    transition: "all 0.3s ease",
  };

  const amazonLinkButtonStyle = {
    display: "inline-block",
    marginTop: "16px",
    padding: "12px 24px",
    borderRadius: "12px",
    background: "#ffffff",
    border: "2px solid #16a34a", // Green border matching success theme
    color: "#166534",
    textDecoration: "none",
    fontSize: "15px",
    fontWeight: "700",
    cursor: "pointer",
    boxShadow: "0 2px 4px rgba(0,0,0,0.05)",
    transition: "transform 0.2s",
  };

  const feedbackBoxStyle = {
    width: "100%",
    padding: "20px",
    borderRadius: "16px",
    marginTop: "8px",
    marginBottom: "16px",
    fontWeight: "600",
    fontSize: "16px",
    lineHeight: 1.5,
    textAlign: "center",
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

  const handleUnlock = () => {
    // Reset status first
    setUnlockStatus(null);
    setUnlockMessage("");

    // Simple validation
    if (!bookCode || bookCode.trim().length < 5) {
      // Small timeout to allow state clear before error shake re-trigger
      setTimeout(() => {
        setUnlockStatus("error");
        setUnlockMessage("Per favore inserisci un codice valido (almeno 5 caratteri).");
      }, 50);
      return;
    }

    // Success Simulation
    setTimeout(() => {
      setUnlockStatus("success");
      
      const currentBook = BOOKS.find(b => b.id === selectedBook);
      const bookNameDisplay = currentBook ? currentBook.title : "il tuo libro";

      setUnlockMessage(`Codice accettato! 🎉 Presto qui vedrai i contenuti extra per ${bookNameDisplay}.`);
    }, 50);
  };

  // Helper to get current book object for rendering the link
  const currentBookObj = BOOKS.find(b => b.id === selectedBook);

  return (
    <section style={{ display: "flex", flexDirection: "column", flex: 1 }}>
      <div style={sectionBookBox}>
        {/* Wrapper to limit width on desktop */}
        <div className="content-limiter">
          <h2 style={sectionTitleBook}>Area Libro</h2>
          
          <p style={{...sectionText, marginBottom: "16px"}}>
            Se hai il libro a casa, seleziona quale possiedi e inserisci il codice che trovi all’interno per sbloccare contenuti extra.
          </p>

          <label style={formLabelStyle}>Quale libro possiedi?</label>
          <select 
            className="book-select"
            style={formInputStyle} 
            value={selectedBook} 
            onChange={(e) => setSelectedBook(e.target.value)}
          >
            {BOOKS.map(book => (
              <option key={book.id} value={book.id}>{book.title}</option>
            ))}
          </select>

          <label style={formLabelStyle}>Inserisci il codice segreto</label>
          <input 
            type="text" 
            className="book-input"
            style={formInputStyle}
            placeholder="Es. FRUTTA-XYZ123"
            value={bookCode}
            onChange={(e) => setBookCode(e.target.value.toUpperCase())}
          />

          <button style={unlockButtonStyle} onClick={handleUnlock}>
            Sblocca contenuti
          </button>

          {unlockMessage && (
            <div 
              key={unlockStatus + unlockMessage} // Force re-render for animation restart
              style={{
                ...feedbackBoxStyle,
                marginTop: "32px",
                background: unlockStatus === "success" ? "#dcfce7" : "#fee2e2",
                color: unlockStatus === "success" ? "#166534" : "#991b1b",
                animation: unlockStatus === "success" 
                  ? "fadeIn 0.5s ease-out forwards" 
                  : "shake 0.4s cubic-bezier(0.36, 0.07, 0.19, 0.97) both",
                display: "flex",
                flexDirection: "column",
                alignItems: "center"
            }}>
              <span>{unlockMessage}</span>
              
              {unlockStatus === "success" && currentBookObj && (
                <a 
                  href={currentBookObj.amazonUrl} 
                  target="_blank" 
                  rel="noopener noreferrer"
                  style={amazonLinkButtonStyle}
                >
                  Apri su Amazon ↗
                </a>
              )}
            </div>
          )}
        </div>

      </div>
      <button style={backButton} onClick={onBack}>
        ← Torna alla Home
      </button>
    </section>
  );
}

export default BookSection;