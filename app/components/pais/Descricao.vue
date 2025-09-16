<template>
  <Card>
    <template #title>
      <span class="flex items-center gap-1">
        <EarthIcon :size="20" class="text-blue-800" />
        Sobre {{ country }}
      </span>
    </template>
    <p class="text-gray-700">
      {{ description }}
    </p>
  </Card>
</template>

<script setup lang="ts">
  import { EarthIcon } from 'lucide-vue-next'

  defineProps({
    description: {
      type: String,
      required: true,
    },
    country: {
      type: String,
      required: true,
    },
  })
</script>
