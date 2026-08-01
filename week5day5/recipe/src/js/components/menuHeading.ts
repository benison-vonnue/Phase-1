export const MenuHeading = ({ content }: { content: string }) => {
  const heading = document.createElement("p");
  heading.textContent = content;
  heading.classList.add("heading");
  return heading;
};
