document.addEventListener('DOMContentLoaded', () => {
  // Interactive publication filters
  const filterButtons = document.querySelectorAll('.filter-chip');
  const pubItems = document.querySelectorAll('.pub-item');
  const yearGroups = document.querySelectorAll('.pub-year-group');

  filterButtons.forEach((btn) => {
    btn.addEventListener('click', () => {
      const filter = btn.dataset.filter;

      filterButtons.forEach((b) => {
        b.classList.toggle('is-active', b === btn);
        b.setAttribute('aria-pressed', b === btn ? 'true' : 'false');
      });

      pubItems.forEach((item) => {
        const categories = (item.dataset.category || '').split(/\s+/);
        item.hidden = filter !== 'all' && !categories.includes(filter);
      });

      // Hide year headings that have no visible items under the active filter
      yearGroups.forEach((group) => {
        const hasVisible = Array.from(group.querySelectorAll('.pub-item')).some((el) => !el.hidden);
        group.hidden = !hasVisible;
      });
    });
  });

  // Download PDF button (uses browser print-to-PDF styled via @media print)
  const pdfBtn = document.getElementById('download-pdf-btn');
  if (pdfBtn) {
    pdfBtn.addEventListener('click', () => {
      window.print();
    });
  }
});
