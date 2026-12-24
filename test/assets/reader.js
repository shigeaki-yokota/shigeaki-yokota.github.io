(() => {
  "use strict";
  const id = name => document.getElementById(name);
  const main = id("main");
  const bar = document.querySelector(".paper-bar");

  bar.hidden = false;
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
  const dialog = id("paper-math");
  const label = dialog.getAttribute("aria-label");
  for (const formula of main.querySelectorAll(".katex-display, .yu-display")) {
    const button = document.createElement("button");
    button.type = "button";
    button.className = "paper-zoom";
    button.setAttribute("aria-label", label);
    button.setAttribute("aria-haspopup", "dialog");
    button.setAttribute("aria-controls", dialog.id);
    formula.classList.add("with-zoom");
    formula.title = label;
    formula.append(button);
    formula.onclick = event => {
      if (event.target !== button && getSelection()?.isCollapsed === false) return;
      const display = formula.querySelector(".katex, .yu-set").cloneNode(true);
      dialog.querySelector(".paper-formula").replaceChildren(display);
      const source = dialog.querySelector("pre");
      source.textContent = display.querySelector("annotation")?.textContent ?? "";
      source.hidden = !source.textContent;
      dialog.showModal();
      dialog.querySelector(".paper-formula").scrollLeft = 0;
    };
  }
  dialog.addEventListener("click", e => {
    if (e.target !== dialog) return;
    const bounds = dialog.getBoundingClientRect();
    if (e.clientX < bounds.left || e.clientX > bounds.right || e.clientY < bounds.top ||
        e.clientY > bounds.bottom) dialog.close();
  });
})();
