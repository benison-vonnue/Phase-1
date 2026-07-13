class StorageManager {
  get = (key) => {
    const [value, tll, timeAdded] = JSON.parse(localStorage.getItem(key));
    if (!(Date.now() - timeAdded > tll)) return value;
    localStorage.removeItem(key);
    return null;
  };
  set = (key, value, tll) => {
    localStorage.setItem(key, JSON.stringify([value, tll, Date.now()]));
  };
  delete = (key) => {
    localStorage.removeItem(key);
  };
  clear = () => {
    localStorage.clear();
  };
}

const storageManager = new StorageManager();

const indexedDB = window.indexedDB;

const open = indexedDB.open("MyDatabase", 1);

open.onupgradeneeded = function () {
  const db = open.result;
  const store = db.createObjectStore("MyObjectStore", { keyPath: "id" });
  const index = store.createIndex("NameIndex", ["name.last", "name.first"]);
};

open.onsuccess = function () {
  const db = open.result;
  const tx = db.transaction("MyObjectStore", "readwrite");
  const store = tx.objectStore("MyObjectStore");
  const index = store.index("NameIndex");

  store.put({ id: 12345, name: { first: "John", last: "Doe" }, age: 42 });
  store.put({ id: 67890, name: { first: "Bob", last: "Smith" }, age: 35 });

  const getJohn = store.get(12345);
  const getBob = index.get(["Smith", "Bob"]);

  getJohn.onsuccess = function () {
    console.log(getJohn.result.name.first);
  };

  getBob.onsuccess = function () {
    console.log(getBob.result.name.first);
  };

  tx.oncomplete = function () {
    db.close();
  };
};
