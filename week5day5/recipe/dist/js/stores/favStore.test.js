import { AddToFavBtn } from "../components/addToFavBtn.js";
import { favStore } from "./favStore.js";
Element.prototype.render = function () {
    const params = this.renderFunctionParams ? this.renderFunctionParams : [];
    const newEle = this.renderFunction(...params);
    this.replaceWith(newEle);
};
afterEach(() => {
    jest.restoreAllMocks();
});
describe("Test's Favourite Store", () => {
    test("Testing initial state", () => {
        expect(favStore.getState()).toEqual([]);
        const mockStorage = jest
            .spyOn(Storage.prototype, "getItem")
            .mockReturnValue(`[1, 2]`);
        const state = favStore.getState();
        expect(mockStorage).toHaveBeenCalledWith("fav");
        expect(state).toEqual([1, 2]);
    });
    test("Testing setting state", () => {
        favStore.setState(1);
        expect(favStore.getState()).toEqual([1]);
        favStore.setState(1);
        expect(favStore.getState()).toEqual([]);
    });
    test("Testing listeners", () => {
        const param = 1;
        const el = AddToFavBtn({ id: param });
        const func = jest.fn();
        favStore.subscribe(el, func, param);
        favStore.setState(1);
        expect(func).toHaveBeenCalledWith(param);
    });
});
