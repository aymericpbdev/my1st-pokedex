// JavaScript/ui.js

export function createPokemonCard(pokemon) {
    const card = document.createElement("article");
    card.className = "pokemon-card";

    const number = formatPokemonNumber(pokemon.id);
    const types = pokemon.types.map(t => t.type.name);

    card.innerHTML = `
    <p class="pokemon-card_number">#${number}</p>
    <img class="pokemon-card_sprite" src="${pokemon.sprites.front_default}" alt="Sprite of ${pokemon.name}" loading="lazy">
    <h3 class="pokemon-card_name">${pokemon.name}</h3>
    <div class="pokemon-card_types">
        ${types.map(type => `<span class="pokemon-type pokemon-type--${type}">${type}</span>`).join("")}
    </div>
    `;

    return card;
}

export function renderPokemonList(container, pokemonList) {
    container.innerHTML = "";

    const fragment = document.createDocumentFragment();

    pokemonList.forEach(pokemon => {
        const card = createPokemonCard(pokemon);
        fragment.appendChild(card);
    });

    container.appendChild(fragment);
}

export function showLoading(container) {
    container.innerHTML = `<p class="loading">Pokemon loading...</p>`;
}

export function showError(container, message) {
    container.innerHTML = `<p class="error">${message}</p>`;
}

function formatPokemonNumber(id) {
    return id.toString().padStart(3, "0");
}