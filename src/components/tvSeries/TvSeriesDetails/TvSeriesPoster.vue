<template>
  <div class="poster">
    <img 
      v-if="!hasImageError"
      :src="posterUrl" 
      :alt="title" 
      class="w-80 border-primary border-2 relative"
      @error="handleImageError"
    />
    <MoviePosterPlaceholder 
      v-else 
      class="w-80"
    />
    <div class="poster-actions grid border-2 border-stone-500 p-3 h-[9rem] gap-1">
      <Button 
        as="a" 
        label="Visit Homepage" 
        :href="homepageUrl" 
        target="_blank" 
        rel="noopener"
        class="visit-button !text-black"
        :disabled="!homepageUrl"
        :class="{ 'opacity-50 cursor-not-allowed': !homepageUrl }"
      >
        <template #icon>
          <i class="pi pi-home"></i>
        </template>
      </Button>
      
      <Button 
        as="a" 
        label="Watch Trailer" 
        :href="trailerUrl" 
        target="_blank" 
        rel="noopener"
        class="watch-button !text-black"
        :disabled="!trailerUrl"
        :class="{ 'opacity-50 cursor-not-allowed': !trailerUrl }"
      >
        <template #icon>
          <i class="pi pi-play"></i>
        </template>
      </Button>
    </div>
  </div>
</template>

<script setup>
import { ref } from 'vue'
import Button from 'primevue/button'
import MoviePosterPlaceholder from '../../movies/MoviePosterPlaceholder.vue'

const hasImageError = ref(false)

const handleImageError = () => {
  hasImageError.value = true
}

defineProps({
  posterUrl: {
    type: String,
    required: true
  },
  title: {
    type: String,
    required: true
  },
  homepageUrl: {
    type: String,
    default: null
  },
  trailerUrl: {
    type: String,
    default: null
  }
})
</script>

<style scoped>
.poster {
  position: sticky;
  top: 0;
  align-self: start;
}

.visit-button {
  background-color: rgb(28, 191, 255);
  border: rgb(0, 89, 255);
  transition: opacity 0.3s ease;
}

.watch-button {
  background-color: rgb(255, 240, 28);
  border: rgb(0, 89, 255);
  transition: opacity 0.3s ease;
}

.visit-button:disabled,
.watch-button:disabled {
  opacity: 0.5;
  cursor: not-allowed;
  pointer-events: none;
}

.visit-button:not(:disabled):hover,
.watch-button:not(:disabled):hover {
  opacity: 0.9;
}
</style> 