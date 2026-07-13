// Task 7 (50 min) - Virtual Scroll for Large Lists
// 468. Render only visible items + 10-item buffer for a 10,000-item array
// 469. Calculate visible range using scrollTop, itemHeight, and containerHeight
// 470. Use transform: translateY on the visible items container for correct positioning
// 471. Record a Performance profile scrolling all 10,000 items - must stay above 50fps

const array = Array.from(
  { length: 10000 },
  () =>
    "Lorem ipsum dolor sit amet, consectetur adipiscing elit. Sed vitae arcu ornare nisl tristique blandit sed ut neque. Nulla facilisi. Sed mattis dictum gravida. Etiam ac volutpat mauris. Donec ornare libero at orci varius, vel porttitor risus sollicitudin. Vestibulum eget dui venenatis, facilisis mi quis, sodales nunc.",
);

const mainContainer = document.querySelector("#main");
const visibleContainer = document.querySelector("#visible-container");

const ITEM_HEIGHT = 87;

// const totalHeight = ITEM_HEIGHT * 10000;
//
// mainContainer.style.height = `${totalHeight}px`;

const count = 15;

const render = (index) => {
  let i;
  for (i = 0; i < count; i++) {
    const article = document.createElement("article");
    article.textContent = array[i + index] + ` ${i + 1}`;
    visibleContainer.appendChild(article);
  }
  return i;
};

const renderNext = (index) => {
  if (array.length === index) return;
  const article = document.createElement("article");
  article.textContent = array[index] + ` ${index + 1}`;
  visibleContainer.appendChild(article);
  return index;
};

const renderPrev = (index) => {
  if (index === count - 1) return index;
  const article = document.createElement("article");
  article.textContent = array[index - count] + ` ${index - count + 1}`;
  visibleContainer.prepend(article);
  return index;
};

let lastIndex = render(0);

let removedItemHeight = 0;

let lastScrollTop = mainContainer.scrollTop;

mainContainer.addEventListener("scroll", () => {
  const index = Math.ceil(mainContainer.scrollTop / ITEM_HEIGHT);
  console.log(index, lastIndex, lastScrollTop, removedItemHeight);
  if (mainContainer.scrollTop - lastScrollTop > 0) {
    if (lastIndex - index <= 10) {
      lastIndex = renderNext(lastIndex + 1);
      visibleContainer.children[0].remove();
      removedItemHeight = removedItemHeight + ITEM_HEIGHT;
      visibleContainer.style.transform = `translateY(${removedItemHeight}px)`;
    }
    lastScrollTop = mainContainer.scrollTop;
  } else {
    if (lastIndex - index > count) {
      lastIndex = renderPrev(lastIndex - 1);
      visibleContainer.children[visibleContainer.children.length - 1].remove();
      removedItemHeight = removedItemHeight - ITEM_HEIGHT;
      visibleContainer.style.transform = `translateY(${removedItemHeight}px)`;
    }
    lastScrollTop = mainContainer.scrollTop;
  }
});
