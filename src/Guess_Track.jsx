import React, { useState } from "react";

export default function Guess_Track() {
  const data = [
    { clues: ["I build user interfaces", "I use React & Tailwind"], answer: "Front-End" },
    { clues: ["I handle databases & APIs", "I use Node.js & Express"], answer: "Back-End" },
    { clues: ["I train models", "I use Python & TensorFlow"], answer: "Artificial Intelligence" },
  ];

  const [currentIndex, setCurrentIndex] = useState(0);
  const [shownClues, setShownClues] = useState(0);
  const [showAnswer, setShowAnswer] = useState(false);

  const currentQuestion = data[currentIndex];

  const handleNextClue = () => {
    if (shownClues < currentQuestion.clues.length) {
      setShownClues(shownClues + 1);
    }
  };

  const handleShowAnswer = () => {
    setShowAnswer(true);
  };

  const handleNext = () => {
    if (currentIndex < data.length - 1) {
      setCurrentIndex(currentIndex + 1);
      setShownClues(0);
      setShowAnswer(false);
    } else {
      alert("You finished all tracks!");
    }
  };

  return (
    <div className="grid grid-cols-2 h-screen bg-white text-[#800000] font-sans relative">

      <img
        src="/logo.png"
        alt="Logo"
        className="absolute top-4 left-4 w-16 h-16"
      />


      <div className="flex flex-col justify-between border-r-4 border-[#800000] p-6">
        <div className="flex flex-col gap-4 flex-grow justify-center">
          {currentQuestion.clues.slice(0, shownClues).map((clue, index) => (
            <div
              key={index}
              className="border-2 border-[#800000] rounded-xl px-4 py-3 text-center bg-[#800000] text-white text-xl shadow-md"
            >
              {clue}
            </div>
          ))}
        </div>


        <div className="flex justify-center">
          <button
            onClick={handleNextClue}
            className="w-48 px-6 py-3 bg-[#800000] text-white font-bold rounded-xl shadow-md hover:bg-white hover:text-[#800000] border-2 border-[#800000] transition"
          >
            Show next clue
          </button>
        </div>
      </div>


      <div className="flex flex-col justify-between items-center p-6 relative">

        <button
          onClick={handleNext}
          className="absolute top-6 right-6 px-6 py-2 bg-[#800000] text-white font-bold rounded-xl shadow-md hover:bg-white hover:text-[#800000] border-2 border-[#800000] transition"
        >
          Next ➡
        </button>


        <div className="flex-grow flex items-center justify-center">
          {showAnswer ? (
            <div className="px-12 py-6 bg-[#800000] text-white text-6xl rounded-2xl shadow-lg">
              {currentQuestion.answer}
            </div>
          ) : (
            <div className="text-[14rem] font-extrabold">?</div>
          )}
        </div>


        <div className="flex justify-center w-full">
          <button
            onClick={handleShowAnswer}
            className="w-48 px-6 py-3 bg-[#800000] text-white font-bold rounded-xl shadow-md hover:bg-white hover:text-[#800000] border-2 border-[#800000] transition"
          >
            Show Answer
          </button>
        </div>
      </div>
    </div>
  );
}
