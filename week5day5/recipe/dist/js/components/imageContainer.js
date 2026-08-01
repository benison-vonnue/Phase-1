export const ImageContainer = ({ imgSrc }) => {
    const imageContainer = document.createElement("div");
    const image = document.createElement("img");
    image.setAttribute("src", imgSrc);
    const placeholder = document.createElement("img");
    placeholder.setAttribute("src", "https://placehold.co/600?text=Loading");
    imageContainer.appendChild(placeholder);
    image.addEventListener("load", () => {
        imageContainer.removeChild(placeholder);
        imageContainer.appendChild(image);
    });
    return imageContainer;
};
