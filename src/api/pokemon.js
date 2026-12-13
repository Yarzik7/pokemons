const API_BASE_URL = 'https://pokeapi.co/api/v2'
const REQUEST_TIMEOUT_MS = 30_000

const pokemonCache = new Map()
const pageCache = new Map()
const descriptionCache = new Map()

export async function fetchPokemon(name, signal) {
  if (pokemonCache.has(name)) {
    return pokemonCache.get(name)
  }
  const response = await fetch(`${API_BASE_URL}/pokemon/${name}`, { signal })
  if (!response.ok) {
    const error = new Error(`PokeAPI request for pokemon ${name} failed: ${response.status}`)
    error.status = response.status
    throw error
  }
  const data = await response.json()
  const pokemon = {
    id: data.id,
    name: data.name,
    image: data.sprites?.other?.['official-artwork']?.front_default ?? null,
    types: (data.types ?? []).map((entry) => entry?.type?.name).filter(Boolean),
    height: data.height ?? null,
    weight: data.weight ?? null,
    abilities: (data.abilities ?? []).map((entry) => entry?.ability?.name).filter(Boolean),
    species: data.species?.name ?? null,
  }
  pokemonCache.set(name, pokemon)
  return pokemon
}

export async function fetchPokemonDescription(speciesName) {
  if (descriptionCache.has(speciesName)) {
    return descriptionCache.get(speciesName)
  }
  const signal = AbortSignal.timeout(REQUEST_TIMEOUT_MS)
  const response = await fetch(`${API_BASE_URL}/pokemon-species/${speciesName}`, { signal })
  if (!response.ok) {
    throw new Error(`PokeAPI request for species ${speciesName} failed: ${response.status}`)
  }
  const data = await response.json()
  const englishEntries = (data.flavor_text_entries ?? []).filter((entry) => entry?.language?.name === 'en')
  const text = englishEntries.at(-1)?.flavor_text?.replace(/\s+/g, ' ').trim()
  const description = text || null
  descriptionCache.set(speciesName, description)
  return description
}

async function fetchPageList(limit, offset, signal) {
  const key = `${limit}:${offset}`
  if (pageCache.has(key)) {
    return pageCache.get(key)
  }
  const response = await fetch(`${API_BASE_URL}/pokemon?limit=${limit}&offset=${offset}`, { signal })
  if (!response.ok) {
    throw new Error(`PokeAPI request for pokemon list failed: ${response.status}`)
  }
  const data = await response.json()
  const page = { total: data.count, names: data.results.map(({ name }) => name) }
  pageCache.set(key, page)
  return page
}

export async function fetchPokemonPage({ limit, offset }) {
  const signal = AbortSignal.timeout(REQUEST_TIMEOUT_MS)
  const { total, names } = await fetchPageList(limit, offset, signal)
  const pokemons = await Promise.all(names.map((name) => fetchPokemon(name, signal)))
  return { total, pokemons }
}

export async function searchPokemon(query) {
  const name = query
    .trim()
    .toLowerCase()
    .replace(/[^a-z0-9\s-]/g, '')
    .trim()
    .replace(/\s+/g, '-')
  if (!/^(?=.*[a-z])[a-z0-9-]+$/.test(name)) {
    return { total: 0, pokemons: [] }
  }
  const signal = AbortSignal.timeout(REQUEST_TIMEOUT_MS)
  try {
    const pokemon = await fetchPokemon(name, signal)
    return { total: 1, pokemons: [pokemon] }
  } catch (error) {
    if (error.status === 404) {
      return { total: 0, pokemons: [] }
    }
    throw error
  }
}
