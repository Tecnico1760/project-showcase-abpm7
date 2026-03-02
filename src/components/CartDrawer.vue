<template>
  <teleport to="body">
    <!-- Backdrop -->
    <transition name="backdrop">
      <div v-if="cartStore.isOpen" class="cart-backdrop" @click="cartStore.closeCart()"></div>
    </transition>

    <!-- Drawer -->
    <transition name="drawer">
      <aside v-if="cartStore.isOpen" class="cart-drawer">
        <!-- Header -->
        <div class="drawer-header">
          <h2 class="drawer-title font-display">Carrito</h2>
          <span class="drawer-count font-mono">{{ cartStore.totalItems }} ítem(s)</span>
          <button class="drawer-close" @click="cartStore.closeCart()">
            <svg width="16" height="16" fill="none" stroke="currentColor" stroke-width="2" viewBox="0 0 24 24">
              <path d="M18 6 6 18M6 6l12 12"/>
            </svg>
          </button>
        </div>

        <!-- Items -->
        <div class="drawer-body">
          <div v-if="cartStore.isEmpty" class="cart-empty">
            <div class="empty-cart-icon">🛒</div>
            <p>Tu carrito está vacío</p>
          </div>

          <div v-else class="cart-items">
            <div
              v-for="item in cartStore.items"
              :key="item.id"
              class="cart-item"
            >
              <img :src="item.image" :alt="item.name" class="item-thumb" />
              <div class="item-info">
                <div class="item-brand font-mono">{{ item.brand }}</div>
                <div class="item-name">{{ item.name }}</div>
                <div class="item-price font-mono">USD {{ formatPrice(item.price) }}</div>
              </div>
              <div class="item-controls">
                <div class="item-qty">
                  <button class="qty-btn-sm" @click="cartStore.updateQuantity(item.id, item.quantity - 1)">−</button>
                  <span class="font-mono">{{ item.quantity }}</span>
                  <button class="qty-btn-sm" @click="cartStore.updateQuantity(item.id, item.quantity + 1)">+</button>
                </div>
                <button class="remove-btn" @click="cartStore.removeItem(item.id)" title="Eliminar">
                  <svg width="12" height="12" fill="none" stroke="currentColor" stroke-width="2" viewBox="0 0 24 24">
                    <polyline points="3 6 5 6 21 6"/><path d="M19 6v14a2 2 0 0 1-2 2H7a2 2 0 0 1-2-2V6m3 0V4a1 1 0 0 1 1-1h4a1 1 0 0 1 1 1v2"/>
                  </svg>
                </button>
              </div>
            </div>
          </div>
        </div>

        <!-- Footer -->
        <div class="drawer-footer" v-if="!cartStore.isEmpty">
          <div class="subtotal-row">
            <span class="font-mono">Subtotal</span>
            <span class="total-price font-display">USD {{ formatPrice(cartStore.totalPrice) }}</span>
          </div>
          <p class="tax-note font-mono">Impuestos y envío calculados en el checkout</p>
          <button class="btn-vps checkout-btn" @click="handleCheckout">
            Proceder al pago
          </button>
          <button class="btn-vps-outline btn-vps clear-btn" @click="cartStore.clearCart()">
            Vaciar carrito
          </button>
        </div>
      </aside>
    </transition>

    <!-- Modal checkout -->
    <transition name="page">
      <div v-if="showCheckout" class="checkout-modal-backdrop" @click.self="showCheckout = false">
        <div class="checkout-modal">
          <div class="checkout-header">
            <h3 class="font-display">Confirmar Pedido</h3>
            <button class="drawer-close" @click="showCheckout = false">
              <svg width="16" height="16" fill="none" stroke="currentColor" stroke-width="2" viewBox="0 0 24 24">
                <path d="M18 6 6 18M6 6l12 12"/>
              </svg>
            </button>
          </div>

          <div class="checkout-body">
            <!-- Resumen -->
            <h4 class="font-mono checkout-section-title">Resumen del pedido</h4>
            <div class="checkout-items">
              <div v-for="item in cartStore.items" :key="item.id" class="checkout-item">
                <span>{{ item.brand }} — {{ item.name }}</span>
                <span class="font-mono">{{ item.quantity }}x USD {{ formatPrice(item.price) }}</span>
              </div>
            </div>
            <div class="checkout-total-row">
              <span class="font-display checkout-total-label">Total</span>
              <span class="font-display checkout-total-val">USD {{ formatPrice(cartStore.totalPrice) }}</span>
            </div>

            <!-- Formulario datos pago -->
            <h4 class="font-mono checkout-section-title" style="margin-top:1.5rem">Datos de entrega</h4>
            <div class="checkout-form">
              <input type="text" class="input-vps" placeholder="Nombre completo" v-model="form.name" />
              <input type="email" class="input-vps" placeholder="Correo electrónico" v-model="form.email" />
              <input type="text" class="input-vps" placeholder="Dirección de envío" v-model="form.address" />
              <div class="form-row">
                <input type="text" class="input-vps" placeholder="Ciudad" v-model="form.city" />
                <input type="text" class="input-vps" placeholder="País" v-model="form.country" />
              </div>
            </div>

            <div class="checkout-actions">
              <button
                class="btn-vps btn-vps-gold buy-btn"
                @click="handleBuy"
                :disabled="!formValid"
              >
                Comprar Ahora
              </button>
              <button class="btn-vps-outline btn-vps" @click="showCheckout = false">
                Cancelar
              </button>
            </div>
          </div>
        </div>
      </div>
    </transition>

    <!-- Confirmación compra -->
    <transition name="page">
      <div v-if="showSuccess" class="success-overlay">
        <div class="success-box">
          <div class="success-icon">✓</div>
          <h2 class="font-display">¡Pedido Realizado!</h2>
          <p class="font-mono">Gracias por tu compra, {{ form.name }}.</p>
          <p class="font-mono success-email">Recibirás confirmación en {{ form.email }}</p>
          <button class="btn-vps" @click="closeSuccess">Cerrar</button>
        </div>
      </div>
    </transition>
  </teleport>
</template>

<script setup>
import { ref, computed } from 'vue'
import { useCartStore } from '@/stores/cart'

const cartStore = useCartStore()
const showCheckout = ref(false)
const showSuccess = ref(false)

const form = ref({ name: '', email: '', address: '', city: '', country: '' })

const formValid = computed(() =>
  form.value.name && form.value.email && form.value.address && form.value.city && form.value.country
)

function handleCheckout() {
  cartStore.closeCart()
  showCheckout.value = true
}

function handleBuy() {
  if (!formValid.value) return
  showCheckout.value = false
  showSuccess.value = true
  cartStore.clearCart()
}

function closeSuccess() {
  showSuccess.value = false
  form.value = { name: '', email: '', address: '', city: '', country: '' }
}

function formatPrice(price) {
  return price.toLocaleString('es-CL')
}
</script>

<style scoped>
/* Backdrop */
.cart-backdrop {
  position: fixed;
  inset: 0;
  background: rgba(26,26,20,0.4);
  z-index: 300;
}

.backdrop-enter-active, .backdrop-leave-active {
  transition: opacity 0.3s ease;
}
.backdrop-enter-from, .backdrop-leave-to {
  opacity: 0;
}

/* Drawer */
.cart-drawer {
  position: fixed;
  top: 0;
  right: 0;
  bottom: 0;
  width: 420px;
  max-width: 100vw;
  background: var(--vps-cream);
  border-left: 1px solid rgba(26,26,20,0.12);
  box-shadow: -8px 0 40px rgba(26,26,20,0.12);
  z-index: 301;
  display: flex;
  flex-direction: column;
}

.drawer-enter-active, .drawer-leave-active {
  transition: transform 0.35s cubic-bezier(0.4,0,0.2,1);
}
.drawer-enter-from, .drawer-leave-to {
  transform: translateX(100%);
}

.drawer-header {
  display: flex;
  align-items: center;
  padding: 1.5rem;
  border-bottom: 1px solid var(--vps-border);
  gap: 0.75rem;
}

.drawer-title {
  font-size: 1.3rem;
  font-weight: 600;
  flex: 1;
}

.drawer-count {
  font-size: 0.7rem;
  color: var(--vps-ink-muted);
  letter-spacing: 0.06em;
}

.drawer-close {
  background: none;
  border: none;
  cursor: pointer;
  color: var(--vps-ink-soft);
  padding: 0.25rem;
  border-radius: 4px;
  display: flex;
  align-items: center;
  transition: var(--transition);
}
.drawer-close:hover { color: var(--vps-ink); }

.drawer-body {
  flex: 1;
  overflow-y: auto;
  padding: 1.25rem;
}

.cart-empty {
  text-align: center;
  padding: 3rem 1rem;
  color: var(--vps-ink-muted);
}

.empty-cart-icon {
  font-size: 3rem;
  margin-bottom: 1rem;
  opacity: 0.5;
}

.cart-items {
  display: flex;
  flex-direction: column;
  gap: 1rem;
}

.cart-item {
  display: grid;
  grid-template-columns: 64px 1fr auto;
  gap: 0.75rem;
  align-items: center;
  padding: 0.75rem;
  background: var(--vps-base-pale);
  border: 1px solid var(--vps-border);
  border-radius: 3px;
}

.item-thumb {
  width: 64px;
  height: 64px;
  object-fit: cover;
  border-radius: 2px;
}

.item-brand {
  font-size: 0.62rem;
  text-transform: uppercase;
  letter-spacing: 0.1em;
  color: var(--vps-ink-muted);
}

.item-name {
  font-size: 0.82rem;
  color: var(--vps-ink);
  line-height: 1.3;
}

.item-price {
  font-size: 0.78rem;
  color: var(--vps-ink-soft);
  margin-top: 2px;
}

.item-controls {
  display: flex;
  flex-direction: column;
  align-items: center;
  gap: 0.5rem;
}

.item-qty {
  display: flex;
  align-items: center;
  gap: 0.4rem;
  font-size: 0.8rem;
}

.qty-btn-sm {
  background: var(--vps-base-light);
  border: 1px solid var(--vps-border);
  width: 22px;
  height: 22px;
  border-radius: 2px;
  cursor: pointer;
  font-size: 0.85rem;
  display: flex;
  align-items: center;
  justify-content: center;
  transition: var(--transition);
}
.qty-btn-sm:hover { background: var(--vps-base-dark); }

.remove-btn {
  background: none;
  border: none;
  cursor: pointer;
  color: var(--vps-ink-muted);
  transition: var(--transition);
  padding: 2px;
}
.remove-btn:hover { color: #c0392b; }

/* Footer */
.drawer-footer {
  padding: 1.25rem 1.5rem;
  border-top: 1px solid var(--vps-border);
  display: flex;
  flex-direction: column;
  gap: 0.75rem;
  background: var(--vps-base-pale);
}

.subtotal-row {
  display: flex;
  justify-content: space-between;
  align-items: baseline;
}

.total-price {
  font-size: 1.4rem;
  font-weight: 600;
}

.tax-note {
  font-size: 0.68rem;
  color: var(--vps-ink-muted);
  letter-spacing: 0.04em;
}

.checkout-btn, .clear-btn {
  width: 100%;
  text-align: center;
  justify-content: center;
}

/* Checkout Modal */
.checkout-modal-backdrop {
  position: fixed;
  inset: 0;
  background: rgba(26,26,20,0.6);
  backdrop-filter: blur(6px);
  z-index: 600;
  display: flex;
  align-items: center;
  justify-content: center;
  padding: 1rem;
}

.checkout-modal {
  background: var(--vps-cream);
  border: 1px solid rgba(26,26,20,0.15);
  border-radius: 4px;
  box-shadow: var(--vps-shadow-modal);
  width: 100%;
  max-width: 560px;
  max-height: 90vh;
  overflow-y: auto;
  animation: slideUp 0.3s ease;
}

@keyframes slideUp {
  from { transform: translateY(16px); opacity: 0; }
  to { transform: translateY(0); opacity: 1; }
}

.checkout-header {
  display: flex;
  align-items: center;
  justify-content: space-between;
  padding: 1.5rem;
  border-bottom: 1px solid var(--vps-border);
}

.checkout-header h3 {
  font-size: 1.3rem;
  font-weight: 600;
}

.checkout-body {
  padding: 1.5rem;
  display: flex;
  flex-direction: column;
  gap: 0.75rem;
}

.checkout-section-title {
  font-size: 0.7rem;
  text-transform: uppercase;
  letter-spacing: 0.1em;
  color: var(--vps-ink-muted);
  margin-bottom: 0.25rem;
}

.checkout-items {
  display: flex;
  flex-direction: column;
  gap: 0.4rem;
}

.checkout-item {
  display: flex;
  justify-content: space-between;
  font-size: 0.8rem;
  padding: 0.4rem 0;
  border-bottom: 1px solid var(--vps-border);
  color: var(--vps-ink-soft);
}

.checkout-total-row {
  display: flex;
  justify-content: space-between;
  align-items: baseline;
  padding-top: 0.5rem;
}

.checkout-total-label {
  font-size: 1rem;
}

.checkout-total-val {
  font-size: 1.6rem;
  font-weight: 600;
}

.checkout-form {
  display: flex;
  flex-direction: column;
  gap: 0.6rem;
}

.form-row {
  display: grid;
  grid-template-columns: 1fr 1fr;
  gap: 0.6rem;
}

.checkout-actions {
  display: flex;
  flex-direction: column;
  gap: 0.6rem;
  margin-top: 0.5rem;
}

.buy-btn {
  width: 100%;
  text-align: center;
  justify-content: center;
  padding: 0.75rem;
  font-size: 0.85rem;
}

.buy-btn:disabled {
  opacity: 0.4;
  cursor: not-allowed;
  transform: none !important;
}

/* Success */
.success-overlay {
  position: fixed;
  inset: 0;
  background: rgba(26,26,20,0.65);
  backdrop-filter: blur(8px);
  z-index: 700;
  display: flex;
  align-items: center;
  justify-content: center;
}

.success-box {
  background: var(--vps-cream);
  border: 1px solid rgba(26,26,20,0.15);
  border-radius: 4px;
  padding: 3rem 2.5rem;
  text-align: center;
  max-width: 380px;
  box-shadow: var(--vps-shadow-modal);
  display: flex;
  flex-direction: column;
  align-items: center;
  gap: 0.75rem;
}

.success-icon {
  width: 56px;
  height: 56px;
  border-radius: 50%;
  background: rgba(139,195,74,0.2);
  border: 2px solid var(--vps-accent);
  display: flex;
  align-items: center;
  justify-content: center;
  font-size: 1.5rem;
  color: var(--vps-accent-deep);
  margin-bottom: 0.5rem;
}

.success-box h2 {
  font-size: 1.8rem;
  font-weight: 600;
}

.success-box p {
  font-size: 0.8rem;
  color: var(--vps-ink-muted);
  letter-spacing: 0.04em;
}

.success-email {
  color: var(--vps-accent-deep) !important;
}
</style>
