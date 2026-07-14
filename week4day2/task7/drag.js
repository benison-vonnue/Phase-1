// Task 7 (50 min) - Drag-and-Drop Kanban Board
// 386. Three-column Kanban (To Do, In Progress, Done) using HTML5 Drag and Drop API
// 387. dragstart: store card id in dataTransfer. dragover: preventDefault. dragenter: show drop target.
//      drop: move card.
// 388. Add/delete cards via per-column form. Persist state to localStorage.
// 389. Keyboard: Space to pick up, arrow keys to move between columns, Space to drop

let db = null;

const openDB = (dbname) => {
  const request = indexedDB.open(dbname);
  request.onerror = () => {
    console.error("Why didn't you allow my web app to use IndexedDB?!");
  };
  request.onsuccess = (event) => {
    db = event.target.result;
    init();
  };
  request.onupgradeneeded = (event) => {
    db = event.target.result;
    const objectStore = db.createObjectStore("todo", { keyPath: "id" });
    objectStore.createIndex("progress", "progress", { unique: false });
    objectStore.createIndex("value", "value", { unique: false });
  };
};

const addRecord = (value, progress) => {
  const transaction = db.transaction("todo", "readwrite");
  const objectStore = transaction.objectStore("todo");
  const id = crypto.randomUUID();
  const obj = { id, value, progress };
  const req = objectStore.add(obj);
  req.onerror = (e) => {
    console.error(e);
  };
  req.onsuccess = () => {
    // console.log("Todo Added");
  };
};

const getRecord = (value) => {
  return new Promise((res, rej) => {
    const transaction = db.transaction("todo", "readwrite");
    const objectStore = transaction.objectStore("todo");
    const index = objectStore.index("value");
    const req = index.get(value);
    req.onsuccess = (e) => res(e.target.result);
    req.onerror = (e) => rej(e.target.error);
  });
};

const deleteRecord = (obj) => {
  const id = `${obj.id}`;
  const req = db
    .transaction("todo", "readwrite")
    .objectStore("todo")
    .delete(`${obj.id}`);
  req.onsuccess = () => {
    // console.log(`Todo deleted ${obj.id}`);
  };
};

const getAllRecord = (progress) => {
  return new Promise((res, rej) => {
    const req = db
      .transaction("todo", "readwrite")
      .objectStore("todo")
      .index("progress")
      .getAll(progress);

    req.onsuccess = () => res(req.result);
    req.onerror = () => rej(req.error);
  });
};

openDB("kanban");

let draggedContent = null;
let draggedId = null;

const dragEvent = (event) => {
  draggedContent = event.target.textContent;
  draggedId = event.target.parentElement.id;
};

class CardCollection {
  collection = {
    toDo: [],
    progress: [],
    done: [],
  };

  constructor() {
    this.init();
  }

  init = async () => {
    await this.updateToDo();
    await this.updateProgress();
    await this.updateDone();
    this.render();
  };

  updateToDo = async () => {
    const data = await getAllRecord(1);
    this.collection.toDo = data.map((each) => each.value);
  };

  updateProgress = async () => {
    const data = await getAllRecord(2);
    this.collection.progress = data.map((each) => each.value);
  };

  updateDone = async () => {
    const data = await getAllRecord(3);
    this.collection.done = data.map((each) => each.value);
  };

  addToDo = (item) => {
    if (item.length === 0) return;
    this.collection.toDo.push(item);
    addRecord(item, 1);
    this.render();
  };

  addProgress = (item) => {
    if (item.length === 0) return;
    this.collection.progress.push(item);
    addRecord(item, 2);
    this.render();
  };

  addDone = (item) => {
    if (item.length === 0) return;
    this.collection.done.push(item);
    addRecord(item, 3);
    this.render();
  };

  removeTodo = async (item) => {
    const obj = await getRecord(item);
    deleteRecord(obj);
    this.collection.toDo = this.collection.toDo.filter((each) => each !== item);
    this.render();
  };

  removeProgress = async (item) => {
    const obj = await getRecord(item);
    deleteRecord(obj);
    this.collection.progress = this.collection.progress.filter(
      (each) => each !== item,
    );
    this.render();
  };

  removeDone = async (item) => {
    const obj = await getRecord(item);
    deleteRecord(obj);
    this.collection.done = this.collection.done.filter((each) => each !== item);
    this.render();
  };

  render = () => {
    this.renderTodo();
    this.renderProgress();
    this.renderDone();
  };

  renderTodo = () => {
    const cardContainer = document.querySelector("#to-do .card-container");
    cardContainer.replaceChildren();
    this.collection.toDo.forEach((each) => {
      const div = document.createElement("div");
      div.setAttribute("draggable", "true");
      div.classList.add("card");
      div.textContent = each;
      div.addEventListener("dragstart", dragEvent);
      div.setAttribute("tabIndex", -1);
      cardContainer.appendChild(div);
    });
  };

  renderProgress = () => {
    const cardContainer = document.querySelector("#progress .card-container");
    cardContainer.replaceChildren();
    this.collection.progress.forEach((each) => {
      const div = document.createElement("div");
      div.setAttribute("draggable", "true");
      div.classList.add("card");
      div.textContent = each;
      div.addEventListener("dragstart", dragEvent);
      div.setAttribute("tabIndex", -1);
      cardContainer.appendChild(div);
    });
  };

  renderDone = () => {
    const cardContainer = document.querySelector("#done .card-container");
    cardContainer.replaceChildren();
    this.collection.done.forEach((each) => {
      const div = document.createElement("div");
      div.setAttribute("draggable", "true");
      div.classList.add("card");
      div.textContent = each;
      div.addEventListener("dragstart", dragEvent);
      div.setAttribute("tabIndex", -1);
      cardContainer.appendChild(div);
    });
  };
}

function init() {
  const syncDB = async () => {
    const todo = await getAllRecord(1);
    const progress = await getAllRecord(2);
    const done = await getAllRecord(3);
    const data = [...todo, ...progress, ...done];
    try {
      const res = fetch("https://jsonplaceholder.typicode.com/posts", {
        method: "POST",
        body: JSON.stringify({ data }),
        headers: {
          "Content-type": "application/json; charset=UTF-8",
        },
      });
      const json = await res.json();
      console.log(json);
    } catch (err) {}
  };
  window.addEventListener("online", syncDB);
  window.addEventListener("load", syncDB);

  const cardCollection = new CardCollection();

  // heading btn
  const toDoBtn = document.querySelector("#to-do > h2 > button");
  const progressBtn = document.querySelector("#progress > h2 > button");
  const doneBtn = document.querySelector("#done > h2 > button");

  // form btn
  const todoFormBtn = document.querySelector("#to-do > div > .form > button");
  const progressFormBtn = document.querySelector(
    "#progress > div > .form > button",
  );
  const doneFormBtn = document.querySelector("#done > div > .form > button");

  // form input
  const todoFormInput = document.querySelector("#to-do > div > .form > input");
  const progressFormInput = document.querySelector(
    "#progress > div > .form > input",
  );
  const doneFormInput = document.querySelector("#done > div > .form > input");

  // form
  const toDoForm = document.querySelector("#to-do > div > .form");
  const progressForm = document.querySelector("#progress > div > .form");
  const doneForm = document.querySelector("#done > div > .form");

  toDoBtn.addEventListener("click", () => {
    toDoForm.style.display = "flex";
  });

  progressBtn.addEventListener("click", () => {
    progressForm.style.display = "flex";
  });

  doneBtn.addEventListener("click", () => {
    doneForm.style.display = "flex";
  });

  todoFormBtn.addEventListener("click", () => {
    const value = todoFormInput.value;
    cardCollection.addToDo(value);
    todoFormInput.value = "";
    toDoForm.style.display = "none";
  });

  progressFormBtn.addEventListener("click", () => {
    const value = progressFormInput.value;
    cardCollection.addProgress(value);
    progressFormInput.value = "";
    progressForm.style.display = "none";
  });

  doneFormBtn.addEventListener("click", () => {
    const value = doneFormInput.value;
    cardCollection.addDone(value);
    doneFormInput.value = "";
    doneForm.style.display = "none";
  });

  const cards = document.querySelectorAll(".card");

  cards.forEach((card) => {
    card.addEventListener("dragstart", dragEvent);
  });

  const cardContainers = document.querySelectorAll(".card-container");

  cardContainers.forEach((cardContainer) => {
    cardContainer.addEventListener("dragover", (event) => {
      event.preventDefault();
    });

    cardContainer.addEventListener("drop", (event) => {
      if (draggedId === "to-do-container") {
        cardCollection.removeTodo(draggedContent);
      }
      if (draggedId === "progress-container") {
        cardCollection.removeProgress(draggedContent);
      }
      if (draggedId === "done-container") {
        cardCollection.removeDone(draggedContent);
      }
      if (cardContainer.id === "to-do-container") {
        cardCollection.addToDo(draggedContent);
      }
      if (cardContainer.id === "progress-container") {
        cardCollection.addProgress(draggedContent);
      }
      if (cardContainer.id === "done-container") {
        cardCollection.addDone(draggedContent);
      }
    });
  });

  let isSelected = false;
  let index = 0;

  // Not Completed
  window.addEventListener("keydown", (event) => {
    const cards = document.querySelectorAll(".card");

    if (event.key === "ArrowUp") {
      console.log(index);
      if (!(document.activeElement in cards)) {
        cards[index].focus();
      } else {
        if (isSelected) {
        } else {
          index = index - 3 > 0 ? index - 3 : cards.length + (index - 3);
          cards[index.focus()];
        }
      }
    }
  });
}
