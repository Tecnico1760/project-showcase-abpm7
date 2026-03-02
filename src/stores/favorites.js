// stores/favorites.js
import { defineStore } from 'pinia'
import { ref, computed } from 'vue'

export const useFavoritesStore = defineStore('favorites', () => {
  const favoriteIds = ref([])

  const count = computed(() => favoriteIds.value.length)

  const isFavorite = computed(() => (id) => favoriteIds.value.includes(id))

  function toggleFavorite(id) {
    const idx = favoriteIds.value.indexOf(id)
    if (idx === -1) {
      favoriteIds.value.push(id)
    } else {
      favoriteIds.value.splice(idx, 1)
    }
  }

  function clearFavorites() {
    favoriteIds.value = []
  }

  return { favoriteIds, count, isFavorite, toggleFavorite, clearFavorites }
})
