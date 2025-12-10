import React from "react";
import "./heart.css";

export default function HeartTextAnimation() {
  const words = new Array(120).fill("I love you");

  return (
    <div className="heart-container">
      {words.map((word, i) => (
        <span
          key={i}
          className="love_word"
          style={{
            "--i": i,
          }}
        >
          {word}
        </span>
      ))}
    </div>
  );
}
