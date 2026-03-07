<script setup lang="ts">
defineProps<{
  title?: string;
}>();
</script>

<template>
  <div class="bg-white rounded-xl border border-gray-200 shadow-sm w-full">
    <div v-if="title" class="px-6 py-5 border-b border-gray-100">
      <h2 class="text-lg font-semibold text-gray-900">{{ title }}</h2>
    </div>
    <div class="p-6">
      <slot></slot>
    </div>
  </div>
</template>
