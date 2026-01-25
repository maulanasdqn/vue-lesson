import { ref } from 'vue';

export const useSidebarCollapse = () => {
  const isCollapsed = ref(false);

  const toggle = () => {
    isCollapsed.value = !isCollapsed.value;
  };

  const collapse = () => {
    isCollapsed.value = true;
  };

  const expand = () => {
    isCollapsed.value = false;
  };

  return {
    isCollapsed,
    toggle,
    collapse,
    expand,
  };
};
