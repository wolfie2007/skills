(root = document) => {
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
      if (x || y) result.push({ container: path(n), x, y });
    }
    return result;
  }
  return [root, ...root.querySelectorAll("*")]
    .filter(
      (el) =>
        el.nodeType === 1 &&
        el.getClientRects().length &&
        getComputedStyle(el).visibility === "visible" &&
        (!el.checkVisibility ||
          el.checkVisibility({ opacityProperty: true, visibilityProperty: true })) &&
        (el.matches("input,textarea,select") ||
          [...el.childNodes].some((n) => n.nodeType === 3 && n.textContent.trim())),
    )
    .flatMap((el) =>
      (el.matches("input[placeholder],textarea[placeholder]") ? ["", "::placeholder"] : [""]).map(
        (part) => {
          const s = getComputedStyle(el, part || null);
          return {
            locator: path(el),
            pseudo: part,
            placeholderShown: part ? el.matches(":placeholder-shown") : undefined,
            family: s.fontFamily,
            size: s.fontSize,
            weight: s.fontWeight,
            leading: s.lineHeight,
            tracking: s.letterSpacing,
            overflow: s.overflow,
            ellipsis: s.textOverflow,
            excessX: !part && el.clientWidth ? el.scrollWidth - el.clientWidth : null,
            excessY: !part && el.clientHeight ? el.scrollHeight - el.clientHeight : null,
            ancestors: clipped(el),
          };
        },
      ),
    );
};
