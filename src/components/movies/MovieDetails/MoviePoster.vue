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
          <svg width="17" height="17" viewBox="0 0 20 20.729">
            <g id="Group_3919" data-name="Group 3919" transform="translate(-541 -780.33)">
              <path id="Path_29034" data-name="Path 29034"
                d="M419,1956.57a4.335,4.335,0,0,1,.074-1.13,1.9,1.9,0,0,1,.318-.65,4.274,4.274,0,0,1,.843-.75l6.783-5.28a2.315,2.315,0,0,1,.721-.46,1.149,1.149,0,0,1,.522,0,2.315,2.315,0,0,1,.721.46l6.783,5.28a4.274,4.274,0,0,1,.843.75,1.9,1.9,0,0,1,.318.65,4.335,4.335,0,0,1,.074,1.13v7.23a4.986,4.986,0,0,1-.218,2.11,2.018,2.018,0,0,1-.874.87,4.928,4.928,0,0,1-2.108.22H422.2a4.928,4.928,0,0,1-2.108-.22,2.018,2.018,0,0,1-.874-.87,4.986,4.986,0,0,1-.218-2.11Z"
                transform="translate(123 -1166.94)" stroke="#000" stroke-linecap="round"
                stroke-linejoin="round" stroke-width="2" />
              <path id="Path_30278" data-name="Path 30278" d="M544.695,797.456h9.839"
                transform="translate(1.386 -1)" fill="none" stroke="#fff"
                stroke-linecap="round" stroke-width="2" />
            </g>
          </svg>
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
          <svg width="17" height="17" viewBox="0 0 9.86 11.742">
            <path id="Path_29375" data-name="Path 29375"
              d="M3241.5,2611.174c0-.573,0-.86.12-1.015a.587.587,0,0,1,.429-.239c.2-.012.442.132.919.442l5.635,3.63c.418.263.633.394.7.573a.6.6,0,0,1,0,.453c-.072.179-.287.311-.7.573l-5.635,3.63c-.478.31-.717.454-.919.442a.587.587,0,0,1-.429-.239c-.12-.155-.12-.442-.12-1.015Z"
              transform="translate(-3240.5 -2608.921)" fill="#000" stroke="#000"
              stroke-linecap="round" stroke-linejoin="round" stroke-width="2" />
          </svg>
        </template>
      </Button>
    </div>
  </div>
</template>

<script setup>
import { ref } from 'vue'
import Button from 'primevue/button'
import MoviePosterPlaceholder from '../MoviePosterPlaceholder.vue'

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

/* Hover effects only for enabled buttons */
.visit-button:not(:disabled):hover,
.watch-button:not(:disabled):hover {
  opacity: 0.9;
}
</style> 