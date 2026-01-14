<script setup>
import Dropdown from 'primevue/dropdown';
import MultiSelect from 'primevue/multiselect';
import Calendar from 'primevue/calendar';
import InputNumber from 'primevue/inputnumber';
import Slider from 'primevue/slider';
import { ref, onMounted, computed } from 'vue';
import { fetchmovieGenreList } from '@/services/tmdbServices';

const props = defineProps({
  selectedGenres: {
    type: Array,
    required: true
  },
  sortBy: {
    type: String,
    default: 'popularity.desc'
  },
  yearRange: {
    type: Array,
    default: () => [1900, new Date().getFullYear()]
  },
  minRating: {
    type: Number,
    default: 0
  },
  withOriginalLanguage: {
    type: String,
    default: ''
  },
  showAdvanced: {
    type: Boolean,
    default: false
  }
});

const emit = defineEmits([
  'update:selectedGenres', 
  'update:sortBy', 
  'update:yearRange',
  'update:minRating',
  'update:withOriginalLanguage',
  'update:showAdvanced',
  'reset'
]);

const genres = ref([]);
const isAdvancedVisible = ref(props.showAdvanced);
const sortOptions = [
  { label: 'Popularity (Desc)', value: 'popularity.desc' },
  { label: 'Popularity (Asc)', value: 'popularity.asc' },
  { label: 'Rating (Desc)', value: 'vote_average.desc' },
  { label: 'Rating (Asc)', value: 'vote_average.asc' },
  { label: 'Release Date (Desc)', value: 'primary_release_date.desc' },
  { label: 'Release Date (Asc)', value: 'primary_release_date.asc' },
  { label: 'Title (A-Z)', value: 'title.asc' },
  { label: 'Title (Z-A)', value: 'title.desc' },
  { label: 'Revenue (Desc)', value: 'revenue.desc' },
  { label: 'Budget (Desc)', value: 'budget.desc' }
];

// Common languages in movies/TV
const languageOptions = [
  { label: 'Any Language', val: '' },
  { label: 'English', val: 'en' },
  { label: 'Spanish', val: 'es' },
  { label: 'French', val: 'fr' },
  { label: 'German', val: 'de' },
  { label: 'Italian', val: 'it' },
  { label: 'Japanese', val: 'ja' },
  { label: 'Korean', val: 'ko' },
  { label: 'Chinese', val: 'zh' },
  { label: 'Hindi', val: 'hi' },
  { label: 'Russian', val: 'ru' }
];

// Quick genre filters
const popularGenres = [
  { label: 'Action', value: 28 },
  { label: 'Comedy', value: 35 },
  { label: 'Drama', value: 18 },
  { label: 'Horror', value: 27 },
  { label: 'Sci-Fi', value: 878 }
];

const currentYear = new Date().getFullYear();
const yearRangeValue = ref(props.yearRange);
const ratingValue = ref(props.minRating);
const languageValue = ref(props.withOriginalLanguage);

const toggleAdvanced = () => {
  isAdvancedVisible.value = !isAdvancedVisible.value;
  emit('update:showAdvanced', isAdvancedVisible.value);
};

const updateGenres = (value) => {
  emit('update:selectedGenres', value);
};

const updateSort = (value) => {
  emit('update:sortBy', value);
};

const updateYearRange = (value) => {
  // Ensure the range is valid
  if (Array.isArray(value) && value.length === 2) {
    if (value[0] > value[1]) {
      // Swap values if start is greater than end
      yearRangeValue.value = [value[1], value[0]];
    } else {
      yearRangeValue.value = value;
    }
   // console.log(yearRangeValue.value)
    emit('update:yearRange', yearRangeValue.value);
  }
};

const updateRating = (value) => {
  ratingValue.value = value;
  emit('update:minRating', value);
};

const updateLanguage = (value) => {
  languageValue.value = value;  
  emit('update:withOriginalLanguage', value);
};

const resetFilters = () => {
  updateGenres([]);
  updateSort('popularity');
  updateYearRange([1900, currentYear]);
  updateRating(0);
  updateLanguage('');
  emit('reset');
};

const selectGenre = (genreId) => {
  const genre = genres.value.find(g => g.value === genreId);
  if (genre) {
    const isSelected = props.selectedGenres.some(g => g.value === genreId);
    const newGenres = isSelected 
      ? props.selectedGenres.filter(g => g.value !== genreId)
      : [...props.selectedGenres, genre];
    updateGenres(newGenres);
  }
};

const hasActiveFilters = computed(() => {
  return props.selectedGenres.length > 0 ||
         props.sortBy !== 'popularity' ||
         props.yearRange[0] !== 1900 ||
         props.yearRange[1] !== currentYear ||
         props.minRating > 0 ||
         props.withOriginalLanguage !== '';
});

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
});
</script>

<template>
  <div class="flex flex-col gap-4">
    <div class="flex justify-between items-center">
      <!-- Quick Genre Filters -->
      <div class="quick-genres flex flex-wrap gap-2">
        <button
          v-for="genre in popularGenres"
          :key="genre.value"
          class="genre-pill px-3 py-1 rounded-full text-sm transition-all"
          :class="{
            'bg-primary text-white': selectedGenres.some(g => g.value === genre.value),
            'bg-stone-800 hover:bg-stone-700': !selectedGenres.some(g => g.value === genre.value)
          }"
          @click="selectGenre(genre.value)"
        >
          {{ genre.label }}
        </button>
      </div>
      
      <!-- Advanced Toggle -->
      <button
        class="advanced-toggle px-3 py-1 rounded-full text-sm bg-stone-700 hover:bg-stone-600 transition-all flex items-center gap-1"
        @click="toggleAdvanced"
      >
        <i class="pi" :class="isAdvancedVisible ? 'pi-chevron-up' : 'pi-chevron-down'"></i>
        {{ isAdvancedVisible ? 'Hide Advanced' : 'Advanced Search' }}
      </button>
    </div>
    
    <!-- Reset Button -->
    <div v-if="hasActiveFilters" class="flex justify-end">
      <button
        class="reset-btn px-3 py-1 rounded-full text-sm bg-red-600 hover:bg-red-700 transition-all flex items-center gap-1"
        @click="resetFilters"
      >
        <i class="pi pi-refresh"></i>
        Reset All Filters
      </button>
    </div>

    <!-- Advanced Search Panel -->
    <div v-if="isAdvancedVisible" class="advanced-panel bg-stone-800 p-4 rounded-lg mt-2 grid grid-cols-1 md:grid-cols-2 gap-4">
      <div class="flex flex-col gap-2">
        <label class="text-sm text-stone-300">Genres</label>
        <MultiSelect
          :modelValue="selectedGenres"
          :options="genres"
          optionLabel="label"
          placeholder="Select Genres..."
          class="w-full"
          @update:modelValue="updateGenres"
        >
          <template #value="slotProps">
            <div class="flex flex-wrap gap-1">
              <span
                v-for="genre in slotProps.value"
                :key="genre.value"
                class="px-2 py-1 bg-primary rounded-full text-xs"
              >
                {{ genre.label }}
              </span>
              <span v-if="slotProps.value.length === 0" class="text-stone-400">Select Genres...</span>
            </div>
          </template>
        </MultiSelect>
      </div>

      <div class="flex flex-col gap-2">
        <label class="text-sm text-stone-300">Sort By</label>
        <Dropdown
          :modelValue="sortBy"
          :options="sortOptions"
          optionLabel="label"
          optionValue="value"
          placeholder="Sort by"
          class="w-full"
          @update:modelValue="updateSort"
        />
      </div>

      <div class="flex flex-col gap-2">
        <label class="text-sm text-stone-300">Release Year Range</label>
        <div class="flex items-center gap-2">
          <InputNumber
            v-model="yearRangeValue[0]"
            :min="1900"
            :max="currentYear"
            @update:modelValue="updateYearRange(yearRangeValue)"
            class=" w-1/4"
          />
          <Slider
            v-model="yearRangeValue"
            :min="1900"
            :max="currentYear"
            :step="1"
            :range="true"
            @change="updateYearRange"
            class="w-1/2"
          />
          <InputNumber
            v-model="yearRangeValue[1]"
            :min="1900"
            :max="currentYear"
            @update:modelValue="updateYearRange(yearRangeValue)"
            class="w-1/4"
          />
        </div>
      </div>

      <div class="flex flex-col gap-2 self-center">
        <label class="text-sm text-stone-300">Minimum Rating ({{ ratingValue }})</label>
        <div class="flex items-center gap-2">
          <Slider
            :modelValue="ratingValue"
            :min="0"
            :max="10"
            :step="0.5"
            @update:modelValue="updateRating"
            class="w-full"
          />
        </div>
      </div>

      <div class="flex flex-col gap-2 md:col-span-2">
        <label class="text-sm text-stone-300">Original Language</label>
        <Dropdown
          :modelValue="languageValue"
          :options="languageOptions"
          optionLabel="label"
          placeholder="Select Language"
          class="w-full"
          @update:modelValue="e => updateLanguage(e)"
        />
      </div>
    </div>
  </div>
</template>

<style scoped>
.genre-pill {
  transition: all 0.2s ease;
}

.genre-pill:hover {
  transform: translateY(-1px);
}

:deep(.p-dropdown),
:deep(.p-multiselect),
:deep(.p-inputnumber),
:deep(.p-calendar) {
  background: rgba(0, 0, 0, 0.5);
  border: 1px solid rgb(87, 83, 78);
}

:deep(.p-dropdown:hover),
:deep(.p-multiselect:hover),
:deep(.p-inputnumber:hover),
:deep(.p-calendar:hover) {
  border-color: #f43f5e;
}

:deep(.p-dropdown-panel),
:deep(.p-multiselect-panel),
:deep(.p-calendar-panel) {
  background: rgb(28, 25, 23);
  border: 1px solid rgb(87, 83, 78);
}

:deep(.p-dropdown-item),
:deep(.p-multiselect-item),
:deep(.p-calendar-event) {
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

:deep(.p-multiselect-token) {
  background: #f43f5e;
  padding: 0.25rem 0.5rem;
  border-radius: 9999px;
}

:deep(.p-slider) {
  background: rgba(244, 63, 94, 0.2);
}

:deep(.p-slider-range) {
  background: #f43f5e;
}

:deep(.p-slider-handle) {
  border-color: #f43f5e;
  background: #f43f5e;
}

:deep(.p-inputnumber-input) {
  color: white;
  text-align: center;
}

.advanced-panel {
  animation: fadeIn 0.3s ease;
}



@keyframes fadeIn {
  from { opacity: 0; transform: translateY(-10px); }
  to { opacity: 1; transform: translateY(0); }
}
</style>