import { useState } from "react";

export default function App() {
  const [code, setCode] = useState("");
  const [result, setResult] = useState(null);
  const [showConfetti, setShowConfetti] = useState(false);

  const validCodes = {
    "SANTA!": {
      title: "🎉 Congratulations!",
      message: "You cracked the Secret Santa challenge!",
      prize: "📍 Collect your prize from: inside the bar fridge near the bins."
    }
  };

  const unlockGift = () => {
    const entry = validCodes[code.trim().toUpperCase()];

    if (entry) {
      setResult(entry);
      setShowConfetti(true);

      setTimeout(() => {
        setShowConfetti(false);
      }, 6000);
    } else {
      setResult({
        title: "❌ Incorrect Code",
        message: "Santa says try again.",
        prize: "Look more carefully at the clues on the package."
      });
    }
  };

  return (
    <div
      style={{
        minHeight: "100vh",
        background: "linear-gradient(135deg,#b91c1c,#166534)",
        display: "flex",
        justifyContent: "center",
        alignItems: "center",
        padding: 20,
      }}
    >
      <div
        style={{
          background: "white",
          borderRadius: 20,
          padding: 30,
          textAlign: "center",
          maxWidth: 450,
          width: "100%",
        }}
      >
        <h1>🎅 Secret Santa Vault</h1>

        <p>
          Enter the secret code from the clues.
        </p>

        {showConfetti && (
          <h2 style={{ color: "green" }}>
            🎊 🎉 🎊 🎉 🎊
          </h2>
        )}

        <input
          value={code}
          onChange={(e) => setCode(e.target.value)}
          placeholder="Enter Secret Code"
          style={{
            width: "100%",
            padding: 10,
            marginTop: 10,
          }}
        />

        <button
          onClick={unlockGift}
          style={{
            marginTop: 10,
            padding: 12,
            width: "100%",
            cursor: "pointer",
          }}
        >
          Unlock Prize
        </button>

        {result && (
          <div style={{ marginTop: 20 }}>
            <h2>{result.title}</h2>
            <p>{result.message}</p>
            <strong>{result.prize}</strong>
          </div>
        )}
      </div>
    </div>
  );
}