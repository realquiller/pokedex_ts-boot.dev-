export function cleanInput(input: string): string[] {
  return input.toLocaleLowerCase().split(" ").filter(Boolean);
}