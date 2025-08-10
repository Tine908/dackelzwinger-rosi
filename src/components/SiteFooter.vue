<template>
  <footer class="mt-16 border-t">
    <div class="mx-auto max-w-6xl px-4 py-10 grid gap-6 md:grid-cols-3">
      <div>
        <div class="font-serif text-lg">Dackelzwinger Rosi</div>
        <p class="text-sm mt-2">Mit Herz gezüchtet.</p>
      </div>
      <nav class="flex gap-4 md:justify-center">
        <RouterLink to="/impressum" class="underline">Impressum</RouterLink>
        <RouterLink to="/datenschutz" class="underline">Datenschutz</RouterLink>
      </nav>
      <div class="md:text-right text-sm">© {{ new Date().getFullYear() }} Rosi</div>
    </div>
  </footer>
</template>
