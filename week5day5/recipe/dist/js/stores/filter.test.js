import { AddToFavBtn } from "../components/addToFavBtn.js";
import { filterStore } from "./filter.js";
Element.prototype.render = function () {
    const params = this.renderFunctionParams ? this.renderFunctionParams : [];
    const newEle = this.renderFunction(...params);
    this.replaceWith(newEle);
};
describe("Test's Favourite Store", () => {
    test("Testing initial state", () => {
        expect(filterStore.getState()).toEqual({});
    });
    test("Testing setting state", () => {
        filterStore.setState("mealType", "value");
        expect(filterStore.getState()).toEqual({ mealType: "value" });
    });
    test("Testing listeners", () => {
        const el = AddToFavBtn({ id: 1 });
        const func = jest.fn();
        filterStore.subscribe(el, func);
        filterStore.setState("mealType", "value");
        expect(func.mock.calls).toHaveLength(1);
    });
});
