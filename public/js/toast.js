// public/js/toast.js

document.addEventListener('DOMContentLoaded', () => {
  try {
    const url = new URL(window.location.href);
    const params = url.searchParams;

    const message = params.get('toast');
    const type = params.get('type') || 'info';

    if (!message || typeof M === 'undefined') return;

    const classesMap = {
      success: 'green darken-1',
      error: 'red darken-1',
      warning: 'orange darken-2',
      info: 'blue darken-1',
    };

    const extraClass = classesMap[type] || classesMap.info;

    M.toast({
      html: message,
      classes: `rounded gv-toast ${extraClass}`,
      displayLength: 5000,
    });
  } catch (err) {
    console.error('Toast init failed:', err);
  }
});
