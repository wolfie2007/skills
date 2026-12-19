(root = document) => {
  let dropped = 0;
  const rows = [],
    controller = new AbortController();
  function record(row) {
    if (rows.length === 250) {
      rows.shift();
      dropped++;
    }
    rows.push(row);
  }
  for (const type of ["blur", "focus"])
    window.addEventListener(type, () => record({ window: type }), { signal: controller.signal });
  root.addEventListener(
    "focusin",
    (e) => {
      const el = e.composedPath()[0],
        b = el.getBoundingClientRect();

      record({
        tag: el.localName,
        id: el.id,
        role: el.getAttribute("role"),
        tabIndex: el.tabIndex,
        x: b.x,
        y: b.y,
        width: b.width,
        height: b.height,
        focusVisible: el.matches(":focus-visible"),
        outside: b.bottom <= 0 || b.top >= innerHeight || b.right <= 0 || b.left >= innerWidth,
      });
    },
    { capture: true, signal: controller.signal },
  );
  return {
    stop() {
      controller.abort();
      return { dropped, events: rows };
    },
  };
};
