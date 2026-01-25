<script setup lang="ts">
import { useSidebarComposables } from "@/composables/sidebar/sidebar.composable";
import { useSidebarActive } from "@/composables/sidebar/useSidebarActive";
import { useSidebarCollapse } from "@/composables/sidebar/useSidebarCollapse";

const { sidebarItems } = useSidebarComposables();
const { isActive } = useSidebarActive();
const { isCollapsed, toggle } = useSidebarCollapse();
</script>

<template>
  <aside
    :class="[
      'shadow-sm bg-white min-h-screen border-r border-gray-200 transition-all duration-300',
      isCollapsed ? 'w-16' : 'w-64',
    ]"
  >
    <div class="flex py-3 px-4 items-center h-16 border-b border-gray-200 justify-between">
      <h1 v-if="!isCollapsed" class="font-semibold text-lg text-gray-800">
        Our Sidebar <span class="text-xs font-normal text-gray-500">v0.1.1</span>
      </h1>
      <div v-else class="w-8 h-8 flex items-center justify-center">
        <i class="pi pi-bars text-gray-600"></i>
      </div>
      <button
        @click="toggle"
        class="p-1.5 rounded-md hover:bg-gray-100 text-gray-600 hover:text-gray-800 transition-colors"
        :title="isCollapsed ? 'Expand sidebar' : 'Collapse sidebar'"
      >
        <i :class="isCollapsed ? 'pi pi-angle-right' : 'pi pi-angle-left'" class="text-sm"></i>
      </button>
    </div>
    <div class="flex flex-col gap-1 w-full p-2">
      <RouterLink
        :to="item.link"
        :class="[
          'font-normal flex items-center text-sm cursor-pointer transition-colors rounded-md',
          isCollapsed ? 'justify-center px-2 py-2.5' : 'gap-x-2.5 px-3 py-2.5',
          isActive(item.link)
            ? 'text-blue-600 bg-blue-50 font-medium'
            : 'text-gray-600 hover:text-blue-600 hover:bg-gray-50',
        ]"
        v-for="item in sidebarItems"
        :key="item.id"
        :title="isCollapsed ? item.title : ''"
      >
        <i class="pi text-base" :class="item.icon"></i>
        <span v-if="!isCollapsed">{{ item.title }}</span>
      </RouterLink>
    </div>
  </aside>
</template>
