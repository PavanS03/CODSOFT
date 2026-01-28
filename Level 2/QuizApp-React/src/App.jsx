import { useState } from "react";
import "./App.css";

function App() {
  const questions = [
    {
      question: "What does HTML stand for?",
      options: [
        "Hyper Text Markup Language",
        "High Text Machine Language",
        "Hyperlinks Text Mark Language",
        "None of these"
      ],
      answer: 0
    },
    {
      question: "Which language is used for styling?",
      options: ["HTML", "Python", "CSS", "Java"],
      answer: 2
    },
    {
      question: "Which library is mainly used for UI?",
      options: ["React", "Node", "MongoDB", "PHP"],
      answer: 0
    }
  ];

  const [currentQuestion, setCurrentQuestion] = useState(0);
  const [score, setScore] = useState(0);
  const [showResult, setShowResult] = useState(false);

  const handleAnswer = (selectedIndex) => {
    if (selectedIndex === questions[currentQuestion].answer) {
      setScore(score + 1);
    }

    const nextQuestion = currentQuestion + 1;
    if (nextQuestion < questions.length) {
      setCurrentQuestion(nextQuestion);
    } else {
      setShowResult(true);
    }
  };

  return (
    <div className="app">
      <div className="quiz-box">
        {showResult ? (
          <h2>
            Your Score: {score} / {questions.length}
          </h2>
        ) : (
          <>
            <h2>{questions[currentQuestion].question}</h2>

            {questions[currentQuestion].options.map((option, index) => (
              <button
                key={index}
                onClick={() => handleAnswer(index)}
              >
                {option}
              </button>
            ))}
          </>
        )}
      </div>
    </div>
  );
}

export default App;
