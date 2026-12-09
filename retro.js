// The 90s bits around the app: toolbar, location bar, status bar,
// spinning globe and the visit counter. The globe app itself lives in script.js.
(() => {
  const win = document.querySelector(".window");
  const statusText = document.getElementById("statusText");
  const routeButton = document.getElementById("routeButton");

  // Location bar shows the page address.
  document.getElementById("locationField").value = location.href;

  // Toolbar buttons.
  document.getElementById("toolBack").addEventListener("click", () => history.back());
  document.getElementById("toolForward").addEventListener("click", () => history.forward());
  document.getElementById("toolHome").addEventListener("click", () => {
    location.href = location.pathname;
  });
  document.getElementById("toolReload").addEventListener("click", () => location.reload());

  // Status bar + spinning globe while the page or a route is loading.
  let hovering = false;
  let pageLoading = document.readyState !== "complete";
  function sync() {
    win.classList.toggle("busy", pageLoading || routeButton.disabled);
    if (!hovering) {
      statusText.textContent = routeButton.disabled
        ? "Contacting host..."
        : pageLoading ? "Loading document..." : "Document: Done";
    }
  }
  new MutationObserver(sync).observe(routeButton, {
    attributes: true,
    attributeFilter: ["disabled"]
  });
  window.addEventListener("load", () => {
    pageLoading = false;
    sync();
  });
  sync();

  // Hovering a link shows where it goes, like old browsers did.
  document.addEventListener("mouseover", event => {
    const link = event.target.closest("a[href]");
    if (!link) return;
    hovering = true;
    statusText.textContent = link.href;
  });
  document.addEventListener("mouseout", event => {
    if (!event.target.closest("a[href]")) return;
    hovering = false;
    sync();
  });

  // Visit counter (counts visits from this browser only).
  let visits = 1;
  try {
    visits = (Number(localStorage.getItem("visitCounter")) || 0) + 1;
    localStorage.setItem("visitCounter", String(visits));
  } catch (error) {}
  document.getElementById("hitCounter").textContent = String(visits).padStart(6, "0");
})();
