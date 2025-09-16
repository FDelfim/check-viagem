<template>
  <div class="bg-white">
    <div class="container px-4 mx-auto py-4">
      <div class="flex items-center gap-4 mb-4">
        <span class="min-h-32 min-w-32 shadow-md flex items-center justify-center rounded-lg">
          <span v-html="country.flag"></span>
        </span>
        <h1 class="text-6xl font-bold">
          {{ country.name }} <span class="text-3xl text-gray-500">{{ country.acronym }}</span>
        </h1>
      </div>
      <h3 class="text-md lg:text-lg mt-4">
        Descubra informações essenciais para planejar sua viagem a {{ country.name }}!
        <br />
        Aproveite dicas e ferramentas para tornar sua experiência inesquecível!
      </h3>
    </div>
    <hr class="h-1 border-0 rounded bg-gradient-to-r from-blue-800 to-cyan-500 mt-4" />
  </div>
</template>

<script setup lang="ts">
  const { country } = defineProps({
    country: {
      type: Object as () => {
        name: string
        acronym: string
        flag: string
      },
      required: true,
    },
  })
</script>
