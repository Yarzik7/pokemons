<script setup>
const query = defineModel({ type: String, default: '' })
const emit = defineEmits(['search'])

function onNativeSearch(event) {
  if (event.target.value === '') {
    emit('search')
  }
}
</script>

<template>
  <form class="search" role="search" @submit.prevent="emit('search')">
    <input
      v-model="query"
      class="search__input"
      type="search"
      placeholder="Ім'я покемона"
      aria-label="Ім'я покемона"
      @search="onNativeSearch"
    />
    <button type="submit" class="search__button">Шукати</button>
  </form>
</template>

<style scoped>
.search {
  display: flex;
  flex-wrap: wrap;
  justify-content: center;
  gap: 12px;
  margin-bottom: 24px;
}

.search__input {
  flex: 1 1 240px;
  max-width: 400px;
  padding: 8px 12px;
  font: inherit;
  color: var(--text-h);
  background: var(--card-bg);
  border: 1px solid var(--border);
  border-radius: 8px;
}

.search__input:focus-visible {
  outline: 2px solid var(--accent);
  outline-offset: 2px;
}

.search__button {
  padding: 8px 16px;
  font: inherit;
  color: #fff;
  background: var(--accent);
  border: none;
  border-radius: 8px;
  cursor: pointer;
}

.search__button:hover {
  background: var(--accent-hover);
}

.search__button:focus-visible {
  outline: 2px solid var(--accent);
  outline-offset: 2px;
}
</style>
