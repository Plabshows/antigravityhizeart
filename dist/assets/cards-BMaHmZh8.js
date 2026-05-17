function e(e){return`
    <a href="/works.html?id=${e.id}" class="ghost-card">
      <img src="${e.image}" alt="${e.alt}" loading="lazy" />
      <div class="ghost-card-meta">
        <div>
          <h3 class="title">${e.title}</h3>
          <p class="subtitle">${e.technique}</p>
        </div>
        <span class="label-caps">${e.year}</span>
      </div>
    </a>
  `}function t(e){return`
    <a href="/projects.html?id=${e.id}" class="ghost-card">
      <img src="${e.mainImage}" alt="${e.alt}" loading="lazy" />
      <div class="ghost-card-meta">
        <div>
          <h3 class="title">${e.title}</h3>
          <p class="subtitle">${e.type} &mdash; ${e.location}</p>
        </div>
        <span class="label-caps">${e.year}</span>
      </div>
    </a>
  `}export{e as n,t};