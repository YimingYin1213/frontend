(() => {
  const survey = document.querySelector('[data-age-survey]');
  const status = document.getElementById('sim-age-status');
  const panels = Array.from(document.querySelectorAll('.sim-game-panel[data-game-age]'));
  const ageInputs = Array.from(survey?.querySelectorAll('input[name="age-group"]') || []);

  if (!survey || !status || panels.length === 0 || ageInputs.length === 0) {
    console.error('Age-group survey is missing its form, status message, or game panels.');
    return;
  }

  const showSelectedPanel = (selected) => {
    const panel = panels.find((item) => item.dataset.gameAge === selected.value);
    if (!panel) {
      console.error(`No game is configured for age group "${selected.value}".`);
      return;
    }

    const previousPanel = panels.find((item) => !item.hidden);
    if (previousPanel && previousPanel !== panel) {
      previousPanel.querySelector('[data-hook="stop"]')?.click();
    }

    panels.forEach((item) => {
      item.hidden = item !== panel;
    });
    status.textContent = `Showing the activity for ages ${selected.value}.`;
  };

  survey.addEventListener('change', (event) => {
    const selected = event.target;
    if (!(selected instanceof HTMLInputElement) || selected.name !== 'age-group') return;
    showSelectedPanel(selected);
  });

  const initialSelection = ageInputs.find((input) => input.checked)
    || ageInputs.find((input) => input.value === '0-13');
  if (initialSelection) {
    initialSelection.checked = true;
    showSelectedPanel(initialSelection);
  }
})();
