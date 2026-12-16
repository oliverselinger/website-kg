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

// Contact form: posted to the asq helpdesk (desk "kunden", form "contact") without leaving the page.
// asq.submit comes from https://asq.selinger.co.at/f/pow.js: it fetches a challenge, solves the
// proof of work and posts JSON; it throws on any error.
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
      if (!window.asq) throw new Error("asq not loaded");
      const data = new FormData(form);
      const fields = {};
      for (const k of ["company", "service"]) if (data.get(k)) fields[k] = data.get(k);
      await window.asq.submit(form.action, {
        email: data.get("email"),
        name: data.get("name"),
        subject: "New inquiry from selinger.co.at",
        text: data.get("message"),
        lang: "en",
        fields,
      });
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
