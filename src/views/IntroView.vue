<template>
  <div class="intro-view" :class="{ 'error-bg': authStore.loginError }">

    <!-- Fase 1: VPS dorado, sube y se desvanece con puntitos -->
    <div v-if="phase === 'initials'" class="initials-scene">
      <span class="initials-big font-display" :class="{ visible: initialsBigVisible, leaving: initialsLeaving }">VPS</span>
      <div class="dots-container" :class="{ visible: dotsVisible }">
        <span class="dot"></span>
        <span class="dot"></span>
        <span class="dot"></span>
      </div>
    </div>

    <!-- Fase 2: Typewriter -->
    <transition name="intro-fade">
      <div v-if="phase === 'typewriter'" class="typewriter-scene">
        <div class="typewriter-line font-display">
          <span class="typed-text">{{ typedText }}</span>
          <span class="cursor" :class="{ blink: cursorBlink }">|</span>
        </div>
      </div>
    </transition>

    <!-- Fase 3: Login -->
    <transition name="login-enter">
      <div v-if="phase === 'login'" class="login-scene">
        <!-- Header flotante con logo -->
        <div class="login-brand">
          <h1 class="login-logo font-display">VPS</h1>
          <p class="login-subtitle font-mono">Vue Product Showcase</p>
        </div>

        <!-- Formulario de login -->
        <div class="login-card">
          <div class="login-card-header">
            <h2 class="login-card-title font-display">Iniciar Sesión</h2>
            <p class="login-card-desc font-mono">Accede al catálogo de alta fidelidad</p>
          </div>

          <!-- Error message -->
          <transition name="error-slide">
            <div v-if="authStore.loginError" class="login-error">
              <svg width="14" height="14" fill="none" stroke="currentColor" stroke-width="2" viewBox="0 0 24 24">
                <circle cx="12" cy="12" r="10"/><line x1="12" y1="8" x2="12" y2="12"/><line x1="12" y1="16" x2="12.01" y2="16"/>
              </svg>
              <span>{{ authStore.loginError }}</span>
              <span class="retry-hint">— Puede intentarlo nuevamente</span>
            </div>
          </transition>

          <form class="login-form" @submit.prevent="handleLogin">
            <div class="form-group">
              <label class="form-label font-mono">Correo electrónico</label>
              <div class="input-with-icon">
                <svg class="input-icon" width="14" height="14" fill="none" stroke="currentColor" stroke-width="2" viewBox="0 0 24 24">
                  <path d="M4 4h16c1.1 0 2 .9 2 2v12c0 1.1-.9 2-2 2H4c-1.1 0-2-.9-2-2V6c0-1.1.9-2 2-2z"/>
                  <polyline points="22,6 12,13 2,6"/>
                </svg>
                <input
                  v-model="credentials.email"
                  type="email"
                  class="input-vps"
                  placeholder="tu@correo.com"
                  required
                  :disabled="authStore.isLoading"
                  autocomplete="email"
                />
              </div>
            </div>

            <div class="form-group">
              <label class="form-label font-mono">Contraseña</label>
              <div class="input-with-icon">
                <svg class="input-icon" width="14" height="14" fill="none" stroke="currentColor" stroke-width="2" viewBox="0 0 24 24">
                  <rect x="3" y="11" width="18" height="11" rx="2" ry="2"/>
                  <path d="M7 11V7a5 5 0 0 1 10 0v4"/>
                </svg>
                <input
                  v-model="credentials.password"
                  :type="showPassword ? 'text' : 'password'"
                  class="input-vps"
                  placeholder="••••••••"
                  required
                  :disabled="authStore.isLoading"
                  autocomplete="current-password"
                />
                <button type="button" class="toggle-pwd" @click="showPassword = !showPassword" tabindex="-1">
                  <svg v-if="!showPassword" width="13" height="13" fill="none" stroke="currentColor" stroke-width="2" viewBox="0 0 24 24">
                    <path d="M1 12s4-8 11-8 11 8 11 8-4 8-11 8-11-8-11-8z"/>
                    <circle cx="12" cy="12" r="3"/>
                  </svg>
                  <svg v-else width="13" height="13" fill="none" stroke="currentColor" stroke-width="2" viewBox="0 0 24 24">
                    <path d="M17.94 17.94A10.07 10.07 0 0 1 12 20c-7 0-11-8-11-8a18.45 18.45 0 0 1 5.06-5.94"/><path d="M9.9 4.24A9.12 9.12 0 0 1 12 4c7 0 11 8 11 8a18.5 18.5 0 0 1-2.16 3.19"/><line x1="1" y1="1" x2="23" y2="23"/>
                  </svg>
                </button>
              </div>
            </div>

            <!-- Hint de demo -->
            <div class="login-hint font-mono">
              Demo: <span>admin@vps.com</span> / <span>vps2024</span>
            </div>

            <button type="submit" class="btn-vps login-btn" :disabled="authStore.isLoading">
              <span v-if="authStore.isLoading" class="loading-dots">
                <span></span><span></span><span></span>
              </span>
              <span v-else>Entrar al catálogo</span>
            </button>
          </form>
        </div>
      </div>
    </transition>
  </div>
</template>

<script setup>
import { ref, onMounted, onUnmounted } from 'vue'
import { useRouter } from 'vue-router'
import { useAuthStore } from '@/stores/auth'

const authStore = useAuthStore()
const router = useRouter()

const phase = ref('initials')
const initialsBigVisible = ref(false)
const initialsLeaving = ref(false)
const dotsVisible = ref(false)
const typedText = ref('')
const cursorBlink = ref(true)
const showPassword = ref(false)
const credentials = ref({ email: '', password: '' })

const TYPEWRITER_TEXT = 'VUE PRODUCT SHOWCASE'
let timers = []

function addTimer(fn, ms) {
  const t = setTimeout(fn, ms)
  timers.push(t)
  return t
}

onMounted(() => {
  if (authStore.isAuthenticated) {
    router.push('/catalog')
    return
  }
  runIntroSequence()
})

onUnmounted(() => {
  timers.forEach(clearTimeout)
})

function runIntroSequence() {
  // VPS dorado aparece
  addTimer(() => { initialsBigVisible.value = true }, 500)
  // Sube y se desvanece, aparecen puntitos
  addTimer(() => {
    initialsLeaving.value = true
    dotsVisible.value = true
  }, 2500)
  // Puntitos desaparecen, cambiar fase
  addTimer(() => {
    dotsVisible.value = false
    phase.value = 'typewriter'
  }, 2900)

  // Typewriter
  let charIdx = 0
  function typeNextChar() {
    if (charIdx < TYPEWRITER_TEXT.length) {
      typedText.value += TYPEWRITER_TEXT[charIdx]
      charIdx++
      addTimer(typeNextChar, 65 + Math.random() * 50)
    } else {
      // Pausa y deslizar a login
      addTimer(() => { phase.value = 'login' }, 800)
    }
  }
  addTimer(typeNextChar, 3100)
}

async function handleLogin() {
  authStore.clearError()
  const ok = await authStore.login(credentials.value.email, credentials.value.password)
  if (ok) {
    router.push('/catalog')
  }
}
</script>

<style scoped>
.intro-view {
  min-height: 100vh;
  display: flex;
  align-items: center;
  justify-content: center;
  background-color: var(--vps-base);
  transition: background-color 0.7s ease;
  overflow: hidden;
  position: relative;
}

.intro-view::before {
  content: '';
  position: absolute;
  inset: 0;
  background:
    radial-gradient(ellipse at 20% 50%, rgba(139,195,74,0.18) 0%, transparent 60%),
    radial-gradient(ellipse at 80% 20%, rgba(213,237,166,0.3) 0%, transparent 50%);
  pointer-events: none;
}

.error-bg {
  background-color: #EDE0A6 !important;
}

/* ─── Fase Iniciales ─── */
.initials-scene {
  position: absolute;
  inset: 0;
  display: flex;
  flex-direction: column;
  align-items: center;
  justify-content: center;
  gap: 1.5rem;
}

.initials-big {
  font-size: clamp(5rem, 18vw, 12rem);
  font-weight: 600;
  letter-spacing: 0.15em;
  color: var(--vps-gold-light);
  text-shadow:
    0 0 40px rgba(212, 175, 55, 0.4),
    0 2px 8px rgba(184, 150, 12, 0.3);
  opacity: 0;
  transform: translateY(30px) scale(0.95);
  transition: opacity 0.9s ease, transform 0.9s cubic-bezier(0.16, 1, 0.3, 1);
  line-height: 1;
  will-change: transform, opacity;
}

.initials-big.visible {
  opacity: 1;
  transform: translateY(0) scale(1);
  animation: float-gold 2s ease-in-out infinite 1.9s;
}

.initials-big.leaving {
  animation: rise-dissolve 1s cubic-bezier(0.4, 0, 0.2, 1) forwards;
}

@keyframes float-gold {
  0%, 100% { transform: translateY(0); }
  50%       { transform: translateY(-34px); }
}

@keyframes rise-dissolve {
  0%   { opacity: 1; transform: translateY(0); }
  100% { opacity: 0; transform: translateY(-320px); }
}

/* ─── Puntitos ─── */
.dots-container {
  display: flex;
  gap: 10px;
  align-items: center;
  opacity: 0;
  transition: opacity 1.3s ease;
}

.dots-container.visible {
  opacity: 1;
}

.dot {
  width: 6px;
  height: 6px;
  border-radius: 50%;
  background: var(--vps-ink);
  animation: dot-fade 0.9s ease-in-out infinite;
}

.dot:nth-child(2) { animation-delay: 0.2s; }
.dot:nth-child(3) { animation-delay: 0.4s; }

@keyframes dot-fade {
  0%, 100% { opacity: 0.2; transform: scale(0.7); }
  50%       { opacity: 1;   transform: scale(1); }
}

/* Transición fase iniciales (ya no se usa transition de Vue, pero mantenemos por si acaso) */
.intro-fade-enter-active, .intro-fade-leave-active {
  transition: opacity 0.5s ease, transform 0.5s ease;
}
.intro-fade-enter-from, .intro-fade-leave-to {
  opacity: 0;
  transform: translateY(-20px);
}

/* ─── Fase Typewriter ─── */
.typewriter-scene {
  position: absolute;
  inset: 0;
  display: flex;
  align-items: center;
  justify-content: center;
}

.typewriter-line {
  font-size: clamp(1.5rem, 5vw, 3.5rem);
  font-weight: 300;
  letter-spacing: 0.2em;
  color: var(--vps-ink);
  text-align: center;
}

.typed-text {
  display: inline;
}

.cursor {
  display: inline-block;
  color: var(--vps-accent-deep);
  margin-left: 2px;
  animation: blink-cursor 0.8s step-end infinite;
}

@keyframes blink-cursor {
  50% { opacity: 0; }
}

/* ─── Fase Login ─── */
.login-enter-enter-active {
  transition: opacity 0.6s ease, transform 0.6s ease;
}
.login-enter-enter-from {
  opacity: 0;
  transform: translateY(24px);
}

.login-scene {
  width: 100%;
  display: flex;
  flex-direction: column;
  align-items: center;
  padding: 2rem 1rem;
  gap: 2rem;
}

.login-brand {
  text-align: center;
  animation: slideDownFade 0.6s ease both;
}

.login-logo {
  font-size: 3rem;
  font-weight: 600;
  letter-spacing: 0.25em;
  color: var(--vps-ink);
  line-height: 1;
}

.login-subtitle {
  font-size: 0.68rem;
  letter-spacing: 0.2em;
  text-transform: uppercase;
  color: var(--vps-ink-muted);
  margin-top: 0.25rem;
}

@keyframes slideDownFade {
  from { opacity: 0; transform: translateY(-12px); }
  to { opacity: 1; transform: translateY(0); }
}

/* Card */
.login-card {
  background: rgba(250,250,244,0.9);
  backdrop-filter: blur(12px);
  -webkit-backdrop-filter: blur(12px);
  border: 1px solid rgba(26,26,20,0.12);
  border-radius: 4px;
  box-shadow: var(--vps-shadow-modal);
  padding: 2.5rem;
  width: 100%;
  max-width: 420px;
  animation: slideUpFade 0.7s ease 0.15s both;
}

@keyframes slideUpFade {
  from { opacity: 0; transform: translateY(20px); }
  to { opacity: 1; transform: translateY(0); }
}

.login-card-header {
  text-align: center;
  margin-bottom: 1.75rem;
}

.login-card-title {
  font-size: 1.5rem;
  font-weight: 600;
  color: var(--vps-ink);
}

.login-card-desc {
  font-size: 0.68rem;
  letter-spacing: 0.08em;
  color: var(--vps-ink-muted);
  margin-top: 0.35rem;
  text-transform: uppercase;
}

/* Error */
.error-slide-enter-active, .error-slide-leave-active {
  transition: opacity 0.3s ease, transform 0.3s ease, max-height 0.3s ease;
  overflow: hidden;
  max-height: 80px;
}
.error-slide-enter-from, .error-slide-leave-to {
  opacity: 0;
  transform: translateY(-8px);
  max-height: 0;
}

.login-error {
  background: rgba(237, 180, 100, 0.25);
  border: 1px solid var(--vps-error-border);
  border-radius: 2px;
  padding: 0.65rem 1rem;
  font-size: 0.78rem;
  color: #7A5A00;
  display: flex;
  align-items: center;
  gap: 0.5rem;
  margin-bottom: 1rem;
  flex-wrap: wrap;
}

.retry-hint {
  font-style: italic;
  opacity: 0.75;
  font-size: 0.72rem;
}

/* Formulario */
.login-form {
  display: flex;
  flex-direction: column;
  gap: 1rem;
}

.form-group {
  display: flex;
  flex-direction: column;
  gap: 0.35rem;
}

.form-label {
  font-size: 0.68rem;
  text-transform: uppercase;
  letter-spacing: 0.1em;
  color: var(--vps-ink-muted);
}

.input-with-icon {
  position: relative;
}

.input-icon {
  position: absolute;
  left: 0.75rem;
  top: 50%;
  transform: translateY(-50%);
  color: var(--vps-ink-muted);
  pointer-events: none;
}

.input-with-icon .input-vps {
  padding-left: 2.2rem;
  padding-right: 2.2rem;
}

.toggle-pwd {
  position: absolute;
  right: 0.75rem;
  top: 50%;
  transform: translateY(-50%);
  background: none;
  border: none;
  cursor: pointer;
  color: var(--vps-ink-muted);
  display: flex;
  align-items: center;
  padding: 0;
  transition: var(--transition);
}
.toggle-pwd:hover { color: var(--vps-ink); }

.login-hint {
  font-size: 0.65rem;
  color: var(--vps-ink-muted);
  letter-spacing: 0.04em;
  text-align: center;
  padding: 0.4rem 0;
}

.login-hint span {
  color: var(--vps-accent-deep);
  font-weight: 500;
}

.login-btn {
  width: 100%;
  text-align: center;
  justify-content: center;
  padding: 0.75rem;
  font-size: 0.82rem;
  margin-top: 0.25rem;
  display: flex;
  align-items: center;
}

.login-btn:disabled {
  opacity: 0.7;
  cursor: wait;
  transform: none !important;
}

/* Loading dots */
.loading-dots {
  display: flex;
  align-items: center;
  gap: 4px;
}
.loading-dots span {
  width: 5px;
  height: 5px;
  border-radius: 50%;
  background: var(--vps-base-light);
  animation: dot-pulse 1.2s ease-in-out infinite;
}
.loading-dots span:nth-child(2) { animation-delay: 0.2s; }
.loading-dots span:nth-child(3) { animation-delay: 0.4s; }

@keyframes dot-pulse {
  0%, 80%, 100% { transform: scale(0.7); opacity: 0.5; }
  40% { transform: scale(1); opacity: 1; }
}
</style>