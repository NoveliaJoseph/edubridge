// EduBridge Application Logic logic

// Global State
let currentUser = null;
let currentScore = 0;
let currentQuestionIndex = 0;

// Quiz Data (5 Questions)
const quizQuestions = [
    {
        question: "What is the powerhouse of the cell?",
        options: ["Nucleus", "Mitochondria", "Ribosome", "Golgi Body"],
        correct: 1 // Index of correct answer
    },
    {
        question: "Who is known as the father of Geometry?",
        options: ["Euclid", "Pythagoras", "Kepler", "Newton"],
        correct: 0
    },
    {
        question: "Which gas is most abundant in the Earth's atmosphere?",
        options: ["Oxygen", "Carbon Dioxide", "Nitrogen", "Hydrogen"],
        correct: 2
    },
    {
        question: "What allows the government to generate revenue?",
        options: ["Donations", "Taxes", "Printing Money", "Loans"],
        correct: 1
    },
    {
        question: "If a triangle has angles 90°, 45°, what is the third angle?",
        options: ["30°", "60°", "45°", "90°"],
        correct: 2
    }
];

let userAnswers = [];

// --- Navigation Logic ---
function navigateTo(pageId) {
    // Hide all pages
    document.querySelectorAll('.page').forEach(page => {
        page.classList.remove('active');
        page.style.display = 'none'; // Force hide
    });

    // Show target page
    const target = document.getElementById(pageId);
    if(target) {
        target.style.display = 'block'; // Force show
        setTimeout(() => target.classList.add('active'), 10); // Fade in
    }

    // Update Nav
    if(pageId === 'login-page') {
        document.getElementById('navbar').style.display = 'none';
        document.querySelector('.app-container').style.background = 'white'; // Login bg
    } else {
        document.getElementById('navbar').style.display = 'flex';
        document.querySelector('.app-container').style.background = '#FFFFFF';
        
        // Update Active Link
        document.querySelectorAll('.nav-links button').forEach(btn => btn.classList.remove('active'));
        const navBtn = document.querySelector(`.nav-links button[onclick="navigateTo('${pageId}')"]`);
        if(navBtn) navBtn.classList.add('active');
    }
}

// --- Login Logic ---
function handleLogin(e) {
    e.preventDefault();
    const email = document.getElementById('email').value;
    // Mock Login
    currentUser = {
        name: email.split('@')[0], 
        email: email
    };
    
    // Update UI with user info
    document.querySelectorAll('.student-name').forEach(el => el.textContent = currentUser.name);
    document.getElementById('user-name-display').textContent = currentUser.name.charAt(0).toUpperCase() + currentUser.name.slice(1);
    document.getElementById('user-avatar').textContent = currentUser.name.charAt(0).toUpperCase();

    // Go to dashboard
    navigateTo('dashboard');
}

function logout() {
    currentUser = null;
    navigateTo('login-page');
}

// --- Quiz Logic ---
function startQuiz() {
    currentScore = 0;
    currentQuestionIndex = 0;
    userAnswers = [];
    document.getElementById('quiz-active').style.display = 'block';
    document.getElementById('quiz-result').style.display = 'none';
    
    renderQuestion();
    navigateTo('quiz');
}

function renderQuestion() {
    const q = quizQuestions[currentQuestionIndex];
    document.getElementById('q-current').textContent = currentQuestionIndex + 1;
    document.getElementById('q-text').textContent = q.question;
    
    const optionsHtml = q.options.map((opt, idx) => 
        `<div class="option-btn" onclick="selectOption(${idx}, this)">${opt}</div>`
    ).join('');
    
    document.getElementById('q-options').innerHTML = optionsHtml;
}

function selectOption(idx, el) {
    // Clear previous selection
    document.querySelectorAll('.option-btn').forEach(btn => btn.classList.remove('selected'));
    // Select new
    el.classList.add('selected');
    
    // Save answer temporarily
    userAnswers[currentQuestionIndex] = idx;
}

function nextQuestion() {
    if (userAnswers[currentQuestionIndex] === undefined) {
        alert("Please select an answer!");
        return;
    }

    // Check if correct immediately (or wait till end, user asked for end score)
    if (userAnswers[currentQuestionIndex] === quizQuestions[currentQuestionIndex].correct) {
        currentScore++;
    }

    currentQuestionIndex++;

    if (currentQuestionIndex < quizQuestions.length) {
        renderQuestion();
    } else {
        showResults();
    }
}

function showResults() {
    document.getElementById('quiz-active').style.display = 'none';
    const resDiv = document.getElementById('quiz-result');
    resDiv.style.display = 'block'; // Make sure block
    resDiv.classList.add('active'); // fade in
    
    document.getElementById('score-final').textContent = currentScore;
}

// Init
window.onload = () => {
    // If we wanted to persist login, check localStorage here.
    // For now, always start at login for demo.
    navigateTo('login-page');
};
