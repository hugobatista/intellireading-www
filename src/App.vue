<template>
  <div class="site-shell">
    <a class="skip-link" href="#main">Skip to content</a>
    <HeaderNav />
    <main id="main">
      <router-view />
    </main>
    <FooterSection />
  </div>
</template>

<script setup>
import HeaderNav from './components/HeaderNav.vue'
import FooterSection from './components/FooterSection.vue'
</script>
