import { ref } from 'vue';

export function useImageLoader() {
  const imageIsLoaded = ref(false);

  function handleImageLoad() {
    imageIsLoaded.value = true;
  }

  function handleImageError() {
    console.error("Failed to load image");
    imageIsLoaded.value = true;
  }

  return {
    imageIsLoaded,
    handleImageLoad,
    handleImageError
  };
}