<template>
  <footer class="site-footer">
    <div class="container">
      <div class="footer-grid">
        <div class="footer-brand">
          <RouterLink to="/" class="footer-logo-link" aria-label="Intellireading home">
            <img src="/img/intellireading.png" alt="Intellireading" width="685" height="138" />
          </RouterLink>
          <p>
            Speed reading technology for dyslexia, ADHD and visual reading guides. Transform your ebooks with
            Metaguiding.
          </p>
        </div>

        <div class="footer-col">
          <h3>Product</h3>
          <ul>
            <li><RouterLink to="/#why">Why Intellireading</RouterLink></li>
            <li><RouterLink to="/#calibre">Calibre plugins</RouterLink></li>
            <li><RouterLink to="/#faq">FAQ</RouterLink></li>
          </ul>
        </div>

        <div class="footer-col">
          <h3>Support</h3>
          <ul>
            <li>
              <a
                href="https://go.hugobatista.com/donate-intellireading"
                class="footer-support-link"
                target="_blank"
                rel="noopener noreferrer"
              >
                Support our mission
              </a>
            </li>
            <li><RouterLink to="/terms">Terms of Service</RouterLink></li>
            <li><span>intellireading at hugobatista.com</span></li>
          </ul>
        </div>

        <div class="footer-col">
          <h3>Connect</h3>
          <ul>
            <li>
              <a href="https://go.hugobatista.com/x" target="_blank" rel="noopener noreferrer">X (Twitter)</a>
            </li>
            <li>
              <a href="https://go.hugobatista.com/gh" target="_blank" rel="noopener noreferrer">GitHub</a>
            </li>
          </ul>
        </div>
      </div>

      <div class="footer-bottom">
        <p>&copy; {{ year }} Hugo Batista. All rights reserved.</p>
        <p class="footer-version">
          v{{ version }}<span v-if="cliVersion"> — intellireading-cli v{{ cliVersion }}</span>
        </p>
      </div>
    </div>
  </footer>
</template>

<script setup>
import { onMounted, onUnmounted, ref } from 'vue'
import { RouterLink } from 'vue-router'
import pkg from '../../package.json'

const version = pkg.version
const year = new Date().getFullYear()
const cliVersion = ref('')

function onCliVersion(event) {
  cliVersion.value = event.detail.version
}

onMounted(() => {
  document.addEventListener('IntellireadingCliVersion', onCliVersion)
})

onUnmounted(() => {
  document.removeEventListener('IntellireadingCliVersion', onCliVersion)
})
</script>
