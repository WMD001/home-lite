<template>
  <div class="absolute inset-0 z-[-1]">
    <img
      v-show="loaded"
      :src="bgUrl"
      alt="cover"
      class="absolute left-0 top-0 h-full w-full animate-blur-in object-cover [backface-visibility:hidden]"
      @load="onLoad"
      @error="onError"
    />
    <div class="bg-shade" />
  </div>
</template>

<script setup>
import { onBeforeUnmount, onMounted, ref } from "vue";

const emit = defineEmits(["ready"]);

const bgUrl = `/images/background${Math.floor(Math.random() * 10) + 1}.jpg`;
const loaded = ref(false);
const ready = ref(false);
let timer = null;

// 壁纸是本地资源，正常几乎立刻就绪；超时兜底是为了接口/磁盘异常时
// 页面不会永久停在加载遮罩上
function markReady() {
  if (ready.value) return;
  ready.value = true;
  clearTimeout(timer);
  emit("ready");
}

function onLoad() {
  loaded.value = true;
  markReady();
}

function onError() {
  console.error("壁纸加载失败：", bgUrl);
  markReady();
}

onMounted(() => {
  timer = setTimeout(markReady, 3000);
});

onBeforeUnmount(() => {
  clearTimeout(timer);
});
</script>

<style scoped>
.bg-shade {
  position: absolute;
  inset: 0;
  opacity: 1;
  transition: 1.5s;
  background-image:
    radial-gradient(rgba(0, 0, 0, 0) 0, rgba(0, 0, 0, 0.5) 100%),
    radial-gradient(rgba(0, 0, 0, 0) 33%, rgba(0, 0, 0, 0.3) 166%);
}
</style>
