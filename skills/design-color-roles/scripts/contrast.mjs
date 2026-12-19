import { readFileSync } from "node:fs";
const args = process.argv.slice(2);
function luminance(s) {
  return s.match(/[\da-f]{2}/gi).reduce((sum, x, i) => {
    const v = parseInt(x, 16) / 255;
    return sum + [0.2126, 0.7152, 0.0722][i] * (v <= 0.04045 ? v / 12.92 : ((v + 0.055) / 1.055) ** 2.4);
  }, 0);
}
function check(pair) {
  if (pair.length !== 2 || pair.some((x) => !/^#?[\da-f]{6}$/i.test(x)))
    throw Error("Expected two opaque six-digit sRGB hex colors");
  const [a, b] = pair.map(luminance).sort((x, y) => y - x),
    ratio = (a + 0.05) / (b + 0.05);
  return { ratio, meets4_5: ratio >= 4.5, meets3: ratio >= 3 };
}
if (args.length === 1 && args[0].endsWith(".csv")) {
  const rows = readFileSync(args[0], "utf8").trim().split(/\r?\n/);
  if (!rows.shift().startsWith("theme,role,foreground,background,"))
    throw Error("Missing theme,role,foreground,background, header");
  console.table(
    rows.map((line) => {
      const [theme, role, fg, bg] = line.split(",");
      return { theme, role, fg, bg, ...check([fg, bg]) };
    }),
  );
} else console.log(JSON.stringify(check(args)));
