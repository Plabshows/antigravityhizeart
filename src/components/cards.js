export function createWorkCard(work) {
  return `
    <a href="/works.html?id=${work.id}" class="ghost-card">
      <img src="${work.image}" alt="${work.alt}" loading="lazy" />
      <div class="ghost-card-meta">
        <div>
          <h3 class="title">${work.title}</h3>
          <p class="subtitle">${work.technique}</p>
        </div>
        <span class="label-caps">${work.year}</span>
      </div>
    </a>
  `;
}

export function createProjectCard(project) {
  return `
    <a href="/projects.html?id=${project.id}" class="ghost-card">
      <img src="${project.mainImage}" alt="${project.alt}" loading="lazy" />
      <div class="ghost-card-meta">
        <div>
          <h3 class="title">${project.title}</h3>
          <p class="subtitle">${project.type} &mdash; ${project.location}</p>
        </div>
        <span class="label-caps">${project.year}</span>
      </div>
    </a>
  `;
}
