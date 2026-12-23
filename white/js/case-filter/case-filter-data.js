// Case studies listing: which cards match the industry filter and how many of them to show.
// Pure data: never touches the page.

/* Global and state variables */

export const PAGE_SIZE = 6;
export const ALL_INDUSTRIES = "all";


/* Helpers */

// Picks the cards that match the filter, then the first `shownCount` of those.
// `cardIndustries` holds each card's industry, in page order.
export function selectVisibleCards (cardIndustries ,
                                    activeIndustry ,
                                    shownCount) {
	const matchingIndexes = [];

	cardIndustries.forEach ((industry , index) => {
		if (activeIndustry === ALL_INDUSTRIES || industry === activeIndustry) {
			matchingIndexes.push (index);
		}
	});

	const visibleIndexes = matchingIndexes.slice (0 , shownCount);

	return {
		visibleIndexes ,
		matchCount: matchingIndexes.length ,
		hasMore: visibleIndexes.length < matchingIndexes.length
	};
}


export function describeCount (visibleCount , matchCount) {
	if (matchCount === 0) return "";

	return `Showing ${visibleCount} of ${matchCount}`;
}
