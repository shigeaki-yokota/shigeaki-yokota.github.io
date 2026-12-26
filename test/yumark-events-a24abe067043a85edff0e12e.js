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