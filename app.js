(function () {
  var root = document.documentElement;

  document.getElementById("year").textContent = new Date().getFullYear();

  // Theme toggle. Hidden in the HTML so it only appears when this script runs.
  var toggle = document.querySelector(".theme");
  var systemDark = window.matchMedia("(prefers-color-scheme: dark)");

  function isDark() {
    var set = root.dataset.theme;
    return set ? set === "dark" : systemDark.matches;
  }
  function paintToggle() {
    var dark = isDark();
    toggle.setAttribute("aria-pressed", String(dark));
    toggle.textContent = dark ? "Light" : "Dark";
    toggle.setAttribute("aria-label", dark ? "Switch to light theme" : "Switch to dark theme");
  }
  toggle.hidden = false;
  paintToggle();
  toggle.addEventListener("click", function () {
    var next = isDark() ? "light" : "dark";
    root.dataset.theme = next;
    try { localStorage.setItem("theme", next); } catch (e) {}
    paintToggle();
  });
  systemDark.addEventListener("change", paintToggle);

  // Work section: replace the saved list with the live one from GitHub.
  var list = document.getElementById("projects");
  var sync = document.getElementById("sync");
  var note = document.querySelector(".note");

  var dateFmt = new Intl.DateTimeFormat("en-MY", { day: "numeric", month: "short", year: "numeric" });
  var timeFmt = new Intl.DateTimeFormat("en-MY", { day: "numeric", month: "short", hour: "numeric", minute: "2-digit" });

  function el(tag, cls, text) {
    var node = document.createElement(tag);
    if (cls) node.className = cls;
    if (text) node.textContent = text;
    return node;
  }

  function link(href, text) {
    var a = el("a", null, text);
    a.href = href;
    a.rel = "noopener";
    return a;
  }

  function render(project) {
    var li = el("li", "entry");

    var meta = el("p", "meta");
    if (project.status) meta.appendChild(el("span", "status", project.status));
    var updated = el("span", null, "Updated ");
    var time = el("time", null, dateFmt.format(new Date(project.pushedAt)));
    time.dateTime = project.pushedAt;
    updated.appendChild(time);
    meta.appendChild(updated);
    li.appendChild(meta);

    li.appendChild(el("h3", null, project.title));
    if (project.summary) li.appendChild(el("p", null, project.summary));
    if (project.highlights.length) {
      var points = el("ul", "points");
      project.highlights.forEach(function (h) { points.appendChild(el("li", null, h)); });
      li.appendChild(points);
    }
    if (project.stack.length) {
      var stack = el("ul", "stack");
      stack.setAttribute("aria-label", "Built with");
      project.stack.forEach(function (t) { stack.appendChild(el("li", null, t)); });
      li.appendChild(stack);
    }
    if (project.homepage || project.source) {
      var row = el("p", "links-row");
      if (project.homepage) row.appendChild(link(project.homepage, "Visit site"));
      if (project.source) row.appendChild(link(project.source, "Source code"));
      li.appendChild(row);
    }
    return li;
  }

  sync.textContent = "Checking GitHub for updates…";

  fetch("/api/projects", { headers: { Accept: "application/json" } })
    .then(function (res) {
      return res.json().then(function (data) {
        if (!res.ok) throw new Error(data.error || "HTTP " + res.status);
        return data;
      });
    })
    .then(function (data) {
      list.replaceChildren();
      if (!data.projects.length) {
        list.appendChild(el("li", "empty", "No projects are tagged for the portfolio yet."));
      } else {
        data.projects.forEach(function (p) { list.appendChild(render(p)); });
      }
      var anyPrivate = data.projects.some(function (p) { return !p.source; });
      note.hidden = !anyPrivate;
      sync.textContent = "Synced from GitHub, " + timeFmt.format(new Date(data.checkedAt)) + ".";
    })
    .catch(function (err) {
      if (window.console) console.warn("Project sync failed:", err.message);
      sync.textContent = "Couldn't reach GitHub just now, so this is the last saved list.";
    });
})();
