<script setup>
import { computed, ref } from 'vue'

const STORAGE_KEY = 'theme'

const theme = ref(document.documentElement.dataset.theme === 'dark' ? 'dark' : 'light')
const label = computed(() => (theme.value === 'dark' ? 'Увімкнути світлу тему' : 'Увімкнути темну тему'))

function toggleTheme() {
  theme.value = theme.value === 'dark' ? 'light' : 'dark'
  document.documentElement.dataset.theme = theme.value
  try {
    localStorage.setItem(STORAGE_KEY, theme.value)
  } catch {}
}
</script>

<template>
  <button type="button" class="theme-toggle" :aria-label="label" :title="label" @click="toggleTheme">
    <span aria-hidden="true">{{ theme === 'dark' ? '☀' : '☾' }}</span>
  </button>
</template>

<style scoped>
.theme-toggle {
  display: inline-flex;
  align-items: center;
  justify-content: center;
  width: 40px;
  height: 40px;
  padding: 0;
  font-size: 20px;
  line-height: 1;
  color: var(--text-h);
  background: var(--card-bg);
  border: 1px solid var(--border);
  border-radius: 50%;
  box-shadow: var(--shadow);
  cursor: pointer;
}

.theme-toggle:hover {
  border-color: var(--accent);
}

.theme-toggle:focus-visible {
  outline: 2px solid var(--accent);
  outline-offset: 2px;
}
</style>
