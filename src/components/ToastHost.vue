<template>
  <div
    class="pointer-events-none fixed left-1/2 top-5 z-[1000] flex -translate-x-1/2 flex-col items-center gap-2"
  >
    <TransitionGroup name="toast">
      <div
        v-for="item in toasts"
        :key="item.id"
        class="flex items-center gap-2 whitespace-nowrap rounded-full bg-black/25 px-4 py-2.5 text-sm text-[#efefef] backdrop-blur-[10px]"
      >
        <svg
          v-if="item.icon === 'info'"
          class="h-4 w-4 shrink-0"
          viewBox="0 0 24 24"
          fill="none"
          aria-hidden="true"
        >
          <circle cx="12" cy="12" r="10" stroke="currentColor" stroke-width="2" />
          <line x1="12" y1="11" x2="12" y2="17" stroke="currentColor" stroke-width="2" />
          <circle cx="12" cy="7.5" r="1.3" fill="currentColor" />
        </svg>
        <svg
          v-else-if="item.icon === 'error'"
          class="h-4 w-4 shrink-0"
          viewBox="0 0 24 24"
          fill="none"
          aria-hidden="true"
        >
          <circle cx="12" cy="12" r="10" stroke="currentColor" stroke-width="2" />
          <line x1="12" y1="7" x2="12" y2="13" stroke="currentColor" stroke-width="2" />
          <circle cx="12" cy="16.8" r="1.3" fill="currentColor" />
        </svg>
        <svg
          v-else-if="item.icon === 'candle'"
          class="h-4 w-4 shrink-0"
          viewBox="0 0 24 24"
          fill="currentColor"
          aria-hidden="true"
        >
          <rect x="9" y="10" width="6" height="11" rx="1" />
          <path d="M12 3c2.2 2.6 1 4.8 0 5.4-1-.6-2.2-2.8 0-5.4z" />
        </svg>
        <span>
          <strong v-if="item.prefix" class="font-bold">{{ item.prefix }}</strong>
          {{ item.message }}
        </span>
      </div>
    </TransitionGroup>
  </div>
</template>

<script setup>
import { toasts } from "@/composables/toast";
</script>

<style scoped>
.toast-enter-active,
.toast-leave-active {
  transition:
    opacity 0.3s ease,
    transform 0.3s ease;
}

.toast-enter-from,
.toast-leave-to {
  opacity: 0;
  transform: translateY(-16px);
}

.toast-leave-active {
  position: absolute;
}
</style>
