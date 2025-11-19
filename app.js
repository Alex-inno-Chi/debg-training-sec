// баг: глобальная переменная перетирается в другом месте
let products = [];

// баг: событие добавлено слишком рано, DOM может быть не готов
document.getElementById("themeToggle").addEventListener("click", toggleTheme);

// баг: fetch имитирует задержку, но catch никогда не срабатывает
function loadStats() {
  return fetch("https://example.com/stats?delay=1")
    .then((res) => res.json())
    .then((data) => {
      document.getElementById("stats").textContent = data.value;
    })
    .catch(() => {
      // баг: ошибка никогда не отображается
      document.getElementById("stats").textContent = "Ошибка загрузки";
    });
}

loadStats();

// баг: event bubbling создаёт двойные клики на элементах списка
document.getElementById("productList").addEventListener("click", (e) => {
  if (e.target.tagName === "LI") {
    alert("Клик по товару: " + e.target.textContent);
  }
});

document
  .getElementById("submitProduct")
  .addEventListener("click", function () {
    const name = document.getElementById("productName").value;
    const price = document.getElementById("productPrice").value;

    // баг: проверка проходит с пустыми значениями
    if (!name || !price) {
      document.getElementById("formMessage").textContent =
        "Товар добавлен!";
    }

    const newItem = { name, price };
    products.push(newItem);

    renderProducts();
  });

// баг: перерендер удаляет обработчики (если они были бы)
function renderProducts() {
  const list = document.getElementById("productList");
  list.innerHTML = "";

  products.forEach((p) => {
    const li = document.createElement("li");
    li.textContent = `${p.name} — ${p.price}₽`;

    // баг: элемент получает неправильный класс и ломает layout
    li.classList.add("product-card");

    list.appendChild(li);
  });
}

// баг: тёмная тема работает через класс, но применяется неправильно
function toggleTheme() {
  document.classList.toggle("dark");
}
