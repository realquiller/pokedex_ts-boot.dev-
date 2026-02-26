import { State } from "./state.js";

export async function commandCatch(state: State, ...args: string[]) {
  console.log(`Throwing a Pokeball at ${args[0]}...`);
  const user_power = 50;
  const pokemon = await state.pokeapi.fetchPokemon(args[0]);
  const attack = Math.random() * pokemon.base_experience;
  if (attack > user_power) {
    console.log(`${pokemon.name} was caught!`)
    state.pokedex[pokemon.name] = pokemon;
  }
  else {
    console.log(`${pokemon.name} escaped!`)
  }
  
  

};