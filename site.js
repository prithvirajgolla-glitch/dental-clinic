// Fills the page from content.js and faq.js. You should not need to edit this file.
(function () {
  const { clinic, services, hours, team, faq } = window.SITE;
  const $ = (id) => document.getElementById(id);
  const all = (sel, fn) => document.querySelectorAll(sel).forEach(fn);
  const el = (tag, text, cls) => {
    const node = document.createElement(tag);
    if (text) node.textContent = text;
    if (cls) node.className = cls;
    return node;
  };
  const place = encodeURIComponent(clinic.address);

  document.title = clinic.name;
  all("[data-text]", (n) => { n.textContent = clinic[n.dataset.text] || ""; });
  all("[data-phone]", (n) => {
    n.textContent = "Call " + clinic.phone;
    n.href = "tel:" + clinic.phone.replace(/[^\d+]/g, "");
  });
  all("[data-directions]", (n) => { n.href = "https://www.google.com/maps/dir/?api=1&destination=" + place; });
  $("map").src = "https://www.google.com/maps?output=embed&q=" + place;
  $("email").textContent = clinic.email;
  $("email").href = "mailto:" + clinic.email;
  if (clinic.notice) { $("notice").textContent = clinic.notice; $("notice").hidden = false; }

  services.forEach((s) => {
    const li = el("li");
    li.append(el("h3", s.name), el("p", s.description));
    if (s.price) li.append(el("p", s.price, "price"));
    $("service-list").append(li);
  });
  team.forEach((t) => {
    const li = el("li"), text = el("div");
    const words = t.name.replace(/^dr\.?\s+/i, "").replace(/,.*$/, "").split(/\s+/).filter(Boolean);
    const initials = el("span", words.map((w) => w[0]).filter((c, i, a) => i === 0 || i === a.length - 1).join("").toUpperCase(), "initials");
    initials.setAttribute("aria-hidden", "true");
    text.append(el("h3", t.name), el("p", t.role, "role"), el("p", t.bio));
    li.append(initials, text);
    $("team-list").append(li);
  });
  faq.forEach((f) => {
    const d = el("details");
    d.append(el("summary", f.question), el("p", f.answer));
    $("faq-list").append(d);
  });
  if (!faq.length) all("[data-faq]", (n) => { n.hidden = true; });
  hours.forEach((h) => {
    const row = el("div");
    row.append(el("dt", h.day), el("dd", h.time));
    $("hours").append(row);
  });
})();
