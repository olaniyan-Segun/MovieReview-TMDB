<template>
  <div class="related-movies">
    <div 
      v-if="similarMovies?.length" 
      class="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-4 lg:grid-cols-5 gap-4"
    >
      <RouterLink
        v-for="movie in similarMovies"
        :key="movie.id"
        :to="{ 
          name: 'movie', 
          params: { 
            id: movie.id, 
            title: movie.title ? movie.title.toLowerCase().replace(/ /g, '-') : 'movie'
          }
        }"
        class="movie-card bg-stone-800 rounded-lg overflow-hidden"
      >
        <div class="relative aspect-[2/3]">
          <img 
            v-if="movie.poster_path" 
            :src="`https://image.tmdb.org/t/p/w300${movie.poster_path}`" 
            :alt="movie.title"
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
            v-if="movie.vote_average"
            class="absolute top-2 right-2 bg-stone-900/90 px-2 py-1 rounded-full 
                   flex items-center gap-1 text-sm"
          >
            <i class="pi pi-star-fill text-yellow-400"></i>
            <span>{{ (movie.vote_average * 10).toFixed(1) }}%</span>
          </div>
        </div>
        
        <div class="p-3">
          <h3 class="font-semibold text-stone-200 line-clamp-1">
            {{ movie.title }}
          </h3>
          <p class="text-sm text-stone-400">
            {{ movie.release_date ? formatDate(movie.release_date) : 'Release date TBA' }}
          </p>
        </div>
      </RouterLink>
    </div>

    <div 
      v-else 
      class="text-center text-stone-400 py-8"
    >
      No similar movies found.
    </div>
  </div>
</template>

<script setup>
import { RouterLink } from 'vue-router'
import { formatDate } from '@/utils/dateFormatter'

defineProps({
  similarMovies: {
    type: Array,
    default: () => []
  }
})
</script>

<style scoped>
.movie-card {
  transition: transform 0.2s;
}

.movie-card:hover {
  transform: translateY(-4px);
}
</style> 