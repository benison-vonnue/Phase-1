import { Router } from "/js/route.js";
import { HomePage } from "/js/pages/homePage.js";
import { DetailsPage } from "/js/pages/detailsPage.js";

function init() {
  const router = new Router();
  router.register("/", HomePage);
  router.register("/recipe/:id", DetailsPage);
  router.init();
}

Element.prototype.render = function () {
  const newEle = this.renderFunction();
  this.replaceWith(newEle);
};

init();
