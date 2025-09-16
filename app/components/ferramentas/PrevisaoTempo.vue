<template>
  <Card>
    <template #title>
      <div class="flex items-center gap-1 text-xl font-semibold">
        <Thermometer class="text-blue-900" :size="20" />
        Como está o tempo em {{ city }}?
      </div>
    </template>
    <div v-if="weatherData" class="flex items-center gap-6 mt-4">
      <NuxtImg
        :src="`https:${weatherData.current.condition.icon}`"
        :alt="weatherData.current.condition.text"
        width="64"
        height="64"
        class="shadow p-2 rounded-full bg-blue-200/10"
      />
      <div class="flex flex-col">
        <div class="text-2xl font-bold items-center">
          <div>{{ weatherData.current.temp_c }}°C</div>
          <div class="text-base font-normal text-gray-500">
            {{ weatherData.current.condition.text }}
          </div>
        </div>
        <div class="text-sm text-gray-700">
          <span class="font-semibold">Umidade:</span> {{ weatherData.current.humidity }}%
        </div>
      </div>
    </div>
    <div v-else class="text-gray-500 mt-4">Não foi possível obter os dados do tempo.</div>
  </Card>
</template>

<script lang="ts" setup>
  import getWeather from '@/services/weatherService'
  import type { WeatherResponse } from '~/types/WeatherAPI'

  const { city } = defineProps({
    city: {
      type: String,
      required: true,
    },
  })

  import { ref, onMounted } from 'vue'
  import { Thermometer } from 'lucide-vue-next'

  const weatherData = ref<WeatherResponse | null>(null)

  async function fetchWeather() {
    try {
      weatherData.value = await getWeather(city)
    } catch (error) {
      console.error('Erro ao buscar dados do tempo:', error)
      weatherData.value = null
    }
  }

  await fetchWeather()
</script>
