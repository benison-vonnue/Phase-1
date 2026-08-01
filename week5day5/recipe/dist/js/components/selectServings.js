import { filterStore } from "../stores/filter.js";
const servingList = ["1-2 pers", "3-6 pers", "7-8+ pers"];
export const SelectServing = () => {
    const inputDivContainer = document.createElement("div");
    inputDivContainer.classList.add("serving-container");
    servingList.forEach((each) => {
        const div = document.createElement("div");
        div.classList.add("input-container");
        const input = document.createElement("img");
        input.classList.add("serving-img");
        if (filterStore.state.serving === each) {
            input.setAttribute("src", "/images/people-fill-active.svg");
        }
        else {
            input.setAttribute("src", "/images/people-fill.svg");
        }
        div.appendChild(input);
        const p = document.createElement("p");
        p.textContent = each;
        div.appendChild(p);
        div.addEventListener("click", () => {
            if (filterStore.state.serving === each) {
                filterStore.setState("serving", null);
                return;
            }
            filterStore.setState("serving", each);
        });
        inputDivContainer.appendChild(div);
    });
    return inputDivContainer;
};
