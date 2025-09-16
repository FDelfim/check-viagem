<template>
  <div>
    <div class="w-full flex flex-col gap-4">
      <Card>
        <h2 class="flex items-center text-lg font-bold text-blue-900 mb-3">
          <Hotel class="mr-2 text-blue-900" :size="20" />
          Acomodações
        </h2>
        <p class="text-gray-700 text-justify leading-relaxed text-sm mb-6">
          As acomodações desempenham um papel fundamental em qualquer viagem, pois impactam
          diretamente no conforto, segurança e qualidade da experiência do viajante. Escolher o
          local certo para se hospedar pode influenciar o descanso, a praticidade de deslocamento, o
          acesso a atrações e até mesmo o orçamento da viagem. Uma boa acomodação proporciona
          tranquilidade, permite recarregar as energias e contribui para que o viajante aproveite
          melhor cada momento do destino.
        </p>
        <div class="grid grid-cols-1 lg:grid-cols-3 gap-6">
          <CardFerramenta v-for="f in ferramentasAcomodacoes" :key="f.nome" :ferramenta="f" />
        </div>
      </Card>
      <Card>
        <h2 class="flex items-center text-lg font-bold text-blue-900 mb-3">
          <MapPin class="mr-2 text-blue-900" :size="20" />
          Navegação e roteiros
        </h2>
        <p class="text-gray-700 text-justify leading-relaxed text-sm mb-6">
          Ferramentas de navegação e roteiros são essenciais para garantir uma viagem tranquila e
          bem planejada. Elas ajudam os viajantes a se orientarem em destinos desconhecidos,
          encontrar os melhores caminhos, descobrir atrações turísticas, restaurantes e pontos de
          interesse, além de facilitar o planejamento do itinerário diário. Com essas ferramentas, é
          possível otimizar o tempo, evitar contratempos e aproveitar ao máximo cada momento da
          viagem.
        </p>
        <div class="grid grid-cols-1 lg:grid-cols-3 gap-6">
          <CardFerramenta v-for="f in ferramentasNavegacao" :key="f.nome" :ferramenta="f" />
        </div>
      </Card>
      <Card>
        <h2 class="flex items-center text-lg font-bold text-blue-900 mb-3">
          <Plane class="mr-2 text-blue-900" :size="20" />
          Passagens aéreas
        </h2>
        <p class="text-gray-700 text-justify leading-relaxed text-sm mb-6">
          Ferramentas de busca e comparação de passagens aéreas são indispensáveis para quem deseja
          encontrar as melhores ofertas e economizar na hora de planejar uma viagem. Essas
          plataformas permitem aos viajantes comparar preços entre diferentes companhias aéreas,
          agências de viagem e datas, facilitando a escolha da opção mais conveniente e acessível.
          Além disso, muitas dessas ferramentas oferecem alertas de preços, dicas para economizar e
          opções de filtros avançados, tornando o processo de compra mais eficiente e personalizado.
        </p>
        <div class="grid grid-cols-1 lg:grid-cols-2 gap-6">
          <CardFerramenta v-for="f in ferramentasPassagens" :key="f.nome" :ferramenta="f" />
        </div>
      </Card>
    </div>
  </div>
</template>

<script setup lang="ts">
  import { Gem, Plane, Hotel, Home, MapPin, Star } from 'lucide-vue-next'
  import CardFerramenta from '~/components/ferramentas/CardFerramenta.vue'
  import Card from './Card.vue'

  const ferramentasAcomodacoes = [
    {
      nome: 'Hoteis.com',
      descricao:
        'O Hotels.com é uma plataforma de reservas de hotéis que oferece uma ampla variedade de acomodações em todo o mundo. Com avaliações de hóspedes, fotos detalhadas e filtros avançados, o site facilita a busca pela hospedagem ideal. Além disso, o programa de recompensas permite acumular noites grátis, tornando-o uma opção atraente para viajantes frequentes.',
      url: 'https://www.hotels.com/',
      icone: Hotel,
      rating: 5,
      budget: 3,
      differential: 'Parcelamento em até 12x sem juros',
    },
    {
      nome: 'Hostelworld',
      descricao:
        'O Hostelworld é uma plataforma especializada em reservas de hostels e acomodações econômicas ao redor do mundo. Com uma vasta seleção de opções, avaliações de hóspedes e fotos detalhadas, o site facilita a busca por hospedagens acessíveis e confortáveis. Ideal para mochileiros e viajantes com orçamento limitado, o Hostelworld oferece filtros avançados para encontrar o lugar perfeito para ficar.',
      url: 'https://www.hostelworld.com/',
      icone: Hotel,
      rating: 5,
      budget: 3,
      differential: 'Cancelamento gratuito na maioria das reservas',
    },
    {
      nome: 'Airbnb',
      descricao:
        'O Airbnb conecta viajantes a anfitriões que oferecem acomodações únicas, como casas, apartamentos, quartos e até experiências locais. É uma ótima opção para quem busca vivenciar o destino como um morador, com opções que vão desde estadias econômicas até luxuosas. O Airbnb também oferece experiências, passeios e atividades guiadas por moradores locais.',
      url: 'https://www.airbnb.com.br/',
      icone: Home,
      rating: 5,
      budget: 3,
      differential: 'Cancelamento gratuito na maioria das reservas',
    },
  ]

  const ferramentasNavegacao = [
    {
      nome: 'TripAdvisor',
      descricao:
        'O TripAdvisor é referência mundial em avaliações de viajantes sobre hotéis, restaurantes, atrações turísticas e passeios. A plataforma reúne milhões de opiniões, fotos e dicas de outros usuários, além de rankings, mapas e sugestões personalizadas. É ideal para planejar roteiros, evitar ciladas e descobrir os melhores lugares em qualquer destino.',
      url: 'https://www.tripadvisor.com.br/',
      icone: Star,
      rating: 4,
      budget: 0,
    },
    {
      nome: 'Google Maps',
      descricao:
        'O Google Maps é uma ferramenta essencial para navegação, planejamento de rotas e exploração de destinos. Permite visualizar mapas detalhados, calcular trajetos de carro, transporte público, bicicleta ou a pé, além de encontrar estabelecimentos, horários de funcionamento, avaliações e fotos. Também oferece navegação GPS em tempo real e recursos como Street View e mapas offline.',
      url: 'https://maps.google.com/',
      icone: MapPin,
      rating: 5,
      budget: 0,
    },
    {
      nome: 'Citymapper',
      descricao:
        'O Citymapper é um aplicativo de transporte urbano que ajuda os usuários a navegar pelas cidades de forma eficiente. Ele oferece informações detalhadas sobre rotas, horários e opções de transporte público, além de alternativas como caminhada, bicicleta e serviços de carona. O Citymapper é ideal para quem deseja economizar tempo e evitar o estresse do trânsito nas grandes cidades.',
      url: 'https://citymapper.com/',
      icone: MapPin,
      rating: 5,
      budget: 0,
    },
  ]

  const ferramentasPassagens = [
    {
      nome: 'SkyScanner',
      descricao:
        'O SkyScanner é um dos maiores buscadores de passagens aéreas, hotéis e aluguel de carros do mundo. Ele permite comparar preços de diferentes companhias aéreas, agências e fornecedores, mostrando as melhores opções de datas, horários e valores. O site também oferece alertas de preço, filtros avançados e dicas para economizar em viagens, sendo ideal para quem busca praticidade e economia na hora de planejar uma viagem.',
      url: 'https://www.skyscanner.com.br/',
      icone: Plane,
      rating: 5,
      budget: 0,
    },
    {
      nome: 'Kayak',
      descricao:
        'O Kayak é um motor de busca de viagens que permite comparar preços de passagens aéreas, hotéis, aluguel de carros e pacotes de viagem. Com uma interface intuitiva, o Kayak oferece filtros avançados, alertas de preço e ferramentas para ajudar os usuários a encontrar as melhores ofertas. É uma opção popular para viajantes que buscam economizar tempo e dinheiro ao planejar suas viagens.',
      url: 'https://www.kayak.com.br/',
      icone: Plane,
      rating: 5,
      budget: 0,
    },
  ]
</script>
