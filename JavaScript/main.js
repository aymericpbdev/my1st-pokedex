// JavaScript/main.js

import { fetchPokemonList, fetchAllPokemonDetails } from "./api.js";
import { renderPokemonList, showLoading, showError } from "./ui.js";

const pokemonContainer = document.getElementById("pokemon-container");

async function init() {
    showLoading(pokemonContainer);

    try {
        const pokemonList = await fetchPokemonList(151);
        const pokemonDetails = await fetchAllPokemonDetails(pokemonList);
        renderPokemonList(pokemonContainer, pokemonDetails);
    } catch (error) {
        console.error("Erreur lors du chargement :", error);
        showError(pokemonContainer, "Unable to load Pokemons, please try again.");
    }
}

init();