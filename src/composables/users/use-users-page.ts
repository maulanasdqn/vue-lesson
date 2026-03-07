import { computed } from 'vue';
import { useUsers } from './use-users-query';
import { useDeleteUser } from './use-user-mutations';
import { useUsersTable } from './use-users-table';
import { useModal } from '@/composables/modal/use-modal';
import { useUsersStore } from '@/stores/users/users.store';
import type { User } from '@/api/users';

export const useUsersPage = () => {
  const { data: usersData, isLoading, isError, error } = useUsers();
  const usersStore = useUsersStore();

  const users = computed(() => usersData.value || []);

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

  const handleSearch = (query: string) => {
    usersStore.setSearch(query);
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
    handleSearch,
    searchQuery: usersStore.searchQuery,
  };
};
