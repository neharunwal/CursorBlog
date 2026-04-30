const postsEl = document.getElementById("posts");
const recentRowEl = document.getElementById("recentRow");
const emptyEl = document.getElementById("emptyState");
const totalCountEl = document.getElementById("totalCount");
const shownCountEl = document.getElementById("shownCount");
const filterForm = document.getElementById("filters");
const fromDateEl = document.getElementById("fromDate");
const toDateEl = document.getElementById("toDate");
const searchInputEl = document.getElementById("searchInput");
const categoryEl = document.getElementById("categorySelect");
const showAllBtn = document.getElementById("showAllBtn");
const toggleFiltersBtn = document.getElementById("toggleFilters");
const viewModeEl = document.getElementById("viewMode");
const loadMoreWrapEl = document.getElementById("loadMoreWrap");
const loadMoreBtn = document.getElementById("loadMoreBtn");

const esc = (s) => String(s).replace(/[&<>"']/g, (m) => ({ "&":"&amp;","<":"&lt;",">":"&gt;",'"':"&quot;","'":"&#39;" }[m]));
const allPosts = window.BlogData.buildAllPosts();
const oldest = allPosts[allPosts.length - 1].dateIso;
const newest = allPosts[0].dateIso;
fromDateEl.min = oldest;
fromDateEl.max = newest;
toDateEl.min = oldest;
toDateEl.max = newest;

const categories = Array.from(new Set(allPosts.map((p) => p.category))).sort((a, b) => a.localeCompare(b));
categories.forEach((name) => {
  const opt = document.createElement("option");
  opt.value = name;
  opt.textContent = name;
  categoryEl.appendChild(opt);
});

const PAGE_SIZE = 24;
let filteredPosts = [...allPosts];
let visibleCount = PAGE_SIZE;
const defaultCover = "./assets/images/tech-1.svg";
const coverPrimary = (p) => (p.coverSet && p.coverSet.primary ? p.coverSet.primary : defaultCover);
const coverSecondary = (p) => (p.coverSet && p.coverSet.secondary ? p.coverSet.secondary : defaultCover);
const coverFallback = (p) => (p.coverSet && p.coverSet.fallback ? p.coverSet.fallback : defaultCover);
const tonePalette = ["#6f7fa8","#708f96","#8a7aa8","#8d8a74","#7b90af","#8a7f7f","#6f8c86","#7c86a5"];
const toneFor = (id) => {
  let h = 0;
  for (let i = 0; i < id.length; i += 1) h = (h * 33 + id.charCodeAt(i)) % 10000;
  return tonePalette[h % tonePalette.length];
};

function cardHtml(p) {
  return `
    <article class="card" id="${p.id}" style="--tone:${toneFor(p.slug)}">
      <img class="cover" loading="lazy" src="${coverPrimary(p)}" alt="${esc(p.title)}"
        onerror="if(this.dataset.fallback!=='1'){this.dataset.fallback='1';this.src='${coverSecondary(p)}';}else{this.src='${coverFallback(p)}';}">
      <div class="meta-row">
        <span class="badge">${esc(p.mainType)}</span>
        <span class="badge">${esc(p.category)}</span>
        <span class="badge">${esc(p.topic)}</span>
        ${p.ticker ? `<span class="badge ticker">Ticker: ${esc(p.ticker)}</span>` : ""}
      </div>
      <p class="date">Published on ${esc(p.dateText)} · ${p.readMinutes} min read</p>
      <div class="summary"><p>${esc(p.summary)}</p></div>
      <a class="read-link" href="./post.html?slug=${encodeURIComponent(p.slug)}">Read full article</a>
      <div class="refs">
        References:
        <a href="${p.detailRef}" target="_blank" rel="noopener noreferrer">Details</a>
        <a href="${p.imageRef}" target="_blank" rel="noopener noreferrer">Image source reference</a>
      </div>
    </article>
  `;
}

function syncLoadMoreUi() {
  const usingPagination = viewModeEl.value === "pagination";
  const hasMore = visibleCount < filteredPosts.length;
  loadMoreWrapEl.hidden = !(usingPagination && hasMore);
}

function renderPosts() {
  const usingPagination = viewModeEl.value === "pagination";
  const renderList = usingPagination ? filteredPosts.slice(0, visibleCount) : filteredPosts.slice(0, visibleCount);
  shownCountEl.textContent = `${renderList.length} blogs shown`;
  totalCountEl.textContent = `${allPosts.length} total weekly blogs (20 years)`;
  emptyEl.hidden = renderList.length !== 0;
  postsEl.innerHTML = renderList.map(cardHtml).join("");
  syncLoadMoreUi();
}

function renderRecent() {
  const recent = allPosts.slice(0, 12);
  recentRowEl.innerHTML = recent.map((p) => `
    <a class="recent-card" href="./post.html?slug=${encodeURIComponent(p.slug)}" style="--tone:${toneFor(p.slug)}">
      <img class="recent-cover" loading="lazy" src="${coverPrimary(p)}" alt="${esc(p.title)}"
        onerror="if(this.dataset.fallback!=='1'){this.dataset.fallback='1';this.src='${coverSecondary(p)}';}else{this.src='${coverFallback(p)}';}">
      <div class="recent-body">
        <span class="badge">${esc(p.category)}</span>
        <p class="recent-date">${esc(p.dateText)}</p>
        <h3>${esc(p.title)}</h3>
      </div>
    </a>
  `).join("");
}

function applyFilters() {
  const from = fromDateEl.value ? new Date(fromDateEl.value + "T00:00:00") : null;
  const to = toDateEl.value ? new Date(toDateEl.value + "T23:59:59") : null;
  const category = categoryEl.value;
  const q = searchInputEl.value.trim().toLowerCase();
  filteredPosts = allPosts.filter((p) => {
    if (from && p.dateObj < from) return false;
    if (to && p.dateObj > to) return false;
    if (category !== "all" && p.category !== category) return false;
    if (!q) return true;
    const hay = `${p.title} ${p.topic} ${p.summary} ${p.long.join(" ")} ${p.mainType} ${p.category} ${p.ticker || ""}`.toLowerCase();
    return hay.includes(q);
  });
  visibleCount = PAGE_SIZE;
  renderPosts();
}

filterForm.addEventListener("submit", (e) => {
  e.preventDefault();
  applyFilters();
});
categoryEl.addEventListener("change", applyFilters);

showAllBtn.addEventListener("click", () => {
  fromDateEl.value = "";
  toDateEl.value = "";
  categoryEl.value = "all";
  searchInputEl.value = "";
  filteredPosts = [...allPosts];
  visibleCount = PAGE_SIZE;
  renderPosts();
});

toggleFiltersBtn.addEventListener("click", () => {
  filterForm.classList.toggle("is-collapsed");
  toggleFiltersBtn.textContent = filterForm.classList.contains("is-collapsed") ? "Show filters" : "Hide filters";
});

viewModeEl.addEventListener("change", () => {
  visibleCount = PAGE_SIZE;
  renderPosts();
});

loadMoreBtn.addEventListener("click", () => {
  visibleCount = Math.min(visibleCount + PAGE_SIZE, filteredPosts.length);
  renderPosts();
});

window.addEventListener("scroll", () => {
  if (viewModeEl.value !== "infinite") return;
  if (visibleCount >= filteredPosts.length) return;
  const nearBottom = window.innerHeight + window.scrollY >= document.body.offsetHeight - 700;
  if (nearBottom) {
    visibleCount = Math.min(visibleCount + PAGE_SIZE, filteredPosts.length);
    renderPosts();
  }
});

renderRecent();
renderPosts();
