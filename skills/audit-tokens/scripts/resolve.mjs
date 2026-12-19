import { readFileSync } from "node:fs";
const tokens = new Map();
function walk(o, key = []) {
  if (!o || typeof o !== "object" || Array.isArray(o) || !Object.keys(o).length) {
    console.log(JSON.stringify({ skipped: key.join("."), error: "unsupported leaf" }));
    process.exitCode = 1;
    return;
  }
  if (Object.hasOwn(o, "$value") || (Object.hasOwn(o, "value") && typeof o.value !== "object")) {
    if (key.some((part) => part.includes(".") || !part.trim()) || tokens.has(key.join(".")))
      throw Error("Ambiguous token path " + JSON.stringify(key));
    tokens.set(key.join("."), Object.hasOwn(o, "$value") ? o.$value : o.value);
    return;
  }
  for (const [k, v] of Object.entries(o)) if (!k.startsWith("$")) walk(v, [...key, k]);
}
walk(JSON.parse(readFileSync(process.argv[2], "utf8")));
if (!tokens.size) throw Error("No supported tokens");
for (const start of tokens.keys()) {
  let key = start,
    chain = [],
    error,
    value;
  while (true) {
    if (chain.includes(key)) {
      error = "cycle";
      chain.push(key);
      break;
    }
    chain.push(key);
    if (!tokens.has(key)) {
      error = "missing";
      break;
    }
    value = tokens.get(key);
    if (typeof value === "string" && /^\{[^{}]+\}$/.test(value)) {
      key = value.slice(1, -1);
      continue;
    }
    if (
      value == null ||
      (typeof value === "string" && !value.trim()) ||
      typeof value === "object" ||
      (typeof value === "string" && /[{}]|var\(/.test(value))
    )
      error = "unsupported";
    break;
  }
  if (error) process.exitCode = 1;
  console.log(JSON.stringify({ chain, error, value: error ? undefined : value }));
}
