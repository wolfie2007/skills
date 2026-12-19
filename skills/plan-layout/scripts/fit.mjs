const a = process.argv.slice(2);
if (a.length < 4 || a.some((s) => !s.trim() || !Number.isFinite(+s) || +s < 0))
  throw Error("Expected width, padding per side, gap and column widths");
const [width, pad, gap, ...cols] = a.map(Number),
  required = 2 * pad + (cols.length - 1) * gap + cols.reduce((a, b) => a + b);
console.log(JSON.stringify({ required, spare: width - required, fits: width >= required }));
