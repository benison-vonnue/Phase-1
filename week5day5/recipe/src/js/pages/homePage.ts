import { Heading } from "../components/heading.js";
import { FilterButtonContainer } from "../components/filterButtonContainer.js";
import { Divider } from "../components/divider.js";
import { MainContentContainer } from "../components/mainContentContainer.js";
import { filterStore } from "../stores/filter.js";
import { FilterStateInference } from "../types/filter.js";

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
