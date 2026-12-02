"use strict";
const questions = [
  [
    "Which element represents the main page heading?",
    ["h1", "header", "title"],
    0,
    "h1 names the main heading within the page body.",
  ],
  [
    "Which CSS property controls text size?",
    ["text-style", "font-size", "size"],
    1,
    "font-size sets the size of the type.",
  ],
  [
    "What does const prevent?",
    ["Changing an object", "Reassigning the variable", "Calling a function"],
    1,
    "A const binding cannot be reassigned. Its object contents can still change.",
  ],
  [
    "Which method selects one matching element?",
    ["querySelector", "querySelectorAll", "getElementsByTagName"],
    0,
    "querySelector returns the first match, or null.",
  ],
  [
    "What is localStorage used for?",
    ["Server backups", "Browser key-value storage", "Sending email"],
    1,
    "localStorage keeps string values for a site in the browser.",
  ],
];
let index = 0,
  score = 0;
const next = document.querySelector("#next");
function render() {
  const target = document.querySelector("#answers");
  target.replaceChildren();
  document.querySelector("#feedback").textContent = "";
  next.hidden = true;
  if (index === questions.length) {
    document.querySelector("#question").textContent =
      "You scored " + score + " out of " + questions.length;
    next.textContent = "Try again";
    next.hidden = false;
    document.querySelector("#progress").textContent = "Round complete";
    return;
  }
  const [q, answers, correct, explanation] = questions[index];
  document.querySelector("#question").textContent = q;
  document.querySelector("#progress").textContent =
    "Question " + (index + 1) + " of " + questions.length;
  answers.forEach((answer, i) => {
    const b = document.createElement("button");
    b.textContent = answer;
    b.addEventListener("click", () => {
      if (i === correct) score++;
      target
        .querySelectorAll("button")
        .forEach((button) => (button.disabled = true));
      document.querySelector("#feedback").textContent =
        (i === correct ? "Correct. " : "Not quite. ") + explanation;
      next.hidden = false;
    });
    target.append(b);
  });
}
next.addEventListener("click", () => {
  if (index === questions.length) {
    index = score = 0;
    next.textContent = "Next question";
  } else index++;
  render();
});
render();
