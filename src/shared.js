// Hize Art — Shared Nav + Footer (matches hizeart.vercel.app exactly)

export function setupNav() {
  const path = window.location.pathname;

  const pages = [
    { href: '/works.html',          label: 'Works' },
    { href: '/available-works.html',label: 'Available Works' },
    { href: '/murals.html',         label: 'Murals' },
    { href: '/projects.html',       label: 'Projects' },
    { href: '/vr-art.html',         label: 'VR Art' },
    { href: '/exhibitions.html',    label: 'Exhibitions' },
    { href: '/about.html',          label: 'About' },
    { href: '/contact.html',        label: 'Contact' },
  ];

  function isActive(href) {
    const clean = href.replace('.html', '');
    return path === href || path.startsWith(clean);
  }

  const desktopLinks = pages.map(p => `
    <a href="${p.href}" class="nav-link text-label font-sans uppercase tracking-[0.12em] text-[11px] font-bold transition-colors duration-200
      ${isActive(p.href) ? 'text-black border-b border-black' : 'text-[#4a4a4a] hover:text-black'}">
      ${p.label}
    </a>`).join('');

  const mobileLinks = pages.map(p => `
    <li>
      <a href="${p.href}" class="block font-sans font-bold uppercase tracking-[0.12em] text-[13px] text-black hover:text-[#E24A3B] transition-colors py-3 border-b border-[#e0e0e0]">
        ${p.label}
      </a>
    </li>`).join('');

  const nav = document.createElement('header');
  nav.id = 'site-header';
  nav.innerHTML = `
    <nav class="fixed top-0 left-0 right-0 z-50 bg-[#F9F9F7]/95 backdrop-blur-sm border-b border-[#e0e0e0]">
      <div class="max-w-[1400px] mx-auto px-5 md:px-10 flex items-center justify-between h-16">
        <a href="/" class="font-sans font-bold text-black tracking-[-0.04em] text-xl leading-none">HIZE ART</a>
        <div class="hidden lg:flex items-center gap-7">${desktopLinks}</div>
        <div class="flex items-center gap-4">
          <a href="/contact.html" class="hidden md:inline-flex items-center justify-center border border-black text-black font-sans font-bold uppercase tracking-[0.12em] text-[11px] px-5 py-2.5 hover:bg-black hover:text-white transition-all duration-200">Enquire</a>
          <button id="mobile-menu-btn" class="lg:hidden p-1" aria-label="Open menu">
            <span class="material-symbols-outlined text-black text-2xl" style="font-variation-settings:'FILL' 0">menu</span>
          </button>
        </div>
      </div>
    </nav>

    <!-- Mobile overlay -->
    <div id="mobile-overlay" class="fixed inset-0 z-[100] bg-[#F9F9F7] flex-col hidden">
      <div class="flex items-center justify-between h-16 px-5 border-b border-[#e0e0e0]">
        <a href="/" class="font-sans font-bold text-black tracking-[-0.04em] text-xl">HIZE ART</a>
        <button id="mobile-close-btn" aria-label="Close menu">
          <span class="material-symbols-outlined text-black text-2xl" style="font-variation-settings:'FILL' 0">close</span>
        </button>
      </div>
      <ul class="flex-1 overflow-y-auto px-5 pt-4">${mobileLinks}</ul>
      <div class="px-5 pb-8">
        <a href="/contact.html" class="block w-full text-center border border-black text-black font-sans font-bold uppercase tracking-[0.12em] text-[11px] px-5 py-4 hover:bg-black hover:text-white transition-all duration-200 mt-4">Enquire</a>
      </div>
    </div>
  `;

  document.body.insertBefore(nav, document.body.firstChild);

  // Add top padding to offset fixed nav
  document.body.style.paddingTop = '64px';

  document.getElementById('mobile-menu-btn')?.addEventListener('click', () => {
    document.getElementById('mobile-overlay').classList.remove('hidden');
    document.getElementById('mobile-overlay').classList.add('flex');
    document.body.style.overflow = 'hidden';
  });
  document.getElementById('mobile-close-btn')?.addEventListener('click', () => {
    document.getElementById('mobile-overlay').classList.add('hidden');
    document.getElementById('mobile-overlay').classList.remove('flex');
    document.body.style.overflow = '';
  });
}

export function setupFooter() {
  const footer = document.createElement('footer');
  footer.className = 'bg-black text-white';
  footer.innerHTML = `
    <div class="max-w-[1400px] mx-auto px-5 md:px-10 py-16">
      <div class="grid grid-cols-1 md:grid-cols-4 gap-10 pb-12 border-b border-white/10">
        <div class="md:col-span-2">
          <a href="/" class="font-sans font-bold text-white tracking-[-0.04em] text-xl block mb-4">HIZE ART</a>
          <p class="font-serif text-white/60 text-base leading-relaxed max-w-xs">
            Spanish contemporary urban artist transforming graffiti into abstract paintings, murals and immersive visual experiences.
          </p>
        </div>
        <div>
          <p class="font-sans font-bold uppercase tracking-[0.12em] text-[11px] text-white/40 mb-5">Navigation</p>
          <ul class="space-y-2.5">
            <li><a href="/works.html" class="font-sans text-[13px] text-white/70 hover:text-white transition-colors">Works</a></li>
            <li><a href="/available-works.html" class="font-sans text-[13px] text-white/70 hover:text-white transition-colors">Available Works</a></li>
            <li><a href="/murals.html" class="font-sans text-[13px] text-white/70 hover:text-white transition-colors">Murals</a></li>
            <li><a href="/projects.html" class="font-sans text-[13px] text-white/70 hover:text-white transition-colors">Projects</a></li>
            <li><a href="/vr-art.html" class="font-sans text-[13px] text-white/70 hover:text-white transition-colors">VR Art</a></li>
            <li><a href="/about.html" class="font-sans text-[13px] text-white/70 hover:text-white transition-colors">About</a></li>
            <li><a href="/contact.html" class="font-sans text-[13px] text-white/70 hover:text-white transition-colors">Contact</a></li>
            <li><a href="/privacy.html" class="font-sans text-[13px] text-white/70 hover:text-white transition-colors">Privacy</a></li>
          </ul>
        </div>
        <div>
          <p class="font-sans font-bold uppercase tracking-[0.12em] text-[11px] text-white/40 mb-5">Contact</p>
          <ul class="space-y-2.5">
            <li><a href="mailto:info@hizeart.com" class="font-sans text-[13px] text-white/70 hover:text-white transition-colors">info@hizeart.com</a></li>
            <li><a href="https://www.instagram.com/hizeart" target="_blank" rel="noopener" class="font-sans text-[13px] text-white/70 hover:text-white transition-colors">Instagram</a></li>
            <li><a href="mailto:info@hizeart.com" class="font-sans text-[13px] text-white/70 hover:text-white transition-colors">Email</a></li>
            <li><a href="/contact.html" class="font-sans text-[13px] text-white/70 hover:text-white transition-colors">WhatsApp</a></li>
            <li><a href="/privacy.html" class="font-sans text-[13px] text-white/70 hover:text-white transition-colors">Terms</a></li>
          </ul>
        </div>
      </div>
      <div class="pt-8 flex flex-col md:flex-row justify-between items-start md:items-center gap-4">
        <p class="font-sans text-[12px] text-white/30">© 2025 HIZE ART. Spain / International.</p>
        <p class="font-sans text-[12px] text-white/30">All rights reserved.</p>
      </div>
    </div>
  `;
  document.body.appendChild(footer);
}
