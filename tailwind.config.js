export default {
  content: ["./index.html", "./src/**/*.{vue,js}"],
  theme: {
    extend: {
      fontFamily: {
        // 与原站一致：Pacifico 只含拉丁字形，中文自动落到后一种字体
        sans: ['"Pacifico-Regular"', '"LXGW WenKai Screen"', '"HarmonyOS_Regular"', "sans-serif"],
        pacifico: ['"Pacifico-Regular"', "cursive"],
        led: ['"UnidreamLED"', "monospace"],
      },
      keyframes: {
        fade: { from: { opacity: "0" }, to: { opacity: "1" } },
        blurIn: {
          from: { filter: "blur(20px) brightness(0.3)", transform: "scale(1.6)" },
          to: { filter: "blur(0) brightness(1)", transform: "scale(1)" },
        },
        mainIn: {
          from: { transform: "scale(1.2)" },
          to: { transform: "scale(1)" },
        },
      },
      animation: {
        fade: "fade 0.5s",
        "fade-fast": "fade 0.3s",
        // backwards：只在动画期间套用起始态，动画不跑时元素保持基础样式（清晰可见），
        // 避免壁纸退化成一层 blur(20px)+brightness(0.3) 的黑幕
        "blur-in": "blurIn 0.8s cubic-bezier(0.25, 0.46, 0.45, 0.94) 0.1s backwards",
        "main-in": "mainIn 0.65s cubic-bezier(0.25, 0.46, 0.45, 0.94) 0.1s backwards",
      },
    },
  },
  plugins: [],
};
