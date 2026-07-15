import type { State } from "./state.js";

export async function commandCatch(
  state: State,
  ...args: string[]
): Promise<void> {

  if (args.length === 0) {
    console.log("Please provide a Pokemon name.");
    return;
  }

  const name = args[0];

  console.log(`Throwing a Pokeball at ${name}...`);

  const pokemon = await state.pokeAPI.fetchPokemon(name);

  const chance = Math.random();

  if (chance < pokemon.base_experience / 500) {
    console.log(`${name} escaped!`);
    return;
  }

  console.log(`${name} was caught!`);

  state.pokedex[name] = pokemon;
}
