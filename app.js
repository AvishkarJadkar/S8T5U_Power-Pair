// Marathi Learning Platform - Main Application Logic
class MarathiLearningApp {
    constructor() {
        this.currentPage = 'home';
        this.currentPhraseIndex = 0;
        this.currentQuizIndex = 0;
        this.currentScore = 0;
        this.totalQuestions = 0;
        this.completedPhrases = [];
        this.isRecording = false;
        this.mediaRecorder = null;
        this.audioChunks = [];
        
        // Initialize app
        this.init();
    }

    init() {
        // Load saved progress
        this.loadProgress();
        
        // Set up event listeners
        this.setupEventListeners();
        
        // Initialize first page
        this.showPage('home');
        
        // Update progress displays
        this.updateProgressDisplays();
        
        console.log('Marathi Learning App initialized successfully!');
    }

    setupEventListeners() {
        // Handle browser back button
        window.addEventListener('popstate', (e) => {
            if (e.state && e.state.page) {
                this.showPage(e.state.page);
            }
        });

        // Auto-save progress periodically
        setInterval(() => {
            this.saveProgress();
        }, 30000); // Save every 30 seconds
    }

    // Page Navigation
    showPage(pageId) {
        // Hide all pages
        document.querySelectorAll('.page').forEach(page => {
            page.classList.remove('active');
        });

        // Show target page
        const targetPage = document.getElementById(pageId);
        if (targetPage) {
            targetPage.classList.add('active');
            this.currentPage = pageId;
            
            // Update browser history
            history.pushState({page: pageId}, '', #${pageId});
            
            // Show/hide back button
            this.updateBackButton();
            
            // Initialize page-specific content
            this.initializePage(pageId);
        }
    }

    initializePage(pageId) {
        switch(pageId) {
            case 'phrases':
                this.initializePhrasesPage();
                break;
            case 'quiz':
                this.initializeQuizPage();
                break;
            case 'progress':
                this.updateProgressDisplays();
                break;
            case 'roleplay':
                this.initializeRolePlayPage();
                break;
            case 'culture':
                this.initializeCulturePage();
                break;
            case 'community':
                this.initializeCommunityPage();
                break;
        }
    }

    updateBackButton() {
        const backBtn = document.querySelector('.back-btn');
        if (this.currentPage === 'home') {
            backBtn.style.display = 'none';
        } else {
            backBtn.style.display = 'block';
        }
    }

    // Phrases Learning Module
    initializePhrasesPage() {
        const container = document.getElementById('phrase-container');
        if (!container) return;

        container.innerHTML = '';
        
        // Show first 5 phrases for beginners
        const phrasesToShow = marathiPhrases.slice(0, 5);
        
        phrasesToShow.forEach((phrase, index) => {
            const phraseCard = this.createPhraseCard(phrase, index);
            container.appendChild(phraseCard);
        });

        this.updatePhraseProgress();
    }

    createPhraseCard(phrase, index) {
        const card = document.createElement('div');
        card.className = phrase-card ${this.completedPhrases.includes(phrase.id) ? 'completed' : ''};
        card.innerHTML = `
            <div class="phrase-english">${phrase.english}</div>
            <div class="phrase-marathi">${phrase.marathi}</div>
            <div class="pronunciation">${phrase.pronunciation}</div>
            <div class="usage-note">
                <strong>Usage:</strong> ${phrase.usage}
            </div>
            <div class="audio-controls">
                <button class="audio-btn" onclick="app.playAudio('${phrase.marathi}')">
                    <i class="fas fa-play"></i> Play
                </button>
                <button class="record-btn" onclick="app.toggleRecording(${phrase.id})">
                    <i class="fas fa-microphone"></i>
                </button>
                <button class="btn" onclick="app.markPhraseComplete(${phrase.id})">
                    <i class="fas fa-check"></i> Got it!
                </button>
            </div>
        `;
        return card;
    }

    startPhraseLesson() {
        const container = document.getElementById('phrase-container');
        if (container.children.length === 0) {
            this.initializePhrasesPage();
        }
        
        // Scroll to first incomplete phrase
        const firstIncomplete = container.querySelector('.phrase-card:not(.completed)');
        if (firstIncomplete) {
            firstIncomplete.scrollIntoView({ behavior: 'smooth', block: 'center' });
            firstIncomplete.style.border = '3px solid #FF6B35';
            setTimeout(() => {
                firstIncomplete.style.border = '';
            }, 2000);
        }
    }

    markPhraseComplete(phraseId) {
        if (!this.completedPhrases.includes(phraseId)) {
            this.completedPhrases.push(phraseId);
            this.addPoints(10);
            this.showFeedback('Great job! You completed a phrase!', 'success');
            this.checkAchievements();
        }

        // Update UI
        const phraseCard = document.querySelector(`button[onclick*="${phraseId}"]`)?.closest('.phrase-card');
        if (phraseCard) {
            phraseCard.classList.add('completed');
        }

        this.updatePhraseProgress();
        this.saveProgress();
    }

    updatePhraseProgress() {
        const progressBar = document.querySelector('#phrases .progress-fill');
        const progressText = document.getElementById('progress-text');
        
        if (progressBar && progressText) {
            const completed = this.completedPhrases.length;
            const total = 5; // First 5 phrases
            const percentage = Math.min((completed / total) * 100, 100);
            
            progressBar.style.width = ${percentage}%;
            progressText.textContent = Progress: ${completed}/${total} phrases completed;
        }
    }

    // Quiz Module
    initializeQuizPage() {
        const container = document.getElementById('quiz-container');
        const scoreDisplay = document.getElementById('quiz-score');
        
        if (container) {
            container.innerHTML = `
                <div class="quiz-instructions">
                    <h3>📚 Ready to test your Marathi knowledge?</h3>
                    <p>Answer questions about phrases, culture, and traditions you've learned!</p>
                </div>
            `;
        }

        if (scoreDisplay) {
            scoreDisplay.textContent = Score: ${this.currentScore}/${this.totalQuestions};
        }
    }

    startQuiz() {
        this.currentQuizIndex = 0;
        this.currentScore = 0;
        this.totalQuestions = Math.min(quizQuestions.length, 5);
        
        this.showNextQuestion();
    }

    showNextQuestion() {
        const container = document.getElementById('quiz-container');
        if (!container || this.currentQuizIndex >= this.totalQuestions) {
            this.completeQuiz();
            return;
        }

        const question = quizQuestions[this.currentQuizIndex];
        container.innerHTML = `
            <div class="quiz-question">
                <h3>Question ${this.currentQuizIndex + 1} of ${this.totalQuestions}</h3>
                <p class="question-text">${question.question}</p>
                <div class="quiz-options">
                    ${question.options.map((option, index) => `
                        <button class="quiz-option" onclick="app.selectQuizOption(${index}, ${question.correct})">
                            ${option}
                        </button>
                    `).join('')}
                </div>
                <div class="quiz-explanation" id="explanation" style="display: none;">
                    ${question.explanation}
                </div>
            </div>
        `;
    }

    selectQuizOption(selectedIndex, correctIndex) {
        const options = document.querySelectorAll('.quiz-option');
        const explanation = document.getElementById('explanation');
        
        // Disable all options
        options.forEach(option => option.disabled = true);
        
        // Show correct/incorrect styling
        options[selectedIndex].classList.add(selectedIndex === correctIndex ? 'correct' : 'incorrect');
        if (selectedIndex !== correctIndex) {
            options[correctIndex].classList.add('correct');
        }

        // Update score
        if (selectedIndex === correctIndex) {
            this.currentScore++;
            this.addPoints(15);
            this.showFeedback('Correct! Well done! 🎉', 'success');
        } else {
            this.showFeedback('Not quite right, but keep learning! 💪', 'error');
        }

        // Show explanation
        explanation.style.display = 'block';
        
        // Update score display
        const scoreDisplay = document.getElementById('quiz-score');
        if (scoreDisplay) {
            scoreDisplay.textContent = Score: ${this.currentScore}/${this.totalQuestions};
        }

        // Move to next question after delay
        setTimeout(() => {
            this.currentQuizIndex++;
            this.showNextQuestion();
        }, 3000);
    }

    completeQuiz() {
        const container = document.getElementById('quiz-container');
        const percentage = Math.round((this.currentScore / this.totalQuestions) * 100);
        
        container.innerHTML = `
            <div class="quiz-completion">
                <h3>🎉 Quiz Complete!</h3>
                <div class="final-score">
                    You scored ${this.currentScore} out of ${this.totalQuestions} (${percentage}%)
                </div>
                <div class="quiz-feedback">
                    ${this.getQuizFeedback(percentage)}
                </div>
                <button class="btn primary" onclick="app.startQuiz()">
                    <i class="fas fa-redo"></i> Try Again
                </button>
            </div>
        `;

        this.checkAchievements();
        this.saveProgress();
    }

    getQuizFeedback(percentage) {
        if (percentage >= 90) return "Outstanding! You're becoming a Marathi expert! 🌟";
        if (percentage >= 70) return "Great work! Keep practicing to improve further! 👏";
        if (percentage >= 50) return "Good effort! Review the phrases and try again! 📚";
        return "Keep learning! Every step counts in your Marathi journey! 💪";
    }

    resetQuiz() {
        this.currentQuizIndex = 0;
        this.currentScore = 0;
        this.initializeQuizPage();
    }

    // Role-play Module
    initializeRolePlayPage() {
        const content = document.getElementById('roleplay-content');
        if (content) {
            content.style.display = 'none';
            content.innerHTML = '';
        }
    }

    startRolePlay(scenarioId) {
        const scenario = rolePlayScenarios[scenarioId];
        if (!scenario) return;

        const content = document.getElementById('roleplay-content');
        content.style.display = 'block';
        
        content.innerHTML = `
            <div class="roleplay-scenario">
                <h3>${scenario.title}</h3>
                <p class="scenario-description">${scenario.description}</p>
                
                <div class="dialogue-section">
                    <h4>📝 Practice Dialogue:</h4>
                    ${scenario.dialogues.map(dialogue => `
                        <div class="dialogue-container">
                            <div class="dialogue-speaker">${dialogue.speaker}:</div>
                            <div class="dialogue-text">${dialogue.marathi}</div>
                            <div class="dialogue-translation">${dialogue.english}</div>
                            <div class="pronunciation">${dialogue.pronunciation}</div>
                            <button class="audio-btn" onclick="app.playAudio('${dialogue.marathi}')">
                                <i class="fas fa-play"></i> Play
                            </button>
                        </div>
                    `).join('')}
                </div>

                <div class="choices-section">
                    <h4>💭 How would you respond?</h4>
                    <div class="choice-buttons">
                        ${scenario.choices.map((choice, index) => `
                            <button class="choice-btn" onclick="app.selectRolePlayChoice(${index}, '${scenarioId}')">
                                ${choice.text}<br>
                                <small>${choice.marathi}</small>
                            </button>
                        `).join('')}
                    </div>
                </div>
            </div>
        `;

        content.scrollIntoView({ behavior: 'smooth' });
    }

    selectRolePlayChoice(choiceIndex, scenarioId) {
        const scenario = rolePlayScenarios[scenarioId];
        const choice = scenario.choices[choiceIndex];
        
        const buttons = document.querySelectorAll('.choice-btn');
        buttons[choiceIndex].classList.add('selected');
        
        // Disable other buttons
        buttons.forEach(btn => btn.disabled = true);

        if (choice.correct) {
            this.addPoints(20);
            this.showFeedback('Excellent choice! That\'s a natural response! 🎭', 'success');
        } else {
            this.showFeedback('Interesting choice! Let\'s try a different approach next time! 🤔', 'info');
        }

        this.checkAchievements();
        this.saveProgress();
    }

    // Culture Module
    initializeCulturePage() {
        // Culture page is mostly static, but we can add interactive elements
        this.updateCulturalProgress();
    }

    updateCulturalProgress() {
        // Track which cultural sections user has visited
        const culturalSections = document.querySelectorAll('.culture-card');
        culturalSections.forEach(card => {
            card.addEventListener('click', () => {
                card.style.opacity = '0.8';
                this.addPoints(5);
            });
        });
    }

    // Community Module
    initializeCommunityPage() {
        this.loadCommunityEvents();
    }

    loadCommunityEvents() {
        const eventsContainer = document.querySelector('.events-section');
        if (!eventsContainer) return;

        // Events are loaded from data.js
        console.log('Community events loaded:', communityEvents.length, 'events');
    }

    // Audio and Recording Functions
    async playAudio(marathiText) {
        try {
            // In production, this would play actual audio files
            console.log(Playing audio for: ${marathiText});
            
            // For demo, we'll use Web Speech API for synthesis
            if ('speechSynthesis' in window) {
                const utterance = new SpeechSynthesisUtterance(marathiText);
                utterance.lang = 'mr-IN'; // Marathi language code
                utterance.rate = 0.8;
                speechSynthesis.speak(utterance);
            } else {
                this.showFeedback('Audio playback not supported on this device', 'info');
            }
        } catch (error) {
            console.error('Audio playback error:', error);
            this.showFeedback('Audio playback failed', 'error');
        }
    }

    async toggleRecording(phraseId) {
        const recordBtn = document.querySelector([onclick*="toggleRecording(${phraseId})"]);
        
        try {
            if (!this.isRecording) {
                await this.startRecording(recordBtn);
            } else {
                this.stopRecording(recordBtn);
            }
        } catch (error) {
            console.error('Recording error:', error);
            this.showFeedback('Recording not supported on this device', 'error');
        }
    }

    async startRecording(recordBtn) {
        const stream = await navigator.mediaDevices.getUserMedia({ audio: true });
        this.mediaRecorder = new MediaRecorder(stream);
        this.audioChunks = [];

        this.mediaRecorder.ondataavailable = (event) => {
            this.audioChunks.push(event.data);
        };

        this.mediaRecorder.onstop = () => {
            const audioBlob = new Blob(this.audioChunks, { type: 'audio/wav' });
            // In production, send this to pronunciation analysis API
            console.log('Recording complete, size:', audioBlob.size);
            this.showFeedback('Recording saved! Keep practicing your pronunciation! 🎤', 'success');
        };

        this.mediaRecorder.start();
        this.isRecording = true;
        recordBtn.classList.add('recording');
        recordBtn.innerHTML = '<i class="fas fa-stop"></i>';
    }

    stopRecording(recordBtn) {
        if (this.mediaRecorder && this.isRecording) {
            this.mediaRecorder.stop();
            this.mediaRecorder.stream.getTracks().forEach(track => track.stop());
            this.isRecording = false;
            recordBtn.classList.remove('recording');
            recordBtn.innerHTML = '<i class="fas fa-microphone"></i>';
        }
    }

    // Progress and Achievement System
    addPoints(points) {
        if (!userProgress.totalPoints) userProgress.totalPoints = 0;
        userProgress.totalPoints += points;
        this.updateProgressDisplays();
        this.checkAchievements();
    }

    checkAchievements() {
        const achievements = userProgress.achievements;
        
        // First Steps - complete first phrase
        if (this.completedPhrases.length >= 1 && !achievements['first-steps'].earned) {
            this.unlockAchievement('first-steps');
        }

        // Quiz Master - score 100% on quiz
        if (this.currentScore === this.totalQuestions && this.totalQuestions > 0 && !achievements['quiz-master'].earned) {
            this.unlockAchievement('quiz-master');
        }

        // Phrase Master - complete 5 phrases
        if (this.completedPhrases.length >= 5 && !achievements['phrase-master'].earned) {
            this.unlockAchievement('phrase-master');
        }

        // Culture Explorer - visit culture page
        if (this.currentPage === 'culture' && !achievements['culture-explorer'].earned) {
            this.unlockAchievement('culture-explorer');
        }
    }

    unlockAchievement(achievementId) {
        const achievement = userProgress.achievements[achievementId];
        if (!achievement || achievement.earned) return;

        achievement.earned = true;
        this.addPoints(50);
        
        this.showFeedback(🏆 Achievement Unlocked: ${achievement.name} ${achievement.emoji}, 'success');
        this.saveProgress();
    }

    updateProgressDisplays() {
        // Update streak
        const streakElement = document.getElementById('streak-count');
        if (streakElement) {
            streakElement.textContent = userProgress.currentStreak || 0;
        }

        // Update points
        const pointsElement = document.getElementById('total-points');
        if (pointsElement) {
            pointsElement.textContent = userProgress.totalPoints || 0;
        }

        // Update badges
        const badgesElement = document.getElementById('badge-count');
        const badgesContainer = document.getElementById('badges-container');
        
        if (badgesElement && badgesContainer) {
            const earnedBadges = Object.values(userProgress.achievements).filter(a => a.earned);
            badgesElement.textContent = earnedBadges.length;
            
            badgesContainer.innerHTML = earnedBadges.map(badge => 
                <span class="badge">${badge.name} ${badge.emoji}</span>
            ).join('');
        }
    }

    // Feedback System
    showFeedback(message, type = 'info') {
        const feedbackDiv = document.createElement('div');
        feedbackDiv.className = feedback ${type};
        feedbackDiv.innerHTML = `
            <i class="fas fa-${this.getFeedbackIcon(type)}"></i>
            ${message}
        `;

        // Insert at top of current page
        const currentPageElement = document.querySelector('.page.active');
        if (currentPageElement) {
            currentPageElement.insertBefore(feedbackDiv, currentPageElement.firstChild);
        }

        // Auto-remove after 4 seconds
        setTimeout(() => {
            feedbackDiv.remove();
        }, 4000);
    }

    getFeedbackIcon(type) {
        const icons = {
            'success': 'check-circle',
            'error': 'exclamation-circle',
            'info': 'info-circle'
        };
        return icons[type] || 'info-circle';
    }

    // Progress Persistence
    loadProgress() {
        try {
            const saved = localStorage.getItem('marathiLearningProgress');
            if (saved) {
                const savedProgress = JSON.parse(saved);
                Object.assign(userProgress, savedProgress);
                this.completedPhrases = userProgress.completedPhrases || [];
            }
        } catch (error) {
            console.error('Error loading progress:', error);
        }
    }

    saveProgress() {
        try {
            userProgress.completedPhrases = this.completedPhrases;
            userProgress.lastLoginDate = new Date().toISOString();
            localStorage.setItem('marathiLearningProgress', JSON.stringify(userProgress));
        } catch (error) {
            console.error('Error saving progress:', error);
        }
    }

    // Completion and Navigation
    restartModule() {
        this.currentPhraseIndex = 0;
        this.currentQuizIndex = 0;
        this.currentScore = 0;
        this.showPage('home');
    }

    exploreMore() {
        this.showPage('home');
        this.showFeedback('Explore different sections to continue learning!', 'info');
    }
}

// Global functions for onclick handlers
function showPage(pageId) {
    app.showPage(pageId);
}

function goBack() {
    if (app.currentPage !== 'home') {
        showPage('home');
    }
}

function startPhraseLesson() {
    app.startPhraseLesson();
}

function startRolePlay(scenarioId) {
    app.startRolePlay(scenarioId);
}

function startQuiz() {
    app.startQuiz();
}

function resetQuiz() {
    app.resetQuiz();
}

function restartModule() {
    app.restartModule();
}

function exploreMore() {
    app.exploreMore();
}

// Initialize app when DOM is loaded
let app;
document.addEventListener('DOMContentLoaded', () => {
    app = new MarathiLearningApp();
});

// Handle page visibility changes for streak tracking
document.addEventListener('visibilitychange', () => {
    if (document.visibilityState === 'visible') {
        app.updateStreak();
    }
});

// Add streak updating method to the class
MarathiLearningApp.prototype.updateStreak = function() {
    const today = new Date().toDateString();
    const lastLogin = userProgress.lastLoginDate ? new Date(userProgress.lastLoginDate).toDateString() : null;
    
    if (lastLogin !== today) {
        userProgress.currentStreak = (userProgress.currentStreak || 0) + 1;
        this.updateProgressDisplays();
        this.saveProgress();
    }
};