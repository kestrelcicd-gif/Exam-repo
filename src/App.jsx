import React, { useState, useEffect } from "react";
import bgImage from "./assets/images.png";

export default function GuessGame() {
  const [target, setTarget] = useState(() => Math.floor(Math.random() * 100) + 1);
  const [guess, setGuess] = useState("");
  const [feedback, setFeedback] = useState("");
  const [won, setWon] = useState(false);

  useEffect(() => {
    console.log("Secret Number:", target);
  }, [target]);

  function handleGuess(e) {
    e.preventDefault();
    if (won || !guess) return;

    const value = Number(guess);
    console.log("User Guess:", value);

    if (value < target) {
      setFeedback("Guess higher");
    } else if (value > target) {
      setFeedback("Guess lower");
    } else {
      setFeedback(`${target} is the Correct Guess`);
      setWon(true);
    }

    setGuess("");
  }

  function resetGame() {
    setTarget(Math.floor(Math.random() * 100) + 1);
    setGuess("");
    setFeedback("");
    setWon(false);
  }

  return (
    <div style={styles.page}>
      <div style={styles.window}>
        <div style={styles.titleBar}>Guess Game</div>
        <p style={styles.subtitle}>Random number generator (1–100)</p>

        <form onSubmit={handleGuess} style={styles.form}>
          <input
            type="number"
            placeholder="Enter your guess"
            min="1"
            max="100"
            value={guess}
            onChange={(e) => setGuess(e.target.value)}
            disabled={won}
            style={styles.input}
            required
          />

          <button type="submit" disabled={won} style={styles.button}>
            Submit Guess
          </button>

          {won && (
            <button type="button" onClick={resetGame} style={styles.button}>
              Play Again
            </button>
          )}
        </form>

        {feedback && <p style={styles.hintText}>{feedback}</p>}
      </div>
    </div>
  );
}

const styles = {
  page: {
    fontFamily: '"MS Sans Serif", Geneva, Tahoma, sans-serif',
    backgroundImage: `url(${bgImage})`,
    backgroundSize: "cover",
    backgroundPosition: "center",
    backgroundRepeat: "no-repeat",
    backgroundColor: "#55aaaa",
    minHeight: "100vh",
    display: "flex",
    justifyContent: "center",
    alignItems: "center",
    padding: "20px",
  },
  window: {
    display: "flex",
    flexDirection: "column",
    backgroundColor: "#c0c0c0",
    padding: "20px",
    borderTop: "2px solid #ffffff",
    borderLeft: "2px solid #ffffff",
    borderRight: "2px solid #808080",
    borderBottom: "2px solid #808080",
    width: "320px",
    gap: "15px",
  },
  titleBar: {
    fontSize: "14px",
    fontWeight: "bold",
    color: "#ffffff",
    backgroundColor: "#000080",
    padding: "4px 8px",
    letterSpacing: "0.5px",
  },
  subtitle: {
    fontSize: "13px",
    color: "#000000",
    textAlign: "center",
    margin: 0,
  },
  form: {
    display: "flex",
    flexDirection: "column",
    gap: "12px",
  },
  input: {
    width: "100%",
    padding: "6px",
    fontSize: "16px",
    fontFamily: "monospace",
    fontWeight: "bold",
    color: "#000000",
    backgroundColor: "#ffffff",
    borderTop: "2px solid #808080",
    borderLeft: "2px solid #808080",
    borderRight: "2px solid #ffffff",
    borderBottom: "2px solid #ffffff",
    outline: "none",
    textAlign: "right",
  },
  button: {
    width: "100%",
    padding: "8px",
    fontSize: "14px",
    fontWeight: "bold",
    color: "#000000",
    backgroundColor: "#c0c0c0",
    borderTop: "2px solid #ffffff",
    borderLeft: "2px solid #ffffff",
    borderRight: "2px solid #808080",
    borderBottom: "2px solid #808080",
    cursor: "pointer",
  },
  hintText: {
    fontSize: "13px",
    fontFamily: "monospace",
    color: "#ff0000",
    textAlign: "center",
    padding: "4px",
    border: "1px dashed #808080",
    backgroundColor: "#d9d9d9",
    margin: 0,
  },
};
