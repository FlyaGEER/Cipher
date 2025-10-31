document.addEventListener('DOMContentLoaded', function() {
    // Код-слово
    const codeWord = "ПЕРЕМОГА";
    
    // Исходная фраза для шифрования
    const originalPhrase = "ХЕРСОН – ЦЕ УКРАЇНА";
    
    // Украинский алфавит для шифра Цезаря
    const ukrainianAlphabet = "АБВГҐДЕЄЖЗИІЇЙКЛМНОПРСТУФХЦЧШЩЬЮЯ";
    
    // Таблица Морзе для украинского алфавита
    const morseCode = {
        'А': '.-',     'Б': '-...',   'В': '.--',    'Г': '--.',   
        'Ґ': '--.',    'Д': '-..',    'Е': '.',      'Є': '..-..',
        'Ж': '...-',   'З': '--..',   'И': '-.--',   'І': '..',    
        'Ї': '.--.-',  'Й': '.---',   'К': '-.-',    'Л': '.-..',  
        'М': '--',     'Н': '-.',     'О': '---',    'П': '.--.',  
        'Р': '.-.',    'С': '...',    'Т': '-',      'У': '..-',   
        'Ф': '..-.',   'Х': '....',   'Ц': '-.-.',   'Ч': '---.',  
        'Ш': '----',   'Щ': '--.-',   'Ь': '-..-',   'Ю': '..--',  
        'Я': '.-.-',   '1': '.----',  '2': '..---',  '3': '...--',
        '4': '....-',  '5': '.....',  '6': '-....',  '7': '--...',
        '8': '---..',  '9': '----.',  '0': '-----',  ' ': '/',
        '–': '--..--'  // тире
    };
    
    // Элементы DOM
    const methodButtons = document.querySelectorAll('.method-btn');
    const caesarMethod = document.getElementById('caesar-method');
    const morseMethod = document.getElementById('morse-method');
    const caesarShiftInput = document.getElementById('caesar-shift');
    const applyShiftButton = document.getElementById('apply-shift');
    const generateButton = document.getElementById('generate-new');
    const randomCipherElement = document.getElementById('random-cipher');
    const caesarResult = document.getElementById('caesar-result');
    const morseCodeInput = document.getElementById('morse-code');
    const decodeMorseButton = document.getElementById('decode-morse');
    const morseResult = document.getElementById('morse-result');
    const morseTable = document.getElementById('morse-table');
    const decodedPhraseInput = document.getElementById('decoded-phrase');
    const checkAnswerButton = document.getElementById('check-answer');
    const answerResult = document.getElementById('answer-result');
    const codeDisplay = document.getElementById('codeDisplay');
    
    // Переменные для рандомизации
    let currentShift = 0;
    let encryptedPhrase = "";
    
    // Инициализация
    initMorseTable();
    setupEventListeners();
    generateRandomCipher();
    
    function initMorseTable() {
        let tableHTML = '';
        for (const [letter, code] of Object.entries(morseCode)) {
            if (letter !== ' ' && letter !== '–') {
                tableHTML += `<div class="morse-item"><span>${letter}</span><span>${code}</span></div>`;
            }
        }
        morseTable.innerHTML = tableHTML;
    }
    
    function setupEventListeners() {
        // Переключение между методами шифрования
        methodButtons.forEach(button => {
            button.addEventListener('click', function() {
                const method = this.getAttribute('data-method');
                
                methodButtons.forEach(btn => btn.classList.remove('active'));
                this.classList.add('active');
                
                caesarMethod.classList.add('hidden');
                morseMethod.classList.add('hidden');
                
                if (method === 'caesar') {
                    caesarMethod.classList.remove('hidden');
                } else {
                    morseMethod.classList.remove('hidden');
                }
            });
        });
        
        // Генерация нового случайного шифра
        generateButton.addEventListener('click', generateRandomCipher);
        
        // Применение шифра Цезаря вручную
        applyShiftButton.addEventListener('click', applyManualShift);
        caesarShiftInput.addEventListener('keypress', function(e) {
            if (e.key === 'Enter') {
                applyManualShift();
            }
        });
        
        // Декодирование Морзе
        decodeMorseButton.addEventListener('click', decodeMorse);
        morseCodeInput.addEventListener('keypress', function(e) {
            if (e.key === 'Enter') {
                decodeMorse();
            }
        });
        
        // Проверка ответа
        checkAnswerButton.addEventListener('click', checkAnswer);
        decodedPhraseInput.addEventListener('keypress', function(e) {
            if (e.key === 'Enter') {
                checkAnswer();
            }
        });
    }
    
    function generateRandomCipher() {
        // Генерируем случайный сдвиг от 1 до 33
        currentShift = Math.floor(Math.random() * 33) + 1;
        
        // Шифруем фразу
        encryptedPhrase = encryptWithShift(originalPhrase, currentShift);
        
        // Обновляем интерфейс
        randomCipherElement.textContent = encryptedPhrase;
        caesarShiftInput.value = currentShift;
        caesarResult.textContent = "";
        
        // Показываем подсказку
        showShiftHint(currentShift);
    }
    
    function showShiftHint(shift) {
        // Удаляем старую подсказку если есть
        const oldHint = caesarMethod.querySelector('.shift-hint');
        if (oldHint) {
            oldHint.remove();
        }
        
        // Создаем новую подсказку
        const hintElement = document.createElement('div');
        hintElement.className = 'shift-hint';
        hintElement.innerHTML = `
            <p><strong>Підказка:</strong> використано зсув <strong>${shift}</strong></p>
            <p><small>Спробуйте розшифрувати цей текст!</small></p>
        `;
        hintElement.style.marginTop = '15px';
        hintElement.style.padding = '10px';
        hintElement.style.background = '#e9ecef';
        hintElement.style.borderRadius = '6px';
        hintElement.style.textAlign = 'center';
        hintElement.style.fontSize = '0.9rem';
        
        caesarMethod.querySelector('.auto-section').appendChild(hintElement);
    }
    
    function encryptWithShift(text, shift) {
        let result = '';
        
        for (let char of text) {
            const upperChar = char.toUpperCase();
            
            if (ukrainianAlphabet.includes(upperChar)) {
                const currentIndex = ukrainianAlphabet.indexOf(upperChar);
                const newIndex = (currentIndex + shift) % ukrainianAlphabet.length;
                const newChar = ukrainianAlphabet[newIndex];
                result += (char === char.toUpperCase()) ? newChar : newChar.toLowerCase();
            } else {
                result += char;
            }
        }
        
        return result;
    }
    
    function decryptWithShift(text, shift) {
        let result = '';
        
        for (let char of text) {
            const upperChar = char.toUpperCase();
            
            if (ukrainianAlphabet.includes(upperChar)) {
                const currentIndex = ukrainianAlphabet.indexOf(upperChar);
                const newIndex = (currentIndex - shift + ukrainianAlphabet.length) % ukrainianAlphabet.length;
                const newChar = ukrainianAlphabet[newIndex];
                result += (char === char.toUpperCase()) ? newChar : newChar.toLowerCase();
            } else {
                result += char;
            }
        }
        
        return result;
    }
    
    function applyManualShift() {
        const shift = parseInt(caesarShiftInput.value);
        
        if (!shift || shift < 1 || shift > 33) {
            caesarResult.textContent = "Зсув повинен бути числом від 1 до 33";
            caesarResult.style.color = "#dc3545";
            return;
        }
        
        if (!encryptedPhrase) {
            caesarResult.textContent = "Спочатку згенеруйте шифр або введіть текст для розшифрування";
            return;
        }
        
        const result = decryptWithShift(encryptedPhrase, shift);
        caesarResult.textContent = result;
        caesarResult.style.color = "#333";
        
        // Проверяем, правильно ли расшифровано
        if (result.toUpperCase() === originalPhrase.toUpperCase()) {
            caesarResult.style.borderColor = "#28a745";
            caesarResult.style.background = "#f8fff9";
        } else {
            caesarResult.style.borderColor = "#ced4da";
            caesarResult.style.background = "white";
        }
    }
    
    function decodeMorse() {
        const morseText = morseCodeInput.value.trim();
        
        if (!morseText) {
            morseResult.textContent = "Введіть Morse-код для розшифрування";
            return;
        }
        
        const words = morseText.split(' / ');
        let result = '';
        
        for (let word of words) {
            const letters = word.split(' ');
            let decodedWord = '';
            
            for (let morseLetter of letters) {
                const letter = getLetterFromMorse(morseLetter);
                decodedWord += letter;
            }
            
            result += decodedWord + ' ';
        }
        
        morseResult.textContent = result.trim();
    }
    
    function getLetterFromMorse(morse) {
        for (const [letter, code] of Object.entries(morseCode)) {
            if (code === morse) {
                return letter;
            }
        }
        return '?';
    }
    
    function checkAnswer() {
        const userAnswer = decodedPhraseInput.value.trim().toUpperCase();
        const correctAnswer = originalPhrase.toUpperCase();
        
        if (!userAnswer) {
            answerResult.textContent = "Будь ласка, введіть розшифровану фразу";
            answerResult.className = "result-message incorrect";
            return;
        }
        
        if (userAnswer === correctAnswer) {
            answerResult.textContent = "Вітаємо! Фразу розшифровано правильно!";
            answerResult.className = "result-message correct";
            revealCodeWord();
        } else {
            answerResult.textContent = "Неправильно. Спробуйте ще раз.";
            answerResult.className = "result-message incorrect";
        }
    }
    
    function revealCodeWord() {
        codeDisplay.textContent = codeWord;
        codeDisplay.classList.add('code-revealed');
        
        // Анимация появления
        setTimeout(() => {
            codeDisplay.style.transform = 'scale(1.1)';
            setTimeout(() => {
                codeDisplay.style.transform = 'scale(1)';
            }, 300);
        }, 100);
    }
});