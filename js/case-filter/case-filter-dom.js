// Case studies listing: industry filter chips and "Show more".
// Without JavaScript every card shows and the filter bar stays hidden.
// Not loaded on any page right now: the listing has two studies and no filter bar.

/* Imports */

import { PAGE_SIZE , ALL_INDUSTRIES , selectVisibleCards , describeCount } from "./case-filter-data.js";


/* Global and state variables */

let ACTIVE_INDUSTRY = ALL_INDUSTRIES;
let SHOWN_COUNT = PAGE_SIZE;


/* DOM elements */

const caseFilter = document.querySelector ("[data-case-filter]");
const caseGrid = document.querySelector ("[data-case-grid]");
const caseCount = document.querySelector ("[data-case-count]");
const caseMore = document.querySelector ("[data-case-more]");
const caseEmpty = document.querySelector ("[data-case-empty]");


/* Helpers */

function render (caseCards) {
	const cardIndustries = caseCards.map ((card) => card.dataset.industry);
	const selection = selectVisibleCards (cardIndustries , ACTIVE_INDUSTRY , SHOWN_COUNT);

	caseCards.forEach ((card , index) => {
		card.hidden = !selection.visibleIndexes.includes (index);
	});

	caseCount.textContent = describeCount (selection.visibleIndexes.length , selection.matchCount);
	caseMore.hidden = !selection.hasMore;
	caseEmpty.hidden = selection.matchCount > 0;
}


/* Event handlers */

function handleFilterClick (clickedButton , filterButtons , caseCards) {
	ACTIVE_INDUSTRY = clickedButton.dataset.filter;
	SHOWN_COUNT = PAGE_SIZE;

	filterButtons.forEach ((button) => {
		button.setAttribute ("aria-pressed" , String (button === clickedButton));
	});

	render (caseCards);
}


function handleMoreClick (caseCards) {
	SHOWN_COUNT += PAGE_SIZE;
	render (caseCards);
}


/* Init */

function init () {
	if (!caseFilter || !caseGrid) return;

	const filterButtons = Array.from (caseFilter.querySelectorAll ("[data-filter]"));
	const caseCards = Array.from (caseGrid.children);

	filterButtons.forEach ((button) => {
		button.addEventListener ("click" , () => handleFilterClick (button , filterButtons , caseCards));
	});

	caseMore.addEventListener ("click" , () => handleMoreClick (caseCards));

	caseFilter.hidden = false;
	render (caseCards);
}

init ();
