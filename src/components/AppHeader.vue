<template>
  <header class="vps-header">
    <div class="header-inner">
      <!-- Logo -->
      <router-link to="/catalog" class="vps-logo">
        <span class="logo-vps">VPS</span>
        <span class="logo-full">Vue Product Showcase</span>
      </router-link>

      <!-- Nav -->
      <nav class="vps-nav">
        <router-link to="/catalog" class="nav-link">Catálogo</router-link>
        <span class="nav-divider">·</span>
        <span class="user-name">{{ authStore.user?.name }}</span>
      </nav>

      <!-- Acciones -->
      <div class="header-actions">
        <!-- Favoritos badge -->
        <button class="action-btn" title="Favoritos">
          <svg width="18" height="18" fill="none" stroke="currentColor" stroke-width="1.5" viewBox="0 0 24 24">
            <path d="M20.84 4.61a5.5 5.5 0 0 0-7.78 0L12 5.67l-1.06-1.06a5.5 5.5 0 0 0-7.78 7.78l1.06 1.06L12 21.23l7.78-7.78 1.06-1.06a5.5 5.5 0 0 0 0-7.78z"/>
          </svg>
          <span v-if="favCount > 0" class="action-badge">{{ favCount }}</span>
        </button>

        <!-- Carrito -->
        <button class="action-btn cart-btn" @click="cartStore.toggleCart()" title="Carrito">
          <svg width="18" height="18" fill="none" stroke="currentColor" stroke-width="1.5" viewBox="0 0 24 24">
            <circle cx="9" cy="21" r="1"/><circle cx="20" cy="21" r="1"/>
            <path d="M1 1h4l2.68 13.39a2 2 0 0 0 2 1.61h9.72a2 2 0 0 0 2-1.61L23 6H6"/>
          </svg>
          <span v-if="cartStore.totalItems > 0" class="action-badge cart-badge">{{ cartStore.totalItems }}</span>
        </button>

        <!-- Logout -->
        <button class="action-btn logout-btn" @click="handleLogout" title="Cerrar sesión">
          <svg width="18" height="18" fill="none" stroke="currentColor" stroke-width="1.5" viewBox="0 0 24 24">
            <path d="M9 21H5a2 2 0 0 1-2-2V5a2 2 0 0 1 2-2h4"/>
            <polyline points="16 17 21 12 16 7"/>
            <line x1="21" y1="12" x2="9" y2="12"/>
          </svg>
        </button>
      </div>
    </div>
  </header>
</template>

<script setup>
import { computed } from 'vue'
import { useRouter } from 'vue-router'
import { useAuthStore } from '@/stores/auth'
import { useCartStore } from '@/stores/cart'
import { useFavoritesStore } from '@/stores/favorites'

const authStore = useAuthStore()
const cartStore = useCartStore()
const favStore = useFavoritesStore()
const router = useRouter()

const favCount = computed(() => favStore.count)

function handleLogout() {
  authStore.logout()
  cartStore.clearCart()
  router.push('/')
}
</script>

<style scoped>
.vps-header {
  position: sticky;
  top: 0;
  z-index: 100;
  background: rgba(213, 237, 166, 0.88);
  backdrop-filter: blur(12px);
  -webkit-backdrop-filter: blur(12px);
  border-bottom: 1px solid var(--vps-border);
  box-shadow: 0 1px 16px rgba(26,26,20,0.07);
}

.header-inner {
  max-width: 1400px;
  margin: 0 auto;
  padding: 0 2rem;
  height: 64px;
  display: flex;
  align-items: center;
  justify-content: space-between;
  gap: 1.5rem;
}

.vps-logo {
  text-decoration: none;
  display: flex;
  align-items: baseline;
  gap: 0.6rem;
}

.logo-vps {
  font-family: var(--font-display);
  font-size: 1.5rem;
  font-weight: 600;
  color: var(--vps-ink);
  letter-spacing: 0.12em;
}

.logo-full {
  font-family: var(--font-mono);
  font-size: 0.65rem;
  color: var(--vps-ink-muted);
  letter-spacing: 0.1em;
  text-transform: uppercase;
}

.vps-nav {
  display: flex;
  align-items: center;
  gap: 0.75rem;
  font-size: 0.82rem;
}

.nav-link {
  color: var(--vps-ink-soft);
  text-decoration: none;
  letter-spacing: 0.06em;
  text-transform: uppercase;
  font-size: 0.78rem;
  transition: var(--transition);
}
.nav-link:hover, .nav-link.router-link-active {
  color: var(--vps-ink);
}

.nav-divider {
  color: var(--vps-border);
}

.user-name {
  color: var(--vps-ink-muted);
  font-size: 0.78rem;
  font-family: var(--font-mono);
}

.header-actions {
  display: flex;
  align-items: center;
  gap: 0.5rem;
}

.action-btn {
  position: relative;
  background: none;
  border: none;
  cursor: pointer;
  color: var(--vps-ink-soft);
  padding: 0.4rem;
  border-radius: 4px;
  transition: var(--transition);
  display: flex;
  align-items: center;
  justify-content: center;
}
.action-btn:hover {
  color: var(--vps-ink);
  background: rgba(26,26,20,0.06);
}

.action-badge {
  position: absolute;
  top: -2px;
  right: -2px;
  background: var(--vps-ink);
  color: var(--vps-base-light);
  font-size: 0.6rem;
  font-family: var(--font-mono);
  min-width: 16px;
  height: 16px;
  border-radius: 8px;
  display: flex;
  align-items: center;
  justify-content: center;
  padding: 0 3px;
}

.cart-badge {
  background: var(--vps-accent-deep);
}

.logout-btn:hover {
  color: #8B3A0C;
  background: rgba(180,100,60,0.1);
}
</style>
