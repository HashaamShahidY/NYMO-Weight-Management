/* NYMO Weight Management: interactive product screens (made-up patients only).
   Called by <NymoBehaviour/> after initCore, once per page view. Every listener is tied to `signal`,
   so nothing runs on after the visitor leaves the page.
   Each block is driven by a data-attribute and works without the others. */
export function initSite(signal) {
  "use strict";
  var d = document, $ = function (s, c) { return (c || d).querySelector(s); }, $$ = function (s, c) { return Array.prototype.slice.call((c || d).querySelectorAll(s)); };
  var reduce = matchMedia("(prefers-reduced-motion: reduce)").matches;
  var track = function (e, x) { window.nymoTrack && window.nymoTrack(e, x || {}); };
  var on = function (el, ev, fn) { if (el) el.addEventListener(ev, fn, { signal: signal }); };
  function flash(el) { if (reduce || !el) return; el.classList.remove("flash"); void el.offsetWidth; el.classList.add("flash"); }
  function nowTime() { var t = new Date(); return ("0" + t.getHours()).slice(-2) + ":" + ("0" + t.getMinutes()).slice(-2); }
  function press(group, btn) { group.forEach(function (b) { b.setAttribute("aria-pressed", b === btn ? "true" : "false"); }); }
  function pressed(b) { return b.getAttribute("aria-pressed") === "true"; }
  function say(p, text) { $("span", p).textContent = text; p.hidden = false; flash(p); }

  /* ---------- tabs: arrows, Home and End move between tabs, select follows focus ---------- */
  $$("[data-tabset]").forEach(function (s) {
    var tabs = $$('[role="tab"]', s), panels = $$('[role="tabpanel"]', s);
    function select(i) {
      tabs.forEach(function (t, k) { t.setAttribute("aria-selected", k === i ? "true" : "false"); t.tabIndex = k === i ? 0 : -1; });
      panels.forEach(function (p, k) { p.hidden = k !== i; });
    }
    tabs.forEach(function (t, i) {
      on(t, "click", function () { select(i); });
      on(t, "keydown", function (e) {
        var n = { ArrowRight: i + 1, ArrowDown: i + 1, ArrowLeft: i - 1, ArrowUp: i - 1, Home: 0, End: tabs.length - 1 }[e.key];
        if (n === undefined) return;
        e.preventDefault(); n = (n + tabs.length) % tabs.length; select(n); tabs[n].focus();
      });
    });
  });

  /* ---------- lines that tick, with a "x of y" count ---------- */
  $$("[data-tick]").forEach(function (t) {
    on(t, "click", function () {
      t.setAttribute("aria-pressed", pressed(t) ? "false" : "true");
      var c = t.closest("[data-consent]"); if (!c) return;
      var all = $$("[data-tick]", c), n = all.filter(pressed).length, out = $("[data-count]", c), full = n === all.length;
      out.textContent = n + " of " + all.length + " recorded"; out.className = "pill " + (full ? "pill-ok" : "pill-info");
    });
  });

  /* ---------- one-off actions: the button's message appears beside it ---------- */
  $$("[data-do]").forEach(function (b) {
    on(b, "click", function () { say(b.parentNode.querySelector(".done-msg"), b.dataset.do); b.disabled = true; });
  });

  /* ---------- filters ---------- */
  $$("[data-filter]").forEach(function (s) {
    var btns = $$("[data-f]", s), rows = $$("[data-s]", s);
    btns.forEach(function (b) {
      on(b, "click", function () { press(btns, b); rows.forEach(function (r) { r.hidden = b.dataset.f !== "all" && r.dataset.s !== b.dataset.f; }); });
    });
  });

  /* ---------- choose one, see what sits behind it: patient overview, dose changes, check-ins ---------- */
  $$("[data-pick]").forEach(function (s) {
    var btns = $$("[data-pick-btn]", s), outs = $$("[data-out]", s);
    btns.forEach(function (b) {
      on(b, "click", function () {
        var v = JSON.parse(b.dataset.pickBtn); press(btns, b);
        outs.forEach(function (o) { o.textContent = v[o.dataset.out]; }); flash(outs[0]);
      });
    });
  });

  /* ---------- verification record (signature): confirming the open check completes the BMI ---------- */
  $$("[data-check-rec]").forEach(function (s) {
    var b = $("[data-check-confirm]", s), who = $("[data-check-who]", s), bmi = $("[data-check-bmi]", s), pill = $("[data-check-pill]", s), sum = $("[data-check-sum]", s);
    on(b, "click", function () {
      who.textContent = who.dataset.checkWho; who.hidden = false; $("[data-check-open]", s).classList.remove("open");
      bmi.textContent = bmi.dataset.checkBmi; pill.textContent = "Ready for the prescriber"; pill.className = "pill pill-ok"; sum.classList.add("done");
      sum.tabIndex = -1; sum.focus({ preventScroll: true }); b.remove(); flash(sum); track("demo_check_confirmed", {});
    });
  });

  /* ---------- prescriber's decision: approve opens only when every check is recorded ---------- */
  $$("[data-decide]").forEach(function (s) {
    var c = $$("[data-choice]", s), out = $("[data-choice-out]", s), ticks = $$("[data-tick]", s);
    ticks.forEach(function (t) {
      on(t, "click", function () {
        var full = ticks.every(pressed); c[0].disabled = !full; press(c, null);
        out.textContent = full ? out.dataset.ready : out.dataset.idle;
      });
    });
    c.forEach(function (b) { on(b, "click", function () { press(c, b); out.textContent = b.dataset.choice; flash(out); track("demo_decision", { choice: b.textContent }); }); });
  });

  /* ---------- connected platform diagram ---------- */
  $$("[data-hub]").forEach(function (s) {
    var nodes = $$("[data-node]", s), wires = $$("[data-wire]", s), line = $("[data-hub-line]", s);
    nodes.forEach(function (n, i) {
      on(n, "click", function () { press(nodes, n); wires.forEach(function (w, k) { w.classList.toggle("on", k === i); }); line.textContent = n.dataset.line; flash(line); });
    });
  });

  /* ---------- status trails: online journey, pharmacy order ---------- */
  $$("[data-trail]").forEach(function (s) {
    var li = $$("li", s), b = $("[data-trail-next]", s), live = $("[data-trail-live]", s), label = $("span", b), idle = label.textContent;
    var start = li.findIndex(function (l) { return l.className === "now"; }), at = start;
    on(b, "click", function () {
      at = at >= li.length - 1 ? start : at + 1;
      li.forEach(function (l, i) { l.className = i < at ? "done" : i === at ? "now" : ""; });
      label.textContent = at === li.length - 1 ? "Start again" : idle;
      live.textContent = "Step " + (at + 1) + " of " + li.length;
    });
  });

  /* ---------- review schedule ---------- */
  $$("[data-sched]").forEach(function (s) {
    var p = $$("[data-point]", s), out = $("[data-sched-count]", s);
    p.forEach(function (b) {
      on(b, "click", function () {
        b.setAttribute("aria-pressed", pressed(b) ? "false" : "true");
        var n = p.filter(pressed).length; out.textContent = n + (n === 1 ? " point set" : " points set");
        var save = $("[data-do]", s); save.disabled = false; $(".done-msg", s).hidden = true;
      });
    });
  });

  /* ---------- subscription: pause beside the overdue review ---------- */
  $$("[data-member]").forEach(function (s) {
    var b = $("[data-mb-toggle]", s), st = $("[data-mb-state]", s);
    on(b, "click", function () {
      var off = !pressed(b); b.setAttribute("aria-pressed", off ? "true" : "false");
      b.textContent = off ? "Restart the plan" : "Pause the plan";
      st.textContent = off ? "Paused" : "Active"; st.className = "pill " + (off ? "pill-grey" : "pill-ok");
      $("[data-mb-pay]", s).textContent = off ? "On hold" : s.dataset.pay;
      $("[data-mb-paynote]", s).textContent = off ? "Nothing is taken while paused" : "Monthly, by card";
      $("[data-mb-msg]", s).textContent = off ? "Paused. Payments restart when the prescriber has completed the review." : "This plan renews before the overdue review. Pause it until the review is done?";
      track("demo_plan_pause", {});
    });
  });

  /* ---------- patient portal ---------- */
  $$("[data-portal]").forEach(function (s) {
    var tasks = $$("[data-task]", s), left = $("[data-tasks-left]", s);
    tasks.forEach(function (t) {
      on(t, "click", function () {
        t.setAttribute("aria-pressed", pressed(t) ? "false" : "true");
        var n = tasks.filter(function (x) { return !pressed(x); }).length;
        left.textContent = n ? n + (n === 1 ? " thing" : " things") + " to do" : "All done. See you on Wednesday.";
      });
    });
  });

  /* ---------- branded website: the clinic's own colour ---------- */
  $$("[data-brand]").forEach(function (s) {
    var btns = $$("[data-c]", s);
    btns.forEach(function (b) { on(b, "click", function () { press(btns, b); s.style.setProperty("--b", b.dataset.c); s.style.setProperty("--bs", b.dataset.soft); }); });
  });

  /* ---------- AI documentation: the same line lights up in both letters; the clinician approves ---------- */
  $$("[data-ai]").forEach(function (a) {
    var state = $("[data-ai-state]", a), stamp = $("[data-approved]", a), wait = $("[data-ai-wait]", a), appr = $("[data-approve]", a), reset = $("[data-ai-reset]", a), lines = $$("[data-line]", a);
    lines.forEach(function (p) {
      on(p, "pointerenter", function () { lines.forEach(function (q) { q.classList.toggle("lit", q.dataset.line === p.dataset.line); }); });
      on(p, "pointerleave", function () { lines.forEach(function (q) { q.classList.remove("lit"); }); });
    });
    on(reset, "click", function () { stamp.hidden = true; wait.hidden = false; state.textContent = "Waiting for approval"; state.className = "pill pill-warn"; a.classList.add("is-waiting"); appr.focus(); });
    on(appr, "click", function () {
      $("[data-approved-time]", a).textContent = "Today, " + nowTime();
      state.textContent = "Approved"; state.className = "pill pill-ok"; stamp.hidden = false; wait.hidden = true; a.classList.remove("is-waiting");
      flash(stamp); reset.focus(); track("demo_ai_approved", {});
    });
  });

  /* ---------- pricing quote builder ---------- */
  $$("[data-quote]").forEach(function (q) {
    var out = $("[data-q-summary]", q), link = $("[data-q-link]", q), size = $("[data-q-size]", q), sizeOut = $("[data-q-size-out]", q);
    on(q, "submit", function (e) { e.preventDefault(); }); // builder only, nothing to send
    function upd() {
      var svc = ($('input[name="svc"]:checked', q) || {}).value || "";
      $$("[data-svc-card]", q).forEach(function (c) { c.classList.toggle("on", $("input", c).checked); });
      var n = +size.value, team = n + (n === 1 ? " person" : " people");
      sizeOut.textContent = team;
      var mods = $$('input[name="mod"]:checked', q).map(function (m) { return m.value; });
      out.innerHTML = '<div class="q-line"><span>Business</span><b>' + svc + '</b></div><div class="q-line"><span>Team size</span><b>' + team + '</b></div><div class="q-line"><span>Products</span><b>' + (mods.length ? mods.join(", ") : "None yet") + "</b></div>";
      link.href = "/book-a-demo/?intent=quote&package=" + encodeURIComponent(svc + ", " + team + (mods.length ? ", " + mods.join(", ") : ""));
    }
    on(q, "input", upd); on(q, "change", upd); upd();
  });
}
