import { AddToFavBtn } from "./addToFavBtn";
import { favStore } from "../stores/favStore";

jest.mock("../stores/favStore.ts");
const mockedfavStore = jest.mocked(favStore);

// mockImplementation(() => {
//   return {
//     favStore: {
//       state: [],
//       setState: jest.fn(),
//       subscribe: (el, func, ...params) => {},
//     },
//   };
// });

describe("Testing Add to favourite button", () => {
  document.body.appendChild(AddToFavBtn(1));

  test("Is correct btn loaded", () => {
    const btn = document.querySelector("button");
    if (btn instanceof HTMLButtonElement) {
      if (btn.parentElement) {
        expect(
          btn.parentElement.classList.contains("fav-btn-container"),
        ).toBeTruthy();
      }
    }
  });

  test("On Btn Click State Change", () => {
    const btn = document.querySelector("button");
    if (btn instanceof HTMLButtonElement) {
      btn.click();
    }
    expect(mockedfavStore.setState.mock.calls).toHaveLength(1);
  });

  test("After state change test text content", () => {
    const btn = document.querySelector("button");
    if (btn instanceof HTMLButtonElement) {
      btn.click();
    }

    // State Changes Re Rendered
    favStore.state.push(1);
    if (btn?.parentElement) {
      btn.parentElement.replaceWith(AddToFavBtn(1));
    }

    const reRenderedBtn = document.querySelector("button");
    if (reRenderedBtn instanceof HTMLButtonElement) {
      expect(reRenderedBtn.textContent).toBe("Remove");
    }
  });
});
