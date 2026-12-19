(root = document) => {
  let dropped = 0,
    next = 0;
  const ids = new WeakMap();
  const log = [],
    controller = new AbortController(),
    start = performance.now();
  for (const type of [
    "pointerdown",
    "pointerup",
    "pointercancel",
    "click",
    "keydown",
    "keyup",
    "compositionstart",
    "compositionend",
    "input",
    "change",
    "submit",
    "focusin",
    "focusout",
    "cancel",
    "close",
  ])
    root.addEventListener(
      type,
      (e) => {
        const target = e.composedPath()[0];
        if (!ids.has(target)) ids.set(target, ++next);
        if (log.length === 500) {
          log.shift();
          dropped++;
        }
        log.push({
          ms: performance.now() - start,
          type,
          node: ids.get(target),
          tag: target.localName,
          role: target.getAttribute?.("role"),
          pointer: e.pointerType,
          composing: e.isComposing,
        });
      },
      { capture: true, signal: controller.signal },
    );
  return {
    stop() {
      controller.abort();
      return { dropped, events: log };
    },
  };
};
