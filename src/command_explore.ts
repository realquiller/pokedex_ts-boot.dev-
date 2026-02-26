import { State } from "./state.js";

export async function commandExplore(state: State, ...args: string[]) {
  console.log(`Exploring ${args[0]}...`);
  const location = await state.pokeapi.fetchLocation(args[0]);
  if (location) {
    console.log("Found Pokemon:")
    for (const pokemon_encounter of location.pokemon_encounters) {
      console.log(`- ${pokemon_encounter.name}`);
    }
  }
  

};