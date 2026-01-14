<template>
  <div class="movie-overview">
    <p class="m-0 text-lg">
      {{ overview || 'No overview available.' }}
    </p>
    
    <div class="mt-6 grid gap-3">
      <template v-for="(detail, index) in movieDetails" :key="index">
        <p class="detail-item" v-if="detail.value">
          <span class="font-semibold text-stone-300">{{ detail.label }}: </span>
          <span class="text-stone-400">{{ detail.value }}</span>
        </p>
      </template>
    </div>

    <div class="watch-providers mt-6" v-if="hasWatchProviders">
      <h3 class="text-xl font-semibold mb-3">Where to Watch</h3>
      <div class="grid gap-4">
        <div v-if="watchProviders.flatrate?.length" class="provider-section">
          <h4 class="text-lg text-stone-300 mb-2">Stream</h4>
          <div class="flex gap-2 flex-wrap">
            <img 
              v-for="provider in watchProviders.flatrate" 
              :key="provider.provider_id"
              :src="`https://image.tmdb.org/t/p/original${provider.logo_path}`"
              :alt="provider.provider_name"
              class="w-12 h-12 rounded-lg"
              :title="provider.provider_name"
            />
          </div>
        </div>

        <div v-if="watchProviders.rent?.length" class="provider-section">
          <h4 class="text-lg text-stone-300 mb-2">Rent</h4>
          <div class="flex gap-2 flex-wrap">
            <img 
              v-for="provider in watchProviders.rent" 
              :key="provider.provider_id"
              :src="`https://image.tmdb.org/t/p/original${provider.logo_path}`"
              :alt="provider.provider_name"
              class="w-12 h-12 rounded-lg"
              :title="provider.provider_name"
            />
          </div>
        </div>

        <div v-if="watchProviders.buy?.length" class="provider-section">
          <h4 class="text-lg text-stone-300 mb-2">Buy</h4>
          <div class="flex gap-2 flex-wrap">
            <img 
              v-for="provider in watchProviders.buy" 
              :key="provider.provider_id"
              :src="`https://image.tmdb.org/t/p/original${provider.logo_path}`"
              :alt="provider.provider_name"
              class="w-12 h-12 rounded-lg"
              :title="provider.provider_name"
            />
          </div>
        </div>
      </div>
    </div>

    <p class="text-sm text-gray-500 mt-8">
      Data provided by 
      <a 
        href="https://www.themoviedb.org" 
        target="_blank" 
        rel="noopener noreferrer" 
        class="text-blue-500 hover:text-blue-400"
      >
        TMDB
      </a>
      and
      <a 
        href="https://www.justwatch.com" 
        target="_blank" 
        rel="noopener noreferrer" 
        class="text-blue-500 hover:text-blue-400"
      >
        JustWatch
      </a>.
    </p>
  </div>
</template>

<script setup>
import { computed } from 'vue'
import { getLanguageName } from '@/utils/languageUtils'

const props = defineProps({
  movie: {
    type: Object,
    required: true
  },
  crew: {
    type: Array,
    default: () => []
  },
  cast: {
    type: Array,
    default: () => []
  },
  watchProviders: {
    type: Object,
    default: () => ({
      flatrate: [],
      rent: [],
      buy: []
    })
  }
})

const overview = computed(() => props.movie.overview)

const hasWatchProviders = computed(() => {
  return (props.watchProviders.flatrate?.length > 0) || 
         (props.watchProviders.rent?.length > 0) || 
         (props.watchProviders.buy?.length > 0)
})

const movieDetails = computed(() => [
  { 
    label: 'Original Language', 
    value: getLanguageName(props.movie.original_language) 
  },
  { 
    label: 'Countries', 
    value: props.movie.production_countries?.map(country => country.name).join(', ')
  },
  { 
    label: 'Directors', 
    value: props.crew
      .filter(person => person.job === 'Director')
      .map(director => director.name)
      .join(', ') || 'N/A' 
  },
  { 
    label: 'Writers', 
    value: props.crew
      .filter(person => ['Screenplay', 'Writer'].includes(person.job))
      .map(writer => writer.name)
      .join(', ') || 'N/A' 
  },
  { 
    label: 'Stars', 
    value: props.cast
      .slice(0, 3)
      .map(actor => actor.name)
      .join(', ') || 'N/A' 
  },
  { 
    label: 'Genres', 
    value: props.movie.genres?.map(genre => genre.name).join(', ')
  },
  { 
    label: 'Release Date', 
    value: new Date(props.movie.release_date).toLocaleDateString('en-US', {
      year: 'numeric',
      month: 'long',
      day: 'numeric'
    })
  },
  { 
    label: 'Runtime', 
    value: props.movie.runtime 
      ? `${Math.floor(props.movie.runtime / 60)}h ${props.movie.runtime % 60}m` 
      : 'N/A' 
  },
  { 
    label: 'Budget', 
    value: props.movie.budget > 0
      ? new Intl.NumberFormat('en-US', {
          style: 'currency',
          currency: 'USD',
          maximumFractionDigits: 0
        }).format(props.movie.budget)
      : 'N/A' 
  },
  { 
    label: 'Revenue', 
    value: props.movie.revenue > 0
      ? new Intl.NumberFormat('en-US', {
          style: 'currency',
          currency: 'USD',
          maximumFractionDigits: 0
        }).format(props.movie.revenue)
      : 'N/A' 
  },
  { 
    label: 'Production Companies', 
    value: props.movie.production_companies?.map(company => company.name).join(', ')
  }
])
</script>

<style scoped>
.detail-item {
  @apply border-b border-stone-700 pb-2;
}
</style> 