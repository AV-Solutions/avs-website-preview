// Case studies listing: filter by industry and reveal cards in pages.
// Without JavaScript every card shows and the filter bar stays hidden.

(function () {
  const PAGE_SIZE = 6;

  const bar = document.querySelector("[data-case-filter]");
  const grid = document.querySelector("[data-case-grid]");
  if (!bar || !grid) return;

  const chips = Array.from(bar.querySelectorAll("[data-filter]"));
  const cards = Array.from(grid.children);
  const count = document.querySelector("[data-case-count]");
  const more = document.querySelector("[data-case-more]");
  const empty = document.querySelector("[data-case-empty]");

  let filter = "all";
  let shown = PAGE_SIZE;

  function render() {
    const matches = cards.filter((card) => filter === "all" || card.dataset.industry === filter);
    cards.forEach((card) => { card.hidden = true; });
    matches.slice(0, shown).forEach((card) => { card.hidden = false; });

    const visible = Math.min(shown, matches.length);
    count.textContent = matches.length
      ? "Showing " + visible + " of " + matches.length
      : "";
    more.hidden = visible >= matches.length;
    empty.hidden = matches.length > 0;
  }

  chips.forEach((chip) => {
    chip.addEventListener("click", () => {
      filter = chip.dataset.filter;
      shown = PAGE_SIZE;
      chips.forEach((c) => c.setAttribute("aria-pressed", String(c === chip)));
      render();
    });
  });

  more.addEventListener("click", () => {
    shown += PAGE_SIZE;
    render();
  });

  bar.hidden = false;
  render();
})();
