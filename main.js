// Highlight the current file in the rail as sections scroll past.
const links = [...document.querySelectorAll("[data-nav]")];
const byId = new Map(links.map(a => [a.hash.slice(1), a]));
const io = new IntersectionObserver(entries => {
  for (const e of entries) {
    if (!e.isIntersecting) continue;
    links.forEach(a => a.removeAttribute("aria-current"));
    byId.get(e.target.id)?.setAttribute("aria-current", "true");
  }
}, { rootMargin: "-30% 0px -60% 0px" });
document.querySelectorAll("main section[id]").forEach(s => io.observe(s));
