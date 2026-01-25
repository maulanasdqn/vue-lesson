import { computed } from 'vue';
import { useUsers } from './useUsersQuery';
import { useDeleteUser } from './useUserMutations';
import { useUsersTable } from './useUsersTable';
import { useModal } from '@/composables/modal/useModal';
import type { User } from '@/api/users';

export const useUsersPage = () => {
  const { data: usersData, isLoading, isError, error } = useUsers();

  const users = computed(() => usersData.value?.data || []);

  const {
    table,
    currentPage,
    totalPages,
    totalRows,
    pageSize,
    goToPage,
    setPageSize,
  } = useUsersTable(users);

  const deleteUserMutation = useDeleteUser();
  const modal = useModal();

  const handleDelete = (user: User) => {
    modal.showConfirm(
      `Are you sure you want to delete user "${user.name}"? This action cannot be undone.`,
      () => {
        deleteUserMutation.mutate(user.id);
      },
      'Delete User'
    );
  };

  return {
    users,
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
  };
};
