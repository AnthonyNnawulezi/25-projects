import { useEffect, useState } from "react";
import "./quiz.css";

const NUMBER_OF_QUESTIONS = 10;
const QUESTION_TYPE = "multiple";
// const QUIZ_API_URL = `https://opentdb.com/api.php?amount=${NUMBER_OF_QUESTIONS}&type=${QUESTION_TYPE}`;
const QUIZ_API_URL = `https://opentdb.com/api.php?amount=${NUMBER_OF_QUESTIONS}&type=${QUESTION_TYPE}&encode=url3986`;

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
      console.log(response);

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
