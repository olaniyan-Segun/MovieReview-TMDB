<script setup>
import { ref, onMounted, onErrorCaptured } from 'vue';
import { useRoute } from 'vue-router';
import { fetchTvSeriesDetails } from '@/services/tmdbServices';
import MoonLoader from 'vue-spinner/src/MoonLoader.vue';
import TabView from 'primevue/tabview';
import TabPanel from 'primevue/tabpanel';
import OverviewTab from '@/components/tv/OverviewTab.vue';

const route = useRoute();
const series = ref(null);
const isLoading = ref(true);
const error = ref(null);
const crew = ref([]);
const cast = ref([]);

onMounted(async () => {
  try {
    isLoading.value = true;
    const id = route.params.id;
    const response = await fetchTvSeriesDetails(id);
    series.value = response;
    
    // Assuming these are part of the response or separate API calls
    crew.value = response.crew || [];
    cast.value = response.cast || [];
  } catch (err) {
    error.value = err.message;
    console.error('Error fetching series details:', err);
  } finally {
    isLoading.value = false;
  }
});

onErrorCaptured((err, instance, info) => {
  console.error('Captured error:', err, info);
  error.value = 'Something went wrong. Please try again later.';
  return false; // Prevent error propagation
});
</script>

<template>
  <div class="tv-series-details">
    <div v-if="isLoading" class="loading-state flex justify-center items-center min-h-[400px]">
      <MoonLoader color="#f43f5e" />
    </div>
    
    <div v-else-if="error" class="error-state text-center text-red-500 p-4">
      {{ error }}
    </div>
    
    <div v-else-if="series" class="series-content">
      <TabView>
        <TabPanel header="Overview">
          <OverviewTab 
            :series="series"
            :crew="crew"
            :cast="cast"
            :watchProviders="series.watchProviders || {}"
          />
        </TabPanel>
        <!-- Add other TabPanels as needed -->
      </TabView>
    </div>
  </div>
</template>

<style scoped>
.tv-series-details {
  @apply p-4;
}

.loading-state {
  @apply min-h-[400px] flex items-center justify-center;
}

.error-state {
  @apply text-center text-red-500 p-4;
}

.series-content {
  @apply max-w-7xl mx-auto;
}
</style> 