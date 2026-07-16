// Task 7 (50 min) - Test-Driven Development Mini Exercise
// 531. Write tests FIRST for formatDate(date, format) - tests must fail before writing any
// implementation
// 532. Formats: 'DD/MM/YYYY', 'YYYY-MM-DD', 'Month DD, YYYY', 'relative' (e.g. '3 days ago')
// 533. Write at least eight tests: different formats, leap year, December 31, invalid input
// 534. Implement the function until all tests pass - do not change any tests

import { formatDate } from "./task7.js";

const today = new Date();
const tomorrow = new Date(today);
tomorrow.setDate(tomorrow.getDate() + 1);

test("testing formatDate function dd/mm/yyyy", () => {
  expect(formatDate(Date.now(), "DD/MM/YYYY")).toBe("16/07/2026");
});

test("testing formatDate function dd/mm/yyyy tomorrow", () => {
  expect(formatDate(tomorrow, "DD/MM/YYYY")).toBe("17/07/2026");
});

test("testing formatDate function yyyy-mm-dd", () => {
  expect(formatDate(Date.now(), "YYYY-MM-DD")).toBe("2026-07-16");
});

test("testing formatDate function yyyy-mm-dd tomorrow", () => {
  expect(formatDate(tomorrow, "YYYY-MM-DD")).toBe("2026-07-17");
});

test("testing formatDate function Month dd, yyyy", () => {
  expect(formatDate(Date.now(), "Month DD, YYYY")).toBe("Jul 16, 2026");
});

test("testing formatDate function Month dd, yyyy tomorrow", () => {
  expect(formatDate(tomorrow, "Month DD, YYYY")).toBe("Jul 17, 2026");
});

test("testing formatDate function relative", () => {
  expect(formatDate(Date.now(), "relative")).toBe("today");
});

test("testing formatDate function relative tomorrow", () => {
  expect(formatDate(tomorrow, "relative")).toBe("1 days later");
});
