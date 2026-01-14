<script setup>
import { Button, AutoComplete, Card } from "primevue";
import { RouterLink } from "vue-router";
import MovieCarousel from "@/components/movies/MovieCarousel.vue";
import NowPlayingSection from "@/components/movies/NowPlayingSection.vue";
import { useMovieData } from "@/composables/useMovieData";
import PartialBackground from "@/components/movies/common/partialBackground.vue";

const { 
  popularMovies, 
  isLoadingPopularMovies,
  nowPlaying,
  isLoadingNowPlayingMovies
} = useMovieData();
</script>

<template>
  <main>
    <PartialBackground 
      :bg="`bg-[url('/images/movieposter.png')]`" 
      :height="'h-[600px]'" 
      :bgSiz="'bg-contain'"
      :bgRep="'bg-repeat'"
    />

    <MovieCarousel 
      :movies="popularMovies" 
      :isLoading="isLoadingPopularMovies" 
    />

    <NowPlayingSection 
      :movies="nowPlaying" 
      :isLoading="isLoadingNowPlayingMovies"
    />
  </main>
</template>