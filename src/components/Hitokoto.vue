<template>
  <div class="card h-full animate-fade p-5">
    <Transition name="swap" mode="out-in">
      <div :key="data.text" class="flex h-full flex-col justify-evenly" @click="refresh">
        <span class="line-clamp-3 break-all text-[1.1rem]">{{ data.text }}</span>
        <span class="mt-2.5 self-end text-[1.1rem] font-bold">
          -「&nbsp;{{ data.from }}&nbsp;」
        </span>
      </div>
    </Transition>
  </div>
</template>

<script setup>
import { onMounted, reactive } from "vue";
import { getHitokoto } from "@/api";
import debounce from "@/utils/debounce";
import fallbackPool from "@/assets/hitokotoFallback.json";

const data = reactive({
  text: "正在加载…",
  from: import.meta.env.VITE_SITE_NAME,
});

// 一言接口不稳定，超时或失败时从本地兜底池随机取一条，避免出现「不可用」
function showFallback() {
  const item = fallbackPool[Math.floor(Math.random() * fallbackPool.length)];
  data.text = item.hitokoto;
  data.from = item.from;
}

async function getData() {
  try {
    const result = await getHitokoto();
    data.text = result.hitokoto;
    data.from = result.from;
  } catch (err) {
    console.error(err);
    showFallback();
  }
}

const refresh = debounce(getData, 300);

onMounted(getData);
</script>
