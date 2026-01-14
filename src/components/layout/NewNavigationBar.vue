<script setup> 
import { ref } from 'vue';
import { RouterLink } from 'vue-router';

const mobileMenuOpen = ref(false);

const toggleMobileMenu = () => {
  mobileMenuOpen.value = !mobileMenuOpen.value;
};
</script>

<template>
  <nav class="bg-stone-900/80 backdrop-blur-sm fixed w-full z-50">
    <div class="container mx-auto px-8">
      <div class="flex justify-between items-center h-16">
        <!-- Logo -->
        <RouterLink to="/" class="text-2xl font-bold text-primary">
          MovieHub
        </RouterLink>

        <!-- Desktop Menu -->
        <div class="hidden md:flex items-center gap-8">
          <RouterLink 
            v-for="item in ['Movies', 'TV Series', 'Latest', 'Top Rated']"
            :key="item"
            :to="'/' + item.toLowerCase().replace(' ', '-')"
            class="hover:text-primary transition-colors"
          >
            {{ item }}
          </RouterLink>
        </div>

        <!-- Search and Profile -->
        <div class="hidden md:flex items-center gap-4">
          <button class="p-2 hover:text-primary transition-colors">
            <i class="pi pi-search text-xl"></i>
          </button>
          <RouterLink to="/profile" class="p-2 hover:text-primary transition-colors">
            <i class="pi pi-user text-xl"></i>
          </RouterLink>
        </div>

        <!-- Mobile Menu Button -->
        <button 
          class="md:hidden p-2 hover:text-primary transition-colors"
          @click="toggleMobileMenu"
        >
          <i class="pi" :class="mobileMenuOpen ? 'pi-times' : 'pi-bars'"></i>
        </button>
      </div>

      <!-- Mobile Menu -->
      <div 
        v-show="mobileMenuOpen"
        class="md:hidden py-4 space-y-4"
      >
        <RouterLink 
          v-for="item in ['Movies', 'TV Series', 'Latest', 'Top Rated']"
          :key="item"
          :to="'/' + item.toLowerCase().replace(' ', '-')"
          class="block py-2 hover:text-primary transition-colors"
          @click="mobileMenuOpen = false"
        >
          {{ item }}
        </RouterLink>
        <div class="flex items-center gap-4 pt-4 border-t border-stone-700">
          <button class="p-2 hover:text-primary transition-colors">
            <i class="pi pi-search text-xl"></i>
          </button>
          <RouterLink 
            to="/profile" 
            class="p-2 hover:text-primary transition-colors"
            @click="mobileMenuOpen = false"
          >
            <i class="pi pi-user text-xl"></i>
          </RouterLink>
        </div>
      </div>
    </div>
  </nav>
</template>

<style scoped>
.router-link-active {
  color: #f43f5e;
}
</style>