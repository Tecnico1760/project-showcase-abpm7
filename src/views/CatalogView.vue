<template>
  <main class="catalog-view">
    <div class="catalog-container">
      <!-- Hero -->
      <div class="catalog-hero">
        <div class="hero-text">
          <p class="hero-eyebrow font-mono">Catálogo de Alta Fidelidad</p>
          <h1 class="hero-title font-display">VPS Collection</h1>
          <p class="hero-desc">
            Equipos de audio de las marcas más reconocidas del mundo. 
            <span class="font-mono">{{ productsStore.totalProducts }} productos disponibles.</span>
          </p>
        </div>
        <div class="hero-stats">
          <div class="stat-item" v-for="stat in stats" :key="stat.label">
            <span class="stat-val font-display">{{ stat.val }}</span>
            <span class="stat-label font-mono">{{ stat.label }}</span>
          </div>
        </div>
      </div>

      <!-- ProductList -->
      <ProductList />
    </div>
  </main>
</template>

<script setup>
import { computed, onMounted } from 'vue'
import { useProductsStore } from '@/stores/products'
import ProductList from '@/components/ProductList.vue'

const productsStore = useProductsStore()

// Ciclo de vida: mounted - registra visita al catálogo
onMounted(() => {
  console.debug('[CatalogView] Catálogo montado')
})

const stats = computed(() => [
  { val: productsStore.brands.length + '+', label: 'Marcas' },
  { val: productsStore.categories.length - 1, label: 'Categorías' },
  { val: productsStore.totalProducts + '+', label: 'Productos' },
])
</script>

<style scoped>
.catalog-view {
  min-height: calc(100vh - 64px);
  padding-bottom: 4rem;
}

.catalog-container {
  max-width: 1400px;
  margin: 0 auto;
  padding: 2.5rem 2rem 0;
}

/* Hero */
.catalog-hero {
  display: flex;
  align-items: flex-end;
  justify-content: space-between;
  gap: 2rem;
  margin-bottom: 2.5rem;
  flex-wrap: wrap;
}

.hero-eyebrow {
  font-size: 0.68rem;
  text-transform: uppercase;
  letter-spacing: 0.2em;
  color: var(--vps-ink-muted);
  margin-bottom: 0.4rem;
}

.hero-title {
  font-size: clamp(2.2rem, 5vw, 4rem);
  font-weight: 600;
  color: var(--vps-ink);
  line-height: 1.05;
  letter-spacing: -0.01em;
}

.hero-desc {
  font-size: 0.88rem;
  color: var(--vps-ink-muted);
  margin-top: 0.6rem;
  line-height: 1.5;
  max-width: 480px;
}

.hero-stats {
  display: flex;
  gap: 2rem;
  flex-shrink: 0;
}

.stat-item {
  text-align: center;
  display: flex;
  flex-direction: column;
  gap: 0.2rem;
}

.stat-val {
  font-size: 2rem;
  font-weight: 600;
  color: var(--vps-ink);
  line-height: 1;
}

.stat-label {
  font-size: 0.62rem;
  text-transform: uppercase;
  letter-spacing: 0.12em;
  color: var(--vps-ink-muted);
}
</style>
