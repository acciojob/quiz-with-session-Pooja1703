
let questions = [
    {
        question: "What is the capital of India?",
        options: ["Mumbai", "Delhi", "Pune", "Chennai"],
        answer: "Delhi"
    },
    {
        question: "Which language is used for web development?",
        options: ["JavaScript", "Python", "C", "Java"],
        answer: "JavaScript"
    },
    {
        question: "What is 5 + 5?",
        options: ["8", "9", "10", "11"],
        answer: "10"
    },
    {
        question: "Which is a JavaScript framework?",
        options: ["React", "HTML", "CSS", "SQL"],
        answer: "React"
    },
    {
        question: "Which tag is used for a heading in HTML?",
        options: ["p", "h1", "div", "span"],
        answer: "h1"
    }
];

let container = document.getElementById("questions");
let submit = document.getElementById("submit");
let scoreDiv = document.getElementById("score");

// Get previously saved progress
let progress = JSON.parse(sessionStorage.getItem("progress")) || {};

// Display questions
for (let i = 0; i < questions.length; i++) {
    let div = document.createElement("div");

    let heading = document.createElement("h3");
    heading.innerText = questions[i].question;

    div.appendChild(heading);

    for (let j = 0; j < questions[i].options.length; j++) {
        let label = document.createElement("label");

        let radio = document.createElement("input");
        radio.type = "radio";
        radio.name = "question" + i;
        radio.value = questions[i].options[j];

        // Restore previously selected answer
        if (progress[i] === radio.value) {
            radio.checked = true;
        }

        radio.addEventListener("change", function() {
            progress[i] = radio.value;

            sessionStorage.setItem("progress", JSON.stringify(progress));
        });

        label.appendChild(radio);
        label.appendChild(document.createTextNode(questions[i].options[j]));

        div.appendChild(label);
        div.appendChild(document.createElement("br"));
    }

    container.appendChild(div);
}

// Display previously saved score
let savedScore = localStorage.getItem("score");

if (savedScore !== null) {
    scoreDiv.innerText = "Your score is " + savedScore + " out of 5.";
}

// Submit quiz
submit.addEventListener("click", function() {
    let score = 0;

    for (let i = 0; i < questions.length; i++) {
        if (progress[i] === questions[i].answer) {
            score++;
        }
    }

    scoreDiv.innerText = "Your score is " + score + " out of 5.";

    localStorage.setItem("score", score);
});

// Do not change code below this line
// This code will just display the questions to the screen
const questions = [
  {
    question: "What is the capital of France?",
    choices: ["Paris", "London", "Berlin", "Madrid"],
    answer: "Paris",
  },
  {
    question: "What is the highest mountain in the world?",
    choices: ["Everest", "Kilimanjaro", "Denali", "Matterhorn"],
    answer: "Everest",
  },
  {
    question: "What is the largest country by area?",
    choices: ["Russia", "China", "Canada", "United States"],
    answer: "Russia",
  },
  {
    question: "Which is the largest planet in our solar system?",
    choices: ["Earth", "Jupiter", "Mars"],
    answer: "Jupiter",
  },
  {
    question: "What is the capital of Canada?",
    choices: ["Toronto", "Montreal", "Vancouver", "Ottawa"],
    answer: "Ottawa",
  },
];

// Display the quiz questions and choices
function renderQuestions() {
  for (let i = 0; i < questions.length; i++) {
    const question = questions[i];
    const questionElement = document.createElement("div");
    const questionText = document.createTextNode(question.question);
    questionElement.appendChild(questionText);
    for (let j = 0; j < question.choices.length; j++) {
      const choice = question.choices[j];
      const choiceElement = document.createElement("input");
      choiceElement.setAttribute("type", "radio");
      choiceElement.setAttribute("name", `question-${i}`);
      choiceElement.setAttribute("value", choice);
      if (userAnswers[i] === choice) {
        choiceElement.setAttribute("checked", true);
      }
      const choiceText = document.createTextNode(choice);
      questionElement.appendChild(choiceElement);
      questionElement.appendChild(choiceText);
    }
    questionsElement.appendChild(questionElement);
  }
}
renderQuestions();
