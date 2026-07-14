// Task 8 (45 min) - requestAnimationFrame & Animation Performance
// 504. Rebuild the count-up animation using a performant rAF loop with start time and easing function
// 505. Build a smooth upload progress bar (mock with setTimeout) using rAF
// 506. Add will-change: transform on animated elements - verify reduced paint times in Performance
// panel
// 507. Demonstrate the difference: animating left/top (layout) vs transform/opacity (compositor-only)

const target = 13941;

const root = Math.sqrt(target);
let count = 0;

const countDOM = document.querySelector("#count");

const addCount = () => {
  if (count >= root) return;
  count = count + 1;
  countDOM.textContent = Math.min(count * count, target);
  // console.log(countDOM.textContent);
  requestAnimationFrame(addCount);
};

requestAnimationFrame(addCount);

let value = 0;
let runAgain = performance.now() + 100;
let progressTimer = performance.now() + 100;
const interval = 2000;

const progressBar = document.querySelector("#progress-bar");

function nextFrame(timestamp) {
  if (runAgain <= timestamp) {
    if (progressTimer <= timestamp) {
      // When the native timestamp catches up to the set interval
      // animate the element with the current value
      const nextValue = Math.floor(Math.random() * 50) + 1;

      value = value + nextValue < 100 ? (value += nextValue) : 100;

      progressTimer =
        timestamp + Math.floor(Math.random() * (interval - 800)) + 500;
    }

    runAgain = timestamp + 100;
  }

  progressBar.style.width = `${value}%`;

  if (value >= 100) {
    return;
  }

  // batch the animation for the next frame paint
  requestAnimationFrame(nextFrame);
}

requestAnimationFrame(nextFrame);
