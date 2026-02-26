import { State } from "./state.js";

export async function commandInspect(state: State, ...args: string[]) {
  const pokemon = state.pokedex[args[0]];
  
  if (pokemon) {
    const stats = pokemon.stats;
    const types = pokemon.types;

    console.log(`Name: ${pokemon.name}`);
    console.log(`Height: ${pokemon.height}`);
    console.log(`Weight: ${pokemon.weight}`);
    console.log(`Stats:`);
    for (const element of stats) {
      console.log(`\t -${element.stat.name}: ${element.base_stat}`);
    }
    console.log(`Types:`);
    for (const element of types) {
      console.log(`\t -${element.type.name}`);
    }
  }
  else {
    console.log(`you have not caught ${args[0]}`)
  }
};