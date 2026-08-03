export interface PokemonGeneration {
    name_region: string;
    generation: string;
    pokemon_species: Pokemon[];
    types: typePokemon[];
}

export interface Pokemon {
    id: number;
    name: string,
    pokemon_img: string
};

interface typePokemon {
    name: string;
};


export interface PokemonGenerationResponse {
    abilities:       any[];
    id:              number;
    main_region:     ResourceApiPokemonResponse;
    moves:           ResourceApiPokemonResponse[];
    name:            string;
    names:           Name[];
    pokemon_species: ResourceApiPokemonResponse[];
    types:           ResourceApiPokemonResponse[];
    version_groups:  ResourceApiPokemonResponse[];
}



interface ResourceApiPokemonResponse {
    name: string;
    url:  string;
}

interface Name {
    language: ResourceApiPokemonResponse;
    name:     string;
}