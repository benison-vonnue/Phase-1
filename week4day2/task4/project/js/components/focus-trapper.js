export const init = () => {
  const links = document.querySelectorAll(
    "a[href], area[href], button, input, select, textarea, iframe, object, embed, details, summary, [contenteditable], [tabindex]",
  );

  const visibleLinks = [...links].filter(
    (each) => each.offsetWidth > 0 && each.offsetHeight > 0,
  );

  let len = visibleLinks.length;

  let index = 0;

  const firstFocusableElement = visibleLinks[0];
  const lastFocusableElement = visibleLinks[len - 1];

  window.addEventListener("keydown", (event) => {
    if (event.shiftKey && event.key === "Tab") {
      event.preventDefault();
      if (!visibleLinks.includes(document.activeElement)) {
        lastFocusableElement.focus();
        index = len - 1;
        return;
      }
      index = (((index - 1) % len) + len) % len;
      visibleLinks[index].focus();
      return;
    }
    if (event.key === "Tab") {
      event.preventDefault();
      if (!visibleLinks.includes(document.activeElement)) {
        firstFocusableElement.focus();
        index = 0;
        return;
      }
      index = (((index + 1) % len) + len) % len;
      visibleLinks[index].focus();
    }
  });
};
