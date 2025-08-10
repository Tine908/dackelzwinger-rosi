<template>
  <!-- HERO -->
  <section class="relative h-[60vh] md:h-[72vh] overflow-hidden">
    <img src="/hero.jpg" class="absolute inset-0 w-full h-full object-cover object-[center_30%]"  alt="Rosi in der Natur" />
    <div class="absolute inset-0 bg-black/30"></div>

    <div class="relative z-10 h-full flex items-center">
      <div class="mx-auto max-w-6xl px-4">
        <h1 class="text-4xl md:text-6xl text-white font-serif leading-tight drop-shadow">
          Dackelzwinger <span class="text-rose">Rosi</span>
        </h1>
        <p class="font-script text-3xl text-white mt-3 max-w-3xl tracking-wide">
          Liebevolle Teckelzucht mit Herz – lerne unsere Zuchthündin Rosi kennen.
        </p>

        <div class="mt-6 flex gap-3">
          <RouterLink to="/kontakt" class="px-5 py-3 bg-moss text-white rounded-xl2 hover:opacity-90">Welpenanfrage</RouterLink>
          <RouterLink to="/rosi" class="px-5 py-3 bg-white/90 rounded-xl2 hover:bg-white">Mehr über Rosi</RouterLink>
        </div>
      </div>
    </div>
  </section>

  <!-- SPLIT-TEASER -->
  <section class="mx-auto max-w-6xl px-4 mt-16 grid md:grid-cols-2 gap-10 items-center">
    <div class="grid grid-cols-2 gap-4">
      <img src="/teaser-oval.jpg" class="rounded-xl2 aspect-[4/5] object-cover" loading="lazy" alt="Rosi Portrait" />
      <img src="/teaser-2.jpg" class="rounded-xl2 aspect-[4/5] object-cover" loading="lazy" alt="Rosi in Bewegung" />
      <img src="/teaser-3.jpg" class="rounded-xl2 aspect-[4/5] object-cover col-span-2" loading="lazy" alt="Rosi Outdoor" />
    </div>

    <div class="bg-[#D9DDE0] p-8 rounded-xl2">
      <h2 class="font-serif text-3xl mb-3">Weil diese Momente zu gut sind</h2>
      <p class="text-brown/90">
        Rosi ist das Herz unseres Zwingers. Gesundheit, Wesen und Alltagstauglichkeit
        stehen bei uns an erster Stelle. Entdecke ihre Geschichte, Meilensteine
        und geplante Würfe.
      </p>
      <RouterLink to="/wuerfe" class="inline-block mt-5 px-4 py-2 border rounded-xl2 hover:bg-white">
        Würfe & Planung
      </RouterLink>
    </div>
  </section>

  <!-- 3 KACHELN -->
  <section class="mx-auto max-w-6xl px-4 mt-16 grid md:grid-cols-3 gap-6">
    <RouterLink to="/galerie" class="group block">
      <img src="/kachel1.jpg" class="rounded-xl2 aspect-square object-cover" loading="lazy" alt="Galerie Vorschau" />
      <div class="mt-3 text-center group-hover:underline">Die Galerie</div>
    </RouterLink>

    <RouterLink to="/wuerfe" class="group block">
      <img src="/kachel2.jpg" class="rounded-xl2 aspect-square object-cover" loading="lazy" alt="Würfe Vorschau" />
      <div class="mt-3 text-center group-hover:underline">Würfe & Planung</div>
    </RouterLink>

    <RouterLink to="/ueber-uns" class="group block">
      <img src="/kachel3.jpg" class="rounded-xl2 aspect-square object-cover" loading="lazy" alt="Über uns Vorschau" />
      <div class="mt-3 text-center group-hover:underline">Über uns</div>
    </RouterLink>
  </section>

  <div class="h-12"></div>
</template>

<script setup>
// keine Logik nötig
</script>


















