export function generateStarRating(rating, element) {
    const rateStar = document.querySelector(`.star-rating`);
    if (!rateStar) {
        console.error('Could not find element with class "rate-star"');
        return;
    }

    // Clear existing content
    rateStar.innerHTML = '';

    const filledStar = `<svg xmlns="http://www.w3.org/2000/svg" width="22.924" height="21.899" viewBox="0 0 22.924 21.899">
        <path d="M236,858l3.1,6.728,7.358.873-5.44,5.031,1.444,7.267L236,874.28l-6.466,3.619,1.444-7.267-5.44-5.031,7.359-.873Z" transform="translate(-224.538 -857)" fill="#ffc800" stroke="#ffc800" stroke-linejoin="round" stroke-width="2"/>
    </svg>`;

    const emptyStar = `<svg xmlns="http://www.w3.org/2000/svg" width="22.924" height="21.899" viewBox="0 0 22.924 21.899">
        <path d="M236,858l3.1,6.728,7.358.873-5.44,5.031,1.444,7.267L236,874.28l-6.466,3.619,1.444-7.267-5.44-5.031,7.359-.873Z" transform="translate(-224.538 -857)" fill="none" stroke="#ffc800" stroke-linejoin="round" stroke-width="2"/>
    </svg>`;

    const partialStar = (partialFill) => `
        <svg xmlns="http://www.w3.org/2000/svg" width="22.924" height="21.899" viewBox="0 0 22.924 21.899">
            <defs>
                <linearGradient id="partialFill">
                    <stop offset="${partialFill}%" stop-color="#ffc800"/>
                    <stop offset="${partialFill}%" stop-color="transparent" stop-opacity="0"/>
                </linearGradient>
            </defs>
            <path d="M236,858l3.1,6.728,7.358.873-5.44,5.031,1.444,7.267L236,874.28l-6.466,3.619,1.444-7.267-5.44-5.031,7.359-.873Z" transform="translate(-224.538 -857)" fill="url(#partialFill)" stroke="#ffc800" stroke-linejoin="round" stroke-width="2"/>
        </svg>
    `;

    // Add full stars
    for (let i = 0; i < Math.floor(rating); i++) {
        const starElement = document.createElement('span');
        starElement.innerHTML = filledStar;
        rateStar.appendChild(starElement);
    }

    // Add partial star if needed
    if (rating % 1 !== 0) {
        const partialFill = (rating % 1) * 100;
        const partialStarElement = document.createElement('span');
        partialStarElement.innerHTML = partialStar(partialFill);
        rateStar.appendChild(partialStarElement);
    }

    // Add empty stars to fill up to 5 stars
    const totalStars = 5;
    const remainingStars = totalStars - Math.ceil(rating);
    for (let i = 0; i < remainingStars; i++) {
        const starElement = document.createElement('span');
        starElement.innerHTML = emptyStar;
        rateStar.appendChild(starElement);
    }
}

export 
// Function to generate stars based on the rating
function generateMultipleStarRating(rating) {
    const rateStar = document.querySelector('.rate-star');
    if (!rateStar) {
        console.error('Could not find element with class "rate-star"');
        return;
    }

    // Clear existing content
    rateStar.innerHTML = '';

    const filledStar = `<svg xmlns="http://www.w3.org/2000/svg" width="22.924" height="21.899" viewBox="0 0 22.924 21.899">
        <path id="Path_8958" data-name="Path 8958" d="M236,858l3.1,6.728,7.358.873-5.44,5.031,1.444,7.267L236,874.28l-6.466,3.619,1.444-7.267-5.44-5.031,7.359-.873Z" transform="translate(-224.538 -857)" fill="#ffc800" stroke="#ffc800" stroke-linejoin="round" stroke-width="2"/>
    </svg>`;

    // Add full stars
    for (let i = 0; i < Math.floor(rating); i++) {
        const starElement = document.createElement('span');
        starElement.innerHTML = filledStar;
        rateStar.appendChild(starElement);
    }

    // Handle partial stars
    if (rating % 1 !== 0) {
        const partialStarElement = document.createElement('span');
        const partialFill = (rating % 1) * 100;
        partialStarElement.innerHTML = `
            <svg xmlns="http://www.w3.org/2000/svg" width="22.924" height="21.899" viewBox="0 0 22.924 21.899">
                <defs>
                    <linearGradient id="partialFill">
                        <stop offset="${partialFill}%" stop-color="#ffc800"/>
                        <stop offset="${partialFill}%" stop-color="transparent" stop-opacity="0"/>
                    </linearGradient>
                </defs>
                <path id="Path_8958" data-name="Path 8958" d="M236,858l3.1,6.728,7.358.873-5.44,5.031,1.444,7.267L236,874.28l-6.466,3.619,1.444-7.267-5.44-5.031,7.359-.873Z" transform="translate(-224.538 -857)" fill="url(#partialFill)" stroke="#ffc800" stroke-linejoin="round" stroke-width="2"/>
            </svg>
        `;
        rateStar.appendChild(partialStarElement);
    }

    // Fill the rest with empty stars
    const emptyStarCount = 5 - Math.ceil(rating);
    const emptyStar = `<svg xmlns="http://www.w3.org/2000/svg" width="23.424" height="22.399" viewBox="0 0 23.424 22.399">
        <path id="Path_10635" data-name="Path 10635" d="M236,858l3.1,6.728,7.358.873-5.44,5.031,1.444,7.267L236,874.28l-6.466,3.619,1.444-7.267-5.44-5.031,7.359-.873Z" transform="translate(-224.288 -856.75)" fill="none" stroke="#ffc800" stroke-linejoin="round" stroke-width="1.5"/>
    </svg>`;

    for (let i = 0; i < emptyStarCount; i++) {
        const starElement = document.createElement('span');
        starElement.innerHTML = emptyStar;
        rateStar.appendChild(starElement);
    }
}
