import "./style.css";

// Show a hairline under the nav once the page is scrolled
const nav = document.getElementById("site-nav");
if (nav) {
  const update = () => {
    const scrolled = window.scrollY > 8;
    nav.classList.toggle("border-rule", scrolled);
    nav.classList.toggle("border-transparent", !scrolled);
  };
  update();
  window.addEventListener("scroll", update, { passive: true });
}

// Mobile menu
const toggle = document.getElementById("mobile-menu-toggle");
const menu = document.getElementById("mobile-menu");
const icon = document.getElementById("mobile-menu-icon");
const ICON_OPEN = `<line x1="4" y1="7" x2="20" y2="7"/><line x1="4" y1="17" x2="20" y2="17"/>`;
const ICON_CLOSE = `<line x1="18" y1="6" x2="6" y2="18"/><line x1="6" y1="6" x2="18" y2="18"/>`;

function setMenu(open) {
  menu.classList.toggle("hidden", !open);
  toggle.setAttribute("aria-expanded", String(open));
  toggle.setAttribute("aria-label", open ? "Close menu" : "Open menu");
  icon.innerHTML = open ? ICON_CLOSE : ICON_OPEN;
}

if (toggle && menu) {
  toggle.addEventListener("click", () => setMenu(menu.classList.contains("hidden")));
  menu.querySelectorAll("a").forEach((a) => a.addEventListener("click", () => setMenu(false)));
}

// Contact form: Web3Forms submission without leaving the page
const form = document.getElementById("contact-form");
if (form) {
  const button = form.querySelector('button[type="submit"]');
  const label = button.textContent;
  const success = document.getElementById("form-success");
  const error = document.getElementById("form-error");

  form.addEventListener("submit", async (e) => {
    e.preventDefault();
    success.classList.add("hidden");
    error.classList.add("hidden");
    button.disabled = true;
    button.textContent = "Sending…";

    try {
      const res = await fetch(form.action, {
        method: "POST",
        headers: { "Content-Type": "application/json", Accept: "application/json" },
        body: JSON.stringify(Object.fromEntries(new FormData(form))),
      });
      const data = await res.json();
      if (!data.success) throw new Error(data.message);
      success.classList.remove("hidden");
      form.reset();
    } catch {
      error.classList.remove("hidden");
    } finally {
      button.disabled = false;
      button.textContent = label;
    }
  });
}
