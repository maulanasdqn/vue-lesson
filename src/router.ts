import { createWebHistory, createRouter } from "vue-router";
import DashboardPage from "./app/dashboard/dashboard-page.vue";
import UsersPage from "./app/users/users-page.vue";
import UserCreatePage from "./app/users/user-create-page.vue";
import UserDetailPage from "./app/users/user-detail-page.vue";
import UserEditPage from "./app/users/user-edit-page.vue";

const routes = [
  { path: "/", component: DashboardPage },
  { path: "/users", component: UsersPage },
  { path: "/users/create", component: UserCreatePage },
  { path: "/users/:id", component: UserDetailPage },
  { path: "/users/:id/edit", component: UserEditPage },
];

export const router = createRouter({
  history: createWebHistory(),
  routes,
});
