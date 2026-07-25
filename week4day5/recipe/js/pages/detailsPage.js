import { fetchRecipeOfId } from "../utils.js";
import { Heading } from "../components/heading.js";
import { Divider } from "../components/divider.js";
import { DetailsContentContainer } from "../components/detailContentContainer.js";

export const DetailsPage = ({ id }) => {
  const section = document.createElement("section");
  section.classList.add("details-main");

  const callBack = (data) => {
    const header = document.createElement("header");
    header.appendChild(Heading(data.name));

    section.appendChild(header);

    section.appendChild(Divider());

    section.appendChild(DetailsContentContainer(data));
  };

  fetchRecipeOfId(id).then(callBack, (err) => console.error(err));

  return section;
};
