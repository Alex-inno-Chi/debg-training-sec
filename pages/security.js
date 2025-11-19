// === Reflected XSS ===
const params = new URLSearchParams(location.search);
document.getElementById("reflected").innerHTML =
  "Привет, " + (params.get("user") || "Гость"); // УЯЗВИМО

// === Stored XSS ===
document.getElementById("addComment").addEventListener("click", () => {
  const c = document.getElementById("commentInput").value;
  const li = document.createElement("li");

  // опасно
  li.innerHTML = c;
  document.getElementById("comments").append(li);
});

// === DOM-based XSS ===
document.getElementById("dangerousButton").onclick = () => {
  const code = prompt("Введи JS-код:");
  eval(code); // ужасно и намеренно оставлено
};

// === Open redirect ===
document.getElementById("loginLink").href =
  params.get("redirect") || "../login.html"; // позволяeт redirect куда угодно

// === CSS injection ===
document.getElementById("applyCss").onclick = () => {
  const value = document.getElementById("cssVar").value;
  document.documentElement.style.setProperty("--user-color", value); // небезопасно
};
