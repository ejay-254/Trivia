const readline = require("readline");

// Create CLI interface
const rl = readline.createInterface({
  input: process.stdin,
  output: process.stdout,
});

// Questions array
const questions = [
  {
    question: "Who is the best female rapper in the world?",
    choices: ["Nicki Minaj", "Cardi B", "Doja Cat", "Megan Thee Stallion"],
    answer: "Nicki Minaj",
  },
  {
    question: "Who is the best footballer in the world?",
    choices: ["Ronaldo", "Messi"],
    answer: "Messi",
  },
  {
    question: "What is the largest country in Africa?",
    choices: ["Algeria", "Egypt", "Ghana"],
    answer: "Algeria",
  },
];

// Game state variables
let currentQuestionIndex = 0;
let score = 0;
let timer;

// Start the game
function startGame() {
  console.log("\nWELCOME TO THE TRIVIA GAME");
  console.log("You have 10 seconds per question.\n");
  askQuestion();
}

// Ask a question
function askQuestion() {
  if (currentQuestionIndex === questions.length) {
    endGame();
    return;
  }

  const q = questions[currentQuestionIndex];

  console.log(`\nQuestion ${currentQuestionIndex + 1}:`);
  console.log(q.question);

  console.log("1.", q.choices[0]);
  console.log("2.", q.choices[1]);
  if (q.choices[2]) console.log("3.", q.choices[2]);
  if (q.choices[3]) console.log("4.", q.choices[3]);

  // Start timer (10 seconds)
  timer = setTimeout(() => {
    console.log("\nTime is up.\n");
    currentQuestionIndex++;
    askQuestion();
  }, 10000);

  // Get user input
  rl.question("\nEnter the number of your answer: ", (input) => {
    clearTimeout(timer);
    checkAnswer(input);
  });
}

// Check the user's answer
function checkAnswer(input) {
  const q = questions[currentQuestionIndex];
  const selectedAnswer = q.choices[input - 1];

  if (selectedAnswer === q.answer) {
    console.log("Correct.\n");
    score++;
  } else {
    console.log(`Incorrect. The correct answer was: ${q.answer}\n`);
  }

  currentQuestionIndex++;
  askQuestion();
}

// End the game
function endGame() {
  console.log("Game Over.");
  console.log(`Your final score is ${score} out of ${questions.length}.`);
  rl.close();
}

// Start the game
startGame();
