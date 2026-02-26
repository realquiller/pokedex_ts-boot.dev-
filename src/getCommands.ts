import { commandExit } from "./command_exit.js";
import { commandHelp } from "./command_help.js";
import { commandMap } from "./command_map.js";
import { commandMapb } from "./command_mapb.js";
import { commandExplore } from "./command_explore.js";
import { commandCatch } from "./command_catch.js";
import { commandInspect } from "./command_inspect.js";
import { commandPokedex } from "./command_pokedex.js";
import { CLICommand } from "./state.js";

export function getCommands(): Record<string, CLICommand> {
  return {
    exit: {
      name: "exit",
      description: "Exits the pokedex",
      callback: commandExit,
    },
    help: {
        name: "help",
        description: "prints a help message describing how to use the REPL",
        callback: commandHelp,
    },
    map: {
        name: "map",
        description: "displays the names of the next 20 location areas in the Pokemon world",
        callback: commandMap,
    },
    mapb: {
        name: "mapb",
        description: "displays the names of the previous 20 location areas in the Pokemon world",
        callback: commandMapb,
    },
    explore: {
        name: "explore",
        description: "displays a list of all the Pokémon in a given area",
        callback: commandExplore,
    },
    catch: {
        name: "explore",
        description: "catches a pokemon",
        callback: commandCatch,
    },
    inspect: {
        name: "inspect",
        description: "inspects a pokemon by giving a name of the pokemon",
        callback: commandInspect,
    },
    pokedex: {
        name: "pokedex",
        description: "shows a list of pokemons saved in pokedex",
        callback: commandPokedex,
    },
  };
}