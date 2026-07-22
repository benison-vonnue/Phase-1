export const ImageContainer = (imgSrc) => {
  const imageContainer = document.createElement("div");
  imageContainer.classList.add("image-container");
  const image = document.createElement("img");
  image.setAttribute("src", imgSrc);
  imageContainer.appendChild(image);
  return imageContainer;
};
