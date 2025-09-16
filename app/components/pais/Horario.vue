<template>
  <Card>
    <template #title>
      <div class="flex items-center gap-1 text-xl font-semibold">
        <Clock class="text-blue-900" :size="20" />
        Qual o horário atual em {{ capital }}?
      </div>
    </template>
    <div class="flex flex-col justify-center items-center py-4">
      <div
        class="bg-gray-900 text-white rounded-lg px-6 py-2 text-3xl font-mono tracking-widest shadow-md min-w-44 text-center"
      >
        {{ currentTime }}
      </div>
      <div class="mt-2 text-gray-700 text-lg font-mono">
        {{ currentDate }}
      </div>
    </div>
  </Card>
</template>

<script setup lang="ts">
import { Clock } from 'lucide-vue-next'

  const { timeZone } = defineProps({
    capital: {
      type: String,
      required: true,
    },
    timeZone: {
      type: String,
      required: false,
    },
  })

  const currentTime = ref(
    new Intl.DateTimeFormat('pt-BR', {
      hour: '2-digit',
      minute: '2-digit',
      second: '2-digit',
      hour12: false,
      timeZone: timeZone,
    }).format(new Date())
  )

  const currentDate = ref(
    new Intl.DateTimeFormat('pt-BR', {
      day: '2-digit',
      month: 'long',
      year: 'numeric',
      timeZone: timeZone,
    }).format(new Date())
  )
  let intervalId: number | undefined

  function updateClock() {
    const now = new Date()
    currentTime.value = new Intl.DateTimeFormat('pt-BR', {
      hour: '2-digit',
      minute: '2-digit',
      second: '2-digit',
      hour12: false,
      timeZone,
    }).format(now)
    currentDate.value = new Intl.DateTimeFormat('pt-BR', {
      day: '2-digit',
      month: 'long',
      year: 'numeric',
      timeZone,
    }).format(now)
  }

  onMounted(() => {
    updateClock()
    intervalId = window.setInterval(updateClock, 1000)
  })

  onUnmounted(() => {
    if (intervalId) clearInterval(intervalId)
  })
</script>
