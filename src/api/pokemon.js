const API_BASE_URL = 'https://pokeapi.co/api/v2'
const REQUEST_TIMEOUT_MS = 30_000

async function fetchPokemon(id, signal) {
  const response = await fetch(`${API_BASE_URL}/pokemon/${id}`, { signal })
  if (!response.ok) {
    throw new Error(`PokeAPI request for pokemon ${id} failed: ${response.status}`)
  }
  const data = await response.json()
  return {
    id: data.id,
    name: data.name,
    image: data.sprites.other['official-artwork'].front_default,
  }
}

export function fetchPokemons(count = 8) {
  const ids = Array.from({ length: count }, (_, index) => index + 1)
  const signal = AbortSignal.timeout(REQUEST_TIMEOUT_MS)
  return Promise.all(ids.map((id) => fetchPokemon(id, signal)))
}
