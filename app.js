/* Routing and rendering for the reading library. */

(function () {
  "use strict";

  var homeView = document.getElementById("home-view");
  var readerView = document.getElementById("reader-view");
  var cardGrid = document.getElementById("card-grid");
  var questionList = document.getElementById("question-list");

  var restoreTabFocus = false;
  var lastCivId = null;

  var QUESTION_LABELS = [
    "When did it take place?",
    "Where did it exist?",
    "What was children's life like?",
    "What jobs did people do?",
    "Who were the leaders?",
    "What were important inventions?",
    "How did it end?",
    "What are 3 interesting facts?"
  ];

  function civById(id) {
    for (var i = 0; i < CIVILIZATIONS.length; i++) {
      if (CIVILIZATIONS[i].id === id) return CIVILIZATIONS[i];
    }
    return null;
  }

  function parseHash() {
    var raw = window.location.hash.replace(/^#\/?/, "");
    if (!raw) return { id: null, tab: null };
    var parts = raw.split("/");
    var civ = civById(parts[0]);
    if (!civ) return { id: null, tab: null };
    var tab = null;
    if (parts[1]) {
      civ.sections.forEach(function (s) { if (s.id === parts[1]) tab = s.id; });
    }
    return { id: civ.id, tab: tab || civ.sections[0].id };
  }

  /* ---------------- Home ---------------- */

  function buildHome() {
    document.title = SITE.title + " | " + SITE.subtitle;

    CIVILIZATIONS.forEach(function (civ) {
      var card = document.createElement("a");
      card.className = "civ-card";
      card.href = "#/" + civ.id;
      card.style.setProperty("--card-accent", civ.accent);
      card.innerHTML =
        '<span class="civ-icon" aria-hidden="true">' + civ.icon + "</span>" +
        '<span class="tagline">' + civ.tagline + "</span>" +
        "<h3>" + civ.name + "</h3>" +
        "<p>" + civ.hook + "</p>" +
        '<span class="card-cta">Start reading <span aria-hidden="true">&rarr;</span></span>';
      cardGrid.appendChild(card);
    });

    QUESTION_LABELS.forEach(function (label, i) {
      var li = document.createElement("li");
      li.innerHTML = "<span>" + label + "</span>";
      questionList.appendChild(li);
    });
  }

  /* ---------------- Reader ---------------- */

  function panelId(civ, section) {
    return "panel-" + civ.id + "-" + section.id;
  }

  function tabId(civ, section) {
    return "tab-" + civ.id + "-" + section.id;
  }

  function sectionHtml(civ, section, index) {
    var html = "";
    html += '<p class="kicker">' + section.kicker + "</p>";
    html += "<h2>" + section.title + "</h2>";
    if (section.question) {
      html += '<p class="big-question">' + section.question + "</p>";
    }

    if (section.type === "facts") {
      html += '<div class="facts">';
      section.items.forEach(function (item, i) {
        html +=
          '<div class="fact"><span class="num" aria-hidden="true">' + (i + 1) + "</span>" +
          "<p>" + item + "</p></div>";
      });
      html += "</div>";
    } else {
      (section.paragraphs || []).forEach(function (p) {
        html += "<p>" + p + "</p>";
      });
      (section.groups || []).forEach(function (group) {
        html += "<h3>" + group.name + "</h3>";
        group.paragraphs.forEach(function (p) { html += "<p>" + p + "</p>"; });
      });
    }

    if (section.vocab && section.vocab.length) {
      html += '<div class="vocab"><h3>Words to know</h3><dl>';
      section.vocab.forEach(function (pair) {
        html += '<div class="row"><dt>' + pair[0] + "</dt> <dd>&mdash; " + pair[1] + "</dd></div>";
      });
      html += "</dl></div>";
    }

    if (section.think && section.think.length) {
      html += '<div class="think"><h3>Think it through</h3><ul>';
      section.think.forEach(function (q) { html += "<li>" + q + "</li>"; });
      html += "</ul></div>";
    }

    if (index === civ.sections.length - 1) {
      html +=
        '<div class="notebook"><h3>Now write it down</h3>' +
        "<p>Open your TDL notebook and answer this question in your own words. " +
        "Use evidence from the reading: a date, a place, a job, a person, or an object. " +
        "Then draw a quick sketch or diagram beside your answer.</p>" +
        "<p>Finished all eight tabs? Choose your three favorite facts, plan one slide each, " +
        "and add a picture, a map, or a timeline to your Google Slides presentation.</p></div>";
    }

    return html;
  }

  function buildReader(civ, activeTab) {
    document.title = civ.name + " | " + SITE.title;
    readerView.style.setProperty("--civ-accent", civ.accent);
    readerView.innerHTML = "";

    var back = document.createElement("a");
    back.className = "back-link";
    back.href = "#/";
    back.innerHTML = '<span aria-hidden="true">&larr;</span> All civilizations';
    readerView.appendChild(back);

    var head = document.createElement("header");
    head.className = "civ-head";
    head.innerHTML =
      '<span class="civ-icon" aria-hidden="true" style="--card-accent:' + civ.accent + '">' + civ.icon + "</span>" +
      "<div><h1>" + civ.name + "</h1>" +
      '<p class="tagline">' + civ.tagline + "</p>" +
      '<p class="hook">' + civ.hook + "</p></div>";
    readerView.appendChild(head);

    var tabbar = document.createElement("div");
    tabbar.className = "tabbar";
    tabbar.setAttribute("role", "tablist");
    tabbar.setAttribute("aria-label", civ.name + " questions");

    var panels = document.createElement("div");

    civ.sections.forEach(function (section, i) {
      var tab = document.createElement("button");
      tab.type = "button";
      tab.className = "tab";
      tab.id = tabId(civ, section);
      tab.setAttribute("role", "tab");
      tab.setAttribute("aria-controls", panelId(civ, section));
      var selected = section.id === activeTab;
      tab.setAttribute("aria-selected", selected ? "true" : "false");
      tab.tabIndex = selected ? 0 : -1;
      tab.textContent = section.label;
      tab.addEventListener("click", function () {
        window.location.hash = "#/" + civ.id + "/" + section.id;
      });
      tab.addEventListener("keydown", onTabKeydown);
      tabbar.appendChild(tab);

      var panel = document.createElement("section");
      panel.className = "panel";
      panel.id = panelId(civ, section);
      panel.setAttribute("role", "tabpanel");
      panel.setAttribute("aria-labelledby", tabId(civ, section));
      panel.tabIndex = 0;
      panel.hidden = !selected;
      panel.innerHTML = sectionHtml(civ, section, i);
      panels.appendChild(panel);
    });

    readerView.appendChild(tabbar);
    readerView.appendChild(panels);

    var active = tabbar.querySelector('[aria-selected="true"]');
    if (active && active.scrollIntoView) {
      active.scrollIntoView({ block: "nearest", inline: "center" });
    }
    if (active && restoreTabFocus) {
      restoreTabFocus = false;
      active.focus({ preventScroll: true });
    }
  }

  function onTabKeydown(event) {
    var keys = ["ArrowLeft", "ArrowRight", "Home", "End"];
    if (keys.indexOf(event.key) === -1) return;
    event.preventDefault();
    var tabs = Array.prototype.slice.call(this.parentNode.querySelectorAll(".tab"));
    var i = tabs.indexOf(this);
    var next = i;
    if (event.key === "ArrowLeft") next = (i - 1 + tabs.length) % tabs.length;
    if (event.key === "ArrowRight") next = (i + 1) % tabs.length;
    if (event.key === "Home") next = 0;
    if (event.key === "End") next = tabs.length - 1;
    restoreTabFocus = true;
    tabs[next].click();
  }

  /* ---------------- Router ---------------- */

  function render() {
    var route = parseHash();
    if (!route.id) {
      homeView.hidden = false;
      readerView.hidden = true;
      lastCivId = null;
      document.title = SITE.title + " | " + SITE.subtitle;
      return;
    }
    var civ = civById(route.id);
    homeView.hidden = true;
    readerView.hidden = false;
    buildReader(civ, route.tab);
    if (route.id !== lastCivId) {
      lastCivId = route.id;
      window.scrollTo(0, 0);
    }
  }

  buildHome();
  window.addEventListener("hashchange", render);
  render();
})();
