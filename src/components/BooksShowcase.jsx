import React from "react";
import { BOOKS } from "../booksData";

function BooksShowcase() {
  const containerStyle = {
    marginTop: "40px",
    paddingTop: "32px",
    borderTop: "2px dashed #e2e8f0",
    width: "100%",
  };

  const titleStyle = {
    fontSize: "20px",
    fontWeight: "800",
    color: "#334155",
    marginBottom: "8px",
    textAlign: "center",
  };

  const subtitleStyle = {
    fontSize: "14px",
    color: "#64748b",
    marginBottom: "24px",
    textAlign: "center",
    lineHeight: 1.4,
  };

  const cardStyle = {
    background: "#f8fafc",
    borderRadius: "20px",
    padding: "24px",
    border: "1px solid #f1f5f9",
    boxShadow: "0 4px 6px rgba(0,0,0,0.03)",
    display: "flex",
    flexDirection: "column",
    alignItems: "center",
    textAlign: "center",
    justifyContent: "space-between", // Ensures button is at bottom if heights differ
    height: "100%", // For grid height matching
  };

  const cardEmoji = {
    fontSize: "48px",
    marginBottom: "12px",
  };

  const cardTitle = {
    fontSize: "16px",
    fontWeight: "700",
    color: "#1e293b",
    marginBottom: "8px",
  };

  const cardDesc = {
    fontSize: "13px",
    color: "#475569",
    marginBottom: "16px",
    lineHeight: 1.5,
    flex: 1, // Pushes button down
  };

  const buttonStyle = {
    background: "#ffffff",
    border: "2px solid #cbd5e1",
    color: "#475569",
    padding: "10px 20px",
    borderRadius: "12px",
    fontSize: "13px",
    fontWeight: "600",
    textDecoration: "none",
    display: "inline-block",
    transition: "all 0.2s",
    cursor: "pointer",
    marginTop: "auto"
  };

  return (
    <div style={containerStyle}>
      <h3 style={titleStyle}>Scopri i libri 📚</h3>
      <p style={subtitleStyle}>Libri illustrati per imparare frutta e verdura giocando</p>

      {/* books-grid class defined in App.jsx global styles handles responsive grid */}
      <div className="books-grid">
        {BOOKS.map((book) => (
          <div key={book.id} style={cardStyle}>
            <div style={cardEmoji}>{book.emoji}</div>
            <h4 style={cardTitle}>{book.title}</h4>
            <p style={cardDesc}>{book.description}</p>
            <a 
              href={book.amazonUrl} 
              target="_blank" 
              rel="noopener noreferrer" 
              style={buttonStyle}
            >
              Apri su Amazon ↗
            </a>
          </div>
        ))}
      </div>
    </div>
  );
}

export default BooksShowcase;