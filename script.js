let score = 0, timeLeft = 30, currentUser = "", currentAnswer = 0, timerActive = false;

// Генерация задачи
function nextQuestion() {
    const a = Math.floor(Math.random() * 20) + 1;
    const b = Math.floor(Math.random() * 20) + 1;
    currentAnswer = a + b;
    
    document.getElementById('question').innerText = `${a} + ${b}`;
    const input = document.getElementById('answer-input');
    input.value = "";
    input.disabled = false;
    input.classList.remove('shake');
    document.getElementById('feedback').innerText = "";
    
    setTimeout(() => input.focus(), 100);
}

// Проверка ответа
function checkResult() {
    const input = document.getElementById('answer-input');
    const val = parseInt(input.value);
    
    if (val === currentAnswer) {
        score += 10;
        document.getElementById('score').innerText = score;
        nextQuestion();
    } else {
        score = Math.max(0, score - 5);
        document.getElementById('score').innerText = score;
        input.classList.add('shake');
        document.getElementById('feedback').innerHTML = `<span style="color:#ff0055">Ошибка!</span>`;
        setTimeout(() => input.classList.remove('shake'), 300);
    }
}

// Таймер
function startTimer() {
    if (timerActive) return;
    timerActive = true;
    const circle = document.querySelector('circle');
    
    const tick = setInterval(() => {
        timeLeft--;
        document.getElementById('timer-text').innerText = timeLeft;
        
        // Анимация круга
        const offset = 201 - (201 * timeLeft / 30);
        circle.style.strokeDashoffset = offset;

        if (timeLeft <= 0) {
            clearInterval(tick);
            saveResult(currentUser, score);
            alert("ВРЕМЯ ВЫШЛО! Ваш результат: " + score);
            location.reload();
        }
    }, 1000);
}

// Локальное сохранение
function saveResult(name, s) {
    let records = JSON.parse(localStorage.getItem('math_game_tops')) || [];
    records.push({name, s});
    records.sort((a, b) => b.s - a.s);
    localStorage.setItem('math_game_tops', JSON.stringify(records.slice(0, 10)));
}

// Показ рейтинга
function showRating() {
    const records = JSON.parse(localStorage.getItem('math_game_tops')) || [];
    const container = document.getElementById('full-leaderboard');
    if (records.length === 0) {
        container.innerHTML = "Пока нет рекордов";
    } else {
        container.innerHTML = records.map((r, i) => `
            <div class="leader-row">
                <span>${i+1}. ${r.name}</span>
                <b>${r.s}</b>
            </div>
        `).join('');
    }
    document.getElementById('tops-modal').style.display = 'flex';
}

// События кнопок
document.getElementById('start-game-btn').onclick = () => {
    const name = document.getElementById('username-input').value.trim();
    if (name) {
        currentUser = name;
        document.getElementById('auth-overlay').style.display = 'none';
        document.getElementById('game-ui').style.display = 'block';
        document.getElementById('display-username').innerText = currentUser;
        nextQuestion();
        startTimer();
    }
};

document.getElementById('answer-input').onkeydown = (e) => {
    if(e.key === 'Enter') checkResult();
};

document.getElementById('show-tops-btn').onclick = showRating;
document.getElementById('show-help-btn').onclick = () => alert("Решай примеры за 30 секунд. Верно: +10, Ошибка: -5.");