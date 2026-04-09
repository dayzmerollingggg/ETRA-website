/* ============================================================
   ARDance26 – main.js
   ============================================================ */

(function () {
  'use strict';

  /* ---------- BibTeX copy button ---------- */
  const copyBtn = document.getElementById('copy-bibtex');
  const bibtexPre = document.getElementById('bibtex-code');

  if (copyBtn && bibtexPre) {
    copyBtn.addEventListener('click', function () {
      navigator.clipboard.writeText(bibtexPre.textContent.trim())
        .then(() => {
          copyBtn.textContent = 'Copied!';
          copyBtn.classList.add('copied');
          setTimeout(() => {
            copyBtn.textContent = 'Copy';
            copyBtn.classList.remove('copied');
          }, 2000);
        })
        .catch(() => {
          /* Fallback for older browsers */
          const ta = document.createElement('textarea');
          ta.value = bibtexPre.textContent.trim();
          document.body.appendChild(ta);
          ta.select();
          document.execCommand('copy');
          document.body.removeChild(ta);
          copyBtn.textContent = 'Copied!';
          setTimeout(() => { copyBtn.textContent = 'Copy'; }, 2000);
        });
    });
  }

  /* ---------- Scroll-reveal animations ---------- */
  const targets = document.querySelectorAll('.section, .fig, .video-wrap');

  if ('IntersectionObserver' in window) {
    const io = new IntersectionObserver((entries) => {
      entries.forEach(entry => {
        if (entry.isIntersecting) {
          entry.target.classList.add('visible');
          io.unobserve(entry.target);
        }
      });
    }, { threshold: 0.08 });

    targets.forEach(el => {
      el.classList.add('reveal');
      io.observe(el);
    });
  }
})();
