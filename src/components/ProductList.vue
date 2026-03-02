<template>
  <section class="product-list-section">
    <!-- Toolbar filtros -->
    <div class="filters-bar">
      <!-- Búsqueda -->
      <div class="search-wrap">
        <svg class="search-icon" width="14" height="14" fill="none" stroke="currentColor" stroke-width="2" viewBox="0 0 24 24">
          <circle cx="11" cy="11" r="8"/><path d="m21 21-4.35-4.35"/>
        </svg>
        <input
          type="text"
          class="input-vps search-input"
          placeholder="Buscar productos, marcas…"
          :value="filtersStore.searchQuery"
          @input="filtersStore.setSearch($event.target.value)"
        />
      </div>

      <!-- Categorías -->
      <div class="categories-scroll">
        <button
          v-for="cat in productsStore.categories"
          :key="cat"
          class="cat-btn font-mono"
          :class="{ active: filtersStore.selectedCategory === cat }"
          @click="filtersStore.setCategory(cat)"
        >
          {{ cat }}
        </button>
      </div>

      <!-- Ordenar -->
      <select class="input-vps sort-select font-mono" @change="filtersStore.setSort($event.target.value)">
        <option value="default">Ordenar</option>
        <option value="price-asc">Precio ↑</option>
        <option value="price-desc">Precio ↓</option>
        <option value="name">Nombre A–Z</option>
      </select>
    </div>

    <!-- Resultados info -->
    <div class="results-meta font-mono">
      <span>{{ filtersStore.filteredProducts.length }} productos</span>
      <button v-if="hasActiveFilters" class="reset-btn" @click="filtersStore.resetFilters()">
        × Limpiar filtros
      </button>
    </div>

    <!-- Skeleton loading -->
    <div v-if="productsStore.isLoading" class="products-grid">
      <div v-for="n in 8" :key="n" class="skeleton-card"></div>
    </div>

    <!-- Error -->
    <div v-else-if="productsStore.error" class="error-state">
      <p>{{ productsStore.error }}</p>
      <button class="btn-vps" @click="productsStore.fetchProducts()">Reintentar</button>
    </div>

    <!-- Grid de productos -->
    <div v-else-if="filtersStore.filteredProducts.length > 0" class="products-grid">
      <ProductCard
        v-for="product in filtersStore.filteredProducts"
        :key="product.id"
        :product="product"
        @quick-view="openModal"
        @added="onAdded"
      />
    </div>

    <!-- Sin resultados -->
    <div v-else class="empty-state">
      <div class="empty-icon font-display">∅</div>
      <p>No se encontraron productos para estos filtros.</p>
      <button class="btn-vps-outline btn-vps" @click="filtersStore.resetFilters()">Ver todos</button>
    </div>

    <!-- Modal detalle -->
    <ProductModal
      v-if="selectedProduct"
      :product="selectedProduct"
      @close="selectedProduct = null"
    />

    <!-- Toast notificación -->
    <transition name="toast">
      <div v-if="toastMsg" class="toast-notification font-mono">
        ✓ {{ toastMsg }}
      </div>
    </transition>
  </section>
</template>

<script setup>
import { ref, computed, onMounted, onUnmounted } from 'vue'
import { useProductsStore } from '@/stores/products'
import { useFiltersStore } from '@/stores/filters'
import ProductCard from './ProductCard.vue'
import ProductModal from './ProductModal.vue'

const productsStore = useProductsStore()
const filtersStore = useFiltersStore()

const selectedProduct = ref(null)
const toastMsg = ref('')
let toastTimer = null

// Ciclo de vida: mounted — carga productos
onMounted(async () => {
  if (productsStore.products.length === 0) {
    await productsStore.fetchProducts()
  }
})

// Ciclo de vida: unmounted — limpia timer
onUnmounted(() => {
  if (toastTimer) clearTimeout(toastTimer)
})

const hasActiveFilters = computed(() =>
  filtersStore.selectedCategory !== 'Todos' ||
  !!filtersStore.selectedBrand ||
  !!filtersStore.searchQuery
)

function openModal(product) {
  selectedProduct.value = product
}

function onAdded(product) {
  toastMsg.value = `${product.brand} — ${product.name.substring(0, 28)}…`
  if (toastTimer) clearTimeout(toastTimer)
  toastTimer = setTimeout(() => { toastMsg.value = '' }, 2800)
}
</script>

<style scoped>
.product-list-section {
  padding: 2rem 0;
  position: relative;
}

/* Filtros */
.filters-bar {
  display: flex;
  align-items: center;
  gap: 1rem;
  margin-bottom: 1.25rem;
  flex-wrap: wrap;
}

.search-wrap {
  position: relative;
  flex: 0 0 240px;
}

.search-icon {
  position: absolute;
  left: 0.75rem;
  top: 50%;
  transform: translateY(-50%);
  color: var(--vps-ink-muted);
  pointer-events: none;
}

.search-input {
  padding-left: 2.2rem;
}

.categories-scroll {
  display: flex;
  gap: 0.4rem;
  flex-wrap: wrap;
  flex: 1;
}

.cat-btn {
  background: transparent;
  border: 1px solid var(--vps-border);
  color: var(--vps-ink-muted);
  font-size: 0.68rem;
  letter-spacing: 0.08em;
  text-transform: uppercase;
  padding: 0.35rem 0.85rem;
  border-radius: 2px;
  cursor: pointer;
  transition: var(--transition);
  white-space: nowrap;
}

.cat-btn:hover {
  border-color: var(--vps-ink-soft);
  color: var(--vps-ink);
}

.cat-btn.active {
  background: var(--vps-ink);
  border-color: var(--vps-ink);
  color: var(--vps-base-light);
}

.sort-select {
  flex: 0 0 140px;
  font-size: 0.75rem;
  cursor: pointer;
}

/* Meta */
.results-meta {
  font-size: 0.72rem;
  color: var(--vps-ink-muted);
  margin-bottom: 1.5rem;
  display: flex;
  align-items: center;
  gap: 1rem;
}

.reset-btn {
  background: none;
  border: none;
  color: var(--vps-accent-deep);
  font-size: 0.72rem;
  cursor: pointer;
  font-family: var(--font-mono);
  padding: 0;
  letter-spacing: 0.04em;
}

/* Grid */
.products-grid {
  display: grid;
  grid-template-columns: repeat(auto-fill, minmax(260px, 1fr));
  gap: 1.5rem;
}

/* Skeleton */
.skeleton-card {
  background: linear-gradient(90deg, var(--vps-base-light) 25%, var(--vps-base) 50%, var(--vps-base-light) 75%);
  background-size: 200% 100%;
  animation: skeleton-shine 1.4s infinite;
  border-radius: 4px;
  height: 420px;
}

@keyframes skeleton-shine {
  0% { background-position: 200% 0; }
  100% { background-position: -200% 0; }
}

/* Empty / Error */
.empty-state, .error-state {
  text-align: center;
  padding: 4rem 2rem;
  color: var(--vps-ink-muted);
}

.empty-icon {
  font-size: 4rem;
  display: block;
  margin-bottom: 1rem;
  opacity: 0.3;
}

/* Toast */
.toast-notification {
  position: fixed;
  bottom: 2rem;
  left: 50%;
  transform: translateX(-50%);
  background: var(--vps-ink);
  color: var(--vps-base-light);
  padding: 0.65rem 1.5rem;
  border-radius: 2px;
  font-size: 0.75rem;
  letter-spacing: 0.04em;
  z-index: 200;
  box-shadow: 0 4px 20px rgba(26,26,20,0.25);
}

.toast-enter-active, .toast-leave-active {
  transition: opacity 0.3s ease, transform 0.3s ease;
}
.toast-enter-from, .toast-leave-to {
  opacity: 0;
  transform: translateX(-50%) translateY(8px);
}
</style>
