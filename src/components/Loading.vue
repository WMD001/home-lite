<template>
  <div id="loader-wrapper" :class="loaded ? 'is-loaded' : ''">
    <div class="absolute inset-0 flex flex-col items-center justify-center">
      <div class="loader-circle relative z-[2]" />
      <div class="loader-text z-[2] mt-10 flex flex-col items-center text-white">
        <span class="text-2xl">{{ siteName }}</span>
        <span class="mt-1.5 text-lg opacity-60">加载中</span>
      </div>
    </div>
    <div class="loader-section left-0" />
    <div class="loader-section right-0" />
  </div>
</template>

<script setup>
defineProps({
  loaded: {
    type: Boolean,
    default: false,
  },
});

const siteName = import.meta.env.VITE_SITE_NAME;
</script>

<style scoped>
#loader-wrapper {
  position: fixed;
  top: 0;
  left: 0;
  width: 100%;
  height: 100%;
  z-index: 999;
  overflow: hidden;
}

.loader-circle {
  width: 150px;
  height: 150px;
  border-radius: 9999px;
  border: 3px solid transparent;
  border-top-color: #fff;
  animation: spin 1.8s linear infinite;
}

.loader-circle::before {
  content: "";
  position: absolute;
  top: 5px;
  left: 5px;
  right: 5px;
  bottom: 5px;
  border-radius: 9999px;
  border: 3px solid transparent;
  border-top-color: #a4a4a4;
  animation: spin-reverse 0.6s linear infinite;
}

.loader-circle::after {
  content: "";
  position: absolute;
  top: 15px;
  left: 15px;
  right: 15px;
  bottom: 15px;
  border-radius: 9999px;
  border: 3px solid transparent;
  border-top-color: #d3d3d3;
  animation: spin 1s linear infinite;
}

.loader-section {
  position: fixed;
  top: 0;
  width: 51%;
  height: 100%;
  background: #333;
  z-index: 1;
}

#loader-wrapper.is-loaded {
  visibility: hidden;
  transform: translateY(-100%);
  transition:
    transform 0.3s 1s ease-out,
    visibility 0.3s 1s ease-out;
}

#loader-wrapper.is-loaded .loader-circle,
#loader-wrapper.is-loaded .loader-text {
  opacity: 0;
  transition: opacity 0.3s ease-out;
}

#loader-wrapper.is-loaded .loader-circle::before,
#loader-wrapper.is-loaded .loader-circle::after {
  opacity: 0;
}

#loader-wrapper.is-loaded .loader-section.left-0 {
  transform: translateX(-100%);
  transition: transform 0.5s 0.3s cubic-bezier(0.645, 0.045, 0.355, 1);
}

#loader-wrapper.is-loaded .loader-section.right-0 {
  transform: translateX(100%);
  transition: transform 0.5s 0.3s cubic-bezier(0.645, 0.045, 0.355, 1);
}

@keyframes spin {
  0% {
    transform: rotate(0deg);
  }
  100% {
    transform: rotate(360deg);
  }
}

@keyframes spin-reverse {
  0% {
    transform: rotate(0deg);
  }
  100% {
    transform: rotate(-360deg);
  }
}
</style>
