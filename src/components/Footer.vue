<template>
  <footer
    class="absolute bottom-0 left-0 z-[0] h-[46px] w-full whitespace-nowrap bg-black/25 text-center text-base leading-[46px] backdrop-blur-[10px] max-[720px]:text-[0.9rem]"
  >
    <span v-if="showRange" class="max-[560px]:hidden">Copyright&nbsp;</span>
    &copy;
    <span v-if="showRange" class="max-[560px]:hidden">{{ startYear }} - </span>
    {{ fullYear }}
    <a :href="siteUrl">{{ author }}</a>
    <span v-if="siteIcp">
      &nbsp;&amp;&nbsp;<a href="https://beian.miit.gov.cn" target="_blank" rel="noopener">
        {{ siteIcp }}
      </a>
    </span>
  </footer>
</template>

<script setup>
import { computed } from "vue";
import { getFullSiteUrl } from "@/utils/siteUrl";

const fullYear = new Date().getFullYear();
const rawStart = import.meta.env.VITE_SITE_START;
const startYear = rawStart?.length >= 4 ? Number(rawStart.substring(0, 4)) : null;
const showRange = computed(() => startYear !== null && startYear < fullYear);

const author = import.meta.env.VITE_SITE_AUTHOR;
const siteIcp = import.meta.env.VITE_SITE_ICP;
const siteUrl = computed(() => getFullSiteUrl(import.meta.env.VITE_SITE_URL));
</script>
