(function(){let e=document.createElement(`link`).relList;if(e&&e.supports&&e.supports(`modulepreload`))return;for(let e of document.querySelectorAll(`link[rel="modulepreload"]`))n(e);new MutationObserver(e=>{for(let t of e)if(t.type===`childList`)for(let e of t.addedNodes)e.tagName===`LINK`&&e.rel===`modulepreload`&&n(e)}).observe(document,{childList:!0,subtree:!0});function t(e){let t={};return e.integrity&&(t.integrity=e.integrity),e.referrerPolicy&&(t.referrerPolicy=e.referrerPolicy),e.crossOrigin===`use-credentials`?t.credentials=`include`:e.crossOrigin===`anonymous`?t.credentials=`omit`:t.credentials=`same-origin`,t}function n(e){if(e.ep)return;e.ep=!0;let n=t(e);fetch(e.href,n)}})();function e(){document.body.insertAdjacentHTML(`afterbegin`,`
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
  `);let e=document.querySelector(`.mobile-menu-toggle`),t=document.querySelector(`.mobile-nav`);e&&t&&e.addEventListener(`click`,()=>{t.classList.toggle(`is-open`),e.classList.toggle(`is-active`)})}function t(){let e=`
    <footer class="site-footer">
      <div class="divider"></div>
      <div class="container footer-inner">
        <div class="footer-brand">
          <h2 class="logo-large">HIZE</h2>
          <p class="label-caps">Contemporary Artist</p>
        </div>
        <div class="footer-links">
          <ul>
            <li><a href="/privacy.html">Privacy Policy</a></li>
            <li><a href="/returns.html">Returns & Refunds</a></li>
          </ul>
        </div>
        <div class="footer-social">
          <ul>
            <li><a href="https://instagram.com/hizeart" target="_blank" rel="noopener">Instagram</a></li>
            <li><a href="/contact.html">Contact</a></li>
          </ul>
        </div>
      </div>
      <div class="container footer-bottom">
        <p>&copy; ${new Date().getFullYear()} Hize Art. All rights reserved.</p>
      </div>
    </footer>
  `;document.body.insertAdjacentHTML(`beforeend`,e)}document.addEventListener(`DOMContentLoaded`,()=>{e(),t()});