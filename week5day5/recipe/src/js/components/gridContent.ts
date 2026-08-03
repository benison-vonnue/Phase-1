export const GridContent = ({
  imgSrc,
  content,
}: {
  imgSrc: string;
  content: string;
}) => {
  const div = document.createElement("div");
  div.classList.add("info");
  const img = document.createElement("img");
  img.setAttribute("src", imgSrc);
  const contentPara = document.createElement("p");
  contentPara.textContent = content;
  div.appendChild(img);
  div.appendChild(contentPara);
  return div;
};
