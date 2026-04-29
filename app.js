document.addEventListener('DOMContentLoaded', () => {
    // --- State Variables ---
    let currentQuestions = [];
    let currentQuestionIndex = 0;
    let score = 0;
    let isVocabMode = false;
    let vocabList = JSON.parse(localStorage.getItem('sengokuVocab')) || [];

    // --- DOM Elements ---
    const screens = {
        title: document.getElementById('title-screen'),
        quiz: document.getElementById('quiz-screen'),
        explanation: document.getElementById('explanation-screen'),
        result: document.getElementById('result-screen'),
        vocabBook: document.getElementById('vocab-book-screen')
    };

    // Title Screen
    const btnStart = document.getElementById('btn-start');
    const btnVocabMode = document.getElementById('btn-vocab-mode');
    const btnVocabBook = document.getElementById('btn-vocab-book');

    // Quiz Screen
    const btnQuitQuiz = document.getElementById('btn-quit-quiz');
    const questionCounter = document.getElementById('question-counter');
    const progressBar = document.getElementById('progress');
    const questionText = document.getElementById('question-text');
    const optionsContainer = document.getElementById('options-container');

    // Explanation Screen
    const resultTitle = document.getElementById('result-title');
    const originalSentence = document.getElementById('original-sentence');
    const translatedSentence = document.getElementById('translated-sentence');
    const explanationText = document.getElementById('explanation-text');
    const optionsTranslation = document.getElementById('options-translation');
    const btnSaveVocab = document.getElementById('btn-save-vocab');
    const btnNextQuestion = document.getElementById('btn-next-question');

    // Result Screen
    const finalScore = document.getElementById('final-score');
    const totalScoreSpan = document.getElementById('total-score');
    const resultMessage = document.getElementById('result-message');
    const btnReturnHome = document.getElementById('btn-return-home');

    // Vocab Book Screen
    const btnBackHome = document.getElementById('btn-back-home');
    const vocabListContainer = document.getElementById('vocab-list');
    const emptyVocabMsg = document.getElementById('empty-vocab-msg');

    // Toast
    const toast = document.getElementById('toast');

    // --- Utility Functions ---
    function showScreen(screenName) {
        Object.values(screens).forEach(screen => screen.classList.remove('active'));
        screens[screenName].classList.add('active');
    }

    function shuffleArray(array) {
        const arr = [...array];
        for (let i = arr.length - 1; i > 0; i--) {
            const j = Math.floor(Math.random() * (i + 1));
            [arr[i], arr[j]] = [arr[j], arr[i]];
        }
        return arr;
    }

    function showToast(message) {
        toast.textContent = message;
        toast.classList.add('show');
        setTimeout(() => toast.classList.remove('show'), 2000);
    }

    // --- Core Logic ---
    function startQuiz(mode) {
        isVocabMode = mode === 'vocab';
        score = 0;
        currentQuestionIndex = 0;
        
        let pool = [];
        if (isVocabMode) {
            if (vocabList.length === 0) {
                alert("単語帳に保存された問題がありません。");
                return;
            }
            pool = questionBank.filter(q => vocabList.includes(q.id));
        } else {
            pool = [...questionBank];
        }

        // Shuffle and take up to 10 questions
        currentQuestions = shuffleArray(pool).slice(0, 10);
        totalScoreSpan.textContent = currentQuestions.length;

        showScreen('quiz');
        loadQuestion();
    }

    function loadQuestion() {
        const q = currentQuestions[currentQuestionIndex];
        
        // Update Progress
        questionCounter.textContent = `第 ${currentQuestionIndex + 1} 問 / 全 ${currentQuestions.length} 問`;
        progressBar.style.width = `${((currentQuestionIndex) / currentQuestions.length) * 100}%`;

        // Render Question
        let textHtml = q.text.replace(/\( {4}\)/g, '<span style="color: var(--secondary-color); border-bottom: 2px solid var(--secondary-color);">________</span>');
        if (q.type === 'conversation') {
            textHtml = textHtml.replace(/\n/g, '<br>');
        }
        questionText.innerHTML = textHtml;

        // Render Options
        optionsContainer.innerHTML = '';
        q.options.forEach((opt, index) => {
            const btn = document.createElement('button');
            btn.className = 'option-btn';
            btn.textContent = `${index + 1}. ${opt}`;
            btn.onclick = () => handleAnswer(index, btn);
            optionsContainer.appendChild(btn);
        });
    }

    function handleAnswer(selectedIndex, btnElement) {
        const q = currentQuestions[currentQuestionIndex];
        const isCorrect = selectedIndex === q.answer;

        // Disable all buttons
        const allBtns = optionsContainer.querySelectorAll('.option-btn');
        allBtns.forEach(btn => btn.disabled = true);

        // Highlight chosen and correct
        if (isCorrect) {
            btnElement.classList.add('correct');
            score++;
        } else {
            btnElement.classList.add('incorrect');
            allBtns[q.answer].classList.add('correct');
        }

        // Wait a moment then show explanation
        setTimeout(() => {
            showExplanation(isCorrect, q);
        }, 1000);
    }

    function showExplanation(isCorrect, q) {
        showScreen('explanation');
        
        resultTitle.textContent = isCorrect ? "見事！ (正解)" : "無念... (不正解)";
        resultTitle.className = isCorrect ? "result-correct" : "result-incorrect";

        // Fill in the blank with correct answer for original sentence
        let filledText = q.text.replace(/\( {4}\)/g, `[ ${q.options[q.answer]} ]`);
        if (q.type === 'conversation') filledText = filledText.replace(/\n/g, '<br>');
        
        originalSentence.innerHTML = filledText;
        translatedSentence.innerHTML = q.translation.replace(/\n/g, '<br>');
        
        explanationText.textContent = q.explanation;

        // Render translations for options
        optionsTranslation.innerHTML = '';
        q.options.forEach((opt, index) => {
            const item = document.createElement('div');
            item.className = 'opt-trans-item';
            
            const isAns = index === q.answer ? ' (正解)' : '';
            item.innerHTML = `<span class="opt-word">${opt}</span><span>：${q.optionTranslations[index]}${isAns}</span>`;
            optionsTranslation.appendChild(item);
        });

        // Setup save button state
        if (vocabList.includes(q.id)) {
            btnSaveVocab.textContent = "単語帳に保存済み";
            btnSaveVocab.disabled = true;
        } else {
            btnSaveVocab.textContent = "単語帳に保存";
            btnSaveVocab.disabled = false;
            btnSaveVocab.onclick = () => saveToVocab(q.id);
        }

        // Update Progress Bar in explanation background visually? Not needed.
        // Just set up next button
        if (currentQuestionIndex < currentQuestions.length - 1) {
            btnNextQuestion.textContent = "次の問題へ";
        } else {
            btnNextQuestion.textContent = "戦果報告へ";
        }
    }

    function saveToVocab(id) {
        if (!vocabList.includes(id)) {
            vocabList.push(id);
            localStorage.setItem('sengokuVocab', JSON.stringify(vocabList));
            showToast("単語帳に保存しました");
            btnSaveVocab.textContent = "単語帳に保存済み";
            btnSaveVocab.disabled = true;
        }
    }

    function removeFromVocab(id) {
        vocabList = vocabList.filter(v => v !== id);
        localStorage.setItem('sengokuVocab', JSON.stringify(vocabList));
        showToast("単語帳から削除しました");
        renderVocabList();
    }

    function nextQuestion() {
        currentQuestionIndex++;
        if (currentQuestionIndex < currentQuestions.length) {
            showScreen('quiz');
            loadQuestion();
        } else {
            showResult();
        }
    }

    function showResult() {
        showScreen('result');
        finalScore.textContent = score;
        
        const percentage = score / currentQuestions.length;
        if (percentage === 1) {
            resultMessage.textContent = "天晴れ！天下無双の知識じゃ！";
        } else if (percentage >= 0.8) {
            resultMessage.textContent = "見事な戦いぶり！もう一息じゃ！";
        } else if (percentage >= 0.5) {
            resultMessage.textContent = "よくやった。さらなる精進を期待する！";
        } else {
            resultMessage.textContent = "無念...。単語帳で復習し、再起を図るのじゃ！";
        }
    }

    function renderVocabList() {
        vocabListContainer.innerHTML = '';
        if (vocabList.length === 0) {
            emptyVocabMsg.style.display = 'block';
            return;
        }
        emptyVocabMsg.style.display = 'none';

        // Filter and display
        const savedQuestions = questionBank.filter(q => vocabList.includes(q.id));
        savedQuestions.forEach(q => {
            const correctOpt = q.options[q.answer];
            const correctTrans = q.optionTranslations[q.answer];

            const li = document.createElement('li');
            li.className = 'vocab-item';
            
            li.innerHTML = `
                <div class="vocab-content">
                    <div class="vocab-word">${correctOpt}</div>
                    <div class="vocab-meaning">${correctTrans}</div>
                </div>
                <button class="btn-delete-vocab" data-id="${q.id}">削除</button>
            `;
            vocabListContainer.appendChild(li);
        });

        // Add event listeners for delete buttons
        document.querySelectorAll('.btn-delete-vocab').forEach(btn => {
            btn.addEventListener('click', (e) => {
                const id = parseInt(e.target.getAttribute('data-id'));
                removeFromVocab(id);
            });
        });
    }

    // --- Event Listeners ---
    btnStart.addEventListener('click', () => startQuiz('normal'));
    btnVocabMode.addEventListener('click', () => startQuiz('vocab'));
    
    btnVocabBook.addEventListener('click', () => {
        renderVocabList();
        showScreen('vocabBook');
    });

    btnQuitQuiz.addEventListener('click', () => {
        if(confirm("出陣を取りやめ、本陣へ戻りますか？")) {
            showScreen('title');
        }
    });

    btnNextQuestion.addEventListener('click', nextQuestion);
    btnReturnHome.addEventListener('click', () => showScreen('title'));
    btnBackHome.addEventListener('click', () => showScreen('title'));

    // --- Service Worker Registration ---
    if ('serviceWorker' in navigator) {
        window.addEventListener('load', () => {
            navigator.serviceWorker.register('./sw.js')
                .then((reg) => console.log('ServiceWorker registered.', reg))
                .catch((err) => console.log('ServiceWorker registration failed: ', err));
        });
    }
});
