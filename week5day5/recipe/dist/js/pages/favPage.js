import { Heading } from "../components/heading.js";
import { Divider } from "../components/divider.js";
import { FavContentContainer } from "../components/favContentContainer.js";
export const FavsPage = () => {
    const documentFragment = document.createDocumentFragment();
    const header = document.createElement("header");
    header.appendChild(Heading({ content: "Your Favourites" }));
    documentFragment.appendChild(header);
    documentFragment.appendChild(Divider());
    documentFragment.appendChild(FavContentContainer());
    return documentFragment;
};
