import { Router } from "./route.js";
const HomePage = jest.fn().mockImplementation(() => {
    const p = document.createElement("p");
    p.textContent = "This is home page";
    return p;
});
const DetailPage = jest.fn().mockImplementation(({ id }) => {
    const p = document.createElement("p");
    p.textContent = `This is detail page of id ${id}`;
    return p;
});
const RealElementPage = () => {
    const p = document.createElement("p");
    p.textContent = `This is real page`;
    return p;
};
const NoElementPage = jest.fn();
const router = new Router();
router.register("/", HomePage);
router.register("/recipes/:id", DetailPage);
router.register("/noelement", NoElementPage);
router.register("/real", RealElementPage);
describe("testing router class", () => {
    test("Testing Initial State", () => {
        document.body.innerHTML = `
  <main id="app"></main>
`;
        router.init();
        expect(router).toBeInstanceOf(Router);
    });
    test("Testing url and page component", () => {
        document.body.innerHTML = `
  <main id="app"></main>
`;
        router.init();
        expect(HomePage.mock.calls).toHaveLength(1);
        router.setPath("/");
        expect(HomePage.mock.calls).toHaveLength(2);
        router.setPath("/recipes/21");
        expect(DetailPage.mock.calls).toHaveLength(1);
        expect(DetailPage.mock.calls[0][0].id).toEqual("21");
        router.setPath("/not-found");
        expect(document.querySelector("p")?.textContent).toBe("Page not found");
        router.setPath("/noelement");
        expect(document.querySelector("p")?.textContent).toBe("Element not returned from mockConstructor fn");
    });
    test("Testing click event", () => {
        document.body.innerHTML = `
  <main id="app"></main>
  <a href="/recipes/44" id="click">Click Here</a>
`;
        router.init();
        const btn = document.querySelector("#click");
        if (!(btn instanceof HTMLAnchorElement))
            return;
        btn.setAttribute("href", "/real");
        btn.click();
        btn.setAttribute("href", "/recipes/44");
        btn.click();
        expect(DetailPage.mock.calls.length > 1).toBeTruthy();
        expect(DetailPage.mock.calls[0][0].id).toEqual("44");
    });
});
