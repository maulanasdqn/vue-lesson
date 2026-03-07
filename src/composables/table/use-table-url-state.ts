import { ref, watch } from 'vue';
import { useRoute, useRouter } from 'vue-router';
import type { SortingState, PaginationState } from '@tanstack/vue-table';

export interface TableUrlState {
  page: number;
  pageSize: number;
  sortBy?: string;
  sortOrder?: 'asc' | 'desc';
}

export const useTableUrlState = () => {
  const route = useRoute();
  const router = useRouter();

  const getInitialState = (): TableUrlState => {
    const query = route.query;
    return {
      page: query.page ? Number(query.page) : 1,
      pageSize: query.pageSize ? Number(query.pageSize) : 10,
      sortBy: query.sortBy as string | undefined,
      sortOrder: (query.sortOrder as 'asc' | 'desc') || undefined,
    };
  };

  const urlState = ref<TableUrlState>(getInitialState());

  const getPaginationState = (): PaginationState => {
    return {
      pageIndex: urlState.value.page - 1,
      pageSize: urlState.value.pageSize,
    };
  };

  const getSortingState = (): SortingState => {
    if (urlState.value.sortBy) {
      return [
        {
          id: urlState.value.sortBy,
          desc: urlState.value.sortOrder === 'desc',
        },
      ];
    }
    return [];
  };

  const updateUrl = (updates: Partial<TableUrlState>) => {
    urlState.value = { ...urlState.value, ...updates };

    const query: Record<string, string> = {};

    if (urlState.value.page > 1) {
      query.page = String(urlState.value.page);
    }
    if (urlState.value.pageSize !== 10) {
      query.pageSize = String(urlState.value.pageSize);
    }
    if (urlState.value.sortBy) {
      query.sortBy = urlState.value.sortBy;
    }
    if (urlState.value.sortOrder) {
      query.sortOrder = urlState.value.sortOrder;
    }

    router.replace({
      query,
    });
  };

  watch(
    () => route.query,
    (newQuery) => {
      urlState.value = {
        page: newQuery.page ? Number(newQuery.page) : 1,
        pageSize: newQuery.pageSize ? Number(newQuery.pageSize) : 10,
        sortBy: newQuery.sortBy as string | undefined,
        sortOrder: (newQuery.sortOrder as 'asc' | 'desc') || undefined,
      };
    },
    { immediate: true }
  );

  return {
    urlState,
    getPaginationState,
    getSortingState,
    updateUrl,
  };
};
