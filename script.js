// ── PROVIDED STARTER CODE — do not modify ──────────────────
async function fetchData() {
  try {
    const pokemonName = document.getElementById("pokemonName").value.toLowerCase();
    const response   = await fetch(`https://pokeapi.co/api/v2/pokemon/${pokemonName}`);

    if (!response.ok) {
      throw new Error("Could not fetch resource");
    }

    const data          = await response.json();
    const pokemonSprite = data.sprites.front_default;
    const imgElement    = document.getElementById("pokemonSprite");

    imgElement.src           = pokemonSprite;
    imgElement.style.display = "block";
  } catch (error) {
    console.error(error);
  }
}
// ── PROVIDED CODE END — do not modify ──────────────────

function handleSearch() {
    let pokemonName = document.getElementById("pokemonName").value;
    let pokemonSprite = document.getElementById("pokemonSprite");
    let errorMessage = document.getElementById("errorMessage");
    errorMessage.textContent = "";
    pokemonSprite.style.display = "none";
    if (pokemonName == "") {
        errorMessage.textContent = "Please enter a valid Pokémon name.";
        pokemonSprite.style.display = "none";
    } else if (!/^[a-zA-Z]+$/.test(pokemonName)) {
        errorMessage.textContent = "Please enter only letters.";
        pokemonSprite.style.display = "none";
    } else if (pokemonName.length > 30) {
        errorMessage.textContent = "Please enter a Pokémon name with 30 characters or fewer.";
        pokemonSprite.style.display = "none";
    } else {
        fetchData();
    }
}

document.getElementById("subButton").addEventListener("click", handleSearch);