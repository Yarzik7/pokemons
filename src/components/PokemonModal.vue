<script setup>
import { computed, onMounted, ref } from 'vue'
import { fetchPokemonDescription } from '../api/pokemon.js'

const props = defineProps({
  pokemon: { type: Object, required: true },
})

const emit = defineEmits(['close'])

const dialog = ref(null)
const descriptionStatus = ref('loading')
const description = ref(null)

const details = computed(() => {
  const { types, height, weight, abilities } = props.pokemon
  return [
    { label: 'Типи', value: types?.length ? types.join(', ') : null },
    { label: 'Зріст', value: height != null ? `${(height / 10).toFixed(1)} м` : null },
    { label: 'Вага', value: weight != null ? `${(weight / 10).toFixed(1)} кг` : null },
    { label: 'Здібності', value: abilities?.length ? abilities.join(', ') : null },
  ].filter((item) => item.value)
})

async function loadDescription() {
  if (!props.pokemon.species) {
    description.value = null
    descriptionStatus.value = 'success'
    return
  }
  descriptionStatus.value = 'loading'
  try {
    description.value = await fetchPokemonDescription(props.pokemon.species)
    descriptionStatus.value = 'success'
  } catch {
    descriptionStatus.value = 'error'
  }
}

function close() {
  dialog.value.close()
}

let pressedOnBackdrop = false

function onDialogMousedown(event) {
  pressedOnBackdrop = event.target === dialog.value
}

function onDialogClick(event) {
  if (pressedOnBackdrop && event.target === dialog.value) {
    close()
  }
  pressedOnBackdrop = false
}

onMounted(() => {
  dialog.value.showModal()
  loadDescription()
})
</script>

<template>
  <dialog ref="dialog" class="modal" aria-labelledby="pokemon-modal-title" @mousedown="onDialogMousedown" @click="onDialogClick" @close="emit('close')">
    <div class="modal__content">
      <button type="button" class="modal__close" aria-label="Закрити" @click="close">✕</button>

      <img v-if="pokemon.image" class="modal__image" :src="pokemon.image" :alt="pokemon.name" width="240" height="240" />
      <div v-else class="modal__image modal__placeholder">Немає зображення</div>

      <h2 id="pokemon-modal-title" class="modal__name">{{ pokemon.name }}</h2>

      <p v-if="descriptionStatus === 'loading'" class="modal__status">Завантаження опису…</p>
      <div v-else-if="descriptionStatus === 'error'" class="modal__status modal__status--error">
        <span>Не вдалося завантажити опис</span>
        <button type="button" class="modal__retry" @click="loadDescription">Спробувати ще раз</button>
      </div>
      <p v-else-if="description" class="modal__description" lang="en">{{ description }}</p>

      <dl v-if="details.length" class="modal__details">
        <div v-for="item in details" :key="item.label" class="modal__row">
          <dt>{{ item.label }}</dt>
          <dd>{{ item.value }}</dd>
        </div>
      </dl>
    </div>
  </dialog>
</template>

<style scoped>
.modal {
  width: calc(100% - 32px);
  max-width: 480px;
  padding: 0;
  color: var(--text);
  background: var(--card-bg);
  border: 1px solid var(--border);
  border-radius: 16px;
  box-shadow: var(--shadow);
}

.modal::backdrop {
  background: rgba(0, 0, 0, 0.6);
}

.modal__content {
  position: relative;
  display: flex;
  flex-direction: column;
  align-items: center;
  gap: 12px;
  padding: 24px;
}

.modal__close {
  position: absolute;
  top: 12px;
  right: 12px;
  width: 36px;
  height: 36px;
  padding: 0;
  font-size: 18px;
  line-height: 1;
  color: var(--text-h);
  background: transparent;
  border: 1px solid var(--border);
  border-radius: 50%;
  cursor: pointer;
}

.modal__close:hover {
  border-color: var(--accent);
}

.modal__close:focus-visible,
.modal__retry:focus-visible {
  outline: 2px solid var(--accent);
  outline-offset: 2px;
}

.modal__image {
  width: 100%;
  max-width: 240px;
  height: auto;
  aspect-ratio: 1;
  object-fit: contain;
}

.modal__placeholder {
  display: flex;
  align-items: center;
  justify-content: center;
  border: 1px dashed var(--border);
  border-radius: 8px;
  box-sizing: border-box;
}

.modal__name {
  margin: 0;
  font-size: 28px;
  text-transform: capitalize;
}

.modal__description,
.modal__status {
  text-align: center;
}

.modal__status--error {
  display: flex;
  flex-wrap: wrap;
  align-items: center;
  justify-content: center;
  gap: 8px;
}

.modal__retry {
  padding: 6px 12px;
  font: inherit;
  color: #fff;
  background: var(--accent);
  border: none;
  border-radius: 8px;
  cursor: pointer;
}

.modal__retry:hover {
  background: var(--accent-hover);
}

.modal__details {
  width: 100%;
  margin: 0;
}

.modal__row {
  display: flex;
  justify-content: space-between;
  gap: 16px;
  padding: 8px 0;
  border-top: 1px solid var(--border);
}

.modal__row dt {
  color: var(--text-h);
  font-weight: 600;
}

.modal__row dd {
  margin: 0;
  text-align: right;
}
</style>
