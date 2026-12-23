// TRIAL ONLY: picks a color option for the five step cards from the URL, e.g. index.html?steps=navy.
// Remove once one option is chosen and its class is written into index.html.

/* Global and state variables */

const STEP_COLOR_OPTIONS = ["navy" , "red" , "ramp"];


/* DOM elements */

const stepLists = document.querySelectorAll ("[data-steps-variant]");


/* Init */

function init () {
	const chosenOption = new URLSearchParams (window.location.search).get ("steps");
	if (!STEP_COLOR_OPTIONS.includes (chosenOption)) return;

	stepLists.forEach ((stepList) => {
		stepList.classList.add ("steps--" + chosenOption);
	});
}

init ();
