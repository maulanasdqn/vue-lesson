<script setup lang="ts">
import Sidebar from "./sidebar.vue";
</script>

<template>
  <main class="bg-gray-50 min-h-screen w-full">
    <div class="flex w-full min-h-screen">
      <Sidebar />
      <div class="flex-1 min-w-0 p-6 lg:p-8">
        <div class="mx-auto max-w-6xl w-full">
          <RouterView />
        </div>
      </div>
    </div>
  </main>
</template>
