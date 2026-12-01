(() => {
  'use strict';

  const search = document.getElementById('record-search');
  const count = document.getElementById('record-count');
  const empty = document.getElementById('record-empty');
  const records = [...document.querySelectorAll('.record-detail')];
  const groups = [...document.querySelectorAll('.catalog-group')];
  if (!search || !count || !empty) return;

  const normalize = (text) => text.normalize('NFKC').toLocaleLowerCase('ko').replace(/\s+/g, ' ').trim();
  const searchable = new Map(records.map((record) => [record, normalize(record.textContent)]));
  const groupRecords = new Map(groups.map((group) => [group, [...group.querySelectorAll('.record-detail')]]));

  function filterRecords() {
    const terms = normalize(search.value).split(' ').filter(Boolean);
    let visible = 0;
    for (const record of records) {
      const matches = terms.every((term) => searchable.get(record).includes(term));
      record.hidden = !matches;
      if (matches) visible += 1;
    }
    for (const group of groups) {
      const total = groupRecords.get(group).filter((record) => !record.hidden).length;
      group.hidden = total === 0;
      const groupCount = group.querySelector('[data-group-count]');
      if (groupCount) groupCount.textContent = `${total}개`;
    }
    count.textContent = `전체 ${records.length}개 중 ${visible}개 표시`;
    empty.hidden = visible !== 0;
  }

  search.addEventListener('input', filterRecords);
  search.addEventListener('search', filterRecords);
  search.addEventListener('keydown', (event) => {
    if (event.key === 'Escape' && search.value) {
      search.value = '';
      filterRecords();
    }
  });
  for (const anchor of document.querySelectorAll('nav a[href^="#"]')) {
    anchor.addEventListener('click', () => {
      const target = document.getElementById(anchor.hash.slice(1));
      if (target && target.hidden) {
        search.value = '';
        filterRecords();
      }
    });
  }
  filterRecords();
})();
