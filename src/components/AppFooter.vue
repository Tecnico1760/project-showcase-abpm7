<template>
  <footer class="vps-footer">
    <div class="footer-inner">
      <div class="footer-brand">
        <span class="footer-logo font-display">VPS</span>
        <span class="footer-tagline">Vue Product Showcase — Alta Fidelidad</span>
      </div>
      <div class="footer-meta">
        <span class="font-mono">© {{ year }} VPS · Todos los derechos reservados</span>
        <span class="footer-dot">·</span>
        <span class="font-mono">Vue 3 + Pinia + Vite</span>
      </div>
    </div>
  </footer>
</template>

<script setup>
const year = new Date().getFullYear()
</script>

<style scoped>
.vps-footer {
  background: var(--vps-base-dark);
  border-top: 1px solid var(--vps-border);
  padding: 2rem 0;
  margin-top: auto;
}

.footer-inner {
  max-width: 1400px;
  margin: 0 auto;
  padding: 0 2rem;
  display: flex;
  align-items: center;
  justify-content: space-between;
  flex-wrap: wrap;
  gap: 1rem;
}

.footer-brand {
  display: flex;
  align-items: baseline;
  gap: 0.75rem;
}

.footer-logo {
  font-size: 1.2rem;
  font-weight: 600;
  letter-spacing: 0.15em;
  color: var(--vps-ink);
}

.footer-tagline {
  font-size: 0.75rem;
  color: var(--vps-ink-muted);
  letter-spacing: 0.04em;
}

.footer-meta {
  display: flex;
  align-items: center;
  gap: 0.5rem;
  font-size: 0.7rem;
  color: var(--vps-ink-muted);
}

.footer-dot {
  opacity: 0.4;
}
</style>
