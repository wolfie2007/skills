const args = process.argv.slice(2);
function summarize(s) {
  const a = s.split(",");
  if (a.length < 3 || a.some((v) => !v.trim() || !Number.isFinite(+v) || +v < 0))
    throw Error("Provide at least three nonnegative measurements per group");
  const nums = a.map(Number).sort((a, b) => a - b),
    i = nums.length >> 1;
  return {
    n: nums.length,
    min: nums[0],
    max: nums.at(-1),
    median: nums.length % 2 ? nums[i] : (nums[i - 1] + nums[i]) / 2,
  };
}
if (args.length !== 2) throw Error("Expected before and after groups");
const [before, after] = args.map(summarize);
console.log(
  JSON.stringify({
    before,
    after,
    delta: after.median - before.median,
    percent: before.median ? (100 * (after.median - before.median)) / before.median : null,
  }),
);
