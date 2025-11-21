// ==== БАГ JS №1: Ошибка в URL API (добавлен лишний слеш и неверный размер) ====
const API_URL = "https://api.unsplash.com/photos/random?client_id=INVALID_KEY&count=10&query=nature";

// Или используем source.unsplash (но с багом в обработке)
const FALLBACK_URLS = Array(10).fill().map((_, i) => 
  `https://source.unsplash.com/random/1600x900/?${i % 2 === 0 ? 'landscape' : 'city'}`
);

let currentSlide = 0;
const slidesContainer = document.getElementById('slides');
const dotsContainer = document.getElementById('dots');

async function loadImages() {
  try {
    // БАГ №1: запрос к unsplash с неверным ключом → всегда упадёт
    const res = await fetch(API_URL);
    const data = await res.json();

    data.forEach(photo => addSlide(photo.urls.regular));
  } catch (err) {
    console.log("API не работает, используем fallback");
    // Здесь всё ок — fallback работает
    FALLBACK_URLS.forEach(url => addSlide(url));
  }
}

function addSlide(url) {
  const div = document.createElement('div');
  div.className = 'slide';
  div.style.backgroundImage = `url(${url})`;
  slidesContainer.appendChild(div);

  const dot = document.createElement('span');
  dot.className = 'dot';
  dot.onclick = () => goToSlide([...dotsContainer.children].indexOf(dot));
  dotsContainer.appendChild(dot);
}

function updateCarousel() {
  // БАГ JS №2: При переходе transform рассчитывается неправильно (умножение на ширину слайда вместо %)
  slidesContainer.style.transform = `translateX(${-currentSlide * slidesContainer.firstElementChild.offsetWidth}px)`;
  
  document.querySelectorAll('.dot').forEach((dot, i) => {
    dot.classList.toggle('active', i === currentSlide);
  });
}

function nextSlide() {
  currentSlide = (currentSlide + 1) % slidesContainer.children.length;
  updateCarousel();
}

function prevSlide() {
  currentSlide = currentSlide === 0 ? slidesContainer.children.length - 1 : currentSlide - 1;
  updateCarousel();
}

function goToSlide(n) {
  currentSlide = n;
  updateCarousel();
}

// ==== To-Do с двумя новыми багами ====
const todoInput = document.getElementById('todoInput');
const addBtn = document.getElementById('addBtn');
const todoList = document.getElementById('todoList');

addBtn.addEventListener('click', addTodo);
todoInput.addEventListener('keypress', e => e.key === 'Enter' && addTodo());

function addTodo() {
  const text = todoInput.value.trim();

  // БАГ JS №3: Добавление пустой задачи ломает весь код (null в innerHTML)
  if (text === '') {
    // Нет return → создаётся задача с пустым текстом, но потом всё равно добавляется
  }

  const li = document.createElement('li');
  li.innerHTML = `
    <span onclick="this.parentNode.classList.toggle('done')">${text || 'Пустая задача'}</span>
    <button class="delete-btn" onclick="deleteTodo(this)">×</button>
  `;

  todoList.appendChild(li);
  todoInput.value = '';
}

function deleteTodo(btn) {
  // БАГ JS №4: btn.parentNode иногда не li (если кликнуть быстро) → удаляется не тот элемент
  const li = btn.parentElement;  // parentElement, а не parentNode → иногда null!
  li.remove();
  
  // Проверка на победу
  if (todoList.children.length === 0 && slidesContainer.children.length > 0) {
    setTimeout(() => {
      document.getElementById('congrats').classList.add('show');
    }, 500);
  }
}

// Инициализация
loadImages().then(() => {
  if (slidesContainer.children.length > 0) {
    updateCarousel();
    document.querySelector('.next').addEventListener('click', nextSlide);
    document.querySelector('.prev').addEventListener('click', prevSlide);
  }
});