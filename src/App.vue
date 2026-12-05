<template>
  <Loading :loaded="ready" />
  <Background @ready="onReady" />
  <Transition name="fade" mode="out-in">
    <main v-if="ready" class="absolute inset-0 animate-main-in">
      <div
        class="mx-auto h-screen w-full max-w-[900px] px-[0.5vw] min-[992px]:max-w-[1100px] min-[1280px]:max-w-[1200px]"
      >
        <section
          class="flex h-full flex-col items-center justify-center px-3 min-[720px]:flex-row min-[720px]:items-center"
        >
          <div class="w-full min-[720px]:mr-2.5 min-[720px]:w-1/2 min-[720px]:translate-y-5">
            <SiteInfo />
            <SocialLinks />
          </div>
          <div class="mt-5 w-full min-[720px]:ml-3 min-[720px]:mt-0 min-[720px]:w-1/2">
            <div class="grid h-[165px] grid-cols-2 gap-5">
              <div class="min-w-0">
                <Hitokoto />
              </div>
              <div class="min-w-0">
                <Clock />
              </div>
            </div>
            <Links />
          </div>
        </section>
      </div>
      <Footer />
    </main>
  </Transition>
  <ToastHost />
</template>

<script setup>
import { ref } from "vue";
import Loading from "@/components/Loading.vue";
import Background from "@/components/Background.vue";
import SiteInfo from "@/components/SiteInfo.vue";
import SocialLinks from "@/components/SocialLinks.vue";
import Hitokoto from "@/components/Hitokoto.vue";
import Clock from "@/components/Clock.vue";
import Links from "@/components/Links.vue";
import Footer from "@/components/Footer.vue";
import ToastHost from "@/components/ToastHost.vue";
import { helloInit, checkDays } from "@/utils/getTime";

const ready = ref(false);

function onReady() {
  ready.value = true;
  helloInit();
  checkDays();
}
</script>
