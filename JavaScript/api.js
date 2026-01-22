// Javascript/api.js

const API_BASE_URL = "https://pokeapi.co/api/v2";

export async function fetchPokemonList(limit = 151) {
    const response = await fetch(`${API_BASE_URL}/pokemon?limit=${limit}`);

    if (!response.ok) {
        throw new Error(`Erreur HTTP : ${response.status}`);
    }

    const data = await response.json();
    return data.results;
}

export async function fetchPokemonDetails(url) {
    const response = await fetch(url);

    if(!response.ok) {
        throw new Error(`Erreur HTTP : ${response.status}`);
    }

    return response.json();
}

export async function fetchAllPokemonDetails(pokemonList) {
    const detailsPromises = pokemonList.map(pokemon =>
        fetchPokemonDetails(pokemon.url));
        return Promise.all(detailsPromises);
}