const BASE_URL = 'https://pokeapi.co/api/v2';

async function fetchJson<T>(path: string): Promise<T> {
  const response = await fetch(`${BASE_URL}${path}`);

  if (!response.ok) {
    throw new Error(`PokeAPI error ${response.status}`);
  }

  return response.json() as Promise<T>;
}

export const pokeApiClient = {
  fetchJson,
};

