<template>
  <div>
    <div class="title flex justify-between uppercase p-2 font-semibold border-b-2 border-primary">
      <span>Now Playing Movies</span>
      <RouterLink :to="'/movies/playing'">
        <i class="pi pi-arrow-right p-2 bg-primary bg-opacity-40 hover:bg-opacity-80"></i>
      </RouterLink>
    </div>

    <MoonLoader v-if="isLoading" class="my-24" color="#f43f5e" />
    <div v-else class="grid grid-cols-3 sm:grid-cols-4 md:grid-cols-5 gap-5">
      <RouterLink
        v-for="movie in movies"
        :key="movie.id"
        :to="'/movies/' + movie.id"
        class="movie-item"
      >
        <img
          :src="'https://image.tmdb.org/t/p/w500/' + movie.poster_path"
          class="w-60 border-primary border-2"
        />
        <StarRating :rating="movie.vote_average" />
        <span>{{ formatDate(movie.release_date) }}</span>
      </RouterLink>
    </div>
  </div>
</template>

<script setup>
import { formatDate } from "@/utils/formatDate";
import StarRating from "./StarRating.vue";
import MoonLoader from "vue-spinner/src/MoonLoader.vue";

defineProps({
  movies: Array,
  isLoading: Boolean,
});
</script>
