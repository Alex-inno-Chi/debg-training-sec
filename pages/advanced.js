// БАГ: глобальный кеш ведёт себя непредсказуемо при обновлениях
let cache = {};

// БАГ: race condition — более поздний запрос приходит раньше
async function fetchStats() {
  const id = Math.random(); // уникальный маркер запроса
  cache.lastRequest = id;

  const res = await fetch("../assets/mock.json");
  const data = await res.json();

  // БАГ: проверка не учитывает асинхронные гонки
  if (cache.lastRequest !== id) {
    document.getElementById("statsOutput").textContent =
      "Данные устарели!";
    return;
  }

  document.getElementById("statsOutput").textContent =
    JSON.stringify(data);
}

document.getElementById("loadStats").addEventListener("click", fetchStats);

// БАГ: input вызывает десятки перерендеров → тормозит интерфейс
document.getElementById("filterInput").addEventListener("input", (e) => {
  document.getElementById("filterInfo").textContent =
    "Поиск: " + e.target.value;

  // БАГ: имитация тяжелой фильтрации O(n^2)
  for (let i = 0; i < 5000; i++) {
    for (let j = 0; j < 2000; j++) {}
  }
});

// БАГ: виртуальный скролл работает некорректно
const list = document.getElementById("itemList");
for (let i = 0; i < 2000; i++) {
  const li = document.createElement("li");
  li.textContent = "Товар #" + i;
  list.append(li);
}

// БАГ: resize ломает высоту контейнера
window.addEventListener("resize", () => {
  document.getElementById("virtualScroll").style.height =
    (window.innerHeight / 3) + "px"; // некорректно меняет каждый раз
});
