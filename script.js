// Question data: each question is an object with answer objects inside an array.
const questions = [
  {
    category: "HTML",
    question: "Which language is used to structure the content of a web page?",
    answers: [
      { text: "HTML", correct: true },
      { text: "CSS", correct: false },
      { text: "JavaScript", correct: false },
      { text: "SQL", correct: false }
    ],
    explanation: "HTML defines the structure and content of a web page."
  },
  {
    category: "CSS",
    question: "Which technology is mainly used to control the appearance of a web page?",
    answers: [
      { text: "HTML", correct: false },
      { text: "CSS", correct: true },
      { text: "Node.js", correct: false },
      { text: "MongoDB", correct: false }
    ],
    explanation: "CSS controls presentation, including colors, spacing, layout and fonts."
  },
  {
    category: "JAVASCRIPT",
    question: "Which keyword declares a variable that can be reassigned?",
    answers: [
      { text: "const", correct: false },
      { text: "let", correct: true },
      { text: "static", correct: false },
      { text: "fixed", correct: false }
    ],
    explanation: "A variable declared with let can be assigned a new value."
  },
  {
    category: "DOM",
    question: "Which method selects an HTML element using its ID?",
    answers: [
      { text: "document.getElementById()", correct: true },
      { text: "document.getElements()", correct: false },
      { text: "window.getId()", correct: false },
      { text: "document.getAll()", correct: false }
    ],
    explanation: "getElementById() returns the element that has the specified ID."
  },
  {
    category: "ARRAY METHODS",
    question: "Which array method creates a new array by transforming every item?",
    answers: [
      { text: "push()", correct: false },
      { text: "pop()", correct: false },
      { text: "map()", correct: true },
      { text: "shift()", correct: false }
    ],
    explanation: "map() runs a callback for each array item and returns a new array."
  }
];

// Select the HTML elements that JavaScript needs to update.
const questionNumberElement = document.getElementById("question-number");
const totalQuestionsElement = document.getElementById("total-questions");
const scoreElement = document.getElementById("score");
const progressBar = document.getElementById("progress-bar");
const progressTrack = document.getElementById("progress-track");
const progressText = document.getElementById("progress-text");
const categoryElement = document.getElementById("question-category");
const questionElement = document.getElementById("question");
const answerButtonsElement = document.getElementById("answer-buttons");
const feedbackElement = document.getElementById("feedback");
const nextButton = document.getElementById("next-button");
const quizScreen = document.getElementById("quiz-screen");
const resultScreen = document.getElementById("result-screen");
const resultTitle = document.getElementById("result-title");
const resultMessage = document.getElementById("result-message");
const finalScoreElement = document.getElementById("final-score");
const resultDetail = document.getElementById("result-detail");
const restartButton = document.getElementById("restart-button");

// Track the current question, score and whether an answer was selected.
let currentQuestionIndex = 0;
let score = 0;
let answerHasBeenSelected = false;

// Display the total number of questions in the information panel.
totalQuestionsElement.textContent = String(questions.length).padStart(2, "0");

// Start a fresh quiz or reset an existing one.
function startQuiz() {
  currentQuestionIndex = 0;
  score = 0;
  answerHasBeenSelected = false;
  quizScreen.hidden = false;
  resultScreen.hidden = true;
  nextButton.innerHTML = 'Next question <span>→</span>';
  showQuestion();
}

// Display the question, options, score and progress.
function showQuestion() {
  answerHasBeenSelected = false;
  feedbackElement.textContent = "";
  nextButton.disabled = true;

  const currentQuestion = questions[currentQuestionIndex];
  const number = currentQuestionIndex + 1;
  const progress = (number / questions.length) * 100;

  questionNumberElement.innerHTML =
    `QUESTION ${String(number).padStart(2, "0")} <span>/ ${String(questions.length).padStart(2, "0")}</span>`;
  categoryElement.textContent = currentQuestion.category;
  questionElement.textContent = currentQuestion.question;
  scoreElement.textContent = `${score} ${score === 1 ? "point" : "points"}`;

  progressBar.style.width = `${progress}%`;
  progressText.textContent = `${Math.round(progress)}%`;
  progressTrack.setAttribute("aria-valuenow", String(Math.round(progress)));

  // Remove the previous question's answer buttons.
  answerButtonsElement.innerHTML = "";

  // Create a button for each answer option.
  currentQuestion.answers.forEach((answer, index) => {
    const button = document.createElement("button");
    const letter = document.createElement("span");
    const answerText = document.createElement("span");

    button.type = "button";
    button.className = "answer-button";
    letter.className = "option-letter";
    letter.textContent = String.fromCharCode(65 + index);
    answerText.textContent = answer.text;

    button.append(letter, answerText);
    button.addEventListener("click", () => selectAnswer(button, answer));
    answerButtonsElement.appendChild(button);
  });
}

// Check an answer, update the score and show an explanation.
function selectAnswer(selectedButton, selectedAnswer) {
  if (answerHasBeenSelected) return;
  answerHasBeenSelected = true;

  const buttons = answerButtonsElement.querySelectorAll("button");
  buttons.forEach((button) => { button.disabled = true; });

  const currentQuestion = questions[currentQuestionIndex];

  if (selectedAnswer.correct) {
    score += 1;
    selectedButton.classList.add("correct");
    feedbackElement.textContent = `Correct! ${currentQuestion.explanation}`;
  } else {
    selectedButton.classList.add("wrong");

    // Find the correct answer and highlight its button.
    const correctAnswer = currentQuestion.answers.find((answer) => answer.correct);
    const correctButton = Array.from(buttons).find(
      (button) => button.textContent.slice(1) === correctAnswer.text
    );
    if (correctButton) correctButton.classList.add("correct");

    feedbackElement.textContent = `Not quite. ${currentQuestion.explanation}`;
  }

  scoreElement.textContent = `${score} ${score === 1 ? "point" : "points"}`;
  nextButton.disabled = false;

  if (currentQuestionIndex === questions.length - 1) {
    nextButton.innerHTML = 'See results <span>→</span>';
  }
}

// Move to the next question, or finish the quiz.
function goToNextQuestion() {
  if (!answerHasBeenSelected) return;

  currentQuestionIndex += 1;

  if (currentQuestionIndex < questions.length) {
    nextButton.innerHTML = 'Next question <span>→</span>';
    showQuestion();
  } else {
    showFinalResult();
  }
}

// Display the final score and a suitable message.
function showFinalResult() {
  quizScreen.hidden = true;
  resultScreen.hidden = false;

  const percentage = Math.round((score / questions.length) * 100);
  finalScoreElement.textContent = `${score}/${questions.length}`;

  if (percentage === 100) {
    resultTitle.textContent = "Perfect score!";
    resultMessage.textContent = "Outstanding work. You answered every question correctly.";
  } else if (percentage >= 60) {
    resultTitle.textContent = "Great effort!";
    resultMessage.textContent = "You have a good understanding of the basics. Keep practising.";
  } else {
    resultTitle.textContent = "Keep learning!";
    resultMessage.textContent = "Every attempt helps you improve. Review the topics and try again.";
  }

  resultDetail.textContent =
    `You answered ${score} out of ${questions.length} questions correctly (${percentage}%).`;
}

// Connect the buttons to their functions.
nextButton.addEventListener("click", goToNextQuestion);
restartButton.addEventListener("click", startQuiz);

// Show the first question when the page loads.
startQuiz();
