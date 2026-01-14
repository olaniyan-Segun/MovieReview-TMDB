<script setup>
import { ref } from "vue";
import { useRouter } from 'vue-router';

const router = useRouter();
const isMobileMenuOpen = ref(false);

const navigationItems = ref([
  {
    label: 'Home',
    icon: 'pi pi-home',
    path: '/'
  },
  {
    label: 'Movies',
    icon: 'pi pi-video',
    children: [
      { label: 'All Movies', icon: 'pi pi-bolt', path: '/movies' },
      // { label: 'Popular Movies', icon: 'pi pi-bolt', path: '/movies/popular' },
      // { label: 'Top Rated', icon: 'pi pi-star', path: '/movies/top-rated' },
      // { label: 'latest Movies', icon: 'pi pi-bolt', path: '/movies/latest' },
      // { label: 'Playing Movies', icon: 'pi pi-bolt', path: '/movies/playing' },
    ]
  },
  {
    label: 'TV Series',
    icon: 'pi pi-desktop',
    children: [
      { label: 'All Series', icon: 'pi pi-bolt', path: '/tvseries' },
      // { label: 'Latest Series', icon: 'pi pi-bolt', path: '/tv/latest' },
      // { label: 'Popular Series', icon: 'pi pi-bolt', path: '/tv/popular' },
      // { label: 'Top Rated', icon: 'pi pi-star', path: '/tv/top-rated' }
    ]
  },
  // {
  //   label: 'Reviews',
  //   icon: 'pi pi-comment',
  //   path: '/review'
  // },
  // {
  //   label: 'Profile',
  //   icon: 'pi pi-user',
  //   path: '/profile'
  // }
]);

const toggleMobileMenu = () => {
  isMobileMenuOpen.value = !isMobileMenuOpen.value;
};

const navigateTo = (path) => {
  router.push(path);
  isMobileMenuOpen.value = false;
};

const isDarkMode = ref(false);
const toggleDarkMode = () => {
  isDarkMode.value = !isDarkMode.value;
  document.documentElement.classList.toggle('my-app-dark');
};
</script>

<template>
  <header class="relative z-50 h-24">
    <div class="container mx-auto px-4">
      <nav class="h-16 flex items-center justify-between">
        <!-- Logo -->
        <RouterLink to="/" class="flex items-center">
          <h1 class="text-2xl md:text-3xl font-bold text-white">CineCritique</h1>
        </RouterLink>

        <!-- Desktop Navigation -->
        <div class="hidden md:flex items-center space-x-6">
          <template v-for="item in navigationItems" :key="item.label">
            <!-- Regular Navigation Item -->
            <RouterLink
              v-if="!item.children"
              :to="item.path"
              class="flex items-center space-x-1 text-gray-300 hover:text-white transition-colors px-3 py-2 rounded-md hover:bg-primary"
            >
              <i :class="item.icon" class="text-lg"></i>
              <span>{{ item.label }}</span>
            </RouterLink>

            <!-- Dropdown Menu -->
            <div v-else class="relative group">
              <button
                class="flex items-center space-x-1 text-gray-300 hover:text-white transition-colors px-3 py-2 rounded-md hover:bg-primary"
              >
                <i :class="item.icon" class="text-lg"></i>
                <span>{{ item.label }}</span>
                <i class="pi pi-chevron-down text-sm ml-1"></i>
              </button>

              <!-- Dropdown Content -->
              <div class="absolute left-0 mt-2 w-48 rounded-md shadow-lg bg-primary-deep ring-1 ring-black ring-opacity-5 opacity-0 invisible group-hover:opacity-100 group-hover:visible transition-all duration-200">
                <div class="py-1">
                  <RouterLink
                    v-for="child in item.children"
                    :key="child.label"
                    :to="child.path"
                    class="flex items-center space-x-2 px-4 py-2 text-sm text-gray-300 hover:text-white hover:bg-primary"
                  >
                    <i :class="child.icon"></i>
                    <span>{{ child.label }}</span>
                  </RouterLink>
                </div>
              </div>
            </div>
          </template>

          <!-- Dark Mode Toggle -->
          <!-- <button
            @click="toggleDarkMode"
            class="p-2 rounded-full hover:bg-primary text-gray-300 hover:text-white transition-colors"
          >
            <i :class="isDarkMode ? 'pi pi-moon' : 'pi pi-sun'" class="text-xl"></i>
          </button> -->
        </div>

        <!-- Mobile Menu Button -->
        <div class="flex items-center gap-4 md:hidden">
          <button
            @click="toggleDarkMode"
            class="p-2 rounded-full hover:bg-primary text-gray-300 hover:text-white transition-colors"
          >
            <i :class="isDarkMode ? 'pi pi-moon' : 'pi pi-sun'" class="text-xl"></i>
          </button>
          
          <button
            @click="toggleMobileMenu"
            class="p-2 rounded-md hover:bg-primary text-gray-300 hover:text-white transition-colors"
          >
            <i :class="isMobileMenuOpen ? 'pi pi-times' : 'pi pi-bars'" class="text-xl"></i>
          </button>
        </div>
      </nav>

      <!-- Mobile Menu -->
      <div
        v-show="isMobileMenuOpen"
        class="md:hidden"
      >
        <div class="px-2 pt-2 pb-3 space-y-1">
          <template v-for="item in navigationItems" :key="item.label">
            <!-- Regular Navigation Item -->
            <RouterLink
              v-if="!item.children"
              :to="item.path"
              class="flex items-center space-x-2 text-gray-300 hover:text-white hover:bg-primary px-3 py-2 rounded-md"
              @click="isMobileMenuOpen = false"
            >
              <i :class="item.icon"></i>
              <span>{{ item.label }}</span>
            </RouterLink>

            <!-- Dropdown Items -->
            <div v-else class="space-y-1">
              <div class="flex items-center space-x-2 text-gray-400 px-3 py-2">
                <i :class="item.icon"></i>
                <span>{{ item.label }}</span>
              </div>
              <RouterLink
                v-for="child in item.children"
                :key="child.label"
                :to="child.path"
                class="flex items-center space-x-2 text-gray-300 hover:text-white hover:bg-primary px-6 py-2 rounded-md"
                @click="isMobileMenuOpen = false"
              >
                <i :class="child.icon"></i>
                <span>{{ child.label }}</span>
              </RouterLink>
            </div>
          </template>
        </div>
      </div>
    </div>
  </header>
</template>

<style scoped>
.container {
  max-width: 1280px;
}
</style>