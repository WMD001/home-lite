import { toast } from "@/composables/toast";

const WEEKDAYS = ["星期日", "星期一", "星期二", "星期三", "星期四", "星期五", "星期六"];
const pad = (n) => String(n).padStart(2, "0");

export function getCurrentTime(date = new Date()) {
  return {
    year: String(date.getFullYear()),
    month: pad(date.getMonth() + 1),
    day: pad(date.getDate()),
    hour: pad(date.getHours()),
    minute: pad(date.getMinutes()),
    second: pad(date.getSeconds()),
    weekday: WEEKDAYS[date.getDay()],
  };
}

export function helloInit() {
  const hour = new Date().getHours();
  let hello = "夜深了";
  if (hour < 6) hello = "凌晨好";
  else if (hour < 9) hello = "早上好";
  else if (hour < 12) hello = "上午好";
  else if (hour < 14) hello = "中午好";
  else if (hour < 17) hello = "下午好";
  else if (hour < 19) hello = "傍晚好";
  else if (hour < 22) hello = "晚上好";
  toast("欢迎来到我的主页", { prefix: hello, icon: "info" });
}

// 默哀模式：与上游保持一致的纪念日列表
const ANNIVERSARIES = {
  "4.4": "清明节",
  "5.12": "汶川大地震纪念日",
  "7.7": "中国人民抗日战争纪念日",
  "9.18": "九·一八事变纪念日",
  "12.13": "南京大屠杀死难者国家公祭日",
};

export function checkDays(now = new Date()) {
  const key = `${now.getMonth() + 1}.${now.getDate()}`;
  const name = ANNIVERSARIES[key];
  if (!name) return;
  const style = document.createElement("style");
  style.textContent = "html{filter:grayscale(100%)}";
  document.head.appendChild(style);
  toast(`今天是${name}`, { icon: "candle", duration: 14000 });
}
