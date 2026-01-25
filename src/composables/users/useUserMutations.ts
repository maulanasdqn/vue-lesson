import { useMutation, useQueryClient } from '@tanstack/vue-query';
import { usersApi, type User, type CreateUserDto, type UpdateUserDto } from '@/api/users';
import { queryKeys } from '@/libs/query/queryKeys';

export const useCreateUser = () => {
  const queryClient = useQueryClient();

  return useMutation({
    mutationFn: (data: CreateUserDto) => usersApi.createUser(data),
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: queryKeys.users.lists() });
    },
  });
};

export const useUpdateUser = () => {
  const queryClient = useQueryClient();

  return useMutation({
    mutationFn: ({ id, data }: { id: string; data: UpdateUserDto }) =>
      usersApi.updateUser(id, data),
    onSuccess: (data, variables) => {
      queryClient.setQueryData(queryKeys.users.detail(variables.id), data);
      queryClient.invalidateQueries({ queryKey: queryKeys.users.lists() });
    },
  });
};

export const useDeleteUser = () => {
  const queryClient = useQueryClient();

  return useMutation({
    mutationFn: (id: string) => usersApi.deleteUser(id),
    onSuccess: (_, deletedId) => {
      queryClient.removeQueries({ queryKey: queryKeys.users.detail(deletedId) });
      queryClient.invalidateQueries({ queryKey: queryKeys.users.lists() });
    },
    onMutate: async (deletedId) => {
      await queryClient.cancelQueries({ queryKey: queryKeys.users.lists() });

      const previousUsers = queryClient.getQueriesData({
        queryKey: queryKeys.users.lists(),
      });

      queryClient.setQueriesData(
        { queryKey: queryKeys.users.lists() },
        (old: any) => {
          if (!old) return old;
          return {
            ...old,
            data: old.data?.filter((user: User) => user.id !== deletedId) || [],
            total: old.total ? old.total - 1 : 0,
          };
        }
      );

      return { previousUsers };
    },
    onError: (_error, _deletedId, context) => {
      if (context?.previousUsers) {
        context.previousUsers.forEach(([queryKey, data]) => {
          queryClient.setQueryData(queryKey, data);
        });
      }
    },
  });
};
