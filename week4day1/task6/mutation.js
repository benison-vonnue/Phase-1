// Task 6 (55 min) - MutationObserver & ResizeObserver
// 464. Use MutationObserver to auto-apply IntersectionObserver animation to any new article added
// to the blog feed
// 465. Use MutationObserver to log every DOM change in the body to a floating overlay panel
// (element added/removed/attribute changed)
// 466. Use ResizeObserver to make a chart-like element that redraws content when its container size
// changes
// 467. Add a matchMedia listener that logs every time the viewport crosses 768px and 1024px

const container = document.querySelector("#article-container");

const addArticle = () => {
  const article = document.createElement("article");
  article.textContent = `
Lorem ipsum dolor sit amet, consectetur adipiscing elit. Morbi ultrices est quis facilisis auctor. Suspendisse odio ante, pellentesque ac nisl eget, laoreet fermentum nibh. Interdum et malesuada fames ac ante ipsum primis in faucibus. Ut commodo mattis varius. In pulvinar, diam vel egestas sodales, mi augue ornare neque, ac porttitor lacus odio a elit. Vivamus at velit porttitor, ultricies arcu vitae, lacinia lectus. Class aptent taciti sociosqu ad litora torquent per conubia nostra, per inceptos himenaeos. Duis quis justo eget ex aliquam rhoncus.

Donec ac turpis sed turpis convallis eleifend. Aenean finibus condimentum arcu. Cras ultricies tempor est vel iaculis. Phasellus mollis dui iaculis nisl placerat, ac dictum tortor accumsan. Nunc blandit elit sit amet laoreet bibendum. Etiam id turpis eget sapien suscipit ornare at vel neque. Morbi malesuada odio malesuada vehicula ullamcorper. In eget enim justo. Fusce rutrum sapien a fermentum egestas. Vivamus eget consequat libero. Vivamus at aliquam justo. Fusce vel tempor mi, eget consectetur nibh. Morbi ac mauris porta, pharetra nunc ac, vulputate sem. In mi sem, feugiat vitae cursus et, laoreet vel elit. Integer pulvinar justo diam, faucibus pellentesque mi ultrices quis. Nulla facilisi.

Praesent faucibus velit at convallis euismod. Donec ut ex in nulla porttitor tincidunt. Suspendisse imperdiet venenatis diam, sed ullamcorper nisl dapibus ut. Donec mollis felis id scelerisque posuere. Donec vehicula vulputate sagittis. Fusce sagittis consequat ligula, maximus lobortis libero consectetur vel. Cras enim sem, lacinia sed ornare in, congue sit amet ipsum. Nunc condimentum dapibus turpis, sed dictum ex consectetur sed. Proin quis malesuada libero. Maecenas aliquet fringilla odio, at lacinia dui lobortis at. Sed risus nulla, lacinia vitae tellus non, ullamcorper placerat justo. Mauris pulvinar efficitur sem.

Mauris ligula risus, lobortis sit amet elit nec, consequat porta velit. Mauris sollicitudin euismod purus sed iaculis. Suspendisse sed cursus sapien, sit amet finibus urna. Donec vitae tincidunt nulla, sit amet dictum mauris. Sed rutrum at nulla eget ornare. Sed in lacus sem. In convallis at turpis at bibendum. Duis ex lacus, volutpat a pellentesque interdum, rutrum ac neque. Praesent ac mauris non tellus mattis commodo sit amet ut urna. Quisque varius, mi eget convallis sollicitudin, tortor erat efficitur enim, ut viverra eros ex nec elit. Nulla facilisi. In at nisi est.

Nunc sit amet erat placerat, ultricies metus eu, ornare justo. Vivamus ornare risus quis urna gravida, et ullamcorper justo rhoncus. Donec vitae fringilla arcu. Donec bibendum dictum nisl, in dapibus ante ullamcorper a. Donec ex nulla, bibendum ac faucibus eu, commodo ut sem. Vivamus auctor nisi nunc, at volutpat enim consectetur ut. Sed odio ante, consectetur non est ac, pretium elementum lacus. Phasellus et dignissim leo, sed porttitor dolor. Sed lacinia efficitur arcu, laoreet dignissim velit lobortis eu. Class aptent taciti sociosqu ad litora torquent per conubia nostra, per inceptos himenaeos. Praesent ullamcorper ante orci, quis dignissim tellus ultrices at. Duis consequat euismod elit, non scelerisque dui rhoncus nec. Integer mattis augue at efficitur efficitur. Vivamus rutrum tortor velit, a fringilla urna placerat sed.
`;
  container.appendChild(article);
};

addArticle();

const intersectionCallback = (entries) => {
  entries.forEach((each) => {
    if (each.isIntersecting) {
      each.target.style.backgroundColor = "red";
    }
  });
};

const intersectionObserver = new IntersectionObserver(intersectionCallback, {
  threshold: 1.0,
});

const resizeCallback = (entries) => {
  entries.forEach((entry) => {
    if (entry.contentBoxSize) {
      if (entry.contentRect.width > 1024) {
        const articles = document.querySelectorAll("article");
        articles.forEach((each) => {
          each.style.width = "800px";
        });
      }
      if (entry.contentRect.width <= 1024) {
        const articles = document.querySelectorAll("article");
        articles.forEach((each) => {
          each.style.width = "800px";
        });
      }
      if (entry.contentRect.width <= 800) {
        const articles = document.querySelectorAll("article");
        articles.forEach((each) => {
          each.style.width = "500px";
        });
      }
      if (entry.contentRect.width <= 600) {
        const articles = document.querySelectorAll("article");
        articles.forEach((each) => {
          each.style.width = "300px";
        });
      }
    }
  });
};

const resizeObserver = new ResizeObserver(resizeCallback);
resizeObserver.observe(container);

// Not work on appended child
const articles = document.querySelectorAll("article");

articles.forEach((each) => {
  intersectionObserver.observe(each);
});

const overlay = document.querySelector("#overlay-log");

const log = (text) => {
  const p = document.createElement("p");
  p.textContent = text;
  overlay.appendChild(p);
};

const config = { attributes: true, childList: true, subtree: true };

const callback = (mutationList) => {
  for (const mutation of mutationList) {
    if (mutation.type === "childList") {
      if (mutation.addedNodes.length !== 0) {
        log("A child node has been added");
        mutation.addedNodes.forEach((each) =>
          intersectionObserver.observe(each),
        );
      }
      if (mutation.removedNodes.length !== 0) {
        log("A child node has been removed");
      }
    } else if (mutation.type === "attributes") {
      log(`The ${mutation.attributeName} attribute was modified.`);
    }
  }
};

const mutationObserver = new MutationObserver(callback);

mutationObserver.observe(container, config);

const media1024 = window.matchMedia("(max-width: 1024px)");
const media768 = window.matchMedia("(max-width: 768px)");

media1024.addEventListener("change", () => {
  log("Max Width : 1024px");
});

media768.addEventListener("change", () => {
  log("Max width : 768px");
});
