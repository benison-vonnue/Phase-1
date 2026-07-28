"use strict";
// Task 5 (55 min) - Type-Safe State Manager
// 640. Convert Week 4 state manager: createStore<S, A extends { type: string }>(initialState: S,
// reducer: (state: S, action: A) => S)
// 641. dispatch must only accept valid action types: dispatch(action: A)
// 642. subscribe: (listener: (state: S) => void): () => void
// 643. Write a typed reducer for the Kanban board with discriminated union actions: ADD_CARD,
// REMOVE_CARD, MOVE_CARD
function createStore(initialState, reducer) {
    let state = initialState;
    const listeners = [];
    return {
        getState() {
            return state;
        },
        dispatch(action) {
            state = reducer(state, action);
            listeners.forEach((listener) => listener(state));
        },
        subscribe(listener) {
            listeners.push(listener);
            return () => {
                listeners.splice(listeners.length - 1, 1);
            };
        },
    };
}
function reducerFnc(state, action) {
    switch (action.type) {
        case "ADD_CARD":
            return [...state, action.data];
        case "REMOVE_CARD":
            return [...state.filter((each) => each.id !== action.data.id)];
        case "MOVE_CARD":
            const card = state.find((each) => each.id === action.data.id);
            if (card && "status" in action.data && action.data.status) {
                card.status = action.data.status;
            }
            return [...state];
    }
}
const kanbanStore = createStore([], reducerFnc);
kanbanStore.subscribe((state) => {
    console.log(`This is subscriber 1 who recieved state ${JSON.stringify(state)}`);
});
kanbanStore.dispatch({
    type: "ADD_CARD",
    data: { id: "1233", value: "To Do", status: "todo" },
});
kanbanStore.dispatch({
    type: "MOVE_CARD",
    data: { id: "1233", value: "To Do", status: "inProgress" },
});
console.log(kanbanStore.getState());
