<template>
  <header class="site-header" ref="headerRef">
    <div class="container nav">
      <RouterLink to="/" class="logo-link" aria-label="Intellireading home">
        <img src="/img/intellireading.png" alt="Intellireading" width="685" height="138" />
      </RouterLink>

      <nav aria-label="Primary">
        <ul class="nav-links" :class="{ open: mobileMenuOpen }" id="primary-nav">
          <li>
            <RouterLink to="/#why" @click="closeMobileMenu">Why Intellireading</RouterLink>
          </li>
          <li>
            <RouterLink to="/#calibre" @click="closeMobileMenu">Calibre plugins</RouterLink>
          </li>
          <li>
            <RouterLink to="/#faq" @click="closeMobileMenu">FAQ</RouterLink>
          </li>
          <li class="mobile-cta-item">
            <RouterLink to="/#upload" class="btn btn-primary btn-block" @click="closeMobileMenu">
              Process an EPUB
            </RouterLink>
          </li>
        </ul>
      </nav>

      <div class="nav-actions">
        <RouterLink to="/#upload" class="btn btn-primary nav-cta">Process an EPUB</RouterLink>
        <button
          type="button"
          class="icon-btn theme-toggle"
          :aria-label="isDark ? 'Switch to light mode' : 'Switch to dark mode'"
          :title="isDark ? 'Switch to light mode' : 'Switch to dark mode'"
          @click="toggleTheme"
        >
          <svg
            class="moon-icon"
            viewBox="0 0 24 24"
            fill="none"
            stroke="currentColor"
            stroke-width="2"
            stroke-linecap="round"
            stroke-linejoin="round"
            aria-hidden="true"
          >
            <path d="M21 12.79A9 9 0 1 1 11.21 3 7 7 0 0 0 21 12.79z"></path>
          </svg>
          <svg
            class="sun-icon"
            viewBox="0 0 24 24"
            fill="none"
            stroke="currentColor"
            stroke-width="2"
            stroke-linecap="round"
            stroke-linejoin="round"
            aria-hidden="true"
          >
            <circle cx="12" cy="12" r="4"></circle>
            <path
              d="M12 2v2M12 20v2M4.93 4.93l1.41 1.41M17.66 17.66l1.41 1.41M2 12h2M20 12h2M6.34 17.66l-1.41 1.41M19.07 4.93l-1.41 1.41"
            ></path>
          </svg>
        </button>
        <button
          type="button"
          class="icon-btn menu-toggle"
          ref="menuButtonRef"
          :aria-label="mobileMenuOpen ? 'Close menu' : 'Open menu'"
          :aria-expanded="mobileMenuOpen"
          aria-controls="primary-nav"
          @click="toggleMobileMenu"
        >
          <span></span>
          <span></span>
          <span></span>
        </button>
      </div>
    </div>
  </header>
</template>

<script setup>
import { onBeforeUnmount, onMounted, ref } from 'vue'
import { RouterLink } from 'vue-router'

const mobileMenuOpen = ref(false)
const isDark = ref(false)
const headerRef = ref(null)
const menuButtonRef = ref(null)
let mediaQuery = null
let mediaListener = null

function getSavedTheme() {
  try {
    return localStorage.getItem('theme')
  } catch (error) {
    return null
  }
}

function setSavedTheme(theme) {
  try {
    localStorage.setItem('theme', theme)
  } catch (error) {
    // Ignore storage errors in restricted browsing modes.
  }
}

function toggleMobileMenu() {
  mobileMenuOpen.value = !mobileMenuOpen.value
}

function closeMobileMenu() {
  mobileMenuOpen.value = false
}

function syncThemeFromDom() {
  isDark.value = document.documentElement.getAttribute('data-theme') === 'dark'
}

function setTheme(theme) {
  document.documentElement.setAttribute('data-theme', theme)
  setSavedTheme(theme)
  isDark.value = theme === 'dark'
}

function toggleTheme() {
  setTheme(isDark.value ? 'light' : 'dark')
}

function onDocumentKeydown(event) {
  if (event.key === 'Escape' && mobileMenuOpen.value) {
    closeMobileMenu()
    menuButtonRef.value?.focus()
  }
}

function onDocumentClick(event) {
  if (mobileMenuOpen.value && headerRef.value && !headerRef.value.contains(event.target)) {
    closeMobileMenu()
  }
}

onMounted(() => {
  syncThemeFromDom()

  mediaQuery = window.matchMedia('(prefers-color-scheme: dark)')
  mediaListener = (event) => {
    if (!getSavedTheme()) {
      const theme = event.matches ? 'dark' : 'light'
      document.documentElement.setAttribute('data-theme', theme)
      isDark.value = theme === 'dark'
    }
  }
  mediaQuery.addEventListener('change', mediaListener)
  document.addEventListener('keydown', onDocumentKeydown)
  document.addEventListener('click', onDocumentClick)
})

onBeforeUnmount(() => {
  if (mediaQuery && mediaListener) {
    mediaQuery.removeEventListener('change', mediaListener)
  }
  document.removeEventListener('keydown', onDocumentKeydown)
  document.removeEventListener('click', onDocumentClick)
})
</script>
