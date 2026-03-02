<template>
  <div id="vps-app" :class="{ 'login-error-mode': loginFailed }">
    <!-- Header solo cuando está autenticado -->
    <AppHeader v-if="isAuthenticated" />

    <!-- Transición de página -->
    <router-view v-slot="{ Component }">
      <transition name="page" mode="out-in">
        <component :is="Component" />
      </transition>
    </router-view>

    <!-- Footer solo cuando está autenticado -->
    <AppFooter v-if="isAuthenticated" />

    <!-- Cart Drawer -->
    <CartDrawer v-if="isAuthenticated" />
  </div>
</template>

<script setup>
import { computed } from 'vue'
import { useAuthStore } from '@/stores/auth'
import AppHeader from '@/components/AppHeader.vue'
import AppFooter from '@/components/AppFooter.vue'
import CartDrawer from '@/components/CartDrawer.vue'

const authStore = useAuthStore()
const isAuthenticated = computed(() => authStore.isAuthenticated)
const loginFailed = computed(() => !!authStore.loginError)
</script>

<style>
.login-error-mode {
  background-color: #EDE0A6 !important;
  transition: background-color 0.6s ease;
}
</style>
