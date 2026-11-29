/* Custom cursor: a yellow pebble that sits exactly on the mouse and swells into a
   bigger pebble with a label over anything clickable.
   It moves only when the mouse moves (no animation loop running in the background),
   so it never trails behind or slows the page down.
   Used on every page. Only runs with a mouse; phones and tablets keep their normal touch.
   Change the pebble colour in PEBBLE below. */
(() => {
  if (!matchMedia("(hover: hover) and (pointer: fine)").matches) return;
  const PEBBLE = { light: "#FBE38A", main: "#F2C84B", deep: "#D9A520", text: "#3A2A00" };

  // what the pebble says over each kind of element (first match wins)
  const LABELS = [
    ["[data-cursor]", ""],   // the element says its own label (e.g. tool icons show the app name)
    [".door", "Enter"],
    [".card, .window, .board, .frame:not(.empty)", "View"],
    [".hire-link, a[href^='mailto']", "Say hi"],
    [".social", "Visit"],
    [".back", "Back"],
    [".copy", "Copy"],
    [".x, #view-close", "Close"],
    ["summary", "Open"],
    ["a, button, [role='button']", "Click"]
  ];
  const INTERACTIVE = LABELS.map(l => l[0]).join(", ");

  const css = `
  body.cx-on, body.cx-on *{cursor:none !important}
  .cx{position:fixed; left:0; top:0; z-index:2147483000; pointer-events:none; will-change:transform}
  .cx.gone{display:none}
  .cx-peb{position:absolute; left:0; top:0; width:22px; height:19px; margin:-9px 0 0 -11px;
    border-radius:58% 42% 47% 53% / 55% 50% 50% 45%;
    background:radial-gradient(ellipse at 40% 35%, ${PEBBLE.light}, ${PEBBLE.main} 55%, ${PEBBLE.deep} 100%);
    box-shadow:0 2px 6px rgba(0,0,0,.3);
    display:grid; place-items:center; overflow:hidden}
  .cx-peb b{font:700 14px/1 Hind, "Segoe UI", system-ui, sans-serif; color:${PEBBLE.text}; white-space:nowrap; display:none}
  .cx.hover .cx-peb{width:84px; height:40px; margin:-20px 0 0 -42px; border-radius:999px}
  .cx.hover .cx-peb b{display:block}
  .cx.long .cx-peb{width:120px; margin-left:-60px}`;
  const style = document.createElement("style"); style.textContent = css; document.head.appendChild(style);

  const el = document.createElement("div"); el.className = "cx gone"; el.setAttribute("aria-hidden", "true");
  el.innerHTML = `<div class="cx-peb"><b></b></div>`;
  document.body.appendChild(el);
  const label = el.querySelector("b");
  let lastTarget = null, modal = false;

  addEventListener("mousemove", e => {
    // a pop-up window sits above everything, so hand back the normal cursor while one is open
    const m = !!document.querySelector("dialog[open]");
    if (m !== modal) { modal = m; document.body.classList.toggle("cx-on", !m); }
    if (m) { el.classList.add("gone"); return; }
    el.classList.remove("gone");
    el.style.transform = `translate3d(${e.clientX}px, ${e.clientY}px, 0)`;

    const t = e.target.closest ? e.target.closest(INTERACTIVE) : null;
    if (t !== lastTarget || (t && t.tagName === "SUMMARY")) {
      lastTarget = t;
      if (t) {
        let text = t.dataset.cursor || (LABELS.find(([s]) => s !== "[data-cursor]" && t.matches(s)) || [, "Click"])[1];
        if (t.tagName === "SUMMARY" && t.parentElement.open) text = "Close";
        label.textContent = text;
        el.classList.toggle("long", text.length > 8);
      }
      el.classList.toggle("hover", !!t);
    }
  }, { passive: true });
  document.addEventListener("mouseleave", () => el.classList.add("gone"));
  document.body.classList.add("cx-on");
})();
