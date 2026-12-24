(() => {
  "use strict";
  const id = name => document.getElementById(name);
  const main = id("main");
  const bar = document.querySelector(".paper-bar");

  const select = id("paper-sections");
  const before = id("paper-prev"), after = id("paper-next");
  const count = id("paper-count");
  const stops = [main, ...main.querySelectorAll(
    ":scope > section[id], :scope > article > section[id], :scope > .reading-content > h2, .paper-demo")];
  stops.forEach((node, i) => {
    if (!i) return;
    if (!node.id) node.id = "paper-s" + i;
    const heading = node.querySelector("h2,figcaption") || node;
    const label = heading.cloneNode(true);
    for (const math of label.querySelectorAll(".katex")) {
      math.replaceWith(math.querySelector("annotation")?.textContent ?? math.textContent);
    }
    select.add(new Option(label.textContent.trim(), node.id));
  });
  bar.hidden = false;
  let current = -1, pending = 0;
  function position() {
    pending = 0;
    let low = 0, high = stops.length;
    const line = bar.offsetHeight + 74;
    while (high > low + 1) {
      const mid = (low + high) >>> 1;
      if (stops[mid].getBoundingClientRect().top <= line) low = mid;
      else high = mid;
    }
    if (scrollY + innerHeight >= document.documentElement.scrollHeight - 2) {
      // Several final sections can share the same maximum scroll position.
      const target = stops.findIndex(stop => "#" + stop.id === location.hash);
      low = target >= low && stops[target].getBoundingClientRect().top >= bar.offsetHeight
        ? target : stops.length - 1;
    }
    if (low === current) return;
    current = low;
    before.disabled = current === 0;
    after.disabled = current === stops.length - 1;
    select.selectedIndex = current;
    count.textContent = (current + 1) + " / " + stops.length;
    bar.style.setProperty("--progress", (100 * (current + 1) / stops.length) + "%");
  }
  function sync() {
    if (!pending) pending = requestAnimationFrame(position);
  }
  function go(i) {
    const stop = stops[i];
    if (!stop) return;
    if (location.hash !== "#" + stop.id) location.hash = stop.id;
    else stop.scrollIntoView();
    sync();
  }
  select.onchange = () => go(select.selectedIndex);
  before.onclick = () => go(current - 1);
  after.onclick = () => go(current + 1);
  addEventListener("scroll", sync, {passive: true});
  addEventListener("resize", sync);
  addEventListener("hashchange", sync);
  new ResizeObserver(sync).observe(main);

  const proofs = Array.from(main.querySelectorAll("details"));
  const toggle = id("paper-proofs");
  toggle.hidden = !proofs.length;
  function setToggle() {
    const all = proofs.every(d => d.open);
    toggle.textContent = all ? toggle.dataset.close : toggle.dataset.open;
  }
  setToggle();
  toggle.onclick = () => {
    const open = !proofs.every(d => d.open);
    for (const detail of proofs) detail.open = open;
    setToggle();
  };
  main.addEventListener("toggle", setToggle, true);
  id("paper-print").onclick = () => window.print();
  // Generated anchors also work for direct entry after the HTML parser
  // has finished searching the original IDs.
  if (/^#paper-s[0-9]+$/.test(location.hash)) id(location.hash.slice(1))?.scrollIntoView();
  position();

  const dialog = id("paper-math");
  const label = dialog.getAttribute("aria-label");
  for (const formula of main.querySelectorAll(".katex-display")) {
    const button = document.createElement("button");
    button.className = "paper-zoom";
    button.setAttribute("aria-label", label);
    button.title = label;
    button.textContent = "＋";
    button.onclick = () => {
      const display = formula.querySelector(".katex").cloneNode(true);
      dialog.querySelector(".paper-formula").replaceChildren(display);
      dialog.querySelector("pre").textContent = display.querySelector("annotation")?.textContent ?? "";
      dialog.showModal();
    };
    formula.before(button);
  }
  dialog.addEventListener("click", e => {
    if (e.target !== dialog) return;
    const bounds = dialog.getBoundingClientRect();
    if (e.clientX < bounds.left || e.clientX > bounds.right || e.clientY < bounds.top ||
        e.clientY > bounds.bottom) dialog.close();
  });
})();
