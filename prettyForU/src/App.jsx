import { useState, useEffect, useRef } from "react";
import Confetti from "react-confetti";
import "./App.css";

const questions = [
  {
    question: "So,can u tell me Why my pretty lady is gussa on me??",
    options: ["bcz,she doesn't love me", "i slept early :) ", "i dont't give her time", "she has to right to do gussa"],
    answer: "she has to right to do gussa",
  },
  {
    question: "NOW, tell me What does your anurag loves the most?",
    options: ["pretty", "pretty,smile", "pretty,gussa", "ALL"],
    answer: "ALL",
  },
  {
    question: "AND how much, Anurag's loves u pretty?",
    options: ["lovee", "loveee", "loveeee", "loves u :) infinity"],
    answer: "loves u :) infinity",
  },
];

export default function App() {
  const [currentQuestion, setCurrentQuestion] = useState(0);
  const [score, setScore] = useState(0);
  const [showResult, setShowResult] = useState(false);
  const [isPlaying, setIsPlaying] = useState(true);
  const audioRef = useRef(null);

  const handleAnswerClick = (option) => {
    if (option === questions[currentQuestion].answer) {
      setScore(score + 1);
    }

    if (currentQuestion + 1 < questions.length) {
      setCurrentQuestion(currentQuestion + 1);
    } else {
      setShowResult(true);
    }
  };

  useEffect(() => {
    if (audioRef.current) {
      if (isPlaying) {
        audioRef.current.play().catch((e) => console.log(e));
      } else {
        audioRef.current.pause();
      }
    }
  }, [isPlaying]);

  const toggleMusic = () => {
    setIsPlaying(!isPlaying);
  };

  return (
    <div className="app">
      <audio ref={audioRef} src="/your-song.mp3" loop autoPlay />
      {showResult && <Confetti numberOfPieces={200} recycle={false} />}
      
      <button className="music-toggle" onClick={toggleMusic}>
        {isPlaying ? "🔊 Playing" : "🔇 Muted"}
      </button>

      {!showResult ? (
        <div className="card fade-in">
          <h1 className="question">{questions[currentQuestion].question}</h1>
          <div className="options">
            {questions[currentQuestion].options.map((option) => (
              <button
                key={option}
                onClick={() => handleAnswerClick(option)}
                className="option-button"
              >
                {option}
              </button>
            ))}
          </div>
        </div>
      ) : (
        <div className="card fade-in">
          <h1 className="result-title">sorry na pretty,You're My Everything! 💖</h1>
          <p className="score-text">
            You scored {score} out of {questions.length}
          </p>
          <div className="love-letter">
            <h2>My Love Letter to You 💌</h2>
            <p>
              Every moment with you is magical. You are the smile to my face, the beat to my heart, and the joy to my soul. Thank you for being my best friend, my love, and my everything. I can't wait to create more beautiful memories with you. Forever yours!!!
              <br/>Congratulations Pretty, we completed 6 months together,making love and doing lovely quarrels.  ❤️
            </p>
          </div>
        </div>
      )}
    </div>
  );
}
//
//const http = require('http');

// const server = http.createServer((req, res) => {
//   res.writeHead(200, { 'Content-Type': 'text/plain' });
//   res.end('Hello, World!\n');
// });

// const port = 3000;
// server.listen(port, () => {
//   console.log(`Server running at http://localhost:${port}/`);
// });
// ```