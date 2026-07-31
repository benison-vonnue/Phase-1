import { Router } from "./js/route.js";
import { HomePage } from "./js/pages/homePage.js";
import { DetailsPage } from "./js/pages/detailsPage.js";
import { FavsPage } from "./js/pages/favPage.js";

function init() {
  const router = new Router();
  router.register("/", HomePage);
  router.register("/recipe/:id", DetailsPage);
  router.register("/favs", FavsPage);
  router.init();
}

Element.prototype.render = function () {
  const params = this.renderFunctionParams ? this.renderFunctionParams : [];
  const newEle = this.renderFunction(...params);
  this.replaceWith(newEle);
};

init();
