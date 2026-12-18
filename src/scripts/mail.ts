document.querySelectorAll<HTMLAnchorElement>('a.mail').forEach((a) => {
  a.href = `mailto:${a.dataset.u}@${a.dataset.d}`;
});
