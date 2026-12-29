// Fills the page from content.js. You should not need to edit this file.
(function () {
  const { clinic, services, hours, team } = window.SITE;
  const $ = (id) => document.getElementById(id);
  const el = (tag, text, cls) => {
    const node = document.createElement(tag);
    if (text) node.textContent = text;
    if (cls) node.className = cls;
    return node;
  };

  document.title = clinic.name;
  document.querySelectorAll("[data-text]").forEach((n) => { n.textContent = clinic[n.dataset.text] || ""; });
  document.querySelectorAll("[data-phone]").forEach((n) => {
    n.textContent = "Call " + clinic.phone;
    n.href = "tel:" + clinic.phone.replace(/[^\d+]/g, "");
  });
  $("email").textContent = clinic.email;
  $("email").href = "mailto:" + clinic.email;
  $("map").textContent = clinic.address;
  $("map").href = "https://www.google.com/maps/search/?api=1&query=" + encodeURIComponent(clinic.address);
  if (clinic.notice) { $("notice").textContent = clinic.notice; $("notice").hidden = false; }

  services.forEach((s) => {
    const li = el("li");
    li.append(el("h3", s.name), el("p", s.description));
    if (s.price) li.append(el("p", s.price, "price"));
    $("service-list").append(li);
  });
  team.forEach((t) => {
    const li = el("li");
    li.append(el("h3", t.name), el("p", t.role, "role"), el("p", t.bio));
    $("team-list").append(li);
  });
  hours.forEach((h) => {
    const row = el("div");
    row.append(el("dt", h.day), el("dd", h.time));
    $("hours").append(row);
  });

  // Decorative dental arch: 14 teeth along a curve, one highlighted.
  const widths = [46, 46, 38, 36, 34, 32, 38, 38, 32, 34, 36, 38, 46, 46];
  widths.forEach((w, i) => {
    const a = Math.PI * (1 + (i + 0.5) / widths.length);
    const x = 200 + 160 * Math.cos(a), y = 290 + 245 * Math.sin(a);
    const turn = Math.atan2(245 * Math.cos(a), -160 * Math.sin(a)) * 180 / Math.PI;
    const r = document.createElementNS("http://www.w3.org/2000/svg", "rect");
    const attrs = { x: x - w / 2, y: y - 25, width: w, height: 50, rx: 14, transform: `rotate(${turn} ${x} ${y})` };
    for (const k in attrs) r.setAttribute(k, attrs[k]);
    if (i === 9) r.setAttribute("class", "mark");
    $("arch").append(r);
  });
})();
