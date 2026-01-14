<template>
  <div class="related-series">
    <div 
      v-if="similarSeries?.length" 
      class="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-4 lg:grid-cols-5 gap-4"
    >
      <RouterLink
        v-for="series in similarSeries"
        :key="series.id"
        :to="{ 
          name: 'tv-series', 
          params: { 
            id: series.id, 
            name: series.name.toLowerCase().replace(/ /g, '-')
          }
        }"
        class="series-card bg-stone-800 rounded-lg overflow-hidden"
      >
        <div class="relative aspect-[2/3]">
          <img 
            v-if="series.poster_path" 
            :src="`https://image.tmdb.org/t/p/w300${series.poster_path}`" 
            :alt="series.name"
            class="w-full h-full object-cover"
            loading="lazy"
          >
          <div 
            v-else 
            class="w-full h-full bg-stone-700 flex items-center justify-center"
          >
            <i class="pi pi-image text-4xl text-stone-500"></i>
          </div>

          <!-- Rating Badge -->
          <div 
            v-if="series.vote_average"
            class="absolute top-2 right-2 bg-stone-900/90 px-2 py-1 rounded-full 
                   flex items-center gap-1 text-sm"
          >
            <i class="pi pi-star-fill text-yellow-400"></i>
            <span>{{ (series.vote_average * 10).toFixed(1) }}%</span>
          </div>
        </div>
        
        <div class="p-3">
          <h3 class="font-semibold text-stone-200 line-clamp-1">
            {{ series.name }}
          </h3>
          <p class="text-sm text-stone-400">
            {{ series.first_air_date ? formatDate(series.first_air_date) : 'Release date TBA' }}
          </p>
        </div>
      </RouterLink>
    </div>

    <div 
      v-else 
      class="text-center text-stone-400 py-8"
    >
      No similar TV series found.
    </div>
  </div>
</template>

<script setup>
import { RouterLink } from 'vue-router'
import { formatDate } from '@/utils/dateFormatter'

defineProps({
  similarSeries: {
    type: Array,
    default: () => []
  }
})
</script>

<style scoped>
.series-card {
  transition: transform 0.2s;
}

.series-card:hover {
  transform: translateY(-4px);
}
</style> 