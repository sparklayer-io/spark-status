// Times arrive in UK time; show them in the reader's own time zone instead.
// And while the page is open, check for news every few minutes.
// While everything is working, "Last updated" shows the top of the current hour.
(() => {
  const year = new Date().getFullYear();
  // "Last updated" while all is well: the top of the current hour, unless the last update is later.
  const top = new Date();
  top.setMinutes(0, 0, 0);
  for (const t of document.querySelectorAll('time[datetime]')) {
    let d = new Date(t.getAttribute('datetime'));
    if (t.hasAttribute('data-hourly') && d < top) {
      d = top;
      t.setAttribute('datetime', d.toISOString());
    }
    if (Number.isNaN(d.getTime())) continue;
    t.title = t.textContent;
    t.textContent = d.toLocaleString(undefined, {
      day: 'numeric',
      month: 'short',
      ...(d.getFullYear() === year ? {} : { year: 'numeric' }),
      hour: '2-digit',
      minute: '2-digit',
      timeZoneName: 'short',
    });
  }
  setInterval(() => {
    if (document.visibilityState === 'visible') location.reload();
  }, 5 * 60 * 1000);
})();
