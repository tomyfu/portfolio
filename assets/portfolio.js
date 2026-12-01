(() => {
  const controls = document.querySelector('[data-filters]');
  if (!controls) return;
  controls.hidden = false;
  const buttons = Array.from(controls.querySelectorAll('button'));
  const groups = Array.from(document.querySelectorAll('[data-group]'));
  controls.addEventListener('click', event => {
    const button = event.target.closest('button[data-filter]');
    if (!button) return;
    const selected = button.dataset.filter;
    buttons.forEach(item => item.setAttribute('aria-pressed', String(item === button)));
    groups.forEach(group => { group.hidden = selected !== 'all' && group.dataset.group !== selected; });
    const count = groups.filter(group => !group.hidden).reduce((sum, group) => sum + group.querySelectorAll('.project-card').length, 0);
    document.querySelector('#filter-status').textContent = `${button.textContent}: 대표 사례 ${count}개`;
  });
})();
