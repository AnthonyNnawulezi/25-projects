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

// Decodes HTML entities (like &quot; or &#039;) returned by the trivia API
function decodeHtmlEntities(text) {
  const parser = new DOMParser();
  const doc = parser.parseFromString(text, "text/html");
  return doc.documentElement.textContent ?? text;
}

// Returns a new shuffled copy of an array without mutating the original
function shuffleArray(items) {
  const copy = [...items];
  for (let i = copy.length - 1; i > 0; i -= 1) {
    const randomIndex = Math.floor(Math.random() * (i + 1));
    [copy[i], copy[randomIndex]] = [copy[randomIndex], copy[i]];
  }
  return copy;
}

function Quiz() {
  // Core quiz data and UI state
  const [questions, setQuestions] = useState([]);
  const [currentIndex, setCurrentIndex] = useState(0);
  const [currentOptions, setCurrentOptions] = useState([]);
  const [selectedAnswers, setSelectedAnswers] = useState({}); // { [questionIndex]: chosenOption }
  const [isLoading, setIsLoading] = useState(true);
  const [errorMessage, setErrorMessage] = useState("");
  const [isFinished, setIsFinished] = useState(false);

  // Loads a fresh set of questions from the API
  async function loadQuestions() {
    try {
      setIsLoading(true);
      setErrorMessage("");

      const response = await fetch(QUIZ_API_URL);
      if (!response.ok) {
        throw new Error("Could not load quiz questions. Please try again.");
      }

      const data = await response.json();
      const fetchedQuestions = Array.isArray(data.results) ? data.results : [];

      setQuestions(fetchedQuestions);
      setCurrentIndex(0);
      setSelectedAnswers({});
      setIsFinished(false);

      // Prepare options for the first question if any were returned
      if (fetchedQuestions.length > 0) {
        const first = fetchedQuestions[0];
        const combined = [...first.incorrect_answers, first.correct_answer];
        setCurrentOptions(shuffleArray(combined));
      } else {
        setCurrentOptions([]);
      }
    } catch (error) {
      setErrorMessage(
        error instanceof Error ? error.message : "Something went wrong.",
      );
      setQuestions([]);
    } finally {
      setIsLoading(false);
    }
  }

  // Fetch questions once when the component first mounts
  useEffect(() => {
    loadQuestions();
  }, []);

  // Records the user's chosen answer for the current question
  function handleSelectOption(chosenOption) {
    setSelectedAnswers((prevAnswers) => ({
      ...prevAnswers,
      [currentIndex]: chosenOption,
    }));
  }

  // Moves to a target question index, or finishes the quiz past the last question
  function goToQuestion(targetIndex) {
    if (targetIndex < 0) return;

    if (targetIndex >= questions.length) {
      setIsFinished(true);
      return;
    }

    const nextQuestion = questions[targetIndex];
    const combined = [
      ...nextQuestion.incorrect_answers,
      nextQuestion.correct_answer,
    ];

    setCurrentIndex(targetIndex);
    setCurrentOptions(shuffleArray(combined));
  }

  // Resets state and fetches a new quiz
  function handleRestart() {
    loadQuestions();
  }

  // Calculates total score from recorded answers
  function calculateScore() {
    return questions.reduce((totalScore, questionItem, idx) => {
      const decodedCorrect = decodeHtmlEntities(questionItem.correct_answer);
      return selectedAnswers[idx] === decodedCorrect
        ? totalScore + 1
        : totalScore;
    }, 0);
  }

  // Show the final results view once the user finishes the quiz
  if (isFinished) {
    const finalScore = calculateScore();

    return (
      <section className="result-container">
        <h2>Quiz Completed!</h2>
        <p>
          Your Score: {finalScore} out of {questions.length}
        </p>
        <button
          type="button"
          className="restart-button"
          onClick={handleRestart}
        >
          Restart Quiz
        </button>
      </section>
    );
  }

  const activeQuestion = questions[currentIndex];
  const selectedOptionForCurrent = selectedAnswers[currentIndex] ?? "";
  const isLastQuestion =
    questions.length > 0 && currentIndex === questions.length - 1;

  return (
    <main className="quiz-container">
      <h1>Quiz App</h1>

      {isLoading && <p>Loading questions... Please wait.</p>}

      {!isLoading && errorMessage && <p role="alert">{errorMessage}</p>}
      {!isLoading && errorMessage && (
        <main className="quiz-container">
          <h1>Quiz App</h1>
          <p>{errorMessage}</p>
          <button type="button" onClick={loadQuestions}>
            Try Again
          </button>
        </main>
      )}

      {!isLoading && !errorMessage && activeQuestion && (
        <>
          <p>
            Question {currentIndex + 1} of {questions.length} —{" "}
            {decodeHtmlEntities(activeQuestion.category)}
          </p>

          <h2>{decodeHtmlEntities(activeQuestion.question)}</h2>

          <div className="quiz-options-list">
            {currentOptions.map((rawOption) => {
              const optionText = decodeHtmlEntities(rawOption);
              const isSelected = selectedOptionForCurrent === optionText;

              return (
                <button
                  key={rawOption}
                  type="button"
                  className={`option ${isSelected ? "answer" : ""}`}
                  onClick={() => handleSelectOption(optionText)}
                >
                  {optionText}
                </button>
              );
            })}
          </div>

          <div className="navigation-buttons">
            <button
              type="button"
              className="previous-button"
              onClick={() => goToQuestion(currentIndex - 1)}
              disabled={currentIndex === 0}
            >
              Previous
            </button>

            <button
              type="button"
              className="next-button"
              onClick={() => goToQuestion(currentIndex + 1)}
            >
              {isLastQuestion ? "Finish Quiz" : "Next"}
            </button>
          </div>
        </>
      )}

      {!isLoading && !errorMessage && !activeQuestion && (
        <p>No questions available right now.</p>
      )}
    </main>
  );
}

export default Quiz;
