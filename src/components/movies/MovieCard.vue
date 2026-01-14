<script setup>
import { RouterLink } from "vue-router";
import Skeleton from "primevue/skeleton";
import MovieRating from "@/components/movies/MovieRating.vue";

const props = defineProps({
  movie: {
    type: Object,
    required: true
  },
  imageIsLoaded: {
    type: Boolean,
    required: true
  }
});

const emit = defineEmits(['imageLoad', 'imageError']);
</script>

<template>
  <div class="m-2 p-4">
    <RouterLink :to="'/movies/'+movie.id+'/'+movie.title" class="mb-4">
      <div class="relative mx-auto">
        <Skeleton
          v-if="!imageIsLoaded"
          width="280px"
          height="380px"
          class="mb-2"
        />
        <div class="zoom-container">
          <img
            v-show="imageIsLoaded"
            :src="'https://image.tmdb.org/t/p/w500/' + movie.poster_path"
            :alt="movie.title"
            @load="$emit('imageLoad')"
            @error="$emit('imageError')"
            class="interactive-zoom-img w-full border-primary border-4"
          />
        </div>
      </div>
      <div class="mb-4 font-semibold bg-primary h-10 flex items-center px-4 bg-opacity-[.8] uppercase justify-between">
        <div class="text-sm font-medium line-clamp-1">
          {{ movie.title.length < 15 ? movie.title : movie.title.substring(0, 15) + "..." }}
        </div>
        <MovieRating :rating="movie.vote_average" />
      </div>
    </RouterLink>
  </div>
</template>

<style scoped>
.zoom-container {
  overflow: hidden;
}

.interactive-zoom-img {
  transition: transform 0.3s ease;
}

.interactive-zoom-img:hover {
  transform: scale(1.1);
}
</style>