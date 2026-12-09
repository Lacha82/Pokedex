let pokeList = [];
let pokemonCache = [];
let allPokemonNames = [];
let shownList = [];
let offset = 0;
let limit = 20;
let maxPokemon = 1025;
let currentIndex = 0;
let statsChart;
let isSearching = false;

let statLabels = ["HP", "Attack", "Defense", "Sp. Atk", "Sp. Def", "Speed"];
let chartBackgroundColors = [
    "rgba(255, 99, 132, 0.2)", "rgba(255, 159, 64, 0.2)", "rgba(255, 205, 86, 0.2)",
    "rgba(75, 192, 192, 0.2)", "rgba(54, 162, 235, 0.2)", "rgba(153, 102, 255, 0.2)"
];
let chartBorderColors = [
    "rgb(255, 99, 132)", "rgb(255, 159, 64)", "rgb(255, 205, 86)",
    "rgb(75, 192, 192)", "rgb(54, 162, 235)", "rgb(153, 102, 255)"
];


async function init() {
    await loadPokemon();
}


// ---------- Pokemon laden ----------

async function loadPokemon() {
    showLoading();

    try {
        let url = "https://pokeapi.co/api/v2/pokemon?limit=" + limit + "&offset=" + offset;
        let response = await fetch(url);
        let data = await response.json();
        await loadPokemonDetails(data.results);
        offset = offset + limit;
        renderPokemon();
    } catch (error) {
        console.error("Could not load Pokémon:", error);
    }

    hideLoading();
}


async function loadPokemonDetails(results) {
    let pokemonPromises = results.map(getPokemonDetails);
    let newPokemon = await Promise.all(pokemonPromises);

    for (let i = 0; i < newPokemon.length; i++) {
        pokeList.push(newPokemon[i]);
    }
}


async function getPokemonDetails(singleData) {
    let cachedPokemon = pokemonCache.filter(pokemon => pokemon.name == singleData.name);

    if (cachedPokemon.length > 0) {
        return cachedPokemon[0];
    }

    let pokemon = await loadSinglePokemon(singleData);
    pokemonCache.push(pokemon);
    return pokemon;
}


async function loadSinglePokemon(singleData) {
    let response = await fetch(singleData.url);
    return await response.json();
}


function showLoading() {
    document.getElementById("loadingScreen").classList.remove("d-none");
    document.getElementById("loadMoreButton").disabled = true;
}


function hideLoading() {
    document.getElementById("loadingScreen").classList.add("d-none");
    document.getElementById("loadMoreButton").disabled = false;
}


function renderPokemon() {
    renderPokemonList(pokeList);
}


function renderPokemonList(list) {
    shownList = list;
    document.getElementById("searchMessage").innerHTML = "";
    let listElement = document.getElementById("characterList");
    listElement.innerHTML = list.map((pokemon, index) => pokemonTemplate(pokemon, index)).join("");
}


// ---------- Suche ----------

function checkSearchInput() {
    let searchText = document.getElementById("searchInput").value;
    let searchButton = document.getElementById("searchButton");

    if (searchText.length < 3) {
        searchButton.disabled = true;
        resetSearch();
    } else {
        searchButton.disabled = false;
        searchPokemon();
    }
}


async function searchPokemon() {
    let searchText = document.getElementById("searchInput").value.toLowerCase();
    showLoading();

    try {
        await loadAllPokemonNames();
        let matches = allPokemonNames.filter(entry => entry.name.includes(searchText));
        let results = await Promise.all(matches.map(getPokemonDetails));
        if (searchText == document.getElementById("searchInput").value.toLowerCase()) {
            showSearchResults(results);
        }
    } catch (error) {
        console.error("Search failed:", error);
    }

    hideLoading();
}


async function loadAllPokemonNames() {
    if (allPokemonNames.length == 0) {
        let url = "https://pokeapi.co/api/v2/pokemon?limit=" + maxPokemon + "&offset=0";
        let response = await fetch(url);
        let data = await response.json();
        allPokemonNames = data.results;
    }
}


function showSearchResults(results) {
    if (results.length == 0) {
        showNotFound();
    } else {
        renderPokemonList(results);
    }

    document.getElementById("loadMoreButton").classList.add("d-none");
    document.getElementById("clearSearchButton").classList.remove("d-none");
    isSearching = true;
}


function showNotFound() {
    document.getElementById("characterList").innerHTML = "";
    document.getElementById("searchMessage").innerHTML = notFoundTemplate();
}


function clearSearch() {
    document.getElementById("searchInput").value = "";
    document.getElementById("searchButton").disabled = true;
    resetSearch();
}


function resetSearch() {
    if (isSearching) {
        isSearching = false;
        renderPokemon();
        document.getElementById("loadMoreButton").classList.remove("d-none");
        document.getElementById("clearSearchButton").classList.add("d-none");
    }
}


// ---------- Grosse Ansicht (Dialog) ----------

function openDialog(index) {
    currentIndex = index;
    document.getElementById("pokemonDialog").showModal();
    renderDialog();
    document.body.classList.add("no-scroll");
}


function closeDialog() {
    document.getElementById("pokemonDialog").close();
}


function enableScrolling() {
    document.body.classList.remove("no-scroll");
}


function stopBubbling(event) {
    event.stopPropagation();
}


function showNextPokemon() {
    currentIndex++;
    if (currentIndex >= shownList.length) {
        currentIndex = 0;
    }
    renderDialog();
}


function showPreviousPokemon() {
    currentIndex--;
    if (currentIndex < 0) {
        currentIndex = shownList.length - 1;
    }
    renderDialog();
}


function renderDialog() {
    let pokemon = shownList[currentIndex];
    document.getElementById("dialogContent").innerHTML = dialogTemplate(pokemon);
    renderChart(pokemon);
}


// ---------- Stats-Diagramm (Chart.js) ----------

function renderChart(pokemon) {
    if (statsChart) {
        statsChart.destroy();
    }

    let canvas = document.getElementById("statsChart");
    statsChart = new Chart(canvas, chartConfig(pokemon));
}


function chartConfig(pokemon) {
    return {
        type: "bar",
        data: {
            labels: statLabels,
            datasets: [{
                label: "Base stats",
                data: pokemon.stats.map(stat => stat.base_stat),
                borderWidth: 1,
                backgroundColor: chartBackgroundColors,
                borderColor: chartBorderColors
            }]
        },
        options: { scales: { y: { beginAtZero: true, max: 255 } } }
    };
}
