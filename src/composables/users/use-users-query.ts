import { useQuery } from '@tanstack/vue-query';
import { usersApi } from '@/api/users';
import { queryKeys } from '@/libs/query/query-keys';

export const useUsers = () => {
  return useQuery({
    queryKey: queryKeys.users.lists(),
    queryFn: () => usersApi.getUsers(),
  });
};

export const useUser = (id: number) => {
  return useQuery({
    queryKey: queryKeys.users.detail(id),
    queryFn: () => usersApi.getUserById(id),
    enabled: !!id,
  });
};
