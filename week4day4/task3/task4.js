// Task 3 (50 min) - Virtual Scroll - 10,000 Items
// 545. Render only visible items + buffer of 5 above and below viewport for a 10,000-item array
// 546. Visible range: const start = Math.floor(scrollTop / itemHeight)
// 547. Use transform: translateY on the container for correct positioning
// 548. Debounce and throttle with rAF. Record a profile - must stay above 50fps.

class BufferedVirtualScroll {
  constructor(container, items, itemHeight, bufferSize = 5) {
    this.container = container;
    this.items = items;
    this.itemHeight = itemHeight;
    this.bufferSize = bufferSize;
    this.totalHeight = items.length * itemHeight;

    this.setupContainer();
    this.render();
    this.container.addEventListener("scroll", () => this.handleScroll());

    this.ticking = false;
  }

  setupContainer() {
    this.container.style.height = "100vh";
    this.container.style.overflow = "auto";
    this.container.style.position = "relative";

    this.content = document.createElement("div");
    this.content.style.height = `${this.totalHeight}px`;
    this.content.style.position = "relative";
    this.container.appendChild(this.content);
  }

  handleScroll() {
    if (!this.ticking) {
      requestAnimationFrame(() => {
        this.render();
        this.ticking = false;
      });
      this.ticking = true;
    }
  }

  render() {
    const scrollTop = this.container.scrollTop;
    const viewportHeight = this.container.clientHeight;
    const visibleCount = Math.ceil(viewportHeight / this.itemHeight);

    const startIndex = Math.max(
      0,
      Math.floor(scrollTop / this.itemHeight) - this.bufferSize,
    );
    const endIndex = Math.min(
      this.items.length - 1,
      startIndex + visibleCount + this.bufferSize * 2,
    );

    this.content.innerHTML = "";

    const fragment = document.createDocumentFragment();

    for (let i = startIndex; i <= endIndex; i++) {
      const item = document.createElement("div");
      item.style.position = "absolute";
      item.style.top = `${i * this.itemHeight}px`;
      item.style.height = `${this.itemHeight}px`;
      item.style.width = "100%";
      item.textContent = this.items[i];
      fragment.appendChild(item);
    }

    this.content.appendChild(fragment);
  }
}

const array = Array.from(
  { length: 10000 },
  () =>
    "Lorem ipsum dolor sit amet, consectetur adipiscing elit. Sed vitae arcu ornare nisl tristique blandit sed ut neque. Nulla facilisi. Sed mattis dictum gravida. Etiam ac volutpat mauris. Donec ornare libero at orci varius, vel porttitor risus sollicitudin. Vestibulum eget dui venenatis, facilisis mi quis, sodales nunc.",
);

const main = document.querySelector("#main");

const virtualScroll = new BufferedVirtualScroll(main, array, 100);
