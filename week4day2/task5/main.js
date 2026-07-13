// Task 5 (55 min) - Service Worker - Offline Caching
// 492. Create sw.js and register it from main.js
// 493. install event: precache all HTML, CSS, JS, and images
// 494. fetch event: cache-first for static assets, network-first for API calls
// 495. activate event: delete stale caches from previous versions
// 496. Test in DevTools Network > Offline - the site must load without a network connection

import { Gallery } from "./image-list.js";

const registerServiceWorker = async () => {
  if ("serviceWorker" in navigator) {
    try {
      const registration = await navigator.serviceWorker.register("/sw.js", {
        scope: "/",
      });
      if (registration.installing) {
        console.log("Service worker installing");
      } else if (registration.waiting) {
        console.log("Service worker installed");
      } else if (registration.active) {
        console.log("Service worker active");
      }
    } catch (error) {
      console.error(`Registration failed with ${error}`);
    }
  }
};

const imgSection = document.querySelector("#main");

const getImageBlob = async (url) => {
  const imageResponse = await fetch(url);
  if (!imageResponse.ok) {
    throw new Error(
      `Image didn't load successfully; error code: ${
        imageResponse.statusText || imageResponse.status
      }`,
    );
  }
  return imageResponse.blob();
};

const createGalleryFigure = async (galleryImage) => {
  try {
    const imageBlob = await getImageBlob(galleryImage.url);
    const myImage = document.createElement("img");
    const myCaption = document.createElement("caption");
    const myFigure = document.createElement("figure");
    const myName = document.createElement("span");
    myName.textContent = `${galleryImage.name}: `;
    myCaption.append(myName);
    myImage.src = window.URL.createObjectURL(imageBlob);
    myImage.setAttribute("alt", galleryImage.alt);
    myFigure.append(myImage, myCaption);
    imgSection.append(myFigure);
  } catch (error) {
    console.error(error);
  }
};

registerServiceWorker();
Gallery.images.map(createGalleryFigure);
