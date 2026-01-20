import { createWebHistory, createRouter } from "vue-router";
import DashboardPage from "./app/dashboard/DashboardPage.vue";
import UsersPage from "./app/users/UsersPage.vue";

const routes = [
  { path: "/", component: DashboardPage },
  { path: "/users", component: UsersPage },
];

export const router = createRouter({
  history: createWebHistory(),
  routes,
});
