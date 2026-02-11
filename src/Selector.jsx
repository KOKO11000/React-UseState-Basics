import React, { useState } from "react";

export default function Selector() {
  const [mood, setMood] = useState("neutral");
  const [history, setHistory] = useState([]);
  const [amount, setAmount] = useState({
    happy: 0,
    sad: 0,
    angry: 0,
  });

  const obj = {
    neutral: "Neutral 😐",
    happy: " Happy 😊",
    sad: " Sad 😔 ",
    angry: " Angry 😡 ",
  };

  return (
    <div className="w-full font-bold text-4xl ">
      <div>Your Mood :{obj[mood]} </div>

      <br />
      <div className="flex  justify-evenly">
        <button
          className=""
          onClick={() => {
            setMood("happy");
            setHistory((h) => [...h, obj["happy"]]);
            setAmount((a) => ({
              ...a,
              happy: a.happy + 1,
            }));
          }}
        >
          Happy
        </button>
        <button
          className=""
          onClick={() => {
            setMood("sad");
            setHistory((h) => [...h, obj["sad"]]);
            setAmount((a) => ({
              ...a,
              sad: a.sad + 1,
            }));
          }}
        >
          Sad
        </button>
        <button
          className=""
          onClick={() => {
            setMood("angry");
            setHistory((h) => [...h, obj["angry"]]);
            setAmount((a) => ({
              ...a,
              angry: a.angry + 1,
            }));
          }}
        >
          Angry
        </button>
      </div>
      <div>
        <p>Happy: {amount.happy}</p>
        <p>Sad: {amount.sad}</p>
        <p>Angry: {amount.angry}</p>
      </div>

      <br />

      <div>
        <h3>History:</h3>
        {history.map((item, index) => (
          <div key={index}>{item}</div>
        ))}
      </div>
    </div>
  );
}
