(() => {
  const normalize = value => value.normalize('NFD').replace(/[\u0300-\u036f]/g, '').toLowerCase();
  const search = document.querySelector('#paper-search');
  if (search) {
    const papers = [...document.querySelectorAll('.paper')];
    const filters = [...document.querySelectorAll('[data-filter]')];
    let group = 'All';
    const update = () => {
      const query = normalize(search.value.trim());
      let count = 0;
      papers.forEach(paper => {
        const show = (group === 'All' || paper.dataset.group === group) && normalize(paper.dataset.search).includes(query);
        paper.hidden = !show;
        if (show) count++;
      });
      document.querySelectorAll('.paper-section').forEach(section => { section.hidden = ![...section.querySelectorAll('.paper')].some(p => !p.hidden); });
      document.querySelector('#paper-count').textContent = `Showing ${count} of ${papers.length} research entries`;
      document.querySelector('#no-papers').hidden = count > 0;
    };
    search.addEventListener('input', update);
    filters.forEach(button => button.addEventListener('click', () => {
      group = button.dataset.filter;
      filters.forEach(b => b.setAttribute('aria-pressed', String(b === button)));
      update();
    }));
    update();
  }
  const adviseeSearch = document.querySelector('#advisee-search');
  if (adviseeSearch) {
    const rows = [...document.querySelectorAll('[data-advisee]')];
    const category = document.querySelector('#advisee-category');
    const update = () => {
      const query = normalize(adviseeSearch.value.trim());
      let count = 0;
      rows.forEach(row => {
        const show = normalize(row.textContent).includes(query) && (category.value === 'All' || row.dataset.category === category.value);
        row.hidden = !show;
        if (show) count++;
      });
      document.querySelectorAll('.advising-group').forEach(header => {
        let row = header.nextElementSibling;
        let visible = false;
        while (row && !row.classList.contains('advising-group')) {
          if (row.hasAttribute('data-advisee') && !row.hidden) visible = true;
          row = row.nextElementSibling;
        }
        header.hidden = !visible;
      });
      document.querySelector('#advisee-count').textContent = `Showing ${count} of ${rows.length} students and researchers`;
      document.querySelector('#no-advisees').hidden = count > 0;
    };
    adviseeSearch.addEventListener('input', update);
    category.addEventListener('change', update);
    update();
  }
})();

(() => {
  const links = document.querySelectorAll('.figure-enlarge');
  if (!links.length || typeof HTMLDialogElement === 'undefined') return;
  const dialog = document.createElement('dialog');
  dialog.className = 'figure-dialog';
  dialog.setAttribute('aria-label', 'Research paper figure');
  dialog.innerHTML = '<button class="figure-close" type="button" autofocus>Close ×</button><figure><img alt=""><figcaption></figcaption></figure>';
  document.body.append(dialog);
  const image = dialog.querySelector('img');
  const caption = dialog.querySelector('figcaption');
  links.forEach(link => link.addEventListener('click', event => {
    if (event.ctrlKey || event.metaKey || event.shiftKey || event.altKey) return;
    event.preventDefault();
    image.src = link.href;
    image.alt = link.querySelector('img').alt;
    caption.textContent = link.closest('figure').querySelector('figcaption').textContent;
    dialog.showModal();
  }));
  dialog.querySelector('button').addEventListener('click', () => dialog.close());
  dialog.addEventListener('click', event => { if (event.target === dialog) { const r=dialog.getBoundingClientRect(); if(event.clientX<r.left||event.clientX>r.right||event.clientY<r.top||event.clientY>r.bottom) dialog.close(); } });
})();
