const a = process.argv.slice(2);
if (![3, 5].includes(a.length) || a.some((s) => !s.trim() || !Number.isFinite(+s) || +s < 0))
  throw Error("Use nonnegative radius, border, padding and optional width and height in px");
const [outer, border, padding, width = Infinity, height = Infinity] = a.map(Number),
  inset = border + padding;
if (Math.min(width, height) <= 2 * inset) throw Error("Insets leave no interior");
const used = Math.min(outer, width / 2, height / 2),
  inner = Math.max(0, used - inset);
console.log(
  JSON.stringify({ inset, used, inner, concentric: inner > 0, dimensionsChecked: a.length === 5 }),
);
