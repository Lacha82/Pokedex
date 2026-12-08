let pokeList = [];
let offset = 0;
let limit = 20;

async function init() {
    await loadPokemon();
}


async function loadPokemon() {
    let url = "https://pokeapi.co/api/v2/pokemon?limit=" + limit + "&offset=" + offset;
    let response = await fetch(url);
    let data = await response.json();

    for (let i = 0; i < data.results.length; i++) {
        let pokemonResponse = await fetch(data.results[i].url);
        let pokemon = await pokemonResponse.json();
        pokeList.push(pokemon);
    }

    offset = offset + limit;
    renderPokemon();
    console.log(pokeList);
}


function renderPokemon() {
    let listElement = document.getElementById("characterList");
    listElement.innerHTML = "";

    for (let i = 0; i < pokeList.length; i++) {
        listElement.innerHTML += pokemonTemplate(pokeList[i]);
    }
}


function pokemonTemplate(pokemon) {
    let image = pokemon.sprites.other["official-artwork"].front_default;
    let mainType = pokemon.types[0].type.name;

    return `
        <li class="pokemon-card bg-${mainType}">
            ${cardHeaderTemplate(pokemon)}
            <div class="card-image-frame">
                <img src="${image}" alt="${pokemon.name}">
            </div>
            ${cardInfoTemplate(pokemon)}
            <div class="types">${typesTemplate(pokemon.types)}</div>
        </li>
    `;
}


function cardHeaderTemplate(pokemon) {
    let hp = pokemon.stats[0].base_stat;

    return `
        <div class="card-header">
            <h2>${pokemon.name}</h2>
            <span class="card-hp">HP ${hp}</span>
        </div>
    `;
}


function cardInfoTemplate(pokemon) {
    let number = String(pokemon.id).padStart(4, "0");
    let height = pokemon.height / 10;
    let weight = pokemon.weight / 10;

    return `<p class="card-info">No. ${number} · HT ${height} m · WT ${weight} kg</p>`;
}


function typesTemplate(types) {
    let typesHTML = "";

    for (let i = 0; i < types.length; i++) {
        let typeName = types[i].type.name;
        typesHTML += `<span class="type bg-${typeName}">${typeName}</span>`;
    }

    return typesHTML;
}
