(root) => {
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

  return [root, ...root.querySelectorAll("*")]
    .map((el) => {
      const b = el.getBoundingClientRect(),
        p = el.parentElement?.getBoundingClientRect() || b,
        s = getComputedStyle(el);
      return {
        locator: path(el),
        stroke: s.stroke,
        strokeWidth: s.strokeWidth,
        width: b.width,
        height: b.height,
        gaps: [b.top - p.top, p.right - b.right, p.bottom - b.bottom, b.left - p.left],
        offset: [(b.left + b.right - p.left - p.right) / 2, (b.top + b.bottom - p.top - p.bottom) / 2],
        radii: ["TopLeft", "TopRight", "BottomRight", "BottomLeft"].map(
          (k) => s["border" + k + "Radius"],
        ),
        transform: s.transform,
        overflow: s.overflow,
        viewBox: el.getAttribute("viewBox"),
      };
    })
    .filter((b) => (b.width && b.height) || ((b.width || b.height) && b.stroke !== "none"));
};
