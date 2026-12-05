<template>
  <div class="max-w-[490px] animate-fade">
    <!-- Logo 与站名 -->
    <div class="flex items-center">
      <img :src="siteLogo" alt="logo" class="w-[120px] rounded-full max-[768px]:w-[100px]" />
      <div class="w-full translate-y-[-8px] pl-[22px] font-pacifico max-[460px]:translate-y-0 max-[460px]:pl-0">
        <span class="text-[5rem] max-[460px]:text-[3.25rem]">{{ siteNameParts[0] }}</span>
        <span class="ml-1.5 text-[2rem] max-[460px]:text-[1.4rem]">.{{ siteNameParts[1] }}</span>
      </div>
    </div>
    <!-- 简介 -->
    <div class="card mt-14 max-w-[460px] animate-fade p-4">
      <div class="flex justify-between">
        <Icon :size="16">
          <QuoteLeft />
        </Icon>
        <div class="my-3 ml-4 mr-auto leading-[2rem]">
          <p class="font-pacifico">{{ hello }}</p>
          <p>{{ text }}</p>
        </div>
        <Icon :size="16" class="self-end">
          <QuoteRight />
        </Icon>
      </div>
    </div>
  </div>
</template>

<script setup>
import { computed } from "vue";
import { Icon } from "@vicons/utils";
import { QuoteLeft, QuoteRight } from "@vicons/fa";
import { parseSiteUrl } from "@/utils/siteUrl";

const siteLogo = import.meta.env.VITE_SITE_MAIN_LOGO;
const hello = import.meta.env.VITE_DESC_HELLO;
const text = import.meta.env.VITE_DESC_TEXT;
const siteNameParts = computed(() => parseSiteUrl(import.meta.env.VITE_SITE_URL));
</script>
