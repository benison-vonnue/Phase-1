export const Heading = ({ content = "Recipes" }: { content?: string } = {}) => {
  const heading = document.createElement("h1");
  heading.textContent = content;
  heading.classList.add("font-playfair");
  return heading;
};
