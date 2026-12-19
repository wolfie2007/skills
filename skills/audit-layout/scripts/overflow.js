(root = document.documentElement) => {
  function path(el) {
    const out = [];
    for (let n = el; n; n = n.parentElement) {
      if (n.id) {
        out.unshift("#" + CSS.escape(n.id));
        break;
      }
      out.unshift(
        n.localName +
          ":nth-child(" +
          (n.parentElement ? [...n.parentElement.children].indexOf(n) + 1 : 1) +
          ")",
      );
    }
    return out.join(" > ");
  }
  function clipped(el) {
    let result = [];
    const b = el.getBoundingClientRect();
    for (let n = el.parentElement; n; n = n.parentElement) {
      const s = getComputedStyle(n),
        r = n.getBoundingClientRect(),
        left = r.left + n.clientLeft,
        top = r.top + n.clientTop;
      const x =
          s.overflowX !== "visible" && (b.left < left - 0.5 || b.right > left + n.clientWidth + 0.5),
        y = s.overflowY !== "visible" && (b.top < top - 0.5 || b.bottom > top + n.clientHeight + 0.5);
      if (n !== document.documentElement && (x || y))
        result.push({
          container: path(n),
          x,
          y,
          scroll:
            (!x || ["auto", "scroll"].includes(s.overflowX)) &&
            (!y || ["auto", "scroll"].includes(s.overflowY)),
        });
    }
    return result;
  }
  const r = root.getBoundingClientRect(),
    left = r.left + root.clientLeft,
    right = left + root.clientWidth;
  const groups = new Map();
  const rows = [root, ...root.querySelectorAll("*")].flatMap((e) => {
    const b = e.getBoundingClientRect(),
      s = getComputedStyle(e),
      x = e.clientWidth ? e.scrollWidth - e.clientWidth : 0,
      y = e.clientHeight ? e.scrollHeight - e.clientHeight : 0,
      ancestors = clipped(e);
    if (ancestors.length && ancestors.every((a) => a.scroll) && !x && !y) {
      const owner = ancestors[0].container;
      groups.set(owner, (groups.get(owner) || 0) + 1);
      return [];
    }
    return b.width &&
      b.height &&
      s.visibility === "visible" &&
      ((e !== root && (b.left < left - 0.5 || b.right > right + 0.5)) ||
        x > 0 ||
        (e !== document.documentElement && y > 0 && s.overflowY !== "visible") ||
        ancestors.length)
      ? [
          {
            locator: path(e),
            left: b.left,
            right: b.right,
            x,
            y,
            ancestors,
            overflow: s.overflow,
            position: s.position,
          },
        ]
      : [];
  });
  return rows.concat([...groups].map(([container, scrollChildren]) => ({ container, scrollChildren })));
};
