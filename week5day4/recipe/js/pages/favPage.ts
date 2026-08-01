import { Heading } from "../components/heading";
import { Divider } from "../components/divider";
import { FavContentContainer } from "../components/favContentContainer";

export const FavsPage = () => {
  const documentFragment = document.createDocumentFragment();
  const header = document.createElement("header");
  header.appendChild(Heading("Your Favourites"));
  documentFragment.appendChild(header);
  documentFragment.appendChild(Divider());
  documentFragment.appendChild(FavContentContainer());
  return documentFragment;
};
