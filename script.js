document.addEventListener("DOMContentLoaded", () => {
  const pokemonList = document.getElementById("pokemonList");
  const modal = document.getElementById("modal");
  const modalDetails = document.getElementById("modalDetails");
  const closeModal = document.getElementById("closeModal");

  const fetchPokemon = async (id) => {
    const response = await fetch(`https://pokeapi.co/api/v2/pokemon/${id}`);
    return response.json();
  };

  const loadPokemons = async () => {
    for (let i = 1; i <= 12; i++) {
      const pokemon = await fetchPokemon(i);

      const li = document.createElement("li");
      li.classList.add("pokemon-card");

      li.innerHTML = `
        <h2>${pokemon.name}</h2>
        <img src="${pokemon.sprites.other["dream_world"].front_default}" alt="${pokemon.name}">
      `;

      li.addEventListener("click", () => openModal(pokemon));

      pokemonList.appendChild(li);
    }
  };

  function openModal(pokemon) {
    modalDetails.innerHTML = `
      <h2>#${pokemon.id} - ${pokemon.name}</h2>
      <img src="${pokemon.sprites.other["dream_world"].front_default}">
      <p><strong>Tipo:</strong> ${pokemon.types.map((t) => t.type.name).join(", ")}</p>
      <p><strong>Altura:</strong> ${pokemon.height / 10} m</p>
      <p><strong>Peso:</strong> ${pokemon.weight / 10} kg</p>
    `;

    modal.classList.remove("hidden");
  }

  closeModal.addEventListener("click", () => {
    modal.classList.add("hidden");
  });

  modal.addEventListener("click", (e) => {
    if (e.target === modal) {
      modal.classList.add("hidden");
    }
  });

  loadPokemons();
});
