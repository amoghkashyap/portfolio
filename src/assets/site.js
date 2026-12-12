(() => {
  const $$ = (sel, root = document) => Array.from(root.querySelectorAll(sel));

  // Mobile navigation
  const toggle = document.querySelector(".nav-toggle");
  const nav = document.getElementById("site-nav");
  const setNav = (open) => {
    toggle.setAttribute("aria-expanded", String(open));
    nav.classList.toggle("is-open", open);
  };
  toggle?.addEventListener("click", () => setNav(toggle.getAttribute("aria-expanded") !== "true"));
  nav?.addEventListener("click", (e) => { if (e.target.closest("a")) setNav(false); });
  document.addEventListener("keydown", (e) => {
    if (e.key === "Escape" && toggle?.getAttribute("aria-expanded") === "true") { setNav(false); toggle.focus(); }
  });

  // Dialogs: native Invoker Commands where supported, click handlers otherwise.
  const supportsCommands = "command" in HTMLButtonElement.prototype;
  if (!supportsCommands) {
    $$("[data-dialog]").forEach((btn) =>
      btn.addEventListener("click", () => document.getElementById(btn.dataset.dialog)?.showModal())
    );
    $$("[data-close]").forEach((btn) => btn.addEventListener("click", () => btn.closest("dialog")?.close()));
  }
  $$("dialog.modal").forEach((dlg) => {
    dlg.addEventListener("click", (e) => { if (e.target === dlg) dlg.close(); });
    // Some browsers ignore Esc on dialogs opened without fresh user activation.
    dlg.addEventListener("keydown", (e) => { if (e.key === "Escape") { e.preventDefault(); dlg.close(); } });
  });

  // Project filters
  const filterButtons = $$("[data-filter]");
  const cards = $$(".card[data-category]");
  const status = document.querySelector("[data-filter-status]");
  filterButtons.forEach((btn) =>
    btn.addEventListener("click", () => {
      const f = btn.dataset.filter;
      filterButtons.forEach((b) => b.setAttribute("aria-pressed", String(b === btn)));
      let shown = 0;
      cards.forEach((card) => {
        const match = f === "all" || card.dataset.category.split(/\s+/).includes(f);
        card.hidden = !match;
        if (match) { shown++; card.classList.add("is-visible"); }
      });
      if (status) status.textContent = `${btn.textContent.trim()}: ${shown}`;
    })
  );

  // Scroll reveal
  const reveals = $$(".reveal");
  if ("IntersectionObserver" in window && !matchMedia("(prefers-reduced-motion: reduce)").matches) {
    const io = new IntersectionObserver((entries) => {
      entries.forEach((entry) => {
        if (entry.isIntersecting) { entry.target.classList.add("is-visible"); io.unobserve(entry.target); }
      });
    }, { rootMargin: "0px 0px -8% 0px" });
    reveals.forEach((el) => io.observe(el));
  } else {
    reveals.forEach((el) => el.classList.add("is-visible"));
  }

  // Highlight the section in view
  const links = $$('.site-nav a[href^="#"]');
  const sections = links.map((a) => document.querySelector(a.getAttribute("href"))).filter(Boolean);
  if ("IntersectionObserver" in window) {
    const spy = new IntersectionObserver((entries) => {
      entries.forEach((entry) => {
        if (!entry.isIntersecting) return;
        links.forEach((a) => a.toggleAttribute("aria-current", a.getAttribute("href") === `#${entry.target.id}`));
        links.forEach((a) => a.hasAttribute("aria-current") && a.setAttribute("aria-current", "true"));
      });
    }, { rootMargin: "-45% 0px -50% 0px" });
    sections.forEach((s) => spy.observe(s));
  }

  // "Ask about me" chat backed by /api/ask
  const chat = document.querySelector("[data-chat]");
  if (chat) {
    const log = chat.querySelector(".chat-log");
    const form = chat.querySelector(".chat-form");
    const input = form.querySelector("input");
    const submit = form.querySelector("button");
    const suggestions = chat.querySelector(".chat-suggestions");
    const d = chat.dataset;
    const history = [];
    form.hidden = false;
    suggestions.hidden = false;

    const add = (role, text, extra = "") => {
      const li = document.createElement("li");
      li.className = `msg msg-${role}${extra ? " " + extra : ""}`;
      const who = document.createElement("span");
      who.className = "visually-hidden";
      who.textContent = `${role === "user" ? d.you : d.bot}: `;
      li.append(who, document.createTextNode(text));
      log.append(li);
      log.scrollTop = log.scrollHeight;
      return li;
    };

    const ask = async (text) => {
      text = text.trim().slice(0, 600);
      if (!text || submit.disabled) return;
      suggestions.hidden = true;
      add("user", text);
      history.push({ role: "user", text });
      input.value = "";
      submit.disabled = true;
      const pending = add("bot", d.thinking, "msg-pending");
      log.setAttribute("aria-busy", "true");
      try {
        const res = await fetch("/api/ask", {
          method: "POST",
          headers: { "content-type": "application/json" },
          body: JSON.stringify({ lang: d.lang, messages: history.slice(-10) }),
        });
        const data = await res.json().catch(() => ({}));
        pending.remove();
        if (res.ok && data.answer) {
          add("bot", data.answer);
          history.push({ role: "assistant", text: data.answer });
        } else {
          history.pop();
          const msg = res.status === 429 ? d.errBusy : res.status === 503 || res.status === 404 ? d.errUnavailable : d.errGeneric;
          add("bot", msg, "msg-error");
        }
      } catch {
        pending.remove();
        history.pop();
        add("bot", d.errGeneric, "msg-error");
      } finally {
        submit.disabled = false;
        log.removeAttribute("aria-busy");
        input.focus();
      }
    };

    form.addEventListener("submit", (e) => { e.preventDefault(); ask(input.value); });
    suggestions.addEventListener("click", (e) => {
      const b = e.target.closest("[data-ask]");
      if (b) ask(b.textContent);
    });
  }

  // Netlify redirects back with ?sent=1 after a successful submission.
  if (new URLSearchParams(location.search).has("sent")) {
    const thanks = document.querySelector(".form-thanks");
    if (thanks) thanks.hidden = false;
  }
})();
