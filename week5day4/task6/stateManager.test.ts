import { id } from "./jest.config";
import { createStore } from "./stateManager";

describe("Testing state manager", () => {
  type Data = {
    id: string;
    payload: string;
  };
  type Actions = "ADD" | "DELETE" | "UPDATE";
  const simpleStore = createStore(
    [],
    (state: Array<Data>, action: { type: Actions; data: Data }) => {
      switch (action.type) {
        case "ADD":
          return [...state, action.data];
        case "DELETE":
          return [...state.filter((each) => each.id !== action.data.id)];
        case "UPDATE":
          const data = state.find((each) => (each.id = action.data.id));
          if (!data) {
            return [...state];
          }
          data.payload = action.data.payload;
          return [...state];
      }
    },
  );
  test("Testing initial state", () => {
    expect(simpleStore.getState()).toEqual([]);
  });
  test("Testing subscribe and dispatch", () => {
    const mockFn = jest.fn();
    simpleStore.subscribe(mockFn);
    simpleStore.dispatch({
      type: "ADD",
      data: { id: "123", payload: "some data" },
    });
    expect(simpleStore.getState()).toEqual([
      { id: "123", payload: "some data" },
    ]);
    expect(mockFn.mock.calls).toHaveLength(1);
    expect(mockFn.mock.calls[0][0]).toEqual([
      {
        id: "123",
        payload: "some data",
      },
    ]);
  });
});
