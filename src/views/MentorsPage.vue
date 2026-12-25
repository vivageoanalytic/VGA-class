<script setup lang="ts">
import { Info } from "lucide-vue-next";
import { activeMentors } from "../content/mentors";
import MentorCard from "../components/mentors/MentorCard.vue";
</script>
<template>
  <div class="container page-content">
    <h1 class="sr-only">Mentor</h1>
    <div v-if="activeMentors.some((m) => m.demo)" class="notice">
      <Info :size="18" aria-hidden="true" />
      <p>
        <strong>Profil demo.</strong> Lima kartu berikut adalah placeholder.
        Nama, foto, kompetensi, dan pengalaman resmi menunggu persetujuan
        publikasi.
      </p>
    </div>
    <div class="mentors-grid">
      <MentorCard
        v-for="mentor in activeMentors"
        :key="mentor.id"
        :mentor="mentor"
      />
    </div>
  </div>
</template>
<style scoped>
.mentors-grid {
  display: grid;
  grid-template-columns: repeat(3, minmax(0, 1fr));
  gap: 28px;
  padding-top: 40px;
}
@media (max-width: 767px) {
  .mentors-grid {
    grid-template-columns: repeat(2, minmax(0, 1fr));
    gap: 20px;
  }
}
@media (max-width: 479px) {
  .mentors-grid {
    gap: 16px 12px;
  }
  .mentors-grid :deep(.mentor-content) {
    padding: 14px;
  }
  .mentors-grid :deep(.mentor-title h3) {
    font-size: 23px;
  }
  .mentors-grid :deep(.mentor-content p) {
    font-size: 14px;
  }
}
</style>
