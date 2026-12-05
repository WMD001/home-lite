import { reactive } from "vue";

export const toasts = reactive([]);
let seed = 0;

export function toast(message, options = {}) {
  const { prefix = "", icon = "info", duration = 3000, grouping = true } = options;
  if (grouping && toasts.some((t) => t.message === message && t.prefix === prefix)) return;
  const id = ++seed;
  toasts.push({ id, message, prefix, icon });
  setTimeout(() => {
    const index = toasts.findIndex((t) => t.id === id);
    if (index !== -1) toasts.splice(index, 1);
  }, duration);
}
