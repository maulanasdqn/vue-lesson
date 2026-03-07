<script setup lang="ts">
import { useSidebarItems } from "@/composables/sidebar/use-sidebar-items";
import { useSidebarActive } from "@/composables/sidebar/use-sidebar-active";
import { useSidebarCollapse } from "@/composables/sidebar/use-sidebar-collapse";

const { sidebarItems } = useSidebarItems();
const { isActive } = useSidebarActive();
const { isCollapsed, toggle } = useSidebarCollapse();
</script>

<template>
  <aside
    :class="[
      'sticky top-0 h-screen flex flex-col bg-white border-r border-gray-200 transition-all duration-300 ease-in-out shrink-0',
      isCollapsed ? 'w-[68px]' : 'w-60',
    ]"
  >
    <div class="flex items-center h-14 px-4 border-b border-gray-100">
      <div v-if="!isCollapsed" class="flex items-center gap-2.5 min-w-0">
        <div class="w-8 h-8 rounded-lg bg-blue-600 flex items-center justify-center shrink-0">
          <i class="pi pi-bolt text-white text-sm"></i>
        </div>
        <span class="font-semibold text-gray-900 text-[15px] truncate">VueAdmin</span>
      </div>
      <div v-else class="w-8 h-8 rounded-lg bg-blue-600 flex items-center justify-center mx-auto">
        <i class="pi pi-bolt text-white text-sm"></i>
      </div>
    </div>

    <nav class="flex-1 px-3 py-4 space-y-1 overflow-y-auto">
      <RouterLink
        :to="item.link"
        :class="[
          'flex items-center rounded-lg text-[13px] font-medium transition-all duration-150',
          isCollapsed ? 'justify-center w-10 h-10 mx-auto' : 'gap-3 px-3 h-10',
          isActive(item.link)
            ? 'bg-blue-50 text-blue-700'
            : 'text-gray-500 hover:text-gray-900 hover:bg-gray-50',
        ]"
        v-for="item in sidebarItems"
        :key="item.id"
        :title="isCollapsed ? item.title : ''"
      >
        <i class="pi text-[16px] shrink-0" :class="item.icon"></i>
        <span v-if="!isCollapsed">{{ item.title }}</span>
      </RouterLink>
    </nav>

    <div class="px-3 py-3 border-t border-gray-100">
      <button
        @click="toggle"
        :class="[
          'flex items-center rounded-lg text-[13px] font-medium text-gray-400 hover:text-gray-600 hover:bg-gray-50 transition-all duration-150 cursor-pointer',
          isCollapsed ? 'justify-center w-10 h-10 mx-auto' : 'gap-3 px-3 h-10 w-full',
        ]"
        :title="isCollapsed ? 'Expand' : 'Collapse'"
      >
        <i :class="isCollapsed ? 'pi pi-angle-right' : 'pi pi-angle-left'" class="text-[16px]"></i>
        <span v-if="!isCollapsed">Collapse</span>
      </button>
    </div>
  </aside>
</template>
