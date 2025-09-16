<template>
  <div
    class="bg-white shadow-md rounded-lg p-6"
    :class="
      animate ? 'shadow-2xl transition-transform duration-300 hover:scale-105 hover:rotate-1' : ''
    "
  >
    <h2 class="text-lg font-semibold mb-4" v-if="$slots.title">
      <slot name="title" />
      <hr class="my-2 text-gray-200" />
    </h2>
    <div v-if="$slots.default">
      <slot> Card body content </slot>
    </div>
  </div>
</template>

<script lang="ts" setup>
  defineProps({
    animate: {
      type: Boolean,
      default: false,
    },
  })
</script>
