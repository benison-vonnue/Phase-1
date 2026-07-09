const CartModule = (function () {
  let items = [];

  return {
    addItem: ({
      id = crypto.randomUUID(),
      content,
      quantity = 1,
      price = 100,
    }) => {
      items.push({ id, content, quantity, price });
    },
    removeItem: (id) => {
      items = items.filter((each) => each.id !== id);
    },
    updateQuantity: (id, quantity) => {
      const item = items.find((each) => each.id === id);
      item.quantity = quantity;
    },
    getItems: () => {
      return items;
    },
    getTotal: () => {
      return items.reduce((acc, cur) => acc + cur.price * cur.quantity, 0);
    },
    clear: () => {
      items = [];
    },
  };
})();

CartModule.addItem({ content: "Soap", quantity: 4, price: 70 });
console.log(CartModule.getItems());
console.log(CartModule.getTotal());
CartModule.removeItem(CartModule.getItems()[0].id);
console.log(CartModule.getItems());
CartModule.items.push({ content: "Soap", quantity: 4, price: 70 }); // Causes Error
console.log(CartModule.getItems());
