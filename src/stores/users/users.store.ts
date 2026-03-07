import { defineStore } from 'pinia';
import { ref } from 'vue';

export const useUsersStore = defineStore('users', () => {
  const searchQuery = ref('');
  const selectedUserId = ref<number | null>(null);

  const setSearch = (query: string) => {
    searchQuery.value = query;
  };

  const selectUser = (id: number | null) => {
    selectedUserId.value = id;
  };

  const clearSelection = () => {
    selectedUserId.value = null;
  };

  return { searchQuery, selectedUserId, setSearch, selectUser, clearSelection };
});
