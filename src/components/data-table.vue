<script lang="ts" setup generic="T extends Record<string, any>">
import { FlexRender, type Table as TanStackTable } from "@tanstack/vue-table";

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
  (e: "edit", row: T): void;
  (e: "delete", row: T): void;
  (e: "page-change", page: number): void;
  (e: "page-size-change", size: number): void;
}>();

const handleEdit = (row: T) => {
  emit("edit", row);
};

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
    <div class="overflow-x-auto">
      <table class="min-w-full">
        <thead>
          <tr
            v-for="headerGroup in table.getHeaderGroups()"
            :key="headerGroup.id"
            class="border-b border-gray-200"
          >
            <th
              v-for="header in headerGroup.headers"
              :key="header.id"
              scope="col"
              class="px-4 py-3 text-left text-xs font-semibold text-gray-500 uppercase tracking-wider"
              :class="{
                'cursor-pointer hover:text-gray-700 transition-colors': header.column.getCanSort(),
              }"
              @click="header.column.getToggleSortingHandler()?.($event)"
            >
              <div class="flex items-center gap-1.5">
                <template v-if="!header.isPlaceholder">
                  <FlexRender
                    :render="header.column.columnDef.header"
                    :props="header.getContext()"
                  />
                  <i
                    v-if="header.column.getIsSorted() === 'asc'"
                    class="pi pi-sort-up-fill text-blue-600 text-[10px]"
                  ></i>
                  <i
                    v-else-if="header.column.getIsSorted() === 'desc'"
                    class="pi pi-sort-down-fill text-blue-600 text-[10px]"
                  ></i>
                  <i
                    v-else-if="header.column.getCanSort()"
                    class="pi pi-sort text-gray-300 text-[10px]"
                  ></i>
                </template>
              </div>
            </th>
          </tr>
        </thead>
        <tbody>
          <tr v-if="table.getRowModel().rows.length === 0">
            <td
              :colspan="table.getAllColumns().length"
              class="px-4 py-12 text-center"
            >
              <div class="flex flex-col items-center gap-2 text-gray-400">
                <i class="pi pi-inbox text-3xl"></i>
                <p class="text-sm">No data found</p>
              </div>
            </td>
          </tr>
          <tr
            v-for="row in table.getRowModel().rows"
            :key="row.id"
            class="border-b border-gray-100 last:border-b-0 hover:bg-gray-50/50 transition-colors"
          >
            <td
              v-for="cell in row.getVisibleCells()"
              :key="cell.id"
              class="px-4 py-3.5 text-sm text-gray-700"
            >
              <template v-if="cell.column.id === 'actions'">
                <div class="flex items-center gap-1">
                  <slot name="actions" :row="row.original">
                    <button
                      type="button"
                      @click="handleEdit(row.original)"
                      class="inline-flex items-center gap-1 px-2.5 py-1.5 text-xs font-medium text-blue-700 bg-blue-50 rounded-md hover:bg-blue-100 transition-colors cursor-pointer"
                    >
                      Edit
                    </button>
                    <button
                      type="button"
                      @click="handleDelete(row.original)"
                      class="inline-flex items-center gap-1 px-2.5 py-1.5 text-xs font-medium text-red-700 bg-red-50 rounded-md hover:bg-red-100 transition-colors cursor-pointer"
                    >
                      Delete
                    </button>
                  </slot>
                </div>
              </template>
              <template v-else>
                <FlexRender
                  :render="cell.column.columnDef.cell"
                  :props="cell.getContext()"
                />
              </template>
            </td>
          </tr>
        </tbody>
      </table>
    </div>

    <div class="flex items-center justify-between pt-2">
      <div class="flex items-center gap-3">
        <span class="text-xs text-gray-500">
          {{ (currentPage - 1) * pageSize + 1 }}-{{ Math.min(currentPage * pageSize, totalRows) }}
          of {{ totalRows }}
        </span>
        <select
          :value="pageSize"
          @change="handlePageSizeSelect"
          class="h-8 px-2 text-xs border border-gray-200 rounded-lg bg-white text-gray-600 focus:outline-none focus:ring-2 focus:ring-blue-500/20 focus:border-blue-400 cursor-pointer"
        >
          <option :value="5">5 / page</option>
          <option :value="10">10 / page</option>
          <option :value="25">25 / page</option>
          <option :value="50">50 / page</option>
        </select>
      </div>

      <div class="flex items-center gap-1">
        <button
          type="button"
          :disabled="currentPage === 1"
          @click="handlePrevious"
          class="h-8 w-8 inline-flex items-center justify-center text-sm rounded-lg border border-gray-200 bg-white text-gray-500 hover:bg-gray-50 hover:text-gray-700 disabled:opacity-40 disabled:pointer-events-none transition-colors cursor-pointer"
        >
          <i class="pi pi-chevron-left text-xs"></i>
        </button>

        <button
          v-for="page in Math.min(5, totalPages)"
          :key="page"
          type="button"
          @click="handlePageChange(page)"
          :class="[
            'h-8 w-8 text-xs font-medium rounded-lg transition-colors cursor-pointer',
            currentPage === page
              ? 'bg-blue-600 text-white shadow-sm'
              : 'text-gray-600 hover:bg-gray-100',
          ]"
        >
          {{ page }}
        </button>
        <span v-if="totalPages > 5" class="h-8 w-8 flex items-center justify-center text-gray-400 text-xs">...</span>
        <button
          v-if="totalPages > 5"
          type="button"
          @click="handlePageChange(totalPages)"
          :class="[
            'h-8 w-8 text-xs font-medium rounded-lg transition-colors cursor-pointer',
            currentPage === totalPages
              ? 'bg-blue-600 text-white shadow-sm'
              : 'text-gray-600 hover:bg-gray-100',
          ]"
        >
          {{ totalPages }}
        </button>

        <button
          type="button"
          :disabled="currentPage === totalPages"
          @click="handleNext"
          class="h-8 w-8 inline-flex items-center justify-center text-sm rounded-lg border border-gray-200 bg-white text-gray-500 hover:bg-gray-50 hover:text-gray-700 disabled:opacity-40 disabled:pointer-events-none transition-colors cursor-pointer"
        >
          <i class="pi pi-chevron-right text-xs"></i>
        </button>
      </div>
    </div>
  </div>
</template>
