import { fetchRecipeOfId } from "../utils.js";
import { Heading } from "../components/heading.js";
import { Divider } from "../components/divider.js";
import { DetailsContentContainer } from "../components/detailContentContainer.js";
import { Recipe } from "../types/recipe.js";

export const DetailsPage = ({ id }: { id: number }) => {
  const section = document.createElement("section");
  section.classList.add("details-main");

  const p = document.createElement("p");
  p.textContent = "Server Error: unable to fetch data";
  section.appendChild(p);

  const callBack = (data: Recipe | undefined) => {
    if (!data) {
      return section;
    }
    section.removeChild(p);

    const header = document.createElement("header");
    header.appendChild(Heading({ content: data.name }));

    section.appendChild(header);

    section.appendChild(Divider());

    section.appendChild(DetailsContentContainer({ data }));
  };

  fetchRecipeOfId(id).then(callBack, (err) => console.error(err));

  return section;
};
