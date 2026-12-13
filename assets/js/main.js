/* ==========================================================
   Centre for Inclusive Practice (CIP) website
   main.js: small, dependency-free interactions for every page.
   Each feature only runs if its markup is on the page.
   Forms here only show a thank-you message: connect them to
   Wix Forms / Wix Bookings (or your back end) when building.
   ========================================================== */
(function () {
  "use strict";

  var $ = function (sel, root) { return (root || document).querySelector(sel); };
  var $$ = function (sel, root) { return Array.prototype.slice.call((root || document).querySelectorAll(sel)); };

  /* ---------- 1. Mobile menu ---------- */
  $$(".nav-toggle").forEach(function (btn) {
    var nav = document.getElementById(btn.getAttribute("aria-controls"));
    if (!nav) return;
    btn.addEventListener("click", function () {
      var open = btn.getAttribute("aria-expanded") === "true";
      btn.setAttribute("aria-expanded", String(!open));
      nav.classList.toggle("is-open", !open);
    });
    $$("a", nav).forEach(function (a) {
      a.addEventListener("click", function () {
        btn.setAttribute("aria-expanded", "false");
        nav.classList.remove("is-open");
      });
    });
  });

  /* ---------- 2. Switchers: one button shows one panel ----------
     <div data-switch [data-attr="aria-current"]>
       <button data-target="panel-id">…</button>
       <div id="panel-id" data-panel>…</div>
     </div>                                                   */
  $$("[data-switch]").forEach(function (group) {
    var attr = group.getAttribute("data-attr") || "aria-pressed";
    var buttons = $$("[data-target]", group).filter(function (b) { return b.closest("[data-switch]") === group; });
    var panels = $$("[data-panel]", group).filter(function (p) { return p.closest("[data-switch]") === group; });
    function activate(btn, focus) {
      buttons.forEach(function (b) {
        var on = b === btn;
        if (attr === "aria-current") { on ? b.setAttribute(attr, "step") : b.removeAttribute(attr); }
        else { b.setAttribute(attr, String(on)); }
        if (b.getAttribute("role") === "tab") b.tabIndex = on ? 0 : -1;
      });
      panels.forEach(function (p) { p.hidden = p.id !== btn.getAttribute("data-target"); });
      if (focus) btn.focus();
    }
    buttons.forEach(function (b, i) {
      b.addEventListener("click", function () { activate(b); });
      if (b.getAttribute("role") === "tab") {
        b.addEventListener("keydown", function (e) {
          if (e.key === "ArrowRight" || e.key === "ArrowLeft") {
            e.preventDefault();
            var next = buttons[(i + (e.key === "ArrowRight" ? 1 : buttons.length - 1)) % buttons.length];
            activate(next, true);
          }
        });
      }
    });
  });

  /* ---------- 3. Text setters (virtual tour centre and chapters) ----------
     <button data-set="tourCentre" data-value="Parklands">  → updates [data-show="tourCentre"] */
  $$("[data-set]").forEach(function (btn) {
    btn.addEventListener("click", function () {
      var key = btn.getAttribute("data-set");
      $$('[data-set="' + key + '"]').forEach(function (b) { b.setAttribute("aria-pressed", String(b === btn)); });
      $$('[data-show="' + key + '"]').forEach(function (el) { el.textContent = btn.getAttribute("data-value"); });
    });
  });

  /* ---------- 4. Filters (CPD courses, practitioner directory) ---------- */
  $$("[data-filter-scope]").forEach(function (scope) {
    var items = $$("[data-item]", scope);
    var buttons = $$("[data-filter]", scope);
    var search = $("[data-search]", scope);
    var selects = $$("[data-select]", scope);
    var countEl = $("[data-count]", scope);
    var emptyEl = $("[data-empty]", scope);
    var active = "all";
    function apply() {
      var q = search ? search.value.trim().toLowerCase() : "";
      var shown = 0;
      items.forEach(function (it) {
        var ok = active === "all" || it.getAttribute("data-cat") === active;
        selects.forEach(function (s) {
          var v = s.value, key = s.getAttribute("data-select");
          if (v !== "all" && it.getAttribute("data-" + key) !== v) ok = false;
        });
        if (q && it.textContent.toLowerCase().indexOf(q) === -1) ok = false;
        it.hidden = !ok;
        if (ok) shown++;
      });
      if (countEl) countEl.textContent = shown;
      if (emptyEl) emptyEl.hidden = shown !== 0;
    }
    buttons.forEach(function (b) {
      b.addEventListener("click", function () {
        active = b.getAttribute("data-filter");
        buttons.forEach(function (x) { x.setAttribute("aria-pressed", String(x === b)); });
        apply();
      });
    });
    if (search) search.addEventListener("input", apply);
    selects.forEach(function (s) { s.addEventListener("change", apply); });
    var form = search ? search.closest("form") : null;
    if (form) form.addEventListener("submit", function (e) { e.preventDefault(); apply(); });
    apply();
  });

  /* ---------- 5. Checklists with a score (Quality Mark self-check, onboarding) ---------- */
  $$("[data-checklist]").forEach(function (box) {
    var inputs = $$('input[type="checkbox"]', box);
    var results = $$("[data-result-min]", box);
    function update() {
      var n = inputs.filter(function (i) { return i.checked; }).length;
      $$("[data-score]", box).forEach(function (el) { el.textContent = n; });
      $$("[data-total]", box).forEach(function (el) { el.textContent = inputs.length; });
      $$("progress", box).forEach(function (p) { p.max = inputs.length; p.value = n; });
      var best = null;
      results.forEach(function (r) {
        var min = Number(r.getAttribute("data-result-min"));
        if (n >= min && (!best || min > Number(best.getAttribute("data-result-min")))) best = r;
      });
      results.forEach(function (r) { r.hidden = r !== best; });
    }
    inputs.forEach(function (i) { i.addEventListener("change", update); });
    update();
  });

  /* ---------- 6. Home Foundations package picker ---------- */
  $$("[data-packages]").forEach(function (wrap) {
    var buttons = $$("[data-package]", wrap);
    function select(btn) {
      buttons.forEach(function (b) {
        var on = b === btn;
        b.setAttribute("aria-pressed", String(on));
        b.textContent = on ? "Selected ✓" : "Choose " + b.getAttribute("data-package");
        b.classList.toggle("btn-green", on);
        b.classList.toggle("btn-outline", !on);
        b.closest(".package").classList.toggle("is-selected", on);
      });
      $$("[data-package-name]").forEach(function (el) { el.textContent = btn.getAttribute("data-package"); });
      $$('select[name="package"]').forEach(function (s) { s.value = btn.getAttribute("data-package"); });
    }
    buttons.forEach(function (b) { b.addEventListener("click", function () { select(b); }); });
    var start = buttons.filter(function (b) { return b.getAttribute("aria-pressed") === "true"; })[0] || buttons[0];
    if (start) select(start);
  });

  /* ---------- 7. Booking (Admissions) ---------- */
  $$("[data-booking]").forEach(function (form) {
    var payBox = $("[data-paybox]", form);
    var submit = $("[data-submit]", form);
    var success = document.getElementById(form.getAttribute("data-success-id"));
    function val(name) { var c = $('input[name="' + name + '"]:checked', form); return c ? c.value : ""; }
    function isPaid() { var c = $('input[name="type"]:checked', form); return !!(c && c.hasAttribute("data-paid")); }
    function update() {
      var paid = isPaid();
      if (payBox) payBox.hidden = !paid;
      $$("[data-pay-required]", form).forEach(function (el) { el.required = paid; });
      if (submit) submit.textContent = paid ? "Pay KES [FEE] and confirm" : "Confirm free visit";
      ["centre", "type", "slot"].forEach(function (k) {
        $$('[data-sum="' + k + '"]').forEach(function (el) { el.textContent = val(k); });
      });
      var m = $('input[name="method"]:checked', form);
      $$("[data-method-note]", form).forEach(function (el) {
        el.textContent = m && m.value === "Card" ? "You will be taken to a secure card payment page." : "You will receive an M-Pesa prompt on your phone to enter your PIN.";
      });
    }
    $$("input", form).forEach(function (i) { i.addEventListener("change", update); });
    form.addEventListener("submit", function (e) {
      e.preventDefault();
      if (!form.reportValidity()) return;
      update();
      form.hidden = true;
      if (success) {
        $$("[data-paid-line]", success).forEach(function (el) { el.hidden = !isPaid(); });
        success.hidden = false;
        success.focus();
      }
    });
    update();
  });

  /* ---------- 8. Simple forms: show the thank-you message ---------- */
  $$("form[data-form]").forEach(function (form) {
    form.addEventListener("submit", function (e) {
      e.preventDefault();
      if (!form.reportValidity()) return;
      var success = document.getElementById(form.getAttribute("data-success-id"));
      form.hidden = true;
      if (success) { success.hidden = false; success.focus(); }
    });
  });

  /* ---------- 9. Staff admissions tracker (demo data only) ---------- */
  var board = $("[data-board]");
  if (board) {
    var stages = [
      { t: "Enquiry (tour sent)", next: "Auto-email sent with tour and booking link; watch for booking" },
      { t: "Visit booked", next: "Confirm details; prepare visit pack" },
      { t: "Visited", next: "Offer assessment slot on the day" },
      { t: "Assessment & consultation (paid)", next: "Check payment and questionnaire; hold consultation; send summary" },
      { t: "Offer sent", next: "Follow up on acceptance and deposit" },
      { t: "Onboarding", next: "Forms, EFL invite, induction" },
      { t: "Enrolled", next: "Settling-in check after 2 weeks" }
    ];
    var families = [
      { id: 1, name: "[Family A]", centre: "Parklands", age: 4, stage: 0, days: 0 },
      { id: 2, name: "[Family B]", centre: "South C", age: 7, stage: 0, days: 1 },
      { id: 3, name: "[Family C]", centre: "Parklands", age: 5, stage: 1, days: 2 },
      { id: 9, name: "[Family I]", centre: "South C", age: 6, stage: 1, days: 0 },
      { id: 4, name: "[Family D]", centre: "South C", age: 9, stage: 2, days: 3 },
      { id: 5, name: "[Family E]", centre: "Parklands", age: 6, stage: 3, days: 1 },
      { id: 6, name: "[Family F]", centre: "South C", age: 3, stage: 4, days: 4 },
      { id: 7, name: "[Family G]", centre: "Parklands", age: 8, stage: 5, days: 6 },
      { id: 8, name: "[Family H]", centre: "Parklands", age: 10, stage: 6, days: 12 }
    ];
    var centreFilter = "all";
    var render = function () {
      board.innerHTML = "";
      var visible = families.filter(function (f) { return centreFilter === "all" || f.centre === centreFilter; });
      stages.forEach(function (st, i) {
        var col = document.createElement("section");
        col.className = "board-col";
        var cards = visible.filter(function (f) { return f.stage === i; });
        var h = document.createElement("h2");
        h.innerHTML = "<span></span><span></span>";
        h.firstChild.textContent = st.t;
        h.lastChild.textContent = cards.length;
        col.appendChild(h);
        cards.forEach(function (f) {
          var c = document.createElement("article");
          c.className = "board-card";
          var lines = [
            ["strong", f.name],
            ["span", f.centre + " · Child age " + f.age],
            ["span", "Next: " + st.next],
            ["small", f.days + " days in stage"]
          ];
          lines.forEach(function (l) { var p = document.createElement("p"); var el = document.createElement(l[0]); el.textContent = l[1]; p.appendChild(el); c.appendChild(p); });
          if (i < stages.length - 1) {
            var b = document.createElement("button");
            b.type = "button";
            b.textContent = "Move to next stage →";
            b.addEventListener("click", function () { f.stage += 1; f.days = 0; render(); });
            c.appendChild(b);
          }
          col.appendChild(c);
        });
        board.appendChild(col);
      });
      var count = function (s) { return visible.filter(function (f) { return f.stage === s; }).length; };
      $$("[data-stat]").forEach(function (el) { el.textContent = count(Number(el.getAttribute("data-stat"))); });
    };
    $$("[data-centre-filter]").forEach(function (b) {
      b.addEventListener("click", function () {
        centreFilter = b.getAttribute("data-centre-filter");
        $$("[data-centre-filter]").forEach(function (x) { x.setAttribute("aria-pressed", String(x === b)); });
        render();
      });
    });
    render();
  }

  /* ---------- 10. Footer year ---------- */
  $$("[data-year]").forEach(function (el) { el.textContent = new Date().getFullYear(); });
})();
