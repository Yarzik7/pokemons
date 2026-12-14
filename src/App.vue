<script setup>
import { computed, onMounted, ref } from 'vue'
import PokemonCard from './components/PokemonCard.vue'
import SearchBar from './components/SearchBar.vue'
import PaginationBar from './components/PaginationBar.vue'
import ThemeToggle from './components/ThemeToggle.vue'
import PokemonModal from './components/PokemonModal.vue'
import { fetchPokemonPage, searchPokemon } from './api/pokemon.js'

const status = ref('loading')
const pokemons = ref([])
const query = ref('')
const activeQuery = ref('')
const page = ref(1)
const pageSize = ref(8)
const total = ref(0)
const selectedPokemon = ref(null)
const totalPages = computed(() => Math.max(1, Math.ceil(total.value / pageSize.value)))

let latestRequestId = 0

async function loadPokemons() {
  const requestId = ++latestRequestId
  status.value = 'loading'
  try {
    const result = activeQuery.value
      ? await searchPokemon(activeQuery.value)
      : await fetchPokemonPage({ limit: pageSize.value, offset: (page.value - 1) * pageSize.value })
    if (requestId !== latestRequestId) return
    pokemons.value = result.pokemons
    total.value = result.total
    status.value = result.pokemons.length > 0 ? 'success' : 'empty'
  } catch {
    if (requestId !== latestRequestId) return
    pokemons.value = []
    status.value = 'error'
  }
}

function search() {
  activeQuery.value = query.value.trim()
  page.value = 1
  loadPokemons()
}

function changePageSize(size) {
  pageSize.value = size
  page.value = 1
  loadPokemons()
}

function goToPage(newPage) {
  page.value = newPage
  loadPokemons()
}

onMounted(loadPokemons)
</script>

<template>
  <main class="catalog">
    <header class="catalog__header">
      <h1>Покемони</h1>
      <ThemeToggle class="catalog__theme-toggle" />
    </header>

    <SearchBar v-model="query" @search="search" />

    <div v-if="status === 'loading'" class="loader" role="status">
      <span class="loader__spinner" aria-hidden="true"></span>
      <span>Завантаження покемонів…</span>
    </div>

    <div v-else-if="status === 'error'" class="error" role="alert">
      <p>Помилка при завантаженні покемонів :(</p>
      <button type="button" class="error__retry" @click="loadPokemons">Спробувати ще раз</button>
    </div>

    <p v-else-if="status === 'empty'" class="empty" role="status">Таких покемонів не знайдено :(</p>

    <template v-else>
      <div class="catalog__grid">
        <PokemonCard
          v-for="pokemon in pokemons"
          :key="pokemon.id"
          :id="pokemon.id"
          :name="pokemon.name"
          :image="pokemon.image"
          :types="pokemon.types"
          @select="selectedPokemon = pokemon"
        />
      </div>

      <PaginationBar
        :page="page"
        :total-pages="totalPages"
        :page-size="pageSize"
        @update:page-size="changePageSize"
        @prev="goToPage(page - 1)"
        @next="goToPage(page + 1)"
      />
    </template>

    <PokemonModal v-if="selectedPokemon" :pokemon="selectedPokemon" @close="selectedPokemon = null" />
  </main>
</template>

<style scoped>
.catalog {
  padding: 24px;
}

.catalog__header {
  position: relative;
}

.catalog__theme-toggle {
  position: absolute;
  top: 50%;
  right: 0;
  transform: translateY(-50%);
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

.empty {
  margin: 0;
  padding: 48px 0;
  text-align: center;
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
