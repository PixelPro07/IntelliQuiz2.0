// Quiz Application JavaScript
// Mobile-first quiz app with theme toggle, timer, and share functionality

// Quiz Data - Questions organized by subject and difficulty
const quizData = {
    maths: {
        easy: [
            { question: "What is 7 + 8?", options: ["14", "15", "16", "17"], answer: 1 },
            { question: "What is 12 - 5?", options: ["5", "6", "7", "8"], answer: 2 },
            { question: "What is 6 × 3?", options: ["16", "18", "20", "24"], answer: 1 },
            { question: "What is 20 ÷ 4?", options: ["4", "5", "6", "8"], answer: 1 },
            { question: "What is 9 + 6?", options: ["14", "15", "16", "17"], answer: 1 },
            { question: "What is 15 - 7?", options: ["6", "7", "8", "9"], answer: 2 },
            { question: "What is 5 × 4?", options: ["15", "20", "25", "30"], answer: 1 },
            { question: "What is 18 ÷ 3?", options: ["4", "5", "6", "7"], answer: 2 },
            { question: "What is 11 + 9?", options: ["18", "19", "20", "21"], answer: 2 },
            { question: "What is 25 - 12?", options: ["11", "12", "13", "14"], answer: 2 }
        ],
        medium: [
            { question: "What is 15% of 200?", options: ["25", "30", "35", "40"], answer: 1 },
            { question: "Solve: 3x + 7 = 22", options: ["3", "4", "5", "6"], answer: 2 },
            { question: "What is the area of a rectangle with length 8 and width 5?", options: ["35", "40", "45", "50"], answer: 1 },
            { question: "What is 2³ + 3²?", options: ["15", "16", "17", "18"], answer: 2 },
            { question: "What is the square root of 144?", options: ["10", "11", "12", "13"], answer: 2 },
            { question: "If a triangle has angles 60° and 70°, what is the third angle?", options: ["40°", "50°", "60°", "70°"], answer: 1 },
            { question: "What is 3/4 of 80?", options: ["50", "55", "60", "65"], answer: 2 },
            { question: "What is the perimeter of a square with side 6?", options: ["20", "22", "24", "26"], answer: 2 },
            { question: "What is 2.5 × 4?", options: ["8", "9", "10", "11"], answer: 2 },
            { question: "Solve: x/4 = 8", options: ["28", "30", "32", "34"], answer: 2 }
        ],
        hard: [
            { question: "What is the derivative of x³?", options: ["x²", "2x²", "3x²", "3x"], answer: 2 },
            { question: "What is the value of sin(30°)?", options: ["0", "0.5", "0.707", "1"], answer: 1 },
            { question: "What is the sum of the first 10 natural numbers?", options: ["45", "50", "55", "60"], answer: 2 },
            { question: "If log₂(x) = 5, what is x?", options: ["16", "25", "32", "64"], answer: 2 },
            { question: "What is the value of π to 2 decimal places?", options: ["3.12", "3.14", "3.16", "3.18"], answer: 1 },
            { question: "What is the quadratic formula solution for x² - 5x + 6 = 0?", options: ["2 and 3", "1 and 6", "-2 and -3", "-1 and -6"], answer: 0 },
            { question: "What is the probability of rolling a 6 on a fair die?", options: ["1/3", "1/4", "1/5", "1/6"], answer: 3 },
            { question: "What is the integral of 2x?", options: ["x", "x²", "x² + C", "2x²"], answer: 2 },
            { question: "What is the value of cos(60°)?", options: ["0", "0.25", "0.5", "0.707"], answer: 2 },
            { question: "What is 2⁸?", options: ["128", "256", "512", "1024"], answer: 1 }
        ]
    },
    science: {
        easy: [
            { question: "What is the chemical symbol for water?", options: ["HO", "H₂O", "OH", "W"], answer: 1 },
            { question: "What planet is closest to the Sun?", options: ["Venus", "Earth", "Mercury", "Mars"], answer: 2 },
            { question: "What gas do plants absorb from the atmosphere?", options: ["Oxygen", "Carbon Dioxide", "Nitrogen", "Hydrogen"], answer: 1 },
            { question: "How many bones are in the adult human body?", options: ["206", "208", "210", "212"], answer: 0 },
            { question: "What is the largest organ in the human body?", options: ["Heart", "Brain", "Liver", "Skin"], answer: 3 },
            { question: "What do bees collect from flowers?", options: ["Pollen", "Nectar", "Both", "Neither"], answer: 2 },
            { question: "What is the freezing point of water?", options: ["0°C", "10°C", "-10°C", "100°C"], answer: 0 },
            { question: "What force pulls objects toward Earth?", options: ["Magnetism", "Gravity", "Friction", "Electricity"], answer: 1 },
            { question: "What is the main gas in Earth's atmosphere?", options: ["Oxygen", "Carbon Dioxide", "Nitrogen", "Hydrogen"], answer: 2 },
            { question: "What part of the cell contains genetic material?", options: ["Cytoplasm", "Nucleus", "Membrane", "Ribosome"], answer: 1 }
        ],
        medium: [
            { question: "What is the speed of light approximately?", options: ["300,000 km/s", "150,000 km/s", "500,000 km/s", "1,000,000 km/s"], answer: 0 },
            { question: "What is the atomic number of Carbon?", options: ["4", "5", "6", "7"], answer: 2 },
            { question: "What is the powerhouse of the cell?", options: ["Nucleus", "Mitochondria", "Ribosome", "Chloroplast"], answer: 1 },
            { question: "What is the pH of pure water?", options: ["6", "7", "8", "9"], answer: 1 },
            { question: "What is the chemical formula for glucose?", options: ["C₆H₁₂O₆", "C₆H₆O₆", "C₁₂H₂₂O₁₁", "CH₄"], answer: 0 },
            { question: "What is the unit of electrical resistance?", options: ["Volt", "Ampere", "Ohm", "Watt"], answer: 2 },
            { question: "What is the most abundant element in the universe?", options: ["Oxygen", "Carbon", "Hydrogen", "Helium"], answer: 2 },
            { question: "What is the process by which plants make food?", options: ["Respiration", "Photosynthesis", "Digestion", "Fermentation"], answer: 1 },
            { question: "What is the hardest natural substance on Earth?", options: ["Iron", "Diamond", "Platinum", "Titanium"], answer: 1 },
            { question: "What is the SI unit of force?", options: ["Joule", "Watt", "Newton", "Pascal"], answer: 2 }
        ],
        hard: [
            { question: "What is the half-life of Carbon-14?", options: ["4,500 years", "5,700 years", "10,000 years", "50,000 years"], answer: 1 },
            { question: "What is the second law of thermodynamics about?", options: ["Conservation of energy", "Entropy always increases", "Action-reaction", "Inertia"], answer: 1 },
            { question: "What particle has a negative charge?", options: ["Proton", "Neutron", "Electron", "Photon"], answer: 2 },
            { question: "What is the molecular formula of benzene?", options: ["C₆H₆", "C₆H₁₂", "C₅H₅", "C₇H₈"], answer: 0 },
            { question: "What is the universal gravitational constant (G) approximately?", options: ["6.67 × 10⁻¹¹", "9.8", "3 × 10⁸", "1.6 × 10⁻¹⁹"], answer: 0 },
            { question: "What is the Heisenberg Uncertainty Principle about?", options: ["Position and momentum", "Energy and time", "Both A and B", "None"], answer: 2 },
            { question: "What is the most common isotope of hydrogen?", options: ["Protium", "Deuterium", "Tritium", "None"], answer: 0 },
            { question: "What does DNA stand for?", options: ["Di-nucleic acid", "Deoxyribonucleic acid", "Di-ribose acid", "Deoxy-nitrogen acid"], answer: 1 },
            { question: "What is the Schrödinger equation used for?", options: ["Classical mechanics", "Quantum mechanics", "Relativity", "Thermodynamics"], answer: 1 },
            { question: "What is the charge of an alpha particle?", options: ["+1", "+2", "-1", "0"], answer: 1 }
        ]
    },
    gk: {
        easy: [
            { question: "What is the capital of France?", options: ["London", "Berlin", "Paris", "Rome"], answer: 2 },
            { question: "Who painted the Mona Lisa?", options: ["Van Gogh", "Leonardo da Vinci", "Picasso", "Michelangelo"], answer: 1 },
            { question: "What is the largest ocean on Earth?", options: ["Atlantic", "Indian", "Arctic", "Pacific"], answer: 3 },
            { question: "How many continents are there?", options: ["5", "6", "7", "8"], answer: 2 },
            { question: "What is the tallest mountain in the world?", options: ["K2", "Mount Everest", "Kangchenjunga", "Makalu"], answer: 1 },
            { question: "Who wrote 'Romeo and Juliet'?", options: ["Charles Dickens", "William Shakespeare", "Jane Austen", "Mark Twain"], answer: 1 },
            { question: "What is the national animal of India?", options: ["Lion", "Elephant", "Tiger", "Peacock"], answer: 2 },
            { question: "What color are the stars on the American flag?", options: ["Red", "Blue", "White", "Yellow"], answer: 2 },
            { question: "What is the largest planet in our solar system?", options: ["Saturn", "Jupiter", "Neptune", "Uranus"], answer: 1 },
            { question: "What is the currency of Japan?", options: ["Yuan", "Won", "Yen", "Ringgit"], answer: 2 }
        ],
        medium: [
            { question: "When did World War II end?", options: ["1943", "1944", "1945", "1946"], answer: 2 },
            { question: "What is the longest river in the world?", options: ["Amazon", "Nile", "Yangtze", "Mississippi"], answer: 1 },
            { question: "Who invented the telephone?", options: ["Thomas Edison", "Nikola Tesla", "Alexander Graham Bell", "Benjamin Franklin"], answer: 2 },
            { question: "What is the smallest country in the world?", options: ["Monaco", "Vatican City", "San Marino", "Liechtenstein"], answer: 1 },
            { question: "What year did the Berlin Wall fall?", options: ["1987", "1988", "1989", "1990"], answer: 2 },
            { question: "Who was the first President of the United States?", options: ["Thomas Jefferson", "John Adams", "George Washington", "Abraham Lincoln"], answer: 2 },
            { question: "What is the deepest point in the ocean?", options: ["Puerto Rico Trench", "Mariana Trench", "Java Trench", "Philippine Trench"], answer: 1 },
            { question: "What is the most spoken language in the world?", options: ["English", "Spanish", "Hindi", "Mandarin Chinese"], answer: 3 },
            { question: "What is the national flower of India?", options: ["Rose", "Lotus", "Sunflower", "Jasmine"], answer: 1 },
            { question: "Who discovered penicillin?", options: ["Louis Pasteur", "Marie Curie", "Alexander Fleming", "Joseph Lister"], answer: 2 }
        ],
        hard: [
            { question: "What is the longest reigning British monarch?", options: ["Queen Victoria", "Queen Elizabeth I", "Queen Elizabeth II", "King George III"], answer: 2 },
            { question: "What is the chemical symbol for gold?", options: ["Go", "Gd", "Au", "Ag"], answer: 2 },
            { question: "Who wrote 'The Divine Comedy'?", options: ["Homer", "Virgil", "Dante Alighieri", "John Milton"], answer: 2 },
            { question: "What is the capital of Australia?", options: ["Sydney", "Melbourne", "Canberra", "Brisbane"], answer: 2 },
            { question: "When was the Magna Carta signed?", options: ["1210", "1215", "1220", "1225"], answer: 1 },
            { question: "What is the largest desert in the world?", options: ["Sahara", "Arabian", "Gobi", "Antarctica"], answer: 3 },
            { question: "Who composed the Four Seasons?", options: ["Mozart", "Bach", "Vivaldi", "Beethoven"], answer: 2 },
            { question: "What is the most abundant gas in Earth's atmosphere?", options: ["Oxygen", "Argon", "Carbon Dioxide", "Nitrogen"], answer: 3 },
            { question: "What is the study of fungi called?", options: ["Botany", "Mycology", "Zoology", "Ecology"], answer: 1 },
            { question: "What was the ancient name of Istanbul?", options: ["Athens", "Alexandria", "Constantinople", "Troy"], answer: 2 }
        ]
    }
};

// App State
const state = {
    currentScreen: 'subject',
    selectedSubject: null,
    selectedDifficulty: null,
    questions: [],
    currentQuestionIndex: 0,
    answers: [],
    score: 0,
    timer: null,
    timeLeft: 30,
    selectedOption: null,
    bestScores: {}
};

// DOM Elements
const elements = {
    themeToggle: document.getElementById('themeToggle'),
    screens: {
        subject: document.getElementById('subjectScreen'),
        difficulty: document.getElementById('difficultyScreen'),
        quiz: document.getElementById('quizScreen'),
        results: document.getElementById('resultsScreen')
    },
    subjectCards: document.querySelectorAll('.subject-card'),
    selectedSubjectText: document.getElementById('selectedSubject'),
    backToSubject: document.getElementById('backToSubject'),
    difficultyBtns: document.querySelectorAll('.difficulty-btn'),
    questionText: document.getElementById('questionText'),
    optionsList: document.getElementById('optionsList'),
    progressFill: document.getElementById('progressFill'),
    progressText: document.getElementById('progressText'),
    timerText: document.getElementById('timerText'),
    timer: document.getElementById('timer'),
    prevBtn: document.getElementById('prevBtn'),
    nextBtn: document.getElementById('nextBtn'),
    quitQuiz: document.getElementById('quitQuiz'),
    resultIcon: document.getElementById('resultIcon'),
    resultTitle: document.getElementById('resultTitle'),
    scoreValue: document.getElementById('scoreValue'),
    scorePercent: document.getElementById('scorePercent'),
    resultMessage: document.getElementById('resultMessage'),
    bestScore: document.getElementById('bestScore'),
    bestScoreContainer: document.getElementById('bestScoreContainer'),
    reviewList: document.getElementById('reviewList'),
    restartBtn: document.getElementById('restartBtn'),
    shareBtn: document.getElementById('shareBtn'),
    homeBtn: document.getElementById('homeBtn'),
    toast: document.getElementById('toast'),
    toastMessage: document.getElementById('toastMessage')
};

// Initialize App
function init() {
    loadTheme();
    loadBestScores();
    setupEventListeners();
    showScreen('subject');
}

// Theme Management
function loadTheme() {
    const savedTheme = localStorage.getItem('quizTheme') || 'light';
    document.documentElement.setAttribute('data-theme', savedTheme);
}

function toggleTheme() {
    const currentTheme = document.documentElement.getAttribute('data-theme');
    const newTheme = currentTheme === 'light' ? 'dark' : 'light';
    document.documentElement.setAttribute('data-theme', newTheme);
    localStorage.setItem('quizTheme', newTheme);
}

// Screen Navigation
function showScreen(screenName) {
    Object.values(elements.screens).forEach(screen => screen.classList.remove('active'));
    elements.screens[screenName].classList.add('active');
    state.currentScreen = screenName;
}

// Subject Selection
function selectSubject(subject) {
    state.selectedSubject = subject;
    const subjectNames = { maths: 'Mathematics', science: 'Science', gk: 'General Knowledge' };
    elements.selectedSubjectText.textContent = subjectNames[subject];
    showScreen('difficulty');
}

// Difficulty Selection
function selectDifficulty(difficulty) {
    state.selectedDifficulty = difficulty;
    startQuiz();
}

// Quiz Management
function startQuiz() {
    // Get questions for selected subject and difficulty
    const allQuestions = quizData[state.selectedSubject][state.selectedDifficulty];
    // Shuffle and pick 10 questions
    state.questions = shuffleArray([...allQuestions]).slice(0, 10);
    state.currentQuestionIndex = 0;
    state.answers = new Array(10).fill(null);
    state.score = 0;

    showScreen('quiz');
    loadQuestion();
    startTimer();
}

function shuffleArray(array) {
    const shuffled = [...array];
    for (let i = shuffled.length - 1; i > 0; i--) {
        const j = Math.floor(Math.random() * (i + 1));
        [shuffled[i], shuffled[j]] = [shuffled[j], shuffled[i]];
    }
    return shuffled;
}

function loadQuestion() {
    const question = state.questions[state.currentQuestionIndex];
    state.selectedOption = state.answers[state.currentQuestionIndex];

    // Update progress
    const progress = ((state.currentQuestionIndex + 1) / 10) * 100;
    elements.progressFill.style.width = `${progress}%`;
    elements.progressText.textContent = `${state.currentQuestionIndex + 1}/10`;

    // Update question
    elements.questionText.textContent = question.question;

    // Update options
    elements.optionsList.innerHTML = '';
    const letters = ['A', 'B', 'C', 'D'];

    question.options.forEach((option, index) => {
        const btn = document.createElement('button');
        btn.className = 'option-btn';
        if (state.selectedOption !== null) {
            btn.disabled = true;
            if (index === question.answer) {
                btn.classList.add('correct');
            } else if (index === state.selectedOption && index !== question.answer) {
                btn.classList.add('incorrect');
            }
        }
        if (index === state.selectedOption) {
            btn.classList.add('selected');
        }
        btn.innerHTML = `<span class="option-letter">${letters[index]}</span><span class="option-text">${option}</span>`;
        btn.onclick = () => selectOption(index);
        elements.optionsList.appendChild(btn);
    });

    // Update navigation buttons
    elements.prevBtn.disabled = state.currentQuestionIndex === 0;
    elements.nextBtn.disabled = state.selectedOption === null;
    elements.nextBtn.innerHTML = state.currentQuestionIndex === 9 ? 
        'Finish<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><polyline points="9,18 15,12 9,6"></polyline></svg>' :
        'Next<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><polyline points="9,18 15,12 9,6"></polyline></svg>';

    // Reset timer
    resetTimer();
}

function selectOption(index) {
    if (state.selectedOption !== null) return;

    state.selectedOption = index;
    state.answers[state.currentQuestionIndex] = index;

    const question = state.questions[state.currentQuestionIndex];
    const isCorrect = index === question.answer;

    if (isCorrect) {
        state.score++;
        if (navigator.vibrate) navigator.vibrate(50);
    } else {
        if (navigator.vibrate) navigator.vibrate([50, 100, 50]);
    }

    // Update UI
    const buttons = elements.optionsList.querySelectorAll('.option-btn');
    buttons.forEach((btn, i) => {
        btn.disabled = true;
        if (i === question.answer) {
            btn.classList.add('correct');
        } else if (i === index && !isCorrect) {
            btn.classList.add('incorrect');
        }
    });

    if (index === question.answer) {
        buttons[index].classList.add('correct');
    } else {
        buttons[index].classList.add('incorrect');
    }

    elements.nextBtn.disabled = false;
    stopTimer();
}

function nextQuestion() {
    if (state.currentQuestionIndex < 9) {
        state.currentQuestionIndex++;
        loadQuestion();
        startTimer();
    } else {
        showResults();
    }
}

function prevQuestion() {
    if (state.currentQuestionIndex > 0) {
        state.currentQuestionIndex--;
        loadQuestion();
        startTimer();
    }
}

// Timer Management
function startTimer() {
    state.timeLeft = 30;
    elements.timerText.textContent = state.timeLeft;
    elements.timer.classList.remove('warning', 'danger');

    state.timer = setInterval(() => {
        state.timeLeft--;
        elements.timerText.textContent = state.timeLeft;

        if (state.timeLeft <= 10) {
            elements.timer.classList.add('danger');
            elements.timer.classList.remove('warning');
        } else if (state.timeLeft <= 20) {
            elements.timer.classList.add('warning');
        }

        if (state.timeLeft <= 0) {
            stopTimer();
            // Auto-select no answer
            state.answers[state.currentQuestionIndex] = null;
            elements.nextBtn.disabled = false;

            // Show correct answer
            const question = state.questions[state.currentQuestionIndex];
            const buttons = elements.optionsList.querySelectorAll('.option-btn');
            buttons.forEach((btn, i) => {
                btn.disabled = true;
                if (i === question.answer) {
                    btn.classList.add('correct');
                }
            });
        }
    }, 1000);
}

function stopTimer() {
    if (state.timer) {
        clearInterval(state.timer);
        state.timer = null;
    }
}

function resetTimer() {
    stopTimer();
    elements.timer.classList.remove('warning', 'danger');
}

// Results
function showResults() {
    stopTimer();
    showScreen('results');

    const percentage = Math.round((state.score / 10) * 100);

    // Update score display
    elements.scoreValue.textContent = `${state.score}/10`;
    elements.scorePercent.textContent = `${percentage}%`;

    // Result message and icon
    let title, message, icon;
    if (percentage >= 80) {
        title = 'Outstanding!';
        message = 'Amazing work! You\'re a true expert!';
        icon = '🏆';
    } else if (percentage >= 60) {
        title = 'Great Job!';
        message = 'Well done! You have good knowledge.';
        icon = '🌟';
    } else if (percentage >= 40) {
        title = 'Good Effort!';
        message = 'Not bad! Keep practicing to improve.';
        icon = '👍';
    } else {
        title = 'Keep Learning!';
        message = 'Don\'t give up! Practice makes perfect.';
        icon = '📚';
    }

    elements.resultTitle.textContent = title;
    elements.resultMessage.textContent = message;
    elements.resultIcon.textContent = icon;

    // Update best score
    const scoreKey = `${state.selectedSubject}_${state.selectedDifficulty}`;
    const currentBest = state.bestScores[scoreKey] || 0;
    if (state.score > currentBest) {
        state.bestScores[scoreKey] = state.score;
        saveBestScores();
    }
    elements.bestScore.textContent = `${state.bestScores[scoreKey] || state.score}/10`;
    elements.bestScoreContainer.style.display = 'flex';

    // Generate review
    generateReview();
}

function generateReview() {
    elements.reviewList.innerHTML = '';

    state.questions.forEach((question, index) => {
        const userAnswer = state.answers[index];
        const isCorrect = userAnswer === question.answer;

        const item = document.createElement('div');
        item.className = 'review-item';
        item.innerHTML = `
            <span class="review-status ${isCorrect ? 'correct' : 'incorrect'}">${isCorrect ? '✓' : '✗'}</span>
            <span class="review-text">${index + 1}. ${question.question.substring(0, 30)}...</span>
            <span class="review-answer">${isCorrect ? 'Correct' : userAnswer === null ? 'Time out' : 'Wrong'}</span>
        `;
        elements.reviewList.appendChild(item);
    });
}

// Best Scores Storage
function loadBestScores() {
    const saved = localStorage.getItem('quizBestScores');
    if (saved) {
        state.bestScores = JSON.parse(saved);
    }
}

function saveBestScores() {
    localStorage.setItem('quizBestScores', JSON.stringify(state.bestScores));
}

// Share Functionality
async function shareResult() {
    const percentage = Math.round((state.score / 10) * 100);
    const subjectNames = { maths: 'Mathematics', science: 'Science', gk: 'General Knowledge' };
    const shareText = `I scored ${state.score}/10 (${percentage}%) on ${subjectNames[state.selectedSubject]} (${state.selectedDifficulty}) in Intelli Quiz! Can you beat my score? 🎯`;

    if (navigator.share) {
        try {
            await navigator.share({
                title: 'My Intelli Quiz Result',
                text: shareText,
                url: window.location.href
            });
        } catch (err) {
            if (err.name !== 'AbortError') {
                copyToClipboard(shareText);
            }
        }
    } else {
        copyToClipboard(shareText);
    }
}

function copyToClipboard(text) {
    navigator.clipboard.writeText(text).then(() => {
        showToast('Result copied to clipboard!');
    }).catch(() => {
        showToast('Failed to copy. Try again.');
    });
}

function showToast(message) {
    elements.toastMessage.textContent = message;
    elements.toast.classList.add('show');
    setTimeout(() => {
        elements.toast.classList.remove('show');
    }, 2500);
}

// Event Listeners
function setupEventListeners() {
    // Theme toggle
    elements.themeToggle.addEventListener('click', toggleTheme);

    // Subject selection
    elements.subjectCards.forEach(card => {
        card.addEventListener('click', () => selectSubject(card.dataset.subject));
    });

    // Back button
    elements.backToSubject.addEventListener('click', () => showScreen('subject'));

    // Difficulty selection
    elements.difficultyBtns.forEach(btn => {
        btn.addEventListener('click', () => selectDifficulty(btn.dataset.difficulty));
    });

    // Quiz navigation
    elements.nextBtn.addEventListener('click', nextQuestion);
    elements.prevBtn.addEventListener('click', prevQuestion);
    elements.quitQuiz.addEventListener('click', () => {
        if (confirm('Are you sure you want to quit? Your progress will be lost.')) {
            stopTimer();
            showScreen('subject');
        }
    });

    // Results actions
    elements.restartBtn.addEventListener('click', startQuiz);
    elements.shareBtn.addEventListener('click', shareResult);
    elements.homeBtn.addEventListener('click', () => showScreen('subject'));
}

// Start the app
document.addEventListener('DOMContentLoaded', init);
