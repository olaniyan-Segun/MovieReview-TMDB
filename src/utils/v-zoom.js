export default {
    mounted(el) {
      const zoomImg = el.querySelector('img'); // Assumes the image is a child of the directive's target
      if (!zoomImg) {
        console.error('No <img> found inside the zoom container.');
        return;
      }
  
      el.style.overflow = 'hidden';
      el.style.position = 'relative';
  
      zoomImg.style.position = 'absolute';
      zoomImg.style.transition = 'transform 0.1s ease';
      zoomImg.style.width = '300%'; // Larger than the container
      zoomImg.style.height = 'auto';
  
      const handleMouseMove = (e) => {
        const { left, top, width, height } = el.getBoundingClientRect();
        const x = ((e.clientX - left) / width) * 100; // Get mouse X position in %
        const y = ((e.clientY - top) / height) * 100; // Get mouse Y position in %
        zoomImg.style.transform = `translate(-${x}%, -${y}%) scale(2)`; // Adjust position and zoom
      };
  
      const handleMouseLeave = () => {
        zoomImg.style.transform = 'translate(-50%, -50%) scale(1)'; // Reset image
      };
  
      el.addEventListener('mousemove', handleMouseMove);
      el.addEventListener('mouseleave', handleMouseLeave);
  
      // Cleanup event listeners on unmount
      el._cleanup = () => {
        el.removeEventListener('mousemove', handleMouseMove);
        el.removeEventListener('mouseleave', handleMouseLeave);
      };
    },
    unmounted(el) {
      el._cleanup && el._cleanup();
    },
  };
  