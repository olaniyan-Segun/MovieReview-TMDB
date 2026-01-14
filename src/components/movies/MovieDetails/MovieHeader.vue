<template>
  <div>
    <div class="flex items-end gap-4 min-h-[88px]">
      <div :class="titleClasses">
        {{ title }}
        <div class="text-xl text-stone-400">{{ tagline }}</div>
      </div>
      <span class="text-2xl font-semibold text-stone-300 text-wrap w-2" style="line-height: 27px;">
        {{ formattedDate }}
      </span>
    </div>
    
    <div class="user-actions my-5 mx-3 flex gap-8">
      <div class="favourite flex gap-2 items-center cursor-pointer" @click="$emit('add-to-favorites')">
        <svg xmlns="http://www.w3.org/2000/svg" xmlns:xlink="http://www.w3.org/1999/xlink"
                                    width="40" height="40" viewBox="0 0 24 24">
                                    <g id="Group_1571" data-name="Group 1571" transform="translate(0 -856)"
                                        clip-path="url(#clip-path)">
                                        <path id="Path_8950" data-name="Path 8950"
                                            d="M19.071,869.142,13.414,874.8a2,2,0,0,1-2.828,0l-5.657-5.657A5,5,0,0,1,12,862.071a5,5,0,0,1,7.071,7.071Z"
                                            fill="#dd003f" stroke="#ff4b4b" stroke-linecap="round"
                                            stroke-linejoin="round" stroke-width="2" />
                                    </g>
                                </svg>
        <div class="font-semibold bg-red-600 px-2 py-1 rounded">
          Add To Favourite
        </div>
      </div>
      
      <div class="share flex gap-2 items-center">
        <div class="to-share gap-2 flex items-center">
          <svg xmlns="http://www.w3.org/2000/svg" xmlns:xlink="http://www.w3.org/1999/xlink"
                                        width="40" height="40" viewBox="0 0 24 24">
                                        <g id="Group_1491" data-name="Group 1491" transform="translate(0 -568)"
                                            clip-path="url(#clip-path)">
                                            <path id="Path_8739" data-name="Path 8739"
                                                d="M16.272,574.008l-8.544,4.984m0,2.016,8.544,4.984" fill="none"
                                                stroke="#2b70c9" stroke-linecap="round" stroke-linejoin="round"
                                                stroke-width="2" />
                                            <path id="Path_8740" data-name="Path 8740"
                                                d="M16,573a2,2,0,1,1,.272,1.008A2,2,0,0,1,16,573Z" fill="#1cb0f6" />
                                            <path id="Path_8741" data-name="Path 8741"
                                                d="M16,587a2,2,0,1,1,2,2A1.992,1.992,0,0,1,16,587Z" fill="#1cb0f6" />
                                            <path id="Path_8742" data-name="Path 8742"
                                                d="M4,580a2,2,0,1,1,2,2A2,2,0,0,1,4,580Z" fill="#1cb0f6" />
                                            <path id="Path_8743" data-name="Path 8743"
                                                d="M16,573a2,2,0,1,1,.272,1.008A2,2,0,0,1,16,573Z" fill="none"
                                                stroke="#1cb0f6" stroke-linecap="round" stroke-linejoin="round"
                                                stroke-width="2" />
                                            <path id="Path_8744" data-name="Path 8744"
                                                d="M16,587a2,2,0,1,1,2,2A1.992,1.992,0,0,1,16,587Z" fill="none"
                                                stroke="#1cb0f6" stroke-linecap="round" stroke-linejoin="round"
                                                stroke-width="2" />
                                            <path id="Path_8745" data-name="Path 8745"
                                                d="M4,580a2,2,0,1,1,2,2A2,2,0,0,1,4,580Z" fill="none" stroke="#1cb0f6"
                                                stroke-linecap="round" stroke-linejoin="round" stroke-width="2" />
                                        </g>
                                    </svg>
          <div class="font-semibold bg-red-600 px-2 py-1 rounded">
            Share
          </div>
        </div>
        
        <div class="socials bg-red-700 flex gap-1 px-2 py-1 rounded ml-2">
          <a href="#" class="pi pi-instagram hover:text-purple-600 p-1 rounded transition-all" style="font-size: 1.5rem"></a>
          <a href="#" class="pi pi-facebook hover:text-blue-600 p-1 rounded transition-all" style="font-size: 1.5rem"></a>
          <a href="#" class="pi pi-whatsapp hover:text-green-700 p-1 rounded transition-all" style="font-size: 1.5rem"></a>
          <a href="#" class="pi pi-twitter hover:text-black p-1 rounded transition-all" style="font-size: 1.5rem"></a>
        </div>
      </div>
    </div>
  </div>
</template>

<script setup>
import { computed } from 'vue'
import { formatDate } from '@/utils/dateFormatter'

const props = defineProps({
  title: {
    type: String,
    required: true
  },
  tagline: {
    type: String,
    default: ''
  },
  releaseDate: {
    type: String,
    required: true
  }
})

const formattedDate = computed(() => formatDate(props.releaseDate))

const titleClasses = computed(() => {
  return props.title.length > 27 
    ? 'text-4xl font-bold' 
    : 'text-6xl font-bold'
})

defineEmits(['add-to-favorites'])
</script>

<style scoped>
.socials {
  opacity: 0;
  transition: .4s;
}

.share:hover .socials {
  opacity: 1;
}

.socials::before {
  content: '';
  width: 20px;
  height: 20px;
  background-color: #b91c1c;
  position: absolute;
  z-index: -1;
  right: 34.5rem;
  bottom: 27.5rem;
  rotate: 45deg;
  border-radius: 5px;
}
</style> 