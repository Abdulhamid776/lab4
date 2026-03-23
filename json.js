/* =============================================
   STEP 2: Reference the HEADER and SECTION elements
   ============================================= */
const header  = document.querySelector('header');
const section = document.querySelector('section');

/* =============================================
   STEP 3a: Async populate() function
   ============================================= */
async function populate() {

    // STEP 4: JSON file URL
    const requestURL = './js/i-scream.json';

    // STEP 5: Create a Request object
    const request = new Request(requestURL);

    // STEP 6: Fetch returns a Response object
    const response = await fetch(request);

    // STEP 7: Convert Response to a JSON object
    const iScream = await response.json();

    // STEP 8: Log to console for inspection
    console.log(iScream);

    // STEP 9a: Build the header
    populateHeader(iScream);

    // STEP 10a: Build the flavor cards
    showTopFlavors(iScream);

    // BONUS: Populate footer with established year and HQ
    const estEl = document.getElementById('established');
    const hqEl  = document.getElementById('hq');
    if (estEl) estEl.textContent = iScream.established;
    if (hqEl)  hqEl.textContent  = iScream.headOffice;
}

// STEP 3b: Call populate()
populate();

/* =============================================
   STEP 9b: populateHeader() — builds H1 + tagline
   ============================================= */
function populateHeader(jsonObj) {
    // H1 — company name
    const headerH1 = document.createElement('h1');
    headerH1.textContent = jsonObj.companyName;
    header.appendChild(headerH1);

    // Tagline paragraph
    const tagline = document.createElement('p');
    tagline.classList.add('tagline');
    tagline.textContent = '🍦 The coldest flavours on the planet';
    header.appendChild(tagline);
}

/* =============================================
   STEP 10b: showTopFlavors() — builds flavor cards
   ============================================= */
function showTopFlavors(jsonObj) {

    // STEP 10c: Grab the topFlavors array
    const topFlavors = jsonObj.topFlavors;

    // Max calories in the dataset — used to scale the calorie bar
    const maxCalories = Math.max(...topFlavors.map(f => f.calories));

    // STEP 10d: Loop through each flavor
    for (let i = 0; i < topFlavors.length; i++) {

        const flavor = topFlavors[i];

        /* ---- Outer card ---- */
        const article = document.createElement('article');

        /* ---- Image wrapped in a circle bg ---- */
        const imgWrapper = document.createElement('div');
        imgWrapper.classList.add('img-wrapper');

        const image = document.createElement('img');
        image.setAttribute('src', './images/' + flavor.image);
        image.setAttribute('alt', flavor.name + ' ice cream illustration');
        imgWrapper.appendChild(image);

        /* ---- Flavor name ---- */
        const h2 = document.createElement('h2');
        h2.textContent = flavor.name;

        /* ---- Type badge  (STEP: accessing .type) ---- */
        const typeBadge = document.createElement('span');
        typeBadge.classList.add('type-badge');
        typeBadge.textContent = flavor.type;

        /* ---- Calorie row  (STEP: accessing .calories) ---- */
        const isHighCal = flavor.calories >= 400;
        const calPercent = Math.round((flavor.calories / maxCalories) * 100);

        const calorieRow = document.createElement('div');
        calorieRow.classList.add('calorie-row');

        // Label row: "Calories" on left, value + optional warning on right
        const calorieLabel = document.createElement('div');
        calorieLabel.classList.add('calorie-label');
        calorieLabel.innerHTML = `
            <span>Calories</span>
            <span>
                <span class="kcal">${flavor.calories} kcal</span>
                ${isHighCal ? '<span class="warning"> 🔥 High</span>' : ''}
            </span>
        `;

        // Animated progress bar
        const barTrack = document.createElement('div');
        barTrack.classList.add('calorie-bar-track');

        const barFill = document.createElement('div');
        barFill.classList.add('calorie-bar-fill');
        if (isHighCal) barFill.classList.add('high');

        barTrack.appendChild(barFill);
        calorieRow.appendChild(calorieLabel);
        calorieRow.appendChild(barTrack);

        // Animate bar fill after a short delay (so CSS transition fires)
        setTimeout(() => {
            barFill.style.width = calPercent + '%';
        }, 200 + i * 120);

        /* ---- Ingredients label ---- */
        const ingredientsLabel = document.createElement('p');
        ingredientsLabel.classList.add('ingredients-label');
        ingredientsLabel.textContent = 'Ingredients';

        /* ---- Ingredients list (STEP 10g) ---- */
        const ul = document.createElement('ul');
        const ingredients = flavor.ingredients;

        for (let j = 0; j < ingredients.length; j++) {
            const listItem = document.createElement('li');
            listItem.textContent = ingredients[j];
            ul.appendChild(listItem);
        }

        /* ---- STEP 10h: Append everything to the article ---- */
        article.appendChild(imgWrapper);
        article.appendChild(h2);
        article.appendChild(typeBadge);
        article.appendChild(calorieRow);
        article.appendChild(ingredientsLabel);
        article.appendChild(ul);

        /* ---- STEP 10i: Append article to section ---- */
        section.appendChild(article);
    }
}

// This page inspired by and adapted from:
// https://developer.mozilla.org/en-US/docs/Learn/JavaScript/Objects/JSON
// Ice cream illustrations: https://openclipart.org/detail/285225/ice-cream-cones
