// Quiz for the Post Smart website (content.html)

// Each question has: the question, 4 choices, the right choice
// (0 = A, 1 = B, 2 = C, 3 = D) and a short explanation.
var questions = [
  {
    question: "You are very angry at a friend. What should you do?",
    choices: [
      "Post a rant right away",
      "Wait and talk to the person directly",
      "Tag them in an angry post",
      "Argue in the comments"
    ],
    answer: 1,
    explanation: "Posting while angry can lead to regret. Wait, and talk to the person directly."
  },
  {
    question: "A classmate posts an embarrassing photo of another student. What should you do?",
    choices: [
      "Do not share it. Tell the person or report the post.",
      "Laugh and repost it",
      "Comment something funny",
      "Send it to your friends"
    ],
    answer: 0,
    explanation: "Behind every account is a real person. Do not share the photo."
  },
  {
    question: "You see a shocking news post with no source. What should you do first?",
    choices: [
      "Share it right away",
      "Tag your friends",
      "Check the source and date",
      "Repost it and delete it later"
    ],
    answer: 2,
    explanation: "Check the source first, then decide if you will share it."
  },
  {
    question: "Which one should you NOT post in public?",
    choices: [
      "A thank-you comment to a classmate",
      "Your school ID number",
      "A link to a news article from a reliable source",
      "The name of an artist you want to credit"
    ],
    answer: 1,
    explanation: "Do not share your home address, phone number, school ID, or birthdate in public."
  },
  {
    question: "You find a great drawing online. What should you do before you post it?",
    choices: [
      "Post it as your own",
      "Remove the artist's name",
      "Post it without saying where it came from",
      "Give the artist's name and a link to the source"
    ],
    answer: 3,
    explanation: "Always name the creator and the source. Do not claim someone else's work."
  }
];

var current = 0;  // the question we are on
var score = 0;    // how many answers are correct
var quiz = document.getElementById("quiz-app");

// shows one question
function showQuestion() {
  var q = questions[current];
  var letters = ["A", "B", "C", "D"];

  var html = "";
  html += '<div class="quiz-top">';
  html += '<span>Question ' + (current + 1) + ' of ' + questions.length + '</span>';
  html += '<span>Score: ' + score + '</span>';
  html += '</div>';
  html += '<h3 class="quiz-question">' + q.question + '</h3>';
  html += '<div class="quiz-options">';
  for (var i = 0; i < q.choices.length; i++) {
    html += '<button type="button" class="quiz-option" data-letter="' + letters[i] + '" onclick="checkAnswer(' + i + ')">' + q.choices[i] + '</button>';
  }
  html += '</div>';
  html += '<div class="quiz-feedback" role="status" id="quiz-feedback"></div>';
  html += '<button type="button" class="quiz-button" id="quiz-next" onclick="nextQuestion()" hidden></button>';

  quiz.innerHTML = html;
}

// runs when the user clicks an answer
function checkAnswer(choice) {
  var q = questions[current];
  var buttons = document.getElementsByClassName("quiz-option");
  var feedback = document.getElementById("quiz-feedback");
  var next = document.getElementById("quiz-next");

  // lock all the buttons so the user cannot answer again
  for (var i = 0; i < buttons.length; i++) {
    buttons[i].disabled = true;
  }

  // always show the right answer
  buttons[q.answer].classList.add("is-correct");

  if (choice == q.answer) {
    score = score + 1;
    feedback.innerHTML = "Correct! " + q.explanation;
  } else {
    buttons[choice].classList.add("is-wrong");
    feedback.innerHTML = "Not quite. " + q.explanation;
  }
  feedback.classList.add("is-visible");

  if (current == questions.length - 1) {
    next.innerHTML = "See my score";
  } else {
    next.innerHTML = "Next question";
  }
  next.hidden = false;
  next.focus();
}

// goes to the next question, or shows the score after the last one
function nextQuestion() {
  current = current + 1;
  if (current < questions.length) {
    showQuestion();
  } else {
    showResult();
  }
}

// shows the final score
function showResult() {
  var message = "";
  if (score == questions.length) {
    message = "Excellent! You know how to post smart.";
  } else if (score >= 3) {
    message = "Good job! Read the five habits again to learn more.";
  } else {
    message = "Keep learning. Read the five habits and try again.";
  }

  var html = "";
  html += '<div class="quiz-result">';
  html += '<p class="quiz-score">' + score + ' / ' + questions.length + '</p>';
  html += '<p>' + message + '</p>';
  html += '<button type="button" class="quiz-button" onclick="restartQuiz()">Try again</button>';
  html += '</div>';

  quiz.innerHTML = html;
}

// starts the quiz again
function restartQuiz() {
  current = 0;
  score = 0;
  showQuestion();
}

// start the quiz when the page loads
if (quiz) {
  showQuestion();
}
