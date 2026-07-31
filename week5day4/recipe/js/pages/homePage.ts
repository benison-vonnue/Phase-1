import { Heading } from "../components/heading";
import { FilterButtonContainer } from "../components/filterButtonContainer";
import { Divider } from "../components/divider";
import { MainContentContainer } from "../components/mainContentContainer";
import { filterStore } from "../stores/filter";
import { FilterStateInference } from "../types/filter";

export const HomePage = () => {
  window.addEventListener("keydown", (e) => {
    if (e.key === "Escape") {
      if (Object.values(filterStore.getState())[0]) {
        const keys = Object.keys(filterStore.getState());
        keys.map((each) => {
          filterStore.setState(each as keyof FilterStateInference, null);
        });
      }
    }
  });
  const documentFragment = document.createDocumentFragment();
  const header = document.createElement("header");
  header.appendChild(Heading());
  header.appendChild(FilterButtonContainer());
  documentFragment.appendChild(header);
  documentFragment.appendChild(Divider());
  documentFragment.appendChild(MainContentContainer());
  return documentFragment;
};
