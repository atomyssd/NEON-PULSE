const quoteDisplay = document.getElementById('quote-display');
const quoteInput = document.getElementById('quote-input');
const timerEl = document.getElementById('timer');
const wpmEl = document.getElementById('wpm');
const resultScreen = document.getElementById('result-screen');
const finalWpmEl = document.getElementById('final-wpm');

const restartBtn = document.getElementById('restart-btn');
const retryBtn = document.querySelector('.retry-btn');
const timeBtns = document.querySelectorAll('.t-btn');

const quotes = [
    "The sun is shining bright today and it is a very good time to go for a walk in the park with your best friends.",
    "Learning to type fast is a great skill that will help you work better and save a lot of time every single day.",
    "You should always try to do your best no matter what happens because hard work is the key to success in your life.",
    "It is very important to drink enough water and eat healthy food if you want to feel energetic and stay strong all day long.",
    "Most people think that coding is very hard but it is actually just a way to solve problems and create something new.",
    "Reading books is a wonderful way to travel to different worlds and learn new things without even leaving your cozy room.",
    "When you focus on your goals and work on them every day you will eventually see the results that you have always wanted.",
    "Music can change your mood in a second and make you feel happy even when you are having a very difficult and long day.",
    "The world is full of beautiful places that are waiting for you to see them so do not be afraid to explore something new.",
    "Small steps every day lead to big changes over time so just keep moving forward and never give up on your big dreams."
];
let timeLeft = 30, maxTime = 30, timer = null, isStarted = false;

function init() {
    const q = quotes[Math.floor(Math.random() * quotes.length)];
    quoteDisplay.innerHTML = q.split('').map(c => `<span>${c}</span>`).join('');
    quoteInput.value = '';
    quoteInput.disabled = false;
    quoteInput.focus();
    timerEl.innerText = timeLeft;
    wpmEl.innerText = '0';
}

function resetGame() {
    resultScreen.style.display = 'none';
    clearInterval(timer);
    isStarted = false;
    timeLeft = maxTime;
    init();
}

quoteInput.addEventListener('input', () => {
    if (!isStarted && quoteInput.value.length > 0) {
        isStarted = true;
        timer = setInterval(() => {
            timeLeft--;
            timerEl.innerText = timeLeft;
            if (timeLeft <= 0) endGame();
        }, 1000);
    }

    const chars = quoteDisplay.querySelectorAll('span');
    const val = quoteInput.value.split('');

    chars.forEach((s, i) => {
        if (!val[i]) s.className = '';
        else if (val[i] === s.innerText) s.className = 'correct';
        else s.className = 'error';
    });

    const timeSpent = (maxTime - timeLeft) / 60;
    if (timeSpent > 0) wpmEl.innerText = Math.round((quoteInput.value.length / 5) / timeSpent);

    if (val.length >= chars.length) endGame();
});

function endGame() {
    clearInterval(timer);
    finalWpmEl.innerText = wpmEl.innerText;
    resultScreen.style.display = 'flex';
}

timeBtns.forEach(btn => {
    btn.addEventListener('click', () => {
        maxTime = parseInt(btn.dataset.time);
        timeBtns.forEach(b => b.classList.remove('active'));
        btn.classList.add('active');
        resetGame();
    });
});

if (restartBtn) restartBtn.addEventListener('click', resetGame);
if (retryBtn) retryBtn.addEventListener('click', resetGame);

init();