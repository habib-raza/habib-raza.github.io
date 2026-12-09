/* =====================================================================
   SHARED HEADER, MENU AND FOOTER
   Edit your details here ONCE and every page updates.
   ===================================================================== */
const SITE = {
  name: "Habib Raza",
  tagline: "Finance · Public Policy · Development",
  email: "habib.raza@kdis.ac.kr",
  linkedin: "https://www.linkedin.com/in/habib-raza",
  location: "Sejong, Republic of Korea",
  cv: "files/Habib_Raza_CV.pdf",
  goatcounter: "habib"            // visitor statistics at https://habib.goatcounter.com
};

// Menu: [page file, label]. Add, remove or reorder pages here.
const MENU = [
  ["index.html", "Home"],
  ["research.html", "Research"],
  ["experience.html", "Experience"],
  ["education.html", "Education"],
  ["international.html", "International"],
  ["conferences.html", "Conferences"],
  ["cv.html", "CV"]
];

/* ----- nothing below needs editing ----- */
(function () {
  const here = location.pathname.split("/").pop() || "index.html";

  // dark mode (remembered per visitor)
  try { if (localStorage.getItem("theme") === "dark") document.body.classList.add("dark"); } catch (e) {}

  const header = document.createElement("header");
  header.className = "site-header";
  header.innerHTML =
    `<a class="site-name" href="index.html">${SITE.name}</a>
     <div class="site-tagline">${SITE.tagline}</div>
     <nav class="menu">${MENU.map(([f, l]) => `<a href="${f}"${f === here ? ' class="on"' : ""}>${l}</a>`).join("")}</nav>`;
  document.body.prepend(header);

  const i = {
    mail: '<svg viewBox="0 0 24 24"><rect x="3" y="5" width="18" height="14" rx="2"/><path d="m3 7 9 6 9-6"/></svg>',
    in: '<svg viewBox="0 0 24 24"><rect x="3" y="3" width="18" height="18" rx="3"/><path d="M8 10v7M8 7v.01M12 17v-4a2 2 0 0 1 4 0v4M12 10v7"/></svg>',
    cap: '<svg viewBox="0 0 24 24"><path d="m2 9 10-5 10 5-10 5z"/><path d="M6 11v5c3 2 9 2 12 0v-5"/><path d="M22 9v5"/></svg>',
    pin: '<svg viewBox="0 0 24 24"><path d="M12 21s-7-6.2-7-11.5a7 7 0 0 1 14 0C19 14.8 12 21 12 21z"/><circle cx="12" cy="9.5" r="2.5"/></svg>',
    doc: '<svg viewBox="0 0 24 24"><path d="M14 3H7a2 2 0 0 0-2 2v14a2 2 0 0 0 2 2h10a2 2 0 0 0 2-2V8z"/><path d="M14 3v5h5M9 13h6M9 17h6"/></svg>'
  };
  const footer = document.createElement("footer");
  footer.className = "site-footer";
  footer.innerHTML =
    `<div class="icons">
       <a href="mailto:${SITE.email}" data-tip="${SITE.email}" aria-label="Email ${SITE.email}">${i.mail}</a>
       <a href="${SITE.linkedin}" target="_blank" rel="noopener" data-tip="LinkedIn" aria-label="LinkedIn">${i.in}</a>
       <a href="${SITE.cv}" target="_blank" data-tip="CV" aria-label="CV">${i.doc}</a>
     </div>
     <div class="loc">${i.pin}${SITE.location}</div>
     <div class="copy">© ${new Date().getFullYear()} ${SITE.name}</div>`;
  document.body.append(footer);

  const btn = document.createElement("button");
  btn.className = "theme-btn";
  btn.type = "button";
  btn.setAttribute("aria-label", "Switch light or dark theme");
  const setIcon = () => { btn.textContent = document.body.classList.contains("dark") ? "☀" : "☾"; };
  setIcon();
  btn.onclick = () => {
    document.body.classList.toggle("dark");
    try { localStorage.setItem("theme", document.body.classList.contains("dark") ? "dark" : "light"); } catch (e) {}
    setIcon();
  };
  document.body.append(btn);

  // "Abstract" / "Details" buttons open the box that follows them
  document.querySelectorAll("button.pill[data-open]").forEach(b => {
    b.addEventListener("click", () => {
      const box = b.closest(".item").querySelector(".drawer." + b.dataset.open);
      if (!box) return;
      box.classList.toggle("open");
      b.classList.toggle("open");
    });
  });

  // visitor statistics (GoatCounter: no cookies, no personal data)
  if (SITE.goatcounter) {
    const gc = document.createElement("script");
    gc.async = true;
    gc.src = "https://gc.zgo.at/count.js";
    gc.setAttribute("data-goatcounter", `https://${SITE.goatcounter}.goatcounter.com/count`);
    document.body.append(gc);
  }
})();
