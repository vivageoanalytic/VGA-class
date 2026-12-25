<script setup lang="ts">
import { computed, ref } from "vue";
import { visibleGallery } from "../content/gallery";
import GalleryGrid from "../components/gallery/GalleryGrid.vue";
const category = ref("Semua");
const categories = [
  "Semua",
  ...new Set(visibleGallery.map((item) => item.category)),
];
const filtered = computed(() =>
  category.value === "Semua"
    ? visibleGallery
    : visibleGallery.filter((item) => item.category === category.value),
);
</script>
<template>
  <section
    id="gallery"
    class="container section section-border"
    aria-labelledby="gallery-title"
  >
    <h2 id="gallery-title">Galeri</h2>
    <p v-if="visibleGallery.some((item) => item.demo)" class="muted">
      Gambar berlabel demo adalah ilustrasi. Foto kelas akan ditampilkan
      setelah mendapat izin publikasi.
    </p>
    <div class="gallery-toolbar">
      <div role="group" aria-label="Filter kategori galeri">
        <button
          v-for="item in categories"
          :key="item"
          type="button"
          :aria-pressed="category === item"
          @click="category = item"
        >
          {{ item }}
        </button>
      </div>
      <span class="small muted" aria-live="polite"
        >{{ filtered.length }} visual</span
      >
    </div>
    <GalleryGrid :key="category" :items="filtered" />
  </section>
</template>
<style scoped>
#gallery-title {
  font-size: clamp(36px, 4vw, 52px);
  color: var(--color-brand);
  margin-bottom: 12px;
}
.gallery-toolbar {
  display: flex;
  align-items: center;
  justify-content: space-between;
  gap: 20px;
  margin-block: 20px 24px;
}
.gallery-toolbar > div {
  display: flex;
  flex-wrap: wrap;
  gap: 8px;
}
.gallery-toolbar button {
  padding: 10px 16px;
  background: transparent;
  border: 1px solid var(--color-line);
  font-size: 15px;
}
.gallery-toolbar button[aria-pressed="true"] {
  color: var(--color-surface);
  background: var(--color-brand);
  border-color: var(--color-brand);
}
@media (max-width: 639px) {
  .gallery-toolbar {
    align-items: flex-start;
  }
  .gallery-toolbar button {
    padding: 8px 10px;
    font-size: 14px;
  }
  .gallery-toolbar > span {
    white-space: nowrap;
    padding-top: 10px;
  }
}
</style>
