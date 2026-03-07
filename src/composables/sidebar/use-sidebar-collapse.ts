import { storeToRefs } from 'pinia';
import { useSidebarStore } from '@/stores/sidebar/sidebar.store';

export const useSidebarCollapse = () => {
  const store = useSidebarStore();
  const { isCollapsed } = storeToRefs(store);

  return {
    isCollapsed,
    toggle: store.toggle,
    collapse: store.collapse,
    expand: store.expand,
  };
};
