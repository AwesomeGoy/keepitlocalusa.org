(function () {
  "use strict";

  var $ = function (sel) { return document.querySelector(sel); };
  var esc = function (s) {
    return String(s == null ? "" : s).replace(/[&<>"']/g, function (c) {
      return { "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;" }[c];
    });
  };
  var fmtDate = function (d) {
    var m = /^(\d{4})-(\d{2})-(\d{2})$/.exec(d || "");
    if (!m) return esc(d || "");
    return new Date(Date.UTC(+m[1], +m[2] - 1, +m[3])).toLocaleDateString("en-US", {
      year: "numeric", month: "short", day: "numeric", timeZone: "UTC"
    });
  };
  var telHref = function (phone) {
    var digits = String(phone || "").toUpperCase().replace(/[^A-Z0-9]/g, "");
    var map = { A: "2", B: "2", C: "2", D: "3", E: "3", F: "3", G: "4", H: "4", I: "4", J: "5", K: "5", L: "5", M: "6", N: "6", O: "6", P: "7", Q: "7", R: "7", S: "7", T: "8", U: "8", V: "8", W: "9", X: "9", Y: "9", Z: "9" };
    digits = digits.replace(/[A-Z]/g, function (ch) { return map[ch] || ""; });
    if (digits.length === 10) digits = "1" + digits;
    return digits ? "tel:+" + digits : "";
  };

  var data = null;
  var sectionName = window.KIL_SECTION_NAME || "Mobile Businesses";

  function catLabel(id) {
    var c = (data.categories || []).find(function (x) { return x.id === id; });
    return c ? c.label : id;
  }

  function fillStates() {
    var sel = $("#state");
    (data.states || []).forEach(function (s) {
      var label = s.name + (s.status === "available" ? "" : " — coming soon");
      sel.add(new Option(label, s.code));
    });
    sel.value = "AZ";
  }

  function fillFilters() {
    (data.categories || []).forEach(function (c) {
      $("#category").add(new Option(c.label, c.id));
    });
    var cities = {};
    (data.businesses || []).forEach(function (b) {
      (b.cities || []).forEach(function (city) { cities[city] = true; });
    });
    Object.keys(cities).sort(function (a, b) { return a.localeCompare(b); }).forEach(function (city) {
      $("#city").add(new Option(city, city));
    });
  }

  function haystack(b) {
    return [b.name, catLabel(b.category), b.description, b.service_area, (b.cities || []).join(" "), b.phone, b.email, b.website]
      .join(" ").toLowerCase();
  }

  function matches(b, q, cat, city) {
    if (b.state !== "AZ") return false;
    if (cat && b.category !== cat) return false;
    if (city && (b.cities || []).indexOf(city) === -1) return false;
    if (q) {
      var words = q.toLowerCase().split(/\s+/).filter(Boolean);
      var text = haystack(b);
      for (var i = 0; i < words.length; i++) if (text.indexOf(words[i]) === -1) return false;
    }
    return true;
  }

  function card(b) {
    var links = [];
    if (b.phone) {
      var href = telHref(b.phone);
      links.push(href ? '<a href="' + esc(href) + '">' + esc(b.phone) + "</a>" : esc(b.phone));
    }
    if (b.email) links.push('<a href="mailto:' + esc(b.email) + '">' + esc(b.email) + "</a>");
    if (b.website) links.push('<a href="' + esc(b.website) + '" rel="noopener" target="_blank">Website<span class="visually-hidden"> for ' + esc(b.name) + " (opens in new tab)</span></a>");
    if (b.social) links.push('<a href="' + esc(b.social) + '" rel="noopener" target="_blank">Social page<span class="visually-hidden"> for ' + esc(b.name) + " (opens in new tab)</span></a>");
    return '<li><article class="card biz-card" id="' + esc(b.id) + '">' +
      '<p class="card-meta">' + esc(catLabel(b.category)) + "</p>" +
      "<h3>" + esc(b.name) + "</h3>" +
      "<p>" + esc(b.description) + "</p>" +
      '<p class="biz-area"><span class="alt-label">Service area</span>' + esc(b.service_area) + "</p>" +
      (b.ownership_note ? '<p class="small">' + esc(b.ownership_note) + "</p>" : "") +
      (b.status_note ? '<p class="small biz-status">' + esc(b.status_note) + "</p>" : "") +
      (links.length ? '<p class="biz-contact">' + links.join(" · ") + "</p>" : '<p class="biz-contact">No public phone or website was listed on the page we checked.</p>') +
      '<p class="alt-meta"><a href="' + esc(b.source_url) + '" rel="noopener" target="_blank">Source<span class="visually-hidden"> for ' + esc(b.name) + " (opens in new tab)</span></a> · Checked " + fmtDate(b.checked_on) + "</p>" +
      "</article></li>";
  }

  function render() {
    var state = $("#state").value;
    var stateInfo = (data.states || []).find(function (s) { return s.code === state; });
    var coming = !stateInfo || stateInfo.status !== "available";
    $("#dir-filters").hidden = coming;
    $("#biz-list").hidden = coming;
    if (coming) {
      $("#state-status").textContent = (stateInfo ? stateInfo.name : "This state") + " is coming soon. Arizona is the first state in this directory.";
      $("#result-count").textContent = "";
      $("#biz-list").innerHTML = "";
      $("#dir-title").textContent = sectionName;
      return;
    }
    $("#state-status").textContent = "Showing Arizona. Other states are coming soon.";
    $("#dir-title").textContent = "Arizona listings";
    var q = $("#q").value.trim();
    var cat = $("#category").value;
    var city = $("#city").value;
    var list = (data.businesses || []).filter(function (b) { return matches(b, q, cat, city); });
    list.sort(function (a, b) { return a.name.localeCompare(b.name); });
    $("#result-count").textContent = list.length + " " + (list.length === 1 ? "business" : "businesses") + " shown";
    var ul = $("#biz-list");
    if (!list.length) {
      ul.innerHTML = '<li class="empty">No businesses match. Try clearing a filter.</li>';
      return;
    }
    ul.innerHTML = list.map(card).join("");
  }

  function readUrl() {
    var p = new URLSearchParams(location.search);
    if (p.get("q")) $("#q").value = p.get("q");
    if (p.get("category")) $("#category").value = p.get("category");
    if (p.get("city")) $("#city").value = p.get("city");
    if (p.get("state")) $("#state").value = p.get("state");
  }

  function syncUrl() {
    if (!history.replaceState) return;
    var p = [];
    if ($("#state").value && $("#state").value !== "AZ") p.push("state=" + encodeURIComponent($("#state").value));
    if ($("#q").value.trim()) p.push("q=" + encodeURIComponent($("#q").value.trim()));
    if ($("#category").value) p.push("category=" + encodeURIComponent($("#category").value));
    if ($("#city").value) p.push("city=" + encodeURIComponent($("#city").value));
    history.replaceState(null, "", location.pathname + (p.length ? "?" + p.join("&") : "") + location.hash);
  }

  fetch("./data/mobile-directory.json").then(function (r) {
    if (!r.ok) throw new Error("HTTP " + r.status);
    return r.json();
  }).then(function (json) {
    data = json;
    if (json.section_name) {
      sectionName = json.section_name;
      window.KIL_SECTION_NAME = json.section_name;
      document.querySelectorAll("[data-section-name]").forEach(function (el) { el.textContent = json.section_name; });
      document.title = json.section_name + " | Keep It Local USA";
    }
    fillStates();
    fillFilters();
    readUrl();
    render();
    $("#state").addEventListener("change", function () {
      $("#q").value = "";
      $("#category").value = "";
      $("#city").value = "";
      render();
      syncUrl();
    });
    ["category", "city"].forEach(function (id) {
      $("#" + id).addEventListener("change", function () { render(); syncUrl(); });
    });
    var t;
    $("#q").addEventListener("input", function () {
      clearTimeout(t);
      t = setTimeout(function () { render(); syncUrl(); }, 120);
    });
  }).catch(function (err) {
    $("#result-count").textContent = "Could not load the directory. If you opened this file directly, serve the folder with a local web server.";
    console.error(err);
  });
})();
