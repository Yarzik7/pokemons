<script setup>
import { computed } from 'vue'

const props = defineProps({
  id: { type: Number, default: null },
  name: { type: String, required: true },
  image: { type: String, default: null },
  types: { type: Array, default: () => [] },
})

const emit = defineEmits(['select'])

const number = computed(() => (Number.isInteger(props.id) ? `#${String(props.id).padStart(4, '0')}` : null))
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
    <p v-if="number" class="pokemon-card__number">{{ number }}</p>
    <h2 class="pokemon-card__name">{{ name }}</h2>
    <ul v-if="types.length" class="pokemon-card__types">
      <li v-for="type in types" :key="type" :class="['pokemon-card__type', `pokemon-card__type--${type}`]">
        {{ type }}
      </li>
    </ul>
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

.pokemon-card__number {
  margin: 0;
  font-size: 14px;
  font-variant-numeric: tabular-nums;
  color: var(--text);
  opacity: 0.8;
}

.pokemon-card__name {
  margin: 0;
  font-size: 20px;
  text-transform: capitalize;
}

.pokemon-card__types {
  display: flex;
  flex-wrap: wrap;
  justify-content: center;
  gap: 6px;
  margin: 0;
  padding: 0;
  list-style: none;
}

.pokemon-card__type {
  padding: 2px 10px;
  border: 1px solid var(--border);
  border-radius: 999px;
  background: var(--card-bg);
  color: var(--text);
  font-size: 13px;
  font-weight: 600;
  text-transform: capitalize;
}

.pokemon-card__type--normal { background: #a8a77a; color: #1a1a1a; border-color: transparent; }
.pokemon-card__type--fire { background: #ee8130; color: #1a1a1a; border-color: transparent; }
.pokemon-card__type--water { background: #6390f0; color: #1a1a1a; border-color: transparent; }
.pokemon-card__type--electric { background: #f7d02c; color: #1a1a1a; border-color: transparent; }
.pokemon-card__type--grass { background: #7ac74c; color: #1a1a1a; border-color: transparent; }
.pokemon-card__type--ice { background: #96d9d6; color: #1a1a1a; border-color: transparent; }
.pokemon-card__type--fighting { background: #c22e28; color: #fff; border-color: transparent; }
.pokemon-card__type--poison { background: #a33ea1; color: #fff; border-color: transparent; }
.pokemon-card__type--ground { background: #e2bf65; color: #1a1a1a; border-color: transparent; }
.pokemon-card__type--flying { background: #a98ff3; color: #1a1a1a; border-color: transparent; }
.pokemon-card__type--psychic { background: #f95587; color: #1a1a1a; border-color: transparent; }
.pokemon-card__type--bug { background: #a6b91a; color: #1a1a1a; border-color: transparent; }
.pokemon-card__type--rock { background: #b6a136; color: #1a1a1a; border-color: transparent; }
.pokemon-card__type--ghost { background: #735797; color: #fff; border-color: transparent; }
.pokemon-card__type--dragon { background: #6f35fc; color: #fff; border-color: transparent; }
.pokemon-card__type--dark { background: #705746; color: #fff; border-color: transparent; }
.pokemon-card__type--steel { background: #b7b7ce; color: #1a1a1a; border-color: transparent; }
.pokemon-card__type--fairy { background: #d685ad; color: #1a1a1a; border-color: transparent; }
</style>
