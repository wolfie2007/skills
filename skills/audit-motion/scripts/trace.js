(root = document.body, ms = 1500) =>
  new Promise((resolve, reject) => {
    if (!root?.getAnimations || !Number.isFinite(ms) || ms < 1 || ms > 10000)
      return reject(Error("Use a stable element and 1–10000 ms"));
    const ids = new Map(),
      frames = [],
      start = performance.now(),
      controller = new AbortController();
    function finish(error) {
      controller.abort();
      clearTimeout(timer);
      error ? reject(error) : resolve(frames);
    }
    const timer = setTimeout(() => finish(Error("Frame sampling stalled")), ms + 2000);
    for (const type of ["click", "keydown", "pointerdown"])
      root.addEventListener(type, () => frames.push({ ms: performance.now() - start, trigger: type }), {
        capture: true,
        signal: controller.signal,
      });
    function sample() {
      try {
        const msNow = performance.now() - start;
        const active = root.getAnimations({ subtree: true }).map((a) => {
          if (!ids.has(a)) ids.set(a, ids.size + 1);
          return {
            id: ids.get(a),
            name: a.animationName || a.transitionProperty || a.id,
            state: a.playState,
            time: a.currentTime?.toString(),
            progress: a.effect?.getComputedTiming().progress,
          };
        });
        frames.push({ ms: msNow, active });
        if (msNow >= ms) finish();
        else if (!controller.signal.aborted) requestAnimationFrame(sample);
      } catch (e) {
        finish(e);
      }
    }
    requestAnimationFrame(sample);
  });
