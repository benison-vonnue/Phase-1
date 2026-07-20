// Task 6 (50 min) - Web Workers - Off-Main-Thread
// 556. Create worker.js that sorts 100,000 objects. Send data with postMessage.
// 557. Show UI stays responsive during worker sort. Compare with main-thread sort blocking the UI.
// 558. Receive sorted results via onmessage. Display them.

onmessage = (e) => {
  const data = e.data;
  postMessage(data.sort((a, b) => a - b));
};
