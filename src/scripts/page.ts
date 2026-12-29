// Transfer slider, mobile menu, message builder. The page works without this file.
const range = document.querySelector<HTMLInputElement>("#transfer");
const box = document.querySelector<HTMLElement>(".transfer");
if (range && box) {
  const set = (v: number) => {
    box.style.setProperty("--p", `${v}%`);
    range.setAttribute("aria-valuetext", `Трафарет відкрито на ${Math.round(v)} відсотків`);
  };
  range.addEventListener("input", () => set(Number(range.value)));
}
const btn = document.querySelector<HTMLButtonElement>(".menu-btn");
const nav = document.querySelector<HTMLElement>("#nav");
const toggle = (open: boolean) => {
  btn?.setAttribute("aria-expanded", String(open));
  if (btn) btn.textContent = open ? "Закрити" : "Меню";
  nav?.classList.toggle("is-open", open);
};
btn?.addEventListener("click", () => toggle(btn.getAttribute("aria-expanded") !== "true"));
nav?.addEventListener("click", (e) => { if ((e.target as HTMLElement).closest("a")) toggle(false); });
document.addEventListener("keydown", (e) => {
  if (e.key === "Escape" && btn?.getAttribute("aria-expanded") === "true") { toggle(false); btn.focus(); }
});
const form = document.querySelector<HTMLFormElement>("#brief");
const text = document.querySelector<HTMLOutputElement>("#brief-text");
const status = document.querySelector<HTMLElement>("#brief-status");
form?.addEventListener("submit", (e) => e.preventDefault());
form?.addEventListener("change", () => {
  const d = new FormData(form);
  if (text) text.textContent = `Вітаю! Хочу ${d.get("size")} тату, стиль: ${d.get("style")}, місце: ${d.get("place")}. Підкажіть, будь ласка, вартість і вільний час.`;
  if (status) status.textContent = "";
});
document.querySelector("#brief-copy")?.addEventListener("click", async () => {
  try {
    await navigator.clipboard.writeText(text?.textContent ?? "");
    if (status) status.textContent = "Скопійовано. Вставте текст у повідомлення студії.";
  } catch {
    if (status) status.textContent = "Не вдалося скопіювати. Виділіть текст і скопіюйте вручну.";
  }
});
// Mobile booking bar appears once the first-screen buttons have left the view.
const dock = document.querySelector<HTMLElement>(".dock");
const heroActions = document.querySelector<HTMLElement>(".hero .actions");
if (dock && heroActions && "IntersectionObserver" in window) {
  new IntersectionObserver(([e]) => dock.classList.toggle("is-on", !e.isIntersecting && e.boundingClientRect.top < 0)).observe(heroActions);
} else dock?.classList.add("is-on");
