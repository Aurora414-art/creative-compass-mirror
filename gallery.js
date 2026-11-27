"use strict";
(() => {
  const header = document.querySelector(".header");
  const nav = header.querySelector("#main-nav");
  const menu = header.querySelector(".menu-toggle");
  const mobile = matchMedia("(max-width: 700px)");
  const hover = matchMedia("(hover: hover) and (pointer: fine)");
  const triggers = [...nav.querySelectorAll(".nav-trigger")];
  let active = null;
  let pinned = false;
  let leaveTimer;

  function entry(tag, label, number) {
    const el = document.createElement(tag);
    if (tag === "button") el.type = "button";
    if (number) {
      const index = document.createElement("small");
      index.textContent = number;
      el.append(index);
    }
    el.append(document.createTextNode(label));
    return el;
  }
  const ordinal = number => String(number).padStart(2, "0");
  nav.querySelector("#nav-total").textContent = ordinal(competitions.length) + " 项赛事";
  competitions.forEach((event, i) => {
    const button = entry("button", event.name, ordinal(i + 1));
    button.dataset.event = event.id;
    nav.querySelector("#nav-events").append(button);
  });
  document.querySelectorAll('.filter-row [data-filter]').forEach(source => {
    const button = entry("button", source.textContent.trim());
    const category = source.dataset.filter;
    button.dataset.category = category;
    button.prepend(source.querySelector('svg').cloneNode(true));
    const count = document.createElement('span');
    count.className = 'field-total';
    count.textContent = competitions.filter(event => category === '全部赛事' || event.tags.includes(category)).length + ' 项';
    button.append(count);
    nav.querySelector(".nav-fields").append(button);
  });
  document.querySelectorAll(".guide-grid article").forEach((step, i) => {
    const link = entry("a", step.querySelector("h3").textContent, ordinal(i + 1));
    link.href = "#" + step.id;
    nav.querySelector(".nav-steps").append(link);
  });

  function expand(trigger, pin = false) {
    clearTimeout(leaveTimer);
    active = trigger;
    pinned = pin;
    for (const item of triggers) {
      const open = item === active;
      item.setAttribute("aria-expanded", String(open));
      document.getElementById(item.getAttribute("aria-controls")).hidden = !open;
    }
  }
  function closeNav() {
    expand(null);
    nav.classList.remove("is-open");
    menu.setAttribute("aria-expanded", "false");
  }
  menu.addEventListener("click", () => {
    if (nav.classList.contains("is-open")) closeNav();
    else {
      nav.classList.add("is-open");
      menu.setAttribute("aria-expanded", "true");
    }
  });
  nav.addEventListener("pointerover", e => {
    if (mobile.matches || !hover.matches || e.pointerType !== "mouse") return;
    clearTimeout(leaveTimer);
    const trigger = e.target.closest(".nav-trigger");
    if (trigger && trigger !== active) expand(trigger);
  });
  nav.addEventListener("pointerleave", () => {
    if (!mobile.matches && !pinned && !nav.querySelector(".nav-panel :focus"))
      leaveTimer = setTimeout(() => expand(null), 220);
  });
  nav.addEventListener("click", e => {
    const item = e.target.closest("button,a");
    if (!item) return;
    if (item.matches(".nav-trigger")) {
      expand(item === active && pinned ? null : item, true);
      return;
    }
    const returnFocus = mobile.matches ? menu : active;
    closeNav();
    if (item.dataset.event) openDetails(item.dataset.event, returnFocus);
    else if (item.dataset.category) {
      selectDirection(item.dataset.category);
      document.querySelector("#search").focus({preventScroll:true});
    } else if (item.hasAttribute("data-overview")) reset();
  });
  document.addEventListener("keydown", e => {
    if (e.key !== "Escape") return;
    if (active) {
      const trigger = active;
      expand(null);
      trigger.focus();
    } else if (nav.classList.contains("is-open")) {
      closeNav();
      menu.focus();
    }
  });
  document.addEventListener("pointerdown", e => {
    if (!nav.contains(e.target) && !menu.contains(e.target)) closeNav();
  });
  header.addEventListener("focusout", e => {
    if (e.relatedTarget && !header.contains(e.relatedTarget)) closeNav();
    else if (active && e.relatedTarget && !active.parentElement.contains(e.relatedTarget)) expand(null);
  });
  mobile.addEventListener("change", closeNav);
})();
