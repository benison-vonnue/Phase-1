// Task 2 (45 min) - Clipboard, Notifications & Geolocation
// 480. Add copy-to-clipboard to all code blocks using navigator.clipboard.writeText(). Show visual
// confirmation.
// 481. Request permission for desktop notifications. Show one when a form is submitted successfully.
// 482. Use navigator.geolocation.getCurrentPosition() to detect the city and pre-fill the contact form
// location field. Handle permission denied gracefully.
// 483. Add a Share button using the Web Share API with a copy-URL fallback for unsupported
// browsers

const copyBtn = document.querySelector("#copyAll");
const copyYes = document.querySelector("#copyYes");
const copyNo = document.querySelector("#copyNo");
const codes = document.querySelectorAll("code");

copyBtn.addEventListener("click", () => {
  document.querySelector("#copyAlert").showModal();
});

copyNo.addEventListener("click", () => {
  document.querySelector("#copyAlert").close();
});

copyYes.addEventListener("click", () => {
  codeText = "";
  codes.forEach((each) => {
    codeText = codeText + each.textContent + "/n";
  });

  navigator.clipboard.writeText(codeText);
  alert("Text Copied to Clipboard");
  document.querySelector("#copyAlert").close();
});

const form = document.querySelector("#form");

form.addEventListener("submit", (e) => {
  e.preventDefault();
  Notification.requestPermission().then((result) => {
    console.log(result);
  });
});

window.addEventListener("load", () => {
  const long = document.querySelector("#long");
  const lat = document.querySelector("#lat");
  const success = (pos) => {
    const coords = pos.coords;
    lat.value = coords.latitude;
    long.value = coords.longitude;
  };
  const options = {
    enableHighAccuracy: true,
    timeout: 5000,
    maximumAge: 0,
  };
  function error(err) {
    console.warn(`ERROR(${err.code}): ${err.message}`);
  }

  navigator.geolocation.getCurrentPosition(success, error, options);
});

const shareBtn = document.querySelector("#share-web");

shareBtn.addEventListener("click", () => {
  const shareData = {
    title: "MDN",
    text: "Learn web development on MDN!",
    url: "https://developer.mozilla.org",
  };

  if (!navigator.canShare) {
    return navigator.clipboard.writeText(JSON.stringify(shareData));
  }
  navigator.share(shareData);
});
