import { useEffect, useState } from "react";
import confetti from "canvas-confetti";

export default function App() {
  const [step, setStep] = useState(1);
  const [answer, setAnswer] = useState("");
  const [message, setMessage] = useState("");
  const [countdown, setCountdown] = useState("");

  useEffect(() => {
    const timer = setInterval(() => {
      const christmas = new Date("2026-12-25T00:00:00");
      const now = new Date();

      const diff = christmas - now;

      if (diff <= 0) {
        setCountdown("🎄 Merry Christmas!");
        return;
      }

      const days = Math.floor(diff / (1000 * 60 * 60 * 24));
      const hours = Math.floor(
        (diff / (1000 * 60 * 60)) % 24
      );
      const minutes = Math.floor(
        (diff / (1000 * 60)) % 60
      );

      setCountdown(
        `${days} days ${hours} hrs ${minutes} mins`
      );
    }, 1000);

    return () => clearInterval(timer);
  }, []);

  const fireConfetti = () => {
    const duration = 5000;
    const animationEnd = Date.now() + duration;

    const interval = setInterval(() => {
      if (Date.now() > animationEnd) {
        clearInterval(interval);
        return;
      }

      confetti({
        particleCount: 6,
        spread: 100,
        origin: {
          x: Math.random(),
          y: Math.random() * 0.6,
        },
      });
    }, 150);
  };

  const validate = () => {
    const value = answer.trim().toLowerCase();

    if (step === 1 && value === "fridge") {
      setStep(2);
      setAnswer("");
      return;
    }

    if (step === 2 && (value === "bins") || (value === 'bin')) {
      setStep(3);
      setAnswer("");
      return;
    }

    if (step === 3 && answer === "Santa!") {
      setStep(4);

      setMessage(
        "📍 Collect your Secret Santa gift from inside the bar fridge near the bins."
      );

      fireConfetti();
      return;
    }

    alert("❌ Not quite. Try again.");
  };

  const Snowflake = ({ index }) => (
    <div
      style={{
        position: "fixed",
        top: "-10px",
        left: `${index * 5}%`,
        color: "white",
        fontSize: `${12 + (index % 5) * 4}px`,
        animation: `fall ${8 + (index % 5)}s linear infinite`,
        opacity: 0.8,
      }}
    >
      ❄
    </div>
  );

  return (
    <>
      <style>
        {`
          body {
            margin:0;
            font-family:Arial, sans-serif;
            overflow-x:hidden;
          }
            

          @keyframes fall {
            from {
              transform: translateY(-10px);
            }
            to {
              transform: translateY(110vh);
            }
          }
            <h2
  style={{
    color: "#fef08a",
    background: "#14532d",
    padding: "20px",
    borderRadius: "16px",
    fontSize: "1.5rem",
    fontWeight: "700",
  }}
>
  {message}
</h2>

          .card {
            background:white;
            border-radius:24px;
            padding:30px;
            width:90%;
            max-width:600px;
            box-shadow:0 20px 50px rgba(0,0,0,.2);
            text-align:center;
          }

          .button {
            background:#16a34a;
            color:white;
            border:none;
            padding:12px 20px;
            border-radius:8px;
            cursor:pointer;
            width:100%;
            font-size:16px;
          }

          .input {
            width:100%;
            padding:12px;
            border:1px solid #ddd;
            border-radius:8px;
            margin-bottom:16px;
            font-size:16px;
          }
        `}
      </style>

      {Array.from({ length: 20 }).map((_, i) => (
        <Snowflake key={i} index={i} />
      ))}

      <div
        style={{
          minHeight: "100vh",
          background:
            "linear-gradient(135deg,#b91c1c,#166534)",
          display: "flex",
          justifyContent: "center",
          alignItems: "center",
          padding: 20,
        }}
      >
        <div className="card">
          <h1>Solve the riddles</h1>
          <h1>🎅 Secret Santa 2026</h1>

          {step === 1 && (
            <>
              <h2>🧩 Riddle 1</h2>

              <p>
                I keep things cold all day long.
                Drinks and lunches don't stay warm.
                What am I ?
              </p>

              <input
                className="input"
                value={answer}
                onChange={(e) =>
                  setAnswer(e.target.value)
                }
              />

              <button
                className="button"
                onClick={validate}
              >
                Submit
              </button>
            </>
          )}

          {step === 2 && (
            <>
              <h2>🧩 Riddle 2</h2>

              <p>
                When rubbish is full,
                this is where it goes.
                What are they?
              </p>

              <input
                className="input"
                value={answer}
                onChange={(e) =>
                  setAnswer(e.target.value)
                }
              />

              <button
                className="button"
                onClick={validate}
              >
                Submit
              </button>
            </>
          )}

          {step === 3 && (
            <>
              <h2>🎁 Final Challenge</h2>

              <p>
                Enter the Secret Santa code.
              </p>

              <input
                className="input"
                value={answer}
                onChange={(e) =>
                  setAnswer(e.target.value)
                }
              />

              <button
                className="button"
                onClick={validate}
              >
                Unlock Gift
              </button>
            </>
          )}

          {step === 4 && (
            <>
              <h1>
                🎊 Congratulations! 🎊
              </h1>

              <p>
                Santa has approved your access.
              </p>

              <h2>{message}</h2>

              <h1>
                🎄 Merry Christmas!
              </h1>
              </>
          )}
        </div>
      </div>
    </>
  );
}