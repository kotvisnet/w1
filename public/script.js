document.querySelectorAll('.tabs').forEach((tabsWrap) => {
  const buttons = tabsWrap.querySelectorAll('.tab-btn');

  buttons.forEach((btn) => {
    btn.addEventListener('click', () => {
      buttons.forEach((item) => {
        item.classList.remove('active');
        item.setAttribute('aria-selected', 'false');
      });

      btn.classList.add('active');
      btn.setAttribute('aria-selected', 'true');

      const allPanels = tabsWrap.parentElement.querySelectorAll('.tab-panel');
      allPanels.forEach((panel) => {
        panel.classList.remove('active');
        panel.hidden = true;
      });

      const targetPanel = tabsWrap.parentElement.querySelector(`#${btn.dataset.target}`);
      if (targetPanel) {
        targetPanel.hidden = false;
        targetPanel.classList.add('active');
      }
    });
  });
});
