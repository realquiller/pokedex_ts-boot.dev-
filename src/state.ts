import {createInterface, type Interface } from "readline";
import { getCommands } from "./getCommands.js";
import { PokeAPI, Pokemon } from "./pokeApi.js";

export type CLICommand = {
  name: string;
  description: string;
  callback: (state: State, ...args: string[]) => Promise<void>;
};

export type State = {
  rl: Interface,
  commands: Record<string, CLICommand>,
  pokeapi: PokeAPI;
  pokedex: Record<string, Pokemon>;
  nextLocationsURL: string | null;
  prevLocationsURL: string | null;
};



export function initState(): State {
  const rl = createInterface({
  input: process.stdin,
  output: process.stdout,
  prompt: 'Pokedex > ',
  });

  const pokeapi = new PokeAPI(5000);

  const commands = getCommands();

  return {rl, commands, pokeapi, nextLocationsURL: null, prevLocationsURL: null, pokedex: {}};
}