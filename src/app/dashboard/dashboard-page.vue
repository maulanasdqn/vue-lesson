<script setup lang="ts">
import { computed } from "vue";
import { useUsers } from "@/composables/users/use-users-query";

const { data: users, isLoading } = useUsers();

const stats = computed(() => {
  const list = users.value || [];
  return {
    totalUsers: list.length,
    withWebsite: list.filter((u) => u.website).length,
    domains: [...new Set(list.map((u) => u.email.split("@")[1]))].length,
  };
});

const statCards = computed(() => [
  {
    label: "Total Users",
    value: stats.value.totalUsers,
    sub: "Registered accounts",
    icon: "pi-users",
    color: "blue" as const,
  },
  {
    label: "With Website",
    value: stats.value.withWebsite,
    sub: "Users with a website",
    icon: "pi-globe",
    color: "emerald" as const,
  },
  {
    label: "Email Domains",
    value: stats.value.domains,
    sub: "Unique domains",
    icon: "pi-at",
    color: "violet" as const,
  },
]);

const colorMap = {
  blue: { bg: "bg-blue-50", icon: "text-blue-600", text: "text-blue-700" },
  emerald: { bg: "bg-emerald-50", icon: "text-emerald-600", text: "text-emerald-700" },
  violet: { bg: "bg-violet-50", icon: "text-violet-600", text: "text-violet-700" },
};
</script>

<template>
  <div class="flex flex-col gap-6 w-full">
    <div>
      <h1 class="text-xl font-semibold text-gray-900">Dashboard</h1>
      <p class="text-sm text-gray-500 mt-0.5">Overview of your application</p>
    </div>

    <div v-if="isLoading" class="flex items-center justify-center py-20">
      <i class="pi pi-spin pi-spinner text-2xl text-gray-400"></i>
    </div>

    <template v-else>
      <div class="grid grid-cols-1 md:grid-cols-3 gap-4">
        <div
          v-for="stat in statCards"
          :key="stat.label"
          class="bg-white rounded-xl border border-gray-200 shadow-sm p-5"
        >
          <div class="flex items-start justify-between">
            <div>
              <p class="text-xs font-medium text-gray-500 uppercase tracking-wide">{{ stat.label }}</p>
              <p :class="['text-3xl font-bold mt-1.5', colorMap[stat.color].text]">{{ stat.value }}</p>
              <p class="text-xs text-gray-400 mt-1">{{ stat.sub }}</p>
            </div>
            <div :class="['w-10 h-10 rounded-xl flex items-center justify-center', colorMap[stat.color].bg]">
              <i :class="['pi text-lg', stat.icon, colorMap[stat.color].icon]"></i>
            </div>
          </div>
        </div>
      </div>

      <div class="bg-white rounded-xl border border-gray-200 shadow-sm">
        <div class="px-5 py-4 border-b border-gray-100">
          <h2 class="text-sm font-semibold text-gray-900">Recent Users</h2>
        </div>
        <div class="divide-y divide-gray-50">
          <div
            v-for="user in (users || []).slice(0, 5)"
            :key="user.id"
            class="flex items-center gap-4 px-5 py-3.5 hover:bg-gray-50/50 transition-colors"
          >
            <div class="w-9 h-9 rounded-full bg-blue-100 flex items-center justify-center shrink-0">
              <span class="text-xs font-semibold text-blue-700">
                {{ user.name.split(' ').map(n => n[0]).join('').slice(0, 2) }}
              </span>
            </div>
            <div class="min-w-0 flex-1">
              <p class="text-sm font-medium text-gray-900 truncate">{{ user.name }}</p>
              <p class="text-xs text-gray-500 truncate">{{ user.email }}</p>
            </div>
            <span class="text-xs font-medium text-gray-400 bg-gray-100 px-2 py-0.5 rounded-md shrink-0">
              @{{ user.username }}
            </span>
          </div>
        </div>
      </div>
    </template>
  </div>
</template>
