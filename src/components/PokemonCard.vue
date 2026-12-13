<script setup>
defineProps({
  name: { type: String, required: true },
  image: { type: String, default: null },
})

const emit = defineEmits(['select'])
</script>

<template>
  <article
    class="pokemon-card"
    role="button"
    tabindex="0"
    @click="emit('select')"
    @keydown.enter.prevent="!$event.repeat && emit('select')"
    @keydown.space.prevent
    @keyup.space.prevent="emit('select')"
  >
    <img v-if="image" class="pokemon-card__image" :src="image" :alt="name" loading="lazy" width="200" height="200" />
    <div v-else class="pokemon-card__image pokemon-card__placeholder">Немає зображення</div>
    <h2 class="pokemon-card__name">{{ name }}</h2>
  </article>
</template>

<style scoped>
.pokemon-card {
  display: flex;
  flex-direction: column;
  align-items: center;
  gap: 8px;
  padding: 16px;
  border: 1px solid var(--border);
  border-radius: 12px;
  background: var(--card-bg);
  box-shadow: var(--shadow);
  cursor: pointer;
}

.pokemon-card:focus-visible {
  outline: 2px solid var(--accent);
  outline-offset: 2px;
}

.pokemon-card__image {
  width: 100%;
  max-width: 200px;
  height: auto;
  aspect-ratio: 1;
  object-fit: contain;
}

.pokemon-card__placeholder {
  display: flex;
  align-items: center;
  justify-content: center;
  border: 1px dashed var(--border);
  border-radius: 8px;
  color: var(--text);
  box-sizing: border-box;
}

.pokemon-card__name {
  margin: 0;
  font-size: 20px;
  text-transform: capitalize;
}
</style>
