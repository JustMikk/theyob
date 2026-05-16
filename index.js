// Student database with results
const students = {
  "GGA-001": {
    name: "Museba Siraj",
    results: [
      { subject: "Mathematics", score: 88, grade: "A" },
      { subject: "English", score: 92, grade: "A" },
      { subject: "Science", score: 85, grade: "B" },
      { subject: "History", score: 90, grade: "A" },
    ],
  },
  "GGA-002": {
    name: "Nahom Kebede",
    results: [
      { subject: "Mathematics", score: 78, grade: "B" },
      { subject: "English", score: 85, grade: "B" },
      { subject: "Science", score: 88, grade: "B" },
      { subject: "History", score: 82, grade: "B" },
    ],
  },
  "GGA-003": {
    name: "Nardos Adefris",
    results: [
      { subject: "Mathematics", score: 95, grade: "A" },
      { subject: "English", score: 89, grade: "A" },
      { subject: "Science", score: 92, grade: "A" },
      { subject: "History", score: 88, grade: "B" },
    ],
  },
  "GGA-004": {
    name: "Narobet Tsgaye",
    results: [
      { subject: "Mathematics", score: 82, grade: "B" },
      { subject: "English", score: 79, grade: "B" },
      { subject: "Science", score: 80, grade: "B" },
      { subject: "History", score: 85, grade: "B" },
    ],
  },
  "GGA-005": {
    name: "Newaf Jebril",
    results: [
      { subject: "Mathematics", score: 91, grade: "A" },
      { subject: "English", score: 93, grade: "A" },
      { subject: "Science", score: 89, grade: "A" },
      { subject: "History", score: 91, grade: "A" },
    ],
  },
  "GGA-006": {
    name: "Semira Abdulahim",
    results: [
      { subject: "Mathematics", score: 86, grade: "B" },
      { subject: "English", score: 88, grade: "B" },
      { subject: "Science", score: 84, grade: "B" },
      { subject: "History", score: 87, grade: "B" },
    ],
  },
  "GGA-007": {
    name: "Siham Abdunaser",
    results: [
      { subject: "Mathematics", score: 92, grade: "A" },
      { subject: "English", score: 90, grade: "A" },
      { subject: "Science", score: 91, grade: "A" },
      { subject: "History", score: 89, grade: "A" },
    ],
  },
  "GGA-008": {
    name: "Tyobsta Abebayehu",
    results: [
      { subject: "Mathematics", score: 80, grade: "B" },
      { subject: "English", score: 83, grade: "B" },
      { subject: "Science", score: 81, grade: "B" },
      { subject: "History", score: 84, grade: "B" },
    ],
  },
  "GGA-009": {
    name: "Wanket Chala",
    results: [
      { subject: "Mathematics", score: 87, grade: "B" },
      { subject: "English", score: 91, grade: "A" },
      { subject: "Science", score: 86, grade: "B" },
      { subject: "History", score: 89, grade: "A" },
    ],
  },
  "GGA-010": {
    name: "Yasmin Jemal",
    results: [
      { subject: "Mathematics", score: 94, grade: "A" },
      { subject: "English", score: 96, grade: "A" },
      { subject: "Science", score: 93, grade: "A" },
      { subject: "History", score: 95, grade: "A" },
    ],
  },
};

function fetchResult() {
  const studentID = document
    .getElementById("studentID")
    .value.trim()
    .toUpperCase();

  if (!studentID) {
    alert("Please enter a Student ID");
    return;
  }

  if (!students[studentID]) {
    alert("Student ID not found. Please check and try again.");
    return;
  }

  const student = students[studentID];
  displayResult(student);
}

function displayResult(student) {
  // Hide login section
  document.getElementById("login-section").classList.add("hidden");

  // Update student name
  document.getElementById("student-name").textContent = student.name;

  // Clear previous results
  const tbody = document.getElementById("results-body");
  tbody.innerHTML = "";

  // Calculate average and populate table
  let totalScore = 0;
  student.results.forEach((result, index) => {
    totalScore += result.score;
    const row = document.createElement("tr");
    row.style.animation = `fadeInTable 0.4s ease-out ${index * 0.1}s both`;
    row.innerHTML = `
      <td>${result.subject}</td>
      <td>${result.score}</td>
      <td class="${result.grade === "A" ? "pass" : "fail"}">${result.grade}</td>
    `;
    tbody.appendChild(row);
  });

  // Calculate average
  const average = (totalScore / student.results.length).toFixed(2);
  document.getElementById("average").textContent = average;

  // Determine status
  const status = average >= 80 ? "Passed" : "Failed";
  const statusElement = document.getElementById("status");
  statusElement.textContent = status;
  statusElement.className = average >= 80 ? "pass" : "fail";

  // Show result section
  document.getElementById("result-section").classList.remove("hidden");
}

function goBack() {
  // Reset form
  document.getElementById("studentID").value = "";

  // Show login section
  document.getElementById("login-section").classList.remove("hidden");

  // Hide result section
  document.getElementById("result-section").classList.add("hidden");

  // Reset table
  document.getElementById("results-body").innerHTML = "";
}

// Allow Enter key to search
document.addEventListener("DOMContentLoaded", function () {
  document
    .getElementById("studentID")
    .addEventListener("keypress", function (event) {
      if (event.key === "Enter") {
        fetchResult();
      }
    });
});
