import { useEffect, useState } from "react";
import "./quiz.css";

const NUMBER_OF_QUESTIONS = 10;
const QUESTION_TYPE = "multiple";
const QUIZ_API_URL = `https://opentdb.com/api.php?amount=${NUMBER_OF_QUESTIONS}&type=${QUESTION_TYPE}`;

//encode=url3986 below is for decodeURIComponent in CL
// const QUIZ_API_URL = `https://opentdb.com/api.php?amount=${NUMBER_OF_QUESTIONS}&type=${QUESTION_TYPE}&encode=url3986`;

// function Quiz() {
//   const [quizQuestion, setQuizQuestion] = useState([]);
//   const [quizCorrectAnswers, setQuizCorrectAnswers] = useState([]);
//   const [quizInCorrectAnswers, setQuizInCorrectAnswers] = useState([]);
//   const [quizCategory, setQuizCategory] = useState("");
//   const [quizQuestions, setQuizQuestions] = useState({});
//   const [isLoading, setIsLoading] = useState(false);
//   const [questionNumber, setQuestionNumber] = useState(0);
//   const [questionOptions, setQuestionOptions] = useState([]);
//   const [indexNumber, setIndexNumber] = useState(0);
//   const [finished, setFinished] = useState(false);
//   const [score, setScore] = useState(0);
//   const [answeredQuestions, setAnsweredQuestions] = useState([]);

//   function showQuestion(questions, index) {
//     const { question, correct_answer, incorrect_answers, category } =
//       questions[index];

//     setQuizCategory(category);
//     setQuizInCorrectAnswers(incorrect_answers);
//     setQuizCorrectAnswers(correct_answer);
//     setQuizQuestion(question);
//     setQuestionNumber(index + 1);
//     setQuestionOptions([...incorrect_answers, correct_answer]);
//   }

//   async function loadQuestions() {
//     try {
//       setIsLoading(true);
//       const response = await fetch(
//         `https://opentdb.com/api.php?amount=${NUMBER_OF_QUESTIONS}&type=${QUESTION_TYPE}`,
//       );
//       if (!response.ok) throw new Error("Network failure");
//       const data = await response.json();

//       const apiQuestions = data.results ?? [];
//       console.log(apiQuestions);

//       setQuizQuestions(apiQuestions);

//       showQuestion(apiQuestions, 0); // show the first question
//     } catch (error) {
//       <p>{error}</p>;
//       console.error(error);
//     } finally {
//       setIsLoading(false);
//     }
//   }

//   useEffect(() => {
//     loadQuestions();
//   }, []);

//   function showResult() {
//     if (indexNumber === quizQuestions.length - 1) {
//       setFinished(true);
//     }
//   }

//   function goto(index) {
//     if (index < 0) return;

//     if (index >= quizQuestions.length) {
//       setFinished(true);
//       return;
//     }

//     document
//       .querySelectorAll(".options")
//       .forEach((option) => option.classList.remove("answer"));

//     setIndexNumber(index);
//     showQuestion(quizQuestions, index);
//     // showResult();
//   }

//   function handleAnswer(event) {
//     const clickedAnswer = event.currentTarget;
//     console.log(clickedAnswer);
//     document
//       .querySelectorAll(".options")
//       .forEach((option) => option.classList.remove("answer"));
//     questionOptions.forEach((option) => {
//       if (clickedAnswer.textContent === option) {
//         clickedAnswer.classList.add("answer");
//       }
//       if (clickedAnswer.classList.contains("answer")) {
//         // setQuizCorrectAnswers(quizCorrectAnswers.push(clickedAnswer));
//         setQuizCorrectAnswers([...quizCorrectAnswers, clickedAnswer]);
//       }
//     });
//     const correctAnswer = quizQuestions[indexNumber].correct_answer;

//     if (clickedAnswer.textContent === correctAnswer) {
//       setScore((prev) => prev + 1);
//     }

//     // setAnsweredQuestions((prev) => [...prev, indexNumber]);

//     const isIncorrect = questionOptions.filter(
//       (prev) => prev == questionOptions.incorrect_answers,
//     );
//     setQuizInCorrectAnswers([...isIncorrect]);
//     showResult();
//   }

//   function restartQuiz() {
//     setFinished(false); // Show the questions again
//     setIndexNumber(0); // Start at the first question
//     setScore(0); // Clear the score
//     setAnsweredQuestions([]); // Clear previous attempts
//     // showQuestion(quizQuestions, 0); // restarts with the same questions
//     loadQuestions(); //restarts with the new questions
//   }

//   if (finished) {
//     return (
//       <div className="result-container">
//         <p>Quiz Completed</p>
//         <p>
//           Your Score: {score} out of {quizQuestions.length}
//         </p>
//         <button type="button" onClick={restartQuiz}>
//           Restart
//         </button>
//       </div>
//     );
//   }
//   return (
//     <main className="quiz-container">
//       <h1>Quiz App</h1>
//       {isLoading && <p>Loading... Please wait</p>}
//       {quizQuestions ? (
//         <div className="quiz-options-box">
//           <h2 key={questionNumber}>Question {questionNumber}</h2>
//           <div className="question">{quizQuestion}</div>
//           {questionOptions
//             ? questionOptions.map((option, index) => (
//                 <div
//                   className="options"
//                   key={index}
//                   style={{
//                     // background: "yellow",
//                     padding: "12px",
//                     borderRadius: "8px",
//                     border: "1px solid brown",
//                   }}
//                   onClick={handleAnswer}
//                 >
//                   {option}
//                 </div>
//               ))
//             : ""}
//           {quizInCorrectAnswers ? (
//             <div className="options" key={quizInCorrectAnswers}></div>
//           ) : (
//             ""
//           )}
//           {quizQuestions && (
//             <div className="buttons">
//               <button
//                 className="previous-button"
//                 onClick={() => goto(indexNumber - 1)}
//                 type="button"
//                 disabled={
//                   indexNumber < 0 || indexNumber >= quizQuestions.length
//                 }
//               >
//                 Previous
//               </button>
//               <button
//                 className="next-button"
//                 onClick={() => goto(indexNumber + 1)}
//                 type="button"
//                 disabled={
//                   indexNumber < 0 || indexNumber >= quizQuestions.length
//                 }
//               >
//                 Next
//               </button>
//             </div>
//           )}
//         </div>
//       ) : (
//         <p>Nothing to display</p>
//       )}
//     </main>
//   );
// }

function shuffleArray(items) {
  // Copy first — never mutate the caller's array.
  const shuffled = [...items];
  for (let i = shuffled.length - 1; i > 0; i--) {
    const randomIndex = Math.floor(Math.random() * (i + 1));
    // Swap two positions using destructuring.
    [shuffled[i], shuffled[randomIndex]] = [shuffled[randomIndex], shuffled[i]];
  }
  return shuffled;
}

function Quiz() {
  // 1. All questions from the API (each already has a pre-shuffled `options` array)
  const [questions, setQuestions] = useState([]);
  const [currentIndex, setCurrentIndex] = useState(0);
  const [selectedAnswers, setSelectedAnswers] = useState({});
  const [isLoading, setIsLoading] = useState(false);
  const [errorMessage, setErrorMessage] = useState("");
  const [isFinished, setIsFinished] = useState(false);

  useEffect(() => {
    loadQuestions();
  }, []);

  // ---- Load (or reload) questions from the API ----------------------------
  async function loadQuestions() {
    try {
      setIsLoading(true);
      setErrorMessage("");

      const response = await fetch(QUIZ_API_URL);
      if (!response.ok) {
        throw new Error(`Request failed with status ${response.status}`);
      }

      const data = await response.json();
      const apiQuestions = data.results ?? [];

      // Edge case: API responded but with an empty list.
      if (apiQuestions.length === 0) {
        setErrorMessage("No questions were returned. Please try again.");
        return;
      }

      // Pre-shuffle options for each question and store them on the object.
      const preparedQuestions = apiQuestions.map((question) => ({
        ...question,
        options: shuffleArray([
          ...question.incorrect_answers,
          question.correct_answer,
        ]),
      }));

      // Reset all quiz state for a fresh run.
      setQuestions(preparedQuestions);
      setCurrentIndex(0);
      setSelectedAnswers({});
      setIsFinished(false);
    } catch (error) {
      console.error(error);
      setErrorMessage(
        "Could not load questions. Please check your connection and try again.",
      );
    } finally {
      setIsLoading(false);
    }
  }

  // ---- Derived values (computed from state — never stored) ----------------
  const currentQuestion = questions[currentIndex];
  const currentAnswer = selectedAnswers[currentIndex];

  // Score is recalculated from `selectedAnswers`, so it can never be
  // double-counted or go stale.
  const score = questions.reduce(
    (total, question, index) =>
      total + (selectedAnswers[index] === question.correct_answer ? 1 : 0),
    0,
  );

  // ---- Event handlers -----------------------------------------------------
  function handleAnswer(option) {
    // If this question has already been answered, ignore further clicks.
    if (currentAnswer !== undefined) return;

    // Save the chosen option for this question.
    setSelectedAnswers((previous) => ({
      ...previous,
      [currentIndex]: option,
    }));
  }

  function goToQuestion(index) {
    // Don't navigate before the first question.
    if (index < 0) return;

    // Past the last question → show the results screen.
    if (index >= questions.length) {
      setIsFinished(true);
      return;
    }

    setCurrentIndex(index);
  }

  function restartQuiz() {
    // Load a brand-new set of questions and reset everything.
    loadQuestions();
  }

  // ---- Rendering: one branch per screen state -----------------------------

  // 1) Loading
  if (isLoading) {
    return (
      <main className="quiz-container">
        <h1>Quiz App</h1>
        <p>Loading... Please wait</p>
      </main>
    );
  }

  // 2) Error
  if (errorMessage) {
    return (
      <main className="quiz-container">
        <h1>Quiz App</h1>
        <p>{errorMessage}</p>
        <button type="button" onClick={restartQuiz}>
          Try Again
        </button>
      </main>
    );
  }

  // 3) Finished — show the score
  if (isFinished) {
    return (
      <div className="result-container">
        <p>Quiz Completed</p>
        <p>
          Your Score: {score} out of {questions.length}
        </p>
        <button type="button" onClick={restartQuiz}>
          Restart
        </button>
      </div>
    );
  }

  // 4) Safety net — should never happen after the checks above
  if (!currentQuestion) {
    return (
      <main className="quiz-container">
        <h1>Quiz App</h1>
        <p>Nothing to display</p>
      </main>
    );
  }

  // 5) The quiz itself
  return (
    <main className="quiz-container">
      <h1>Quiz App</h1>

      <div className="quiz-options-box">
        <h2>
          Question {currentIndex + 1} of {questions.length}
        </h2>

        <div className="question">{currentQuestion.question}</div>

        {/* Answer options */}
        {currentQuestion.options.map((option, optionIndex) => {
          const isSelected = currentAnswer === option;
          return (
            <div
              key={`${option}-${optionIndex}`}
              className={`option ${isSelected ? "answer" : ""}`}
              onClick={() => handleAnswer(option)}
            >
              {option}
            </div>
          );
        })}

        <div className="buttons">
          <button
            className="previous-button"
            type="button"
            onClick={() => goToQuestion(currentIndex - 1)}
            disabled={currentIndex === 0}
          >
            Previous
          </button>

          <button
            className="next-button"
            type="button"
            onClick={() => goToQuestion(currentIndex + 1)}
          >
            {currentIndex === questions.length - 1 ? "Finish" : "Next"}
          </button>
        </div>
      </div>
    </main>
  );
}

export default Quiz;
