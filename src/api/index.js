// 一言是第三方接口，慢或挂起时不能无限期占着界面，5s 后主动中断走兜底
const REQUEST_TIMEOUT = 5000;

export async function getHitokoto() {
  const res = await fetch("https://v1.hitokoto.cn", {
    signal: AbortSignal.timeout(REQUEST_TIMEOUT),
  });
  if (!res.ok) throw new Error(`一言接口返回 ${res.status}`);
  return res.json();
}
