<script lang="ts" setup generic="T extends Record<string, any>">
import { FlexRender, type Table as TanStackTable } from '@tanstack/vue-table';

type TTableProps<T> = {
  table: TanStackTable<T>;
  onDelete?: (row: T) => void;
  currentPage?: number;
  totalPages?: number;
  totalRows?: number;
  pageSize?: number;
  onPageChange?: (page: number) => void;
  onPageSizeChange?: (size: number) => void;
};

const props = withDefaults(defineProps<TTableProps<T>>(), {
  currentPage: 1,
  totalPages: 1,
  totalRows: 0,
  pageSize: 10,
});

const emit = defineEmits<{
  (e: "delete", row: T): void;
  (e: "page-change", page: number): void;
  (e: "page-size-change", size: number): void;
}>();

const handleDelete = (row: T) => {
  emit("delete", row);
  props.onDelete?.(row);
};

const handlePageChange = (page: number) => {
  emit("page-change", page);
  props.onPageChange?.(page);
};

const handlePageSizeChange = (size: number) => {
  emit("page-size-change", size);
  props.onPageSizeChange?.(size);
};

const handlePrevious = () => {
  if (props.currentPage > 1) {
    handlePageChange(props.currentPage - 1);
  }
};

const handleNext = () => {
  if (props.currentPage < props.totalPages) {
    handlePageChange(props.currentPage + 1);
  }
};

const handlePageSizeSelect = (event: Event) => {
  const target = event.target as HTMLSelectElement;
  handlePageSizeChange(Number(target.value));
};
</script>

<template>
  <div class="flex flex-col gap-4">
    <div class="border border-gray-200 rounded-lg shadow-xs overflow-hidden">
      <table class="min-w-full divide-y divide-gray-200">
        <thead class="bg-gray-50">
          <tr
            v-for="headerGroup in table.getHeaderGroups()"
            :key="headerGroup.id"
          >
            <th
              v-for="header in headerGroup.headers"
              :key="header.id"
              scope="col"
              class="px-6 py-3 text-start text-xs font-medium text-gray-500 uppercase select-none"
              :class="{
                'cursor-pointer hover:bg-gray-100': header.column.getCanSort(),
              }"
              @click="header.column.getToggleSortingHandler()?.($event)"
            >
              <div class="flex items-center gap-1">
                <template v-if="!header.isPlaceholder">
                  <FlexRender :render="header.column.columnDef.header" :props="header.getContext()" />
                  <span
                    v-if="header.column.getIsSorted() === 'asc'"
                    class="text-gray-800"
                  >
                    ↑
                  </span>
                  <span
                    v-else-if="header.column.getIsSorted() === 'desc'"
                    class="text-gray-800"
                  >
                    ↓
                  </span>
                  <span
                    v-else-if="header.column.getCanSort()"
                    class="text-gray-300"
                  >
                    ↕
                  </span>
                </template>
              </div>
            </th>
          </tr>
        </thead>
        <tbody class="divide-y divide-gray-200">
          <tr v-if="table.getRowModel().rows.length === 0">
            <td
              :colspan="table.getAllColumns().length"
              class="px-6 py-8 text-center text-gray-500"
            >
              No data found
            </td>
          </tr>
          <tr
            v-for="row in table.getRowModel().rows"
            :key="row.id"
          >
            <td
              v-for="cell in row.getVisibleCells()"
              :key="cell.id"
              class="px-6 py-4 whitespace-nowrap text-sm font-medium text-gray-800"
            >
              <template v-if="cell.column.id === 'actions'">
                <button
                  type="button"
                  @click="handleDelete(row.original)"
                  class="text-red-600 hover:text-red-800 font-semibold text-sm"
                >
                  Delete
                </button>
              </template>
              <template v-else>
                <FlexRender :render="cell.column.columnDef.cell" :props="cell.getContext()" />
              </template>
            </td>
          </tr>
        </tbody>
      </table>
    </div>

    <div class="flex items-center justify-between px-2">
      <div class="flex items-center gap-4">
        <span class="text-sm text-gray-600">
          Showing {{ (currentPage - 1) * pageSize + 1 }} to
          {{ Math.min(currentPage * pageSize, totalRows) }} of {{ totalRows }} entries
        </span>
        <select
          :value="pageSize"
          @change="handlePageSizeSelect"
          class="px-3 py-1.5 text-sm border border-gray-300 rounded-lg bg-white text-gray-700 focus:outline-none focus:ring-2 focus:ring-blue-500"
        >
          <option :value="5">5 per page</option>
          <option :value="10">10 per page</option>
          <option :value="25">25 per page</option>
          <option :value="50">50 per page</option>
        </select>
      </div>

      <div class="flex items-center gap-2">
        <button
          type="button"
          :disabled="currentPage === 1"
          @click="handlePrevious"
          class="py-2 px-3 inline-flex items-center gap-x-2 text-sm font-medium rounded-lg border border-gray-200 bg-white text-gray-800 shadow-sm hover:bg-gray-50 disabled:opacity-50 disabled:pointer-events-none"
        >
          Previous
        </button>

        <div class="flex items-center gap-1">
          <button
            v-for="page in Math.min(5, totalPages)"
            :key="page"
            type="button"
            @click="handlePageChange(page)"
            :class="[
              'py-2 px-3 text-sm font-medium rounded-lg border',
              currentPage === page
                ? 'bg-blue-600 text-white border-blue-600'
                : 'bg-white text-gray-800 border-gray-200 hover:bg-gray-50',
            ]"
          >
            {{ page }}
          </button>
          <span v-if="totalPages > 5" class="px-2 text-gray-500">...</span>
          <button
            v-if="totalPages > 5"
            type="button"
            @click="handlePageChange(totalPages)"
            :class="[
              'py-2 px-3 text-sm font-medium rounded-lg border',
              currentPage === totalPages
                ? 'bg-blue-600 text-white border-blue-600'
                : 'bg-white text-gray-800 border-gray-200 hover:bg-gray-50',
            ]"
          >
            {{ totalPages }}
          </button>
        </div>

        <button
          type="button"
          :disabled="currentPage === totalPages"
          @click="handleNext"
          class="py-2 px-3 inline-flex items-center gap-x-2 text-sm font-medium rounded-lg border border-gray-200 bg-white text-gray-800 shadow-sm hover:bg-gray-50 disabled:opacity-50 disabled:pointer-events-none"
        >
          Next
        </button>
      </div>
    </div>
  </div>
</template>
