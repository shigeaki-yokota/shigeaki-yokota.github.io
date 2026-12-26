(() => {
const data = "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";
// Read only the initial HTML until the first change (or a deep link).
if (typeof DecompressionStream === "undefined") return;
const bar = document.querySelector("[data-bounded]");
const fields = [...bar.querySelectorAll("input")];
const outputs = [...bar.querySelectorAll("output")];
const initial = fields.map(f => Number(f.defaultValue));
const base = [];
for (const cell of document.querySelectorAll("[data-paper-slot]")) {
    base[Number(cell.dataset.paperSlot)] = cell;
}
const active = base.slice();
let values = initial;
let loading, selections, timer, generation = 0;

async function unpack() {
    const bytes = Uint8Array.fromBase64
        ? Uint8Array.fromBase64(data)
        : Uint8Array.from(atob(data), ch => ch.charCodeAt(0));
    const stream = new Response(bytes).body.pipeThrough(new DecompressionStream("gzip"));
    const slots = await new Response(stream).json();
    if (slots.length !== base.length) throw Error("Missing typeset fragment");
    return slots;
}

function clamp(requested) {
    const next = [];
    fields.forEach((field, i) => {
        if (field.hasAttribute("data-parent")) field.max = next[field.dataset.parent];
        field.valueAsNumber = Math.min(+field.max, Math.max(+field.min, requested[i]));
        next.push(field.valueAsNumber);
    });
    return next;
}

// The publisher permits at most 32 axes. Keep one bit per input actually
// read on this path, including the inputs deciding which branch to follow.
function lookup(choice, input) {
    let reads = 0;
    while (Array.isArray(choice)) {
        const [axis, low, branches] = choice;
        reads |= 1 << axis;
        choice = branches[input[axis] - low];
    }
    if (!Number.isInteger(choice)) throw Error("Missing input combination");
    return {index: choice, reads};
}

function fragment(html, i) {
    if (html === null) return base[i];
    const svg = base[i].localName === "g";
    const template = document.createElement("template");
    // Only the publisher's own validated, typeset markup enters this sink.
    template.innerHTML = svg ? "<svg>" + html + "</svg>" : html;
    const root = svg ? template.content.firstElementChild : template.content;
    const node = root.firstElementChild;
    if (root.childElementCount !== 1 || node.localName !== base[i].localName ||
        node.dataset.paperSlot !== String(i)) throw Error("Invalid typeset fragment");
    return node;
}

async function select(requested, save) {
    const ticket = ++generation;
    const address = location.hash;
    clearTimeout(timer);
    const next = clamp(requested);
    let changed = 0;
    next.forEach((n, i) => { if (n !== values[i]) changed |= 1 << i; });
    if (changed) {
        try {
            const slots = await (loading ??= unpack());
            if (ticket !== generation) return;
            const before = selections ?? slots.map(s => lookup(s.choice, values));
            const changes = [];
            const after = before.map((old, i) => {
                if (!(old.reads & changed)) return old;
                const {choice, variants} = slots[i];
                const result = lookup(choice, next);
                if (result.index !== old.index) changes.push([i, fragment(variants[result.index], i)]);
                // Equal output may still have a different set of reads.
                return result;
            });
            // Resolve and validate every changed part before touching the page.
            for (const [i, node] of changes) {
                active[i].replaceWith(node);
                active[i] = node;
            }
            selections = after;
            values = next;
        } catch {
            if (ticket === generation) {
                removeEventListener("hashchange", restore);
                for (const link of document.querySelectorAll("a[data-setting]")) {
                    link.replaceWith(...link.childNodes);
                }
                bar.hidden = true;
            }
            return;
        }
    }
    outputs.forEach((output, i) => { output.value = values[i]; });
    if (save) timer = setTimeout(() => {
        // The reader may have followed a footnote during unpack or debounce.
        if (location.hash !== address) return;
        const hash = fields.map((f, i) => f.name + "=" + values[i]).join("&");
        try { history.replaceState(history.state, "", "#" + hash); } catch {}
    }, 120);
}

function restore() {
    if (!location.hash) return select(initial, false);
    const query = new URLSearchParams(location.hash.slice(1));
    if ([...query].length !== fields.length) return;
    const raw = fields.map(f => query.get(f.name));
    if (raw.every(s => /^-?\d+$/.test(s) && Number.isSafeInteger(+s))) {
        select(raw.map(Number), false);
        bar.scrollIntoView({block: "nearest"});
    }
}

// An ordinary coordinate pair is still plain math. Only examples named by
// the author and checked against all declarations become links.
for (const cell of document.querySelectorAll("[data-paper-example]")) {
    const link = document.createElement("a");
    const query = new URLSearchParams(cell.dataset.paperExample);
    link.dataset.setting = "";
    link.href = "#" + query;
    link.draggable = false;
    link.setAttribute("aria-label", fields.map(f => f.labels[0].textContent + " " + query.get(f.name)).join("、"));
    link.addEventListener("click", () => {
        clearTimeout(timer);
        if (location.hash === link.hash) restore();
    });
    cell.replaceWith(link);
    link.append(cell);
}

bar.addEventListener("input", () => select(fields.map(f => f.valueAsNumber), true));
addEventListener("hashchange", restore);
clamp(initial);
bar.hidden = false;
restore();

})();