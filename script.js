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

  // Hydrate citation & h-index metrics from metrics.json
  fetch('metrics.json', { cache: 'no-store' })
    .then((res) => (res.ok ? res.json() : null))
    .then((data) => {
      if (!data || typeof data.cited_by_count !== 'number' || !Number.isFinite(data.cited_by_count)) {
        return;
      }

      const cites = data.cited_by_count.toLocaleString('en-US');
      const hIndex =
        typeof data.h_index === 'number' && Number.isFinite(data.h_index)
          ? String(data.h_index)
          : null;

      const set = (id, val) => {
        if (val === null || val === undefined || val === '') return;
        const el = document.getElementById(id);
        if (el) el.textContent = val;
      };

      set('kpi-citations', cites);
      set('kpi-citations-detail', cites);
      set('pub-citations', cites);

      set('kpi-hindex', hIndex);
      set('kpi-hindex-detail', hIndex);
      set('pub-hindex', hIndex);

      if (typeof data.updated === 'string') {
        set('kpi-updated', data.updated);
      }
    })
    .catch(() => {
      // Keep hardcoded HTML fallback values on fetch failure
    });
});
