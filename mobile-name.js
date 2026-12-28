/* Directory display name. The one place to change it is section_name in data/mobile-directory.json.
   This script copies that name onto any element marked data-section-name. */
(function () {
  function apply(name) {
    if (!name) return;
    window.KIL_SECTION_NAME = name;
    document.querySelectorAll("[data-section-name]").forEach(function (el) {
      el.textContent = name;
    });
    if (document.body && document.body.dataset.sectionPage === "mobile") {
      document.title = name + " | Keep It Local USA";
    }
  }
  function load() {
    fetch("./data/mobile-directory.json").then(function (r) { return r.ok ? r.json() : null; }).then(function (data) {
      if (data && data.section_name) apply(data.section_name);
    }).catch(function () {});
  }
  if (document.readyState === "loading") document.addEventListener("DOMContentLoaded", load);
  else load();
})();
