import { computed } from 'vue';
import { useRoute } from 'vue-router';
import { useQuery, type UseQueryReturnType } from '@tanstack/vue-query';
import { usersApi, type User, type GetUsersParams } from '@/api/users';
import { queryKeys } from '@/libs/query/queryKeys';

export const useUsers = (
  params?: GetUsersParams
): UseQueryReturnType<
  Awaited<ReturnType<typeof usersApi.getUsers>>,
  Error
> => {
  const route = useRoute();

  const queryParams = computed<GetUsersParams>(() => {
    const urlParams: GetUsersParams = {
      page: route.query.page ? Number(route.query.page) : undefined,
      limit: route.query.pageSize ? Number(route.query.pageSize) : undefined,
      sortBy: route.query.sortBy as string | undefined,
      sortOrder: (route.query.sortOrder as 'asc' | 'desc') || undefined,
    };

    return { ...urlParams, ...params };
  });

  return useQuery({
    queryKey: queryKeys.users.list(JSON.stringify(queryParams.value)),
    queryFn: () => usersApi.getUsers(queryParams.value),
    enabled: true,
  });
};

export const useUser = (
  id: string
): UseQueryReturnType<User, Error> => {
  return useQuery({
    queryKey: queryKeys.users.detail(id),
    queryFn: () => usersApi.getUserById(id),
    enabled: !!id,
  });
};
