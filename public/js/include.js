/**
 * Universal component loader — fetches shared HTML partials and injects them
 * into every page so the navbar & footer only need to be edited in one place.
 */
(function () {
  "use strict";

  const components = [
    { id: "navbar-placeholder", url: "components/navbar.html" },
    { id: "footer-placeholder", url: "components/footer.html" },
  ];

  // Count how many placeholders actually exist on this page
  let total = 0;
  components.forEach((c) => {
    if (document.getElementById(c.id)) total++;
  });

  if (total === 0) return; // nothing to load

  let loaded = 0;

  function onComponentLoaded() {
    loaded++;
    if (loaded >= total) {
      document.dispatchEvent(new CustomEvent("componentsLoaded"));
    }
  }

  components.forEach((comp) => {
    const el = document.getElementById(comp.id);
    if (!el) return; // page doesn't use this component — skip

    fetch(comp.url)
      .then((res) => {
        if (!res.ok) throw new Error(`Failed to load ${comp.url}`);
        return res.text();
      })
      .then((html) => {
        el.outerHTML = html;
        onComponentLoaded();
      })
      .catch((err) => {
        console.error("include.js:", err);
        // Still count it so the event fires even on error
        onComponentLoaded();
      });
  });
})();