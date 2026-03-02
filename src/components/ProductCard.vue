<template>
  <article class="product-card card-vps" :class="{ 'unavailable': !product.available }">
    <!-- Imagen -->
    <div class="card-image-wrap">
      <img :src="product.image" :alt="product.name" class="card-image" loading="lazy" />
      <div class="card-overlay">
        <button class="quick-view-btn" @click="$emit('quick-view', product)">
          Ver detalles
        </button>
      </div>
      <!-- Badges superiores -->
      <div class="card-top-badges">
        <span class="badge badge-category">{{ product.category }}</span>
        <button
          class="fav-btn"
          :class="{ 'is-fav': isFav }"
          @click.stop="toggleFav"
          :title="isFav ? 'Quitar de favoritos' : 'Agregar a favoritos'"
        >
          <svg width="14" height="14" fill="currentColor" viewBox="0 0 24 24">
            <path d="M20.84 4.61a5.5 5.5 0 0 0-7.78 0L12 5.67l-1.06-1.06a5.5 5.5 0 0 0-7.78 7.78l1.06 1.06L12 21.23l7.78-7.78 1.06-1.06a5.5 5.5 0 0 0 0-7.78z"/>
          </svg>
        </button>
      </div>
    </div>

    <!-- Contenido -->
    <div class="card-body">
      <div class="card-brand font-mono">{{ product.brand }}</div>
      <h3 class="card-name font-display">{{ product.name }}</h3>
      <p class="card-desc">{{ product.description }}</p>

      <!-- Rating -->
      <div class="card-rating">
        <div class="stars" :style="`--rating: ${product.rating}`">
          <span class="stars-filled">★★★★★</span>
        </div>
        <span class="rating-val font-mono">{{ product.rating }}</span>
      </div>

      <hr class="vps-divider" />

      <!-- Footer info -->
      <div class="card-footer-info">
        <div class="card-stock font-mono">
          Stock: <strong>{{ product.stock }}</strong>
        </div>
        <span :class="product.available ? 'badge-available' : 'badge-unavailable'">
          {{ product.available ? 'Disponible' : 'Sin stock' }}
        </span>
      </div>

      <!-- Precio + acción -->
      <div class="card-action-row">
        <div class="card-price font-display">
          <span class="price-currency">USD</span>
          <span class="price-value">{{ formatPrice(product.price) }}</span>
        </div>
        <button
          class="btn-vps add-cart-btn"
          :disabled="!product.available"
          @click="addToCart"
        >
          <svg width="13" height="13" fill="none" stroke="currentColor" stroke-width="2" viewBox="0 0 24 24" style="margin-right:5px">
            <circle cx="9" cy="21" r="1"/><circle cx="20" cy="21" r="1"/>
            <path d="M1 1h4l2.68 13.39a2 2 0 0 0 2 1.61h9.72a2 2 0 0 0 2-1.61L23 6H6"/>
          </svg>
          Agregar
        </button>
      </div>
    </div>
  </article>
</template>

<script setup>
import { computed, onMounted } from 'vue'
import { useCartStore } from '@/stores/cart'
import { useFavoritesStore } from '@/stores/favorites'

const props = defineProps({
  product: { type: Object, required: true }
})

const emit = defineEmits(['quick-view', 'added'])

const cartStore = useCartStore()
const favStore = useFavoritesStore()

const isFav = computed(() => favStore.isFavorite(props.product.id))

// Ciclo de vida: mounted
onMounted(() => {
  // Podría usarse para lazy-load de imagen o analytics
  console.debug(`[ProductCard] Montado: ${props.product.name}`)
})

function toggleFav() {
  favStore.toggleFavorite(props.product.id)
}

function addToCart() {
  if (!props.product.available) return
  cartStore.addItem(props.product)
  emit('added', props.product)
  cartStore.openCart()
}

function formatPrice(price) {
  return price.toLocaleString('es-CL')
}
</script>

<style scoped>
.product-card {
  display: flex;
  flex-direction: column;
  height: 100%;
  position: relative;
}

.product-card.unavailable {
  opacity: 0.75;
}

/* Imagen */
.card-image-wrap {
  position: relative;
  overflow: hidden;
  aspect-ratio: 4/3;
  background: var(--vps-base-light);
}

.card-image {
  width: 100%;
  height: 100%;
  object-fit: cover;
  transition: transform 0.5s ease;
}

.product-card:hover .card-image {
  transform: scale(1.04);
}

.card-overlay {
  position: absolute;
  inset: 0;
  background: rgba(26,26,20,0.4);
  display: flex;
  align-items: center;
  justify-content: center;
  opacity: 0;
  transition: opacity 0.3s ease;
}

.product-card:hover .card-overlay {
  opacity: 1;
}

.quick-view-btn {
  background: var(--vps-cream);
  color: var(--vps-ink);
  border: 1px solid var(--vps-border);
  padding: 0.5rem 1.2rem;
  font-size: 0.75rem;
  letter-spacing: 0.08em;
  text-transform: uppercase;
  cursor: pointer;
  border-radius: 2px;
  font-family: var(--font-body);
  transition: var(--transition);
}
.quick-view-btn:hover {
  background: var(--vps-ink);
  color: var(--vps-base-light);
}

/* Badges superiores */
.card-top-badges {
  position: absolute;
  top: 10px;
  left: 10px;
  right: 10px;
  display: flex;
  justify-content: space-between;
  align-items: flex-start;
}

.badge-category {
  background: rgba(213,237,166,0.92);
  color: var(--vps-ink);
  font-family: var(--font-mono);
  font-size: 0.65rem;
  letter-spacing: 0.06em;
  padding: 3px 8px;
  border-radius: 2px;
  border: 1px solid rgba(26,26,20,0.1);
}

.fav-btn {
  background: rgba(255,255,255,0.85);
  border: 1px solid var(--vps-border);
  border-radius: 50%;
  width: 28px;
  height: 28px;
  display: flex;
  align-items: center;
  justify-content: center;
  cursor: pointer;
  color: var(--vps-ink-muted);
  transition: var(--transition);
}
.fav-btn:hover {
  color: #c0392b;
  background: white;
}
.fav-btn.is-fav {
  color: #c0392b;
  background: white;
}

/* Body */
.card-body {
  padding: 1.25rem;
  display: flex;
  flex-direction: column;
  flex: 1;
  gap: 0.4rem;
}

.card-brand {
  font-size: 0.68rem;
  letter-spacing: 0.12em;
  text-transform: uppercase;
  color: var(--vps-ink-muted);
}

.card-name {
  font-size: 1.1rem;
  font-weight: 600;
  line-height: 1.3;
  color: var(--vps-ink);
}

.card-desc {
  font-size: 0.78rem;
  color: var(--vps-ink-muted);
  line-height: 1.5;
  flex: 1;
}

/* Estrellas CSS */
.card-rating {
  display: flex;
  align-items: center;
  gap: 0.4rem;
}

.stars {
  position: relative;
  font-size: 0.9rem;
  color: #ddd;
  display: inline-block;
}

.stars-filled {
  position: absolute;
  left: 0;
  overflow: hidden;
  width: calc(var(--rating) / 5 * 100%);
  color: var(--vps-gold);
}

.rating-val {
  font-size: 0.7rem;
  color: var(--vps-ink-muted);
}

/* Stock y disponibilidad */
.card-footer-info {
  display: flex;
  align-items: center;
  justify-content: space-between;
  font-size: 0.75rem;
}

.card-stock {
  color: var(--vps-ink-muted);
  font-size: 0.72rem;
}

/* Precio + acción */
.card-action-row {
  display: flex;
  align-items: center;
  justify-content: space-between;
  margin-top: 0.5rem;
}

.card-price {
  display: flex;
  align-items: baseline;
  gap: 0.25rem;
}

.price-currency {
  font-size: 0.7rem;
  color: var(--vps-ink-muted);
  letter-spacing: 0.05em;
}

.price-value {
  font-size: 1.4rem;
  font-weight: 600;
  color: var(--vps-ink);
  letter-spacing: -0.02em;
}

.add-cart-btn {
  font-size: 0.72rem;
  padding: 0.45rem 0.9rem;
  display: flex;
  align-items: center;
}

.add-cart-btn:disabled {
  opacity: 0.4;
  cursor: not-allowed;
  transform: none !important;
}
</style>
