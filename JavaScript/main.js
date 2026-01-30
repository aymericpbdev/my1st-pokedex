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
        console.error("Error during the loading:", error);
        showError(pokemonContainer, "Unable to load Pokemons, please try again.");
    }
}

init();

// Belyamine 

document.addEventListener('DOMContentLoaded', function() {
 console.log('La page est prête');
 init();
 let indexActuel = 0;
 let cartesPokemon = [];
 setTimeout(function(){
    cartesPokemon = document.querySelectorAll('.pokemon-card');
    console.log('Cartes Pokémon trouvées :', cartesPokemon.length);
}, 3000);
 const boutonsDpad = document.querySelectorAll('.dpad-button');
 console.log('Boutons trouvé :', boutonsDpad);
 boutonsDpad.forEach(function(bouton) {
        bouton.addEventListener('click', function(){
        const direction = bouton.dataset.direction;
        console.log('direction cliqué :', direction);
        console.log('index actuel :', indexActuel);
        let nouvelIndex = indexActuel; 
        if (direction === 'high') {
            nouvelIndex = indexActuel - 3;
        } else if (direction === 'down') {
            nouvelIndex = indexActuel + 3;
        } else if (direction === 'left') {
            nouvelIndex = indexActuel - 1;
        } else if (direction === 'right') {
            nouvelIndex = indexActuel + 1;
        }
        console.log('Nouvel index :', nouvelIndex);
        if (nouvelIndex >= 0 && nouvelIndex < cartesPokemon.length){
            indexActuel = nouvelIndex;
            cartesPokemon.forEach(carte => carte.classList.remove('selected'))
            cartesPokemon[indexActuel].classList.add('selected');
            cartesPokemon[indexActuel].scrollIntoView({behavior: 'smooth', block: 'nearest'});
        }
        });
    });
});

// fin 