/* const yesBtn = document.querySelector('#yesBtn');
const noBtn = document.querySelector('#noBtn');
const question = document.querySelector('#question');

// Функция, которая двигает кнопку
function moveButton() {
    // Случайные координаты, учитывая размеры окна
    const x = Math.random() * (window.innerWidth - noBtn.offsetWidth);
    const y = Math.random() * (window.innerHeight - noBtn.offsetHeight);
    
    noBtn.style.left = x + 'px';
    noBtn.style.top = y + 'px';
}

// Событие для компьютера
noBtn.addEventListener('mouseover', moveButton);

// Событие для телефона
noBtn.addEventListener('touchstart', (e) => {
    e.preventDefault(); // Запрещаем стандартное нажатие
    moveButton();
});

// Что будет, если нажать ДА
yesBtn.addEventListener('click', () => {
    question.innerHTML = "Я знал! ❤️ Жду тебя в кафе!";
    noBtn.style.display = 'none'; // Убираем кнопку "Нет"
    yesBtn.style.display = 'none'; // Убираем кнопку "Да"
});

yesBtn.addEventListener('click', () => {
    question.innerHTML = "Ура! ❤️<br><span style='font-size: 1.2rem;'>Ты сделала меня самым счастливым!</span>";
    // Можно добавить смену фона на розовый
    document.body.style.background = "linear-gradient(-45deg, #f472b6, #db2777)";
    noBtn.style.display = 'none';
    yesBtn.style.display = 'none';
});

 */

/* const yesBtn = document.querySelector('#yesBtn');
const noBtn = document.querySelector('#noBtn');
const question = document.querySelector('#question');

// Функция перемещения
function moveButton() {
    // Math.random() дает число от 0 до 1
    // Умножаем на ширину экрана минус ширина кнопки, чтобы не ушла за край
    const x = Math.random() * (window.innerWidth - noBtn.offsetWidth - 20);
    const y = Math.random() * (window.innerHeight - noBtn.offsetHeight - 20);
    
    noBtn.style.left = ${x}px;
    noBtn.style.top = ${y}px;
}

// 1. Убегание на ноуте (мышка)
noBtn.addEventListener('mouseenter', moveButton);

// 2. Убегание на телефоне (касание)
noBtn.addEventListener('touchstart', (e) => {
    e.preventDefault(); // Важно: отменяет обычный клик, чтобы кнопка просто улетела
    moveButton();
});

// 3. Клик по кнопке "ДА"
yesBtn.addEventListener('click', () => {
    question.innerHTML = "Я знал! ❤️ <br> Увидимся в кафе!";
    
    // Прячем кнопки
    noBtn.style.display = 'none';
    yesBtn.style.display = 'none';
    
    // Добавим немного магии - смена фона
    document.body.style.background = "linear-gradient(45deg, #f472b6, #db2777)";
}); */

const yesBtn = document.querySelector('#yesBtn');
const noBtn = document.querySelector('#noBtn');
const question = document.querySelector('#question');

// Функция движения
function moveButton() {
    // Вычисляем случайное положение
    // window.innerWidth - ширина экрана, offsetWidth - ширина кнопки
    const x = Math.random() * (window.innerWidth - noBtn.offsetWidth - 20);
    const y = Math.random() * (window.innerHeight - noBtn.offsetHeight - 20);
    
    noBtn.style.left = x + 'px';
    noBtn.style.top = y + 'px';
}

// Убегание от мышки
noBtn.addEventListener('mouseover', moveButton);

// Убегание от пальца (для телефона)
noBtn.addEventListener('touchstart', (e) => {
    e.preventDefault();
    moveButton();
});

// Победный клик
yesBtn.addEventListener('click', () => {
    question.innerHTML = "Я знал! ❤️ <br> Увидимся в кафе!";
    yesBtn.style.display = 'none';
    noBtn.style.display = 'none';
    document.body.style.background = "linear-gradient(45deg, #f472b6, #db2777)";
});