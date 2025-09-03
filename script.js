// 🎯 Part 1: JavaScript Basics — Variables, Data Types, Conditionals
let learnerName = "Denovine";
let enrolled = true;

if (enrolled) {
  console.log(`${learnerName} is enrolled in Power Learn Project.`);
} else {
  console.log(`${learnerName} is not yet enrolled.`);
}

// ❤️ Part 2: JavaScript Functions — Reusability

// Function to greet a learner
function greetLearner(name) {
  return `Hello, ${name}! Welcome to Power Learn Project.`;
}

// Function to calculate progress percentage
function calculateProgress(completedModules, totalModules) {
  return Math.round((completedModules / totalModules) * 100);
}

console.log(greetLearner("Denovine"));
console.log("Progress: " + calculateProgress(7, 10) + "%");

// 🔁 Part 3: JavaScript Loops — Repetition

// for loop to list digital skills
let skills = ["HTML", "CSS", "JavaScript", "Python", "Git"];

for (let i = 0; i < skills.length; i++) {
  console.log(`Skill ${i + 1}: ${skills[i]}`);
}

// while loop for countdown to bootcamp
let countdown = 5;
while (countdown > 0) {
  console.log(`Bootcamp starts in: ${countdown} days`);
  countdown--;
}

// 🌐 Part 4: DOM Manipulation

// 1. Change heading text
document.getElementById("main-title").textContent = "Power Learn Project: Code the Future";

// 2. Toggle mission visibility
document.getElementById("toggle-btn").addEventListener("click", function () {
  const mission = document.getElementById("mission");
  mission.style.display = mission.style.display === "none" ? "block" : "none";
});

// 3. Dynamically create and display skills list
const skillsContainer = document.getElementById("skills-list");
skills.forEach(skill => {
  const item = document.createElement("p");
  item.textContent = `Skill: ${skill}`;
  skillsContainer.appendChild(item);
});
