import { ref } from "vue";

export const useSidebarComposables = () => {
  const sidebarItems = ref([
    {
      id: 1,
      title: "Dashboard",
      icon: "pi-chart-bar",
      link: "/",
    },
    {
      id: 2,
      title: "User Management",
      icon: "pi-user",
      link: "/users",
    },
  ]);

  return {
    sidebarItems,
  };
};
