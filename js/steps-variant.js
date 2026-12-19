// Trial only: picks a color option for the five step cards from the URL,
// e.g. index.html?steps=navy. Remove once one option is chosen and its
// class is written into index.html.

(function () {
  const OPTIONS = ["navy", "red", "ramp"];
  const choice = new URLSearchParams(window.location.search).get("steps");
  if (!OPTIONS.includes(choice)) return;
  document.querySelectorAll("[data-steps-variant]").forEach((list) => {
    list.classList.add("steps--" + choice);
  });
})();
