const output = document.getElementById("output");

function display(text) {
  console.log(text);
  output.innerHTML += `<p>${text}</p>`;
}

display("<h2>1. Arithmetic Operators</h2>");

let num1 = 10;
let num2 = 3;

display(`Addition (10 + 3): ${num1 + num2}`);
display(`Subtraction (10 - 3): ${num1 - num2}`);
display(`Multiplication (10 * 3): ${num1 * num2}`);
display(`Division (10 / 3): ${num1 / num2}`);
display(`Remainder / Modulo (10 % 3): ${num1 % num2}`);

// Shortcut: += (adds a value and saves it back to the variable)
let total = 20;
total += 5; // Same as: total = total + 5
display(`After total += 5: ${total}`);

// Shortcut: ++ (adds 1 to the variable)
let count = 1;
count++; // Same as: count = count + 1
display(`After count++: ${count}`);


// STEP 12: Comparison Operators

display("<h2>2. Comparison Operators</h2>");

let a = 15;
let b = 10;

display(`Is 15 > 10? ${a > b}`);          // true
display(`Is 15 < 10? ${a < b}`);          // false
display(`Is 15 >= 15? ${a >= 15}`);       // true
display(`Is 10 <= 5? ${b <= 5}`);         // false
display(`Is 15 === "15"? ${a === "15"}`); // false (strict equality checks type too)
display(`Is 15 !== 10? ${a !== b}`);      // true (not equal)


//STEP 13: Voting Checker

display("<h2>3. Voting Checker</h2>");

const ageInput = prompt("Enter your age:");
const age = Number(ageInput); // Convert text from prompt() to a number

if (ageInput === null || ageInput.trim() === "" || Number.isNaN(age)) {
  display("Voting Check: Please enter a valid number for your age.");
} else if (age >= 18) {
  display(`Age ${age}: You can vote.`);
} else {
  display(`Age ${age}: You are too young to vote.`);
}

// STEP 14: Grade Program

display("<h2>4. Grade Program</h2>");

const scoreInput = prompt("Enter your score (0 - 100):");
const score = Number(scoreInput);

if (scoreInput === null || scoreInput.trim() === "" || Number.isNaN(score)) {
  display("Grade: Please enter a valid numeric score.");
} else if (score >= 70) {
  display(`Score ${score}: Grade A`);
} else if (score >= 60) {
  display(`Score ${score}: Grade B`);
} else if (score >= 50) {
  display(`Score ${score}: Grade C`);
} else if (score >= 45) {
  display(`Score ${score}: Grade D`);
} else {
  display(`Score ${score}: Grade F`);
}

// STEP 15: Logical Operators (&&, ||, !)

display("<h2>5. Logical Operators</h2>");

// && (AND): Both conditions must be true
const username = prompt("Enter username (hint: Happy):");
const password = prompt("Enter password (hint: 1234):");

if (username === "Happy" && password === "1234") {
  display("Login Check (&&): Login successful!");
} else {
  display("Login Check (&&): Invalid username or password.");
}

// || (OR): At least one condition must be true
const day = prompt("Enter a day of the week:");

if (day !== null && (day.toLowerCase() === "saturday" || day.toLowerCase() === "sunday")) {
  display(`Weekend Check (||): ${day} is a weekend!`);
} else {
  display(`Weekend Check (||): ${day || "No day entered"} is a weekday.`);
}

// ! (NOT): Flips true to false, or false to true
const isLoggedIn = false;
display(`NOT Operator (!): isLoggedIn is ${isLoggedIn}, so !isLoggedIn is ${!isLoggedIn}`);
