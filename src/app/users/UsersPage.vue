<script setup lang="ts">
import DataTable from "@/components/DataTable.vue";
import Card from "@/components/Card.vue";
import { useUsersPage } from "@/composables/users/useUsersPage";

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
} = useUsersPage();
</script>

<template>
  <Card title="Users Management">
    <div v-if="isLoading" class="px-6 py-8 text-center text-gray-500">
      Loading users...
    </div>
    <div v-else-if="isError" class="px-6 py-8 text-center text-red-500">
      Error loading users: {{ error?.message || "Unknown error" }}
    </div>
    <DataTable
      v-else
      :table="table"
      :current-page="currentPage"
      :total-pages="totalPages"
      :total-rows="totalRows"
      :page-size="pageSize"
      @delete="handleDelete"
      @page-change="goToPage"
      @page-size-change="setPageSize"
    />
  </Card>
</template>
