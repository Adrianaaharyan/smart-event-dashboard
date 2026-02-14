const form = document.getElementById("eventForm");
const container = document.getElementById("eventContainer");
const clearAllBtn = document.getElementById("clearAll");
const sampleBtn = document.getElementById("sample");

form.addEventListener("submit", function (e) {
  e.preventDefault();

  const title = document.getElementById("title").value;
  const date = document.getElementById("date").value;
  const category = document.getElementById("category").value;
  const desc = document.getElementById("description").value;

  addEvent(title, date, category, desc);
  form.reset();
});

function addEvent(title, date, category, desc) {
  container.querySelector(".empty")?.remove();

  const card = document.createElement("div");
  card.className = "event-card";

  card.innerHTML = `
    <h4>${title}</h4>
    <small>${date} | ${category}</small>
    <p>${desc}</p>
    <button class="interest">Interested</button>
    <button class="delete">X</button>
  `;

  container.appendChild(card);
}

container.addEventListener("click", function (e) {
  const card = e.target.closest(".event-card");
  if (!card) return;

  if (e.target.classList.contains("interest")) {
    card.classList.toggle("interested");

    e.target.textContent = card.classList.contains("interested")
      ? "Interested ✔"
      : "Interested";
  }

  if (e.target.classList.contains("delete")) {
    card.remove();
    if (container.children.length === 0) {
      container.innerHTML = `<p class="empty">No events yet. Add your first event!</p>`;
    }
  }
});

clearAllBtn.addEventListener("click", () => {
  container.innerHTML = `<p class="empty">No events yet. Add your first event!</p>`;
});

sampleBtn.addEventListener("click", () => {
  addEvent("Emifest", "2026-02-14", "Conference", "Sample event description");
});

const textDemo = document.getElementById("textDemo");
document.getElementById("textBtn").addEventListener("click", () => {
  console.log("innerHTML:", textDemo.innerHTML);
  console.log("innerText:", textDemo.innerText);
  console.log("textContent:", textDemo.textContent);

  textDemo.textContent = "Text updated using textContent";
});
