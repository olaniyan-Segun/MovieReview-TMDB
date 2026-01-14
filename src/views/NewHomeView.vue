 <script setup>
import { ref, onMounted } from 'vue';
import { fetchLatestMovies, fetchTrendingMovies, fetchTopRatedMovies, fetchUpcomingMovies } from '@/services/tmdbServices';
import MovieCarousel from '@/components/movies/MovieCarousel.vue';
import NewNavigationBar from '@/components/layout/NewNavigationBar.vue';

const latestMovies = ref([]);
const trendingMovies = ref([]);
const topRatedMovies = ref([]);
const upcomingMovies = ref([]);
const isLoading = ref(true);

onMounted(async () => {
  try {
    const [latest, trending, topRated, upcoming] = await Promise.all([
      fetchLatestMovies(),
      fetchTrendingMovies(),
      fetchTopRatedMovies(),
      fetchUpcomingMovies()
    ]);

    latestMovies.value = latest.results.slice(0, 4);
    trendingMovies.value = trending.results.slice(0, 3);
    topRatedMovies.value = topRated.results.slice(0, 3);
    upcomingMovies.value = upcoming.results.slice(0, 3);
  } catch (error) {
    console.error('Error fetching movies:', error);
  } finally {
    isLoading.value = false;
  }
});
</script>

<template>
  <div class="min-h-screen bg-stone-900">
    <NewNavigationBar />
    
    <!-- Hero Section -->
    <section class="hero-section relative h-[600px] px-8 py-16 flex items-center bg-stone-200">
      <div class="container mx-auto relative z-10 w-fit px-6">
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
      </div>
      
      <!-- Latest Movies Carousel -->
      <div class="w-full">
        <MovieCarousel :movies="latestMovies" />
      </div>
    </section>

    <!-- Popular Genres -->
    <section class="py-12 px-8">
      <div class="container mx-auto">
        <div class="flex justify-between items-center mb-8">
          <h2 class="text-2xl font-bold">Popular Genres</h2>
          <RouterLink to="/movies" class="text-primary hover:text-red-400">
            View All
          </RouterLink>
        </div>
        
        <div class="grid grid-cols-2 md:grid-cols-4 gap-4">
          <RouterLink 
            v-for="genre in ['Action', 'Drama', 'Comedy', 'Horror']" 
            :key="genre"
            to="/movies"
            class="genre-card bg-stone-800 rounded-lg p-8 text-center hover:bg-stone-700 transition-colors"
          >
            {{ genre }}
          </RouterLink>
        </div>
      </div>
    </section>

    <!-- Movie Categories -->
    <section class="py-12 px-8">
      <div class="container mx-auto grid gap-16">
        <!-- Trending Now -->
        <div class="category-section">
          <div class="flex justify-between items-center mb-8">
            <div class="flex items-center gap-3">
              <i class="pi pi-chart-line text-2xl"></i>
              <h2 class="text-2xl font-bold">Trending Now</h2>
            </div>
            <RouterLink to="/movies" class="text-primary hover:text-red-400">
              Explore
            </RouterLink>
          </div>
          <MovieCarousel :movies="trendingMovies" />
        </div>

        <!-- Top Rated -->
        <div class="category-section">
          <div class="flex justify-between items-center mb-8">
            <div class="flex items-center gap-3">
              <i class="pi pi-star-fill text-2xl"></i>
              <h2 class="text-2xl font-bold">Top Rated</h2>
            </div>
            <RouterLink to="/movies" class="text-primary hover:text-red-400">
              Explore
            </RouterLink>
          </div>
          <MovieCarousel :movies="topRatedMovies" />
        </div>

        <!-- Coming Soon -->
        <div class="category-section">
          <div class="flex justify-between items-center mb-8">
            <div class="flex items-center gap-3">
              <i class="pi pi-calendar text-2xl"></i>
              <h2 class="text-2xl font-bold">Coming Soon</h2>
            </div>
            <RouterLink to="/movies" class="text-primary hover:text-red-400">
              Explore
            </RouterLink>
          </div>
          <MovieCarousel :movies="upcomingMovies" />
        </div>
      </div>
    </section>
  </div>
</template>

<style scoped>
.hero-section {
  background: linear-gradient(to right, rgb(28 25 23) 60%, transparent);
}

.genre-card {
  transition: all 0.3s ease;
}

.genre-card:hover {
  transform: translateY(-4px);
}
</style>