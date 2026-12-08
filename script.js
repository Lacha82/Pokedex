let pokeList = [];
let offset = 0;
let limit = 20;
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
    let pokemonPromises = results.map(loadSinglePokemon);
    let newPokemon = await Promise.all(pokemonPromises);

    for (let i = 0; i < newPokemon.length; i++) {
        pokeList.push(newPokemon[i]);
    }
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
    document.getElementById("searchMessage").innerHTML = "";
    let listElement = document.getElementById("characterList");
    listElement.innerHTML = list.map(pokemon => pokemonTemplate(pokemon, pokeList.indexOf(pokemon))).join("");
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
    }
}


function searchPokemon() {
    let searchText = document.getElementById("searchInput").value.toLowerCase();
    let results = pokeList.filter(pokemon => pokemon.name.includes(searchText));

    if (results.length == 0) {
        showNotFound();
    } else {
        renderPokemonList(results);
    }

    document.getElementById("loadMoreButton").classList.add("d-none");
    isSearching = true;
}


function showNotFound() {
    document.getElementById("characterList").innerHTML = "";
    document.getElementById("searchMessage").innerHTML = notFoundTemplate();
}


function resetSearch() {
    if (isSearching) {
        isSearching = false;
        renderPokemon();
        document.getElementById("loadMoreButton").classList.remove("d-none");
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
    if (currentIndex >= pokeList.length) {
        currentIndex = 0;
    }
    renderDialog();
}


function showPreviousPokemon() {
    currentIndex--;
    if (currentIndex < 0) {
        currentIndex = pokeList.length - 1;
    }
    renderDialog();
}


function renderDialog() {
    let pokemon = pokeList[currentIndex];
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
