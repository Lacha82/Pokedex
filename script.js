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

    let typesHTML = "";
    for (let i = 0; i < pokemon.types.length; i++) {
        let typeName = pokemon.types[i].type.name;
        typesHTML += `<span class="type ${typeName}">${typeName}</span>`;
    }

    return `
        <li class="pokemon-card bg-${pokemon.types[0].type.name}">
            <h2>#${pokemon.id} ${pokemon.name}</h2>
            <img src="${image}" alt="${pokemon.name}" width="120">
            <div class="types">${typesHTML}</div>
        </li>
    `;
}
