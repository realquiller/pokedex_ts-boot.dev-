// repl.js actually refers to repl.ts
import { cleanInput } from "./repl.js"
import { initState } from "./state.js";

const state = initState();

function main() {
  state.rl.prompt();
  state.rl.on('line', async (input: string) => {
    const cleanedInput: string[] = cleanInput(input);
    if (cleanedInput.length === 0) {
      state.rl.prompt();
    }
    else {
      try {
        const cmd = state.commands[cleanedInput[0]];
        const args = cleanedInput.slice(1);
        if (cmd) {
          await cmd.callback(state, ...args);
        } else {
          console.log("Unknown command");
        }
      } catch (e) {
        if (e instanceof Error) {
          console.log("something went wrong lol");
    }
      } finally {
        state.rl.prompt();
      }
      
    }
  });
  
}

main();