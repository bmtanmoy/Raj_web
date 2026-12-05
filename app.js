const search = document.getElementById("search");
const filters = document.querySelectorAll(".filter");
const cards = document.querySelectorAll(".card");
const noResult = document.getElementById("no-result");

let category = "all";

function updateCards() {
  const text = search.value.trim().toLowerCase();
  let count = 0;

  cards.forEach((card) => {
    const matchText = card.textContent.toLowerCase().includes(text);
    const matchCategory =
      category === "all" || card.dataset.category === category;

    card.hidden = !(matchText && matchCategory);
    if (!card.hidden) count++;
  });

  noResult.hidden = count > 0;
}

search.addEventListener("input", updateCards);

filters.forEach((button) => {
  button.addEventListener("click", () => {
    filters.forEach((b) => b.classList.remove("active"));
    button.classList.add("active");
    category = button.dataset.filter;
    updateCards();
  });
});

// Scroll animation
const observer = new IntersectionObserver(
  (entries) => {
    entries.forEach((entry) => {
      if (entry.isIntersecting) entry.target.classList.add("show");
    });
  },
  { threshold: 0.1 },
);

document.querySelectorAll(".reveal").forEach((el) => observer.observe(el));

document.getElementById("year").textContent = new Date().getFullYear();
