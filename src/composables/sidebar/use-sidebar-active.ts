import { useRoute } from 'vue-router';

export const useSidebarActive = () => {
  const route = useRoute();

  const isActive = (link: string) => {
    if (link === '/') {
      return route.path === '/';
    }
    return route.path.startsWith(link);
  };

  return {
    isActive,
  };
};
