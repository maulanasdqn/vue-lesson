<script setup lang="ts">
import { useRouter } from "vue-router";
import DataTable from "@/components/data-table.vue";
import { useUsersPage } from "@/composables/users/use-users-page";
import type { User } from "@/api/users";

const router = useRouter();

const {
  table,
  currentPage,
  totalPages,
  totalRows,
  pageSize,
  goToPage,
  setPageSize,
  isLoading,
  isError,
  error,
  handleDelete,
  handleSearch,
  searchQuery,
} = useUsersPage();

const handleView = (user: User) => {
  router.push(`/users/${user.id}`);
};

const handleEdit = (user: User) => {
  router.push(`/users/${user.id}/edit`);
};
</script>

<template>
  <div class="flex flex-col gap-6 w-full">
    <div class="flex items-center justify-between">
      <div>
        <h1 class="text-xl font-semibold text-gray-900">Users</h1>
        <p class="text-sm text-gray-500 mt-0.5">Manage your user accounts</p>
      </div>
      <RouterLink
        to="/users/create"
        class="h-9 px-4 inline-flex items-center gap-2 text-sm font-medium text-white bg-blue-600 rounded-lg hover:bg-blue-700 transition-colors"
      >
        <i class="pi pi-plus text-xs"></i>
        Add User
      </RouterLink>
    </div>

    <div class="bg-white rounded-xl border border-gray-200 shadow-sm">
      <div class="px-5 py-4 border-b border-gray-100">
        <div class="relative max-w-xs">
          <i class="pi pi-search absolute left-3 top-1/2 -translate-y-1/2 text-gray-400 text-sm"></i>
          <input
            type="text"
            :value="searchQuery"
            @input="handleSearch(($event.target as HTMLInputElement).value)"
            placeholder="Search users..."
            class="w-full h-9 pl-9 pr-3 text-sm border border-gray-200 rounded-lg bg-gray-50 focus:bg-white focus:outline-none focus:ring-2 focus:ring-blue-500/20 focus:border-blue-400 transition-all"
          />
        </div>
      </div>

      <div v-if="isLoading" class="flex items-center justify-center py-20">
        <i class="pi pi-spin pi-spinner text-2xl text-gray-400"></i>
      </div>
      <div v-else-if="isError" class="flex flex-col items-center gap-2 py-16 text-red-400">
        <i class="pi pi-exclamation-triangle text-3xl"></i>
        <p class="text-sm">{{ error?.message || "Failed to load users" }}</p>
      </div>
      <div v-else class="p-5">
        <DataTable
          :table="table"
          :current-page="currentPage"
          :total-pages="totalPages"
          :total-rows="totalRows"
          :page-size="pageSize"
          @delete="handleDelete"
          @page-change="goToPage"
          @page-size-change="setPageSize"
        >
          <template #actions="{ row }">
            <button
              type="button"
              @click="handleView(row)"
              class="inline-flex items-center gap-1 px-2.5 py-1.5 text-xs font-medium text-gray-700 bg-gray-100 rounded-md hover:bg-gray-200 transition-colors cursor-pointer"
            >
              View
            </button>
            <button
              type="button"
              @click="handleEdit(row)"
              class="inline-flex items-center gap-1 px-2.5 py-1.5 text-xs font-medium text-blue-700 bg-blue-50 rounded-md hover:bg-blue-100 transition-colors cursor-pointer"
            >
              Edit
            </button>
            <button
              type="button"
              @click="handleDelete(row)"
              class="inline-flex items-center gap-1 px-2.5 py-1.5 text-xs font-medium text-red-700 bg-red-50 rounded-md hover:bg-red-100 transition-colors cursor-pointer"
            >
              Delete
            </button>
          </template>
        </DataTable>
      </div>
    </div>
  </div>
</template>
