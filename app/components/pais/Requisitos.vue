<template>
  <Card>
    <template #title>
      <span class="flex items-center gap-1">
        <MapPinCheckInside :size="20" class="text-blue-800" />
        Requisitos de Entrada
      </span>
    </template>
    <div class="flex gap-2">
      <div>
        <h3 class="text-md font-semibold">Visto</h3>
        <p class="text-gray-700 mb-4">
          {{ country.visa_description }}
        </p>
      </div>
    </div>
    <div class="flex gap-2">
      <div>
        <h3 class="text-md font-semibold">Seguro Viagem</h3>
        <p class="text-gray-700">
          {{ country.life_insurance_description }}
        </p>
      </div>
    </div>
  </Card>
</template>

<script setup lang="ts">
  import { MapPinCheckInside } from 'lucide-vue-next'

  const { country } = defineProps({
    country: {
      type: Object as () => {
        visa_required: boolean
        visa_description: string
        life_insurance_required: boolean
        life_insurance_description: string
      },
      required: true,
    },
  })
</script>
