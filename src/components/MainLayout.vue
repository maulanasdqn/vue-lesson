<script setup lang="ts">
import Sidebar from "./Sidebar.vue";
</script>

<template>
  <main class="bg-gray-100 min-h-screen w-full">
    <div class="flex w-full h-full">
      <Sidebar />
      <div class="flex p-8 w-full">
        <RouterView />
      </div>
    </div>
  </main>
</template>
