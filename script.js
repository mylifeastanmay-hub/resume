document.addEventListener('DOMContentLoaded', () => {
  // ==========================================================================
  // TAB SWITCHING LOGIC
  // ==========================================================================
  const tabLinks = document.querySelectorAll('.tab-link');
  const tabPanels = document.querySelectorAll('.tab-panel');

  tabLinks.forEach(link => {
    link.addEventListener('click', () => {
      // Remove active class from all tab links
      tabLinks.forEach(l => l.classList.remove('active'));
      // Remove active class from all tab panels
      tabPanels.forEach(p => p.classList.remove('active'));

      // Add active class to clicked tab
      link.classList.add('active');
      
      // Add active class to corresponding panel
      const tabId = link.getAttribute('data-tab');
      const targetPanel = document.getElementById(tabId);
      if (targetPanel) {
        targetPanel.classList.add('active');
      }
    });
  });

  // ==========================================================================
  // LIGHT/DARK THEME TOGGLE
  // ==========================================================================
  const themeToggle = document.getElementById('theme-toggle');
  const body = document.body;

  if (themeToggle) {
    themeToggle.addEventListener('click', () => {
      if (body.classList.contains('dark-theme')) {
        // Switch to light theme
        body.classList.remove('dark-theme');
        body.classList.add('light-theme');
        themeToggle.innerHTML = '<i class="fa-solid fa-sun"></i>';
      } else {
        // Switch to dark theme
        body.classList.remove('light-theme');
        body.classList.add('dark-theme');
        themeToggle.innerHTML = '<i class="fa-solid fa-moon"></i>';
      }
    });
  }

  // ==========================================================================
  // PRINT TO PDF TRIGGER
  // ==========================================================================
  const printButton = document.getElementById('print-button');

  if (printButton) {
    printButton.addEventListener('click', () => {
      window.print();
    });
  }
});
