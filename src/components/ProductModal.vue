<template>
  <teleport to="body">
    <div class="modal-backdrop" @click.self="$emit('close')">
      <div class="modal-dialog" role="dialog" aria-modal="true">
        <!-- Botón cerrar -->
        <button class="modal-close" @click="$emit('close')" aria-label="Cerrar">
          <svg width="16" height="16" fill="none" stroke="currentColor" stroke-width="2" viewBox="0 0 24 24">
            <path d="M18 6 6 18M6 6l12 12"/>
          </svg>
        </button>

        <div class="modal-grid">
          <!-- Imagen -->
          <div class="modal-image-side">
            <img :src="product.image" :alt="product.name" class="modal-img" />
            <div class="modal-badges">
              <span class="badge-available" v-if="product.available">● Disponible</span>
              <span class="badge-unavailable" v-else>● Sin stock</span>
            </div>
          </div>

          <!-- Info -->
          <div class="modal-info-side">
            <div class="modal-brand font-mono">{{ product.brand }} · {{ product.origin }}</div>
            <h2 class="modal-title font-display">{{ product.name }}</h2>
            <div class="modal-model font-mono">Modelo: {{ product.model }}</div>

            <p class="modal-desc">{{ product.description }}</p>

            <!-- Specs -->
            <div class="specs-grid">
              <div v-for="(val, key) in product.specs" :key="key" class="spec-item">
                <span class="spec-key font-mono">{{ formatKey(key) }}</span>
                <span class="spec-val">{{ val }}</span>
              </div>
            </div>

            <hr class="vps-divider" />

            <!-- Precio y stock -->
            <div class="modal-price-row">
              <div class="modal-price font-display">
                <span class="price-label">USD</span>
                <span class="price-big">{{ formatPrice(product.price) }}</span>
              </div>
              <div class="modal-stock font-mono">
                Stock: <strong>{{ product.stock }}</strong> uds.
              </div>
            </div>

            <!-- Cantidad -->
            <div class="quantity-row">
              <div class="qty-control">
                <button class="qty-btn" @click="qty > 1 ? qty-- : null">−</button>
                <span class="qty-val font-mono">{{ qty }}</span>
                <button class="qty-btn" @click="qty < product.stock ? qty++ : null">+</button>
              </div>
              <button
                class="btn-vps btn-vps-gold add-large-btn"
                :disabled="!product.available"
                @click="addToCart"
              >
                Agregar al carrito
              </button>
            </div>

            <!-- Año -->
            <div class="modal-year font-mono">Lanzamiento: {{ product.year }}</div>
          </div>
        </div>
      </div>
    </div>
  </teleport>
</template>

<script setup>
import { ref } from 'vue'
import { useCartStore } from '@/stores/cart'

const props = defineProps({
  product: { type: Object, required: true }
})
const emit = defineEmits(['close'])

const cartStore = useCartStore()
const qty = ref(1)

function addToCart() {
  for (let i = 0; i < qty.value; i++) {
    cartStore.addItem(props.product)
  }
  emit('close')
  cartStore.openCart()
}

function formatPrice(price) {
  return price.toLocaleString('es-CL')
}

function formatKey(key) {
  return key.replace(/_/g, ' ').replace(/\b\w/g, c => c.toUpperCase())
}
</script>

<style scoped>
.modal-backdrop {
  position: fixed;
  inset: 0;
  background: rgba(26,26,20,0.55);
  backdrop-filter: blur(4px);
  z-index: 500;
  display: flex;
  align-items: center;
  justify-content: center;
  padding: 1rem;
  animation: fadeIn 0.25s ease;
}

@keyframes fadeIn {
  from { opacity: 0; }
  to { opacity: 1; }
}

.modal-dialog {
  background: var(--vps-cream);
  border: 1px solid rgba(26,26,20,0.15);
  border-radius: 4px;
  box-shadow: var(--vps-shadow-modal);
  max-width: 840px;
  width: 100%;
  max-height: 90vh;
  overflow-y: auto;
  position: relative;
  animation: slideUp 0.3s ease;
}

@keyframes slideUp {
  from { transform: translateY(20px); opacity: 0; }
  to { transform: translateY(0); opacity: 1; }
}

.modal-close {
  position: absolute;
  top: 1rem;
  right: 1rem;
  z-index: 10;
  background: rgba(255,255,255,0.8);
  border: 1px solid var(--vps-border);
  border-radius: 50%;
  width: 32px;
  height: 32px;
  display: flex;
  align-items: center;
  justify-content: center;
  cursor: pointer;
  color: var(--vps-ink);
  transition: var(--transition);
}
.modal-close:hover {
  background: var(--vps-ink);
  color: white;
}

.modal-grid {
  display: grid;
  grid-template-columns: 1fr 1fr;
}

@media (max-width: 640px) {
  .modal-grid { grid-template-columns: 1fr; }
}

/* Imagen */
.modal-image-side {
  position: relative;
  background: var(--vps-base-light);
}

.modal-img {
  width: 100%;
  height: 100%;
  min-height: 280px;
  object-fit: cover;
}

.modal-badges {
  position: absolute;
  bottom: 12px;
  left: 12px;
}

/* Info */
.modal-info-side {
  padding: 2rem;
  display: flex;
  flex-direction: column;
  gap: 0.6rem;
}

.modal-brand {
  font-size: 0.68rem;
  letter-spacing: 0.14em;
  text-transform: uppercase;
  color: var(--vps-ink-muted);
}

.modal-title {
  font-size: 1.6rem;
  font-weight: 600;
  line-height: 1.2;
  color: var(--vps-ink);
}

.modal-model {
  font-size: 0.7rem;
  color: var(--vps-ink-muted);
  letter-spacing: 0.06em;
}

.modal-desc {
  font-size: 0.83rem;
  color: var(--vps-ink-soft);
  line-height: 1.6;
  margin-top: 0.25rem;
}

/* Specs */
.specs-grid {
  display: grid;
  grid-template-columns: 1fr 1fr;
  gap: 0.5rem;
  margin-top: 0.5rem;
}

.spec-item {
  background: var(--vps-base-pale);
  border: 1px solid var(--vps-border);
  border-radius: 2px;
  padding: 0.45rem 0.7rem;
}

.spec-key {
  display: block;
  font-size: 0.62rem;
  text-transform: uppercase;
  letter-spacing: 0.08em;
  color: var(--vps-ink-muted);
}

.spec-val {
  font-size: 0.8rem;
  color: var(--vps-ink);
  font-weight: 500;
}

/* Precio */
.modal-price-row {
  display: flex;
  align-items: center;
  justify-content: space-between;
}

.modal-price {
  display: flex;
  align-items: baseline;
  gap: 0.3rem;
}

.price-label {
  font-size: 0.72rem;
  color: var(--vps-ink-muted);
}

.price-big {
  font-size: 2rem;
  font-weight: 600;
  letter-spacing: -0.03em;
  color: var(--vps-ink);
}

.modal-stock {
  font-size: 0.72rem;
  color: var(--vps-ink-muted);
}

/* Cantidad */
.quantity-row {
  display: flex;
  align-items: center;
  gap: 1rem;
  margin-top: 0.25rem;
}

.qty-control {
  display: flex;
  align-items: center;
  border: 1px solid var(--vps-border);
  border-radius: 2px;
  overflow: hidden;
}

.qty-btn {
  background: var(--vps-base-light);
  border: none;
  width: 32px;
  height: 34px;
  cursor: pointer;
  font-size: 1rem;
  color: var(--vps-ink);
  transition: var(--transition);
}
.qty-btn:hover { background: var(--vps-base-dark); }

.qty-val {
  width: 36px;
  text-align: center;
  font-size: 0.85rem;
  color: var(--vps-ink);
}

.add-large-btn {
  flex: 1;
  justify-content: center;
  font-size: 0.8rem;
}

.add-large-btn:disabled {
  opacity: 0.4;
  cursor: not-allowed;
  transform: none !important;
}

.modal-year {
  font-size: 0.68rem;
  color: var(--vps-ink-muted);
  margin-top: auto;
  padding-top: 0.5rem;
  letter-spacing: 0.04em;
}
</style>
