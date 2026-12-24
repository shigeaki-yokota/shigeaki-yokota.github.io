// Keep the typeset formulas in step with the original site's histogram.
// The two pages can also have distinct opaque origins on disk.
(() => {
  const frame = document.querySelector("#variance iframe");
  const panel = !frame && self !== parent;
  if (!frame && !panel) return;
  const input = document.querySelector(panel ? "[data-choices] input[type=range]" : "#dimension");
  if (!input) return;
  const offset = panel ? 2 : 0;
  const peer = panel ? parent : frame.contentWindow;
  const origin = location.protocol === "file:" ? "*" : location.origin;
  let sending = true;
  let timer;
  function send() {
    const n = input.valueAsNumber + offset;
    peer.postMessage({dimension: n}, origin);
  }
  addEventListener("message", e => {
    if (e.source !== peer || origin !== "*" && e.origin !== origin) return;
    const n = e.data?.dimension;
    if (!Number.isInteger(n) || n < 2 || n > 160) return;
    clearTimeout(timer);
    if (n === input.valueAsNumber + offset) return;
    input.valueAsNumber = n - offset;
    sending = false;
    input.dispatchEvent(new Event("input", {bubbles:true}));
    sending = true;
  });
  input.addEventListener("input", () => {
    if (!sending) return;
    if (!panel) return send();
    // The existing sample is costly at high dimensions. Let the reader
    // scrub the exact fractions without resampling at every mouse move.
    clearTimeout(timer);
    timer = setTimeout(send, 85);
  });
  if (frame) {
    frame.addEventListener("load", send);
    document.addEventListener("click", e => {
      if (e.target.closest("[data-dimension-preset]")) send();
    });
    send();
  }
})();
