import { useMutation, useQueryClient } from '@tanstack/vue-query';
import { usersApi, type User, type CreateUserDto, type UpdateUserDto } from '@/api/users';
import { queryKeys } from '@/libs/query/query-keys';
import { toast } from 'vue-sonner';

export const useCreateUser = () => {
  const queryClient = useQueryClient();

  return useMutation({
    mutationFn: (data: CreateUserDto) => usersApi.createUser(data),
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: queryKeys.users.lists() });
      toast.success('User created successfully');
    },
    onError: () => {
      toast.error('Failed to create user');
    },
  });
};

export const useUpdateUser = () => {
  const queryClient = useQueryClient();

  return useMutation({
    mutationFn: ({ id, data }: { id: number; data: UpdateUserDto }) =>
      usersApi.updateUser(id, data),
    onSuccess: (data, variables) => {
      queryClient.setQueryData(queryKeys.users.detail(variables.id), data);
      queryClient.invalidateQueries({ queryKey: queryKeys.users.lists() });
      toast.success('User updated successfully');
    },
    onError: () => {
      toast.error('Failed to update user');
    },
  });
};

export const useDeleteUser = () => {
  const queryClient = useQueryClient();

  return useMutation({
    mutationFn: (id: number) => usersApi.deleteUser(id),
    onSuccess: (_, deletedId) => {
      queryClient.removeQueries({ queryKey: queryKeys.users.detail(deletedId) });
      queryClient.invalidateQueries({ queryKey: queryKeys.users.lists() });
      toast.success('User deleted successfully');
    },
    onError: () => {
      toast.error('Failed to delete user');
    },
    onMutate: async (deletedId) => {
      await queryClient.cancelQueries({ queryKey: queryKeys.users.lists() });

      const previousUsers = queryClient.getQueriesData({
        queryKey: queryKeys.users.lists(),
      });

      queryClient.setQueriesData(
        { queryKey: queryKeys.users.lists() },
        (old: User[] | undefined) => {
          if (!old) return old;
          return old.filter((user) => user.id !== deletedId);
        }
      );

      return { previousUsers };
    },
    onSettled: () => {
      queryClient.invalidateQueries({ queryKey: queryKeys.users.lists() });
    },
  });
};
