<RouterLink 
  v-for="series in similarSeries" 
  :key="series.id"
  :to="{
    name: 'tv-series',
    params: {
      id: series.id.toString(),
      name: series.name.toLowerCase().replace(/[^a-z0-9]+/g, '-')
    }
  }"
  class="series-card bg-stone-800 rounded-lg overflow-hidden"
>
  <!-- Card content -->
</RouterLink> 