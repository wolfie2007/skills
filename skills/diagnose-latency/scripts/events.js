() => {
  if (!globalThis.PerformanceObserver?.supportedEntryTypes?.includes("event"))
    return { supported: false, stop: () => [] };
  const rows = [];
  function add(entries) {
    for (const e of entries)
      rows.push({
        id: e.interactionId,
        type: e.name,
        start: e.startTime,
        processingStart: e.processingStart,
        processingEnd: e.processingEnd,
        paintEstimate: e.startTime + e.duration,
        total: e.duration,
        input: e.processingStart - e.startTime,
        handler: e.processingEnd - e.processingStart,
        presentationEstimate: Math.max(0, e.startTime + e.duration - e.processingEnd),
      });
  }
  const obs = new PerformanceObserver((list) => add(list.getEntries()));
  obs.observe({ type: "event", durationThreshold: 16 });
  return {
    supported: true,
    stop() {
      add(obs.takeRecords());
      obs.disconnect();
      return rows;
    },
  };
};
