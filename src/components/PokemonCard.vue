<script setup>
defineProps({
  name: { type: String, required: true },
  image: { type: String, required: true },
})
</script>

<template>
  <article class="pokemon-card">
    <img class="pokemon-card__image" :src="image" :alt="name" loading="lazy" width="200" height="200" />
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
}

.pokemon-card__image {
  width: 100%;
  max-width: 200px;
  height: auto;
  aspect-ratio: 1;
  object-fit: contain;
}

.pokemon-card__name {
  margin: 0;
  font-size: 20px;
  text-transform: capitalize;
}
</style>
