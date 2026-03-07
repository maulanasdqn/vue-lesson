<script setup lang="ts">
import MainLayout from "./components/main-layout.vue";
import Modal from "./components/modal.vue";
import { Toaster } from "vue-sonner";
</script>

<template>
  <MainLayout />
  <Modal />
  <Toaster
    position="top-right"
    :duration="3000"
    :rich-colors="true"
    :close-button="true"
    :style="{ zIndex: 9999 }"
  />
</template>
