const langBtn = document.querySelector("#lang");
const menuBtn = document.querySelector("#menu");
const nav = document.querySelector("#nav");

document.querySelectorAll("[data-en][data-fa]").forEach((el) => {
  if (el.querySelector(":scope > .bilingual-en")) return;

  const english = document.createElement("span");
  english.className = "bilingual-en";
  english.innerHTML = el.dataset.en;

  const persian = document.createElement("span");
  persian.className = "bilingual-fa";
  persian.dir = "rtl";
  persian.lang = "fa";
  persian.innerHTML = el.dataset.fa;

  el.replaceChildren(english, persian);
});

document.body.classList.add("bilingual-ready");

function setPersianVisible(visible) {
  document.body.classList.toggle("fa-hidden", !visible);
  langBtn.textContent = visible ? "FA −" : "FA +";
  langBtn.setAttribute("aria-pressed", String(visible));
  langBtn.setAttribute(
    "aria-label",
    visible ? "Hide Persian translations" : "Show Persian translations"
  );
}

setPersianVisible(true);
langBtn.addEventListener("click", () => {
  setPersianVisible(document.body.classList.contains("fa-hidden"));
});

menuBtn.addEventListener("click", () => nav.classList.toggle("open"));
nav.querySelectorAll("a").forEach((link) => {
  link.addEventListener("click", () => nav.classList.remove("open"));
});