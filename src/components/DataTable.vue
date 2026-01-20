<script lang="ts" setup generic="T extends Record<string, any>">
export type TTableColumn = {
  key: string;
  label: string;
  enableSort?: boolean;
};

type TTableProps<T> = {
  tableHead: TTableColumn[];
  tableBody: Array<T>;
  currentSortColumn?: string | null;
  currentSortDir?: "asc" | "desc";
  currentPage?: number;
  totalPages?: number;
};

const props = withDefaults(defineProps<TTableProps<T>>(), {
  currentPage: 1,
  totalPages: 1,
  currentSortDir: "asc",
});

const emit = defineEmits<{
  (e: "delete", row: T): void;
  (e: "sort", key: string): void;
  (e: "page-change", page: number): void;
}>();

const isSorted = (key: string) => props.currentSortColumn === key;
</script>

<template>
  <div class="flex flex-col gap-4">
    <div class="border border-gray-200 rounded-lg shadow-xs overflow-hidden">
      <table class="min-w-full divide-y divide-gray-200">
        <thead class="bg-gray-50">
          <tr>
            <th
              v-for="header in tableHead"
              :key="header.key"
              scope="col"
              class="px-6 py-3 text-start text-xs font-medium text-gray-500 uppercase select-none"
              :class="{
                'cursor-pointer hover:bg-gray-100': header.enableSort !== false,
              }"
              @click="header.enableSort !== false && emit('sort', header.key)"
            >
              <div class="flex items-center gap-1">
                {{ header.label }}
                <span v-if="isSorted(header.key)" class="text-gray-800">
                  {{ currentSortDir === "asc" ? "↑" : "↓" }}
                </span>
                <span
                  v-else-if="header.enableSort !== false"
                  class="text-gray-300"
                  >↕</span
                >
              </div>
            </th>
            <th
              scope="col"
              class="px-6 py-3 text-end text-xs font-medium text-gray-500 uppercase"
            >
              Action
            </th>
          </tr>
        </thead>
        <tbody class="divide-y divide-gray-200">
          <tr v-if="tableBody.length === 0">
            <td
              :colspan="tableHead.length + 1"
              class="px-6 py-8 text-center text-gray-500"
            >
              No data found
            </td>
          </tr>
          <tr v-for="(row, index) in tableBody" :key="index">
            <td
              v-for="header in tableHead"
              :key="header.key"
              class="px-6 py-4 whitespace-nowrap text-sm font-medium text-gray-800"
            >
              {{ row[header.key] }}
            </td>
            <td
              class="px-6 py-4 whitespace-nowrap text-end text-sm font-medium"
            >
              <button
                type="button"
                @click="emit('delete', row)"
                class="text-red-600 hover:text-red-800 font-semibold text-sm"
              >
                Delete
              </button>
            </td>
          </tr>
        </tbody>
      </table>
    </div>

    <div class="flex items-center justify-between px-2">
      <span class="text-sm text-gray-600">
        Page {{ currentPage }} of {{ totalPages }}
      </span>
      <div class="inline-flex gap-x-2">
        <button
          type="button"
          :disabled="currentPage === 1"
          @click="emit('page-change', currentPage - 1)"
          class="py-2 px-3 inline-flex items-center gap-x-2 text-sm font-medium rounded-lg border border-gray-200 bg-white text-gray-800 shadow-sm hover:bg-gray-50 disabled:opacity-50 disabled:pointer-events-none"
        >
          Prev
        </button>
        <button
          type="button"
          :disabled="currentPage === totalPages"
          @click="emit('page-change', currentPage + 1)"
          class="py-2 px-3 inline-flex items-center gap-x-2 text-sm font-medium rounded-lg border border-gray-200 bg-white text-gray-800 shadow-sm hover:bg-gray-50 disabled:opacity-50 disabled:pointer-events-none"
        >
          Next
        </button>
      </div>
    </div>
  </div>
</template>
