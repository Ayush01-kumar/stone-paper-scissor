import { useState, useEffect } from "react";
import "./App.css";

const App = () => {
  const [userChoice, setUserChoice] = useState(null);
  const [computerChoice, setComputerChoice] = useState(null);
  const [result, setResult] = useState("Choose your weapon!");
  const [scores, setScores] = useState({ user: 0, computer: 0 });
  const [animate, setAnimate] = useState(false);

  const choices = [
    { name: "Rock", emoji: "🪨" },
    { name: "Paper", emoji: "📜" },
    { name: "Scissor", emoji: "✂️" },
  ];

  const playRound = (userMove) => {
    const randomIndex = Math.floor(Math.random() * 3);
    const computerMove = choices[randomIndex];

    setUserChoice(userMove);
    setComputerChoice(computerMove);
    setAnimate(true);

    // Determine winner
    if (userMove.name === computerMove.name) {
      setResult("It's a Draw! 🤝");
    } else if (
      (userMove.name === "Rock" && computerMove.name === "Scissor") ||
      (userMove.name === "Paper" && computerMove.name === "Rock") ||
      (userMove.name === "Scissor" && computerMove.name === "Paper")
    ) {
      setResult("You Win! 🎉");
      setScores((prev) => ({ ...prev, user: prev.user + 1 }));
    } else {
      setResult("Computer Wins! 🤖");
      setScores((prev) => ({ ...prev, computer: prev.computer + 1 }));
    }

    setTimeout(() => setAnimate(false), 400);
  };

  const getResultClass = () => {
    if (result.includes("Win")) return "result-win";
    if (result.includes("Draw")) return "result-draw";
    if (result.includes("Computer")) return "result-loss";
    return "";
  };

  const resetGame = () => {
    setUserChoice(null);
    setComputerChoice(null);
    setResult("Choose your weapon!");
    setScores({ user: 0, computer: 0 });
  };

  return (
    <div className="game-container">
      <h1>Battle Arena</h1>

      <div className="scoreboard">
        <div className="score-item">
          <span className="score-label">You</span>
          <span className="score-value">{scores.user}</span>
        </div>
        <div className="score-item">
          <span className="score-label">CPU</span>
          <span className="score-value">{scores.computer}</span>
        </div>
      </div>

      <div className="display-area">
        <div className="choice-display">
          <span className="score-label">User</span>
          <span className={`emoji-large ${animate ? "pop-animation" : ""}`}>
            {userChoice ? userChoice.emoji : "❓"}
          </span>
        </div>
        
        <div className="vs">VS</div>

        <div className="choice-display">
          <span className="score-label">Bot</span>
          <span className={`emoji-large ${animate ? "pop-animation" : ""}`}>
            {computerChoice ? computerChoice.emoji : "❓"}
          </span>
        </div>
      </div>

      <div className={`result-message ${getResultClass()}`}>
        {result}
      </div>

      <div className="controls">
        {choices.map((choice) => (
          <button
            key={choice.name}
            className="choice-btn"
            onClick={() => playRound(choice)}
            aria-label={choice.name}
          >
            {choice.emoji}
          </button>
        ))}
      </div>

      <button className="reset-btn" onClick={resetGame}>
        Reset Game
      </button>
    </div>
  );
};

export default App;
