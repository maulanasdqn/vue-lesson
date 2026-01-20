<script setup lang="ts">
import { ref } from "vue";

const sidebarItems = ref([
  {
    id: 1,
    title: "Dashboard",
    icon: "pi-chart-bar",
    link: "/",
  },
  {
    id: 2,
    title: "User Management",
    icon: "pi-user",
    link: "/users",
  },
]);
</script>

<template>
  <aside class="w-[30%] shadow-md bg-white min-h-screen left-0">
    <div class="flex py-4 px-6 items-center h-20">
      <h1 class="font-semibold text-2xl text-gray-800">
        Our Sidebar <b class="text-xs font-normal">v0.1.1</b>
      </h1>
    </div>
    <hr class="border-gray-200 border-b" />
    <div class="flex flex-col gap-y-6 w-full mt-4 py-4 px-6">
      <RouterLink
        :to="item.link"
        class="font-normal flex gap-x-3 items-center tracking-wide text-gray-500 text-[16px] cursor-pointer hover:text-blue-300"
        v-for="item in sidebarItems"
      >
        <i class="pi" :class="item.icon"></i>
        {{ item.title }}</RouterLink
      >
    </div>
  </aside>
</template>
