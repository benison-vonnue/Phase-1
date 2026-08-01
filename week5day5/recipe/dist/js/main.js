import { Router } from "./route.js";
import { HomePage } from "./pages/homePage.js";
import { DetailsPage } from "./pages/detailsPage.js";
import { FavsPage } from "./pages/favPage.js";
function init() {
    const router = new Router();
    router.register("/", HomePage);
    router.register("/recipe/:id", (params) => {
        return DetailsPage(params);
    });
    router.register("/favs", FavsPage);
    router.init();
}
Element.prototype.render = function () {
    const params = this.renderFunctionParams ? this.renderFunctionParams : [];
    const newEle = this.renderFunction(...params);
    this.replaceWith(newEle);
};
init();
