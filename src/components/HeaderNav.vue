<template>
  <header class="sticky top-0 z-40 bg-cream/90 backdrop-blur border-b">
    <div class="mx-auto max-w-6xl px-4 h-16 flex items-center justify-between">
      <!-- Logo/Name -->
      <RouterLink to="/" class="font-serif text-xl font-semibold tracking-wide hover:opacity-90">
        Rosi
      </RouterLink>

      <!-- Desktop-Navigation -->
      <nav class="hidden md:flex gap-6 items-center">
        <RouterLink
            v-for="l in links" :key="l.to" :to="l.to"
            class="hover:text-moss transition-colors"
            :class="isActive(l.to) ? 'text-moss font-semibold' : ''"
        >
          {{ l.label }}
        </RouterLink>
        <RouterLink
            to="/kontakt"
            class="px-3 py-2 rounded-xl2 bg-moss text-white hover:opacity-90 transition-opacity"
        >
          Welpenanfrage
        </RouterLink>
      </nav>

      <!-- Hamburger (mobil) -->
      <button
          class="md:hidden inline-flex items-center justify-center w-10 h-10 rounded-lg border"
          @click="open = true" :aria-expanded="open" aria-label="Menü öffnen"
      >
        <svg width="22" height="22" viewBox="0 0 24 24" fill="none" aria-hidden="true">
          <path d="M3 6h18M3 12h18M3 18h18" stroke="currentColor" stroke-width="2" stroke-linecap="round"/>
        </svg>
      </button>
    </div>

    <!-- Off-Canvas Menü -->
    <transition name="fade">
      <div v-if="open" class="fixed inset-0 z-50" @keydown.esc="open=false">
        <div class="absolute inset-0 bg-black/40" @click="open=false"></div>

        <aside class="absolute right-0 top-0 h-full w-72 bg-cream shadow-xl p-6 flex flex-col">
          <div class="flex items-center justify-between">
            <span class="font-serif text-xl">Navigation</span>
            <button class="w-9 h-9 rounded-lg border" @click="open=false" aria-label="Menü schließen">✕</button>
          </div>

          <nav class="mt-4 flex-1 flex flex-col text-lg">
            <RouterLink
                v-for="l in links" :key="l.to" :to="l.to"
                class="py-3 border-b hover:text-moss transition-colors"
                :class="isActive(l.to) ? 'text-moss font-semibold' : ''"
                @click="open=false"
            >
              {{ l.label }}
            </RouterLink>

            <RouterLink
                to="/kontakt"
                class="mt-6 px-3 py-3 rounded-xl2 bg-moss text-white text-center hover:opacity-90 transition-opacity"
                @click="open=false"
            >
              Welpenanfrage
            </RouterLink>
          </nav>

          <div class="text-xs text-brown/70">© {{ new Date().getFullYear() }} Rosi</div>
        </aside>
      </div>
    </transition>
  </header>
</template>

<script setup>

import { ref } from 'vue'
import { useRoute } from 'vue-router'

const route = useRoute()
const open = ref(false)

const links = [
  { to: '/rosi',      label: 'Rosi' },
  { to: '/wuerfe',    label: 'Würfe' },
  { to: '/galerie',   label: 'Galerie' },
  { to: '/ueber-uns', label: 'Über uns' },
]

function isActive(path) {
  // markiert sowohl exakten Pfad als auch Unterseiten (z. B. /wuerfe/b-2025)
  return route.path === path || route.path.startsWith(path + '/')
}
</script>

<style>
.fade-enter-active, .fade-leave-active { transition: opacity .2s }
.fade-enter-from, .fade-leave-to { opacity: 0 }
</style>














