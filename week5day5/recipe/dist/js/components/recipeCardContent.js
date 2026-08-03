export const RecipeCardContent = (name, reviewCount) => {
    const div = document.createElement("div");
    div.classList.add("content");
    const p = document.createElement("p");
    p.textContent = name;
    div.appendChild(p);
    const countDiv = document.createElement("div");
    countDiv.classList.add("count");
    const image = document.createElement("img");
    image.setAttribute("src", "/images/heart.svg");
    const span = document.createElement("span");
    span.textContent = `${reviewCount}`;
    countDiv.appendChild(image);
    countDiv.appendChild(span);
    div.appendChild(countDiv);
    return div;
};
