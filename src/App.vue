<script setup>
import { onMounted, ref } from 'vue'
import PokemonCard from './components/PokemonCard.vue'
import { fetchPokemons } from './api/pokemon.js'

const status = ref('loading')
const pokemons = ref([])

async function loadPokemons() {
  status.value = 'loading'
  try {
    pokemons.value = await fetchPokemons()
    status.value = 'success'
  } catch {
    pokemons.value = []
    status.value = 'error'
  }
}

onMounted(loadPokemons)
</script>

<template>
  <main class="catalog">
    <h1>Покемони</h1>

    <div v-if="status === 'loading'" class="loader" role="status">
      <span class="loader__spinner" aria-hidden="true"></span>
      <span>Завантаження покемонів…</span>
    </div>

    <div v-else-if="status === 'error'" class="error" role="alert">
      <p>Помилка при завантаженні покемонів :(</p>
      <button type="button" class="error__retry" @click="loadPokemons">Спробувати ще раз</button>
    </div>

    <div v-else class="catalog__grid">
      <PokemonCard
        v-for="pokemon in pokemons"
        :key="pokemon.id"
        :name="pokemon.name"
        :image="pokemon.image"
      />
    </div>
  </main>
</template>

<style scoped>
.catalog {
  padding: 24px;
}

.catalog__grid {
  display: grid;
  --grid-gap: 20px;
  --max-columns: 4;
  grid-template-columns: repeat(
    auto-fill,
    minmax(max(180px, calc((100% - (var(--max-columns) - 1) * var(--grid-gap)) / var(--max-columns))), 1fr)
  );
  gap: var(--grid-gap);
}

.loader {
  display: flex;
  flex-direction: column;
  align-items: center;
  gap: 12px;
  padding: 48px 0;
}

.loader__spinner {
  width: 40px;
  height: 40px;
  border: 4px solid var(--border);
  border-top-color: var(--accent);
  border-radius: 50%;
  animation: spin 0.8s linear infinite;
}

@keyframes spin {
  to {
    transform: rotate(360deg);
  }
}

.error {
  display: flex;
  flex-wrap: wrap;
  align-items: center;
  justify-content: center;
  gap: 12px;
  padding: 48px 0;
}

.error__retry {
  padding: 8px 16px;
  font: inherit;
  color: #fff;
  background: var(--accent);
  border: none;
  border-radius: 8px;
  cursor: pointer;
}

.error__retry:hover {
  background: var(--accent-hover);
}

.error__retry:focus-visible {
  outline: 2px solid var(--accent);
  outline-offset: 2px;
}
</style>
