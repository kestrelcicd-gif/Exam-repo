import React, { useState, useEffect } from "react";

export default function CounterChecker() {
  const [count, setCount] = useState(0);

  useEffect(() => {
    console.log("Current Count:", count);
  }, [count]);

  function increment() {
    setCount((prev) => prev + 1);
  }

  function decrement() {
    setCount((prev) => (prev > 0 ? prev - 1 : 0));
  }

  function reset() {
    setCount(0);
  }

  return (
    <div style={styles.page}>
      <div style={styles.card}>
        <h1 style={styles.heading}>Counter Checker</h1>

        <div style={styles.display}>{count}</div>

        <div style={styles.controls}>
          <button type="button" onClick={decrement} style={styles.btn}>
            -
          </button>

          <button type="button" onClick={reset} style={styles.resetBtn}>
            Reset
          </button>

          <button type="button" onClick={increment} style={styles.btn}>
            +
          </button>
        </div>
      </div>
    </div>
  );
}

const styles = {
  page: {
    minHeight: "100vh",
    display: "flex",
    justifyContent: "center",
    alignItems: "center",
    backgroundColor: "#f4f6f8",
    fontFamily: "system-ui, -apple-system, sans-serif",
  },
  card: {
    backgroundColor: "#ffffff",
    padding: "28px 32px",
    borderRadius: "12px",
    boxShadow: "0 4px 16px rgba(0, 0, 0, 0.08)",
    textAlign: "center",
    width: "280px",
  },
  heading: {
    fontSize: "20px",
    margin: "0 0 18px 0",
    color: "#1f2937",
  },
  display: {
    fontSize: "48px",
    fontWeight: "700",
    color: "#111827",
    marginBottom: "22px",
  },
  controls: {
    display: "flex",
    gap: "10px",
    justifyContent: "center",
  },
  btn: {
    flex: 1,
    padding: "10px 0",
    fontSize: "20px",
    fontWeight: "600",
    backgroundColor: "#2563eb",
    color: "#ffffff",
    border: "none",
    borderRadius: "8px",
    cursor: "pointer",
  },
  resetBtn: {
    flex: 1.4,
    padding: "10px 0",
    fontSize: "15px",
    fontWeight: "600",
    backgroundColor: "#e5e7eb",
    color: "#374151",
    border: "none",
    borderRadius: "8px",
    cursor: "pointer",
  },
};
