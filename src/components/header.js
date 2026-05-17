export function setupHeader() {
  const headerHTML = `
    <header class="site-header">
      <div class="container header-inner">
        <a href="/" class="logo">HIZE</a>
        <nav class="desktop-nav">
          <ul>
            <li><a href="/works.html">Works</a></li>
            <li><a href="/murals.html">Murals</a></li>
            <li><a href="/projects.html">Projects</a></li>
            <li><a href="/about.html">About</a></li>
            <li><a href="/contact.html">Contact</a></li>
          </ul>
        </nav>
        <button class="mobile-menu-toggle" aria-label="Toggle menu">
          <span></span><span></span><span></span>
        </button>
      </div>
      <nav class="mobile-nav">
        <ul>
          <li><a href="/">Home</a></li>
          <li><a href="/works.html">Works</a></li>
          <li><a href="/available-works.html">Available Works</a></li>
          <li><a href="/murals.html">Murals</a></li>
          <li><a href="/projects.html">Projects</a></li>
          <li><a href="/vr-art.html">VR Art</a></li>
          <li><a href="/exhibitions.html">Exhibitions</a></li>
          <li><a href="/about.html">About</a></li>
          <li><a href="/contact.html">Contact</a></li>
        </ul>
      </nav>
    </header>
  `;

  // Inject header at the top of the body
  document.body.insertAdjacentHTML('afterbegin', headerHTML);

  // Mobile menu logic
  const toggle = document.querySelector('.mobile-menu-toggle');
  const mobileNav = document.querySelector('.mobile-nav');
  if (toggle && mobileNav) {
    toggle.addEventListener('click', () => {
      mobileNav.classList.toggle('is-open');
      toggle.classList.toggle('is-active');
    });
  }
}
