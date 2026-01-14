<template>
  <div class="min-h-screen flex flex-col items-center justify-center relative overflow-hidden bg-gradient-to-b from-stone-900 to-stone-800">
    <!-- Film Grain Overlay -->
    <div class="absolute inset-0 bg-noise opacity-[0.03] pointer-events-none"></div>
    
    <!-- Animated Background -->
    <div class="absolute inset-0 overflow-hidden">
      <div v-for="i in 100" :key="i" 
        class="shooting-star"
        :style="{
          '--delay': `${Math.random() * 8}s`,
          '--duration': `${Math.random() * 3 + 1}s`,
          '--top': `${Math.random() * 100}%`,
          '--left': `${Math.random() * 100}%`,
          '--size': `${Math.random() * 7 + 1}px`
        }"
      ></div>
    </div>

    <!-- Content -->
    <div class="relative z-10 text-center px-4 max-w-4xl mx-auto">
      <!-- Decorative Film Strip -->
      <div class="film-strip-top mb-8 opacity-50"></div>

      <!-- 404 Text -->
      <div class="glitch-wrapper mb-6">
        <h1 class="text-7xl md:text-9xl font-bold text-primary glitch-text"
            data-text="404">
          404
        </h1>
      </div>

      <!-- Film Reel Animation -->
      <div class="relative film-reel mb-12">
        <svg class="w-20 h-20 md:w-24 md:h-24 mx-auto animate-spin-slow" viewBox="0 0 100 100">
          <circle cx="50" cy="50" r="45" fill="none" stroke="#f43f5e" stroke-width="2"/>
          <circle cx="50" cy="15" r="8" fill="#f43f5e" class="pulse"/>
          <circle cx="85" cy="50" r="8" fill="#f43f5e" class="pulse"/>
          <circle cx="50" cy="85" r="8" fill="#f43f5e" class="pulse"/>
          <circle cx="15" cy="50" r="8" fill="#f43f5e" class="pulse"/>
        </svg>
        <div class="absolute inset-0 animate-ping-slow opacity-50">
          <svg class="w-20 h-20 md:w-24 md:h-24 mx-auto" viewBox="0 0 100 100">
            <circle cx="50" cy="50" r="45" fill="none" stroke="#f43f5e" stroke-width="1"/>
          </svg>
        </div>
      </div>

      <!-- Error Message -->
      <h2 class="text-3xl md:text-4xl font-semibold mb-4 text-white tracking-wider">
        Scene Not Found
      </h2>
      <p class="text-lg md:text-xl text-gray-400 mb-12 max-w-2xl mx-auto">
        The scene you're looking for seems to be on the cutting room floor. Our editor must have misplaced it during the final cut.
      </p>

      <!-- Action Buttons -->
      <div class="flex flex-col sm:flex-row gap-6 justify-center">
        <button 
          @click="$router.go(-1)"
          class="group px-8 py-4 bg-primary text-white rounded-lg hover:bg-red-700 transition-all duration-300 flex items-center justify-center gap-3 transform hover:scale-105"
        >
          <svg xmlns="http://www.w3.org/2000/svg" 
               class="h-5 w-5 transform group-hover:-translate-x-1 transition-transform duration-300" 
               viewBox="0 0 20 20" 
               fill="currentColor">
            <path fill-rule="evenodd" d="M9.707 14.707a1 1 0 01-1.414 0l-4-4a1 1 0 010-1.414l4-4a1 1 0 011.414 1.414L7.414 9H15a1 1 0 110 2H7.414l2.293 2.293a1 1 0 010 1.414z" clip-rule="evenodd" />
          </svg>
          Previous Scene
        </button>
        <router-link 
          to="/" 
          class="group px-8 py-4 bg-stone-700 text-white rounded-lg hover:bg-stone-600 transition-all duration-300 flex items-center justify-center gap-3 transform hover:scale-105"
        >
          <svg xmlns="http://www.w3.org/2000/svg" 
               class="h-5 w-5 transform group-hover:scale-110 transition-transform duration-300" 
               viewBox="0 0 20 20" 
               fill="currentColor">
            <path d="M10.707 2.293a1 1 0 00-1.414 0l-7 7a1 1 0 001.414 1.414L4 10.414V17a1 1 0 001 1h2a1 1 0 001-1v-2a1 1 0 011-1h2a1 1 0 011 1v2a1 1 0 001 1h2a1 1 0 001-1v-6.586l.293.293a1 1 0 001.414-1.414l-7-7z" />
          </svg>
          Back to Home
        </router-link>
      </div>

      <!-- Decorative Film Strip -->
      <div class="film-strip-bottom mt-8 opacity-50"></div>
    </div>
  </div>
</template>

<script setup>
import { useRouter } from 'vue-router'
</script>

<style scoped>
.shooting-star {
  position: absolute;
  width: var(--size);
  height: var(--size);
  background: white;
  border-radius: 50%;
  top: var(--top);
  left: var(--left);
  animation: shooting var(--duration) linear infinite;
  animation-delay: var(--delay);
  opacity: 0;
  box-shadow: 0 0 5px white;
}

.bg-noise {
  background-image: url("data:image/svg+xml,%3Csvg viewBox='0 0 400 400' xmlns='http://www.w3.org/2000/svg'%3E%3Cfilter id='noiseFilter'%3E%3CfeTurbulence type='fractalNoise' baseFrequency='0.95' numOctaves='3' stitchTiles='stitch'/%3E%3C/filter%3E%3Crect width='100%' height='100%' filter='url(%23noiseFilter)'/%3E%3C/svg%3E");
}

@keyframes shooting {
  0% {
    transform: translateX(0) translateY(0) rotate(35deg) scale(0);
    opacity: 0;
  }
  10% {
    opacity: 1;
  }
  20% {
    transform: translateX(300px) translateY(-300px) rotate(35deg) scale(1);
    opacity: 0;
  }
  100% {
    transform: translateX(300px) translateY(-300px) rotate(35deg) scale(1);
    opacity: 0;
  }
}

.animate-spin-slow {
  animation: spin 8s linear infinite;
}

.animate-ping-slow {
  animation: ping 2s cubic-bezier(0, 0, 0.2, 1) infinite;
}

.pulse {
  animation: pulse 2s infinite;
}

@keyframes spin {
  from {
    transform: rotate(0deg);
  }
  to {
    transform: rotate(360deg);
  }
}

@keyframes ping {
  75%, 100% {
    transform: scale(1.2);
    opacity: 0;
  }
}

@keyframes pulse {
  0% {
    opacity: 1;
  }
  50% {
    opacity: 0.5;
  }
  100% {
    opacity: 1;
  }
}

.glitch-text {
  position: relative;
  color: #f43f5e;
  text-shadow: 0.05em 0 0 #00fffc, -0.03em -0.04em 0 #fc00ff,
                0.025em 0.04em 0 #fffc00;
  animation: glitch 725ms infinite;
}

.glitch-text span {
  position: absolute;
  top: 0;
  left: 0;
}

@keyframes glitch {
  0% {
    text-shadow: 0.05em 0 0 #00fffc, -0.03em -0.04em 0 #fc00ff,
                 0.025em 0.04em 0 #fffc00;
  }
  15% {
    text-shadow: 0.05em 0 0 #00fffc, -0.03em -0.04em 0 #fc00ff,
                 0.025em 0.04em 0 #fffc00;
  }
  16% {
    text-shadow: -0.05em -0.025em 0 #00fffc, 0.025em 0.035em 0 #fc00ff,
                 -0.05em -0.05em 0 #fffc00;
  }
  49% {
    text-shadow: -0.05em -0.025em 0 #00fffc, 0.025em 0.035em 0 #fc00ff,
                 -0.05em -0.05em 0 #fffc00;
  }
  50% {
    text-shadow: 0.05em 0.035em 0 #00fffc, 0.03em 0 0 #fc00ff,
                 0 -0.04em 0 #fffc00;
  }
  99% {
    text-shadow: 0.05em 0.035em 0 #00fffc, 0.03em 0 0 #fc00ff,
                 0 -0.04em 0 #fffc00;
  }
  100% {
    text-shadow: -0.05em 0 0 #00fffc, -0.025em -0.04em 0 #fc00ff,
                 -0.04em -0.025em 0 #fffc00;
  }
}

.film-strip-top, .film-strip-bottom {
  height: 24px;
  background-image: linear-gradient(90deg, #000 0%, #000 70%, transparent 70%),
                    linear-gradient(90deg, #000 0%, #000 70%, transparent 70%),
                    linear-gradient(90deg, #000 0%, #000 70%, transparent 70%);
  background-size: 20px 8px;
  background-repeat: repeat-x;
  position: relative;
}

.film-strip-top::before, .film-strip-bottom::before {
  content: '';
  position: absolute;
  left: 0;
  right: 0;
  height: 100%;
  background-image: linear-gradient(90deg, transparent 0%, rgba(255,255,255,0.1) 50%, transparent 100%);
  animation: filmStrip 3s linear infinite;
}

@keyframes filmStrip {
  from {
    transform: translateX(-100%);
  }
  to {
    transform: translateX(100%);
  }
}

/* Responsive adjustments */
@media (max-width: 640px) {
  .film-strip-top, .film-strip-bottom {
    background-size: 15px 6px;
    height: 18px;
  }
}
</style>