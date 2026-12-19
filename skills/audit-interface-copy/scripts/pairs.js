(root = document) => {
  const shown = (e) => e && e.getClientRects().length && getComputedStyle(e).visibility === "visible",
    rows = [];
  const read = (e) => (e.innerText ?? e.textContent ?? "").trim();
  const controls =
    "button,[role=button],input[type=submit],input[type=button],input[type=reset],input[type=image]";
  for (const el of root.querySelectorAll("h1,h2,h3,h4,h5,h6,[role=heading]," + controls)) {
    if (!shown(el)) continue;
    if (el.matches(controls)) {
      const text = el.localName === "input" ? (el.type === "image" ? el.alt : el.value) : read(el);
      if (
        !text ||
        /^(ok|yes|no|go|submit|continue|next|learn more|click here)$/i.test(
          text.replace(/^[^a-z0-9]+|[^a-z0-9]+$/gi, ""),
        )
      )
        rows.push({ control: text, ariaLabel: el.getAttribute("aria-label") });
    } else {
      const next = el.nextElementSibling || el.parentElement?.nextElementSibling;
      const description = next?.matches("p,small,span") ? next : next?.querySelector("p,small,span");
      if (shown(description)) rows.push({ heading: read(el), description: read(description) });
    }
  }
  return rows;
};
