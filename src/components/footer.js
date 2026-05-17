export function setupFooter() {
  const footerHTML = `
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
  `;

  // Inject footer at the bottom of the body
  document.body.insertAdjacentHTML('beforeend', footerHTML);
}
