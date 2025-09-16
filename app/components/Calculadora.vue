<template>
  <div class="">
    <div class="grid grid-cols-1 lg:grid-cols-2 gap-4">
      <div>
        <label for="initialDate" class="block text-sm font-medium text-gray-600 mb-1"
          >Data de ida</label
        >
        <input
          type="date"
          id="initialDate"
          v-model="initialDate"
          @change="calculateBudget"
          class="mt-1 block w-full px-3 py-2 border border-gray-300 rounded-md shadow-sm focus:outline-none focus:ring-blue-500 focus:border-blue-500 sm:text-sm"
        />
      </div>
      <div>
        <label for="finalDate" class="block text-sm font-medium text-gray-600 mb-1"
          >Data de volta</label
        >
        <input
          type="date"
          id="finalDate"
          v-model="finalDate"
          @change="calculateBudget"
          class="mt-1 block w-full px-3 py-2 border border-gray-300 rounded-md shadow-sm focus:outline-none focus:ring-blue-300 focus:border-blue-300 sm:text-sm"
        />
      </div>
      <div>
        <label for="totalPersons" class="block text-sm font-medium text-gray-600 mb-1"
          >Número de viajantes</label
        >
        <input
          type="number"
          id="totalPersons"
          v-model.number="totalPersons"
          min="1"
          @input="calculateBudget"
          class="mt-1 block w-full px-3 py-2 border border-gray-300 rounded-md shadow-sm focus:outline-none focus:ring-blue-300 focus:border-blue-300 sm:text-sm"
        />
      </div>
    </div>
    <div>
      <Transition name="slide-down">
        <div v-if="totalDays > 0">
          <hr class="h-1 border-0 rounded bg-gradient-to-r from-gray-800 to-green-500 my-4" />
          <div class="grid md:grid-cols-2 gap-4">
            <Card
              class="flex w-full gap-6 justify-center items-center !bg-gray-800/5 border border-gray-300 text-center h-46"
            >
              <p class="text-sm text-gray-600 font-semibold">Orçamento mínimo</p>
              <div class="text-3xl font-bold text-gray-800">
                {{ minTotalBudget }} {{ currency }}
              </div>
              <Transition name="slide-down">
                <p class="text-xs font-normal text-gray-500 mt-2" v-if="totalPersons > 1">
                  {{ minTotalBudget / totalPersons }} {{ currency }} por pessoa
                </p>
              </Transition>
            </Card>
            <Card
              class="flex w-full gap-6 justify-center items-center !bg-green-700/5 border-green-800/20 border text-center h-46"
            >
              <p class="text-sm text-gray-600 font-semibold">Orçamento sugerido</p>
              <div class="text-3xl font-bold text-gray-800">{{ totalBudget }} {{ currency }}</div>
              <Transition name="slide-down">
                <p class="text-xs font-normal text-gray-500 mt-2" v-if="totalPersons > 1">
                  {{ totalBudget / totalPersons }} {{ currency }} por pessoa
                </p>
              </Transition>
            </Card>
          </div>
        </div>
        <div
          v-else
          class="mt-4 text-sm text-gray-500 text-center h-full flex items-center justify-center"
        >
          Preencha as datas de ida e volta para calcular o orçamento.
        </div>
      </Transition>
    </div>
  </div>
</template>

<script lang="ts" setup>
  import { Ref } from 'vue'

  const props = defineProps({
    minDailyBudget: {
      type: Number,
      required: true,
    },
    dailyBudget: {
      type: Number,
      required: true,
    },
    currency: {
      type: String,
      required: true,
    },
  })

  const initialDate: Ref<string> = ref('')
  const finalDate: Ref<string> = ref('')
  const totalPersons: Ref<number> = ref(1)

  const totalDays: Ref<number> = ref(0)
  const minTotalBudget: Ref<number> = ref(0)
  const totalBudget: Ref<number> = ref(0)

  function calculateBudget() {
    if (initialDate.value && finalDate.value) {
      const start = new Date(initialDate.value)
      const end = new Date(finalDate.value)
      const timeDiff = end.getTime() - start.getTime()
      totalDays.value = Math.ceil(timeDiff / (1000 * 3600 * 24)) + 1

      if (totalDays.value > 0) {
        minTotalBudget.value =
          totalDays.value * (Number(props.minDailyBudget) || 0) * totalPersons.value
        totalBudget.value = totalDays.value * (Number(props.dailyBudget) || 0) * totalPersons.value
      } else {
        totalDays.value = 0
        minTotalBudget.value = 0
        totalBudget.value = 0
      }
    } else {
      totalDays.value = 0
      minTotalBudget.value = 0
      totalBudget.value = 0
    }
  }
</script>

<style scoped>
  .slide-down-enter-active,
  .slide-down-leave-active {
    transition: all 0.4s cubic-bezier(0.4, 0, 0.2, 1);
  }
  .slide-down-enter-from,
  .slide-down-leave-to {
    transform: translateY(-10px) scaleY(0.95);
    opacity: 0;
  }
  .slide-down-enter-to,
  .slide-down-leave-from {
    transform: translateY(0) scaleY(1);
    opacity: 1;
  }
</style>
