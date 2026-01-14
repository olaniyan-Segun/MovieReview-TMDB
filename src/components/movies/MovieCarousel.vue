<script setup>
import { Carousel } from "primevue";
import { RouterLink } from "vue-router";
import Skeleton from "primevue/skeleton";
import { useImageLoader } from "@/composables/useImageLoader";
import MovieCard from "./MovieCard.vue";  // Changed import from MovieDetails to MovieCard

const props = defineProps({
  movies: {
    type: Array,
    required: true
  },
  isLoading: {
    type: Boolean,
    required: true
  }
});

const { imageIsLoaded, handleImageLoad, handleImageError } = useImageLoader();

const responsiveOptions = [
  { breakpoint: "1280px", numVisible: 4, numScroll: 1 },
  { breakpoint: "1244px", numVisible: 3, numScroll: 1 },
  { breakpoint: "768px", numVisible: 2, numScroll: 1 },
  { breakpoint: "560px", numVisible: 1, numScroll: 1 },
];
</script>

<template>
  <!-- Loading Skeleton -->
  <div v-if="isLoading" class="flex gap-8">
    <div v-for="n in 5" :key="n" class="mb-4">
      <Skeleton width="280px" height="400px" class="mb-2" />
      <Skeleton width="280px" height="2.5rem" />
    </div>
  </div>

  <div v-else>
    <Carousel
      :value="movies"
      :numVisible="5"
      :numScroll="2"
      :responsiveOptions="responsiveOptions"
      circular
      :autoplayInterval="10000"
      :showNavigators="false"
      :showIndicators="false"
    >
      <template #item="slotProps">
        <MovieCard 
          :movie="slotProps.data"
          :imageIsLoaded="imageIsLoaded"
          @imageLoad="handleImageLoad"
          @imageError="handleImageError"
        />
      </template>
    </Carousel>
  </div>
</template>

<style scoped>
.p-carousel-prev-button {
  font-weight: "semi-bold";
}
</style>