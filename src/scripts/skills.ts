// Skills search: filters the skill groups as you type and highlights matches.
// Matching ignores case and accents, so "telemetrie" finds "télémétrie".
import { S } from "./strings";

const tools = document.getElementById("skill-tools");
const input = document.getElementById("skill-q") as HTMLInputElement | null;

if (tools && input) {
  tools.hidden = false;
  const countEl = document.getElementById("skill-count")!;
  const emptyEl = document.getElementById("skill-empty")!;
  const rows = [...document.querySelectorAll<HTMLElement>("#skills-list .skill-row")].map((row) => {
    const dt = row.querySelector("dt")!;
    const dd = row.querySelector("dd")!;
    return { row, dt, dd, label: dt.textContent || "", value: dd.textContent || "" };
  });

  // Fold one character at a time so indexes in the folded text match the original text.
  const fold = (text: string) =>
    [...text]
      .map((ch) => {
        const f = ch.normalize("NFD").replace(/\p{M}/gu, "").toLowerCase();
        return f.length === 1 ? f : ch.toLowerCase().slice(0, 1) || ch;
      })
      .join("");

  const escapeHtml = (s: string) => s.replace(/[&<>"]/g, (c) => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;" })[c]!);

  // Wraps every match of `q` in <mark>; returns the HTML and the number of matches.
  const highlight = (text: string, q: string): [string, number] => {
    const folded = fold(text);
    let html = "";
    let from = 0;
    let count = 0;
    for (let at = folded.indexOf(q); at !== -1 && q; at = folded.indexOf(q, at + q.length)) {
      html += escapeHtml(text.slice(from, at)) + "<mark>" + escapeHtml(text.slice(at, at + q.length)) + "</mark>";
      from = at + q.length;
      count++;
    }
    return [html + escapeHtml(text.slice(from)), count];
  };

  const run = () => {
    const raw = input.value.trim();
    const q = fold(raw);
    let total = 0;
    let visible = 0;
    for (const r of rows) {
      if (!q) {
        r.dt.textContent = r.label;
        r.dd.textContent = r.value;
        r.row.hidden = false;
        visible++;
        continue;
      }
      const [labelHtml, inLabel] = highlight(r.label, q);
      const [valueHtml, inValue] = highlight(r.value, q);
      const hits = inLabel + inValue;
      r.dt.innerHTML = labelHtml;
      r.dd.innerHTML = valueHtml;
      r.row.hidden = hits === 0;
      total += hits;
      if (hits) visible++;
    }
    countEl.textContent = q ? (total === 1 ? S.skillMatch1 : S.skillMatches.replace("{n}", String(total))) : "";
    emptyEl.hidden = !q || visible > 0;
    if (!emptyEl.hidden) emptyEl.textContent = S.skillNone.replace("{q}", raw);
  };

  input.addEventListener("input", run);
  input.addEventListener("keydown", (e) => {
    if (e.key === "Escape" && input.value) {
      input.value = "";
      run();
    }
  });
  tools.querySelectorAll<HTMLButtonElement>("[data-term]").forEach((button) =>
    button.addEventListener("click", () => {
      input.value = button.dataset.term || "";
      run();
      input.focus();
    }),
  );
}
