let pokeList = [];
let offset = 0;
let limit = 20;

async function init() {
    await loadPokemon();
}


async function loadPokemon() {
    showLoading();
    try {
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
    } catch (error) {
        document.getElementById("error").innerHTML = "Fehler beim Laden der Pokémon.";
    }
    hideLoading();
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
        <li>
            <h2>#${pokemon.id} ${pokemon.name}</h2>
            <img src="${image}" alt="${pokemon.name}" width="120">
            <div>${typesHTML}</div>
        </li>
    `;
}


function showLoading() {
    document.getElementById("loading").classList.remove("d-none");
    document.getElementById("loadMoreBtn").disabled = true;
}


function hideLoading() {
    document.getElementById("loading").classList.add("d-none");
    document.getElementById("loadMoreBtn").disabled = false;
}
