// src/main.js
import './style.css';
import { setupHeader } from './components/header.js';
import { setupFooter } from './components/footer.js';

document.addEventListener('DOMContentLoaded', () => {
  setupHeader();
  setupFooter();
});
