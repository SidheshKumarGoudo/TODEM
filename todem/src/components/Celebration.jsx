import { useEffect, useState } from "react";

const CORRECT = [
  "Amazing! 🌟",
  "Super Star! ⭐",
  "Brilliant! 🎉",
  "Wow! 🚀",
  "Perfect! 🏆",
  "Great Job! 💫",
  "You Rock! 🎸"
];

const WRONG = [
  "Oops! Try again! 💪",
  "Almost there! 🌈",
  "Keep going! ❤️",
  "You've got this! 🌟",
  "Nice try! 🤗"
];

export default function Celebration({ type, onDone }) {
  const [visible, setVisible] = useState(true);

  const msg =
    type === "correct"
      ? CORRECT[Math.floor(Math.random() * CORRECT.length)]
      : WRONG[Math.floor(Math.random() * WRONG.length)];

  useEffect(() => {
    const t = setTimeout(() => {
      setVisible(false);

      // safe call
      if (onDone) {
        setTimeout(onDone, 300);
      }
    }, 2000);

    return () => clearTimeout(t);
  }, [onDone]);

  if (!visible) return null;

  return (
    <div
      style={{
        position: "fixed",
        inset: 0,
        zIndex: 999999, // 🔥 highest layer
        display: "flex",
        alignItems: "center",
        justifyContent: "center",
        background: "rgba(0,0,0,0.4)", // 🔥 dim background
        backdropFilter: "blur(6px)",   // 🔥 blur effect
        WebkitBackdropFilter: "blur(6px)", // Safari support
        pointerEvents: "all" // 🔥 block clicks behind
      }}
    >
      <div
        style={{
          background: "#ffffff",
          padding: "40px 60px",
          borderRadius: "30px",
          textAlign: "center",
          boxShadow: "0 20px 60px rgba(0,0,0,0.3)",
          zIndex: 1000000,
          animation: "pop 0.3s ease"
        }}
      >
        <h1 style={{ fontSize: "60px", marginBottom: "10px" }}>
          {type === "correct" ? "🎉" : "💙"}
        </h1>

        <h2
          style={{
            fontSize: "24px",
            fontWeight: "bold",
            color: type === "correct" ? "#059669" : "#DC2626"
          }}
        >
          {msg}
        </h2>
      </div>

      {/* animation */}
      <style>
        {`
          @keyframes pop {
            from {
              transform: scale(0.5);
              opacity: 0;
            }
            to {
              transform: scale(1);
              opacity: 1;
            }
          }
        `}
      </style>
    </div>
  );
}