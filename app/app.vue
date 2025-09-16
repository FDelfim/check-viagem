<template>
  <div class="relative">
    <Navbar />
    <div class="min-h-[100dvh] bg-slate-100 pt-16">
      <NuxtPage />
    </div>
  </div>
</template>

<script setup lang="ts">
  import Navbar from './components/Navbar.vue'
</script>
