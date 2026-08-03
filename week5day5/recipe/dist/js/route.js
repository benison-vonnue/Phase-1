const error404 = () => {
    const p = document.createElement("p");
    p.textContent = `Page not found`;
    return p;
};
export class Router {
    pathRegex = {};
    routes;
    constructor() {
        this.routes = new Map();
        this.register("404.html", error404);
    }
    register(path, componentFn) {
        if (path.includes(":")) {
            const pathArr = path.split("/");
            const mappedPathArr = pathArr.map((each) => {
                if (!each.includes(":"))
                    return each;
                const param = each.slice(1);
                return `(?<${param}>\\w+)`;
            });
            const pathString = mappedPathArr.join("\\/");
            this.pathRegex["^" + pathString + "$"] = path;
        }
        this.routes.set(path, this.wrapper(componentFn));
    }
    setPath(path) {
        let flag = false;
        Object.keys(this.pathRegex).forEach((each) => {
            const regex = new RegExp(each);
            if (regex.test(path)) {
                const param = regex.exec(path)?.groups;
                this.routes.get(this.pathRegex[each])?.(param);
                flag = true;
            }
        });
        if (flag)
            return;
        if (!this.routes.has(path)) {
            this.routes.get("404.html")?.();
            return;
        }
        this.routes.get(path)?.();
    }
    wrapper(componentFn) {
        return (params) => {
            let el = componentFn(params);
            if (!el) {
                el = document.createElement("p");
                el.textContent = `Element not returned from ${componentFn.name} fn`;
            }
            const app = document.querySelector("#app");
            app?.replaceChildren();
            app?.appendChild(el);
        };
    }
    init() {
        const path = window.location.pathname;
        this.setPath(path);
        window.addEventListener("click", (e) => {
            if (!(e.target instanceof HTMLElement))
                return;
            const aTag = e.target.closest("a[href]");
            if (!aTag)
                return;
            e.preventDefault();
            if (aTag instanceof HTMLAnchorElement) {
                history.pushState({ url: path }, "", aTag.pathname);
                this.setPath(aTag.pathname);
            }
        });
        window.addEventListener("popstate", (e) => {
            if (!(e.target instanceof Window))
                return;
            this.setPath(e.target.location.pathname);
        });
    }
}
