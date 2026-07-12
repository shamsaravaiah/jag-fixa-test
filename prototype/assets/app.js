/* Konfetti — shared UI helpers */

function sidebar(active) {
  const item = (href, label, key, badge) =>
    `<a href="${href}" class="${active === key ? "active" : ""}">
      ${label}${badge ? `<span class="badge pill pill-accent">${badge}</span>` : ""}
    </a>`;

  return `
  <aside class="sidebar">
    <a class="brand" href="dashboard.html">
      <span class="brand-mark">K</span>
      <span class="brand-name">Konfetti<small>Celebration platform</small></span>
    </a>
    <nav class="nav">
      <div class="nav-label">Workspace</div>
      ${item("dashboard.html", "Dashboard", "dash")}
      ${item("employees.html", "People &amp; dates", "emp")}
      ${item("catalog.html", "Cake catalog", "cat")}
      ${item("order.html", "New order", "order")}
      ${item("assistant.html", "Assistant", "ai")}
      ${item("messages.html", "Messages", "msg", "2")}
      <div class="nav-label">Bakery</div>
      ${item("bakery.html", "Order inbox", "bakery", "3")}
      ${item("invoices.html", "Invoicing", "inv")}
    </nav>
    <div class="side-foot">
      <div class="userchip">
        <div class="avatar">MC</div>
        <div>
          <div class="u-name">Maria Chen</div>
          <div class="u-org">HR · Northwind AB</div>
        </div>
      </div>
    </div>
  </aside>`;
}

function topbar(title, extra = "") {
  return `
  <div class="topbar">
    <h1>${title}</h1>
    <div class="spacer"></div>
    <div class="searchbox">
      <input placeholder="Search people, orders, cakes…"/>
      <span class="kbd">⌘K</span>
    </div>
    <button class="icon-btn">Notifications<span class="dot"></span></button>
    ${extra}
  </div>`;
}

function toast(msg) {
  let t = document.querySelector(".toast");
  if (!t) {
    t = document.createElement("div");
    t.className = "toast";
    document.body.appendChild(t);
  }
  t.textContent = msg;
  requestAnimationFrame(() => t.classList.add("show"));
  clearTimeout(window.__toastT);
  window.__toastT = setTimeout(() => t.classList.remove("show"), 2600);
}

function money(n) { return n.toLocaleString("sv-SE") + " kr"; }

/* Smooth crossfade navigation for file:// (where cross-document
   view transitions don't fire). Over http(s) the CSS @view-transition
   handles it, so we only enhance the file:// case. */
(function () {
  var reduce = window.matchMedia && window.matchMedia("(prefers-reduced-motion: reduce)").matches;
  if (location.protocol !== "file:" || reduce) return;

  document.addEventListener("click", function (e) {
    var a = e.target.closest ? e.target.closest("a") : null;
    if (!a) return;
    var href = a.getAttribute("href");
    if (!href || href.charAt(0) === "#" || !/\.html($|[?#])/.test(href)) return;
    if (a.target === "_blank" || e.metaKey || e.ctrlKey || e.shiftKey || e.altKey) return;
    e.preventDefault();
    if (document.body.classList.contains("leaving")) return;
    document.body.classList.add("leaving");
    setTimeout(function () { window.location.href = href; }, 165);
  });

  // Clear the leaving state if the page is restored from bfcache
  window.addEventListener("pageshow", function () {
    document.body.classList.remove("leaving");
  });
})();
