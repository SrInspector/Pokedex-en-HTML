document.addEventListener('DOMContentLoaded', () => {
    const searchBtn = document.getElementById('searchBtn');
    const pokemonInput = document.getElementById('pokemonInput');
    const pokemonCard = document.getElementById('pokemonCard');
    const errorMsg = document.getElementById('errorMensaje');
    const loading = document.getElementById('loading');
    const pokeName = document.getElementById('pokeName');
    const pokeId = document.getElementById('pokeId');
    const pokeImage = document.getElementById('pokeImage');
    const pokeTypes = document.getElementById('pokeTypes');
    const pokeWeight = document.getElementById('pokePeso');
    const pokeHeight = document.getElementById('pokeAltura');

    const searchPokemon = async () => {
        let query = pokemonInput.value.trim().toLowerCase();
        
        if (!query) return;

        pokemonCard.classList.add('hidden');
        errorMensaje.classList.add('hidden');
        loading.classList.remove('hidden');

        try {
            const response = await fetch(`https://pokeapi.co/api/v2/pokemon/${query}`);
            
            if (!response.ok) {
                throw new Error('Pokémon no encontrado');
            }

            const data = await response.json();
            
            displayPokemon(data);

        } catch (error) {
            loading.classList.add('hidden');
            errorMensaje.classList.remove('hidden');
            console.error('Error fetching Pokemon:', error);
        }
    };

    const displayPokemon = (data) => {
        pokeName.textContent = data.name;
        pokeId.textContent = `#${data.id.toString().padStart(3, '0')}`;
        
        let imageUrl = '';
        if (data.sprites.other && data.sprites.other['official-artwork'] && data.sprites.other['official-artwork'].front_default) {
            imageUrl = data.sprites.other['official-artwork'].front_default;
        } else if (data.sprites.front_default) {
            imageUrl = data.sprites.front_default;
        }
        
        pokeImage.src = imageUrl;
        pokeImage.alt = `Sprite de ${data.name}`;

        pokePeso.textContent = `${(data.weight / 10).toFixed(1)} kg`;
        pokeAltura.textContent = `${(data.height / 10).toFixed(1)} m`;

        pokeTypes.innerHTML = '';
        data.types.forEach(typeInfo => {
            const typeName = typeInfo.type.name;
            const span = document.createElement('span');
            span.textContent = typeName;
            span.classList.add('type-pill', `type-${typeName}`);
            pokeTypes.appendChild(span);
        });

        loading.classList.add('hidden');
        pokemonCard.classList.remove('hidden');
    };

    searchBtn.addEventListener('click', searchPokemon);
    
    pokemonInput.addEventListener('keypress', (e) => {
        if (e.key === 'Enter') {
            searchPokemon();
        }
    });
});
