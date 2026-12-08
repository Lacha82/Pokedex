// ---------- Kleine Pokemon-Karte ----------

function pokemonTemplate(pokemon, index) {
    let mainType = pokemon.types[0].type.name;

    return `
        <li>
            <button class="pokemon-card bg-${mainType}" data-id="card" aria-label="Show details of ${pokemon.name}" onclick="openDialog(${index})">
                ${cardHeaderTemplate(pokemon)}
                ${imageFrameTemplate(pokemon, "card-image")}
                ${cardInfoTemplate(pokemon)}
                <span class="types">${typesTemplate(pokemon.types)}</span>
            </button>
        </li>
    `;
}


function cardHeaderTemplate(pokemon) {
    let hp = pokemon.stats[0].base_stat;

    return `
        <span class="card-header">
            <span class="card-title">
                <span class="card-id">#${pokemon.id}</span>
                <span class="card-name">${pokemon.name}</span>
            </span>
            <span class="card-hp">HP ${hp}</span>
        </span>
    `;
}


function imageFrameTemplate(pokemon, dataId) {
    let image = pokemon.sprites.other["official-artwork"].front_default;

    return `
        <span class="card-image-frame">
            <img src="${image}" alt="${pokemon.name}" data-id="${dataId}">
        </span>
    `;
}


function cardInfoTemplate(pokemon) {
    let height = pokemon.height / 10;
    let weight = pokemon.weight / 10;

    return `<span class="card-info">HT ${height} m · WT ${weight} kg</span>`;
}


function typesTemplate(types) {
    return types.map(typeInfo => typeTemplate(typeInfo.type.name)).join("");
}


function typeTemplate(typeName) {
    return `<span class="type bg-${typeName}">${typeName}</span>`;
}


function notFoundTemplate() {
    return `<p class="not-found" data-id="not-found">No match found.</p>`;
}


// ---------- Grosse Ansicht (Dialog) ----------

function dialogTemplate(pokemon) {
    let mainType = pokemon.types[0].type.name;

    return `
        <div class="dialog-card bg-${mainType}" data-id="overlay-pokemon-name" onclick="stopBubbling(event)">
            ${closeButtonTemplate()}
            ${cardHeaderTemplate(pokemon)}
            ${imageFrameTemplate(pokemon, "dialog-image")}
            ${cardInfoTemplate(pokemon)}
            <div class="types">${typesTemplate(pokemon.types)}</div>
            <div class="chart-box"><canvas id="statsChart"></canvas></div>
            ${dialogNavigationTemplate()}
        </div>
    `;
}


function closeButtonTemplate() {
    return `
        <div class="dialog-top">
            <button class="close-button" data-id="close-dialog-button" aria-label="Close details" onclick="closeDialog()">✕</button>
        </div>
    `;
}


function dialogNavigationTemplate() {
    return `
        <div class="dialog-navigation">
            <button class="arrow-button" data-id="prev-button" aria-label="Show previous Pokémon" onclick="showPreviousPokemon()">‹</button>
            <span>${currentIndex + 1} / ${shownList.length}</span>
            <button class="arrow-button" data-id="next-button" aria-label="Show next Pokémon" onclick="showNextPokemon()">›</button>
        </div>
    `;
}
