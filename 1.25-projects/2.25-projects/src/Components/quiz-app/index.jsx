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

// Convert HTML entities into readable text.
function decodeHtml(text) {
  const parser = new DOMParser();

  const decodedDocument = parser.parseFromString(text, "text/html");

  return decodedDocument.documentElement.textContent;
}

// Randomly arrange the answer options.
function shuffleOptions(options) {
  const shuffledOptions = [...options];

  for (let index = shuffledOptions.length - 1; index > 0; index--) {
    const randomIndex = Math.floor(Math.random() * (index + 1));

    [shuffledOptions[index], shuffledOptions[randomIndex]] = [
      shuffledOptions[randomIndex],
      shuffledOptions[index],
    ];
  }

  return shuffledOptions;
}

function Quiz() {
  // Store all questions downloaded from the API.
  const [questions, setQuestions] = useState([]);

  // Track the question currently being displayed.
  const [currentQuestionIndex, setCurrentQuestionIndex] = useState(0);

  // Store one selected answer for every question.
  const [selectedAnswers, setSelectedAnswers] = useState([]);

  // Track the loading status.
  const [isLoading, setIsLoading] = useState(true);

  // Store any error message.
  const [errorMessage, setErrorMessage] = useState("");

  // Determine whether the quiz has been completed.
  const [isQuizFinished, setIsQuizFinished] = useState(false);

  // Changing this value requests a new set of questions.
  const [quizAttempt, setQuizAttempt] = useState(0);

  // Fetch questions when the component mounts or the quiz restarts.
  useEffect(() => {
    const controller = new AbortController();

    async function loadQuestions() {
      try {
        const response = await fetch(QUIZ_API_URL, {
          signal: controller.signal,
        });

        if (!response.ok) {
          throw new Error(
            `Unable to load questions (HTTP ${response.status}). Please try again.`,
          );
        }

        const data = await response.json();

        // Ensure the API returned a valid, non-empty array.
        if (
          data.response_code !== 0 ||
          !Array.isArray(data.results) ||
          data.results.length === 0
        ) {
          throw new Error("No questions available. Please try again.");
        }

        // Prepare each question before storing it in state.
        const formattedQuestions = data.results.map((item) => {
          const correctAnswer = decodeHtml(item.correct_answer);

          const incorrectAnswers = item.incorrect_answers.map((answer) =>
            decodeHtml(answer),
          );

          const options = shuffleOptions([...incorrectAnswers, correctAnswer]);

          return {
            question: decodeHtml(item.question),
            category: decodeHtml(item.category),
            correctAnswer,
            options,
          };
        });

        // Ignore the response if the request has been cancelled.
        if (controller.signal.aborted) return;

        setQuestions(formattedQuestions);

        // Create an empty answer position for every question.
        setSelectedAnswers(Array(formattedQuestions.length).fill(null));
      } catch (error) {
        // Ignore errors caused by cancelling the request.
        if (controller.signal.aborted) return;

        setErrorMessage(error.message);
        console.error(error);
      } finally {
        // Stop loading only if this request is still active.
        if (!controller.signal.aborted) {
          setIsLoading(false);
        }
      }
    }

    loadQuestions();

    // Cancel an unfinished request when leaving or restarting the quiz.
    return () => {
      controller.abort();
    };
  }, [quizAttempt]);

  // Save the answer selected for the current question.
  function handleAnswerSelect(answer) {
    setSelectedAnswers((previousAnswers) => {
      const updatedAnswers = [...previousAnswers];

      updatedAnswers[currentQuestionIndex] = answer;

      return updatedAnswers;
    });
  }

  // Navigate to the previous question.
  function handlePreviousQuestion() {
    if (currentQuestionIndex === 0) return;

    setCurrentQuestionIndex((previousIndex) => previousIndex - 1);
  }

  // Navigate to the next question or finish the quiz.
  function handleNextQuestion() {
    // Prevent navigation without selecting an answer.
    if (selectedAnswers[currentQuestionIndex] == null) return;

    // Complete the quiz if this is the last question.
    if (currentQuestionIndex === questions.length - 1) {
      setIsQuizFinished(true);
      return;
    }

    setCurrentQuestionIndex((previousIndex) => previousIndex + 1);
  }

  // Calculate the score using the saved answers.
  function calculateScore() {
    return questions.filter((question, index) => {
      return selectedAnswers[index] === question.correctAnswer;
    }).length;
  }

  // Reset the quiz and request new questions.
  function handleRestartQuiz() {
    setQuestions([]);
    setCurrentQuestionIndex(0);
    setSelectedAnswers([]);
    setIsQuizFinished(false);
    setErrorMessage("");
    setIsLoading(true);

    setQuizAttempt((previousAttempt) => previousAttempt + 1);
  }

  // Display the loading message.
  if (isLoading) {
    return (
      <main className="quiz-container">
        <h1>Quiz App</h1>
        <p role="status">Loading questions... Please wait.</p>
      </main>
    );
  }

  // Display an error message if questions could not be loaded.
  if (errorMessage || questions.length === 0) {
    return (
      <main className="quiz-container">
        <h1>Quiz App</h1>

        <p role="alert">{errorMessage || "No questions available."}</p>

        <button type="button" onClick={handleRestartQuiz}>
          Try Again
        </button>
      </main>
    );
  }

  // Display the quiz result.
  if (isQuizFinished) {
    const score = calculateScore();

    return (
      <main className="result-container">
        <h1>Quiz Completed</h1>

        <p>
          Your Score: {score} out of {questions.length}
        </p>

        <button type="button" onClick={handleRestartQuiz}>
          Restart Quiz
        </button>
      </main>
    );
  }

  // Derive the current question from the questions array.
  const currentQuestion = questions[currentQuestionIndex];

  // Convert the array index into a readable question number.
  const questionNumber = currentQuestionIndex + 1;

  // Retrieve the answer previously selected for this question.
  const selectedAnswer = selectedAnswers[currentQuestionIndex];

  // Check whether this is the final question.
  const isLastQuestion = currentQuestionIndex === questions.length - 1;

  return (
    <main className="quiz-container">
      <h1>Quiz App</h1>

      <div className="quiz-options-box">
        <h2>
          Question {questionNumber} of {questions.length}
        </h2>

        <p className="category">{currentQuestion.category}</p>

        <p className="question">{currentQuestion.question}</p>

        <div className="question-options">
          {currentQuestion.options.map((option, index) => (
            <button
              key={index}
              type="button"
              className={
                selectedAnswer === option ? "options answer" : "options"
              }
              aria-pressed={selectedAnswer === option}
              onClick={() => handleAnswerSelect(option)}
            >
              {option}
            </button>
          ))}
        </div>

        <div className="buttons">
          <button
            type="button"
            className="previous-button"
            onClick={handlePreviousQuestion}
            disabled={currentQuestionIndex === 0}
          >
            Previous
          </button>

          <button
            type="button"
            className="next-button"
            onClick={handleNextQuestion}
            disabled={selectedAnswer == null}
          >
            {isLastQuestion ? "Finish Quiz" : "Next"}
          </button>
        </div>
      </div>
    </main>
  );
}

export default Quiz;
