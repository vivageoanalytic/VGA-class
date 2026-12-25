<script setup lang="ts">
import { computed } from "vue";
import { useRoute, useRouter } from "vue-router";
import { Info } from "lucide-vue-next";
import { programs } from "../content/programs";
import ProgramPricing from "../components/pricing/ProgramPricing.vue";
import {
  formatPrice,
  getNonITSPrice,
  getSingleSessionPrice,
} from "../utils/pricing";
const route = useRoute();
const router = useRouter();
const courseId = computed(
  () => programs.find((program) => route.hash === `#${program.id}`)?.id ?? "kalkulus-1",
);
const exampleITSPrice = computed(
  () => getSingleSessionPrice(courseId.value, "offline", 90, 1)!,
);
</script>
<template>
  <div class="container page-content">
    <h1 class="sr-only">Program dan harga</h1>
    <fieldset class="course-switch">
      <legend class="sr-only">Pilih program</legend>
      <label v-for="program in programs" :key="program.id" :id="program.id">
        <input
          type="radio"
          name="course"
          class="sr-only"
          :value="program.id"
          :checked="courseId === program.id"
          @change="router.replace({ query: route.query, hash: `#${program.id}` })"
        />
        <span>{{ program.name }}</span>
      </label>
    </fieldset>
    <ProgramPricing :course-id="courseId" />
    <div class="notice">
      <Info :size="18" aria-hidden="true" />
      <div>
        <p>
          <strong>Mahasiswa non-ITS membayar 10% di atas harga ITS.</strong>
          Harga dibulatkan ke kelipatan Rp5.000 terdekat. Contohnya,
          {{ formatPrice(exampleITSPrice) }} menjadi
          {{ formatPrice(getNonITSPrice(exampleITSPrice)) }}.
        </p>
        <p>
          Fasilitas bergantung pada lokasi yang disepakati. Perekaman hanya
          dengan persetujuan peserta.
        </p>
      </div>
    </div>
  </div>
</template>
<style scoped>
.course-switch {
  display: grid;
  grid-template-columns: repeat(2, 1fr);
  margin: 0 0 20px;
  padding: 4px;
  border: 1px solid var(--color-line);
  background: var(--color-warm);
  border-radius: var(--radius);
}
.course-switch span {
  display: block;
  text-align: center;
  cursor: pointer;
  padding: 12px 8px;
  border-radius: var(--radius);
  color: var(--color-brand);
  font-size: clamp(17px, 2vw, 21px);
  font-weight: 700;
}
.course-switch label:hover span {
  background: var(--color-brand-soft);
}
.course-switch input:checked + span {
  background: var(--color-brand);
  color: var(--color-surface);
}
.course-switch input:focus-visible + span {
  outline: 2px solid var(--color-brand);
  outline-offset: 2px;
}
.notice {
  margin-top: 20px;
}
.notice p {
  max-width: none;
}
.notice p + p {
  margin-top: 6px;
  font-size: 14px;
  color: var(--color-muted);
}
</style>
