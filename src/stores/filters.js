// stores/filters.js
import { defineStore } from 'pinia'
import { ref, computed } from 'vue'
import { useProductsStore } from './products'

export const useFiltersStore = defineStore('filters', () => {
  const selectedCategory = ref('Todos')
  const selectedBrand = ref('')
  const searchQuery = ref('')
  const sortBy = ref('default') // default | price-asc | price-desc | name

  const productsStore = useProductsStore()

  const filteredProducts = computed(() => {
    let result = productsStore.products

    // Filtrar por categoría
    if (selectedCategory.value && selectedCategory.value !== 'Todos') {
      result = result.filter(p => p.category === selectedCategory.value)
    }

    // Filtrar por marca
    if (selectedBrand.value) {
      result = result.filter(p => p.brand === selectedBrand.value)
    }

    // Filtrar por búsqueda
    if (searchQuery.value.trim()) {
      const q = searchQuery.value.toLowerCase()
      result = result.filter(p =>
        p.name.toLowerCase().includes(q) ||
        p.brand.toLowerCase().includes(q) ||
        p.description.toLowerCase().includes(q)
      )
    }

    // Ordenar
    if (sortBy.value === 'price-asc') result = [...result].sort((a, b) => a.price - b.price)
    else if (sortBy.value === 'price-desc') result = [...result].sort((a, b) => b.price - a.price)
    else if (sortBy.value === 'name') result = [...result].sort((a, b) => a.name.localeCompare(b.name))

    return result
  })

  function setCategory(cat) { selectedCategory.value = cat; selectedBrand.value = '' }
  function setBrand(brand) { selectedBrand.value = brand }
  function setSearch(q) { searchQuery.value = q }
  function setSort(val) { sortBy.value = val }
  function resetFilters() {
    selectedCategory.value = 'Todos'
    selectedBrand.value = ''
    searchQuery.value = ''
    sortBy.value = 'default'
  }

  return {
    selectedCategory, selectedBrand, searchQuery, sortBy,
    filteredProducts,
    setCategory, setBrand, setSearch, setSort, resetFilters
  }
})
