import type { State } from "./state.js";

export async function commandMapBack(state: State): Promise<void> {
  if (state.prevLocationsURL === null) {
    console.log("you're on the first page");
    return;
  }

  const locations = await state.pokeAPI.fetchLocations(
    state.prevLocationsURL,
  );

  state.nextLocationsURL = locations.next;
  state.prevLocationsURL = locations.previous;

  for (const location of locations.results) {
    console.log(location.name);
  }
}
