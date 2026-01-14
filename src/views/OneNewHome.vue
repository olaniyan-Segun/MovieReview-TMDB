<script setup>
import MovieCarousel from "@/components/movies/MovieCarousel.vue";
</script>

<template>
    <div class="flex items-center w-full">

        <div class="container min-h-screen bg-stone-900">
            <section class="hero-section h-[500px] grid grid-cols-[1fr_2fr] justify-center items-center gap-3 bg-stone-800">
                <div class="max-w-2xl">
              <h1 class="text-5xl font-bold mb-4">Your Movie Hub</h1>
              <p class=" text-stone-300 mb-8">
                Discover the latest movies and TV shows, all in one place
              </p>
              <RouterLink 
                to="/movies/latest" 
                class="bg-primary hover:bg-red-700 px-6 py-3 rounded-full inline-flex items-center gap-2 transition-colors"
              >
                Latest Movies
                <i class="pi pi-arrow-right"></i>
              </RouterLink>
            </div>

          <!-- Latest Movies Carousel -->
          <div class="w-full">
        <MovieCarousel :movies="latestMovies" />
      </div>            
            </section>
        </div>
    </div>
</template>

