
let currentCategory = 'science';
let currentDifficulty = 'easy';
let currentLanguage = 'c';
let currentQuizLanguage = 'en'; // Language for quiz questions
let currentQuestions = [];
let currentQuestionIndex = 0;
let userAnswers = [];
let questionTimes = [];
let questionStartTime = 0;
let questionElapsedTime = 0;
let timer = null;
let quizStartTime = 0;
let totalQuizTime = 0;
let isPaused = false;
let pausedAt = 0;


function initializeApp() {
    const userId = localStorage.getItem('userId');
    const username = localStorage.getItem('username');
    const email = localStorage.getItem('email');
    
    if (userId && username && email) {
        
        sessionStorage.setItem('currentUser', JSON.stringify({
            id: userId,
            username: username,
            email: email
        }));
    }
}


if (document.readyState === 'loading') {
    document.addEventListener('DOMContentLoaded', initializeApp);
} else {
    initializeApp();
}


function showScreen(screenId) {
    document.querySelectorAll('.screen').forEach(s => s.classList.remove('active'));
    document.getElementById(screenId).classList.add('active');
}

function showStart() { 
    showScreen('start-screen');
    updateStartScreenStats();
}

function showCategories() { 
    showScreen('category-screen'); 
    setupCategorySelection();
}

function showResults() {
    showScreen('results-screen');
}

function showReview() {
    showScreen('review-screen');
    displayReview();
}

function showProfile() {
    showScreen('profile-screen');
    loadProfile();
}

function logout() {
    if (confirm('Are you sure you want to logout?')) {
    
        sessionStorage.clear();
        localStorage.removeItem('userId');
        localStorage.removeItem('username');
        localStorage.removeItem('email');
        window.location.href = 'login.html';
    }
}


function setupCategorySelection() {
    // Initialize default selections
    if (!document.querySelector('.category-card.selected')) {
        document.querySelector('.category-card[data-category="science"]').classList.add('selected');
        currentCategory = 'science';
    }
    
    // Category selection
    document.querySelectorAll('.category-card').forEach(card => {
        card.addEventListener('click', function(e) {
            if (e.target.classList.contains('lang-option')) return;
            
            document.querySelectorAll('.category-card').forEach(c => {
                c.classList.remove('selected');
                const langs = c.querySelector('.programming-languages');
                if (langs) langs.style.display = 'none';
            });
            this.classList.add('selected');
            currentCategory = this.dataset.category;
            
            if (currentCategory === 'programming') {
                const langDiv = this.querySelector('.programming-languages');
                if (langDiv) langDiv.style.display = 'flex';
            }
        });
    });

    // Difficulty selection
    document.querySelectorAll('.difficulty-btn').forEach(btn => {
        btn.addEventListener('click', function() {
            document.querySelectorAll('.difficulty-btn').forEach(b => b.classList.remove('selected'));
            this.classList.add('selected');
            currentDifficulty = this.dataset.difficulty;
        });
    });
    
    // Programming language selection
    document.querySelectorAll('.lang-option').forEach(btn => {
        btn.addEventListener('click', function(e) {
            e.stopPropagation();
            document.querySelectorAll('.lang-option').forEach(b => b.classList.remove('selected'));
            this.classList.add('selected');
            currentLanguage = this.dataset.language;
        });
    });
    
    // Question language selection
    document.querySelectorAll('.language-btn').forEach(btn => {
        btn.addEventListener('click', function() {
            document.querySelectorAll('.language-btn').forEach(b => b.classList.remove('selected'));
            this.classList.add('selected');
            currentQuizLanguage = this.dataset.lang;
        });
    });
}


function validateAndStartQuiz() {
    const selectedCategory = document.querySelector('.category-card.selected');
    if (!selectedCategory) {
        alert('Please select a category first!');
        return;
    }
    startQuiz();
}

async function startQuiz() {
    // Check for a saved paused quiz first
    const saved = sessionStorage.getItem('pausedQuiz');
    if (saved) {
        if (confirm('You have a paused quiz. Resume it?')) {
            restoreQuizState();
            return;
        } else {
            sessionStorage.removeItem('pausedQuiz');
        }
    }

    showScreen('quiz-screen');
    isPaused = false;
    document.getElementById('pause-overlay').style.display = 'none';
    document.getElementById('pause-btn').innerHTML = '⏸ Pause';
    document.getElementById('question-text').textContent = 'Loading questions...';
    document.getElementById('options-container').innerHTML = '<div style="text-align: center; padding: 2rem;">Please wait...</div>';
    document.getElementById('timer').innerHTML = '<img src="stopwatch.svg" alt="Timer" width="20" height="20" style="vertical-align: middle; margin-right: 4px;"> 0s';

    try {
        await fetchLiveQuestions();
        currentQuestionIndex = 0;
        userAnswers = [];
        questionTimes = [];
        quizStartTime = Date.now();
        questionStartTime = Date.now();
        questionElapsedTime = 0;
        displayQuestion();
        startTimer();
    } catch (error) {
        alert('Failed to load questions. Please try again.');
        showCategories();
    }
}

async function fetchLiveQuestions() {
    const categoryMap = {
        science: 17,
        history: 23,
        sports: 21,
        technology: 18,
        currentaffairs: 9,
        geography: 22,
        entertainment: 11,
        business: 9,
        programming: 18
    };
    
    const difficultyMap = { easy: 'easy', medium: 'medium', hard: 'hard' };
    const apiCategory = categoryMap[currentCategory] || 17;
    const apiDifficulty = difficultyMap[currentDifficulty];
    
    // Try to fetch questions in selected language first
    let questions = await tryFetchQuestionsInLanguage(apiCategory, apiDifficulty, currentQuizLanguage);
    
    // If no questions in selected language, fallback to English and translate
    if (!questions || questions.length === 0) {
        questions = await tryFetchQuestionsInLanguage(apiCategory, apiDifficulty, 'en');
        if (questions && currentQuizLanguage !== 'en') {
            questions = await translateQuestions(questions, currentQuizLanguage);
        }
    }
    
    if (!questions || questions.length === 0) {
        throw new Error('Failed to fetch questions');
    }
    
    currentQuestions = questions;
}

async function tryFetchQuestionsInLanguage(apiCategory, apiDifficulty, language) {
    try {
        // Build URL with language parameter if supported
        let url = `https://opentdb.com/api.php?amount=10&category=${apiCategory}&difficulty=${apiDifficulty}&type=multiple`;
        
        // Add language parameter for supported languages
        const supportedLangs = ['en', 'es', 'fr', 'de', 'it', 'pt', 'nl', 'pl', 'ru', 'ja', 'zh', 'ko'];
        if (supportedLangs.includes(language) && language !== 'en') {
            // Note: OpenTDB doesn't support language parameter, so we'll translate after fetching
        }
        
        const response = await fetch(url);
        const data = await response.json();
        
        if (data.response_code !== 0 || !data.results || data.results.length === 0) {
            return null;
        }
        
        return data.results.map(q => {
            const incorrectAnswers = q.incorrect_answers.map(a => decodeHTML(a));
            const correctAnswer = decodeHTML(q.correct_answer);
            const allOptions = [...incorrectAnswers, correctAnswer];
            const shuffledOptions = shuffleArray(allOptions);
            
            return {
                question: decodeHTML(q.question),
                options: shuffledOptions,
                correct: shuffledOptions.indexOf(correctAnswer),
                originalQuestion: decodeHTML(q.question),
                originalOptions: allOptions
            };
        });
    } catch (error) {
        console.error('Error fetching questions:', error);
        return null;
    }
}

async function translateQuestions(questions, targetLanguage) {
    if (targetLanguage === 'en') return questions;
    
    try {
        const translatedQuestions = [];
        
        for (const question of questions) {
            const translatedQuestion = await translateText(question.question, targetLanguage);
            const translatedOptions = await Promise.all(
                question.originalOptions.map(option => translateText(option, targetLanguage))
            );
            
            const shuffledTranslatedOptions = shuffleArray([...translatedOptions]);
            const correctIndex = shuffledTranslatedOptions.indexOf(
                translatedOptions[question.originalOptions.indexOf(
                    question.originalOptions[question.correct]
                )]
            );
            
            translatedQuestions.push({
                question: translatedQuestion,
                options: shuffledTranslatedOptions,
                correct: correctIndex,
                originalQuestion: question.originalQuestion,
                originalOptions: question.originalOptions
            });
        }
        
        return translatedQuestions;
    } catch (error) {
        console.error('Translation failed:', error);
        return questions; // Return original questions if translation fails
    }
}

async function translateText(text, targetLanguage) {
    // Simple translation mapping for common languages
    const translations = {
        'hi': await translateToHindi(text),
        'es': await translateToSpanish(text),
        'fr': await translateToFrench(text),
        'de': await translateToGerman(text),
        'it': await translateToItalian(text),
        'pt': await translateToPortuguese(text),
        'ru': await translateToRussian(text),
        'ja': await translateToJapanese(text),
        'zh': await translateToChinese(text),
        'ko': await translateToKorean(text)
    };
    
    return translations[targetLanguage] || text;
}

// Translation functions using free translation APIs or fallback to basic translations
async function translateToHindi(text) {
    try {
        // Try using a free translation service
        const response = await fetch(`https://api.mymemory.translated.net/get?q=${encodeURIComponent(text)}&langpair=en|hi`);
        const data = await response.json();
        if (data.responseStatus === 200 && data.responseData.translatedText) {
            return data.responseData.translatedText;
        }
    } catch (error) {
        console.log('Translation API failed, using fallback');
    }
    
    // Fallback to basic word replacements for common terms
    const basicTranslations = {
        'What': 'क्या',
        'Which': 'कौन सा',
        'Who': 'कौन',
        'When': 'कब',
        'Where': 'कहाँ',
        'How': 'कैसे',
        'Why': 'क्यों',
        'True': 'सच',
        'False': 'झूठ',
        'Yes': 'हाँ',
        'No': 'नहीं',
        'Science': 'विज्ञान',
        'History': 'इतिहास',
        'Technology': 'प्रौद्योगिकी',
        'Geography': 'भूगोल',
        'Sports': 'खेल',
        'Entertainment': 'मनोरंजन',
        'Business': 'व्यापार',
        'Programming': 'प्रोग्रामिंग'
    };
    
    let translatedText = text;
    Object.entries(basicTranslations).forEach(([en, hi]) => {
        translatedText = translatedText.replace(new RegExp(en, 'gi'), hi);
    });
    
    return translatedText;
}

// Placeholder functions for other languages (implement similar logic)
async function translateToSpanish(text) {
    try {
        const response = await fetch(`https://api.mymemory.translated.net/get?q=${encodeURIComponent(text)}&langpair=en|es`);
        const data = await response.json();
        if (data.responseStatus === 200) return data.responseData.translatedText;
    } catch (error) {}
    return text;
}

async function translateToFrench(text) {
    try {
        const response = await fetch(`https://api.mymemory.translated.net/get?q=${encodeURIComponent(text)}&langpair=en|fr`);
        const data = await response.json();
        if (data.responseStatus === 200) return data.responseData.translatedText;
    } catch (error) {}
    return text;
}

async function translateToGerman(text) {
    try {
        const response = await fetch(`https://api.mymemory.translated.net/get?q=${encodeURIComponent(text)}&langpair=en|de`);
        const data = await response.json();
        if (data.responseStatus === 200) return data.responseData.translatedText;
    } catch (error) {}
    return text;
}

async function translateToItalian(text) {
    try {
        const response = await fetch(`https://api.mymemory.translated.net/get?q=${encodeURIComponent(text)}&langpair=en|it`);
        const data = await response.json();
        if (data.responseStatus === 200) return data.responseData.translatedText;
    } catch (error) {}
    return text;
}

async function translateToPortuguese(text) {
    try {
        const response = await fetch(`https://api.mymemory.translated.net/get?q=${encodeURIComponent(text)}&langpair=en|pt`);
        const data = await response.json();
        if (data.responseStatus === 200) return data.responseData.translatedText;
    } catch (error) {}
    return text;
}

async function translateToRussian(text) {
    try {
        const response = await fetch(`https://api.mymemory.translated.net/get?q=${encodeURIComponent(text)}&langpair=en|ru`);
        const data = await response.json();
        if (data.responseStatus === 200) return data.responseData.translatedText;
    } catch (error) {}
    return text;
}

async function translateToJapanese(text) {
    try {
        const response = await fetch(`https://api.mymemory.translated.net/get?q=${encodeURIComponent(text)}&langpair=en|ja`);
        const data = await response.json();
        if (data.responseStatus === 200) return data.responseData.translatedText;
    } catch (error) {}
    return text;
}

async function translateToChinese(text) {
    try {
        const response = await fetch(`https://api.mymemory.translated.net/get?q=${encodeURIComponent(text)}&langpair=en|zh`);
        const data = await response.json();
        if (data.responseStatus === 200) return data.responseData.translatedText;
    } catch (error) {}
    return text;
}

async function translateToKorean(text) {
    try {
        const response = await fetch(`https://api.mymemory.translated.net/get?q=${encodeURIComponent(text)}&langpair=en|ko`);
        const data = await response.json();
        if (data.responseStatus === 200) return data.responseData.translatedText;
    } catch (error) {}
    return text;
}

function decodeHTML(html) {
    const txt = document.createElement('textarea');
    txt.innerHTML = html;
    return txt.value;
}

function shuffleArray(array) {
    for (let i = array.length - 1; i > 0; i--) {
        const j = Math.floor(Math.random() * (i + 1));
        [array[i], array[j]] = [array[j], array[i]];
    }
    return array;
}

function displayQuestion() {
    const question = currentQuestions[currentQuestionIndex];
    const progress = ((currentQuestionIndex + 1) / currentQuestions.length) * 100;
    
    document.getElementById('progress-fill').style.width = progress + '%';
    document.getElementById('question-text').textContent = question.question;
    
    const optionsContainer = document.getElementById('options-container');
    optionsContainer.innerHTML = '';
    
    // Mark time for this question (don't reset timer)
    questionStartTime = Date.now();
    
    question.options.forEach((option, index) => {
        const optionDiv = document.createElement('div');
        optionDiv.className = 'option';
        optionDiv.innerHTML = `<strong>${String.fromCharCode(65 + index)}.</strong> ${option}`;
        optionDiv.onclick = () => selectOption(index, optionDiv);
        optionsContainer.appendChild(optionDiv);
    });
    
    document.getElementById('next-btn').disabled = true;
    document.getElementById('next-btn').textContent = currentQuestionIndex < currentQuestions.length - 1 ? 'Next Question →' : '🏁 Finish Quiz';
}

async function selectOption(index, element) {
    const question = currentQuestions[currentQuestionIndex];
    const isCorrect = index === question.correct;
    
    // Remove previous selections and feedback
    document.querySelectorAll('.option').forEach(opt => {
        opt.classList.remove('selected', 'correct-answer', 'wrong-answer');
        const feedback = opt.querySelector('.answer-feedback');
        if (feedback) feedback.remove();
    });
    
    // Mark the selected answer
    element.classList.add('selected');
    userAnswers[currentQuestionIndex] = index;
    
    // Show immediate feedback
    if (isCorrect) {
        element.classList.add('correct-answer');
        const feedback = document.createElement('div');
        feedback.className = 'answer-feedback correct-feedback';
        feedback.innerHTML = '✓ Correct! Well done!';
        element.appendChild(feedback);
    } else {
        element.classList.add('wrong-answer');
        const feedback = document.createElement('div');
        feedback.className = 'answer-feedback wrong-feedback';
        feedback.innerHTML = `✗ Incorrect. The correct answer is: <strong>${question.options[question.correct]}</strong>`;
        element.appendChild(feedback);
        
        // Highlight the correct answer
        const correctOption = document.querySelectorAll('.option')[question.correct];
        correctOption.classList.add('correct-answer');
        const correctFeedback = document.createElement('div');
        correctFeedback.className = 'answer-feedback correct-feedback';
        correctFeedback.innerHTML = '✓ This is the correct answer';
        correctOption.appendChild(correctFeedback);
    }
    
    document.getElementById('next-btn').disabled = false;
}

async function showDetailedExplanation(question, userAnswerIndex) {
    const explanationPanel = document.createElement('div');
    explanationPanel.className = 'explanation-panel';
    explanationPanel.innerHTML = `
        <div class="explanation-header">
            <span class="explanation-icon">💡</span>
            <strong>Why is this incorrect?</strong>
        </div>
        <div class="explanation-content">
            <div class="explanation-loading">Fetching detailed explanation from Wikipedia...</div>
        </div>
    `;
    
    const questionContainer = document.querySelector('.question-container');
    questionContainer.appendChild(explanationPanel);
    
    // Generate explanation with real data
    const explanation = await generateExplanation(question, userAnswerIndex);
    
    const contentDiv = explanationPanel.querySelector('.explanation-content');
    contentDiv.innerHTML = `
        <p class="explanation-text">${explanation}</p>
        <div class="correct-answer-highlight">
            <strong>✓ Correct Answer:</strong> ${question.options[question.correct]}
        </div>
    `;
}

async function generateExplanation(question, userAnswerIndex) {
    const correctAnswer = question.options[question.correct];
    const wrongAnswer = userAnswerIndex !== undefined ? question.options[userAnswerIndex] : 'No answer';

    try {
        const wikiData = await fetchWikipediaInfo(correctAnswer);

        if (wikiData && wikiData.extract) {
            return `
                <div class="wiki-explanation">
                    <div class="wiki-answer-row">
                        <span class="wiki-wrong">✗ Your answer: <strong>${wrongAnswer}</strong></span>
                        <span class="wiki-correct">✓ Correct answer: <strong>${correctAnswer}</strong></span>
                    </div>
                    <div class="wiki-article">
                        <div class="wiki-article-title">📖 ${wikiData.title}</div>
                        <div class="wiki-article-body"><p>${wikiData.extract}</p></div>
                    </div>
                    <a class="wiki-link" href="${wikiData.url}" target="_blank" rel="noopener">Read more on Wikipedia →</a>
                </div>`;
        }
    } catch (error) {
        console.log('Wikipedia fetch failed, using fallback');
    }

    return `
        <div class="wiki-explanation">
            <div class="wiki-answer-row">
                <span class="wiki-wrong">✗ Your answer: <strong>${wrongAnswer}</strong></span>
                <span class="wiki-correct">✓ Correct answer: <strong>${correctAnswer}</strong></span>
            </div>
            <p style="font-size:0.9rem;color:#856404;margin-top:0.5rem;">No Wikipedia article found for "${correctAnswer}".</p>
        </div>`;
}

async function fetchWikipediaInfo(correctAnswer) {
    try {
        const searchUrl = `https://en.wikipedia.org/w/api.php?action=opensearch&search=${encodeURIComponent(correctAnswer)}&limit=1&format=json&origin=*`;
        const searchData = await (await fetch(searchUrl)).json();

        if (!searchData[1] || searchData[1].length === 0) return null;

        const pageTitle = searchData[1][0];
        const pageUrl = searchData[3][0];

        const extractUrl = `https://en.wikipedia.org/w/api.php?action=query&prop=extracts&exintro=true&explaintext=true&titles=${encodeURIComponent(pageTitle)}&format=json&origin=*`;
        const extractData = await (await fetch(extractUrl)).json();

        const pages = extractData.query.pages;
        const page = pages[Object.keys(pages)[0]];

        if (!page || !page.extract) return null;

        // Keep only first 3 meaningful sentences
        const sentences = page.extract
            .replace(/\n+/g, ' ')
            .split(/(?<=[.!?])\s+/)
            .filter(s => s.trim().length > 20)
            .slice(0, 3)
            .join(' ');

        return { extract: sentences, title: pageTitle, url: pageUrl };
    } catch (error) {
        console.error('Wikipedia API error:', error);
    }
    return null;
}

function startTimer() {
    timer = setInterval(() => {
        if (isPaused) return;
        questionElapsedTime++;
        document.getElementById('timer').innerHTML = `<img src="stopwatch.svg" alt="Timer" width="20" height="20" style="vertical-align: middle; margin-right: 4px;"> ${questionElapsedTime}s`;
    }, 1000);
}

function togglePause() {
    isPaused = !isPaused;
    const overlay = document.getElementById('pause-overlay');
    const btn = document.getElementById('pause-btn');
    if (isPaused) {
        pausedAt = Date.now();
        overlay.style.display = 'flex';
        btn.innerHTML = '▶ Resume';
        saveQuizState();
        showNotification('Quiz paused & saved!', 'success');
    } else {
        // Shift start times forward by the paused duration so elapsed time stays accurate
        const pausedDuration = Date.now() - pausedAt;
        quizStartTime += pausedDuration;
        questionStartTime += pausedDuration;
        overlay.style.display = 'none';
        btn.innerHTML = '⏸ Pause';
    }
}

function saveQuizState() {
    sessionStorage.setItem('pausedQuiz', JSON.stringify({
        currentCategory,
        currentDifficulty,
        currentLanguage,
        currentQuizLanguage,
        currentQuestions,
        currentQuestionIndex,
        userAnswers,
        questionTimes,
        questionElapsedTime,
        savedAt: Date.now()
    }));
}

function restoreQuizState() {
    const saved = JSON.parse(sessionStorage.getItem('pausedQuiz'));
    if (!saved) return;

    currentCategory      = saved.currentCategory;
    currentDifficulty    = saved.currentDifficulty;
    currentLanguage      = saved.currentLanguage;
    currentQuizLanguage  = saved.currentQuizLanguage || 'en';
    currentQuestions     = saved.currentQuestions;
    currentQuestionIndex = saved.currentQuestionIndex;
    userAnswers          = saved.userAnswers;
    questionTimes        = saved.questionTimes;
    questionElapsedTime  = saved.questionElapsedTime;

    // Reconstruct start times based on saved elapsed time
    quizStartTime    = Date.now() - (questionElapsedTime * 1000);
    questionStartTime = Date.now();
    isPaused = false;

    sessionStorage.removeItem('pausedQuiz');

    showScreen('quiz-screen');
    document.getElementById('pause-overlay').style.display = 'none';
    document.getElementById('pause-btn').innerHTML = '⏸ Pause';
    document.getElementById('timer').innerHTML = `<img src="stopwatch.svg" alt="Timer" width="20" height="20" style="vertical-align: middle; margin-right: 4px;"> ${questionElapsedTime}s`;
    displayQuestion();
    startTimer();
    showNotification('Quiz resumed!', 'success');
}

function nextQuestion() {
    // Record time taken for this question
    const timeTaken = Math.floor((Date.now() - questionStartTime) / 1000);
    questionTimes[currentQuestionIndex] = timeTaken;
    
    if (currentQuestionIndex < currentQuestions.length - 1) {
        currentQuestionIndex++;
        displayQuestion();
        // Don't stop timer, it continues running
    } else {
        clearInterval(timer);
        showQuizResults();
    }
}

function showQuizResults() {
    sessionStorage.removeItem('pausedQuiz');
    totalQuizTime = Math.floor((Date.now() - quizStartTime) / 1000);
    
    let correctCount = 0;
    currentQuestions.forEach((question, index) => {
        if (userAnswers[index] === question.correct) {
            correctCount++;
        }
    });
    
    const incorrectCount = currentQuestions.length - correctCount;
    const score = Math.round((correctCount / currentQuestions.length) * 100);
    
    
    saveQuizResult({
        category: currentCategory,
        difficulty: currentDifficulty,
        score: score,
        correctCount: correctCount,
        totalQuestions: currentQuestions.length,
        timeSpent: totalQuizTime,
        date: new Date().toISOString()
    });
    
    
    document.getElementById('final-score').textContent = score + '%';
    document.getElementById('correct-count').textContent = correctCount;
    document.getElementById('incorrect-count').textContent = incorrectCount;
    document.getElementById('accuracy').textContent = score + '%';
    
    
    const minutes = Math.floor(totalQuizTime / 60);
    const seconds = totalQuizTime % 60;
    document.getElementById('total-time').textContent = `${minutes}:${seconds.toString().padStart(2, '0')}`;
    
    
    const badge = getBadge(score);
    document.getElementById('badge-display').textContent = badge.emoji;
    document.getElementById('badge-title').textContent = badge.title;
    
    
    updateStartScreenStats();
    
    showScreen('results-screen');
}

function displayReview() {
    const container = document.getElementById('review-container');
    container.innerHTML = '';
    
    // Add total time summary at the top
    const minutes = Math.floor(totalQuizTime / 60);
    const seconds = totalQuizTime % 60;
    const totalTimeDisplay = `${minutes}:${seconds.toString().padStart(2, '0')}`;
    
    const summaryDiv = document.createElement('div');
    summaryDiv.className = 'review-summary';
    summaryDiv.innerHTML = `
        <div class="summary-item">
            <span class="summary-icon">⏱️</span>
            <span class="summary-label">Total Time:</span>
            <span class="summary-value">${totalTimeDisplay}</span>
        </div>
    `;
    container.appendChild(summaryDiv);
    
    currentQuestions.forEach((question, index) => {
        const userAnswer = userAnswers[index];
        const isCorrect = userAnswer === question.correct;
        const timeTaken = questionTimes[index] || 0;
        
        const reviewDiv = document.createElement('div');
        reviewDiv.className = `review-question ${isCorrect ? 'correct' : 'incorrect'}`;
        
        const userAnswerText = userAnswer !== undefined ? question.options[userAnswer] : 'No answer';
        const correctAnswerText = question.options[question.correct];
        
        reviewDiv.innerHTML = `
            <div class="review-q-header">
                <div class="review-q-number">Question ${index + 1} ${isCorrect ? '✓' : '✗'}</div>
                <div class="review-q-time">⏱️ ${timeTaken}s</div>
            </div>
            <div class="review-q-text">${question.question}</div>
            <div class="review-answers">
                ${!isCorrect ? `<div class="review-answer user-answer">✗ Your answer: ${userAnswerText}</div>` : ''}
                <div class="review-answer correct-answer">✓ Correct answer: ${correctAnswerText}</div>
            </div>
            ${!isCorrect ? `<div class="review-explanation" id="review-explanation-${index}">
                <div class="explanation-header">
                    <span class="explanation-icon">💡</span>
                    <strong>Why is this incorrect?</strong>
                </div>
                <div class="explanation-content">
                    <div class="explanation-loading">Loading explanation from Wikipedia...</div>
                </div>
            </div>` : ''}
        `;
        
        container.appendChild(reviewDiv);
        
        // Fetch explanation for incorrect answers
        if (!isCorrect) {
            fetchReviewExplanation(question, userAnswer, index);
        }
    });
}

async function fetchReviewExplanation(question, userAnswerIndex, questionIndex) {
    const explanation = await generateExplanation(question, userAnswerIndex);
    const explanationDiv = document.getElementById(`review-explanation-${questionIndex}`);
    if (explanationDiv) {
        explanationDiv.querySelector('.explanation-content').innerHTML = explanation;
    }
}

function generateReviewExplanation(question, userAnswerIndex) {
    const correctAnswer = question.options[question.correct];
    const wrongAnswer = userAnswerIndex !== undefined ? question.options[userAnswerIndex] : 'No answer';
    const category = currentCategory;
    
    const explanations = {
        science: `The correct answer is "${correctAnswer}" because this is a fundamental concept in ${category}. Your answer "${wrongAnswer}" is incorrect as it doesn't align with the established scientific principles related to this topic. Understanding the distinction between these concepts is crucial for grasping the core principles of ${category}. The correct answer represents the accurate scientific fact or theory that has been verified through research and experimentation.`,
        
        history: `The correct answer is "${correctAnswer}" as this is a verified historical fact. Your selection "${wrongAnswer}" is incorrect because historical records and documentation clearly establish different facts. Understanding the correct timeline, events, and figures in history helps us learn from the past. The correct answer is supported by historical evidence, primary sources, and scholarly consensus.`,
        
        sports: `The correct answer is "${correctAnswer}" based on official sports records and rules. Your answer "${wrongAnswer}" doesn't match the actual facts about this sporting event, rule, or achievement. In sports, accuracy in facts, statistics, and rules is essential. The correct answer reflects the true information as recorded in official sports databases and governing body regulations.`,
        
        technology: `The correct answer is "${correctAnswer}" because this accurately describes the technological concept or fact in question. Your answer "${wrongAnswer}" is incorrect as it misrepresents how this technology works or its characteristics. Understanding the correct technical details is important for working with and comprehending modern technology. The correct answer is based on technical specifications and industry standards.`,
        
        currentaffairs: `The correct answer is "${correctAnswer}" as this reflects the actual current events and facts. Your selection "${wrongAnswer}" is incorrect because it doesn't match the real-world events or information. Staying informed about current affairs requires accurate knowledge of recent events, policies, and developments. The correct answer is verified by reliable news sources and official reports.`,
        
        geography: `The correct answer is "${correctAnswer}" based on geographical facts and data. Your answer "${wrongAnswer}" is incorrect as it doesn't accurately represent the geographical information being asked. Understanding geography helps us comprehend the world's physical features, locations, and spatial relationships. The correct answer is confirmed by geographical surveys, maps, and official geographical databases.`,
        
        entertainment: `The correct answer is "${correctAnswer}" as this is the accurate information about this entertainment topic. Your selection "${wrongAnswer}" is incorrect because it doesn't match the actual facts about this movie, show, music, or entertainment event. Knowledge of entertainment history and facts enriches our cultural understanding. The correct answer is documented in entertainment databases and official records.`,
        
        business: `The correct answer is "${correctAnswer}" because this accurately represents the business concept, principle, or fact. Your answer "${wrongAnswer}" is incorrect as it misrepresents the business information being asked. Understanding correct business principles is crucial for success in the commercial world. The correct answer is based on established business practices, economic theories, and market realities.`,
        
        programming: `The correct answer is "${correctAnswer}" as this accurately describes the programming concept, syntax, or functionality. Your selection "${wrongAnswer}" is incorrect because it doesn't represent the correct programming principle or implementation. Understanding the correct programming concepts is essential for writing effective code. The correct answer follows the official language specifications and best practices in software development.`
    };
    
    return explanations[category] || `The correct answer is "${correctAnswer}" while your answer "${wrongAnswer}" is incorrect. Understanding the difference between these options is important for mastering this subject. The correct answer is based on verified facts and established knowledge in this field. Take time to review the correct answer and understand why it's the right choice for this question.`;
}

function getBadge(score) {
    if (score >= 90) return { emoji: '🏆', title: 'Quiz Master' };
    if (score >= 75) return { emoji: '🥇', title: 'Expert' };
    if (score >= 60) return { emoji: '🥈', title: 'Advanced' };
    if (score >= 40) return { emoji: '🥉', title: 'Intermediate' };
    return { emoji: '📚', title: 'Keep Learning' };
}


function saveQuizResult(result) {
    const currentUser = JSON.parse(sessionStorage.getItem('currentUser') || '{}');
    if (!currentUser.username) return;
    
    
    const enhancedResult = {
        ...result,
        id: Date.now(),
        username: currentUser.username,
        timestamp: Date.now(),
        language: currentCategory === 'programming' ? currentLanguage : undefined
    };
    
    const userHistory = JSON.parse(localStorage.getItem(`history_${currentUser.username}`) || '[]');
    userHistory.push(enhancedResult);
    
    
    if (userHistory.length > 50) {
        userHistory.splice(0, userHistory.length - 50);
    }
    
    localStorage.setItem(`history_${currentUser.username}`, JSON.stringify(userHistory));
    
    
    updateUserStats(currentUser.username, enhancedResult);
}

function updateUserStats(username, result) {
    const users = JSON.parse(localStorage.getItem('users') || '[]');
    const userIndex = users.findIndex(u => u.username === username);
    
    if (userIndex !== -1) {
        const user = users[userIndex];
        const history = JSON.parse(localStorage.getItem(`history_${username}`) || '[]');
        
        user.totalQuizzes = history.length;
        user.bestScore = Math.max(user.bestScore || 0, result.score);
        user.avgScore = Math.round(history.reduce((sum, quiz) => sum + quiz.score, 0) / history.length);
        user.lastActivity = new Date().toISOString();
        
        users[userIndex] = user;
        localStorage.setItem('users', JSON.stringify(users));
    }
}

function loadProfile() {
    const currentUser = JSON.parse(sessionStorage.getItem('currentUser') || '{}');
    if (!currentUser.username) return;

    const users = JSON.parse(localStorage.getItem('users') || '[]');
    const user = users.find(u => u.username === currentUser.username) || {};

    // Avatar
    const avatar = user.avatar || '\ud83e\uddd1';
    document.getElementById('profile-avatar').textContent = avatar;

    // Info card
    document.getElementById('profile-display-username').textContent = user.username || '\u2014';
    document.getElementById('profile-display-email').textContent = user.email || '\u2014';
    document.getElementById('profile-display-fullname').textContent = user.fullname || '\u2014';
    document.getElementById('profile-display-bio').textContent = user.bio || '\u2014';
    document.getElementById('profile-display-joined').textContent = user.createdAt
        ? new Date(user.createdAt).toLocaleDateString()
        : '\u2014';

    const userHistory = JSON.parse(localStorage.getItem(`history_${currentUser.username}`) || '[]');
    const totalQuizzes = userHistory.length;
    const avgScore = totalQuizzes > 0 ? Math.round(userHistory.reduce((sum, q) => sum + q.score, 0) / totalQuizzes) : 0;
    const bestScore = totalQuizzes > 0 ? Math.max(...userHistory.map(q => q.score)) : 0;

    document.getElementById('profile-total-quizzes').textContent = totalQuizzes;
    document.getElementById('profile-avg-score').textContent = avgScore + '%';
    document.getElementById('profile-best-score').textContent = bestScore + '%';

    displayQuizHistory(userHistory);
}

let selectedAvatar = '\ud83e\uddd1';

function openEditProfile() {
    const currentUser = JSON.parse(sessionStorage.getItem('currentUser') || '{}');
    const users = JSON.parse(localStorage.getItem('users') || '[]');
    const user = users.find(u => u.username === currentUser.username) || {};

    selectedAvatar = user.avatar || '\ud83e\uddd1';

    // Pre-fill form
    document.getElementById('ep-username').value = user.username || '';
    document.getElementById('ep-email').value = user.email || '';
    document.getElementById('ep-fullname').value = user.fullname || '';
    document.getElementById('ep-bio').value = user.bio || '';

    // Reset password section
    document.getElementById('ep-new-pw').value = '';
    document.getElementById('ep-confirm-pw').value = '';
    document.getElementById('pw-fields').style.display = 'none';
    document.getElementById('pw-toggle-icon').textContent = '\u25b6';
    document.getElementById('pw-strength-fill').style.width = '0';
    document.getElementById('pw-strength-fill').className = '';
    document.getElementById('pw-strength-label').textContent = '';
    document.getElementById('pw-match-msg').textContent = '';

    // Highlight current avatar
    document.querySelectorAll('.avatar-opt').forEach(opt => {
        opt.classList.toggle('selected', opt.textContent === selectedAvatar);
    });

    document.getElementById('edit-profile-modal').classList.add('active');
}

function togglePasswordSection() {
    const fields = document.getElementById('pw-fields');
    const icon = document.getElementById('pw-toggle-icon');
    const open = fields.style.display === 'none';
    fields.style.display = open ? 'block' : 'none';
    icon.textContent = open ? '\u25bc' : '\u25b6';
}

function toggleEye(inputId, btn) {
    const input = document.getElementById(inputId);
    const isText = input.type === 'text';
    input.type = isText ? 'password' : 'text';
    btn.textContent = isText ? '\ud83d\udc41' : '\ud83d\udeab';
}

function updateStrength(val) {
    const fill = document.getElementById('pw-strength-fill');
    const label = document.getElementById('pw-strength-label');
    let strength = 0;
    if (val.length >= 6) strength++;
    if (val.length >= 10) strength++;
    if (/[A-Z]/.test(val)) strength++;
    if (/[0-9]/.test(val)) strength++;
    if (/[^A-Za-z0-9]/.test(val)) strength++;
    const levels = [
        { w: '0%',   cls: '',         text: '' },
        { w: '25%',  cls: 'pw-weak',  text: 'Weak' },
        { w: '50%',  cls: 'pw-fair',  text: 'Fair' },
        { w: '75%',  cls: 'pw-good',  text: 'Good' },
        { w: '90%',  cls: 'pw-strong',text: 'Strong' },
        { w: '100%', cls: 'pw-strong',text: 'Very Strong' }
    ];
    const lvl = levels[Math.min(strength, 5)];
    fill.style.width = val.length === 0 ? '0' : lvl.w;
    fill.className = lvl.cls;
    label.textContent = val.length === 0 ? '' : lvl.text;
    label.className = 'pw-strength-label ' + lvl.cls;
    checkConfirm(document.getElementById('ep-confirm-pw').value);
}

function checkConfirm(val) {
    const newPw = document.getElementById('ep-new-pw').value;
    const msg = document.getElementById('pw-match-msg');
    if (!val) { msg.textContent = ''; return; }
    if (val === newPw) {
        msg.textContent = '\u2713 Passwords match';
        msg.className = 'pw-match-msg pw-match-ok';
    } else {
        msg.textContent = '\u2717 Passwords do not match';
        msg.className = 'pw-match-msg pw-match-err';
    }
}

function closeEditProfile() {
    document.getElementById('edit-profile-modal').classList.remove('active');
}

function selectAvatar(el) {
    document.querySelectorAll('.avatar-opt').forEach(o => o.classList.remove('selected'));
    el.classList.add('selected');
    selectedAvatar = el.textContent;
}

function submitEditProfile(event) {
    event.preventDefault();
    const newUsername = document.getElementById('ep-username').value.trim();
    const newEmail    = document.getElementById('ep-email').value.trim();
    const newFullname = document.getElementById('ep-fullname').value.trim();
    const newBio      = document.getElementById('ep-bio').value.trim();

    if (newUsername.length < 3) { showNotification('Username must be at least 3 characters', 'error'); return; }
    if (!newEmail.includes('@')) { showNotification('Please enter a valid email', 'error'); return; }

    const currentUser = JSON.parse(sessionStorage.getItem('currentUser') || '{}');
    const users = JSON.parse(localStorage.getItem('users') || '[]');
    const userIndex = users.findIndex(u => u.username === currentUser.username);
    if (userIndex === -1) { showNotification('User not found', 'error'); return; }

    // Check username/email conflicts with OTHER users
    const conflict = users.find((u, i) => i !== userIndex &&
        (u.username.toLowerCase() === newUsername.toLowerCase() || u.email.toLowerCase() === newEmail.toLowerCase()));
    if (conflict) {
        showNotification(conflict.username.toLowerCase() === newUsername.toLowerCase()
            ? 'Username already taken' : 'Email already in use', 'error');
        return;
    }

    // Password change (only if section was used)
    const newPw     = document.getElementById('ep-new-pw').value;
    const confirmPw = document.getElementById('ep-confirm-pw').value;
    const pwSectionOpen = document.getElementById('pw-fields').style.display !== 'none';

    if (pwSectionOpen && (newPw || confirmPw)) {
        if (newPw.length < 6) { showNotification('New password must be at least 6 characters', 'error'); return; }
        if (newPw !== confirmPw) { showNotification('New passwords do not match', 'error'); return; }
        users[userIndex].password = newPw;
    }

    const oldUsername = users[userIndex].username;

    // If username changed, migrate history key
    if (oldUsername !== newUsername) {
        const history = JSON.parse(localStorage.getItem(`history_${oldUsername}`) || '[]');
        localStorage.setItem(`history_${newUsername}`, JSON.stringify(history));
        localStorage.removeItem(`history_${oldUsername}`);
    }

    // Update user record
    users[userIndex] = { ...users[userIndex], username: newUsername, email: newEmail, fullname: newFullname, bio: newBio, avatar: selectedAvatar };
    localStorage.setItem('users', JSON.stringify(users));

    // Update session & localStorage auth keys
    const updatedUser = { ...JSON.parse(sessionStorage.getItem('currentUser')), username: newUsername, email: newEmail };
    sessionStorage.setItem('currentUser', JSON.stringify(updatedUser));
    localStorage.setItem('username', newUsername);
    localStorage.setItem('email', newEmail);

    closeEditProfile();
    loadProfile();
    showNotification('Profile updated successfully!', 'success');
}

function displayQuizHistory(history) {
    const container = document.getElementById('history-container');
    container.innerHTML = '';
    
    if (history.length === 0) {
        container.innerHTML = '<p style="text-align: center; color: #7f8c8d;">No quiz history yet. Start your first quiz!</p>';
        return;
    }
    
    
    const filterDiv = document.createElement('div');
    filterDiv.className = 'history-filters';
    filterDiv.innerHTML = `
        <select id="category-filter" onchange="filterHistory()">
            <option value="all">All Categories</option>
            <option value="science">Science</option>
            <option value="history">History</option>
            <option value="sports">Sports</option>
            <option value="technology">Technology</option>
            <option value="currentaffairs">Current Affairs</option>
            <option value="geography">Geography</option>
            <option value="entertainment">Entertainment</option>
            <option value="business">Business</option>
            <option value="programming">Programming</option>
        </select>
        <select id="sort-filter" onchange="filterHistory()">
            <option value="date">Sort by Date</option>
            <option value="score">Sort by Score</option>
            <option value="category">Sort by Category</option>
        </select>
        <button class="btn" onclick="clearHistory()" style="padding: 0.5rem 1rem; font-size: 0.9rem;">Clear History</button>
    `;
    container.appendChild(filterDiv);
    
    const historyList = document.createElement('div');
    historyList.id = 'history-list';
    container.appendChild(historyList);
    
    
    window.originalHistory = history;
    filterHistory();
}

function filterHistory() {
    const categoryFilter = document.getElementById('category-filter')?.value || 'all';
    const sortFilter = document.getElementById('sort-filter')?.value || 'date';
    const historyList = document.getElementById('history-list');
    
    if (!window.originalHistory || !historyList) return;
    
    let filteredHistory = [...window.originalHistory];
    
    
    if (categoryFilter !== 'all') {
        filteredHistory = filteredHistory.filter(quiz => quiz.category === categoryFilter);
    }
    
    
    filteredHistory.sort((a, b) => {
        switch(sortFilter) {
            case 'score':
                return b.score - a.score;
            case 'category':
                return a.category.localeCompare(b.category);
            default: // date
                return new Date(b.date) - new Date(a.date);
        }
    });
    
    
    historyList.innerHTML = '';
    const recentHistory = filteredHistory.slice(0, 20);
    
    recentHistory.forEach((quiz, index) => {
        const historyItem = document.createElement('div');
        historyItem.className = 'history-item';
        
        const date = new Date(quiz.date).toLocaleDateString();
        const time = Math.floor(quiz.timeSpent / 60) + ':' + (quiz.timeSpent % 60).toString().padStart(2, '0');
        const scoreClass = quiz.score >= 80 ? 'excellent' : quiz.score >= 60 ? 'good' : 'needs-improvement';
        
        historyItem.innerHTML = `
            <div class="history-rank">#${index + 1}</div>
            <div class="history-content">
                <div class="history-category">${quiz.category.charAt(0).toUpperCase() + quiz.category.slice(1)}</div>
                <div class="history-details">
                    <span class="history-difficulty">${quiz.difficulty.toUpperCase()}</span>
                    <span class="history-score ${scoreClass}">${quiz.score}%</span>
                    <span class="history-questions">${quiz.correctCount}/${quiz.totalQuestions}</span>
                    <span class="history-time">${time}</span>
                    <span class="history-date">${date}</span>
                </div>
            </div>
        `;
        
        historyList.appendChild(historyItem);
    });
    
    if (recentHistory.length === 0) {
        historyList.innerHTML = '<p style="text-align: center; color: #7f8c8d;">No quizzes found for selected filters.</p>';
    }
}

function clearHistory() {
    if (confirm('Are you sure you want to clear your quiz history? This cannot be undone.')) {
        const currentUser = JSON.parse(sessionStorage.getItem('currentUser') || '{}');
        if (currentUser.username) {
            localStorage.removeItem(`history_${currentUser.username}`);
            displayQuizHistory([]);
            updateStartScreenStats();
            showNotification('Quiz history cleared successfully!', 'success');
        }
    }
}

function showNotification(message, type = 'success') {
    const notification = document.createElement('div');
    notification.className = 'notification';
    notification.textContent = message;
    notification.style.cssText = `
        position: fixed;
        top: 20px;
        right: 20px;
        background: ${type === 'success' ? '#2ecc71' : '#e74c3c'};
        color: white;
        padding: 1rem 2rem;
        border-radius: 10px;
        z-index: 1000;
        box-shadow: 0 10px 30px rgba(0,0,0,0.3);
    `;
    
    document.body.appendChild(notification);
    
    setTimeout(() => {
        notification.remove();
    }, 3000);
}

function updateStartScreenStats() {
    const currentUser = JSON.parse(sessionStorage.getItem('currentUser') || '{}');
    if (!currentUser.username) return;
    
    const userHistory = JSON.parse(localStorage.getItem(`history_${currentUser.username}`) || '[]');
    
    const totalQuizzes = userHistory.length;
    const avgScore = totalQuizzes > 0 ? Math.round(userHistory.reduce((sum, quiz) => sum + quiz.score, 0) / totalQuizzes) : 0;
    

    const categoryStats = {};
    userHistory.forEach(quiz => {
        if (!categoryStats[quiz.category]) {
            categoryStats[quiz.category] = { total: 0, sum: 0 };
        }
        categoryStats[quiz.category].total++;
        categoryStats[quiz.category].sum += quiz.score;
    });
    
    let bestCategory = '-';
    let bestAvg = 0;
    Object.keys(categoryStats).forEach(category => {
        const avg = categoryStats[category].sum / categoryStats[category].total;
        if (avg > bestAvg) {
            bestAvg = avg;
            bestCategory = category.charAt(0).toUpperCase() + category.slice(1);
        }
    });
    
    
    document.getElementById('total-quizzes').textContent = totalQuizzes;
    document.getElementById('avg-score').textContent = avgScore + '%';
    document.getElementById('best-category').textContent = bestCategory;
}


document.addEventListener('DOMContentLoaded', function() {
    updateStartScreenStats();
});

// Social Features
function downloadPDF() {
    const { jsPDF } = window.jspdf;
    const doc = new jsPDF();
    
    const currentUser = JSON.parse(sessionStorage.getItem('currentUser') || '{}');
    const score = document.getElementById('final-score').textContent;
    const correctCount = document.getElementById('correct-count').textContent;
    const incorrectCount = document.getElementById('incorrect-count').textContent;
    const totalTime = document.getElementById('total-time').textContent;
    const accuracy = document.getElementById('accuracy').textContent;
    const badge = document.getElementById('badge-title').textContent;
    const date = new Date().toLocaleDateString();
    
    doc.setFillColor(30, 42, 58);
    doc.rect(0, 0, 210, 40, 'F');
    
    doc.setTextColor(255, 255, 255);
    doc.setFontSize(24);
    doc.setFont(undefined, 'bold');
    doc.text('Quiz Results Certificate', 105, 20, { align: 'center' });
    
    doc.setFontSize(12);
    doc.setFont(undefined, 'normal');
    doc.text('Assessment & Evaluation System', 105, 30, { align: 'center' });
    
    doc.setTextColor(0, 0, 0);
    doc.setFontSize(14);
    doc.setFont(undefined, 'bold');
    doc.text('Student Information', 20, 55);
    
    doc.setFontSize(11);
    doc.setFont(undefined, 'normal');
    doc.text(`Name: ${currentUser.username || 'Student'}`, 20, 65);
    doc.text(`Date: ${date}`, 20, 72);
    doc.text(`Category: ${currentCategory.charAt(0).toUpperCase() + currentCategory.slice(1)}`, 20, 79);
    doc.text(`Difficulty: ${currentDifficulty.toUpperCase()}`, 20, 86);
    
    doc.setFontSize(14);
    doc.setFont(undefined, 'bold');
    doc.text('Performance Summary', 20, 105);
    
    doc.setFillColor(39, 174, 96);
    doc.rect(20, 112, 170, 25, 'F');
    doc.setTextColor(255, 255, 255);
    doc.setFontSize(28);
    doc.setFont(undefined, 'bold');
    doc.text(`Score: ${score}`, 105, 128, { align: 'center' });
    
    doc.setTextColor(0, 0, 0);
    doc.setFontSize(11);
    doc.setFont(undefined, 'normal');
    
    const stats = [
        ['Correct Answers:', correctCount],
        ['Incorrect Answers:', incorrectCount],
        ['Total Questions:', currentQuestions.length],
        ['Time Taken:', totalTime],
        ['Accuracy:', accuracy],
        ['Achievement:', badge]
    ];
    
    let yPos = 150;
    stats.forEach(([label, value]) => {
        doc.setFont(undefined, 'bold');
        doc.text(label, 20, yPos);
        doc.setFont(undefined, 'normal');
        doc.text(String(value), 80, yPos);
        yPos += 8;
    });
    
    doc.setFontSize(14);
    doc.setFont(undefined, 'bold');
    doc.text('Question Review', 20, yPos + 10);
    
    yPos += 20;
    doc.setFontSize(9);
    
    currentQuestions.forEach((question, index) => {
        if (yPos > 270) {
            doc.addPage();
            yPos = 20;
        }
        
        const userAnswer = userAnswers[index];
        const isCorrect = userAnswer === question.correct;
        
        doc.setFont(undefined, 'bold');
        doc.text(`Q${index + 1}: ${question.question.substring(0, 80)}${question.question.length > 80 ? '...' : ''}`, 20, yPos);
        
        yPos += 6;
        doc.setFont(undefined, 'normal');
        
        if (isCorrect) {
            doc.setTextColor(39, 174, 96);
            doc.text(`✓ Correct: ${question.options[question.correct]}`, 25, yPos);
        } else {
            doc.setTextColor(231, 76, 60);
            doc.text(`✗ Your answer: ${userAnswer !== undefined ? question.options[userAnswer] : 'No answer'}`, 25, yPos);
            yPos += 6;
            doc.setTextColor(39, 174, 96);
            doc.text(`✓ Correct: ${question.options[question.correct]}`, 25, yPos);
        }
        
        doc.setTextColor(0, 0, 0);
        yPos += 10;
    });
    
    doc.setFontSize(8);
    doc.setTextColor(128, 128, 128);
    const pageCount = doc.internal.getNumberOfPages();
    for (let i = 1; i <= pageCount; i++) {
        doc.setPage(i);
        doc.text(`Page ${i} of ${pageCount}`, 105, 290, { align: 'center' });
        doc.text('Generated by Assessment & Evaluation System', 105, 285, { align: 'center' });
    }
    
    const filename = `Quiz_Results_${currentCategory}_${date.replace(/\//g, '-')}.pdf`;
    doc.save(filename);
    
    showNotification('PDF downloaded successfully!', 'success');
}

function printResults() {
    const printWindow = window.open('', '_blank');
    const currentUser = JSON.parse(sessionStorage.getItem('currentUser') || '{}');
    const score = document.getElementById('final-score').textContent;
    const correctCount = document.getElementById('correct-count').textContent;
    const incorrectCount = document.getElementById('incorrect-count').textContent;
    const totalTime = document.getElementById('total-time').textContent;
    const accuracy = document.getElementById('accuracy').textContent;
    const badge = document.getElementById('badge-title').textContent;
    const date = new Date().toLocaleDateString();
    
    let questionsHTML = '';
    currentQuestions.forEach((question, index) => {
        const userAnswer = userAnswers[index];
        const isCorrect = userAnswer === question.correct;
        
        questionsHTML += `
            <div style="margin-bottom: 20px; padding: 15px; background: ${isCorrect ? '#e8f5e9' : '#ffebee'}; border-left: 4px solid ${isCorrect ? '#4caf50' : '#f44336'}; border-radius: 4px;">
                <div style="font-weight: bold; margin-bottom: 8px;">Question ${index + 1}: ${question.question}</div>
                ${isCorrect ? 
                    `<div style="color: #4caf50;">✓ Correct: ${question.options[question.correct]}</div>` :
                    `<div style="color: #f44336;">✗ Your answer: ${userAnswer !== undefined ? question.options[userAnswer] : 'No answer'}</div>
                     <div style="color: #4caf50; margin-top: 4px;">✓ Correct: ${question.options[question.correct]}</div>`
                }
            </div>
        `;
    });
    
    printWindow.document.write(`
        <!DOCTYPE html>
        <html>
        <head>
            <title>Quiz Results - ${currentCategory}</title>
            <style>
                body { font-family: Arial, sans-serif; padding: 20px; max-width: 800px; margin: 0 auto; }
                .header { background: #1e2a3a; color: white; padding: 30px; text-align: center; border-radius: 8px; margin-bottom: 30px; }
                .header h1 { margin: 0; font-size: 28px; }
                .header p { margin: 10px 0 0 0; opacity: 0.9; }
                .info-section { background: #f5f5f5; padding: 20px; border-radius: 8px; margin-bottom: 20px; }
                .info-row { display: flex; justify-content: space-between; margin-bottom: 10px; }
                .info-label { font-weight: bold; }
                .score-box { background: #4caf50; color: white; padding: 20px; text-align: center; border-radius: 8px; margin: 20px 0; }
                .score-box h2 { margin: 0; font-size: 48px; }
                .stats-grid { display: grid; grid-template-columns: repeat(3, 1fr); gap: 15px; margin: 20px 0; }
                .stat-card { background: #f5f5f5; padding: 15px; text-align: center; border-radius: 8px; }
                .stat-number { font-size: 24px; font-weight: bold; color: #1e2a3a; }
                .stat-label { color: #666; margin-top: 5px; }
                h3 { color: #1e2a3a; border-bottom: 2px solid #1e2a3a; padding-bottom: 10px; }
                @media print { .no-print { display: none; } }
            </style>
        </head>
        <body>
            <div class="header">
                <h1>🏆 Quiz Results Certificate</h1>
                <p>Assessment & Evaluation System</p>
            </div>
            
            <div class="info-section">
                <div class="info-row"><span class="info-label">Student:</span><span>${currentUser.username || 'Student'}</span></div>
                <div class="info-row"><span class="info-label">Date:</span><span>${date}</span></div>
                <div class="info-row"><span class="info-label">Category:</span><span>${currentCategory.charAt(0).toUpperCase() + currentCategory.slice(1)}</span></div>
                <div class="info-row"><span class="info-label">Difficulty:</span><span>${currentDifficulty.toUpperCase()}</span></div>
            </div>
            
            <div class="score-box">
                <h2>${score}</h2>
                <div>Final Score</div>
            </div>
            
            <div class="stats-grid">
                <div class="stat-card">
                    <div class="stat-number">${correctCount}</div>
                    <div class="stat-label">Correct</div>
                </div>
                <div class="stat-card">
                    <div class="stat-number">${incorrectCount}</div>
                    <div class="stat-label">Incorrect</div>
                </div>
                <div class="stat-card">
                    <div class="stat-number">${totalTime}</div>
                    <div class="stat-label">Time</div>
                </div>
            </div>
            
            <div style="text-align: center; margin: 20px 0; padding: 15px; background: #fff3cd; border-radius: 8px;">
                <div style="font-size: 18px; font-weight: bold; color: #856404;">Achievement: ${badge}</div>
            </div>
            
            <h3>Question Review</h3>
            ${questionsHTML}
            
            <div style="margin-top: 40px; padding-top: 20px; border-top: 2px solid #ddd; text-align: center; color: #666;">
                <p>Generated on ${new Date().toLocaleString()}</p>
                <p>Assessment & Evaluation System</p>
            </div>
            
            <div class="no-print" style="text-align: center; margin-top: 20px;">
                <button onclick="window.print()" style="background: #1e2a3a; color: white; border: none; padding: 12px 24px; border-radius: 8px; cursor: pointer; font-size: 16px;">🖨️ Print</button>
                <button onclick="window.close()" style="background: #95a5a6; color: white; border: none; padding: 12px 24px; border-radius: 8px; cursor: pointer; font-size: 16px; margin-left: 10px;">Close</button>
            </div>
        </body>
        </html>
    `);
    
    printWindow.document.close();
    showNotification('Print preview opened!', 'success');
}

function challengeFriend() {
    document.getElementById('challenge-modal').classList.add('active');
    document.getElementById('friend-phone').value = '';
    document.getElementById('friend-name').value = '';
}

function closeModal() {
    document.getElementById('challenge-modal').classList.remove('active');
}

async function sendChallenge(event) {
    event.preventDefault();
    
    const currentUser = JSON.parse(sessionStorage.getItem('currentUser') || '{}');
    const friendPhone = document.getElementById('friend-phone').value;
    const friendName = document.getElementById('friend-name').value || 'Friend';
    const score = document.getElementById('final-score').textContent;
    const correctCount = document.getElementById('correct-count').textContent;
    const totalQuestions = currentQuestions.length;
    
    // Validate phone number
    const phoneRegex = /^[+]?[(]?[0-9]{3}[)]?[-\s.]?[0-9]{3}[-\s.]?[0-9]{4,6}$/;
    if (!phoneRegex.test(friendPhone)) {
        showNotification('Please enter a valid phone number', 'error');
        return;
    }
    
    // Show sending status
    const sendBtn = event.target.querySelector('button[type="submit"]');
    const originalText = sendBtn.innerHTML;
    sendBtn.innerHTML = '📤 Sending...';
    sendBtn.disabled = true;
    
    try {
        // Send SMS notification
        await sendSMSChallenge(friendPhone, friendName, currentUser.username, score, correctCount, totalQuestions);
        
        // Save challenge data
        const challengeData = {
            id: Date.now(),
            from: currentUser.username || 'A friend',
            toPhone: friendPhone,
            toName: friendName,
            category: currentCategory,
            difficulty: currentDifficulty,
            score: parseInt(score),
            correctCount: correctCount,
            totalQuestions: totalQuestions,
            timestamp: Date.now(),
            date: new Date().toISOString()
        };
        
        const challenges = JSON.parse(localStorage.getItem('challenges') || '[]');
        challenges.push(challengeData);
        localStorage.setItem('challenges', JSON.stringify(challenges));
        
        closeModal();
        showNotification(`Challenge sent to ${friendName} at ${friendPhone}!`, 'success');
    } catch (error) {
        showNotification('Failed to send challenge. Please try again.', 'error');
    } finally {
        sendBtn.innerHTML = originalText;
        sendBtn.disabled = false;
    }
}

async function sendSMSChallenge(phone, name, fromUser, score, correct, total) {
    const message = `🎯 Quiz Challenge from ${fromUser}!\n\nHi ${name}, ${fromUser} scored ${score} (${correct}/${total}) in ${currentCategory.toUpperCase()} quiz!\n\nCan you beat this score?\n\nTake the challenge at: ${window.location.origin}${window.location.pathname}`;
    
    // Check if real SMS is enabled
    if (typeof SMS_CONFIG !== 'undefined' && SMS_CONFIG.ENABLE_REAL_SMS) {
        // Use local server to avoid CORS
        if (SMS_CONFIG.LOCAL_SERVER_URL) {
            try {
                const response = await fetch(SMS_CONFIG.LOCAL_SERVER_URL, {
                    method: 'POST',
                    headers: {
                        'Content-Type': 'application/json'
                    },
                    body: JSON.stringify({
                        to: phone,
                        message: message
                    })
                });
                
                const data = await response.json();
                if (data.success) {
                    return { success: true, message: 'SMS sent successfully!' };
                } else {
                    throw new Error(data.error || 'Failed to send SMS');
                }
            } catch (error) {
                console.error('Server Error:', error);
                throw error;
            }
        }
        
        // Fallback to Twilio Function
        if (SMS_CONFIG.TWILIO_FUNCTION_URL && SMS_CONFIG.TWILIO_FUNCTION_URL !== 'YOUR_TWILIO_FUNCTION_URL_HERE') {
            try {
                const response = await fetch(SMS_CONFIG.TWILIO_FUNCTION_URL, {
                    method: 'POST',
                    headers: {
                        'Content-Type': 'application/json'
                    },
                    body: JSON.stringify({
                        to: phone,
                        message: message
                    })
                });
                
                const data = await response.json();
                if (data.success) {
                    return { success: true, message: 'SMS sent successfully via Twilio' };
                } else {
                    throw new Error(data.error || 'Failed to send SMS');
                }
            } catch (error) {
                console.error('Twilio Function Error:', error);
                throw error;
            }
        }
    }
    
    // Fallback: Simulate SMS sending
    return new Promise((resolve) => {
        setTimeout(() => {
            console.log('=== SIMULATED SMS ===');
            console.log('To:', phone);
            console.log('Message:', message);
            console.log('====================');
            resolve({ success: true, message: 'SMS simulated (Start server: npm start)' });
        }, 1500);
    });
}

// Analytics Dashboard
let analyticsCharts = {};

function showAnalytics() {
    showScreen('analytics-screen');
    updateAnalytics();
}

function updateAnalytics() {
    const currentUser = JSON.parse(sessionStorage.getItem('currentUser') || '{}');
    if (!currentUser.username) return;
    
    const userHistory = JSON.parse(localStorage.getItem(`history_${currentUser.username}`) || '[]');
    const timeFilter = document.getElementById('time-filter')?.value || 'all';
    
    let filteredHistory = filterByTime(userHistory, timeFilter);
    
    if (filteredHistory.length === 0) {
        document.getElementById('analytics-avg').textContent = '0%';
        document.getElementById('analytics-trend').textContent = '+0%';
        document.getElementById('analytics-best').textContent = '0%';
        document.getElementById('analytics-total').textContent = '0';
        return;
    }
    
    // Calculate summary stats
    const avgScore = Math.round(filteredHistory.reduce((sum, q) => sum + q.score, 0) / filteredHistory.length);
    const bestScore = Math.max(...filteredHistory.map(q => q.score));
    const totalQuizzes = filteredHistory.length;
    
    // Calculate trend
    const recentHalf = filteredHistory.slice(Math.floor(filteredHistory.length / 2));
    const oldHalf = filteredHistory.slice(0, Math.floor(filteredHistory.length / 2));
    const recentAvg = oldHalf.length > 0 ? Math.round(recentHalf.reduce((sum, q) => sum + q.score, 0) / recentHalf.length) : avgScore;
    const oldAvg = oldHalf.length > 0 ? Math.round(oldHalf.reduce((sum, q) => sum + q.score, 0) / oldHalf.length) : avgScore;
    const trend = recentAvg - oldAvg;
    
    document.getElementById('analytics-avg').textContent = avgScore + '%';
    document.getElementById('analytics-trend').textContent = (trend >= 0 ? '+' : '') + trend + '%';
    document.getElementById('analytics-trend').style.color = trend >= 0 ? '#27ae60' : '#e74c3c';
    document.getElementById('analytics-best').textContent = bestScore + '%';
    document.getElementById('analytics-total').textContent = totalQuizzes;
    
    // Create charts
    createLineChart(filteredHistory);
    createPieChart(filteredHistory);
    createBarChart(filteredHistory);
    createComparisonChart(filteredHistory);
    
    // Generate insights
    generateInsights(filteredHistory);
}

function filterByTime(history, filter) {
    if (filter === 'all') return history;
    
    const now = Date.now();
    const dayMs = 24 * 60 * 60 * 1000;
    const cutoff = filter === 'week' ? now - (7 * dayMs) : now - (30 * dayMs);
    
    return history.filter(q => new Date(q.date).getTime() > cutoff);
}

function createLineChart(history) {
    const ctx = document.getElementById('lineChart');
    if (!ctx) return;
    
    if (analyticsCharts.line) analyticsCharts.line.destroy();
    
    const sortedHistory = [...history].sort((a, b) => new Date(a.date) - new Date(b.date));
    const labels = sortedHistory.map((q, i) => `Quiz ${i + 1}`);
    const data = sortedHistory.map(q => q.score);
    
    analyticsCharts.line = new Chart(ctx, {
        type: 'line',
        data: {
            labels: labels,
            datasets: [{
                label: 'Score %',
                data: data,
                borderColor: '#3498db',
                backgroundColor: 'rgba(52, 152, 219, 0.1)',
                tension: 0.4,
                fill: true
            }]
        },
        options: {
            responsive: true,
            maintainAspectRatio: true,
            plugins: {
                legend: { display: false }
            },
            scales: {
                y: {
                    beginAtZero: true,
                    max: 100
                }
            }
        }
    });
}

function createPieChart(history) {
    const ctx = document.getElementById('pieChart');
    if (!ctx) return;
    
    if (analyticsCharts.pie) analyticsCharts.pie.destroy();
    
    const categoryCount = {};
    history.forEach(q => {
        categoryCount[q.category] = (categoryCount[q.category] || 0) + 1;
    });
    
    const labels = Object.keys(categoryCount).map(c => c.charAt(0).toUpperCase() + c.slice(1));
    const data = Object.values(categoryCount);
    
    analyticsCharts.pie = new Chart(ctx, {
        type: 'pie',
        data: {
            labels: labels,
            datasets: [{
                data: data,
                backgroundColor: [
                    '#3498db', '#e74c3c', '#f39c12', '#27ae60',
                    '#9b59b6', '#1abc9c', '#e67e22', '#34495e'
                ]
            }]
        },
        options: {
            responsive: true,
            maintainAspectRatio: true,
            plugins: {
                legend: { position: 'bottom' }
            }
        }
    });
}

function createBarChart(history) {
    const ctx = document.getElementById('barChart');
    if (!ctx) return;
    
    if (analyticsCharts.bar) analyticsCharts.bar.destroy();
    
    const categoryScores = {};
    history.forEach(q => {
        if (!categoryScores[q.category]) {
            categoryScores[q.category] = { total: 0, count: 0 };
        }
        categoryScores[q.category].total += q.score;
        categoryScores[q.category].count++;
    });
    
    const labels = Object.keys(categoryScores).map(c => c.charAt(0).toUpperCase() + c.slice(1));
    const data = Object.values(categoryScores).map(s => Math.round(s.total / s.count));
    
    analyticsCharts.bar = new Chart(ctx, {
        type: 'bar',
        data: {
            labels: labels,
            datasets: [{
                label: 'Average Score %',
                data: data,
                backgroundColor: '#667eea'
            }]
        },
        options: {
            responsive: true,
            maintainAspectRatio: true,
            plugins: {
                legend: { display: false }
            },
            scales: {
                y: {
                    beginAtZero: true,
                    max: 100
                }
            }
        }
    });
}

function createComparisonChart(history) {
    const ctx = document.getElementById('comparisonChart');
    if (!ctx) return;
    
    if (analyticsCharts.comparison) analyticsCharts.comparison.destroy();
    
    const userAvg = Math.round(history.reduce((sum, q) => sum + q.score, 0) / history.length);
    const globalAvg = 75; // Simulated global average
    
    analyticsCharts.comparison = new Chart(ctx, {
        type: 'bar',
        data: {
            labels: ['Your Average', 'Global Average'],
            datasets: [{
                label: 'Score %',
                data: [userAvg, globalAvg],
                backgroundColor: ['#27ae60', '#95a5a6']
            }]
        },
        options: {
            responsive: true,
            maintainAspectRatio: true,
            plugins: {
                legend: { display: false }
            },
            scales: {
                y: {
                    beginAtZero: true,
                    max: 100
                }
            }
        }
    });
}

function generateInsights(history) {
    const container = document.getElementById('insights-container');
    if (!container) return;
    
    container.innerHTML = '';
    
    // Category analysis
    const categoryScores = {};
    history.forEach(q => {
        if (!categoryScores[q.category]) {
            categoryScores[q.category] = { total: 0, count: 0 };
        }
        categoryScores[q.category].total += q.score;
        categoryScores[q.category].count++;
    });
    
    const categoryAvgs = Object.entries(categoryScores).map(([cat, data]) => ({
        category: cat,
        avg: Math.round(data.total / data.count)
    })).sort((a, b) => b.avg - a.avg);
    
    // Best category
    if (categoryAvgs.length > 0) {
        const best = categoryAvgs[0];
        container.innerHTML += `
            <div class="insight-item strength">
                <div class="insight-title">💪 Strength: ${best.category.charAt(0).toUpperCase() + best.category.slice(1)}</div>
                <div class="insight-text">You excel in this category with an average score of ${best.avg}%</div>
            </div>
        `;
    }
    
    // Weakest category
    if (categoryAvgs.length > 1) {
        const weakest = categoryAvgs[categoryAvgs.length - 1];
        container.innerHTML += `
            <div class="insight-item weakness">
                <div class="insight-title">📚 Area for Improvement: ${weakest.category.charAt(0).toUpperCase() + weakest.category.slice(1)}</div>
                <div class="insight-text">Focus on this category to improve. Current average: ${weakest.avg}%</div>
            </div>
        `;
    }
    
    // Recent performance
    const recent5 = history.slice(-5);
    const recentAvg = Math.round(recent5.reduce((sum, q) => sum + q.score, 0) / recent5.length);
    const overallAvg = Math.round(history.reduce((sum, q) => sum + q.score, 0) / history.length);
    
    if (recentAvg > overallAvg) {
        container.innerHTML += `
            <div class="insight-item strength">
                <div class="insight-title">📈 Improving Trend</div>
                <div class="insight-text">Your recent performance (${recentAvg}%) is better than your overall average (${overallAvg}%). Keep it up!</div>
            </div>
        `;
    } else if (recentAvg < overallAvg - 5) {
        container.innerHTML += `
            <div class="insight-item weakness">
                <div class="insight-title">📉 Recent Dip</div>
                <div class="insight-text">Your recent scores (${recentAvg}%) are below your average (${overallAvg}%). Consider reviewing the material.</div>
            </div>
        `;
    }
    
    // Consistency
    const scores = history.map(q => q.score);
    const variance = scores.reduce((sum, score) => sum + Math.pow(score - overallAvg, 2), 0) / scores.length;
    const stdDev = Math.sqrt(variance);
    
    if (stdDev < 10) {
        container.innerHTML += `
            <div class="insight-item strength">
                <div class="insight-title">🎯 Consistent Performance</div>
                <div class="insight-text">Your scores are very consistent, showing stable understanding across topics.</div>
            </div>
        `;
    }
}

