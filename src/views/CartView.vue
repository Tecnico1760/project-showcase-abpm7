<template>
  <main class="cart-view">
    <div class="cart-container">
      <div class="cart-header">
        <p class="cart-eyebrow font-mono">Mi carrito</p>
        <h1 class="cart-title font-display">Selección</h1>
      </div>

      <div v-if="cartStore.isEmpty" class="cart-empty-page">
        <div class="empty-big font-display">0</div>
        <p>Tu carrito está vacío</p>
        <router-link to="/catalog" class="btn-vps">Ver catálogo</router-link>
      </div>

      <div v-else class="cart-layout">
        <div class="cart-items-list">
          <div
            v-for="item in cartStore.items"
            :key="item.id"
            class="cart-row card-vps"
          >
            <img :src="item.image" :alt="item.name" class="row-img" />
            <div class="row-info">
              <div class="font-mono row-brand">{{ item.brand }}</div>
              <div class="row-name font-display">{{ item.name }}</div>
              <div class="font-mono row-price">USD {{ formatPrice(item.price) }}</div>
            </div>
            <div class="row-controls">
              <div class="qty-row-ctrl">
                <button class="qty-btn-sm" @click="cartStore.updateQuantity(item.id, item.quantity - 1)">−</button>
                <span class="font-mono qty-display">{{ item.quantity }}</span>
                <button class="qty-btn-sm" @click="cartStore.updateQuantity(item.id, item.quantity + 1)">+</button>
              </div>
              <div class="row-subtotal font-display">
                USD {{ formatPrice(item.price * item.quantity) }}
              </div>
            </div>
          </div>
        </div>

        <div class="cart-summary card-vps">
          <h3 class="font-display summary-title">Resumen</h3>
          <div class="summary-line">
            <span class="font-mono">Subtotal</span>
            <span class="font-mono">USD {{ formatPrice(cartStore.totalPrice) }}</span>
          </div>
          <div class="summary-line">
            <span class="font-mono">Envío</span>
            <span class="font-mono text-green">Calculado al pagar</span>
          </div>
          <hr class="vps-divider" />
          <div class="summary-total">
            <span class="font-display">Total</span>
            <span class="total-big font-display">USD {{ formatPrice(cartStore.totalPrice) }}</span>
          </div>
          <router-link to="/catalog" class="btn-vps-outline btn-vps checkout-link">
            Seguir comprando
          </router-link>
        </div>
      </div>
    </div>
  </main>
</template>

<script setup>
import { useCartStore } from '@/stores/cart'
const cartStore = useCartStore()
function formatPrice(p) { return p.toLocaleString('es-CL') }
</script>

<style scoped>
.cart-view {
  min-height: calc(100vh - 64px);
  padding-bottom: 4rem;
}

.cart-container {
  max-width: 1100px;
  margin: 0 auto;
  padding: 2.5rem 2rem;
}

.cart-eyebrow {
  font-size: 0.68rem;
  text-transform: uppercase;
  letter-spacing: 0.2em;
  color: var(--vps-ink-muted);
  margin-bottom: 0.3rem;
}

.cart-title {
  font-size: 3rem;
  font-weight: 600;
  margin-bottom: 2rem;
}

.cart-empty-page {
  text-align: center;
  padding: 4rem;
}

.empty-big {
  font-size: 6rem;
  font-weight: 600;
  opacity: 0.1;
  line-height: 1;
  margin-bottom: 1rem;
}

.cart-layout {
  display: grid;
  grid-template-columns: 1fr 320px;
  gap: 2rem;
  align-items: start;
}

@media (max-width: 768px) {
  .cart-layout { grid-template-columns: 1fr; }
}

.cart-items-list {
  display: flex;
  flex-direction: column;
  gap: 1rem;
}

.cart-row {
  display: grid;
  grid-template-columns: 88px 1fr auto;
  gap: 1rem;
  padding: 1rem;
  align-items: center;
}

.row-img {
  width: 88px;
  height: 88px;
  object-fit: cover;
  border-radius: 2px;
}

.row-brand {
  font-size: 0.62rem;
  text-transform: uppercase;
  letter-spacing: 0.12em;
  color: var(--vps-ink-muted);
}

.row-name {
  font-size: 1.05rem;
  font-weight: 600;
  color: var(--vps-ink);
  line-height: 1.2;
}

.row-price {
  font-size: 0.78rem;
  color: var(--vps-ink-muted);
  margin-top: 3px;
}

.row-controls {
  display: flex;
  flex-direction: column;
  align-items: flex-end;
  gap: 0.5rem;
}

.qty-row-ctrl {
  display: flex;
  align-items: center;
  gap: 0.5rem;
  border: 1px solid var(--vps-border);
  border-radius: 2px;
  overflow: hidden;
}

.qty-btn-sm {
  background: var(--vps-base-light);
  border: none;
  width: 26px;
  height: 26px;
  cursor: pointer;
  font-size: 0.9rem;
  transition: var(--transition);
}
.qty-btn-sm:hover { background: var(--vps-base-dark); }

.qty-display {
  width: 32px;
  text-align: center;
  font-size: 0.82rem;
}

.row-subtotal {
  font-size: 1.1rem;
  font-weight: 600;
  color: var(--vps-ink);
}

/* Summary */
.cart-summary {
  padding: 1.5rem;
  position: sticky;
  top: 80px;
}

.summary-title {
  font-size: 1.2rem;
  font-weight: 600;
  margin-bottom: 1rem;
}

.summary-line {
  display: flex;
  justify-content: space-between;
  font-size: 0.8rem;
  margin-bottom: 0.5rem;
  color: var(--vps-ink-soft);
}

.text-green { color: var(--vps-accent-deep); }

.summary-total {
  display: flex;
  justify-content: space-between;
  align-items: baseline;
  margin-bottom: 1.25rem;
}

.total-big {
  font-size: 1.5rem;
  font-weight: 600;
}

.checkout-link {
  width: 100%;
  text-align: center;
  display: block;
}
</style>
