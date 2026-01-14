<script setup>
import { ref, onMounted, computed, watch } from 'vue';
import { fetchmovieGenreList } from '@/services/tmdbServices';
import Dropdown from 'primevue/dropdown';
import MultiSelect from 'primevue/multiselect';
import InputNumber from 'primevue/inputnumber';
import Slider from 'primevue/slider';

const props = defineProps({
  selectedGenres: Array,
  selectedYear: String,
  sortBy: String,
  voteAverage: Array,
  withPeople: Array,
  showAdvanced: Boolean
});

const emit = defineEmits([
  'update:selectedGenres',
  'update:selectedYear',
  'update:sortBy',
  'update:voteAverage',
  'update:withPeople',
  'update:showAdvanced'
]);

// Local refs to track the state
const localGenres = ref(props.selectedGenres || []);
const localYear = ref(props.selectedYear || '');
const localSort = ref(props.sortBy || 'popularity.desc');
const localVoteRange = ref(props.voteAverage || [0, 10]);
const localPeople = ref(props.withPeople || []);
const advancedFiltersVisible = ref(props.showAdvanced);
const genres = ref([]);
const years = ref([]);

// Generate years from 1940 to current year
const generateYears = () => {
  const currentYear = new Date().getFullYear();
  const yearsList = [{ label: 'All Years', value: '' }];
  for (let year = currentYear; year >= 1940; year--) {
    yearsList.push({ 
      label: year.toString(), 
      value: year.toString() 
    });
  }
  years.value = yearsList;
};

const sortOptions = [
  { label: 'Popularity (Desc)', value: 'popularity.desc' },
  { label: 'Popularity (Asc)', value: 'popularity.asc' },
  { label: 'Rating (Desc)', value: 'vote_average.desc' },
  { label: 'Rating (Asc)', value: 'vote_average.asc' },
  { label: 'Release Date (Desc)', value: 'release_date.desc' },
  { label: 'Release Date (Asc)', value: 'release_date.asc' },
  { label: 'Title (A-Z)', value: 'title.asc' },
  { label: 'Title (Z-A)', value: 'title.desc' },
  { label: 'Revenue (Desc)', value: 'revenue.desc' },
  { label: 'Budget (Desc)', value: 'budget.desc' }
];

onMounted(async () => {
  try {
    const genreList = await fetchmovieGenreList();
    genres.value = genreList.map(genre => ({
      label: genre.name,
      value: genre.id
    }));
  } catch (error) {
    console.error('Error fetching genres:', error);
  }
  generateYears();
});

// Watch for prop changes to update local state
watch(() => props.selectedGenres, (newValue) => {
  localGenres.value = newValue;
});

watch(() => props.selectedYear, (newValue) => {
  localYear.value = newValue;
});

watch(() => props.sortBy, (newValue) => {
  localSort.value = newValue;
});

watch(() => props.voteAverage, (newValue) => {
  localVoteRange.value = newValue;
});

watch(() => props.withPeople, (newValue) => {
  localPeople.value = newValue;
});

watch(() => props.showAdvanced, (newValue) => {
  advancedFiltersVisible.value = newValue;
});

// Update handlers
const updateGenres = (value) => {
  localGenres.value = value;
  emit('update:selectedGenres', value);
};

const updateYear = (value) => {
  localYear.value = value;
  emit('update:selectedYear', value);
};

const updateSort = (value) => {
  localSort.value = value;
  emit('update:sortBy', value);
};

const updateVoteRange = (value) => {
  localVoteRange.value = value;
  emit('update:voteAverage', value);
};

const updatePeople = (value) => {
  localPeople.value = value;
  emit('update:withPeople', value);
};

const toggleAdvancedFilters = () => {
  advancedFiltersVisible.value = !advancedFiltersVisible.value;
  emit('update:showAdvanced', advancedFiltersVisible.value);
};

const resetFilters = () => {
  updateGenres([]);
  updateYear('');
  updateSort('popularity.desc');
  updateVoteRange([0, 10]);
  updatePeople([]);
};
</script>

<template>
  <div class="filters-container bg-stone-800 p-4 rounded-lg mb-8">
    <div class="grid grid-cols-1 md:grid-cols-3 gap-4 mb-2">
      <div class="filter-section">
        <label class="block text-sm mb-1 text-stone-400">Genres</label>
        <MultiSelect
          :modelValue="localGenres"
          :options="genres"
          optionLabel="label"
          placeholder="Select genres"
          class="w-full"
          @update:modelValue="updateGenres"
        />
      </div>

      <div class="filter-section">
        <label class="block text-sm mb-1 text-stone-400">Year</label>
        <Dropdown
          :modelValue="localYear"
          :options="years"
          optionLabel="label"
          optionValue="value"
          placeholder="Select year"
          class="w-full"
          @update:modelValue="updateYear"
        />
      </div>

      <div class="filter-section">
        <label class="block text-sm mb-1 text-stone-400">Sort By</label>
        <Dropdown
          :modelValue="localSort"
          :options="sortOptions"
          optionLabel="label"
          optionValue="value"
          placeholder="Sort by"
          class="w-full"
          @update:modelValue="updateSort"
        />
      </div>
    </div>
    
    <div class="flex justify-between items-center">
      <button
        class="text-sm text-stone-400 hover:text-primary flex items-center gap-1 transition-colors"
        @click="toggleAdvancedFilters"
      >
        <i :class="['pi', advancedFiltersVisible ? 'pi-chevron-up' : 'pi-chevron-down']"></i>
        {{ advancedFiltersVisible ? 'Hide advanced filters' : 'Show advanced filters' }}
      </button>
      
      <button
        v-if="localGenres.length || localYear || localSort !== 'popularity.desc' || 
              localVoteRange[0] > 0 || localVoteRange[1] < 10 || localPeople.length"
        class="text-sm bg-red-600 hover:bg-red-700 px-3 py-1 rounded-full transition-colors flex items-center gap-1"
        @click="resetFilters"
      >
        <i class="pi pi-refresh"></i>
        Reset all filters
      </button>
    </div>
    
    <div v-if="advancedFiltersVisible" class="mt-4 pt-4 border-t border-stone-700">
      <div class="grid grid-cols-1 md:grid-cols-2 gap-4">
        <div class="filter-section">
          <label class="block text-sm mb-1 text-stone-400">Rating ({{ localVoteRange[0] }} - {{ localVoteRange[1] }})</label>
          <Slider 
            :modelValue="localVoteRange" 
            range 
            :min="0" 
            :max="10" 
            :step="0.5" 
            class="mt-4" 
            @update:modelValue="updateVoteRange" 
          />
        </div>
        
        <div class="filter-section">
          <label class="block text-sm mb-1 text-stone-400">People (Cast/Crew)</label>
          <div class="flex gap-2">
            <InputNumber 
              :modelValue="localPeople" 
              placeholder="Person ID" 
              class="w-full" 
              @update:modelValue="updatePeople" 
            />
          </div>
          <small class="text-stone-500">Separate multiple IDs with commas</small>
        </div>
      </div>
    </div>
  </div>
</template>

<style scoped>
:deep(.p-dropdown),
:deep(.p-multiselect),
:deep(.p-inputnumber) {
  background: rgba(0, 0, 0, 0.5);
  border: 1px solid rgb(87, 83, 78);
}

:deep(.p-dropdown:hover),
:deep(.p-multiselect:hover),
:deep(.p-inputnumber:hover) {
  border-color: #f43f5e;
}

:deep(.p-dropdown-panel),
:deep(.p-multiselect-panel) {
  background: rgb(28, 25, 23);
  border: 1px solid rgb(87, 83, 78);
}

:deep(.p-dropdown-item),
:deep(.p-multiselect-item) {
  color: white;
}

:deep(.p-dropdown-item:hover),
:deep(.p-multiselect-item:hover) {
  background: rgba(244, 63, 94, 0.2);
}

:deep(.p-dropdown-item.p-highlight),
:deep(.p-multiselect-item.p-highlight) {
  background: #f43f5e;
}

:deep(.p-slider .p-slider-range) {
  background: #f43f5e;
}

:deep(.p-slider .p-slider-handle) {
  background: #f43f5e;
  border: 2px solid #fff;
}

:deep(.p-inputnumber-input) {
  color: white;
}

:deep(.p-multiselect-token) {
  background: #f43f5e;
  color: white;
}
</style>