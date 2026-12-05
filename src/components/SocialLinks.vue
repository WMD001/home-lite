<template>
  <div
    class="group mt-4 flex h-[42px] w-full max-w-[460px] items-center justify-between rounded-[6px] transition-[background-color,backdrop-filter] duration-300 max-[840px]:max-w-none max-[840px]:justify-center md:hover:bg-black/25 md:hover:backdrop-blur-[5px]"
  >
    <div class="flex items-center justify-center max-[840px]:w-[90%] max-[840px]:justify-evenly">
      <a
        v-for="item in socialLinks"
        :key="item.name"
        :href="item.url"
        target="_blank"
        rel="noopener"
        @mouseenter="tip = item.tip"
        @mouseleave="tip = defaultTip"
      >
        <img
          :src="item.icon"
          :alt="item.name"
          class="mx-3 h-6 transition-transform duration-300 hover:scale-110 active:scale-100"
        />
      </a>
    </div>
    <span class="mr-3 hidden animate-fade md:group-hover:block max-[840px]:group-hover:hidden">
      {{ tip }}
    </span>
  </div>
</template>

<script setup>
import { ref } from "vue";
import socialLinks from "@/assets/socialLinks.json";

const defaultTip = "通过这里联系我吧";
const tip = ref(defaultTip);
</script>
