import { Heading } from "../components/heading.js";
import { FilterButtonContainer } from "../components/filterButtonContainer.js";
import { Divider } from "../components/divider.js";
import { MainContentContainer } from "../components/mainContentContainer.js";

export const HomePage = () => {
  const documentFragment = document.createDocumentFragment();
  const header = document.createElement("header");
  header.appendChild(Heading());
  header.appendChild(FilterButtonContainer());
  documentFragment.appendChild(header);
  documentFragment.appendChild(Divider());
  documentFragment.appendChild(MainContentContainer());
  return documentFragment;
};
