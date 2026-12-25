<script setup lang="ts">
import { computed, ref } from "vue";
import { ArrowUpRight } from "lucide-vue-next";
import { banners } from "../../content/banners";
const slides = banners
  .filter((b) => b.active)
  .sort((a, b) => a.order - b.order);
const index = ref(0);
const slide = computed(() => slides[index.value]!);
let touchStart = 0;
const move = (delta: number) => {
  index.value = (index.value + delta + slides.length) % slides.length;
};
function touchEnd(event: TouchEvent) {
  const difference = touchStart - event.changedTouches[0]!.clientX;
  if (Math.abs(difference) > 55) move(difference > 0 ? 1 : -1);
}
</script>

<template>
  <section
    class="hero"
    aria-label="Program unggulan"
    aria-roledescription="carousel"
    aria-keyshortcuts="ArrowLeft ArrowRight"
    tabindex="0"
    @keydown.left.self.prevent="move(-1)"
    @keydown.right.self.prevent="move(1)"
    @touchstart.passive="touchStart = $event.touches[0]!.clientX"
    @touchend.passive="touchEnd"
  >
    <Transition name="hero-fade"
      ><picture :key="slide.id" class="hero-art"
        ><source
          media="(max-width: 639px)"
          :srcset="slide.webpMobile"
          type="image/webp" />
        <source media="(max-width: 639px)" :srcset="slide.imageMobile" />
        <source :srcset="slide.webpDesktop" type="image/webp" />
        <img
          :src="slide.imageDesktop"
          :alt="slide.alt"
          width="1800"
          height="830"
          fetchpriority="high" /></picture
    ></Transition>
    <div class="container hero-inner">
      <div class="hero-copy" aria-live="polite" aria-atomic="true">
        <span class="eyebrow">Kalkulus 1 & 2 · Untuk mahasiswa</span>
        <h1>
          <span
            v-for="(line, i) in slide.title"
            :key="line"
            :class="{ 'outline-title': i === 2 }"
            >{{ line }}</span
          >
        </h1>
        <p>{{ slide.description }}</p>
        <RouterLink :to="slide.ctaTo" class="button">
          {{ slide.ctaLabel }}<ArrowUpRight :size="17" aria-hidden="true" />
        </RouterLink>
      </div>
      <div class="art-label">
        <span class="badge badge-neutral">Visual demo / ilustrasi orisinal</span
        ><span>THE BEAUTY OF UNDERSTANDING.</span>
      </div>
    </div>
  </section>
</template>

<style scoped>
.hero {
  position: relative;
  overflow: hidden;
  background: var(--color-warm);
  min-height: 650px;
}
.hero-art {
  position: absolute;
  inset: 0;
  height: 100%;
  width: 100%;
}
.hero-art img {
  height: 100%;
  width: 100%;
  object-fit: cover;
  object-position: center;
}
.hero-inner {
  position: relative;
  padding-block: 70px 64px;
}
.hero-copy {
  max-width: 610px;
  position: relative;
  z-index: 1;
}
.hero h1 {
  font-size: clamp(65px, 7.1vw, 108px);
  line-height: 0.96;
  letter-spacing: -0.012em;
  color: var(--color-brand);
  margin: 24px 0;
}
.hero h1 span {
  display: block;
}
.outline-title {
  color: var(--color-brand);
}
.hero-copy p {
  max-width: 420px;
  font-size: 16px;
  color: var(--color-muted);
}
.hero-copy .button {
  margin-top: 30px;
}
.art-label {
  position: absolute;
  right: 0;
  top: 38px;
  display: flex;
  gap: 12px;
  align-items: center;
  font-size: 13px;
  color: var(--color-muted);
  letter-spacing: 0.08em;
}
.art-label .badge {
  font-size: 13px;
}
.hero-fade-enter-active,
.hero-fade-leave-active {
  transition: opacity 0.6s;
}
.hero-fade-enter-from,
.hero-fade-leave-to {
  opacity: 0;
}
@media (min-width: 1600px) {
  .hero h1 {
    font-size: 114px;
  }
  .hero {
    min-height: 700px;
  }
}
@media (max-width: 1023px) {
  .hero h1 {
    font-size: 78px;
  }
  .hero-art {
    opacity: 0.6;
  }
  .hero-copy {
    max-width: 500px;
  }
  .hero-inner {
    padding-top: 55px;
  }
  .art-label > span:last-child {
    display: none;
  }
}
@media (max-width: 639px) {
  .hero {
    min-height: unset;
  }
  .hero-inner {
    padding-block: 38px 240px;
  }
  .hero h1 {
    font-size: clamp(57px, 15vw, 84px);
    margin: 22px 0;
  }
  .hero-copy p {
    font-size: 16px;
    max-width: 320px;
  }
  .hero-art {
    opacity: 1;
  }
  .hero-art img {
    object-position: center bottom;
  }
  .hero-copy .button {
    margin-top: 24px;
    padding-inline: 17px;
    font-size: 15px;
  }
  .art-label {
    top: auto;
    bottom: 24px;
    right: 10px;
  }
}
</style>
