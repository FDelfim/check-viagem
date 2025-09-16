<template>
  <Card class="flex flex-col justify-between !bg-blue-200/5">
    <div class="flex flex-col gap-3 h-full">
      <div class="flex items-center gap-3 mb-1">
        <div class="flex items-center justify-center bg-blue-100 rounded-full p-2">
          <component :is="ferramenta.icone" class="text-blue-700" :size="28" />
        </div>
        <a
          :href="ferramenta.url"
          target="_blank"
          rel="noopener"
          class="text-xl font-bold text-blue-900 hover:underline"
        >
          {{ ferramenta.nome }}
        </a>
      </div>
      <div>
        <div class="flex flex-col gap-2">
          <div class="flex items-center gap-1">
            <span class="text-xs text-gray-500 ml-1">Avaliação</span>
            <span v-for="i in 5" :key="'star-' + i">
              <Star
                :size="18"
                :class="
                  i <= ferramenta.rating ? 'text-yellow-400 fill-yellow-400' : 'text-gray-300'
                "
              />
            </span>
          </div>
          <div class="flex flex-wrap items-center gap-1">
            <span class="text-xs text-gray-500 ml-1">Preço</span>
            <Badge
              v-if="ferramenta.budget === 0"
              class="bg-green-100 text-green-800 text-xs rounded-full"
              >Gratuito</Badge
            >
            <span v-else v-for="i in 5" :key="'coin-' + i">
              <Coins
                :size="16"
                :class="
                  i <= (ferramenta.budget || 0) ? 'text-amber-600 fill-amber-400' : 'text-gray-300'
                "
              />
            </span>
          </div>
        </div>
      </div>

      <transition
        name="accordion"
        @enter="onEnter"
        @after-enter="onAfterEnter"
        @leave="onLeave"
        @after-leave="onAfterLeave"
      >
        <div v-show="expanded" ref="desc" class="overflow-hidden">
          <p class="text-gray-700 text-justify leading-relaxed text-sm py-2">
            {{ ferramenta.descricao }}
          </p>
        </div>
      </transition>
      <div class="flex items-center gap-2 mt-4">
        <button
          @click="expanded = !expanded"
          class="ml-2 flex items-center justify-center rounded-full bg-blue-100 hover:bg-blue-200 transition p-2"
          type="button"
          :aria-label="expanded ? 'Recolher descrição' : 'Expandir descrição'"
        >
          <svg
            :class="['transition-transform duration-300', expanded ? 'rotate-180' : 'rotate-0']"
            width="18"
            height="18"
            fill="none"
            viewBox="0 0 24 24"
          >
            <path
              d="M6 9l6 6 6-6"
              stroke="currentColor"
              stroke-width="2"
              stroke-linecap="round"
              stroke-linejoin="round"
            />
          </svg>
        </button>
        <NuxtLink
          :to="ferramenta.url"
          target="_blank"
          rel="noopener"
          class="inline-block text-md w-full bg-blue-900 hover:bg-blue-800 transition text-white text-center rounded-lg py-2 font-semibold"
        >
          Acessar site &rarr;
        </NuxtLink>
      </div>
    </div>
  </Card>
</template>

<script setup lang="ts">
  import { ref } from 'vue'
  import { Coins, Star } from 'lucide-vue-next'

  interface Ferramenta {
    icone: any
    nome: string
    descricao: string
    url: string
    rating: number
    budget: number
  }

  const { ferramenta } = defineProps({
    ferramenta: {
      type: Object as () => Ferramenta,
      required: true,
    },
  })

  const expanded = ref(false)
  const desc = ref<HTMLElement | null>(null)

  // Accordion animation handlers
  function onEnter(el: Element) {
    const element = el as HTMLElement
    element.style.height = '0'
    element.style.opacity = '0'
    requestAnimationFrame(() => {
      element.style.transition = 'height 0.3s cubic-bezier(.4,0,.2,1), opacity 0.3s'
      element.style.height = element.scrollHeight + 'px'
      element.style.opacity = '1'
    })
  }
  function onAfterEnter(el: Element) {
    const element = el as HTMLElement
    element.style.height = 'auto'
    element.style.transition = ''
  }
  function onLeave(el: Element) {
    const element = el as HTMLElement
    element.style.height = element.scrollHeight + 'px'
    element.style.opacity = '1'
    requestAnimationFrame(() => {
      element.style.transition = 'height 0.3s cubic-bezier(.4,0,.2,1), opacity 0.3s'
      element.style.height = '0'
      element.style.opacity = '0'
    })
  }
  function onAfterLeave(el: Element) {
    const element = el as HTMLElement
    element.style.transition = ''
  }
</script>

<style scoped>
  .accordion-enter-active,
  .accordion-leave-active {
    transition: height 0.3s cubic-bezier(0.4, 0, 0.2, 1), opacity 0.3s;
  }
  .accordion-enter-from,
  .accordion-leave-to {
    height: 0;
    opacity: 0;
  }
  .accordion-enter-to,
  .accordion-leave-from {
    height: auto;
    opacity: 1;
  }
</style>
