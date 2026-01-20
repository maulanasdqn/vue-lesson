<script setup lang="ts">
defineProps(["title"]);
</script>

<template>
  <div
    class="flex flex-col bg-white gap-y-6 shadow-md p-4 rounded-lg h-fit w-full"
  >
    <div class="flex flex-col w-full gap-y-4">
      <h1 class="font-bold text-2xl">{{ title }}</h1>
    </div>
    <slot></slot>
  </div>
</template>
