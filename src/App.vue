<template>
  <div class="min-h-screen flex flex-col">
    <HeaderNav />
    <main class="flex-1">
      <RouterView />
    </main>
    <SiteFooter />
  </div>
</template>

<script setup>
import HeaderNav from './components/HeaderNav.vue'
import SiteFooter from './components/SiteFooter.vue'
</script>

<style>
/* alte Demo-Styles entfernen – hier nichts nötig */
</style>
