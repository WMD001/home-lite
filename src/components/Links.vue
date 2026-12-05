<template>
  <div v-if="links.length" class="mx-1 mb-4 mt-8 animate-fade">
    <div class="flex items-center text-[1.1rem]">
      <Icon :size="20">
        <Link />
      </Icon>
      <span class="ml-2 text-[1.15rem] [text-shadow:0_0_5px_#00000050]">网站列表</span>
    </div>
    <div class="grid grid-cols-3 gap-5">
      <a
        v-for="item in links"
        :key="item.name"
        :href="item.link"
        target="_blank"
        rel="noopener"
        class="flex h-[100px] items-center justify-center rounded-[6px] bg-black/25 px-2.5 backdrop-blur-[10px] animate-fade transition duration-300 hover:scale-[1.02] hover:bg-black/40 active:scale-100 max-[720px]:h-[80px] max-[460px]:flex-col"
      >
        <Icon :size="26">
          <component :is="icons[item.icon]" />
        </Icon>
        <span
          class="ml-2 truncate text-[1.1rem] min-[720px]:max-[820px]:hidden max-[460px]:ml-0 max-[460px]:mt-2 max-[460px]:text-[1rem]"
        >
          {{ item.name }}
        </span>
      </a>
    </div>
  </div>
</template>

<script setup>
import { Icon } from "@vicons/utils";
import { Blog, Comment, Github, LaptopCode, Link } from "@vicons/fa";
import links from "@/assets/siteLinks.json";

// 新增站点若用到其它图标，需同时加进这张表
const icons = { Blog, Comment, Github, LaptopCode };
</script>
