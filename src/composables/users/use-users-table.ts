import { ref, computed, watch, type MaybeRefOrGetter } from 'vue';
import { toValue } from 'vue';
import {
  useVueTable,
  getCoreRowModel,
  getSortedRowModel,
  getPaginationRowModel,
  getFilteredRowModel,
  type ColumnDef,
  type SortingState,
  type PaginationState,
} from '@tanstack/vue-table';
import type { User } from '@/api/users';
import { createSortableColumn } from '@/libs/table/column-helpers';
import { useTableUrlState } from '@/composables/table/use-table-url-state';
import { useUsersStore } from '@/stores/users/users.store';
import { storeToRefs } from 'pinia';

export const useUsersTable = (users: MaybeRefOrGetter<User[]>) => {
  const { getPaginationState, getSortingState, updateUrl, urlState } = useTableUrlState();
  const usersStore = useUsersStore();
  const { searchQuery } = storeToRefs(usersStore);

  const sorting = ref<SortingState>(getSortingState());
  const pagination = ref<PaginationState>(getPaginationState());

  const columns = computed<ColumnDef<User>[]>(() => [
    createSortableColumn<User>('id', 'ID'),
    createSortableColumn<User>('name', 'Name'),
    createSortableColumn<User>('username', 'Username'),
    createSortableColumn<User>('email', 'Email'),
    {
      accessorKey: 'phone',
      header: 'Phone',
      enableSorting: false,
    },
    {
      id: 'actions',
      header: 'Action',
      enableSorting: false,
      cell: ({ row }) => {
        return row.original;
      },
    },
  ]);

  const usersData = computed(() => toValue(users));

  const table = useVueTable({
    get data() {
      return usersData.value;
    },
    columns: columns.value,
    getCoreRowModel: getCoreRowModel(),
    getSortedRowModel: getSortedRowModel(),
    getPaginationRowModel: getPaginationRowModel(),
    getFilteredRowModel: getFilteredRowModel(),
    globalFilterFn: 'includesString',
    onSortingChange: (updater) => {
      sorting.value =
        typeof updater === 'function' ? updater(sorting.value) : updater;

      const newSorting = sorting.value[0];
      if (newSorting) {
        updateUrl({
          sortBy: newSorting.id,
          sortOrder: newSorting.desc ? 'desc' : 'asc',
        });
      } else {
        updateUrl({
          sortBy: undefined,
          sortOrder: undefined,
        });
      }
    },
    onPaginationChange: (updater) => {
      pagination.value =
        typeof updater === 'function' ? updater(pagination.value) : updater;

      updateUrl({
        page: pagination.value.pageIndex + 1,
        pageSize: pagination.value.pageSize,
      });
    },
    state: {
      get sorting() {
        return sorting.value;
      },
      get pagination() {
        return pagination.value;
      },
      get globalFilter() {
        return searchQuery.value;
      },
    },
  });

  watch(
    () => urlState.value,
    (newState) => {
      const newSorting: SortingState = newState.sortBy
        ? [{ id: newState.sortBy, desc: newState.sortOrder === 'desc' }]
        : [];
      if (JSON.stringify(sorting.value) !== JSON.stringify(newSorting)) {
        sorting.value = newSorting;
      }

      const newPagination: PaginationState = {
        pageIndex: newState.page - 1,
        pageSize: newState.pageSize,
      };
      if (
        pagination.value.pageIndex !== newPagination.pageIndex ||
        pagination.value.pageSize !== newPagination.pageSize
      ) {
        pagination.value = newPagination;
      }
    },
    { deep: true }
  );

  const currentPage = computed(() => pagination.value.pageIndex + 1);
  const pageSize = computed(() => pagination.value.pageSize);
  const totalPages = computed(() => table.getPageCount());
  const totalRows = computed(() => table.getFilteredRowModel().rows.length);

  const goToPage = (page: number) => {
    table.setPageIndex(page - 1);
  };

  const setPageSize = (size: number) => {
    table.setPageSize(size);
  };

  return {
    table,
    columns,
    sorting,
    pagination,
    currentPage,
    pageSize,
    totalPages,
    totalRows,
    goToPage,
    setPageSize,
  };
};
