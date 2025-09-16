<template>
  <Card>
    <template #title>
      <div class="flex items-center gap-1 text-xl font-semibold">
        <Info class="text-blue-900" :size="20" />
        Informações básicas
      </div>
    </template>
    <div>
      <div class="flex justify-between py-2">
        <span class="font-semibold text-gray-700">Capital</span>
        <span class="text-gray-600">{{ country.capital }}</span>
      </div>
      <div class="flex justify-between py-2">
        <span class="font-semibold text-gray-700">Fuso Horário</span>
        <span class="text-gray-600">{{ country.time_zone }}</span>
      </div>
      <div class="flex justify-between py-2">
        <span class="font-semibold text-gray-700">Moeda</span>
        <span class="text-gray-600">{{ country.currency }}</span>
      </div>
      <div class="flex justify-between py-2">
        <span class="font-semibold text-gray-700">Idioma</span>
        <span class="text-gray-600">{{ country.language }}</span>
      </div>
    </div>
  </Card>
</template>

<script setup lang="ts">
import { Info } from 'lucide-vue-next'

  defineProps({
    country: {
      type: Object as () => {
        capital: string
        time_zone: string
        currency: string
        language: string
      },
      required: true,   
    },
  })
</script>