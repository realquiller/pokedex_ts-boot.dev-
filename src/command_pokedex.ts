import { State } from "./state.js";

export async function commandPokedex(state: State) {
  if (Object.keys(state.pokedex).length > 0) {
    const pokedex = state.pokedex;
    console.log(`Your Pokedex:`);
    for (const key in pokedex) {
      console.log(`\t- ${pokedex[key].name}`);
    }
  } else {
    console.log("You have no pokemons in Pokedex");
  }
};