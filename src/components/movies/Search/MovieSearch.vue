<script setup>
import { ref, watch } from 'vue';
import { debounce } from 'lodash';

const emit = defineEmits(['search']);
const searchQuery = ref('');

// Debounced search function
const debouncedSearch = debounce((value) => {
  emit('search', value);
}, 300);

watch(searchQuery, (newValue) => {
  debouncedSearch(newValue);
});
</script>

<template>
  <div class="search-container mb-8">
    <span class="p-input-icon-left w-full">
      <InputText 
        v-model="searchQuery"
        placeholder="Search movies..."
        class="w-full p-3"
      />
    </span>
  </div>
</template>