<template>
  <div class="card flex h-full animate-fade flex-col items-center justify-between p-5">
    <div class="text-center text-[1.1rem]">
      <span>{{ time.year }}&nbsp;年&nbsp;</span>
      <span>{{ time.month }}&nbsp;月&nbsp;</span>
      <span>{{ time.day }}&nbsp;日&nbsp;</span>
      <span class="min-[910px]:max-[1200px]:hidden">{{ time.weekday }}</span>
    </div>
    <div class="font-led text-[3.25rem] tracking-[2px]">
      {{ time.hour }}:{{ time.minute }}:{{ time.second }}
    </div>
  </div>
</template>

<script setup>
import { onBeforeUnmount, onMounted, ref } from "vue";
import { getCurrentTime } from "@/utils/getTime";

const time = ref(getCurrentTime());
let timer = null;

onMounted(() => {
  timer = setInterval(() => {
    time.value = getCurrentTime();
  }, 1000);
});

onBeforeUnmount(() => {
  clearInterval(timer);
});
</script>
