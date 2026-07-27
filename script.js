const search = document.querySelector("#search"),
  cards = [...document.querySelectorAll(".card")],
  empty = document.querySelector("#empty");
let active = "all";
function render() {
  const q = search.value.trim().toLowerCase();
  let shown = 0;
  cards.forEach((card) => {
    const matchesFilter = active === "all" || card.dataset.category === active;
    const matchesSearch =
      !q ||
      (card.innerText + " " + card.dataset.search).toLowerCase().includes(q);
    card.hidden = !(matchesFilter && matchesSearch);
    if (!card.hidden) shown++;
  });
  empty.style.display = shown ? "none" : "block";
}
document.querySelectorAll(".filter").forEach((btn) =>
  btn.addEventListener("click", () => {
    document.querySelector(".filter.active").classList.remove("active");
    btn.classList.add("active");
    active = btn.dataset.filter;
    render();
  }),
);
search.addEventListener("input", render);
document.addEventListener("keydown", (e) => {
  if (e.key === "/" && document.activeElement !== search) {
    e.preventDefault();
    search.focus();
  }
});
