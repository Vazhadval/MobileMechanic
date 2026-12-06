(() => {
  const booking = document.getElementById("book-online");
  if (!booking) return;

  let page;
  try {
    page = new URL(booking.dataset.googleAppointmentUrl);
    if (page.origin !== "https://calendar.google.com" || page.username || page.password ||
        !/^\/calendar\/appointments\/schedules\/[\w-]+\/?$/.test(page.pathname)) return;
  } catch {
    return;
  }

  // Use only Google's public appointment scheduler, never a personal calendar embed.
  const calendar = booking.querySelector(".booking-calendar");
  const iframe = calendar.querySelector("iframe");
  const external = calendar.querySelector(".booking-external");
  const publicUrl = new URL(page.pathname, page.origin);
  external.href = publicUrl.href;

  const title = () => document.documentElement.lang === "es"
    ? "Reserva de citas de Google Calendar"
    : "Google Calendar appointment booking";
  iframe.title = title();
  new MutationObserver(() => { iframe.title = title(); }).observe(document.documentElement, {
    attributes: true,
    attributeFilter: ["lang"]
  });

  calendar.addEventListener("toggle", () => {
    if (!calendar.open || iframe.hasAttribute("src")) return;
    const embed = new URL(publicUrl);
    embed.searchParams.set("gv", "true");
    embed.searchParams.set("hl", document.documentElement.lang === "es" ? "es" : "en");
    iframe.src = embed.href;
  });

  document.querySelectorAll("#contact .booking-offline").forEach((element) => { element.hidden = true; });
  booking.dataset.bookingReady = "true";
  document.querySelectorAll("[data-booking-live]").forEach((element) => { element.hidden = false; });
})();
