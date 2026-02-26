import { Cache } from "./pokecache.js";

export class PokeAPI {
  private static readonly baseURL = "https://pokeapi.co/api/v2";
  #cache: Cache;

  constructor(interval: number) {
    this.#cache = new Cache(interval);
  }

  async fetchLocations(pageURL?: string | null): Promise<ShallowLocations> {
    
    const locationsURL = pageURL ? pageURL : `${PokeAPI.baseURL}/location-area`;
    const cached = this.#cache.get<ShallowLocations>(locationsURL);

    if (cached) {
      return cached.val;
    }
    
    
    try {
      const response = await fetch(locationsURL, {
        method: "GET",
      })

      if (!response.ok) {
        throw new Error(`Response status: ${response.status}`);
      }

      const result = await response.json();

      this.#cache.add(locationsURL, result);

      return result;

    } catch (error: unknown) {
        if (error instanceof Error) {
          throw error;
        }
        throw new Error("Unknown error occurred");
      }
  }

  async fetchLocation(locationName: string): Promise<Location> {
    const locationsURL = `${PokeAPI.baseURL}/location-area/${locationName}`;
    const cached = this.#cache.get<Location>(locationsURL);
    if (cached) {
      return cached.val;
    }
    try {
      const response = await fetch(locationsURL, {
      method: "GET",
      })

      if (!response.ok) {
        throw new Error(`Response status ${response.status}`)
      }

      const result = await response.json();
      this.#cache.add(locationsURL, result);
      return result;

    } catch (error: unknown) {
        if (error instanceof Error) {
          throw error;
        }
        throw new Error("Unknown error occurred");
      }
      
  }

  async fetchPokemon(pokemonName: string): Promise<Pokemon> {
    const pokemonURL = `${PokeAPI.baseURL}/pokemon/${pokemonName}`;
    const cached = this.#cache.get<Pokemon>(pokemonName);
    if (cached) {
      return cached.val;
    }
    try {
      const response = await fetch(pokemonURL, {
      method: "GET",
      })

      if (!response.ok) {
        throw new Error(`Response status ${response.status}`)
      }

      const result = await response.json();
      this.#cache.add(pokemonURL, result);
      return result;

    } catch (error: unknown) {
        if (error instanceof Error) {
          throw error;
        }
        throw new Error("Unknown error occurred");
      }
      
  }
}

export type ShallowLocations = {
  count: number,
  next: string | null,
  previous: string | null,
  results: Location[];
};

export type Location = {
  name: string,
  url: string
  pokemon_encounters: {
    name: string,
    url: string
  }[]
};

export type Pokemon = {
  name: string;
  base_experience: number;
  height: number;
  weight: number;
  stats: {
    base_stat: number;
    stat: {
      name: string;
      url: string
    }
  }[]
  types: {
    type: {
      name: string;
      url: string;
    }
  }[]
  location_area_encounters: string;
}

