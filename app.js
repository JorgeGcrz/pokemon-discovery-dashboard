const container =
    document.getElementById("app");

const searchInput =
    document.getElementById("search");

const modal =
    document.getElementById("modal");

const errorMessage =
    document.getElementById("error-message");



async function loadPokemon() {

    try {

        errorMessage.textContent = "";

        const response =
            await fetch(
                "https://pokeapi.co/api/v2/pokemon?limit=50"
            );

        if (!response.ok) {

            throw new Error(
                "Unable to load Pokémon."
            );
        }

        const data =
            await response.json();

        displayPokemon(data.results);

    }

    catch (error) {

        errorMessage.textContent =
            "Failed to connect to the API.";

        console.error(error);
    }

}



async function displayPokemon(pokemonList) {

    container.innerHTML = "";

    for (const pokemon of pokemonList) {

        try {

            const response =
                await fetch(pokemon.url);

            const data =
                await response.json();

            createCard(data);

        }

        catch (error) {

            console.error(error);
        }

    }

}



function createCard(pokemon) {

    const card =
        document.createElement("div");

    card.classList.add("card");



    const image =
        document.createElement("img");

    image.src =
        pokemon.sprites.front_default;



    const name =
        document.createElement("h3");

    name.textContent =
        pokemon.name;



    const number =
        document.createElement("p");

    number.textContent =
        `#${pokemon.id}`;



    const type =
        document.createElement("p");

    type.classList.add("type");

    type.textContent =
        `Type: ${pokemon.types[0].type.name}`;



    card.appendChild(image);
    card.appendChild(name);
    card.appendChild(number);
    card.appendChild(type);



    card.addEventListener(
        "click",
        () => openModal(pokemon)
    );



    container.appendChild(card);



    setTimeout(() => {

        card.classList.add("show");

    }, 100);

}



function openModal(pokemon) {

    modal.innerHTML = "";



    const modalContent =
        document.createElement("div");

    modalContent.classList.add(
        "modal-content"
    );



    const title =
        document.createElement("h2");

    title.textContent =
        pokemon.name;



    const image =
        document.createElement("img");

    image.src =
        pokemon.sprites.front_default;



    const height =
        document.createElement("p");

    height.textContent =
        `Height: ${pokemon.height}`;



    const weight =
        document.createElement("p");

    weight.textContent =
        `Weight: ${pokemon.weight}`;



    const abilities =
        document.createElement("p");

    abilities.textContent =
        "Abilities: " +
        pokemon.abilities
            .map(
                ability =>
                    ability.ability.name
            )
            .join(", ");



    const types =
        document.createElement("p");

    types.textContent =
        "Types: " +
        pokemon.types
            .map(
                type =>
                    type.type.name
            )
            .join(", ");



    const button =
        document.createElement("button");

    button.textContent =
        "Close";

    button.classList.add(
        "close-btn"
    );

    button.addEventListener(
        "click",
        closeModal
    );



    modalContent.appendChild(title);
    modalContent.appendChild(image);
    modalContent.appendChild(height);
    modalContent.appendChild(weight);
    modalContent.appendChild(abilities);
    modalContent.appendChild(types);
    modalContent.appendChild(button);



    modal.appendChild(
        modalContent
    );



    modal.classList.add(
        "active"
    );
}



function closeModal() {

    modal.classList.remove(
        "active"
    );
}



modal.addEventListener(
    "click",
    (event) => {

        if (
            event.target === modal
        ) {

            closeModal();
        }

    }
);



searchInput.addEventListener(
    "keyup",
    async () => {

        const name =
            searchInput.value
                .toLowerCase()
                .trim();



        if (name === "") {

            loadPokemon();

            return;
        }



        try {

            const response =
                await fetch(
                    `https://pokeapi.co/api/v2/pokemon/${name}`
                );

            if (!response.ok) {

                throw new Error();
            }



            const data =
                await response.json();



            container.innerHTML = "";

            createCard(data);

            errorMessage.textContent = "";

        }

        catch (error) {

            container.innerHTML = "";

            errorMessage.textContent =
                "Pokemon not found.";
        }

    }
);



loadPokemon();