import { init as themeInit } from "./components/dark-mode.js";
import { init as focusInit } from "./components/focus-trapper.js";
import { init as navInit } from "./components/navbar.js";
import { init as observerInit } from "./components/observer.js";
import { init as backToTopInit } from "./components/backToTop.js";

performance.mark("Init started");

function init() {
  themeInit();
  focusInit();
  navInit();
  observerInit();
  backToTopInit();
}

init();

console.log(performance.measure("Init started"));
