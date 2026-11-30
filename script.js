(function () {
  "use strict";

  var reduce = window.matchMedia && window.matchMedia("(prefers-reduced-motion: reduce)").matches;
  var fine = window.matchMedia && window.matchMedia("(pointer: fine)").matches;

  var nav = document.getElementById("nv");
  var menuBtn = document.getElementById("mb");
  var mobileNav = document.getElementById("mnav");
  var prog = document.getElementById("prog");
  var links = Array.prototype.slice.call(document.querySelectorAll("#pl a"));
  var sections = links
    .map(function (a) { return document.querySelector(a.getAttribute("href")); })
    .filter(Boolean);

  /* ---------- scroll: nav background + progress ---------- */
  var ticking = false;
  function onScroll() {
    if (ticking) return;
    ticking = true;
    window.requestAnimationFrame(function () {
      var y = window.scrollY || window.pageYOffset;
      if (y > 10) nav.classList.add("sc");
      else nav.classList.remove("sc");
      if (prog) {
        var h = document.documentElement.scrollHeight - window.innerHeight;
        var p = h > 0 ? Math.min(100, (y / h) * 100) : 0;
        prog.style.setProperty("--p", p.toFixed(2) + "%");
      }
      ticking = false;
    });
  }
  onScroll();
  window.addEventListener("scroll", onScroll, { passive: true });
  window.addEventListener("resize", onScroll);

  /* ---------- mobile menu ---------- */
  function closeMenu() {
    if (!mobileNav) return;
    mobileNav.hidden = true;
    menuBtn.setAttribute("aria-expanded", "false");
  }
  if (menuBtn && mobileNav) {
    menuBtn.addEventListener("click", function () {
      var open = mobileNav.hidden;
      mobileNav.hidden = !open;
      menuBtn.setAttribute("aria-expanded", open ? "true" : "false");
    });
    mobileNav.addEventListener("click", function (e) {
      if (e.target.tagName === "A") closeMenu();
    });
    document.addEventListener("keydown", function (e) {
      if (e.key === "Escape") closeMenu();
    });
    document.addEventListener("click", function (e) {
      if (!mobileNav.hidden && !mobileNav.contains(e.target) && !menuBtn.contains(e.target)) closeMenu();
    });
  }

  /* ---------- active link ---------- */
  var byId = {};
  links.forEach(function (a) { byId[a.getAttribute("href").slice(1)] = a; });

  if ("IntersectionObserver" in window) {
    var spy = new IntersectionObserver(
      function (entries) {
        entries.forEach(function (entry) {
          if (!entry.isIntersecting) return;
          var link = byId[entry.target.id];
          if (!link) return;
          links.forEach(function (a) { a.classList.remove("on"); });
          link.classList.add("on");
        });
      },
      { rootMargin: "-45% 0px -50% 0px", threshold: 0 }
    );
    sections.forEach(function (s) { spy.observe(s); });

    var reveal = new IntersectionObserver(
      function (entries) {
        entries.forEach(function (entry) {
          if (!entry.isIntersecting) return;
          entry.target.classList.add("in");
          reveal.unobserve(entry.target);
        });
      },
      { rootMargin: "0px 0px -6% 0px", threshold: 0.05 }
    );
    Array.prototype.forEach.call(document.querySelectorAll(".reveal"), function (el, i) {
      if (reduce) { el.classList.add("in"); return; }
      el.style.transitionDelay = Math.min(i % 3, 2) * 90 + "ms";
      reveal.observe(el);
    });
  } else {
    Array.prototype.forEach.call(document.querySelectorAll(".reveal"), function (el) {
      el.classList.add("in");
    });
  }

  /* ---------- magnetic primary button + cursor glow ---------- */
  if (fine && !reduce) {
    Array.prototype.forEach.call(document.querySelectorAll("[data-magnetic]"), function (btn) {
      var raf = null;
      btn.addEventListener("pointermove", function (e) {
        var r = btn.getBoundingClientRect();
        var dx = (e.clientX - (r.left + r.width / 2)) / r.width;
        var dy = (e.clientY - (r.top + r.height / 2)) / r.height;
        btn.style.setProperty("--bx", ((e.clientX - r.left) / r.width * 100).toFixed(1) + "%");
        btn.style.setProperty("--by", ((e.clientY - r.top) / r.height * 100).toFixed(1) + "%");
        if (raf) cancelAnimationFrame(raf);
        raf = requestAnimationFrame(function () {
          btn.style.transform = "translate(" + (dx * 8).toFixed(2) + "px," + (dy * 6 - 2).toFixed(2) + "px)";
        });
      });
      btn.addEventListener("pointerleave", function () {
        if (raf) cancelAnimationFrame(raf);
        btn.style.transform = "";
      });
    });
  }

  /* ---------- project spotlight ---------- */
  if (fine && !reduce) {
    Array.prototype.forEach.call(document.querySelectorAll("[data-spot]"), function (card) {
      card.addEventListener("pointermove", function (e) {
        var r = card.getBoundingClientRect();
        card.style.setProperty("--mx", (e.clientX - r.left).toFixed(0) + "px");
        card.style.setProperty("--my", (e.clientY - r.top).toFixed(0) + "px");
      });
    });
  }

  /* ---------- canvas network ---------- */
  var canvas = document.getElementById("bgc");
  if (canvas && canvas.getContext && !reduce) {
    var ctx = canvas.getContext("2d");
    var dpr = Math.min(window.devicePixelRatio || 1, 2);
    var w = 0, h = 0, nodes = [], last = 0;
    var running = true;

    function size() {
      w = window.innerWidth;
      h = window.innerHeight;
      canvas.width = Math.floor(w * dpr);
      canvas.height = Math.floor(h * dpr);
      canvas.style.width = w + "px";
      canvas.style.height = h + "px";
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
      build();
    }

    function build() {
      var count = w < 700 ? 22 : w < 1100 ? 34 : 46;
      nodes = [];
      for (var i = 0; i < count; i++) {
        nodes.push({
          x: Math.random() * w,
          y: Math.random() * h * 0.9,
          vx: (Math.random() - 0.5) * 0.16,
          vy: (Math.random() - 0.5) * 0.16,
          r: Math.random() * 1.6 + 0.6
        });
      }
    }

    function draw(t) {
      if (!running) return;
      requestAnimationFrame(draw);
      if (t - last < 33) return; /* ~30fps */
      last = t;
      ctx.clearRect(0, 0, w, h);
      var i, j, a, b, d;
      for (i = 0; i < nodes.length; i++) {
        a = nodes[i];
        a.x += a.vx; a.y += a.vy;
        if (a.x < -20) a.x = w + 20; else if (a.x > w + 20) a.x = -20;
        if (a.y < -20) a.y = h + 20; else if (a.y > h + 20) a.y = -20;
      }
      var limit = w < 700 ? 100 : 140;
      for (i = 0; i < nodes.length; i++) {
        a = nodes[i];
        for (j = i + 1; j < nodes.length; j++) {
          b = nodes[j];
          var dx = a.x - b.x, dy = a.y - b.y;
          d = Math.sqrt(dx * dx + dy * dy);
          if (d < limit) {
            ctx.strokeStyle = "rgba(46,230,197," + (0.16 * (1 - d / limit)).toFixed(3) + ")";
            ctx.lineWidth = 0.7;
            ctx.beginPath();
            ctx.moveTo(a.x, a.y);
            ctx.lineTo(b.x, b.y);
            ctx.stroke();
          }
        }
        ctx.fillStyle = "rgba(138,240,221,.5)";
        ctx.beginPath();
        ctx.arc(a.x, a.y, a.r, 0, Math.PI * 2);
        ctx.fill();
      }
    }

    size();
    window.addEventListener("resize", size);
    document.addEventListener("visibilitychange", function () {
      running = !document.hidden;
      if (running) { last = 0; requestAnimationFrame(draw); }
    });
    requestAnimationFrame(draw);
  }

  /* ---------- year ---------- */
  var yr = document.getElementById("yr");
  if (yr) yr.textContent = String(new Date().getFullYear());
})();
