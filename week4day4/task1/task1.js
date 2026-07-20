// Task 1 (45 min) - Layout Thrashing - Diagnose & Fix
// 539. Record a Performance profile of a page reading element.offsetHeight inside a loop that also writes style.height - observe red 'Forced reflow' warnings
// 540. Fix by separating all DOM reads into one batch and all DOM writes into another
// 541. Re-record and compare frame time before and after

// const elements = [...document.querySelectorAll(".test")];

// In a loop, force a reflow for each element :(
// for (const element of elements) {
//   element.classList.add("box"); // 1. invalidate Layout Tree
//   element.getBoundingClientRect(); // 2. force a synchronous reflow. This can be SLOW!
// }

const elements = [...document.querySelectorAll(".test")];

// Do all reads
const rects = elements.map((element) => element.getBoundingClientRect());

// Do all writes
elements.forEach((element) => element.classList.add("box"));

// Done! Asynchronous reflow will compute positions later.
