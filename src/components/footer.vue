<script setup>
import { RouterLink } from 'vue-router';

const currentYear = new Date().getFullYear();

const footerLinks = {
  about: [
    { name: 'About Us', path: '/about' },
    { name: 'Our Team', path: '/team' },
    { name: 'Contact', path: '/contact' },
  ],
  legal: [
    { name: 'Privacy Policy', path: '/privacy' },
    { name: 'Terms of Service', path: '/terms' },
    { name: 'Cookie Policy', path: '/cookies' },
  ],
  social: [
    { icon: 'pi pi-instagram', name: 'Instagram', path: '/', color: 'hover:text-purple-600' },
    { icon: 'pi pi-facebook', name: 'Facebook', path: '/', color: 'hover:text-blue-600' },
    { icon: 'pi pi-whatsapp', name: 'WhatsApp', path: '/', color: 'hover:text-green-700' },
    { icon: 'pi pi-twitter', name: 'Twitter', path: '/', color: 'hover:text-black' },
  ]
};
</script>

<template>
  <footer class="bg-gray-800 text-gray-200 w-full">
    <!-- Main Footer Content -->
    <div class="container mx-auto px-4 py-5">
      <div class="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
        <!-- Brand Section -->
        <div class="space-y-2">
          <RouterLink to="/" class="block">
            <h2 class="text-3xl font-bold">CineCritique</h2>
          </RouterLink>
          <p class="text-gray-400 text-sm">
            Your ultimate destination for movie reviews, ratings, and cinematic discussions.
          </p>
        </div>

        <!-- Quick Links -->
        <div class="space-y-2">
          <h3 class="text-xl font-semibold">About : </h3>
          <ul class="space-y-2">
            <li v-for="link in footerLinks.about" :key="link.path">
              <RouterLink 
                :to="link.path"
                class="text-gray-400 hover:text-white transition-colors"
              >
                {{ link.name }}
              </RouterLink>
            </li>
          </ul>
        </div>

        <!-- Legal Links -->
        <div class="space-y-2">
          <h3 class="text-xl font-semibold">Legal : </h3>
          <ul class="space-y-2">
            <li v-for="link in footerLinks.legal" :key="link.path">
              <RouterLink 
                :to="link.path"
                class="text-gray-400 hover:text-white transition-colors"
              >
                {{ link.name }}
              </RouterLink>
            </li>
          </ul>
        </div>

        <!-- Social Links -->
        <div class="space-y-2">
          <h3 class="text-xl font-semibold">Connect With Us</h3>
          <div class="flex flex-wrap gap-4">
            <RouterLink 
              v-for="social in footerLinks.social"
              :key="social.name"
              :to="social.path"
              :title="social.name"
              :class="[
                social.color,
                'p-2 bg-gray-700 rounded-full hover:bg-gray-600 transition-all'
              ]"
            >
              <i :class="social.icon" class="text-xl"></i>
              <span class="sr-only">{{ social.name }}</span>
            </RouterLink>
          </div>
          <div class="mt-4">
            <h4 class="text-sm font-semibold mb-2">Subscribe to our newsletter</h4>
            <div class="flex gap-2">
              <input 
                type="email" 
                placeholder="Enter your email"
                class="px-3 py-2 bg-gray-700 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500 text-sm flex-1"
              >
              <button class="px-4 py-2 bg-blue-600 hover:bg-blue-700 rounded-lg text-sm transition-colors">
                <i class="pi pi-paper-plane" style="font-size:2rem;"></i>
              </button>
            </div>
          </div>
        </div>
      </div>
    </div>

    <!-- Bottom Bar -->
    <div class="border-t border-gray-700 bg-gray-900">
      <div class="container mx-auto px-4 py-4">
        <div class="flex flex-col md:flex-row justify-between items-center gap-4">
          <div class="text-sm text-gray-400">
            &copy; {{ currentYear }} CineCritique. All rights reserved.
          </div>
          <div class="flex gap-6 text-sm text-gray-400">
            <RouterLink 
              v-for="link in footerLinks.legal"
              :key="link.path"
              :to="link.path"
              class="hover:text-white transition-colors"
            >
              {{ link.name }}
            </RouterLink>
          </div>
        </div>
      </div>
    </div>
  </footer>
</template>

<style scoped>
.container {
  max-width: 1280px;
}
</style>