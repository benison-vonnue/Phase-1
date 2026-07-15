// Task 4 (50 min) - Module Mocking & Setup/Teardown
// 519. Mock localStorage: jest.spyOn(Storage.prototype, 'getItem'). Test that dark mode reads the
// preference on init.
// 520. Use jest.mock() to mock the weather API module - verify correct URL is called
// 521. beforeEach: reset DOM to known state with document.body.innerHTML = '<div id=app></div>'
// 522. afterEach: jest.restoreAllMocks() - explain why this is necessary

jest.mock("./weather-util.js");
import { init as themeInit } from "./theme.js";
import { updateWeather } from "./weather.js";
import { fetchData } from "./weather-util.js";

beforeEach(() => {
  document.body.innerHTML = `<div id='app'></div>`;
});

afterEach(() => {
  //ensures mock code from one test does not leak into another test
  jest.restoreAllMocks();
});

test("Local storage used", () => {
  const localStorageMock = jest
    .spyOn(Storage.prototype, "getItem")
    .mockImplementation((data) => {
      if (data === "theme") return "dark";
    });

  themeInit();

  expect(localStorageMock).toHaveBeenCalledWith("theme");
});

test("Weather test", () => {
  updateWeather();
  expect(fetchData).toHaveBeenCalled();
});
