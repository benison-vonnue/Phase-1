// Task 6 (50 min) - Convert CartModule to TypeScript
// 610. Define CartItem, Cart, and Coupon interfaces
// 611. Type observer callbacks: observers: Array<(state: Cart) => void>
// 612. All methods have explicit return types
// 613. Zero errors. Zero any.

interface CartItem {
  id: string;
  content: string | undefined;
  quantity: number;
  price: number;
}

const CartModule = (function () {
  let items: Array<CartItem> = [];

  return {
    addItem: ({
      id = crypto.randomUUID(),
      content,
      quantity = 1,
      price = 100,
    }: Partial<CartItem>): void => {
      items.push({ id, content, quantity, price });
    },
    removeItem: (id: string): void => {
      items = items.filter((each) => each.id !== id);
    },
    updateQuantity: (id: string, quantity: number): void => {
      const item: undefined | CartItem = items.find((each) => each.id === id);

      item && (item.quantity = quantity);
    },
    getItems: (): Array<CartItem> => {
      return items;
    },
    getTotal: (): number => {
      return items.reduce((acc, cur) => acc + cur.price * cur.quantity, 0);
    },
    clear: (): void => {
      items = [];
    },
  };
})();

const item: Partial<CartItem> = { content: "Soap", quantity: 4, price: 70 };
CartModule.addItem(item);
console.log(CartModule.getItems());
console.log(CartModule.getTotal());
CartModule.removeItem(CartModule.getItems()[0].id);
console.log(CartModule.getItems());
// CartModule.items.push({ content: "Soap", quantity: 4, price: 70 }); // Causes Error
console.log(CartModule.getItems());
