import { useState } from "react";
import "./style.css";

// const questions = [
//   {
//     question: "What is the capital of France?",
//     options: ["Paris", "Berlin", "Madrid", "Rome"],
//     correctAnswer: "Paris",
//   },
//   {
//     question: "Which planet is known as the Red Planet?",
//     options: ["Mars", "Venus", "Jupiter", "Saturn"],
//     correctAnswer: "Mars",
//   },
//   {
//     question: 'Who wrote "Romeo and Juliet"?',
//     options: [
//       "Charles Dickens",
//       "Jane Austen",
//       "William Shakespeare",
//       "Mark Twain",
//     ],
//     correctAnswer: "William Shakespeare",
//   },
//   {
//     question: "What is the largest mammal?",
//     options: ["Elephant", "Whale Shark", "Blue Whale", "Giraffe"],
//     correctAnswer: "Blue Whale",
//   },
//   {
//     question: "In which year did the Titanic sink?",
//     options: ["1905", "1912", "1920", "1931"],
//     correctAnswer: "1912",
//   },
//   {
//     question: "What is the currency of Japan?",
//     options: ["Yen", "Won", "Ringgit", "Baht"],
//     correctAnswer: "Yen",
//   },
//   {
//     question: "Which programming language is also a gem?",
//     options: ["Ruby", "Python", "Java", "C++"],
//     correctAnswer: "Ruby",
//   },
//   {
//     question: "What is the largest ocean on Earth?",
//     options: [
//       "Atlantic Ocean",
//       "Indian Ocean",
//       "Southern Ocean",
//       "Pacific Ocean",
//     ],
//     correctAnswer: "Pacific Ocean",
//   },
//   {
//     question: "Who painted the Mona Lisa?",
//     options: [
//       "Pablo Picasso",
//       "Vincent van Gogh",
//       "Leonardo da Vinci",
//       "Claude Monet",
//     ],
//     correctAnswer: "Leonardo da Vinci",
//   },
//   {
//     question: "What is the capital of Australia?",
//     options: ["Sydney", "Melbourne", "Canberra", "Perth"],
//     correctAnswer: "Canberra",
//   },
// ];

// function Quiz() {
//   const [currentQuestion, setCurrentQuestion] = useState(0);
//   const [score, setScore] = useState(0);
//   const [selectedOptions, setSelectedOptions] = useState(
//     new Array(questions.length).fill(null),
//   );
//   const [showResult, setShowResult] = useState(false);

//   function handleNextQuestion() {
//     if (
//       selectedOptions[currentQuestion] ===
//       questions[currentQuestion]?.correctAnswer
//     ) {
//       setScore(score + 1);
//     }
//     if (currentQuestion < questions.length - 1) {
//       setCurrentQuestion(currentQuestion + 1);
//     } else {
//       setShowResult(true);
//     }
//   }

//   function handlePrevQuestion() {
//     if (currentQuestion > 0) {
//       setCurrentQuestion(currentQuestion - 1);
//     }
//   }

//   function handleRestartQuiz() {
//     setCurrentQuestion(0);
//     setScore(0);
//     setSelectedOptions(new Array(questions.length).fill(null));
//     setShowResult(false);
//   }

//   function handleSelectedOption(option) {
//     // const updatedSelectedOptions = [...selectedOptions];
//     // updatedSelectedOptions[currentQuestion] = option;
//     // setSelectedOptions(updatedSelectedOptions);

//     const isCorrect = option === questions[currentQuestion].correctAnswer;
//     if (isCorrect) {
//       setScore(score + 1);
//     }
//     setSelectedOptions((prev) => {
//       const newSelected = [...prev];
//       newSelected[currentQuestion] = option;
//       return newSelected;
//     });
//     setCurrentQuestion(currentQuestion + 1);
//   }

//   return (
//     <div className="quiz">
//       <h1>Quiz App</h1>
//       {!showResult ? (
//         <div className="question-wrapper">
//           <h2>Question {currentQuestion + 1}</h2>
//           <p>{questions[currentQuestion]?.question}</p>
//           <div className="options">
//             {questions[currentQuestion]?.options.map((option, index) => (
//               <button
//                 key={index}
//                 onClick={() => handleSelectedOption(option)}
//                 className={`option ${
//                   selectedOptions[currentQuestion] === option ? "selected" : ""
//                 }`}
//               >
//                 {option}
//               </button>
//             ))}
//             <div className="button-container">
//               <button
//                 className="prev-button"
//                 disabled={currentQuestion === 0}
//                 onClick={handlePrevQuestion}
//               >
//                 Previous
//               </button>
//               <button className="next-button" onClick={handleNextQuestion}>
//                 {currentQuestion < questions.length - 1 ? "Next" : "Finish"}
//               </button>
//             </div>
//           </div>
//         </div>
//       ) : (
//         <div className="result-section">
//           <h3>Quiz Completed</h3>
//           <p>
//             Your Score: {score} out of {questions.length}
//           </p>
//           <button className="restart-button" onClick={handleRestartQuiz}>
//             Restart Quiz
//           </button>
//         </div>
//       )}
//     </div>
//   );
// }

function shuffleArray(items) {
  const copy = [...items];
  for (let i = copy.length - 1; i > 0; i -= 1) {
    const randomIndex = Math.floor(Math.random() * (i + 1));
    [copy[i], copy[randomIndex]] = [copy[randomIndex], copy[i]];
  }
  return copy;
}

function formatQuestion(apiQuestion) {
  const correctAnswer = decodeURIComponent(apiQuestion.correct_answer);
  const incorrectAnswers = apiQuestion.incorrect_answers.map((answer) =>
    decodeURIComponent(answer),
  );

  return {
    category: decodeURIComponent(apiQuestion.category),
    questionText: decodeURIComponent(apiQuestion.question),
    correctAnswer: correctAnswer,
    // Shuffle ONCE here, so the correct answer is not always in the same spot
    options: shuffleArray([...incorrectAnswers, correctAnswer]),
  };
}

function Quiz() {
  const [questions, setQuestions] = useState([]);
  const [currentIndex, setCurrentIndex] = useState(0);
  const [selectedAnswers, setSelectedAnswers] = useState({});
  const [isLoading, setIsLoading] = useState(true);
  const [errorMessage, setErrorMessage] = useState("");
  const [isFinished, setIsFinished] = useState(false);

  async function loadQuestions() {
    try {
      setIsLoading(true);
      setErrorMessage("");
      setIsFinished(false);
      setCurrentIndex(0);
      setSelectedAnswers({});

      const response = await fetch(QUIZ_API_URL);

      if (!response.ok) {
        throw new Error(
          `Could not load questions (error ${response.status}). Please wait a few seconds and try again.`,
        );
      }

      const data = await response.json();

      if (
        data.response_code !== 0 ||
        !Array.isArray(data.results) ||
        data.results.length === 0
      ) {
        throw new Error("No questions available. Please try again.");
      }

      setQuestions(data.results.map(formatQuestion));

      // Reset all quiz state for a fresh run. or the one above
      //   setQuestions(preparedQuestions);
      //   setCurrentIndex(0);
      //   setSelectedAnswers({});
      //   setIsFinished(false);
    } catch (error) {
      console.error(error);
      setErrorMessage(error.message); // store the message so we can show it on screen
    } finally {
      setIsLoading(false);
    }
  }

  useEffect(() => {
    loadQuestions();
  }, []);

  const currentQuestion = questions[currentIndex];
  const selectedAnswer = selectedAnswers[currentIndex];
  const isLastQuestion = currentIndex === questions.length - 1;

  const score = questions.filter(
    (question, index) => selectedAnswers[index] === question.correctAnswer,
  ).length;

  function handleAnswerClick(answer) {
    setSelectedAnswers((previousAnswers) => ({
      ...previousAnswers,
      [currentIndex]: answer,
    }));
  }

  function goToPreviousQuestion() {
    setCurrentIndex(currentIndex - 1);
  }

  function goToNextQuestion() {
    if (isLastQuestion) {
      setIsFinished(true);
    } else {
      setCurrentIndex(currentIndex + 1);
    }
  }

  if (isLoading) {
    return (
      <main className="quiz-container">
        <h1>Quiz App</h1>
        <p>Loading... Please wait</p>
      </main>
    );
  }

  if (errorMessage) {
    return (
      <main className="quiz-container">
        <h1>Quiz App</h1>
        <p role="alert">{errorMessage}</p>
        <button type="button" onClick={loadQuestions}>
          Try again
        </button>
      </main>
    );
  }

  if (isFinished) {
    return (
      <div className="result-container">
        <p>Quiz Completed</p>
        <p>
          Your Score: {score} out of {questions.length}
        </p>
        <button type="button" onClick={loadQuestions}>
          Restart
        </button>
      </div>
    );
  }

  return (
    <main className="quiz-container">
      <h1>Quiz App</h1>

      <div className="quiz-options-box">
        <h2>
          Question {currentIndex + 1} of {questions.length}
        </h2>
        <p className="category">Category: {currentQuestion.category}</p>
        <div className="question">{currentQuestion.questionText}</div>

        {/* One button for each answer option */}
        {currentQuestion.options.map((option) => (
          <button
            key={option}
            type="button"
            // Add the "answer" class only to the option the player picked
            className={option === selectedAnswer ? "option answer" : "option"}
            onClick={() => handleAnswerClick(option)}
          >
            {option}
          </button>
        ))}

        <div className="buttons">
          <button
            className="previous-button"
            type="button"
            onClick={goToPreviousQuestion}
            disabled={currentIndex === 0} // nothing before the first question
          >
            Previous
          </button>
          <button
            className="next-button"
            type="button"
            onClick={goToNextQuestion}
          >
            {isLastQuestion ? "Finish" : "Next"}
          </button>
        </div>
      </div>
    </main>
  );
}

export default Quiz;
