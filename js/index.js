/**
 * ============================================
 * MAIN ENTRY POINT (index.js)
 * ============================================
 *
 * This file is the starting point of your application.
 * It handles:
 * - Getting DOM elements
 * - Form validation
 * - Starting the quiz
 * - Loading/error states
 *
 * DOM ELEMENTS TO GET:
 * - quizOptionsForm: #quizOptions
 * - playerNameInput: #playerName
 * - categoryInput: #categoryMenu
 * - difficultyOptions: #difficultyOptions
 * - questionsNumber: #questionsNumber
 * - startQuizBtn: #startQuiz
 * - questionsContainer: .questions-container
 *
 * FUNCTIONS TO IMPLEMENT:
 * - showLoading() - Display loading spinner ok
 * - hideLoading() - Remove loading spinner ok
 * - showError(message) - Display error card
 * - validateForm() - Check if form is valid ok
 * - showFormError(message) - Show error on form
 * - resetToStart() - Reset to initial state
 * - startQuiz() - Main function to start quiz
 */
import Quiz from "./quiz.js";
import Question from "./question.js";
// ============================================
// TODO: Get DOM Element References
// ============================================
// Use document.getElementById() and document.querySelector()
const quizOptionsForm = document.getElementById("quizOptions");
const playerNameInput = document.getElementById("playerName");
const categoryInput = document.getElementById("categoryMenu");
const difficultyOption = document.getElementById("difficultyOptions");
const questionsNumber = document.getElementById("questionsNumber");
const startQuizBtn = document.getElementById("startQuiz");
const questionsContainer = document.getElementById("questionsContainer");

// ============================================
// TODO: Create variable to store current quiz
// ============================================
// let currentQuiz = null;

// ============================================
// TODO: Create showLoading() function
// ============================================
// Set questionsContainer.innerHTML to loading HTML
// See index.html for the HTML structure
function showLoading() {
  questionsContainer.innerHTML = ` <div class="loading-overlay">
      <div class="loading-spinner"></div>
      <p class="loading-text">Loading Questions...</p>
    </div>`;
}
// ============================================
// TODO: Create hideLoading() function
// ============================================
// Find and remove the loading overlay
function hideLoading() {
  var loadingOverlay = questionsContainer.querySelector(".loading-overlay");
  if (loadingOverlay) {
    loadingOverlay.remove();
  }
}
// ============================================
// TODO: Create showError(message) function
// ============================================
// Set questionsContainer.innerHTML to error HTML
// Include the message parameter in the display
// Add click listener to retry button that calls resetToStart()
function showError(message) {
  questionsContainer.innerHTML = `
    <div class="game-card error-card">
      <div class="error-icon">
        <i class="fa-solid fa-triangle-exclamation"></i>
      </div>
      <h3 class="error-title">Oops! Something went wrong</h3>
      <p class="error-message">${message}</p>
      <button class="btn-play retry-btn" type="button">
        <i class="fa-solid fa-rotate-right"></i> Try Again
      </button>
    </div>
  `;
  const retryButton = questionsContainer.querySelector(".retry-btn");
  retryButton.addEventListener("click", resetToStart);
}
// ============================================
// TODO: Create validateForm() function
// ============================================
// Return object: { isValid: boolean, error: string | null }
// Check:
// 1. questionsNumber has a value
// 2. Value is >= 1 (minimum questions)
// 3. Value is <= 50 (maximum questions)
function validateForm(questions) {
  if (questions === "") {
    return {
      isValid: false,
      error: "Please enter the number of questions.",
    };
  } else if (+questions < 1) {
    return {
      isValid: false,
      error: "Minimum 1 question required.",
    };
  } else if (!Number.isInteger(+questions)) {
    return {
      isValid: false,
      error: "Please enter a whole number of questions.",
    };
  } else if (+questions > 50) {
    return {
      isValid: false,
      error: "Maximum 50 questions  allowed.",
    };
  } else if (+questions >= 1 && +questions <= 50) {
    return {
      isValid: true,
      error: null,
    };
  }
}
// ============================================
// TODO: Create showFormError(message) function
// ============================================
// Create error div with class 'form-error'
// Insert before the start button
// Remove after 3 seconds with fade effect
function showFormError(message) {
  var errorDiv = document.createElement("div");
  errorDiv.classList.add("form-error");
  var errorIcon = document.createElement("i");
  errorIcon.classList.add("fa-solid", "fa-circle-exclamation");
  errorDiv.append(errorIcon, message);
  startQuizBtn.before(errorDiv);
  // Remove after 3 seconds
  setTimeout(function () {
    errorDiv.remove();
  }, 3000);
}
// ============================================
// TODO: Create resetToStart() function
// ============================================
// 1. Clear questionsContainer
// 2. Reset form values
// 3. Show the form (remove 'hidden' class)
// 4. Set currentQuiz = null
function resetToStart() {
  questionsContainer.innerHTML = "";
  quizOptionsForm.reset();
  quizOptionsForm.classList.remove("hidden");
  currentQuiz = null;
}
// ============================================
// TODO: Create async startQuiz() function
// ============================================
// This is the main function, called when Start button is clicked
//
// Steps:
// 1. Validate the form (ok)
// 2. If not valid, show error and return (ok)
// 3. Get form values:
//    - playerName (use 'Player' if empty)
//    - category
//    - difficulty
//    - numberOfQuestions
// 4. Create new Quiz instance
// 5. Hide the form (add 'hidden' class)
// 6. Show loading spinner
// 7. Try to fetch questions:
//    - await currentQuiz.getQuestions()
//    - Hide loading
//    - Check if questions exist
//    - Create first Question and display it
// 8. Catch any errors:
//    - Hide loading
//    - Show error message
let currentQuiz = null;
async function startQuiz() {
  const name = playerNameInput.value || "Player";
  const category = categoryInput.value;
  const difficulty = difficultyOption.value;
  const questions = questionsNumber.value;
  const validation = validateForm(questions);
  if (!validation.isValid) {
    showFormError(validation.error);
    return;
  }
  currentQuiz = new Quiz(category, difficulty, questions, name);
  quizOptionsForm.classList.add("hidden");
  showLoading();
  try {
    await currentQuiz.getQuestions();
    hideLoading();
    if (currentQuiz.questions.length === 0) {
      throw new Error("No questions found.");
    }
    const firstQuestion = new Question(
      currentQuiz,
      questionsContainer,
      resetToStart,
    );
    firstQuestion.displayQuestion();
  } catch (error) {
    hideLoading();
    showError("Failed to load questions. Please try again.");
  }
}
// ============================================
// TODO: Add Event Listeners
// ============================================
// 1. startQuizBtn click -> call startQuiz()
// 2. questionsNumber keydown -> if Enter, call startQuiz()
quizOptionsForm.addEventListener("submit", function (e) {
  e.preventDefault();
  startQuiz();
});
