// stores/auth.js
import { defineStore } from 'pinia'
import { ref, computed } from 'vue'

export const useAuthStore = defineStore('auth', () => {
  const user = ref(null)
  const loginError = ref('')
  const isLoading = ref(false)

  // Credenciales de demo
  const DEMO_USERS = [
    { email: 'admin@vps.com', password: 'vps2024', name: 'Admin VPS' },
    { email: 'admin@gmail.com', password: '123456', name: 'Demo User' }
  ]

  const isAuthenticated = computed(() => !!user.value)

  async function login(email, password) {
    isLoading.value = true
    loginError.value = ''

    // Simula llamada asíncrona
    await new Promise(r => setTimeout(r, 900))

    const found = DEMO_USERS.find(
      u => u.email === email && u.password === password
    )

    if (found) {
      user.value = { email: found.email, name: found.name }
      isLoading.value = false
      return true
    } else {
      loginError.value = 'Credenciales incorrectas. Por favor, inténtalo de nuevo.'
      isLoading.value = false
      return false
    }
  }

  function logout() {
    user.value = null
    loginError.value = ''
  }

  function clearError() {
    loginError.value = ''
  }

  return { user, loginError, isLoading, isAuthenticated, login, logout, clearError }
})
