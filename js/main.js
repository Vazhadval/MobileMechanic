(function () {
  const toggle = document.querySelector(".nav-toggle");
  const menu = document.getElementById("nav-menu");

  toggle.addEventListener("click", () => {
    const open = menu.classList.toggle("open");
    toggle.setAttribute("aria-expanded", String(open));
  });

  menu.querySelectorAll("a").forEach((link) => {
    link.addEventListener("click", () => {
      menu.classList.remove("open");
      toggle.setAttribute("aria-expanded", "false");
    });
  });

  document.getElementById("year").textContent = new Date().getFullYear();

  const form = document.getElementById("booking-form");
  const status = document.getElementById("form-status");

  const todayIso = new Date().toISOString().split("T")[0];
  form.elements.date.min = todayIso;

  form.addEventListener("submit", (event) => {
    event.preventDefault();

    let valid = true;
    form.querySelectorAll("[required]").forEach((field) => {
      const filled = field.value.trim() !== "";
      field.classList.toggle("invalid", !filled);
      if (!filled) valid = false;
    });

    if (!valid) {
      status.textContent = "Please fill in all required fields.";
      status.classList.add("error");
      return;
    }

    status.classList.remove("error");
    const data = Object.fromEntries(new FormData(form).entries());
    status.textContent = `Thanks, ${data.name}! We'll call you at ${data.phone} to confirm your ${data.service} appointment.`;
    form.reset();
  });
})();
