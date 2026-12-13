<script setup>
const PAGE_SIZE_OPTIONS = [8, 12, 16, 20, 24]

defineProps({
  page: { type: Number, required: true },
  totalPages: { type: Number, required: true },
  pageSize: { type: Number, required: true },
})

const emit = defineEmits(['update:pageSize', 'prev', 'next'])
</script>

<template>
  <nav class="pagination" aria-label="Пагінація">
    <label class="pagination__size">
      Карток на сторінці
      <select
        class="pagination__select"
        :value="pageSize"
        @change="emit('update:pageSize', Number($event.target.value))"
      >
        <option v-for="size in PAGE_SIZE_OPTIONS" :key="size" :value="size">{{ size }}</option>
      </select>
    </label>

    <div class="pagination__controls">
      <button type="button" class="pagination__button" :disabled="page <= 1" @click="emit('prev')">
        Попередня
      </button>
      <span class="pagination__info">Сторінка {{ page }} з {{ totalPages }}</span>
      <button type="button" class="pagination__button" :disabled="page >= totalPages" @click="emit('next')">
        Наступна
      </button>
    </div>
  </nav>
</template>

<style scoped>
.pagination {
  display: flex;
  flex-wrap: wrap;
  align-items: center;
  justify-content: center;
  gap: 16px 32px;
  margin-top: 24px;
}

.pagination__size {
  display: flex;
  align-items: center;
  gap: 8px;
}

.pagination__select {
  padding: 6px 8px;
  font: inherit;
  color: var(--text-h);
  background: var(--card-bg);
  border: 1px solid var(--border);
  border-radius: 8px;
}

.pagination__controls {
  display: flex;
  align-items: center;
  gap: 12px;
}

.pagination__button {
  padding: 8px 16px;
  font: inherit;
  color: #fff;
  background: var(--accent);
  border: none;
  border-radius: 8px;
  cursor: pointer;
}

.pagination__button:hover:not(:disabled) {
  background: var(--accent-hover);
}

.pagination__button:disabled {
  opacity: 0.5;
  cursor: not-allowed;
}

.pagination__select:focus-visible,
.pagination__button:focus-visible {
  outline: 2px solid var(--accent);
  outline-offset: 2px;
}
</style>
