const root = document.getElementById("postRoot");
const esc = (s) => String(s).replace(/[&<>"']/g, (m) => ({ "&":"&amp;","<":"&lt;",">":"&gt;",'"':"&quot;","'":"&#39;" }[m]));

function queryParam(name) {
  const v = new URLSearchParams(window.location.search).get(name);
  return v ? decodeURIComponent(v) : "";
}

const posts = window.BlogData.buildAllPosts();
const slug = queryParam("slug");
const post = posts.find((p) => p.slug === slug) || posts[0];
const defaultCover = "./assets/images/tech-1.svg";
const coverPrimary = post.coverSet && post.coverSet.primary ? post.coverSet.primary : defaultCover;
const coverSecondary = post.coverSet && post.coverSet.secondary ? post.coverSet.secondary : defaultCover;
const coverFallback = post.coverSet && post.coverSet.fallback ? post.coverSet.fallback : defaultCover;

document.title = `${post.title} | Blog`;

const related = posts.filter((p) => p.id !== post.id && (p.category === post.category || p.mainType === post.mainType)).slice(0, 6);

root.innerHTML = `
  <section class="post-hero-wrap">
    <img class="post-hero" src="${coverPrimary}" alt="${esc(post.title)}" onerror="if(this.dataset.fallback!=='1'){this.dataset.fallback='1';this.src='${coverSecondary}';}else{this.src='${coverFallback}';}">
    <div class="post-hero-overlay">
      <h1 class="post-title">${esc(post.title)}</h1>
      <p class="post-date-line">${esc(post.dateText)}</p>
    </div>
  </section>
  <div class="post-meta">
    <span class="badge">${esc(post.mainType)}</span>
    <span class="badge">${esc(post.category)}</span>
    <span class="badge">${esc(post.topic)}</span>
    ${post.ticker ? `<span class="badge ticker">Ticker: ${esc(post.ticker)}</span>` : ""}
    <span class="badge">${post.readMinutes} min read</span>
  </div>

  <section class="post-section">
    <h3>Introduction</h3>
    <p>${esc(post.summary)}</p>
  </section>

  <section class="post-section">
    <h3>Detailed Analysis</h3>
    ${post.long.map((p) => `<p>${esc(p)}</p>`).join("")}
  </section>

  <section class="post-section">
    <h3>References</h3>
    <p>
      <a href="${post.detailRef}" target="_blank" rel="noopener noreferrer">Primary detail reference</a><br>
      <a href="${post.imageRef}" target="_blank" rel="noopener noreferrer">Image reference</a>
    </p>
  </section>

  <section class="post-section">
    <h3>Related Posts</h3>
    <div class="related-list">
      ${related.map((r) => `<a class="related-item" href="./post.html?slug=${encodeURIComponent(r.slug)}">${esc(r.title)}<span>${esc(r.dateText)}</span></a>`).join("")}
    </div>
  </section>
`;
